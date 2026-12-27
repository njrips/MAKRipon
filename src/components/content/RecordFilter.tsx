"use client";

import { useEffect, useId, useMemo, useRef, type ReactNode } from "react";
import { useQueryState } from "@/components/content/useQueryState";
import {
  matchRecords,
  parseRecordFilter,
  type FilterRecord,
} from "@/lib/content/record-filter";

const noCategories: string[] = [];

/** Filters server-rendered records while keeping the full list in static HTML. */
export function RecordFilter({
  name,
  label,
  noun,
  records,
  categories = noCategories,
  suggestions = noCategories,
  children,
}: {
  name: string;
  label: string;
  noun: { one: string; many: string };
  records: FilterRecord[];
  categories?: string[];
  suggestions?: string[];
  children: ReactNode;
}) {
  const { search, update } = useQueryState();
  const inputId = useId();
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const opened = useRef(new Set<HTMLDetailsElement>());
  const state = useMemo(
    () => parseRecordFilter(search, name, categories),
    [search, name, categories],
  );
  const matches = useMemo(() => matchRecords(records, state), [records, state]);
  const active = Boolean(state.q.trim() || state.category);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const visible = new Set(matches);
    const elements = [
      ...node.querySelectorAll<HTMLElement>("[data-filter-record]"),
    ];
    for (const element of elements) {
      element.hidden = !visible.has(element.dataset.filterRecord ?? "");
    }
    for (const details of node.querySelectorAll<HTMLDetailsElement>(
      "details.earlier-career",
    )) {
      const hasMatch = [
        ...details.querySelectorAll<HTMLElement>("[data-filter-record]"),
      ].some((element) => !element.hidden);
      details.hidden = !hasMatch;
      if (active && hasMatch && !details.open) {
        details.open = true;
        opened.current.add(details);
      } else if (!active && opened.current.has(details)) {
        const target = document.getElementById(safeHash(window.location.hash));
        if (!target || !details.contains(target)) details.open = false;
        opened.current.delete(details);
      }
    }
  }, [matches, active, children]);

  useEffect(() => {
    function reveal() {
      const id = safeHash(window.location.hash);
      if (!id) return;
      const record = records.find((item) => item.id === id);
      if (!record) return;
      const current = parseRecordFilter(
        window.location.search,
        name,
        categories,
      );
      if (!matchRecords([record], current).length) {
        update({ [name]: "", [`${name}Type`]: "" });
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            const target = document.getElementById(id);
            if (!target) return;
            const details = target.closest("details");
            if (details) {
              details.hidden = false;
              details.open = true;
            }
            target.scrollIntoView({ block: "start" });
          }),
        );
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [records, name, categories, update]);

  function change(patch: Partial<{ q: string; category: string }>) {
    const current = parseRecordFilter(window.location.search, name, categories);
    const next = { ...current, ...patch };
    update(
      { [name]: next.q, [`${name}Type`]: next.category },
      patch.category !== undefined ? "push" : "replace",
      true,
    );
  }

  return (
    <div ref={root} className="record-filter">
      <div
        role="search"
        aria-label={label}
        className="portfolio-enhanced visual-panel mb-6 rounded-2xl border border-line/60 bg-paper p-4 print:hidden"
      >
        <label htmlFor={inputId} className="block text-sm font-medium">
          {label}
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            ref={input}
            id={inputId}
            type="search"
            maxLength={120}
            autoComplete="off"
            value={state.q}
            onChange={(event) => change({ q: event.target.value })}
            onKeyDown={(event) => {
              if (event.key === "Escape" && state.q) {
                event.preventDefault();
                change({ q: "" });
              }
            }}
            className="min-h-11 w-full min-w-0 rounded-xl border border-line bg-paper px-3 text-base text-ink"
          />
          {suggestions.length > 0 ? (
            <select
              aria-label="Filter by technology"
              className="min-h-11 w-full min-w-0 rounded-xl border border-line bg-paper px-3 text-sm text-ink sm:w-56"
              value={suggestions.includes(state.q) ? state.q : ""}
              onChange={(event) =>
                update({ [name]: event.target.value }, "push", true)
              }
            >
              <option value="">Choose a technology</option>
              {suggestions.map((suggestion) => (
                <option key={suggestion} value={suggestion}>
                  {suggestion}
                </option>
              ))}
            </select>
          ) : null}
          <button
            type="button"
            className="portfolio-button shrink-0"
            disabled={!state.q && !state.category}
            onClick={() => {
              update({ [name]: "", [`${name}Type`]: "" }, "push", true);
              input.current?.focus();
            }}
          >
            Clear filters
          </button>
        </div>
        {categories.length > 0 ? (
          <div
            role="group"
            aria-label={`Filter ${noun.many} by status`}
            className="mt-3 flex flex-wrap gap-2"
          >
            {["", ...categories].map((category) => (
              <button
                key={category || "all"}
                type="button"
                className="portfolio-button"
                aria-pressed={state.category === category}
                onClick={() => change({ category })}
              >
                {category || "All"}{" "}
                <span className="font-mono text-xs">
                  {matchRecords(records, { q: state.q, category }).length}
                </span>
              </button>
            ))}
          </div>
        ) : null}
        <p role="status" className="mt-3 text-sm text-muted">
          Showing {matches.length} of {records.length}{" "}
          {records.length === 1 ? noun.one : noun.many}.
        </p>
      </div>
      {matches.length === 0 ? (
        <p className="mb-6 rounded-xl border border-dashed border-line px-5 py-6 text-sm text-muted">
          No matching {noun.many}. Try another word or clear the filters.
        </p>
      ) : null}
      {children}
    </div>
  );
}

function safeHash(hash: string) {
  try {
    return decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    return "";
  }
}
