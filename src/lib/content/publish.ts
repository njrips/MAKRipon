import type { Decision, Experience, Project } from "@/schemas/content";

export function isEmptyList(items: readonly unknown[]): boolean {
  return items.length === 0;
}

export function publishedProjects(projects: readonly Project[]): Project[] {
  return projects.filter((project) => project.visibility !== "private");
}

export function publishedExperience(
  items: readonly Experience[],
): Experience[] {
  return items.filter((item) => item.visibility !== "private");
}

export function publishedDecisions(items: readonly Decision[]): Decision[] {
  return items.filter((item) => item.visibility !== "private");
}

export function studiesForOrganization(
  projects: readonly Project[],
  organization: string,
) {
  return publishedProjects(projects).filter((project) =>
    project.role.includes(organization),
  );
}

const namedStacks = [
  "Google Tag Manager",
  "Google Analytics 4",
  "Google Optimize",
  "Intelligems",
  "Shopify",
  "Ruby on Rails",
  "CodeIgniter",
  "JavaScript",
  "Node.js",
  "Android",
  "jQuery",
  "Laravel",
  "ExtJS",
  "Convert",
  "VWO",
  "Zend",
];

/** Tools named in the study's own contribution, not the wider role. */
export function stacksNamedIn(project: {
  contribution: readonly string[];
  solution: string;
}) {
  const text = `${project.contribution.join(" ")} ${project.solution}`;
  return namedStacks.filter((name) => text.includes(name));
}

export function adjacentStudies(
  projects: readonly Project[],
  projectId: string,
) {
  const studies = publishedProjects(projects);
  const index = studies.findIndex((item) => item.id === projectId);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: studies[index - 1],
    next: studies[index + 1],
  };
}

export function studiesForDistrict(
  projects: readonly Project[],
  districtId: string,
) {
  return publishedProjects(projects).filter((project) =>
    project.districtIds.includes(districtId),
  );
}

/** Catalog entries named by the published studies in a district. */
export function catalogForStudies<T extends { id: string }>(
  studies: readonly Project[],
  items: readonly T[],
  key: "capabilityIds" | "technologyIds" | "principleIds",
) {
  const ids = new Set(studies.flatMap((study) => study[key]));
  return items.filter((item) => ids.has(item.id));
}

/** Static export requires one path. This slug renders the not-found page. */
export const emptyProjectSlug = "_placeholder";

export function projectStaticParams(projects: readonly Project[]) {
  const params = publishedProjects(projects).map((project) => ({
    slug: project.slug,
  }));
  return params.length > 0 ? params : [{ slug: emptyProjectSlug }];
}
