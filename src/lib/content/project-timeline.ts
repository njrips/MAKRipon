import {
  filterStudies,
  type ExplorationState,
  type PortfolioGraph,
  type StudyView,
} from "@/lib/content/portfolio-graph";

export function projectTimeline(
  studies: readonly StudyView[],
  order: ExplorationState["sort"] = "published",
) {
  const groups = new Map<
    string,
    { key: string; period: string; start: string | null; studies: StudyView[] }
  >();
  for (const study of studies) {
    const key = study.period ?? "unpublished";
    const group = groups.get(key);
    if (group) group.studies.push(study);
    else
      groups.set(key, {
        key,
        period: study.period ?? "Period not published",
        start: study.start,
        studies: [study],
      });
  }
  const direction = order === "oldest" ? 1 : -1;
  return [...groups.values()].sort((a, b) => {
    if (!a.start && !b.start) return 0;
    if (!a.start) return 1;
    if (!b.start) return -1;
    return direction * a.start.localeCompare(b.start);
  });
}

export function projectCollection(studies: readonly StudyView[]): string {
  const lines = [
    "M.A.K. Ripon — Published engineering case studies",
    "",
    `${studies.length} ${studies.length === 1 ? "case study" : "case studies"}`,
  ];
  for (const study of studies) {
    lines.push(
      "",
      study.title,
      `https://makripon.com${study.href}`,
      `Evidence: ${study.evidenceStatus}`,
    );
    if (study.period) lines.push(`Recorded period: ${study.period}`);
    lines.push(`Role: ${study.role}`, "", study.summary);
    if (study.contribution.length > 0) {
      lines.push(
        "",
        "Individual contribution:",
        ...study.contribution.map((item) => `- ${item}`),
      );
    }
    if (study.tools.length > 0)
      lines.push(`Tools named in this study: ${study.tools.join(", ")}`);
    if (study.districts.length > 0)
      lines.push(
        `Districts: ${study.districts.map((item) => item.name).join(", ")}`,
      );
    if (study.outcomes.length > 0)
      lines.push(...study.outcomes.map((item) => `Outcome: ${item}`));
  }
  return `${lines.join("\n")}\n`;
}

export function filterRecovery(graph: PortfolioGraph, state: ExplorationState) {
  const options: {
    label: string;
    patch: Partial<ExplorationState>;
  }[] = [];
  if (state.filter !== "all")
    options.push({ label: "Remove district filter", patch: { filter: "all" } });
  if (state.tool !== "all")
    options.push({
      label: "Remove technology filter",
      patch: { tool: "all" },
    });
  if (state.q.trim()) options.push({ label: "Clear search", patch: { q: "" } });
  if (options.length < 2) return [];
  return options
    .map((option) => ({
      ...option,
      count: filterStudies(graph, {
        ...state,
        ...option.patch,
        work: "all",
      }).length,
    }))
    .filter((option) => option.count > 0)
    .sort((a, b) => b.count - a.count);
}
