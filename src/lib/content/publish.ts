import type { Decision, Experience, Project } from "@/schemas/content";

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

/** Static export requires one path. This slug renders the not-found page. */
export const emptyProjectSlug = "_placeholder";

export function projectStaticParams(projects: readonly Project[]) {
  const params = publishedProjects(projects).map((project) => ({
    slug: project.slug,
  }));
  return params.length > 0 ? params : [{ slug: emptyProjectSlug }];
}
