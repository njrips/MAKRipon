import { contentSchema, type SiteContent } from "@/schemas/content";

const blockedPattern =
  /-----BEGIN |sk_live_|AKIA[0-9A-Z]{16}|password\s*=|api[_-]?key\s*[:=]/i;

function unique(values: string[], label: string, errors: string[]) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) {
      errors.push(`Duplicate ${label}: ${value}`);
    }
    seen.add(value);
  }
}

function scanStrings(value: unknown, path: string, errors: string[]) {
  if (typeof value === "string" && blockedPattern.test(value)) {
    errors.push(`Blocked secret-like text at ${path}`);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      scanStrings(item, `${path}[${index}]`, errors),
    );
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      scanStrings(child, `${path}.${key}`, errors);
    }
  }
}

export function validateContent(input: SiteContent): string[] {
  const errors: string[] = [];
  const parsed = contentSchema.safeParse(input);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`${issue.path.join(".") || "content"}: ${issue.message}`);
    }
    return errors;
  }

  const content = parsed.data;
  unique(
    content.projects.map((project) => project.id),
    "project id",
    errors,
  );
  unique(
    content.projects.map((project) => project.slug),
    "project slug",
    errors,
  );
  unique(
    content.evidence.map((item) => item.id),
    "evidence id",
    errors,
  );
  unique(
    content.districts.map((district) => district.id),
    "district id",
    errors,
  );

  unique(
    content.experience.map((item) => item.id),
    "experience id",
    errors,
  );

  unique(
    content.decisions.map((item) => item.id),
    "decision id",
    errors,
  );

  const evidenceById = new Map(content.evidence.map((item) => [item.id, item]));
  const districtIds = new Set(content.districts.map((district) => district.id));
  const decisionIds = new Set(content.decisions.map((item) => item.id));

  for (const item of content.decisions) {
    if (item.visibility === "private") {
      errors.push(
        `Decision ${item.id} is private and cannot ship in the public content module`,
      );
    }
    for (const evidenceId of item.evidenceIds ?? []) {
      const evidence = evidenceById.get(evidenceId);
      if (!evidence) {
        errors.push(`Decision ${item.id} cites missing evidence ${evidenceId}`);
      } else if (evidence.approvalStatus === "not-for-publication") {
        errors.push(
          `Decision ${item.id} cites unpublished evidence ${evidenceId}`,
        );
      }
    }
  }

  for (const item of content.experience) {
    if (item.visibility === "private") {
      errors.push(
        `Experience ${item.id} is private and cannot ship in the public content module`,
      );
    }
  }

  for (const item of content.evidence) {
    if (item.approvalStatus === "not-for-publication") {
      errors.push(
        `Evidence ${item.id} is not for publication and cannot ship in the public content module`,
      );
    }
  }

  for (const project of content.projects) {
    if (project.visibility === "private") {
      errors.push(
        `Project ${project.id} is private and cannot ship in the public content module`,
      );
      continue;
    }

    if (project.visibility === "public" && !project.architecture) {
      errors.push(`Public project ${project.id} needs an architecture section`);
    }

    for (const districtId of project.districtIds) {
      if (!districtIds.has(districtId)) {
        errors.push(
          `Project ${project.id} cites unknown district ${districtId}`,
        );
      }
    }

    for (const decisionId of project.decisionIds) {
      const decision = content.decisions.find((item) => item.id === decisionId);
      if (!decisionIds.has(decisionId) || !decision) {
        errors.push(
          `Project ${project.id} cites missing decision ${decisionId}`,
        );
      } else if (decision.visibility === "private") {
        errors.push(
          `Project ${project.id} cites private decision ${decisionId}`,
        );
      }
    }

    for (const outcome of project.outcomes) {
      if (!outcome.verified) {
        errors.push(
          `Project ${project.id} has an unverified outcome in public content`,
        );
      }
      if (outcome.evidenceIds.length === 0) {
        errors.push(`Project ${project.id} has an outcome with no evidence`);
      }
      for (const evidenceId of outcome.evidenceIds) {
        const evidence = evidenceById.get(evidenceId);
        if (!evidence) {
          errors.push(
            `Project ${project.id} cites missing evidence ${evidenceId}`,
          );
          continue;
        }
        if (evidence.approvalStatus === "not-for-publication") {
          errors.push(
            `Project ${project.id} cites unpublished evidence ${evidenceId}`,
          );
        }
      }
    }
  }

  scanStrings(content, "content", errors);
  return errors;
}
