import { contentSchema, type SiteContent } from "@/schemas/content";

const blockedPattern =
  /-----BEGIN |sk_live_|AKIA[0-9A-Z]{16}|password\s*=|api[_-]?key\s*[:=]/i;

function calendarValue(value: string) {
  const [year, month = "01", day = "01"] = value.split("-");
  return `${year}-${month}-${day}`;
}

function known(
  ids: readonly string[],
  catalog: ReadonlySet<string>,
  owner: string,
  label: string,
  errors: string[],
) {
  for (const id of ids) {
    if (!catalog.has(id)) {
      errors.push(`${owner} cites unknown ${label} ${id}`);
    }
  }
}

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
  unique(
    content.capabilities.map((item) => item.id),
    "capability id",
    errors,
  );
  unique(
    content.technologies.map((item) => item.id),
    "technology id",
    errors,
  );
  unique(
    content.principles.map((item) => item.id),
    "principle id",
    errors,
  );

  const evidenceById = new Map(content.evidence.map((item) => [item.id, item]));
  const districtIds = new Set(content.districts.map((district) => district.id));
  const decisionIds = new Set(content.decisions.map((item) => item.id));
  const capabilityIds = new Set(content.capabilities.map((item) => item.id));
  const technologyIds = new Set(content.technologies.map((item) => item.id));
  const principleIds = new Set(content.principles.map((item) => item.id));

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
    if (item.end && calendarValue(item.end) < calendarValue(item.start)) {
      errors.push(`Experience ${item.id} ends before it starts`);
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
    if (
      project.period?.start &&
      project.period.end &&
      calendarValue(project.period.end) < calendarValue(project.period.start)
    ) {
      errors.push(`Project ${project.id} ends before it starts`);
    }

    if (project.visibility === "private") {
      errors.push(
        `Project ${project.id} is private and cannot ship in the public content module`,
      );
      continue;
    }

    if (!project.architecture) {
      errors.push(
        `Published project ${project.id} needs an architecture section`,
      );
    }

    known(
      project.districtIds,
      districtIds,
      `Project ${project.id}`,
      "district",
      errors,
    );
    known(
      project.capabilityIds,
      capabilityIds,
      `Project ${project.id}`,
      "capability",
      errors,
    );
    known(
      project.technologyIds,
      technologyIds,
      `Project ${project.id}`,
      "technology",
      errors,
    );
    known(
      project.principleIds,
      principleIds,
      `Project ${project.id}`,
      "principle",
      errors,
    );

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
