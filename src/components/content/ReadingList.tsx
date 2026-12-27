"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { StatusChip } from "@/components/content/StatusChip";
import { useQueryState } from "@/components/content/useQueryState";
import type { PortfolioGraph } from "@/lib/content/portfolio-graph";
import {
  encodeReadingList,
  moveReadingItem,
  parseReadingList,
  readingListHref,
  readingListMarkdown,
  readingListText,
  readingStudyHref,
} from "@/lib/content/reading-list";

export function ReadingList({ graph }: { graph: PortfolioGraph }) {
  const { search, update } = useQueryState();
  const parsed = parseReadingList(search, graph);
  const studies = parsed.slugs.flatMap((slug) =>
    graph.studies.filter((study) => study.slug === slug),
  );
  const [status, setStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    const before = () => {
      const details =
        list.current?.querySelectorAll<HTMLDetailsElement>(
          "details:not([open])",
        ) ?? [];
      for (const detail of details) {
        detail.open = true;
        closed.push(detail);
      }
    };
    const after = () => {
      for (const detail of closed) detail.open = false;
      closed = [];
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  function save(slugs: string[], message: string) {
    update({ studies: encodeReadingList(slugs) }, "push");
    setStatus(message);
  }

  function move(slug: string, direction: -1 | 1) {
    const next = moveReadingItem(parsed.slugs, slug, direction);
    const study = graph.studies.find((item) => item.slug === slug);
    save(
      next,
      `${study?.title ?? "Case study"} moved to position ${next.indexOf(slug) + 1}.`,
    );
    requestAnimationFrame(() => {
      const item = [
        ...(list.current?.querySelectorAll<HTMLElement>("[data-reading]") ??
          []),
      ].find((node) => node.dataset.reading === slug);
      const preferred = item?.querySelector<HTMLButtonElement>(
        `[data-move="${direction}"]`,
      );
      const alternate = item?.querySelector<HTMLButtonElement>(
        `[data-move="${-direction}"]`,
      );
      (preferred && !preferred.disabled ? preferred : alternate)?.focus();
    });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        new URL(readingListHref(parsed.slugs), window.location.origin).href,
      );
      setStatus("Reading list link copied.");
    } catch {
      setStatus("Copy failed. Copy the address from your browser.");
    }
  }

  function download(format: "md" | "txt") {
    const text =
      format === "md" ? readingListMarkdown(studies) : readingListText(studies);
    const url = URL.createObjectURL(
      new Blob([text], {
        type:
          format === "md"
            ? "text/markdown;charset=utf-8"
            : "text/plain;charset=utf-8",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `mak-ripon-reading-list.${format}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus(
      format === "md"
        ? "Markdown reading list downloaded."
        : "Text reading list downloaded.",
    );
  }

  if (graph.studies.length === 0) {
    return (
      <p className="border border-dashed border-line px-5 py-8 text-sm text-muted">
        No approved case studies are published yet.
      </p>
    );
  }

  return (
    <div className="reading-list grid items-start gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <section
        aria-labelledby="reading-choose"
        className="portfolio-enhanced visual-panel min-w-0 p-5 print:hidden"
      >
        <h2 id="reading-choose" className="text-xl font-semibold">
          Choose case studies
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Your selection and its order are kept in this page&apos;s address.
          Copy the link to share it.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="portfolio-button"
            onClick={() =>
              save(graph.featured, "Featured case studies selected.")
            }
          >
            Featured
          </button>
          <button
            type="button"
            className="portfolio-button"
            onClick={() =>
              save(
                graph.studies.map((study) => study.slug),
                "All published case studies selected.",
              )
            }
          >
            Select all
          </button>
          <button
            type="button"
            className="portfolio-button"
            disabled={studies.length === 0}
            onClick={() => {
              save([], "Reading list cleared.");
              heading.current?.focus();
            }}
          >
            Clear
          </button>
        </div>
        <div className="mt-4">
          <label htmlFor="reading-district" className="portfolio-label">
            Start with a district
          </label>
          <select
            id="reading-district"
            className="portfolio-input"
            value=""
            onChange={(event) => {
              const district = graph.districts.find(
                (item) => item.id === event.target.value,
              );
              if (district)
                save(
                  district.studies,
                  `${district.name} case studies selected.`,
                );
            }}
          >
            <option value="">Choose a district</option>
            {graph.districts
              .filter((district) => district.studies.length > 0)
              .map((district) => (
                <option key={district.id} value={district.id}>
                  {district.name} ({district.studies.length})
                </option>
              ))}
          </select>
        </div>
        <fieldset className="mt-4 min-w-0">
          <legend className="sr-only">Published case studies</legend>
          <ul className="space-y-2">
            {graph.studies.map((study) => {
              const checked = parsed.slugs.includes(study.slug);
              return (
                <li key={study.slug}>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line/50 bg-paper px-3 py-2 text-sm has-checked:border-accent">
                    <input
                      type="checkbox"
                      className="size-5 shrink-0 accent-[var(--accent)]"
                      checked={checked}
                      onChange={() =>
                        save(
                          checked
                            ? parsed.slugs.filter((slug) => slug !== study.slug)
                            : [...parsed.slugs, study.slug],
                          `${study.title} ${checked ? "removed" : "added"}.`,
                        )
                      }
                    />
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      {study.title}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      </section>

      <section aria-labelledby="reading-selected" className="min-w-0">
        <h2
          ref={heading}
          id="reading-selected"
          tabIndex={-1}
          className="text-2xl font-semibold tracking-tight"
        >
          Your reading list
        </h2>
        <p className="mt-2 text-sm text-muted">
          {studies.length} of {graph.studies.length} published case studies.
        </p>
        {parsed.invalid ? (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-line bg-paper p-4 text-sm"
          >
            This link contains an invalid or unpublished selection. Only valid
            published case studies from the link are shown.
          </p>
        ) : null}
        <noscript>
          <p className="mt-4 text-sm text-muted">
            The featured case studies are shown below. Open any study to read
            it, or browse all projects.
          </p>
        </noscript>
        <div className="portfolio-enhanced mt-4 flex flex-wrap gap-2 print:hidden">
          <button
            type="button"
            className="portfolio-button portfolio-button-primary"
            disabled={studies.length === 0}
            onClick={copy}
          >
            Copy reading list link
          </button>
          <button
            type="button"
            className="portfolio-button"
            disabled={studies.length === 0}
            onClick={() => download("md")}
          >
            Download Markdown
          </button>
          <button
            type="button"
            className="portfolio-button"
            disabled={studies.length === 0}
            onClick={() => download("txt")}
          >
            Download text
          </button>
          <button
            type="button"
            className="portfolio-button"
            disabled={studies.length === 0}
            onClick={() => window.print()}
          >
            Print reading list
          </button>
          {studies.length >= 2 ? (
            <Link
              className="portfolio-button"
              href={`/projects/?compare=${encodeURIComponent(parsed.slugs.slice(0, 3).join(","))}`}
            >
              {studies.length > 3
                ? "Compare the first three"
                : "Open in project comparison"}
            </Link>
          ) : null}
        </div>
        <p
          role="status"
          className="mt-2 min-h-6 text-sm text-muted print:hidden"
        >
          {status}
        </p>
        {studies.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-line bg-paper p-6">
            <p className="font-medium">No case studies are selected.</p>
            <p className="mt-2 text-sm text-muted">
              Choose a case study from the selection controls or browse the
              project index.
            </p>
            <Link href="/projects/" className="portfolio-button mt-4">
              Browse all projects
            </Link>
          </div>
        ) : (
          <ol ref={list} className="mt-4 space-y-4">
            {studies.map((study, index) => (
              <li
                key={study.slug}
                data-reading={study.slug}
                className="reading-item min-w-0 rounded-2xl border border-line/60 bg-paper p-5 [overflow-wrap:anywhere]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                    {study.period ? ` · ${study.period}` : ""}
                  </span>
                  <StatusChip>{study.evidenceStatus}</StatusChip>
                </div>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  <Link
                    href={readingStudyHref(study, parsed.slugs)}
                    className="inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    {study.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {study.summary}
                </p>
                <p className="mt-2 text-sm">
                  <span className="font-medium">Role: </span>
                  {study.role}
                </p>
                <details className="mt-3">
                  <summary className="min-h-11 cursor-pointer py-2 text-sm font-medium">
                    Individual contribution
                  </summary>
                  <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-muted">
                    {study.contribution.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </details>
                {study.tools.length > 0 ? (
                  <ul
                    aria-label="Tools named in this study"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {study.tools.map((tool) => (
                      <li key={tool} className="portfolio-chip">
                        {tool}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="portfolio-enhanced mt-4 flex flex-wrap gap-2 border-t border-line/40 pt-4 print:hidden">
                  <button
                    type="button"
                    data-move="-1"
                    className="portfolio-button"
                    disabled={index === 0}
                    aria-label={`Move up: ${study.title}`}
                    onClick={() => move(study.slug, -1)}
                  >
                    Move up
                  </button>
                  <button
                    type="button"
                    data-move="1"
                    className="portfolio-button"
                    disabled={index === studies.length - 1}
                    aria-label={`Move down: ${study.title}`}
                    onClick={() => move(study.slug, 1)}
                  >
                    Move down
                  </button>
                  <button
                    type="button"
                    className="portfolio-button"
                    aria-label={`Remove: ${study.title}`}
                    onClick={() => {
                      save(
                        parsed.slugs.filter((slug) => slug !== study.slug),
                        `${study.title} removed.`,
                      );
                      heading.current?.focus();
                    }}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
