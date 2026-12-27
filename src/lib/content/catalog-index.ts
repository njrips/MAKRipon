import { z } from "zod";
import {
  publishedExperience,
  publishedProjects,
  stacksNamedIn,
} from "@/lib/content/publish";
import type { SiteContent } from "@/schemas/content";

export const catalogKinds = [
  "capabilities",
  "technologies",
  "principles",
] as const;
export type CatalogKind = (typeof catalogKinds)[number];

export type CatalogItem = {
  id: string;
  name: string;
  summary: string;
  kind: CatalogKind;
  studies: { title: string; href: string; note: string | null }[];
  roles: { title: string; href: string }[];
  districts: { id: string; name: string }[];
};

export function namesTerm(text: string, term: string): boolean {
  if (!term) return false;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const flags = term.length === 1 ? "u" : "iu";
  return new RegExp(
    `(?<![\\p{L}\\p{N}_])${escaped}(?![\\p{L}\\p{N}_+#])`,
    flags,
  ).test(text);
}

export function buildCatalog(content: SiteContent): CatalogItem[] {
  const projects = publishedProjects(content.projects);
  const experience = publishedExperience(content.experience);
  const keys = {
    capabilities: "capabilityIds",
    technologies: "technologyIds",
    principles: "principleIds",
  } as const;

  return catalogKinds.flatMap((kind) =>
    content[kind].map((entry): CatalogItem => {
      const related = projects.filter((project) =>
        project[keys[kind]].includes(entry.id),
      );
      const roles =
        kind === "technologies"
          ? experience
              .filter((role) =>
                namesTerm(
                  [role.summary, ...role.contribution].join("\n"),
                  entry.name,
                ),
              )
              .map((role) => ({
                title: role.organization,
                href: `/experience/#${role.id}`,
              }))
          : [];
      return {
        id: entry.id,
        name: entry.name,
        summary: entry.summary,
        kind,
        studies: related.map((project) => ({
          title: project.title,
          href: `/projects/${project.slug}/`,
          note:
            kind === "technologies" &&
            !stacksNamedIn(project).includes(entry.name)
              ? "Recorded for the wider role"
              : null,
        })),
        roles,
        districts: content.districts
          .filter(
            (district) =>
              (kind === "principles" && district.id === "core") ||
              related.some((project) =>
                project.districtIds.includes(district.id),
              ),
          )
          .map(({ id, name }) => ({ id, name })),
      };
    }),
  );
}

export type CatalogFilter = {
  q: string;
  kind: "all" | CatalogKind;
  district: string;
  sort: "published" | "name";
};

export const defaultCatalogFilter: CatalogFilter = {
  q: "",
  kind: "all",
  district: "all",
  sort: "published",
};

export function parseCatalogFilter(
  search: string,
  districtIds: readonly string[],
): CatalogFilter {
  const params = new URLSearchParams(search);
  const read = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : undefined;
  };
  const q = z.string().max(120).safeParse(read("catalog"));
  const kind = z.enum(catalogKinds).safeParse(read("catalogType"));
  const district = read("catalogDistrict");
  return {
    q: q.success ? q.data : "",
    kind: kind.success ? kind.data : "all",
    district: district && districtIds.includes(district) ? district : "all",
    sort: read("catalogSort") === "name" ? "name" : "published",
  };
}

export function serializeCatalogFilter(
  search: string,
  filter: CatalogFilter,
): string {
  const params = new URLSearchParams(search);
  const entries: [string, string, string][] = [
    ["catalog", filter.q, ""],
    ["catalogType", filter.kind, "all"],
    ["catalogDistrict", filter.district, "all"],
    ["catalogSort", filter.sort, "published"],
  ];
  for (const [key, value, fallback] of entries) {
    if (value === fallback) params.delete(key);
    else params.set(key, value);
  }
  return params.toString();
}

function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("en");
}

export function filterCatalog(
  items: readonly CatalogItem[],
  filter: CatalogFilter,
): CatalogItem[] {
  const terms = normalize(filter.q).split(/\s+/).filter(Boolean);
  const result = items.filter((item) => {
    if (filter.kind !== "all" && item.kind !== filter.kind) return false;
    if (
      filter.district !== "all" &&
      !item.districts.some((district) => district.id === filter.district)
    )
      return false;
    const text = normalize(
      [
        item.name,
        item.summary,
        ...item.studies.map((study) => study.title),
        ...item.roles.map((role) => role.title),
        ...item.districts.map((district) => district.name),
      ].join(" "),
    );
    return terms.every((term) => text.includes(term));
  });
  if (filter.sort === "name") {
    result.sort((a, b) => a.name.localeCompare(b.name, "en"));
  }
  return result;
}
