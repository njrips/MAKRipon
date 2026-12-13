import Link from "next/link";
import { publishedProjects } from "@/lib/content/publish";
import type { Project } from "@/schemas/content";

export function ProjectList({
  projects,
  heading = "h2",
}: {
  projects: readonly Project[];
  heading?: "h2" | "h3";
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
    <ul className="divide-y divide-line border-y border-line">
      {visible.map((project) => (
        <li
          key={project.id}
          className="relative py-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
        >
          <Title className="text-xl font-semibold tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-11 items-center underline underline-offset-4 after:absolute after:inset-0"
            >
              {project.title}
            </Link>
          </Title>
          {project.visibility === "anonymized" ? (
            <p className="mt-2 text-sm text-muted">Anonymized record</p>
          ) : null}
          <p className="mt-2 max-w-2xl text-muted">{project.summary}</p>
          <p className="mt-3 text-sm text-muted">Role: {project.role}</p>
        </li>
      ))}
    </ul>
  );
}
