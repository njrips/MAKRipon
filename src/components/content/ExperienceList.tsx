import { publishedExperience } from "@/lib/content/publish";
import type { Experience } from "@/schemas/content";

export function ExperienceList({
  items,
  heading = "h2",
}: {
  items: readonly Experience[];
  heading?: "h2" | "h3";
}) {
  const Title = heading;
  const visible = publishedExperience(items);

  if (visible.length === 0) {
    return (
      <p className="border border-dashed border-line px-5 py-8 text-sm text-muted">
        No verified roles yet. A CV will be generated from these records, not
        from a separate file.
      </p>
    );
  }

  return (
    <ol className="divide-y divide-line border-y border-line">
      {visible.map((item) => (
        <li key={item.id} className="py-6">
          <Title className="text-xl font-semibold tracking-tight">
            {item.title}
          </Title>
          <p className="mt-1 text-muted">{item.organization}</p>
          <p className="mt-2 font-mono text-xs text-muted">
            {item.start}
            {" — "}
            {item.end ?? "Open"}
          </p>
          <p className="mt-3 max-w-2xl text-muted">{item.summary}</p>
          <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-5 text-sm text-muted">
            {item.contribution.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
