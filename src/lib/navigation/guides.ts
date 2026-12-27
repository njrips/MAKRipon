import { z } from "zod";
import { featuredSlugs } from "@/lib/content/portfolio-graph";
import { publishedProjects } from "@/lib/content/publish";
import type { SiteContent } from "@/schemas/content";

export type GuideStop = {
  title: string;
  description: string;
  href: string;
};

export type Guide = {
  id: "recruiter" | "technical" | "collaborator" | "explorer";
  title: string;
  description: string;
  stops: GuideStop[];
};

export function buildGuides(content: SiteContent): Guide[] {
  const projects = publishedProjects(content.projects);
  const featured = featuredSlugs.flatMap((slug) =>
    projects.filter((project) => project.slug === slug),
  );
  const study = (slug: string): GuideStop[] =>
    projects
      .filter((project) => project.slug === slug)
      .map((project) => ({
        title: project.title,
        description: project.summary,
        href: `/projects/${project.slug}/`,
      }));
  const first = featured[0] ?? projects[0];

  return [
    {
      id: "recruiter",
      title: "Quick career overview",
      description:
        "For recruiters and hiring managers: the profile, career history, a featured case study, the CV, and contact details.",
      stops: [
        {
          title: "About",
          description: content.profile.promise,
          href: "/about/",
        },
        {
          title: "Career history",
          description:
            "Review the published roles and individual contributions.",
          href: "/experience/",
        },
        ...(first ? study(first.slug) : []),
        {
          title: "CV",
          description: "Choose a concise, full, or focused version of the CV.",
          href: "/cv/",
        },
        {
          title: "Contact",
          description: "Find the published contact details.",
          href: "/contact/",
        },
      ],
    },
    {
      id: "technical",
      title: "Technical review",
      description:
        "For engineering reviewers: systems, architecture records, supporting evidence, and a synthetic simulation.",
      stops: [
        {
          title: "Systems Architecture",
          description:
            content.districts.find((district) => district.id === "systems")
              ?.summary ?? "Explore the systems district.",
          href: "/capabilities/systems/",
        },
        ...study("apparel-erp"),
        ...study("doctor-registration"),
        {
          title: "Evidence ledger",
          description:
            "See which published statements are self-reported or synthetic.",
          href: "/insights/#ledger",
        },
        {
          title: "Architecture lab",
          description:
            "Change the inputs of a synthetic capacity model and compare scenarios.",
          href: "/labs/architecture/",
        },
      ],
    },
    {
      id: "collaborator",
      title: "Commerce and collaboration",
      description:
        "For clients and collaborators: storefront work, experiments, the engineering approach, and contact details.",
      stops: [
        ...study("splitbase-client-experiments"),
        ...study("wubbleyou-experiments"),
        {
          title: "Commerce CV",
          description:
            "Read the career record focused on commerce and experimentation.",
          href: projects.some((project) =>
            project.districtIds.includes("commerce"),
          )
            ? "/cv/?version=commerce"
            : "/cv/",
        },
        {
          title: "Experimentation lab",
          description: "Plan and analyze an experiment using synthetic data.",
          href: "/labs/experimentation/",
        },
        {
          title: "Engineering approach",
          description:
            "Read the steps used to approach an engineering problem.",
          href: "/insights/#approach",
        },
        {
          title: "Contact",
          description: "Find the published contact details.",
          href: "/contact/",
        },
      ],
    },
    {
      id: "explorer",
      title: "Explore the districts",
      description:
        "Start with the accessible 2D map, then visit related districts and the automation lab.",
      stops: [
        {
          title: "Engineering Universe map",
          description: "Explore the six districts in the 2D map.",
          href: "/universe/?view=2d",
        },
        {
          title: "Capabilities",
          description: "Browse capabilities, technologies, and principles.",
          href: "/capabilities/#catalog",
        },
        {
          title: "Automation & Intelligence",
          description:
            content.districts.find((district) => district.id === "automation")
              ?.summary ?? "Explore the automation district.",
          href: "/capabilities/automation/",
        },
        {
          title: "Automation lab",
          description:
            "Step through a synthetic workflow with retries and approvals.",
          href: "/labs/automation/",
        },
      ],
    },
  ];
}

export function guideHref(guide: Guide, index: number): string {
  const stop = guide.stops[index];
  if (!stop) return `/guide/#${guide.id}`;
  const url = new URL(stop.href, "https://makripon.com");
  url.searchParams.set("guide", `${guide.id}.${index + 1}`);
  return `${url.pathname}${url.search}${url.hash}`;
}

const guideParam = z.string().regex(/^[a-z]+\.[1-9]\d?$/);

function normalizePath(path: string) {
  return path.endsWith("/") ? path : `${path}/`;
}

export function currentGuide(
  guides: readonly Guide[],
  pathname: string,
  search: string,
) {
  const values = new URLSearchParams(search).getAll("guide");
  if (values.length !== 1) return null;
  const parsed = guideParam.safeParse(values[0]);
  if (!parsed.success) return null;
  const [id, step] = parsed.data.split(".");
  const guide = guides.find((item) => item.id === id);
  const index = Number(step) - 1;
  const stop = guide?.stops[index];
  if (!guide || !stop) return null;
  const expected = new URL(stop.href, "https://makripon.com").pathname;
  if (normalizePath(pathname) !== normalizePath(expected)) return null;
  return { guide, index, stop };
}
