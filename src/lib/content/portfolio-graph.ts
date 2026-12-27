import { z } from "zod";
import { districtActions } from "@/content/districtActions";
import { districtNotes } from "@/content/districtNotes";
import {
  catalogForStudies,
  publishedDecisions,
  publishedProjects,
  stacksNamedIn,
  studiesForDistrict,
} from "@/lib/content/publish";
import type { Project, SiteContent } from "@/schemas/content";

export const featuredSlugs = [
  "splitbase-client-experiments",
  "wubbleyou-experiments",
  "apparel-erp",
] as const;

export type NamedLink = { id: string; name: string; href: string };

export type StudyView = {
  id: string;
  slug: string;
  href: string;
  title: string;
  summary: string;
  visibility: "public" | "anonymized";
  period: string | null;
  start: string | null;
  context: string;
  role: string;
  contribution: string[];
  solution: string;
  districts: NamedLink[];
  capabilities: NamedLink[];
  tools: string[];
  technologies: NamedLink[];
  evidenceStatus: string;
  outcomes: string[];
};

export type DistrictView = {
  id: string;
  name: string;
  summary: string;
  href: string;
  universeHref: string;
  studies: string[];
  capabilities: NamedLink[];
  technologies: NamedLink[];
  principles: NamedLink[];
  action: { href: string; label: string } | null;
  note: string | null;
  decisions: NamedLink[];
};

export type PortfolioGraph = {
  studies: StudyView[];
  featured: string[];
  districts: DistrictView[];
  technologies: { id: string; name: string }[];
};

export function formatPeriod(period: Project["period"]): string | null {
  if (!period?.start && !period?.end) return null;
  return `${period?.start ?? "Open"} — ${period?.end ?? "Open"}`;
}

export function buildPortfolioGraph(content: SiteContent): PortfolioGraph {
  const projects = publishedProjects(content.projects);
  const decisions = publishedDecisions(content.decisions);
  const catalog = (
    ids: readonly string[],
    items: SiteContent["capabilities"],
  ): NamedLink[] =>
    items
      .filter((item) => ids.includes(item.id))
      .map((item) => ({
        id: item.id,
        name: item.name,
        href: `/capabilities/#${item.id}`,
      }));

  const studies: StudyView[] = projects.map((project) => {
    const outcomes = project.outcomes
      .filter((outcome) => outcome.verified && outcome.evidenceIds.length > 0)
      .map((outcome) => outcome.description);
    return {
      id: project.id,
      slug: project.slug,
      href: `/projects/${project.slug}/`,
      title: project.title,
      summary: project.summary,
      visibility: project.visibility === "anonymized" ? "anonymized" : "public",
      period: formatPeriod(project.period),
      start: project.period?.start ?? null,
      context: project.context,
      role: project.role,
      contribution: [...project.contribution],
      solution: project.solution,
      districts: content.districts
        .filter((district) => project.districtIds.includes(district.id))
        .map((district) => ({
          id: district.id,
          name: district.name,
          href: `/capabilities/${district.id}/`,
        })),
      capabilities: catalog(project.capabilityIds, content.capabilities),
      tools: stacksNamedIn(project),
      technologies: catalog(project.technologyIds, content.technologies),
      evidenceStatus:
        project.visibility === "anonymized"
          ? "Anonymized record"
          : outcomes.length > 0
            ? "Evidence linked"
            : "Self-reported",
      outcomes,
    };
  });

  const districts: DistrictView[] = content.districts.map((district) => {
    const related = studiesForDistrict(projects, district.id);
    const decisionIds = new Set(related.flatMap((item) => item.decisionIds));
    const mapCatalog = (
      items: SiteContent["capabilities"],
      key: "capabilityIds" | "technologyIds" | "principleIds",
    ) =>
      catalogForStudies(related, items, key).map((item) => ({
        id: item.id,
        name: item.name,
        href: `/capabilities/#${item.id}`,
      }));
    return {
      id: district.id,
      name: district.name,
      summary: district.summary,
      href: `/capabilities/${district.id}/`,
      universeHref: `/universe/#${district.id}`,
      studies: related.map((item) => item.slug),
      capabilities: mapCatalog(content.capabilities, "capabilityIds"),
      technologies: mapCatalog(content.technologies, "technologyIds"),
      principles:
        district.id === "core"
          ? catalog(
              content.principles.map((item) => item.id),
              content.principles,
            )
          : mapCatalog(content.principles, "principleIds"),
      action: districtActions[district.id] ?? null,
      note: districtNotes[district.id] ?? null,
      decisions: decisions
        .filter((decision) => decisionIds.has(decision.id))
        .map((decision) => ({
          id: decision.id,
          name: decision.title,
          href: `/decisions/#${decision.id}`,
        })),
    };
  });

  const used = new Set(
    studies.flatMap((study) => study.technologies.map((item) => item.id)),
  );

  return {
    studies,
    featured: featuredSlugs.filter((slug) =>
      studies.some((study) => study.slug === slug),
    ),
    districts,
    technologies: content.technologies
      .filter((item) => used.has(item.id))
      .map((item) => ({ id: item.id, name: item.name })),
  };
}

export const layers = ["studies", "capabilities", "labs"] as const;
export const sorts = ["published", "newest", "oldest", "title"] as const;

export type ExplorationState = {
  work: "featured" | "all";
  filter: string;
  district: string;
  study: string;
  layer: (typeof layers)[number];
  map: "map" | "list";
  q: string;
  tool: string;
  sort: (typeof sorts)[number];
  layout: "list" | "cards" | "timeline";
  compare: string[];
};

export function defaultExploration(
  graph: Pick<PortfolioGraph, "districts">,
  mode: "home" | "index" = "home",
): ExplorationState {
  return {
    work: mode === "index" ? "all" : "featured",
    filter: "all",
    district: graph.districts[0]?.id ?? "",
    study: "",
    layer: "studies",
    map: "map",
    q: "",
    tool: "all",
    sort: "published",
    layout: "list",
    compare: [],
  };
}

const querySchema = z.string().max(120);
const compareSchema = z
  .string()
  .max(400)
  .transform((value) => value.split(",").filter(Boolean));

function single(params: URLSearchParams, key: string): string | undefined {
  const values = params.getAll(key);
  return values.length === 1 ? values[0] : undefined;
}

function choice<T extends string>(
  params: URLSearchParams,
  key: string,
  allowed: readonly T[],
  fallback: T,
): T {
  const value = single(params, key);
  if (value === undefined) return fallback;
  const parsed = z.string().safeParse(value);
  if (!parsed.success) return fallback;
  return allowed.find((item) => item === parsed.data) ?? fallback;
}

export function parseExploration(
  search: string,
  graph: Pick<PortfolioGraph, "districts" | "studies" | "technologies">,
  mode: "home" | "index" = "home",
): ExplorationState {
  const params = new URLSearchParams(search);
  const base = defaultExploration(graph, mode);
  const districtIds = graph.districts.map((item) => item.id);
  const slugs = graph.studies.map((item) => item.slug);
  const filter = choice(params, "filter", ["all", ...districtIds], "all");
  const study = choice(params, "study", ["", ...slugs], "");
  const selectedStudy = graph.studies.find((item) => item.slug === study);
  let district = choice(
    params,
    "district",
    districtIds,
    selectedStudy?.districts[0]?.id ?? base.district,
  );
  let validStudy = study;
  if (
    selectedStudy &&
    !selectedStudy.districts.some((item) => item.id === district)
  ) {
    validStudy = "";
  }
  if (!district && districtIds[0]) district = districtIds[0];

  const query = querySchema.safeParse(single(params, "q") ?? "");
  const compared = compareSchema.safeParse(single(params, "compare") ?? "");
  const compare = compared.success
    ? [...new Set(compared.data)]
        .filter((slug) => slugs.includes(slug))
        .slice(0, 3)
    : [];
  const tool = choice(
    params,
    "tool",
    ["all", ...graph.technologies.map((item) => item.id)],
    "all",
  );
  const q = query.success ? query.data : "";
  let work: ExplorationState["work"] =
    mode === "index"
      ? "all"
      : choice(params, "work", ["featured", "all"], "featured");
  if (filter !== "all" || tool !== "all" || q.trim()) work = "all";

  return {
    work,
    filter,
    district,
    study: validStudy,
    layer: choice(params, "layer", layers, "studies"),
    map: choice(params, "map", ["map", "list"], "map"),
    q,
    tool,
    sort: choice(params, "sort", sorts, "published"),
    layout: choice(params, "layout", ["list", "cards", "timeline"], "list"),
    compare,
  };
}

export function serializeExploration(
  state: ExplorationState,
  graph: Pick<PortfolioGraph, "districts">,
  existing = "",
  mode: "home" | "index" = "home",
): string {
  const params = new URLSearchParams(existing);
  const base = defaultExploration(graph, mode);
  const values: Record<string, [string, string]> = {
    work: [state.work, base.work],
    filter: [state.filter, base.filter],
    district: [state.district, base.district],
    study: [state.study, base.study],
    layer: [state.layer, base.layer],
    map: [state.map, base.map],
    q: [state.q, base.q],
    tool: [state.tool, base.tool],
    sort: [state.sort, base.sort],
    layout: [state.layout, base.layout],
    compare: [state.compare.join(","), ""],
  };
  for (const [key, [value, fallback]] of Object.entries(values)) {
    if (value === fallback || value === "") params.delete(key);
    else params.set(key, value);
  }
  // Keep the district explicit when a highlighted study spans several districts.
  if (state.study && state.district) params.set("district", state.district);
  return params.toString();
}

export function filterStudies(
  graph: PortfolioGraph,
  state: ExplorationState,
): StudyView[] {
  let result =
    state.work === "featured"
      ? graph.featured.flatMap((slug) => {
          const study = graph.studies.find((item) => item.slug === slug);
          return study ? [study] : [];
        })
      : [...graph.studies];

  if (state.filter !== "all") {
    result = result.filter((study) =>
      study.districts.some((item) => item.id === state.filter),
    );
  }
  if (state.tool !== "all") {
    result = result.filter((study) =>
      study.technologies.some((item) => item.id === state.tool),
    );
  }
  const terms = state.q.toLocaleLowerCase("en").split(/\s+/).filter(Boolean);
  if (terms.length > 0) {
    result = result.filter((study) => {
      const text = [
        study.title,
        study.summary,
        study.role,
        study.context,
        study.solution,
        ...study.contribution,
        ...study.districts.map((item) => item.name),
        ...study.capabilities.map((item) => item.name),
        ...study.technologies.map((item) => item.name),
        ...study.tools,
      ]
        .join(" ")
        .toLocaleLowerCase("en");
      return terms.every((term) => text.includes(term));
    });
  }

  if (state.sort === "title") {
    result.sort((a, b) => a.title.localeCompare(b.title, "en"));
  } else if (state.sort === "newest" || state.sort === "oldest") {
    const direction = state.sort === "newest" ? -1 : 1;
    result.sort((a, b) => {
      if (!a.start && !b.start) return 0;
      if (!a.start) return 1;
      if (!b.start) return -1;
      return direction * a.start.localeCompare(b.start);
    });
  }
  return result;
}

export function toggleComparison(
  current: readonly string[],
  slug: string,
): string[] {
  if (current.includes(slug)) return current.filter((item) => item !== slug);
  if (current.length >= 3) return [...current];
  return [...current, slug];
}

export function relatedStudies(
  graph: PortfolioGraph,
  slug: string,
  limit = 3,
): { study: StudyView; reasons: string[] }[] {
  const source = graph.studies.find((item) => item.slug === slug);
  if (!source) return [];
  return graph.studies
    .filter((item) => item.slug !== slug)
    .map((study) => {
      const districts = study.districts.filter((item) =>
        source.districts.some((other) => other.id === item.id),
      );
      const tools = study.tools.filter((item) => source.tools.includes(item));
      const reasons = [...districts.map((item) => item.name), ...tools];
      return {
        study,
        reasons,
        score: districts.length * 2 + tools.length,
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ study, reasons }) => ({ study, reasons }));
}

export function homeMapHref(district: string, study?: string): string {
  const params = new URLSearchParams({ district });
  if (study) params.set("study", study);
  return `/?${params.toString()}#universe-map`;
}
