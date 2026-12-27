"use client";

import Link from "next/link";
import { useState } from "react";
import type {
  ExplorationState,
  StudyView,
} from "@/lib/content/portfolio-graph";
import {
  projectCollection,
  projectTimeline,
} from "@/lib/content/project-timeline";

export function ProjectTimeline({
  studies,
  order,
  selected,
  onPreview,
  onCompare,
}: {
  studies: StudyView[];
  order: ExplorationState["sort"];
  selected: string[];
  onPreview: (slug: string) => void;
  onCompare: (slug: string) => void;
}) {
  const groups = projectTimeline(studies, order);
  if (groups.length === 0)
    return <p className="text-sm text-muted">No published studies to show.</p>;

  return (
    <div>
      <p className="mb-6 text-sm leading-6 text-muted">
        Studies are grouped by their recorded periods,{" "}
        {order === "oldest" ? "oldest first" : "newest first"}.
      </p>
      <ol className="ml-2 border-l border-line">
        {groups.map((group) => (
          <li key={group.key} className="relative pb-8 pl-5 last:pb-0 sm:pl-8">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[5px] size-[9px] rounded-full bg-accent"
            />
            <h2 className="font-mono text-sm font-medium text-accent">
              {group.period}
            </h2>
            <ul className="mt-3 grid gap-4 md:grid-cols-2">
              {group.studies.map((study) => {
                const compared = selected.includes(study.slug);
                return (
                  <li
                    key={study.slug}
                    data-study={study.slug}
                    className="visual-card flex min-w-0 flex-col rounded-2xl border border-line bg-paper p-4 sm:p-5"
                  >
                    <p className="font-mono text-xs text-muted">
                      {study.evidenceStatus}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight">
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
                    <p className="mt-2 text-sm text-muted">
                      Role: {study.role}
                    </p>
                    {study.districts.length > 0 ? (
                      <ul
                        className="mt-3 flex flex-wrap gap-2"
                        aria-label="Districts"
                      >
                        {study.districts.map((district) => (
                          <li key={district.id} className="portfolio-chip">
                            {district.name}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <div className="portfolio-enhanced mt-auto flex flex-wrap gap-2 pt-4">
                      <button
                        type="button"
                        className="portfolio-button"
                        aria-haspopup="dialog"
                        aria-label={`Preview ${study.title}`}
                        onClick={() => onPreview(study.slug)}
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        className="portfolio-button"
                        aria-pressed={compared}
                        disabled={!compared && selected.length >= 3}
                        aria-label={`Compare ${study.title}`}
                        onClick={() => onCompare(study.slug)}
                      >
                        {compared ? "Selected" : "Compare"}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ProjectCollectionExport({ studies }: { studies: StudyView[] }) {
  const [status, setStatus] = useState("");
  if (studies.length === 0) return null;

  function download() {
    const blob = new Blob([projectCollection(studies)], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mak-ripon-case-studies.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus(
      `Downloaded ${studies.length} ${studies.length === 1 ? "case study" : "case studies"}.`,
    );
  }

  return (
    <div className="portfolio-enhanced mt-6 flex flex-wrap items-center gap-3 print:hidden">
      <button type="button" className="portfolio-button" onClick={download}>
        Download displayed studies
      </button>
      <span role="status" className="text-sm text-muted">
        {status}
      </span>
    </div>
  );
}
