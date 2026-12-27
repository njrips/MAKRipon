"use client";

import Link from "next/link";
import { useState } from "react";
import { StudyFilters } from "@/components/content/PortfolioExplorer";
import { ProjectPreview } from "@/components/content/ProjectPreview";
import {
  ProjectCollectionExport,
  ProjectTimeline,
} from "@/components/content/ProjectTimeline";
import { filterRecovery } from "@/lib/content/project-timeline";
import {
  ComparisonDialog,
  ComparisonTray,
  StudyCard,
  StudyPreviewDialog,
} from "@/components/content/StudyDialogs";
import { useExploration } from "@/components/content/useExploration";
import {
  filterStudies,
  homeMapHref,
  toggleComparison,
  type PortfolioGraph,
} from "@/lib/content/portfolio-graph";

export function ProjectFilter({ graph }: { graph: PortfolioGraph }) {
  const { state, update } = useExploration(graph, "index");
  const [preview, setPreview] = useState<string | null>(null);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const visible = filterStudies(graph, state);
  const previewStudy =
    graph.studies.find((study) => study.slug === preview) ?? null;

  function compare(slug: string) {
    update((current) => ({
      compare: toggleComparison(current.compare, slug),
    }));
  }

  if (graph.studies.length === 0) {
    return (
      <p className="border border-dashed border-line px-5 py-8 text-sm text-muted">
        No approved case studies yet.
      </p>
    );
  }

  return (
    <div>
      <StudyFilters
        graph={graph}
        state={state}
        update={update}
        mode="index"
        count={visible.length}
      />
      <div className="mt-6">
        {visible.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line px-5 py-8 text-sm text-muted">
            <p>
              {state.filter !== "all" && state.tool === "all" && !state.q.trim()
                ? "No study is filed under this district."
                : "No published study matches these filters."}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {filterRecovery(graph, state).map((option) => (
                <button
                  key={option.label}
                  type="button"
                  className="portfolio-button"
                  onClick={() => update(option.patch)}
                >
                  {option.label} ({option.count}{" "}
                  {option.count === 1 ? "study" : "studies"})
                </button>
              ))}
              <button
                type="button"
                className="portfolio-button"
                onClick={() =>
                  update({
                    filter: "all",
                    tool: "all",
                    q: "",
                    sort: "published",
                  })
                }
              >
                Show all studies
              </button>
            </div>
          </div>
        ) : state.layout === "timeline" ? (
          <ProjectTimeline
            studies={visible}
            order={state.sort}
            selected={state.compare}
            onPreview={setPreview}
            onCompare={compare}
          />
        ) : state.layout === "cards" ? (
          <ul className="portfolio-grid">
            {visible.map((study, index) => (
              <StudyCard
                key={study.slug}
                study={study}
                heading="h2"
                compared={state.compare.includes(study.slug)}
                comparisonFull={state.compare.length >= 3}
                onPreview={() => setPreview(study.slug)}
                onCompare={() => compare(study.slug)}
                wide={visible.length % 2 === 1 && index === visible.length - 1}
              />
            ))}
          </ul>
        ) : (
          <ul className="project-list space-y-4">
            {visible.map((study) => {
              const compared = state.compare.includes(study.slug);
              return (
                <li
                  key={study.slug}
                  data-study={study.slug}
                  className="project-row grid min-w-0 gap-5 rounded-2xl border border-line/60 bg-paper p-4 sm:p-5 md:grid-cols-[15rem_minmax(0,1fr)]"
                >
                  <div className="hidden md:block">
                    <ProjectPreview
                      slug={study.slug}
                      size="compact"
                      transition
                    />
                    <p className="mt-2 font-mono text-xs text-muted">
                      Illustration
                    </p>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
                      {study.period ? <span>{study.period}</span> : null}
                      <span>{study.evidenceStatus}</span>
                    </div>
                    <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">
                      <Link
                        href={study.href}
                        className="inline-flex min-h-11 items-center underline underline-offset-4"
                      >
                        {study.title}
                      </Link>
                    </h2>
                    <p className="max-w-3xl text-sm leading-6 text-muted">
                      {study.summary}
                    </p>
                    <p className="mt-2 text-sm text-muted">
                      Role: {study.role}
                    </p>
                    {study.tools.length > 0 ? (
                      <ul
                        className="mt-3 flex flex-wrap gap-2"
                        aria-label="Tools named in this study"
                      >
                        {study.tools.map((name) => (
                          <li key={name} className="portfolio-chip">
                            {name}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <div className="mt-3 flex flex-wrap items-center gap-x-4">
                      {study.districts.map((district) => (
                        <Link
                          key={district.id}
                          href={homeMapHref(district.id, study.slug)}
                          className="portfolio-text-button"
                        >
                          {district.name}
                        </Link>
                      ))}
                    </div>
                    <div className="portfolio-enhanced mt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="portfolio-button"
                        aria-haspopup="dialog"
                        aria-label={`Preview ${study.title}`}
                        onClick={() => setPreview(study.slug)}
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        className="portfolio-button"
                        aria-pressed={compared}
                        disabled={!compared && state.compare.length >= 3}
                        aria-label={`Compare ${study.title}`}
                        onClick={() => compare(study.slug)}
                      >
                        {compared ? "Selected" : "Compare"}
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <ProjectCollectionExport studies={visible} />
      <ComparisonTray
        graph={graph}
        selected={state.compare}
        onOpen={() => setComparisonOpen(true)}
        onToggle={compare}
        onClear={() => update({ compare: [] })}
      />
      <StudyPreviewDialog
        study={previewStudy}
        onClose={() => setPreview(null)}
      />
      <ComparisonDialog
        open={comparisonOpen}
        graph={graph}
        selected={state.compare}
        onToggle={compare}
        onClose={() => setComparisonOpen(false)}
      />
    </div>
  );
}
