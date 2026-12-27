import Link from "next/link";
import { site } from "@/content/site";
import {
  publishedExperience,
  studiesForOrganization,
} from "@/lib/content/publish";
import type { Experience } from "@/schemas/content";

const earlierCareer = new Set([
  "intelligent-image-management",
  "egen-solutions",
]);

export function ExperienceList({
  items,
  heading = "h2",
  detail = "full",
}: {
  items: readonly Experience[];
  heading?: "h2" | "h3";
  detail?: "full" | "summary";
}) {
  const Title = heading;
  const visible = publishedExperience(items);
  const primary = visible.filter((item) => !earlierCareer.has(item.id));
  const earlier = visible.filter((item) => earlierCareer.has(item.id));

  if (visible.length === 0) {
    return (
      <p className="border border-dashed border-line px-5 py-8 text-sm text-muted">
        No verified roles yet. A CV will be generated from these records, not
        from a separate file.
      </p>
    );
  }

  return (
    <div>
      <ol>
        {primary.map((item) => (
          <Role key={item.id} item={item} Title={Title} detail={detail} />
        ))}
      </ol>
      {earlier.length > 0 ? (
        <details className="earlier-career border-b border-line">
          <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">
            Earlier career
          </summary>
          <ol>
            {earlier.map((item) => (
              <Role key={item.id} item={item} Title={Title} detail={detail} />
            ))}
          </ol>
        </details>
      ) : null}
    </div>
  );
}

function StudyLinks({ organization }: { organization: string }) {
  const studies = studiesForOrganization(site.projects, organization);
  if (studies.length === 0) return null;

  return (
    <ul className="career-studies mt-3 flex flex-wrap gap-x-3 gap-y-2 pl-6 lg:col-start-2">
      {studies.map((study) => (
        <li key={study.id}>
          <Link
            href={`/projects/${study.slug}/`}
            className="career-study-link inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
          >
            {study.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Role({
  item,
  Title,
  detail,
}: {
  item: Experience;
  Title: "h2" | "h3";
  detail: "full" | "summary";
}) {
  return (
    <li
      id={item.id}
      data-filter-record={item.id}
      className="career-role relative grid grid-cols-1 border-b border-line py-6 lg:grid-cols-[9rem_minmax(0,1fr)] lg:py-8"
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
      <p className="mt-1 pl-6 text-muted lg:col-start-2">{item.organization}</p>
      <p className="mt-2 pl-6 font-mono text-xs text-muted lg:sticky lg:top-[7.5rem] xl:top-[5.5rem] lg:col-start-1 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:self-start lg:pl-0 lg:pt-1">
        {item.start}
        {" — "}
        {item.end ?? "Open"}
      </p>
      <p className="mt-3 max-w-2xl pl-6 text-muted lg:col-start-2">
        {item.summary}
      </p>
      {detail === "full" ? (
        <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-11 text-sm text-muted lg:col-start-2 lg:pl-11">
          {item.contribution.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : null}
      <StudyLinks organization={item.organization} />
    </li>
  );
}
