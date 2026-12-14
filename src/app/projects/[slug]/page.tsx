import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/content/CaseStudy";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";
import {
  emptyProjectSlug,
  projectStaticParams,
  publishedProjects,
} from "@/lib/content/publish";

/** A slug that is not a published study renders the not-found page. */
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

  const eyebrow =
    project.visibility === "anonymized"
      ? "Anonymized case study"
      : project.outcomes.length === 0
        ? "Self-reported case study"
        : "Case study";

  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow={eyebrow}
        title={project.title}
        lede={project.summary}
        crumbs={[{ href: "/projects", label: "Work" }]}
        mark="work"
      />
      <CaseStudy project={project} />
    </Main>
  );
}
