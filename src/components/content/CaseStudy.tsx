import Link from "next/link";
import { DecisionDetails } from "@/components/content/DecisionDetails";
import { site } from "@/content/site";
import {
  adjacentStudies,
  publishedDecisions,
  publishedExperience,
  stacksNamedIn,
  studiesForOrganization,
} from "@/lib/content/publish";
import type { Project } from "@/schemas/content";

function PeriodLine({
  period,
}: {
  period: { start?: string; end?: string } | undefined;
}) {
  if (!period?.start && !period?.end) return null;

  return (
    <p className="mt-2 text-sm text-muted">
      Period: {period?.start ?? "Open"} — {period?.end ?? "Open"}
    </p>
  );
}

function RelatedList({
  title,
  items,
}: {
  title: string;
  items: { id: string; href?: string; label: string }[];
}) {
  if (items.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            {item.href ? (
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                {item.label}
              </Link>
            ) : (
              item.label
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const evidenceById = new Map(site.evidence.map((item) => [item.id, item]));
  const decisions = publishedDecisions(site.decisions).filter((item) =>
    project.decisionIds.includes(item.id),
  );
  const districts = site.districts.filter((item) =>
    project.districtIds.includes(item.id),
  );

  const stacks = stacksNamedIn(project);
  const { previous, next } = adjacentStudies(site.projects, project.id);
  const employer = publishedExperience(site.experience)
    .filter((item) => project.role.includes(item.organization))
    .sort((a, b) => b.organization.length - a.organization.length)[0];
  const related = employer
    ? studiesForOrganization(site.projects, employer.organization).filter(
        (item) => item.id !== project.id,
      )
    : [];

  return (
    <article className="mx-auto w-full max-w-[76rem] px-6 py-10">
      {stacks.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {stacks.map((name) => (
            <li
              key={name}
              className="border border-line px-2 py-1 font-mono text-xs text-muted"
            >
              {name}
            </li>
          ))}
        </ul>
      ) : null}

      <section className={stacks.length > 0 ? "mt-10 max-w-2xl" : "max-w-2xl"}>
        <h2 className="text-lg font-semibold tracking-tight">Context</h2>
        <p className="mt-3 leading-7 text-muted">{project.context}</p>
        <p className="mt-4 text-sm text-muted">Role: {project.role}</p>
        {employer ? (
          <p>
            <Link
              href={`/experience/#${employer.id}`}
              className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
            >
              Open this role
            </Link>
          </p>
        ) : null}
        <PeriodLine period={project.period} />
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight">Contribution</h2>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-muted">
          {project.contribution.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10 max-w-2xl">
        <h2 className="text-lg font-semibold tracking-tight">Solution</h2>
        <p className="mt-3 leading-7 text-muted">{project.solution}</p>
      </section>

      {project.architecture ? (
        <section className="mt-10 max-w-2xl">
          <h2 className="text-lg font-semibold tracking-tight">Architecture</h2>
          <p className="mt-3 leading-7 text-muted">{project.architecture}</p>
        </section>
      ) : null}

      {decisions.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight">Decisions</h2>
          <ul className="mt-3 max-w-2xl space-y-4">
            {decisions.map((item) => (
              <li key={item.id}>
                <h3 className="font-medium">
                  <Link
                    href={`/decisions/#${item.id}`}
                    className="inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    {item.title}
                  </Link>
                </h3>
                <DecisionDetails decision={item} heading="h4" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {project.validation.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight">Validation</h2>
          <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-muted">
            {project.validation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {project.outcomes.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight">Outcomes</h2>
          <ul className="mt-3 max-w-2xl space-y-4">
            {project.outcomes.map((outcome) => (
              <li key={outcome.description}>
                <p className="text-muted">{outcome.description}</p>
                <ul className="mt-2 list-disc pl-5 text-sm text-muted">
                  {outcome.evidenceIds.map((id) => {
                    const evidence = evidenceById.get(id);
                    const label = evidence?.title ?? id;
                    return (
                      <li key={id}>
                        {evidence?.capturedAt
                          ? `${label} (${evidence.capturedAt})`
                          : label}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight">Lessons</h2>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-muted">
          {project.lessons.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <RelatedList
        title="Districts"
        items={districts.map((item) => ({
          id: item.id,
          href: `/capabilities/#${item.id}`,
          label: item.name,
        }))}
      />
      <RelatedList
        title="Capabilities"
        items={site.capabilities
          .filter((item) => project.capabilityIds.includes(item.id))
          .map((item) => ({ id: item.id, label: item.name }))}
      />
      <RelatedList
        title="Technologies"
        items={site.technologies
          .filter((item) => project.technologyIds.includes(item.id))
          .map((item) => ({ id: item.id, label: item.name }))}
      />
      <RelatedList
        title="Principles"
        items={site.principles
          .filter((item) => project.principleIds.includes(item.id))
          .map((item) => ({ id: item.id, label: item.name }))}
      />
      {related.length > 0 && employer ? (
        <RelatedList
          title={`Other studies for ${employer.organization}`}
          items={related.map((item) => ({
            id: item.id,
            href: `/projects/${item.slug}/`,
            label: item.title,
          }))}
        />
      ) : null}
      {previous || next ? (
        <nav
          aria-label="Studies"
          className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}/`}
              className="inline-flex min-h-11 flex-col justify-center"
            >
              <span className="text-xs text-muted">Previous</span>
              <span className="underline underline-offset-4">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}/`}
              className="inline-flex min-h-11 flex-col justify-center sm:items-end sm:text-right"
            >
              <span className="text-xs text-muted">Next</span>
              <span className="underline underline-offset-4">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
