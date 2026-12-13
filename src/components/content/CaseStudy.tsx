import Link from "next/link";
import { DecisionDetails } from "@/components/content/DecisionDetails";
import { site } from "@/content/site";
import { publishedDecisions } from "@/lib/content/publish";
import type { Project } from "@/schemas/content";

function PeriodLine({
  period,
}: {
  period: { start?: string; end?: string } | undefined;
}) {
  const dates = [period?.start, period?.end].filter((value): value is string =>
    Boolean(value),
  );
  if (dates.length === 0) return null;

  return <p className="mt-2 text-sm text-muted">Period: {dates.join(" — ")}</p>;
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

  return (
    <article className="mx-auto w-full max-w-[76rem] px-6 pb-16">
      <header className="pt-16">
        <p className="text-sm font-medium tracking-wide text-accent">
          Case study
          {project.visibility === "anonymized" ? " · Anonymized" : ""}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
          {project.summary}
        </p>
      </header>

      <section className="mt-10 max-w-2xl">
        <h2 className="text-lg font-semibold tracking-tight">Context</h2>
        <p className="mt-3 leading-7 text-muted">{project.context}</p>
        <p className="mt-4 text-sm text-muted">Role: {project.role}</p>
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
    </article>
  );
}
