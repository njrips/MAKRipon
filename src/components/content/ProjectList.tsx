import Link from "next/link";
import { ProjectPreview } from "@/components/content/ProjectPreview";
import { StatusChip } from "@/components/content/StatusChip";
import { publishedProjects, stacksNamedIn } from "@/lib/content/publish";
import type { Project } from "@/schemas/content";

function StackNames({
  project,
}: {
  project: { contribution: readonly string[]; solution: string };
}) {
  const names = stacksNamedIn(project);
  if (names.length === 0) return null;

  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {names.map((name) => (
        <li
          key={name}
          className="border border-line px-2 py-1 font-mono text-xs text-muted"
        >
          {name}
        </li>
      ))}
    </ul>
  );
}

export function ProjectList({
  projects,
  heading = "h2",
  layout = "list",
}: {
  projects: readonly Project[];
  heading?: "h2" | "h3";
  layout?: "list" | "cards";
}) {
  const Title = heading;
  const visible = publishedProjects(projects);

  if (visible.length === 0) {
    return (
      <p className="border border-dashed border-line px-5 py-8 text-sm text-muted">
        No approved case studies yet.
      </p>
    );
  }

  return (
    <ul
      className={
        layout === "cards"
          ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          : "divide-y divide-line border-y border-line"
      }
    >
      {visible.map((project) => (
        <li
          key={project.id}
          className={
            layout === "cards"
              ? "group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-paper/90 transition-all hover:border-accent/55 hover:shadow-[0_0_28px_rgba(90,212,240,0.12)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
              : "relative py-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
          }
        >
          {layout === "cards" ? (
            <ProjectPreview slug={project.slug} transition />
          ) : null}
          <div
            className={
              layout === "cards" ? "flex flex-1 flex-col p-5" : undefined
            }
          >
            <Title className="text-lg font-semibold tracking-tight text-ink">
              <Link
                href={`/projects/${project.slug}/`}
                className="inline-flex min-h-11 items-center underline underline-offset-4 after:absolute after:inset-0"
              >
                {project.title}
              </Link>
            </Title>
            {project.outcomes.length === 0 ? (
              <p className="mt-2">
                <StatusChip>Self-reported</StatusChip>
              </p>
            ) : null}
            {project.visibility === "anonymized" ? (
              <p className="mt-2 text-sm text-muted">Anonymized record</p>
            ) : null}
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              {project.summary}
            </p>
            {layout === "cards" ? (
              <div className="mt-auto flex justify-end pt-4" aria-hidden="true">
                <span className="inline-flex size-8 items-center justify-center rounded-full border border-accent/35 text-sm text-accent transition-colors group-hover:border-accent group-hover:bg-accent/15">
                  →
                </span>
              </div>
            ) : null}
            {layout === "list" ? (
              <p className="mt-3 text-sm text-muted">Role: {project.role}</p>
            ) : null}
            {layout === "list" ? <StackNames project={project} /> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
