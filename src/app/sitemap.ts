import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { publishedProjects } from "@/lib/content/publish";

const siteUrl = "https://makripon.com";

export const dynamic = "force-static";

const paths = [
  "/",
  "/about/",
  "/projects/",
  "/collection/",
  "/experience/",
  "/capabilities/",
  "/insights/",
  "/search/",
  "/guide/",
  "/labs/",
  "/labs/architecture/",
  "/labs/experimentation/",
  "/labs/automation/",
  "/decisions/",
  "/cv/",
  "/contact/",
  "/universe/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const studyPaths = publishedProjects(site.projects).map(
    (project) => `/projects/${project.slug}/`,
  );
  const districtPaths = site.districts.map(
    (district) => `/capabilities/${district.id}/`,
  );
  return [...paths, ...studyPaths, ...districtPaths].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
