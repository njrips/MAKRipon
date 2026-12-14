import Link from "next/link";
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
          ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          : "divide-y divide-line border-y border-line"
      }
    >
      {visible.map((project) => (
        <li
          key={project.id}
          className={
            layout === "cards"
              ? "relative flex flex-col overflow-hidden rounded-2xl border border-accent/25 bg-paper p-5 transition-colors hover:border-accent/60 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
              : "relative py-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
          }
        >
          {layout === "cards" ? (
            <div
              aria-hidden="true"
              className="mb-4 h-24 rounded-xl border border-accent/20 bg-[radial-gradient(circle_at_30%_20%,rgba(90,212,240,0.35),transparent_55%),linear-gradient(160deg,#12304a,#07111f)]"
            />
          ) : null}
          <Title className="text-xl font-semibold tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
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
          <p className="mt-2 max-w-2xl text-muted">{project.summary}</p>
          {layout === "list" ? (
            <p className="mt-3 text-sm text-muted">Role: {project.role}</p>
          ) : null}
          {layout === "list" ? <StackNames project={project} /> : null}
        </li>
      ))}
    </ul>
  );
}
