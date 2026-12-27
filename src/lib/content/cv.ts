import { z } from "zod";
import {
  publishedExperience,
  publishedProjects,
  studiesForOrganization,
} from "@/lib/content/publish";
import type { SiteContent } from "@/schemas/content";

export type CvSection = {
  title: string;
  entries: {
    title: string;
    meta?: string;
    summary: string;
    bullets: string[];
    href?: string;
    anchor?: string;
  }[];
};

export type CvDocument = {
  name: string;
  role: string;
  contact: string | null;
  promise: string;
  label: string;
  sections: CvSection[];
  technologies: string[];
};

export function cvOptions(content: SiteContent) {
  return [
    {
      id: "concise",
      label: "Concise CV",
      description:
        "Every published role with a short summary, followed by selected case studies.",
      href: "/cv.pdf",
    },
    {
      id: "full",
      label: "Full CV",
      description:
        "Every published role, every contribution, and all published case studies.",
      href: "/cv-full.pdf",
    },
    ...content.districts
      .filter((district) =>
        publishedProjects(content.projects).some((project) =>
          project.districtIds.includes(district.id),
        ),
      )
      .map((district) => ({
        id: district.id,
        label: district.name,
        description: `Every published role, with detailed contributions for related roles and the case studies filed under ${district.name}.`,
        href: `/cv-${district.id}.pdf`,
      })),
  ];
}

const versionSchema = z.string().min(1).max(80);

export function parseCvVersion(search: string, ids: readonly string[]) {
  const values = new URLSearchParams(search).getAll("version");
  const parsed = versionSchema.safeParse(values.length === 1 ? values[0] : "");
  return parsed.success && ids.includes(parsed.data) ? parsed.data : "concise";
}

const featured = [
  "splitbase-client-experiments",
  "wubbleyou-experiments",
  "apparel-erp",
];

export function buildCv(content: SiteContent, id = "concise"): CvDocument {
  const option = cvOptions(content).find((item) => item.id === id);
  if (!option) throw new Error(`Unknown CV version: ${id}`);
  const projects = publishedProjects(content.projects);
  const roles = publishedExperience(content.experience);
  const focused = id !== "concise" && id !== "full";
  const selected = focused
    ? projects.filter((project) => project.districtIds.includes(id))
    : id === "full"
      ? projects
      : featured.flatMap((slug) =>
          projects.filter((project) => project.slug === slug),
        );

  const technologyIds = new Set(
    selected.flatMap((project) => project.technologyIds),
  );

  return {
    name: content.profile.name ?? "Profile",
    role: content.profile.role ?? "",
    contact: content.profile.contact,
    promise: content.profile.promise,
    label: option.label,
    sections: [
      {
        title: "Experience",
        entries: roles.map((role) => {
          const related = studiesForOrganization(selected, role.organization);
          return {
            title: role.title,
            anchor: role.id,
            meta: `${role.organization} | ${role.start} to ${role.end ?? "Open"}${role.visibility === "anonymized" ? " | Anonymized record" : ""}`,
            summary: role.summary,
            bullets:
              id === "full" ||
              (focused && related.length > 0) ||
              (id === "concise" && role.id === roles[0]?.id)
                ? [...role.contribution]
                : id === "concise"
                  ? role.contribution.slice(0, 1)
                  : [],
          };
        }),
      },
      {
        title: focused ? `Case studies: ${option.label}` : "Case studies",
        entries: selected.map((project) => ({
          title: project.title,
          meta:
            [
              project.period?.start
                ? `${project.period.start} to ${project.period.end ?? "Open"}`
                : "",
              project.visibility === "anonymized" ? "Anonymized record" : "",
            ]
              .filter(Boolean)
              .join(" | ") || undefined,
          summary: project.summary,
          bullets: id === "full" || focused ? [...project.contribution] : [],
          href: `https://makripon.com/projects/${project.slug}/`,
        })),
      },
    ],
    technologies: content.technologies
      .filter((technology) => !focused || technologyIds.has(technology.id))
      .map((technology) => technology.name),
  };
}

export function cvText(cv: CvDocument): string {
  const lines = [
    cv.name,
    cv.role,
    cv.contact ?? "",
    "https://makripon.com/",
    "",
    cv.promise,
  ];
  for (const section of cv.sections) {
    if (section.entries.length === 0) continue;
    lines.push("", section.title.toUpperCase());
    for (const entry of section.entries) {
      lines.push("", entry.title);
      if (entry.meta) lines.push(entry.meta);
      lines.push(entry.summary);
      lines.push(...entry.bullets.map((bullet) => `- ${bullet}`));
      if (entry.href) lines.push(entry.href);
    }
  }
  if (cv.technologies.length > 0) {
    lines.push(
      "",
      "TECHNOLOGY EXPOSURE",
      cv.technologies.join(", "),
      "Exposure, not a mastery claim.",
    );
  }
  return `${lines.join("\n")}\n`;
}
