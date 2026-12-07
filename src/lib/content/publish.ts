import type { Experience, Project } from "@/schemas/content";

export function publishedProjects(projects: readonly Project[]): Project[] {
  return projects.filter((project) => project.visibility !== "private");
}

export function publishedExperience(
  items: readonly Experience[],
): Experience[] {
  return items.filter((item) => item.visibility !== "private");
}
