import { formatPeriod } from "@/lib/content/portfolio-graph";
import { stacksNamedIn } from "@/lib/content/publish";
import type { Project, SiteContent } from "@/schemas/content";

/** Plain-text copy of the published case study. Private studies are never exported. */
export function studyBrief(
  project: Project,
  content: SiteContent,
): string | null {
  if (project.visibility === "private") return null;
  const lines: string[] = [
    project.title,
    content.profile.name ?? "",
    `https://makripon.com/projects/${project.slug}/`,
    "",
    project.visibility === "anonymized"
      ? "Anonymized case study"
      : project.outcomes.length === 0
        ? "Self-reported case study"
        : "Case study",
    "",
    project.summary,
  ];
  const add = (title: string, values: readonly (string | undefined)[]) => {
    const present = values.filter((value): value is string => Boolean(value));
    if (present.length === 0) return;
    lines.push("", title.toUpperCase());
    if (present.length === 1) lines.push(present[0]);
    else lines.push(...present.map((value) => `- ${value}`));
  };
  add("Context", [project.context]);
  add("Role", [project.role]);
  const period = formatPeriod(project.period);
  if (period) add("Recorded period", [period]);
  add("Contribution", project.contribution);
  add("Constraints", project.constraints ?? []);
  add("Alternatives", project.alternatives ?? []);
  add("Architecture", [project.architecture]);
  add("Implementation", [project.solution]);
  add(
    "Decisions",
    content.decisions
      .filter(
        (decision) =>
          decision.visibility !== "private" &&
          project.decisionIds.includes(decision.id),
      )
      .map((decision) => `${decision.title}: ${decision.decision}`),
  );
  add("Validation", project.validation);
  add(
    "Outcomes",
    project.outcomes.map((outcome) =>
      outcome.verified && outcome.evidenceIds.length > 0
        ? outcome.description
        : `${outcome.description} (self-reported)`,
    ),
  );
  add("Lessons", project.lessons);
  add("Tools named in this study", stacksNamedIn(project));
  add(
    "Districts",
    content.districts
      .filter((district) => project.districtIds.includes(district.id))
      .map((district) => district.name),
  );
  return `${lines.filter((line, index) => !(index === 1 && line === "")).join("\n")}\n`;
}
