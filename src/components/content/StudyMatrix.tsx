"use client";

import Link from "next/link";
import { useQueryState } from "@/components/content/useQueryState";
import type { PortfolioGraph } from "@/lib/content/portfolio-graph";
import {
  matrixKinds,
  readingListHref,
  studyMatrix,
  type MatrixKind,
} from "@/lib/content/reading-list";

const labels: Record<MatrixKind, string> = {
  districts: "Districts",
  technologies: "Technologies",
  tools: "Tools named in studies",
  capabilities: "Capabilities",
};

const descriptions: Record<MatrixKind, string> = {
  districts: "Districts under which each published case study is filed.",
  technologies:
    "Technologies recorded for each case study. Some are recorded for the wider role.",
  tools: "Tools explicitly named in the text of each case study.",
  capabilities: "Capabilities recorded for each published case study.",
};

function normalizeSearch(value: string) {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("en")
    .replace(/\s+/g, " ")
    .trim();
}

export function StudyMatrix({
  graph,
}: {
  graph: Pick<PortfolioGraph, "studies">;
}) {
  const { search, update } = useQueryState();
  const params = new URLSearchParams(search);
  const requested = params.getAll("matrix");
  const kind: MatrixKind =
    requested.length === 1
      ? (matrixKinds.find((item) => item === requested[0]) ?? "districts")
      : "districts";
  const rawQuery = params.getAll("mq");
  const query =
    rawQuery.length === 1 && rawQuery[0]!.length <= 120 ? rawQuery[0]! : "";
  const shared = params.get("shared") === "1";
  const rows = studyMatrix(graph, kind);
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const visible = rows.filter(
    (row) =>
      (!shared || row.cells.length > 1) &&
      terms.every((term) => normalizeSearch(row.name).includes(term)),
  );

  return (
    <section
      id="study-matrix"
      aria-labelledby="study-matrix-heading"
      className="mt-16 min-w-0"
    >
      <h2
        id="study-matrix-heading"
        className="text-2xl font-semibold tracking-tight"
      >
        Study matrix
      </h2>
      <p className="mt-3 max-w-2xl text-muted">
        See which published case studies share a district, technology, tool, or
        capability. These marks describe the published record.
      </p>
      {graph.studies.length === 0 ? (
        <p className="mt-6 border border-dashed border-line px-5 py-8 text-sm text-muted">
          No approved case studies are published yet.
        </p>
      ) : (
        <>
          <div className="portfolio-enhanced visual-panel mt-6 rounded-2xl p-4 print:hidden">
            <div
              role="group"
              aria-label="Matrix content"
              className="flex flex-wrap gap-2"
            >
              {matrixKinds.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="portfolio-button"
                  aria-pressed={kind === item}
                  onClick={() =>
                    update({
                      matrix: item === "districts" ? "" : item,
                      mq: "",
                    })
                  }
                >
                  {labels[item]}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-end gap-4">
              <div className="min-w-0 flex-1 basis-56">
                <label htmlFor="matrix-search" className="portfolio-label">
                  Filter matrix rows
                </label>
                <input
                  id="matrix-search"
                  type="search"
                  maxLength={120}
                  className="portfolio-input"
                  value={query}
                  onChange={(event) => update({ mq: event.target.value })}
                />
              </div>
              <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="size-5 accent-[var(--accent)]"
                  checked={shared}
                  onChange={(event) =>
                    update({ shared: event.target.checked ? "1" : "" })
                  }
                />
                Only rows shared by several studies
              </label>
              <button
                type="button"
                className="portfolio-button"
                disabled={!query && !shared && kind === "districts"}
                onClick={() => update({ matrix: "", mq: "", shared: "" })}
              >
                Reset matrix
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm text-muted">{descriptions[kind]}</p>
          <p role="status" className="mt-1 text-sm text-muted">
            {visible.length} of {rows.length} rows shown.
          </p>

          <ol
            aria-label="Case study columns"
            className="mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3"
          >
            {graph.studies.map((study, index) => (
              <li key={study.slug} className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-paper font-mono text-xs"
                >
                  {index + 1}
                </span>
                <Link
                  href={study.href}
                  className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
                >
                  {study.title}
                </Link>
              </li>
            ))}
          </ol>

          {visible.length === 0 ? (
            <p className="mt-4 border border-dashed border-line px-5 py-8 text-sm text-muted">
              {rows.length === 0
                ? "No published case studies record this information."
                : "No rows match these filters. Change the search or reset the matrix."}
            </p>
          ) : (
            <div
              className="study-matrix mt-4 max-w-full overflow-x-auto rounded-2xl border border-line bg-paper"
              role="region"
              aria-label={`${labels[kind]} matrix`}
              tabIndex={0}
            >
              <table className="w-full min-w-[44rem] border-collapse text-sm">
                <caption className="sr-only">
                  {labels[kind]} recorded across published case studies
                </caption>
                <thead>
                  <tr className="border-b border-line">
                    <th
                      scope="col"
                      className="study-matrix-name px-4 py-3 text-left"
                    >
                      {labels[kind]}
                    </th>
                    {graph.studies.map((study, index) => (
                      <th
                        key={study.slug}
                        scope="col"
                        className="w-12 px-1 py-3 text-center font-mono"
                      >
                        <span aria-hidden="true" title={study.title}>
                          {index + 1}
                        </span>
                        <span className="sr-only">
                          {index + 1}. {study.title}
                        </span>
                      </th>
                    ))}
                    <th scope="col" className="px-3 py-3 text-left">
                      Reading list
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-line/40 last:border-b-0"
                    >
                      <th
                        scope="row"
                        className="study-matrix-name px-4 py-2 text-left font-medium"
                      >
                        {row.href ? (
                          <Link
                            href={row.href}
                            className="inline-flex min-h-11 items-center underline underline-offset-4"
                          >
                            {row.name}
                          </Link>
                        ) : (
                          row.name
                        )}
                      </th>
                      {graph.studies.map((study) => {
                        const recorded = row.cells.includes(study.slug);
                        return (
                          <td
                            key={study.slug}
                            className="px-1 py-2 text-center"
                          >
                            {recorded ? (
                              <Link
                                href={study.href}
                                aria-label={`${row.name}: recorded for ${study.title}`}
                                className="study-matrix-hit inline-flex size-11 items-center justify-center rounded-lg font-semibold"
                              >
                                <span aria-hidden="true">✓</span>
                              </Link>
                            ) : (
                              <>
                                <span aria-hidden="true" className="text-muted">
                                  —
                                </span>
                                <span className="sr-only">Not recorded</span>
                              </>
                            )}
                          </td>
                        );
                      })}
                      <td className="px-3 py-2">
                        <Link
                          href={readingListHref(row.cells)}
                          aria-label={`Reading list for ${row.name}: ${row.cells.length} ${row.cells.length === 1 ? "study" : "studies"}`}
                          className="inline-flex min-h-11 items-center whitespace-nowrap underline underline-offset-4"
                        >
                          {row.cells.length}{" "}
                          {row.cells.length === 1 ? "study" : "studies"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-3 text-xs leading-5 text-muted">
            ✓ means recorded for that case study. — means not recorded. On small
            screens, scroll the table sideways.
          </p>
        </>
      )}
    </section>
  );
}
