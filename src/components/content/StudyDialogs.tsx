"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ProjectPreview } from "@/components/content/ProjectPreview";
import type { PortfolioGraph, StudyView } from "@/lib/content/portfolio-graph";

export function PortfolioDialog({
  open,
  title,
  onClose,
  children,
  wide = false,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      returnFocus.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={`portfolio-dialog ${wide ? "portfolio-dialog-wide" : ""}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (ref.current?.open) return;
        const previous = returnFocus.current;
        returnFocus.current = null;
        const destination = ref.current?.dataset.focusTarget;
        if (ref.current) delete ref.current.dataset.focusTarget;
        if (destination) {
          document.getElementById(destination)?.focus({ preventScroll: true });
        } else if (previous?.isConnected) {
          previous.focus({ preventScroll: true });
        }
        if (open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="portfolio-dialog-inner">
        <div className="flex items-start justify-between gap-4">
          <h2
            id={titleId}
            className="text-xl font-semibold tracking-tight sm:text-2xl"
          >
            {title}
          </h2>
          <button
            type="button"
            className="portfolio-button shrink-0"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        {open ? <div className="mt-5">{children}</div> : null}
      </div>
    </dialog>
  );
}

export function StudyPreviewDialog({
  study,
  onClose,
  onShowDistrict,
}: {
  study: StudyView | null;
  onClose: () => void;
  onShowDistrict?: (district: string, study: string) => void;
}) {
  return (
    <PortfolioDialog
      open={study !== null}
      title={study?.title ?? "Study preview"}
      onClose={onClose}
    >
      {study ? (
        <div className="space-y-5 text-sm leading-6">
          <p className="text-base">{study.summary}</p>
          <dl className="grid gap-3 sm:grid-cols-3">
            <Fact label="Role" value={study.role} />
            <Fact
              label="Recorded period"
              value={study.period ?? "Not published"}
            />
            <Fact label="Evidence" value={study.evidenceStatus} />
          </dl>
          <div>
            <h3 className="font-semibold">Context</h3>
            <p className="mt-1 text-muted">{study.context}</p>
          </div>
          <div>
            <h3 className="font-semibold">Individual contribution</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted">
              {study.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {study.tools.length > 0 ? (
            <div>
              <h3 className="font-semibold">Tools named in this study</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {study.tools.map((tool) => (
                  <li key={tool} className="portfolio-chip">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <h3 className="font-semibold">Outcomes</h3>
            {study.outcomes.length > 0 ? (
              <ul className="mt-1 list-disc pl-5 text-muted">
                {study.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-muted">
                No measured outcome is published for this study.
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2 border-t border-line pt-4">
            <Link
              href={study.href}
              className="portfolio-button portfolio-button-primary"
              onClick={onClose}
            >
              Read the full case study
            </Link>
            {study.districts.map((district) =>
              onShowDistrict ? (
                <button
                  key={district.id}
                  type="button"
                  className="portfolio-button"
                  onClick={(event) => {
                    const dialog = event.currentTarget.closest("dialog");
                    if (dialog)
                      dialog.dataset.focusTarget = "universe-district-panel";
                    onShowDistrict(district.id, study.slug);
                  }}
                >
                  Show in {district.name}
                </button>
              ) : (
                <Link
                  key={district.id}
                  href={district.href}
                  className="portfolio-button"
                  onClick={onClose}
                >
                  {district.name}
                </Link>
              ),
            )}
          </div>
        </div>
      ) : null}
    </PortfolioDialog>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-background p-3">
      <dt className="font-mono text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-medium text-ink">{value}</dd>
    </div>
  );
}

type ComparisonRow = {
  label: string;
  values: string[];
  list?: boolean;
};

function rowsFor(studies: StudyView[]): ComparisonRow[] {
  return [
    { label: "Role", values: studies.map((item) => item.role) },
    {
      label: "Recorded period",
      values: studies.map((item) => item.period ?? "Not published"),
    },
    {
      label: "Individual contribution",
      values: studies.map((item) => item.contribution.join("\n")),
      list: true,
    },
    {
      label: "Districts",
      values: studies.map(
        (item) =>
          item.districts.map((d) => d.name).join(", ") || "None published",
      ),
    },
    {
      label: "Capabilities",
      values: studies.map(
        (item) =>
          item.capabilities.map((c) => c.name).join(", ") || "None published",
      ),
    },
    {
      label: "Tools named in this study",
      values: studies.map((item) => item.tools.join(", ") || "None named"),
    },
    {
      label: "Technologies in the record",
      values: studies.map(
        (item) =>
          item.technologies.map((t) => t.name).join(", ") || "None published",
      ),
    },
    { label: "Evidence", values: studies.map((item) => item.evidenceStatus) },
    {
      label: "Outcomes",
      values: studies.map(
        (item) => item.outcomes.join("\n") || "No measured outcome published",
      ),
      list: true,
    },
  ];
}

export function ComparisonDialog({
  open,
  graph,
  selected,
  onToggle,
  onClose,
}: {
  open: boolean;
  graph: PortfolioGraph;
  selected: readonly string[];
  onToggle: (slug: string) => void;
  onClose: () => void;
}) {
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const studies = selected.flatMap((slug) => {
    const study = graph.studies.find((item) => item.slug === slug);
    return study ? [study] : [];
  });
  const rows = rowsFor(studies).filter(
    (row) => !differencesOnly || new Set(row.values).size > 1,
  );
  const sharedTools =
    studies.length > 1
      ? studies[0]!.technologies.filter((tool) =>
          studies.every((study) =>
            study.technologies.some((item) => item.id === tool.id),
          ),
        )
      : [];

  return (
    <PortfolioDialog
      open={open}
      title="Compare case studies"
      onClose={onClose}
      wide
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          Comparing {studies.length} published studies. Some technologies are
          recorded for the wider role.
        </p>
        <button
          type="button"
          aria-pressed={differencesOnly}
          className="portfolio-button"
          onClick={() => setDifferencesOnly((value) => !value)}
        >
          Show differences only
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        {studies.length < 3 ? (
          <label className="min-w-0 flex-1 sm:max-w-sm">
            <span className="portfolio-label">Add a study to compare</span>
            <select
              className="portfolio-input"
              value=""
              onChange={(event) => {
                if (event.target.value) onToggle(event.target.value);
              }}
            >
              <option value="">Choose a study</option>
              {graph.studies
                .filter((study) => !selected.includes(study.slug))
                .map((study) => (
                  <option key={study.slug} value={study.slug}>
                    {study.title}
                  </option>
                ))}
            </select>
          </label>
        ) : null}
        <CopyLink label="Copy comparison link" hash="#work" />
      </div>
      {sharedTools.length > 0 ? (
        <p className="mt-3 text-sm">
          <span className="font-medium">Shared technologies: </span>
          {sharedTools.map((item) => item.name).join(", ")}
        </p>
      ) : null}

      <div className="mt-4 hidden md:block">
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <caption className="sr-only">Selected case studies compared</caption>
          <thead>
            <tr>
              <th scope="col" className="w-36 p-3">
                Detail
              </th>
              {studies.map((study) => (
                <th
                  scope="col"
                  key={study.slug}
                  className="border-b border-line p-3 align-top"
                >
                  <Link
                    href={study.href}
                    className="inline-flex min-h-11 items-center underline underline-offset-4"
                    onClick={onClose}
                  >
                    {study.title}
                  </Link>
                  <button
                    type="button"
                    className="portfolio-text-button block font-normal"
                    onClick={() => onToggle(study.slug)}
                    aria-label={`Remove ${study.title} from comparison`}
                  >
                    Remove
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="border-b border-line p-3 align-top font-medium"
                >
                  {row.label}
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={studies[index]!.slug}
                    className="border-b border-line p-3 align-top leading-6 whitespace-pre-line text-muted"
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 space-y-4 md:hidden">
        {studies.map((study, index) => (
          <section
            key={study.slug}
            className="rounded-xl border border-line p-4"
          >
            <h3 className="font-semibold">{study.title}</h3>
            <dl className="mt-3 space-y-3 text-sm">
              {rows.map((row) => (
                <div key={row.label}>
                  <dt className="font-medium">{row.label}</dt>
                  <dd className="whitespace-pre-line text-muted">
                    {row.values[index]}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href={study.href}
                className="portfolio-button"
                onClick={onClose}
              >
                Read case study
              </Link>
              <button
                type="button"
                className="portfolio-button"
                onClick={() => onToggle(study.slug)}
                aria-label={`Remove ${study.title} from comparison`}
              >
                Remove
              </button>
            </div>
          </section>
        ))}
      </div>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-muted">
          {studies.length === 0
            ? "No studies are selected for comparison."
            : "The selected studies have the same published details."}
        </p>
      ) : null}
    </PortfolioDialog>
  );
}

export function ComparisonTray({
  graph,
  selected,
  onOpen,
  onToggle,
  onClear,
}: {
  graph: PortfolioGraph;
  selected: readonly string[];
  onOpen: () => void;
  onToggle: (slug: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="portfolio-enhanced">
      <p className="sr-only" role="status">
        {selected.length > 0
          ? `${selected.length} of 3 studies selected for comparison.`
          : ""}
      </p>
      {selected.length > 0 ? (
        <div
          className="portfolio-comparison-tray mt-5 rounded-2xl border border-accent/50 bg-paper p-4 text-ink"
          aria-label="Comparison selection"
          role="region"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium">
              Comparison: {selected.length} of 3 selected
              {selected.length < 2 ? ". Select one more study." : ""}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="portfolio-button portfolio-button-primary"
                disabled={selected.length < 2}
                onClick={onOpen}
              >
                Compare selected
              </button>
              <button
                type="button"
                className="portfolio-button"
                onClick={onClear}
              >
                Clear comparison
              </button>
            </div>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {selected.map((slug) => {
              const study = graph.studies.find((item) => item.slug === slug);
              if (!study) return null;
              return (
                <li key={slug}>
                  <button
                    type="button"
                    className="portfolio-button"
                    onClick={() => onToggle(slug)}
                    aria-label={`Remove ${study.title} from comparison`}
                  >
                    {study.title}
                    <span aria-hidden="true">×</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function CopyLink({
  label = "Copy link to this view",
  className = "portfolio-button",
  hash,
}: {
  label?: string;
  className?: string;
  hash?: string;
}) {
  const [status, setStatus] = useState("");
  return (
    <span className="portfolio-enhanced inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        className={className}
        onClick={async () => {
          try {
            const url = new URL(window.location.href);
            if (hash) {
              if (hash === "#work" && url.pathname !== "/") url.hash = "";
              else url.hash = hash;
            }
            await navigator.clipboard.writeText(url.toString());
            setStatus("Link copied.");
          } catch {
            setStatus("Copy failed. Copy the address from your browser.");
          }
        }}
      >
        {label}
      </button>
      <span role="status" className="text-xs">
        {status}
      </span>
    </span>
  );
}

export function StudyCard({
  study,
  heading = "h3",
  compared,
  comparisonFull,
  onPreview,
  onCompare,
  onShowDistrict,
  highlighted = false,
  wide = false,
}: {
  study: StudyView;
  heading?: "h2" | "h3";
  compared: boolean;
  comparisonFull: boolean;
  onPreview: () => void;
  onCompare: () => void;
  onShowDistrict?: (district: string, study: string) => void;
  highlighted?: boolean;
  wide?: boolean;
}) {
  const Title = heading;
  const tags =
    study.tools.length > 0
      ? study.tools
      : study.capabilities.map((item) => item.name);
  return (
    <li
      className={`portfolio-card group ${wide ? "portfolio-card-wide" : ""} ${
        highlighted ? "portfolio-card-highlighted" : ""
      }`}
      data-study={study.slug}
    >
      <div className="portfolio-card-art">
        <ProjectPreview slug={study.slug} transition />
      </div>
      <div className="portfolio-card-body flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <div className="portfolio-card-meta flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
          {study.period ? <span>{study.period}</span> : null}
          {study.evidenceStatus !== "Self-reported" ? (
            <span>{study.evidenceStatus}</span>
          ) : null}
        </div>
        <Title className="mt-2 text-lg font-semibold tracking-tight text-ink">
          <Link
            href={study.href}
            className="portfolio-card-link inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {study.title}
          </Link>
        </Title>
        <p className="text-sm font-medium text-ink">{study.role}</p>
        <p className="mt-2 text-sm leading-6 text-muted">{study.summary}</p>
        {tags.length > 0 ? (
          <ul
            className="mt-3 flex flex-wrap gap-1.5"
            aria-label={
              study.tools.length > 0
                ? "Tools named in this study"
                : "Capabilities"
            }
          >
            {tags.slice(0, 3).map((tag) => (
              <li key={tag} className="portfolio-chip">
                {tag}
              </li>
            ))}
            {tags.length > 3 ? (
              <li className="portfolio-chip">
                +{tags.length - 3}
                <span className="sr-only"> more</span>
              </li>
            ) : null}
          </ul>
        ) : null}
        <div className="portfolio-card-actions portfolio-enhanced relative z-10 mt-auto pt-4">
          <div className="flex flex-wrap gap-2 border-t border-line pt-3">
            <button
              type="button"
              className="portfolio-button"
              onClick={onPreview}
              aria-haspopup="dialog"
              aria-label={`Preview ${study.title}`}
            >
              Preview
            </button>
            <button
              type="button"
              className="portfolio-button"
              aria-pressed={compared}
              disabled={!compared && comparisonFull}
              onClick={onCompare}
              aria-label={`Compare ${study.title}`}
            >
              {compared ? "Selected" : "Compare"}
            </button>
          </div>
          {onShowDistrict
            ? study.districts.map((district) => (
                <button
                  key={district.id}
                  type="button"
                  className="portfolio-text-button mt-1 flex w-full text-left"
                  onClick={() => onShowDistrict(district.id, study.slug)}
                  aria-label={`Show in ${district.name}: ${study.title}`}
                >
                  <span>Show in {district.name}</span>
                  <span aria-hidden="true">↓</span>
                </button>
              ))
            : null}
        </div>
      </div>
    </li>
  );
}
