import Link from "next/link";
import type { ReactNode } from "react";
import { DecisionDetails } from "@/components/content/DecisionDetails";
import { PageContents } from "@/components/content/PageContents";
import { ProjectPreview } from "@/components/content/ProjectPreview";
import { StudyActions } from "@/components/content/StudyActions";
import { studyBrief } from "@/lib/content/study-brief";
import { site } from "@/content/site";
import {
  buildPortfolioGraph,
  formatPeriod,
  homeMapHref,
  relatedStudies,
} from "@/lib/content/portfolio-graph";
import {
  adjacentStudies,
  publishedDecisions,
  publishedExperience,
  stacksNamedIn,
  studiesForOrganization,
} from "@/lib/content/publish";
import type { Project } from "@/schemas/content";

// TODO(owner): Supply and approve constraints, alternatives, decisions,
// validation, evidenced outcomes, and lessons before adding them to a study.

function RelatedList({
  title,
  items,
}: {
  title: string;
  items: { id: string; href?: string; label: string }[];
}) {
  if (items.length === 0) return null;

  return (
    <section className="mt-8">
      <h3 className="text-base font-semibold tracking-tight">{title}</h3>
      <ul className="mt-2 flex flex-wrap gap-x-5 text-sm">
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

function TextList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 leading-7 text-muted">
      {items.map((item, index) => (
        <li key={`${index}-${item}`}>{item}</li>
      ))}
    </ul>
  );
}

type Chapter = {
  id: string;
  title: string;
  content: ReactNode | null;
};

export function CaseStudy({ project }: { project: Project }) {
  const graph = buildPortfolioGraph(site);
  const view = graph.studies.find((item) => item.id === project.id);
  const evidenceById = new Map(
    site.evidence
      .filter((item) => item.approvalStatus !== "not-for-publication")
      .map((item) => [item.id, item]),
  );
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
  const sameEmployer = employer
    ? studiesForOrganization(site.projects, employer.organization).filter(
        (item) => item.id !== project.id,
      )
    : [];
  const related = relatedStudies(graph, project.slug);
  const period = formatPeriod(project.period);
  const brief = studyBrief(project, site);
  const labs = [
    ...new Map(
      districts.flatMap((district) => {
        const action = graph.districts.find(
          (item) => item.id === district.id,
        )?.action;
        return action?.href.startsWith("/labs/")
          ? [[action.href, action] as const]
          : [];
      }),
    ).values(),
  ];

  const chapters: Chapter[] = [
    {
      id: "study-context",
      title: "Context",
      content: (
        <>
          <p className="mt-3 leading-7 text-muted">{project.context}</p>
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
          {period ? (
            <p className="mt-2 text-sm text-muted">Period: {period}</p>
          ) : null}
        </>
      ),
    },
    {
      id: "study-role",
      title: "Role",
      content: <p className="mt-3 leading-7 text-muted">{project.role}</p>,
    },
    {
      id: "study-contribution",
      title: "Contribution",
      content:
        project.contribution.length > 0 ? (
          <TextList items={project.contribution} />
        ) : null,
    },
    {
      id: "study-constraints",
      title: "Constraints",
      content: project.constraints?.length ? (
        <TextList items={project.constraints} />
      ) : null,
    },
    {
      id: "study-alternatives",
      title: "Alternatives",
      content: project.alternatives?.length ? (
        <TextList items={project.alternatives} />
      ) : null,
    },
    ...(project.architecture
      ? [
          {
            id: "study-architecture",
            title: "Architecture",
            content: (
              <p className="mt-3 leading-7 text-muted">
                {project.architecture}
              </p>
            ),
          },
        ]
      : []),
    {
      id: "study-implementation",
      title: "Implementation",
      content: <p className="mt-3 leading-7 text-muted">{project.solution}</p>,
    },
    {
      id: "study-decisions",
      title: "Decisions",
      content:
        decisions.length > 0 ? (
          <ul className="mt-3 max-w-3xl space-y-4">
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
        ) : null,
    },
    {
      id: "study-validation",
      title: "Validation",
      content:
        project.validation.length > 0 ? (
          <TextList items={project.validation} />
        ) : null,
    },
    {
      id: "study-outcomes",
      title: "Outcomes",
      content:
        project.outcomes.length > 0 ? (
          <ul className="mt-3 max-w-3xl space-y-4">
            {project.outcomes.map((outcome) => (
              <li key={outcome.description}>
                <p className="text-muted">{outcome.description}</p>
                <ul className="mt-2 list-disc pl-5 text-sm text-muted">
                  {outcome.evidenceIds.map((id) => {
                    const evidence = evidenceById.get(id);
                    if (!evidence) return null;
                    return (
                      <li key={id}>
                        {evidence.capturedAt
                          ? `${evidence.title} (${evidence.capturedAt})`
                          : evidence.title}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        ) : null,
    },
    {
      id: "study-lessons",
      title: "Lessons",
      content:
        project.lessons.length > 0 ? (
          <TextList items={project.lessons} />
        ) : null,
    },
  ];

  const published = chapters.filter((chapter) => chapter.content !== null);
  const missing = chapters.filter((chapter) => chapter.content === null);
  const sections = [
    { id: "study-overview", label: "Overview" },
    ...published.map(({ id, title }) => ({ id, label: title })),
    { id: "study-connections", label: "Connections" },
    ...(missing.length > 0
      ? [{ id: "study-unpublished", label: "Unpublished details" }]
      : []),
    ...(related.length > 0
      ? [{ id: "study-related", label: "Related studies" }]
      : []),
  ];

  const comparison = view
    ? [view.slug, ...related.slice(0, 2).map((item) => item.study.slug)]
    : [];

  return (
    <article className="mx-auto w-full max-w-[76rem] px-6 py-10">
      {stacks.length > 0 ? (
        <ul
          className="flex flex-wrap gap-2"
          aria-label="Tools named in this study"
        >
          {stacks.map((name) => {
            const technology = site.technologies.find(
              (item) => item.name === name,
            );
            return (
              <li key={name}>
                {technology ? (
                  <Link
                    href={`/capabilities/#${technology.id}`}
                    className="inline-flex min-h-11 items-center rounded-lg border border-line px-3 font-mono text-xs text-muted underline-offset-4 hover:underline"
                  >
                    {name}
                  </Link>
                ) : (
                  <span className="border border-line px-2 py-1 font-mono text-xs text-muted">
                    {name}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}

      <section
        id="study-overview"
        aria-labelledby="study-overview-heading"
        className={`grid gap-6 rounded-2xl border border-line bg-paper p-4 sm:p-6 lg:grid-cols-2 ${
          stacks.length > 0 ? "mt-8" : ""
        }`}
      >
        <div className="min-w-0">
          <h2
            id="study-overview-heading"
            className="text-xl font-semibold tracking-tight"
          >
            At a glance
          </h2>
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-xs text-muted">Published role</dt>
              <dd className="mt-1 font-medium">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted">Recorded period</dt>
              <dd className="mt-1 font-medium">{period ?? "Not published"}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted">Context</dt>
              <dd className="mt-1">{project.context}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted">Evidence</dt>
              <dd className="mt-1">
                {view?.evidenceStatus ?? "Self-reported"}
              </dd>
            </div>
          </dl>
          <div className="mt-4 border-t border-line pt-4 text-sm">
            <p className="font-mono text-xs text-muted">
              Individual contribution
            </p>
            <p className="mt-1 leading-6">
              {project.contribution[0] ?? "Not published"}
            </p>
            {project.contribution.length > 1 ? (
              <a
                href="#study-contribution"
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                Read all {project.contribution.length} contributions
              </a>
            ) : null}
          </div>
        </div>
        <ProjectPreview slug={project.slug} size="detail" transition />
      </section>

      {brief ? <StudyActions slug={project.slug} brief={brief} /> : null}

      <div className="case-layout mt-10">
        <aside className="min-w-0">
          <div className="lg:hidden">
            <details className="rounded-xl border border-line bg-paper px-4">
              <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">
                Case study contents
              </summary>
              <nav aria-label="Case study contents" className="pb-3">
                <ol className="text-sm">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex min-h-11 items-center underline-offset-4 hover:underline"
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>
          </div>
          <div className="hidden lg:block">
            <PageContents sections={sections} rail />
          </div>
        </aside>

        <div className="case-body">
          {published.map((chapter, index) => (
            <section
              key={chapter.id}
              id={chapter.id}
              aria-labelledby={`${chapter.id}-heading`}
              className={`case-chapter max-w-3xl ${index > 0 ? "mt-6" : ""}`}
            >
              <h2
                id={`${chapter.id}-heading`}
                className="text-lg font-semibold tracking-tight"
              >
                {chapter.title}
              </h2>
              {chapter.content}
            </section>
          ))}

          <section
            id="study-connections"
            aria-labelledby="study-connections-heading"
            className="mt-12 border-t border-line pt-10"
          >
            <h2
              id="study-connections-heading"
              className="text-xl font-semibold tracking-tight"
            >
              Connections
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              How this published study is filed across the portfolio. This map
              shows catalog relationships.
            </p>

            <figure className="mt-5 rounded-2xl border border-line bg-paper p-4 sm:p-5">
              <div className="case-scope">
                <div className="rounded-xl border border-accent bg-background p-4">
                  <p className="font-mono text-xs text-muted">Case study</p>
                  <p className="mt-1 font-semibold">{project.title}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-center text-xl text-accent"
                >
                  <span className="md:hidden">↓</span>
                  <span className="hidden md:inline">→</span>
                </span>
                <div className="space-y-3">
                  {districts.length > 0 ? (
                    districts.map((district) => (
                      <div
                        key={district.id}
                        className="rounded-xl border border-line p-3"
                      >
                        <p className="font-medium">{district.name}</p>
                        <div className="mt-1 flex flex-wrap gap-x-4 text-sm">
                          <Link
                            href={homeMapHref(district.id, project.slug)}
                            className="inline-flex min-h-11 items-center underline underline-offset-4"
                          >
                            Show on homepage map
                            <span className="sr-only">: {district.name}</span>
                          </Link>
                          <Link
                            href={`/universe/#${district.id}`}
                            className="inline-flex min-h-11 items-center underline underline-offset-4"
                          >
                            Open in Universe
                            <span className="sr-only">: {district.name}</span>
                          </Link>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted">
                      No district is published for this study.
                    </p>
                  )}
                </div>
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-muted">
                {districts.length > 0
                  ? `${project.title} is filed under ${districts
                      .map((district) => district.name)
                      .join(" and ")}.`
                  : "This study has no published district connection."}
              </figcaption>
            </figure>

            <RelatedList
              title="Districts"
              items={districts.map((item) => ({
                id: item.id,
                href: `/capabilities/${item.id}/`,
                label: item.name,
              }))}
            />
            <RelatedList
              title="Capabilities"
              items={site.capabilities
                .filter((item) => project.capabilityIds.includes(item.id))
                .map((item) => ({
                  id: item.id,
                  href: `/capabilities/#${item.id}`,
                  label: item.name,
                }))}
            />
            <RelatedList
              title="Technologies"
              items={site.technologies
                .filter((item) => project.technologyIds.includes(item.id))
                .map((item) => ({
                  id: item.id,
                  href: `/capabilities/#${item.id}`,
                  label: item.name,
                }))}
            />
            {project.technologyIds.length > 0 && stacks.length === 0 ? (
              <p className="text-sm leading-6 text-muted">
                These technologies are recorded for the wider role.
              </p>
            ) : null}
            <RelatedList
              title="Principles"
              items={site.principles
                .filter((item) => project.principleIds.includes(item.id))
                .map((item) => ({
                  id: item.id,
                  href: `/capabilities/#${item.id}`,
                  label: item.name,
                }))}
            />

            {labs.length > 0 ? (
              <div className="mt-8 rounded-xl border border-dashed border-line p-4">
                <h3 className="font-semibold">Separate demonstration</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  The related district also has a lab with synthetic data. The
                  lab is independent of this study and does not model a client
                  system.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {labs.map((lab) => (
                    <Link
                      key={lab.href}
                      href={lab.href}
                      className="portfolio-button"
                    >
                      {lab.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </section>

          {missing.length > 0 ? (
            <section
              id="study-unpublished"
              aria-labelledby="study-unpublished-heading"
              className="mt-12 rounded-2xl border border-dashed border-line p-5"
            >
              <h2
                id="study-unpublished-heading"
                className="text-lg font-semibold tracking-tight"
              >
                Unpublished details
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                The published record does not contain the following details.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {missing.map((chapter) => (
                  <li
                    key={chapter.id}
                    id={chapter.id}
                    className="rounded-lg border border-line bg-paper px-3 py-2"
                  >
                    <h3 className="text-sm font-medium">{chapter.title}</h3>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {related.length > 0 ? (
            <section
              id="study-related"
              aria-labelledby="study-related-heading"
              className="mt-12"
            >
              <h2
                id="study-related-heading"
                className="text-xl font-semibold tracking-tight"
              >
                Related studies
              </h2>
              <ul className="mt-4 grid gap-4 md:grid-cols-2">
                {related.map(({ study, reasons }) => (
                  <li
                    key={study.slug}
                    className="visual-card flex flex-col overflow-hidden rounded-2xl border border-line bg-paper"
                  >
                    <ProjectPreview slug={study.slug} size="compact" />
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-semibold">
                        <Link
                          href={study.href}
                          className="inline-flex min-h-11 items-center underline underline-offset-4"
                        >
                          {study.title}
                        </Link>
                      </h3>
                      <p className="text-sm leading-6 text-muted">
                        {study.summary}
                      </p>
                      <p className="mt-auto pt-3 text-xs leading-5 text-muted">
                        Shared: {reasons.join(", ")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              {comparison.length > 1 ? (
                <Link
                  href={`/projects/?compare=${encodeURIComponent(
                    comparison.join(","),
                  )}`}
                  className="portfolio-button mt-4"
                >
                  Select these studies for comparison
                </Link>
              ) : null}
            </section>
          ) : null}

          {sameEmployer.length > 0 && employer ? (
            <section className="mt-10">
              <h2 className="text-lg font-semibold tracking-tight">
                Other studies for {employer.organization}
              </h2>
              <ul className="mt-2 flex flex-wrap gap-x-5 text-sm">
                {sameEmployer.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/projects/${item.slug}/`}
                      className="inline-flex min-h-11 items-center underline underline-offset-4"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="visual-panel mt-12 rounded-2xl border border-accent/40 bg-paper p-5 sm:p-6">
            <h2 className="text-lg font-semibold tracking-tight">
              Continue with the full record
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Read the CV or use the published contact details.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/cv/"
                className="portfolio-button portfolio-button-primary"
              >
                Read the CV
              </Link>
              <Link href="/contact/" className="portfolio-button">
                Contact
              </Link>
              <Link href="/projects/" className="portfolio-button">
                All projects
              </Link>
            </div>
          </section>

          {previous || next ? (
            <nav
              aria-label="Studies"
              className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={`/projects/${previous.slug}/`}
                  className="visual-card inline-flex min-h-11 flex-col justify-center rounded-xl border border-line bg-paper p-4"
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
                  className="visual-card inline-flex min-h-11 flex-col justify-center rounded-xl border border-line bg-paper p-4 sm:items-end sm:text-right"
                >
                  <span className="text-xs text-muted">Next</span>
                  <span className="underline underline-offset-4">
                    {next.title}
                  </span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>
      </div>
    </article>
  );
}
