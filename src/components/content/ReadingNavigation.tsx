"use client";

import Link from "next/link";
import { useQueryState } from "@/components/content/useQueryState";
import {
  parseReadingList,
  readingListHref,
  readingStudyHref,
} from "@/lib/content/reading-list";

export function ReadingNavigation({
  current,
  studies,
  position = "start",
}: {
  position?: "start" | "end";
  current: string;
  studies: { slug: string; title: string; href: string }[];
}) {
  const { search } = useQueryState();
  const { slugs } = parseReadingList(
    search,
    { studies, featured: [] },
    "collection",
  );
  const index = slugs.indexOf(current);
  if (index < 0) return null;
  const previous = studies.find((study) => study.slug === slugs[index - 1]);
  const next = studies.find((study) => study.slug === slugs[index + 1]);

  return (
    <nav
      aria-label={
        position === "start" ? "Reading list" : "Continue reading list"
      }
      className="guide-navigation mx-auto mt-6 w-[calc(100%-3rem)] max-w-[73rem] rounded-2xl border border-accent/50 bg-paper p-4 text-ink print:hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-accent">
          Reading list · {index + 1} of {slugs.length}
        </p>
        <div className="flex min-w-0 flex-wrap gap-2">
          {previous ? (
            <Link
              href={readingStudyHref(previous, slugs)}
              className="portfolio-button"
            >
              Previous: {previous.title}
            </Link>
          ) : null}
          <Link href={readingListHref(slugs)} className="portfolio-button">
            Back to reading list
          </Link>
          {next ? (
            <Link
              href={readingStudyHref(next, slugs)}
              className="portfolio-button portfolio-button-primary"
            >
              Next: {next.title}
            </Link>
          ) : null}
        </div>
      </div>
    </nav>
  );
}
