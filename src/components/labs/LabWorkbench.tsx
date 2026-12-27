"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { StatusChip } from "@/components/content/StatusChip";
import {
  labCsv,
  maxLabReportBytes,
  parseLabReport,
  recordLabChange,
  sameLabValues,
  type LabHistory,
} from "@/lib/labs/report";
import {
  formatNumber,
  initialValues,
  labErrors,
  parseLab,
  serializeLab,
  type FieldSpec,
  type LabValue,
  type ValuesOf,
} from "@/lib/labs/state";

const eventName = "nexus:lab";

// Safari limits how often a page may replace its history entry.
// Keep the latest scenario in memory if the browser refuses an update.
let fallback: { path: string; actual: string; search: string } | null = null;

function subscribe(callback: () => void) {
  const onPop = () => {
    fallback = null;
    callback();
  };
  window.addEventListener("popstate", onPop);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener("popstate", onPop);
    window.removeEventListener(eventName, callback);
  };
}

function snapshot() {
  if (
    fallback &&
    fallback.path === window.location.pathname &&
    fallback.actual === window.location.search
  ) {
    return fallback.search;
  }
  return window.location.search;
}
const serverSnapshot = () => "";

export function useLab<S extends Record<string, FieldSpec>>(
  namespace: string,
  spec: S,
) {
  const search = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const parsed = useMemo(
    () => parseLab(search, namespace, spec),
    [search, namespace, spec],
  );
  const errors = useMemo(
    () => labErrors(spec, parsed.values),
    [spec, parsed.values],
  );

  const historyRef = useRef<LabHistory<S>>({ past: [], future: [] });
  const [history, setHistory] = useState<LabHistory<S>>({
    past: [],
    future: [],
  });
  const lastEdit = useRef<{ key: string; time: number } | null>(null);

  function updateHistory(next: LabHistory<S>) {
    historyRef.current = next;
    setHistory(next);
  }

  useEffect(() => {
    const clear = () => {
      historyRef.current = { past: [], future: [] };
      setHistory({ past: [], future: [] });
      lastEdit.current = null;
    };
    window.addEventListener("popstate", clear);
    return () => window.removeEventListener("popstate", clear);
  }, []);

  function writeValues(values: ValuesOf<S>) {
    const query = serializeLab(snapshot(), namespace, spec, values);
    try {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
      );
      fallback = null;
    } catch {
      fallback = {
        path: window.location.pathname,
        actual: window.location.search,
        search: query ? `?${query}` : "",
      };
    }
    window.dispatchEvent(new Event(eventName));
  }

  function change(values: ValuesOf<S>, key?: string) {
    const current = parseLab(snapshot(), namespace, spec).values;
    if (!sameLabValues(spec, current, values)) {
      const now = Date.now();
      const group =
        key !== undefined &&
        lastEdit.current?.key === key &&
        now - lastEdit.current.time < 800 &&
        historyRef.current.future.length === 0;
      if (!group) {
        updateHistory(recordLabChange(historyRef.current, current));
      }
      lastEdit.current = key === undefined ? null : { key, time: now };
    }
    writeValues(values);
  }

  function travel(direction: "undo" | "redo") {
    const current = parseLab(snapshot(), namespace, spec).values;
    const h = historyRef.current;
    const source = direction === "undo" ? h.past : h.future;
    const target = source[source.length - 1];
    if (!target) return false;
    lastEdit.current = null;
    updateHistory(
      direction === "undo"
        ? { past: h.past.slice(0, -1), future: [...h.future, current] }
        : { past: [...h.past, current], future: h.future.slice(0, -1) },
    );
    writeValues(target);
    return true;
  }

  const setValues = (values: ValuesOf<S>) => change(values);

  return {
    ...parsed,
    errors,
    valid: Object.keys(errors).length === 0,
    setValues,
    set: (key: keyof ValuesOf<S>, value: LabValue) => {
      const current = parseLab(snapshot(), namespace, spec).values;
      change(
        { ...current, [key]: value },
        spec[key as keyof S]?.type === "number" ? String(key) : undefined,
      );
    },
    reset: () => setValues(initialValues(spec)),
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    undo: () => travel("undo"),
    redo: () => travel("redo"),
  };
}

function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function displayValue(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return formatNumber(value, 4);
  if (typeof value === "string") return value || "—";
  return "—";
}

function scalarReport(report: unknown): Record<string, unknown> {
  if (!report || typeof report !== "object") return {};
  const excluded = new Set(["ok", "assumptions", "interpretation"]);
  return Object.fromEntries(
    Object.entries(report).filter(
      ([key, value]) =>
        !excluded.has(key) &&
        (value === null ||
          ["string", "number", "boolean"].includes(typeof value)),
    ),
  );
}

function comparisonRows<S extends Record<string, FieldSpec>>(
  spec: S,
  before: ValuesOf<S>,
  beforeReport: unknown,
  after: ValuesOf<S>,
  afterReport: unknown,
) {
  const input = (field: FieldSpec, value: LabValue) =>
    field.type === "choice"
      ? (field.choices.find((choice) => choice.value === value)?.label ??
        displayValue(value))
      : displayValue(value);
  const rows = Object.entries(spec).map(([key, field]) => ({
    key: `input-${key}`,
    label: field.label,
    before: input(field, (before as Record<string, LabValue>)[key]),
    after: input(field, (after as Record<string, LabValue>)[key]),
  }));
  const a = scalarReport(beforeReport);
  const b = scalarReport(afterReport);
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const words = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase();
    rows.push({
      key: `result-${key}`,
      label: `Result: ${words}`,
      before: displayValue(a[key]),
      after: displayValue(b[key]),
    });
  }
  return rows;
}

export type LabPreset<S extends Record<string, FieldSpec>> = {
  title: string;
  values: ValuesOf<S>;
};

export function LabWorkbench<S extends Record<string, FieldSpec>>({
  id,
  title,
  description,
  spec,
  lab,
  presets,
  report,
  children,
}: {
  id: string;
  title: string;
  description: string;
  spec: S;
  lab: ReturnType<typeof useLab<S>>;
  presets: readonly LabPreset<S>[];
  report: unknown;
  children: ReactNode;
}) {
  const uid = useId();
  const [status, setStatus] = useState("");
  const [importError, setImportError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const importSequence = useRef(0);
  const latestLab = useRef(lab);
  useEffect(() => {
    latestLab.current = lab;
  });
  const values = lab.values as Record<string, LabValue>;
  const [baseline, setBaseline] = useState<{
    values: ValuesOf<S>;
    report: unknown;
  } | null>(null);

  async function copy() {
    try {
      const url = new URL(window.location.href);
      url.search = snapshot();
      url.hash = id;
      await navigator.clipboard.writeText(url.toString());
      setStatus("Scenario link copied.");
    } catch {
      setStatus("Copy failed. Copy the address from your browser.");
    }
  }

  function download() {
    const data = {
      synthetic: true,
      notice:
        "Synthetic educational model. These values are not production measurements or business results.",
      lab: title,
      inputs: lab.values,
      result: report,
    };
    saveFile(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
      `${id}-synthetic.json`,
    );
    setStatus("Synthetic report downloaded.");
  }

  function downloadCsv() {
    saveFile(
      new Blob([labCsv(title, spec, lab.values, report)], {
        type: "text/csv;charset=utf-8",
      }),
      `${id}-synthetic.csv`,
    );
    setStatus("Synthetic CSV downloaded.");
  }

  async function importReport(file: File) {
    const sequence = ++importSequence.current;
    setImportError("");
    setStatus("");
    try {
      if (file.size > maxLabReportBytes) {
        setImportError("The report is larger than 64 KB.");
        return;
      }
      const text = await file.text();
      if (sequence !== importSequence.current) return;
      const parsed = parseLabReport(text, title, spec);
      if (!parsed.ok) {
        setImportError(`${parsed.error} The current scenario is unchanged.`);
        return;
      }
      latestLab.current.setValues(parsed.values);
      setStatus("Synthetic report imported. Results were recalculated.");
    } catch {
      if (sequence === importSequence.current) {
        setImportError(
          "The file could not be read. The current scenario is unchanged.",
        );
      }
    }
  }

  return (
    <section
      id={id}
      aria-labelledby={`${uid}-title`}
      className="lab-workbench mt-6 rounded-2xl border border-line bg-paper p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3 id={`${uid}-title`} className="font-display text-xl font-semibold">
          {title}
        </h3>
        <StatusChip>Synthetic</StatusChip>
      </div>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
        {description}
      </p>

      <div className="mt-5" role="group" aria-label={`${title}: presets`}>
        <p className="mb-2 font-mono text-xs tracking-wider text-muted uppercase">
          Start with a scenario
        </p>
        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => {
            const active = Object.keys(spec).every(
              (key) =>
                values[key] ===
                (preset.values as Record<string, LabValue>)[key],
            );
            return (
              <button
                key={preset.title}
                type="button"
                className="portfolio-button"
                aria-pressed={active}
                onClick={() => {
                  lab.setValues(preset.values);
                  setStatus("");
                }}
              >
                {preset.title}
              </button>
            );
          })}
        </div>
      </div>

      {lab.invalidLink ? (
        <p role="status" className="mt-4 text-sm text-ink">
          Some values in this link were invalid. Those fields use their default
          values.
        </p>
      ) : null}

      <noscript>
        <p className="mt-4 text-sm text-muted">
          Interactive controls need JavaScript. The worked examples below remain
          available.
        </p>
      </noscript>

      <form
        className="mt-6 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
        onSubmit={(event) => event.preventDefault()}
        noValidate
      >
        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold">Inputs</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(spec).map(([key, field]) => {
              const inputId = `${uid}-${key}`;
              const error = lab.errors[key];
              const change = (value: LabValue) => {
                lab.set(key as keyof ValuesOf<S>, value);
                setStatus("");
              };
              if (field.type === "boolean") {
                return (
                  <label
                    key={key}
                    className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line/60 px-3 py-2 text-sm"
                  >
                    <input
                      type="checkbox"
                      className="size-5 shrink-0 accent-[var(--accent)]"
                      checked={Boolean(values[key])}
                      onChange={(event) => change(event.target.checked)}
                    />
                    {field.label}
                  </label>
                );
              }
              return (
                <div key={key} className="min-w-0">
                  <label htmlFor={inputId} className="block text-sm">
                    {field.label}
                  </label>
                  {field.type === "choice" ? (
                    <select
                      id={inputId}
                      className="lab-input"
                      value={String(values[key])}
                      onChange={(event) => change(event.target.value)}
                    >
                      {field.choices.map((choice) => (
                        <option key={choice.value} value={choice.value}>
                          {choice.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={inputId}
                      className="lab-input"
                      type="number"
                      inputMode={field.integer ? "numeric" : "decimal"}
                      min={field.min}
                      max={field.max}
                      step={field.step ?? "any"}
                      value={String(values[key])}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? `${inputId}-error` : undefined}
                      onChange={(event) => change(event.target.value)}
                    />
                  )}
                  {error ? (
                    <p
                      id={`${inputId}-error`}
                      className="mt-1 text-sm text-ink"
                    >
                      {error}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </fieldset>
        <div className="min-w-0 rounded-xl border border-line/60 bg-background p-4">
          {lab.valid ? (
            children
          ) : (
            <p role="status" className="text-sm">
              Correct the highlighted inputs to calculate a result.
            </p>
          )}
        </div>
      </form>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line/60 pt-4 print:hidden">
        <button
          type="button"
          className="portfolio-button"
          onClick={() => {
            lab.reset();
            setStatus("Scenario reset.");
          }}
        >
          Reset scenario
        </button>
        <button
          type="button"
          className="portfolio-button aria-disabled:cursor-default aria-disabled:opacity-50"
          aria-disabled={!lab.canUndo}
          onClick={() => {
            if (lab.undo()) setStatus("Previous scenario restored.");
          }}
        >
          Undo
        </button>
        <button
          type="button"
          className="portfolio-button aria-disabled:cursor-default aria-disabled:opacity-50"
          aria-disabled={!lab.canRedo}
          onClick={() => {
            if (lab.redo()) setStatus("Scenario change redone.");
          }}
        >
          Redo
        </button>
        <button
          type="button"
          className="portfolio-button"
          disabled={!lab.valid}
          onClick={copy}
        >
          Copy scenario link
        </button>
        <button
          type="button"
          className="portfolio-button"
          disabled={!lab.valid || report === null}
          onClick={download}
        >
          Download report
        </button>
        <span role="status" className="text-sm text-muted">
          {status}
        </span>
      </div>
      <details className="portfolio-enhanced mt-2 print:hidden">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">
          Import a report or export a spreadsheet
        </summary>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            className="sr-only"
            tabIndex={-1}
            aria-label={`Import JSON report for ${title}`}
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void importReport(file);
            }}
          />
          <button
            type="button"
            className="portfolio-button"
            aria-describedby={`${uid}-import-note`}
            onClick={() => fileRef.current?.click()}
          >
            Import JSON report
          </button>
          <button
            type="button"
            className="portfolio-button"
            disabled={!lab.valid || report === null}
            onClick={downloadCsv}
          >
            Download CSV
          </button>
        </div>
        <p
          id={`${uid}-import-note`}
          className="mt-2 text-sm leading-6 text-muted"
        >
          Choose a JSON report downloaded from this lab, up to 64 KB. The file
          stays in your browser. Only its inputs are restored, and the results
          are recalculated.
        </p>
        {importError ? (
          <p role="alert" className="mt-2 text-sm text-ink">
            {importError}
          </p>
        ) : null}
      </details>
      {id !== "interactive-architecture" ? (
        <details className="portfolio-enhanced mt-1 print:hidden">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">
            Compare synthetic scenarios
          </summary>
          <p className="mt-1 text-sm leading-6 text-muted">
            Keep the current scenario here, then change the inputs to compare.
            The comparison stays on this page until you leave it.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="portfolio-button"
              disabled={!lab.valid || report === null}
              onClick={() => {
                setBaseline({ values: { ...lab.values }, report });
                setStatus("Synthetic scenario kept for comparison.");
              }}
            >
              {baseline ? "Replace kept scenario" : "Keep current scenario"}
            </button>
            {baseline ? (
              <>
                <button
                  type="button"
                  className="portfolio-button"
                  onClick={() => {
                    lab.setValues(baseline.values);
                    setStatus("Kept scenario restored.");
                  }}
                >
                  Restore kept scenario
                </button>
                <button
                  type="button"
                  className="portfolio-button"
                  onClick={() => {
                    setBaseline(null);
                    setStatus("Comparison cleared.");
                  }}
                >
                  Clear kept scenario
                </button>
              </>
            ) : null}
          </div>
          {baseline ? (
            <div
              className="mt-4 overflow-x-auto"
              role="region"
              aria-label={`${title}: scenario comparison`}
              tabIndex={0}
            >
              <table className="lab-table">
                <caption>Synthetic scenario comparison</caption>
                <thead>
                  <tr>
                    <th scope="col">Measure</th>
                    <th scope="col">Kept</th>
                    <th scope="col">Current</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows(
                    spec,
                    baseline.values,
                    baseline.report,
                    lab.values,
                    lab.valid ? report : null,
                  ).map((row) => (
                    <tr key={row.key}>
                      <th scope="row">{row.label}</th>
                      <td>{row.before}</td>
                      <td>
                        {row.after}
                        {row.before !== row.after ? (
                          <span className="ml-2 text-xs font-medium text-accent">
                            (changed)
                          </span>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </details>
      ) : null}
    </section>
  );
}

export function LabMetrics({
  items,
}: {
  items: readonly { label: string; value: string }[];
}) {
  return (
    <dl className="grid grid-cols-2 gap-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="min-w-0 rounded-lg border border-line/50 bg-paper p-3"
        >
          <dt className="text-xs text-muted [overflow-wrap:anywhere]">
            {item.label}
          </dt>
          <dd className="mt-1 font-mono text-lg font-medium [overflow-wrap:anywhere]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function LabBars({
  title,
  items,
}: {
  title: string;
  items: readonly { label: string; value: number; display: string }[];
}) {
  const max = Math.max(0, ...items.map((item) => item.value));
  return (
    <figure className="mt-5">
      <figcaption className="mb-3 text-sm font-semibold">{title}</figcaption>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.label}>
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span>{item.label}</span>
              <span className="font-mono">{item.display}</span>
            </div>
            <div
              className="mt-1 h-2.5 overflow-hidden rounded-full border border-line/50 bg-paper"
              aria-hidden="true"
            >
              <div
                className="lab-bar h-full rounded-full bg-accent"
                style={{
                  width: `${max > 0 ? Math.max(0, (item.value / max) * 100) : 0}%`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
