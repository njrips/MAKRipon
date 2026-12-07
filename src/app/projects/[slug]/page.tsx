import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/content/CaseStudy";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";
import {
  emptyProjectSlug,
  projectStaticParams,
  publishedProjects,
} from "@/lib/content/publish";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectStaticParams(site.projects);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = publishedProjects(site.projects).find(
    (item) => item.slug === slug,
  );
  if (!project || slug === emptyProjectSlug) return { title: "Work" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = publishedProjects(site.projects).find(
    (item) => item.slug === slug,
  );
  if (!project || slug === emptyProjectSlug) notFound();

  return (
    <Main>
      <CaseStudy project={project} />
    </Main>
  );
}
