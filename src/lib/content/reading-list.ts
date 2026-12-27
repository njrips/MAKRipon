import { z } from "zod";
import type { PortfolioGraph, StudyView } from "@/lib/content/portfolio-graph";
import { projectCollection } from "@/lib/content/project-timeline";

const listSchema = z
  .string()
  .max(2000)
  .regex(/^(?:_empty|[a-z0-9]+(?:-[a-z0-9]+)*(?:,[a-z0-9]+(?:-[a-z0-9]+)*)*)$/);

export function parseReadingList(
  search: string,
  graph: {
    studies: readonly Pick<StudyView, "slug">[];
    featured: PortfolioGraph["featured"];
  },
  parameter = "studies",
): { slugs: string[]; invalid: boolean } {
  const values = new URLSearchParams(search).getAll(parameter);
  if (values.length === 0) {
    return {
      slugs:
        parameter === "studies"
          ? graph.featured.length > 0
            ? [...graph.featured]
            : graph.studies.slice(0, 3).map((study) => study.slug)
          : [],
      invalid: false,
    };
  }
  const parsed = listSchema.safeParse(values.length === 1 ? values[0] : null);
  if (!parsed.success) return { slugs: [], invalid: true };
  if (parsed.data === "_empty") return { slugs: [], invalid: false };
  const published = new Set(graph.studies.map((study) => study.slug));
  const requested = parsed.data.split(",");
  const slugs = [...new Set(requested.filter((slug) => published.has(slug)))];
  return {
    slugs,
    invalid: requested.some((slug) => !published.has(slug)),
  };
}

export function encodeReadingList(slugs: readonly string[]) {
  return slugs.length > 0 ? [...new Set(slugs)].join(",") : "_empty";
}

export function readingListHref(slugs: readonly string[]) {
  return `/collection/?studies=${encodeURIComponent(encodeReadingList(slugs))}`;
}

export function readingStudyHref(
  study: Pick<StudyView, "href">,
  slugs: readonly string[],
) {
  return `${study.href}?collection=${encodeURIComponent(encodeReadingList(slugs))}`;
}

export function moveReadingItem(
  slugs: readonly string[],
  slug: string,
  direction: -1 | 1,
): string[] {
  const next = [...slugs];
  const index = next.indexOf(slug);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target]!, next[index]!];
  return next;
}

function markdown(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/([\\`*_{}\[\]()#+.!|~-])/g, "\\$1");
}

export function readingListMarkdown(studies: readonly StudyView[]) {
  const lines = [
    "# M.A.K. Ripon — Reading list",
    "",
    `${studies.length} ${studies.length === 1 ? "case study" : "case studies"}`,
  ];
  studies.forEach((study, index) => {
    lines.push(
      "",
      `## ${index + 1}. ${markdown(study.title)}`,
      "",
      `[Read the case study](https://makripon.com${study.href})`,
      "",
      markdown(study.summary),
      "",
      `Role: ${markdown(study.role)}`,
      "",
      `Evidence: ${markdown(study.evidenceStatus)}`,
    );
    if (study.period)
      lines.push("", `Recorded period: ${markdown(study.period)}`);
    if (study.contribution.length > 0) {
      lines.push(
        "",
        "### Individual contribution",
        "",
        ...study.contribution.map((item) => `- ${markdown(item)}`),
      );
    }
    if (study.tools.length > 0) {
      lines.push(
        "",
        `Tools named in this study: ${study.tools.map(markdown).join(", ")}`,
      );
    }
    if (study.outcomes.length > 0) {
      lines.push(
        "",
        "### Outcomes",
        "",
        ...study.outcomes.map((item) => `- ${markdown(item)}`),
      );
    }
  });
  return `${lines.join("\n")}\n`;
}

export function readingListText(studies: readonly StudyView[]) {
  return projectCollection(studies);
}

export const matrixKinds = [
  "districts",
  "technologies",
  "tools",
  "capabilities",
] as const;
export type MatrixKind = (typeof matrixKinds)[number];

export function studyMatrix(
  graph: Pick<PortfolioGraph, "studies">,
  kind: MatrixKind,
) {
  const rows = new Map<
    string,
    { id: string; name: string; href: string | null; cells: string[] }
  >();
  for (const study of graph.studies) {
    const entries =
      kind === "tools"
        ? study.tools.map((name) => ({ id: name, name, href: null }))
        : study[kind];
    for (const entry of entries) {
      const row = rows.get(entry.id) ?? {
        id: entry.id,
        name: entry.name,
        href: entry.href,
        cells: [],
      };
      if (!row.cells.includes(study.slug)) row.cells.push(study.slug);
      rows.set(entry.id, row);
    }
  }
  return [...rows.values()].sort((a, b) => a.name.localeCompare(b.name, "en"));
}
