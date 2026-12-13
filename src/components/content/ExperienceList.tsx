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
    <ol>
      {visible.map((item) => (
        <li
          key={item.id}
          className="relative grid grid-cols-1 border-b border-line py-6 lg:grid-cols-[9rem_minmax(0,1fr)] lg:py-8"
        >
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-px bg-accent lg:left-36"
          />
          <span
            aria-hidden="true"
            className="absolute top-8 -left-1 size-2 bg-accent lg:left-[calc(9rem-0.25rem)]"
          />
          <Title className="pl-6 text-xl font-semibold tracking-tight lg:col-start-2">
            {item.title}
          </Title>
          <p className="mt-1 pl-6 text-muted lg:col-start-2">
            {item.organization}
          </p>
          <p className="mt-2 pl-6 font-mono text-xs text-muted lg:sticky lg:top-[5.5rem] lg:col-start-1 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:self-start lg:pl-0 lg:pt-1">
            {item.start}
            {" — "}
            {item.end ?? "Open"}
          </p>
          <p className="mt-3 max-w-2xl pl-6 text-muted lg:col-start-2">
            {item.summary}
          </p>
          <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-11 text-sm text-muted lg:col-start-2 lg:pl-11">
            {item.contribution.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
