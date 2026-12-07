import Link from "next/link";
import { publishedProjects } from "@/lib/content/publish";
import type { Project } from "@/schemas/content";

export function ProjectList({ projects }: { projects: readonly Project[] }) {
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
        <li key={project.id} className="py-6">
          <h2 className="text-xl font-semibold tracking-tight">
            <Link
              href={`/projects/${project.slug}`}
              className="underline-offset-4 hover:underline"
            >
              {project.title}
            </Link>
          </h2>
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
