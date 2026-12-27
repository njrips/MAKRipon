"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ComparisonDialog,
  ComparisonTray,
  CopyLink,
  StudyCard,
  StudyPreviewDialog,
} from "@/components/content/StudyDialogs";
import { UniverseExplorer } from "@/components/content/UniverseExplorer";
import {
  focusSection,
  useExploration,
} from "@/components/content/useExploration";
import {
  defaultExploration,
  filterStudies,
  toggleComparison,
  type ExplorationState,
  type PortfolioGraph,
} from "@/lib/content/portfolio-graph";

type ContextValue = {
  graph: PortfolioGraph;
  state: ExplorationState;
  update: (
    change:
      | Partial<ExplorationState>
      | ((current: ExplorationState) => Partial<ExplorationState>),
    hash?: string,
  ) => void;
  preview: (slug: string) => void;
  showDistrict: (district: string, study?: string) => void;
  showStudies: (district: string) => void;
  compare: (slug: string) => void;
  openComparison: () => void;
};

const PortfolioContext = createContext<ContextValue | null>(null);

function usePortfolio() {
  const value = useContext(PortfolioContext);
  if (!value) throw new Error("Portfolio explorer context is missing.");
  return value;
}

export function PortfolioProvider({
  graph,
  children,
}: {
  graph: PortfolioGraph;
  children: ReactNode;
}) {
  const { state, update } = useExploration(graph);
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const previewStudy =
    graph.studies.find((item) => item.slug === previewSlug) ?? null;

  function showDistrict(district: string, study = "") {
    setPreviewSlug(null);
    update({ district, study, map: "map", layer: "studies" }, "#universe-map");
    focusSection("universe-district-panel", "universe-map");
  }

  function showStudies(district: string) {
    update(
      {
        work: "all",
        filter: district,
        tool: "all",
        q: "",
        sort: "published",
      },
      "#work",
    );
    focusSection("work-heading", "work");
  }

  function compare(slug: string) {
    update((current) => ({
      compare: toggleComparison(current.compare, slug),
    }));
  }

  return (
    <PortfolioContext.Provider
      value={{
        graph,
        state,
        update,
        preview: setPreviewSlug,
        showDistrict,
        showStudies,
        compare,
        openComparison: () => setComparisonOpen(true),
      }}
    >
      {children}
      <StudyPreviewDialog
        study={previewStudy}
        onClose={() => setPreviewSlug(null)}
        onShowDistrict={showDistrict}
      />
      <ComparisonDialog
        open={comparisonOpen}
        graph={graph}
        selected={state.compare}
        onToggle={compare}
        onClose={() => setComparisonOpen(false)}
      />
    </PortfolioContext.Provider>
  );
}

export function StudyFilters({
  graph,
  state,
  update,
  mode,
  count,
}: {
  graph: PortfolioGraph;
  state: ExplorationState;
  update: ContextValue["update"];
  mode: "home" | "index";
  count: number;
}) {
  const id = useId();
  const [expanded, setExpanded] = useState<boolean | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const base = defaultExploration(graph, mode);
  const filtered =
    state.filter !== "all" ||
    state.tool !== "all" ||
    state.q !== "" ||
    state.sort !== base.sort ||
    state.work !== base.work;
  const advancedCount =
    Number(state.tool !== "all") +
    Number(state.q.trim() !== "") +
    Number(state.sort !== "published");
  const showAdvanced = mode === "index" || (expanded ?? advancedCount > 0);

  const districts =
    mode === "index"
      ? graph.districts.filter((district) => district.studies.length > 0)
      : graph.districts;

  function reset() {
    update({
      work: base.work,
      filter: "all",
      tool: "all",
      q: "",
      sort: "published",
    });
  }

  return (
    <div
      className={
        mode === "index"
          ? "portfolio-enhanced visual-panel mb-5 p-4 sm:p-5"
          : "portfolio-enhanced mb-5"
      }
    >
      <div className="flex flex-wrap items-end gap-3">
        {mode === "home" ? (
          <div
            role="group"
            aria-label="Studies to show"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              className="portfolio-button"
              aria-pressed={state.work === "featured"}
              onClick={() =>
                update({
                  work: "featured",
                  filter: "all",
                  tool: "all",
                  q: "",
                })
              }
            >
              Featured ({graph.featured.length})
            </button>
            <button
              type="button"
              className="portfolio-button"
              aria-pressed={state.work === "all"}
              onClick={() => update({ work: "all" })}
            >
              All studies ({graph.studies.length})
            </button>
          </div>
        ) : (
          <div
            role="group"
            aria-label="District"
            className="flex w-full flex-wrap gap-2"
          >
            <button
              type="button"
              className="portfolio-button"
              aria-pressed={state.filter === "all"}
              onClick={() => update({ filter: "all" })}
            >
              All
            </button>
            {districts.map((district) => (
              <button
                key={district.id}
                type="button"
                className="portfolio-button"
                aria-pressed={state.filter === district.id}
                onClick={() => update({ filter: district.id, work: "all" })}
              >
                {district.name}
              </button>
            ))}
          </div>
        )}

        {mode === "home" ? (
          <>
            <div className="min-w-0 flex-[1_1_12rem] sm:max-w-xs">
              <label htmlFor={`${id}-district`} className="sr-only">
                Filter by district
              </label>
              <select
                id={`${id}-district`}
                className="portfolio-input"
                value={state.filter}
                onChange={(event) =>
                  update({
                    filter: event.target.value,
                    work: event.target.value === "all" ? state.work : "all",
                  })
                }
              >
                <option value="all">All districts</option>
                {districts.map((district) => (
                  <option key={district.id} value={district.id}>
                    {district.name} ({district.studies.length})
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className="portfolio-button"
              aria-expanded={showAdvanced}
              aria-controls={`${id}-advanced`}
              onClick={() => setExpanded(!showAdvanced)}
            >
              Search and sort
              {advancedCount > 0 ? ` (${advancedCount})` : ""}
            </button>
          </>
        ) : null}
      </div>

      <div
        id={`${id}-advanced`}
        hidden={!showAdvanced}
        className={`${mode === "index" ? "study-index-filters mt-5 border-t border-line/60 pt-5" : "mt-3"} grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]`}
      >
        <div className="min-w-0">
          <label htmlFor={`${id}-search`} className="portfolio-label">
            Search case studies
          </label>
          <input
            ref={searchRef}
            id={`${id}-search`}
            type="search"
            maxLength={120}
            autoComplete="off"
            className="portfolio-input"
            placeholder="Title, contribution, or technology"
            value={state.q}
            onChange={(event) =>
              update({
                q: event.target.value.slice(0, 120),
                work: event.target.value.trim() ? "all" : state.work,
              })
            }
            onKeyDown={(event) => {
              if (event.key === "Escape" && state.q) {
                event.preventDefault();
                update({ q: "" });
              }
            }}
          />
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-tool`} className="portfolio-label">
            Technology in the record
          </label>
          <select
            id={`${id}-tool`}
            className="portfolio-input"
            value={state.tool}
            onChange={(event) =>
              update({
                tool: event.target.value,
                work: event.target.value === "all" ? state.work : "all",
              })
            }
          >
            <option value="all">All technologies</option>
            {graph.technologies.map((tool) => (
              <option key={tool.id} value={tool.id}>
                {tool.name}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-sort`} className="portfolio-label">
            Sort by
          </label>
          <select
            id={`${id}-sort`}
            className="portfolio-input"
            value={state.sort}
            onChange={(event) =>
              update({
                sort: event.target.value as ExplorationState["sort"],
              })
            }
          >
            <option value="published">Published order</option>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-sm text-muted">
          Showing {count} of {graph.studies.length} published studies
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {mode === "index" ? (
            <div
              role="group"
              aria-label="Project layout"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                className="portfolio-button"
                aria-pressed={state.layout === "list"}
                onClick={() => update({ layout: "list" })}
              >
                List
              </button>
              <button
                type="button"
                className="portfolio-button"
                aria-pressed={state.layout === "cards"}
                onClick={() => update({ layout: "cards" })}
              >
                Cards
              </button>
              <button
                type="button"
                className="portfolio-button"
                aria-pressed={state.layout === "timeline"}
                onClick={() => update({ layout: "timeline" })}
              >
                Timeline
              </button>
            </div>
          ) : null}
          {filtered ? (
            <>
              <button
                type="button"
                className="portfolio-button"
                onClick={reset}
              >
                Reset filters
              </button>
              <CopyLink />
            </>
          ) : null}
        </div>
      </div>

      {state.filter !== "all" || state.tool !== "all" || state.q ? (
        <div
          className="mt-1 flex flex-wrap gap-2"
          role="group"
          aria-label="Active filters"
        >
          {state.filter !== "all" ? (
            <button
              type="button"
              className="portfolio-button"
              onClick={() => update({ filter: "all" })}
              aria-label="Remove district filter"
            >
              District:{" "}
              {graph.districts.find((item) => item.id === state.filter)?.name}
              <span aria-hidden="true">×</span>
            </button>
          ) : null}
          {state.tool !== "all" ? (
            <button
              type="button"
              className="portfolio-button"
              onClick={() => update({ tool: "all" })}
              aria-label="Remove technology filter"
            >
              Technology:{" "}
              {graph.technologies.find((item) => item.id === state.tool)?.name}
              <span aria-hidden="true">×</span>
            </button>
          ) : null}
          {state.q ? (
            <button
              type="button"
              className="portfolio-button max-w-full"
              onClick={() => update({ q: "" })}
              aria-label="Remove search filter"
            >
              <span className="truncate">Search: {state.q}</span>
              <span aria-hidden="true">×</span>
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function FeaturedCaseStudies() {
  const {
    graph,
    state,
    update,
    preview,
    showDistrict,
    compare,
    openComparison,
  } = usePortfolio();
  const visible = filterStudies(graph, state);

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
        mode="home"
        count={visible.length}
      />
      {visible.length > 0 ? (
        <ul className="portfolio-grid">
          {visible.map((study, index) => (
            <StudyCard
              key={study.slug}
              study={study}
              compared={state.compare.includes(study.slug)}
              comparisonFull={state.compare.length >= 3}
              onPreview={() => preview(study.slug)}
              onCompare={() => compare(study.slug)}
              onShowDistrict={showDistrict}
              highlighted={state.study === study.slug}
              wide={visible.length % 2 === 1 && index === visible.length - 1}
            />
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-line px-5 py-8 text-sm text-muted">
          <p>
            {state.filter !== "all" &&
            graph.districts.find((item) => item.id === state.filter)?.studies
              .length === 0
              ? "No published study is filed under this district."
              : "No published study matches these filters."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="portfolio-button"
              onClick={() =>
                update({ work: "all", filter: "all", tool: "all", q: "" })
              }
            >
              Show all studies
            </button>
            {state.filter !== "all" ? (
              <button
                type="button"
                className="portfolio-button"
                onClick={() => showDistrict(state.filter)}
              >
                Explore this district
              </button>
            ) : null}
          </div>
        </div>
      )}
      <ComparisonTray
        graph={graph}
        selected={state.compare}
        onOpen={openComparison}
        onToggle={compare}
        onClear={() => update({ compare: [] })}
      />
      <p className="mt-5 text-sm leading-6 text-muted">
        These studies come from the published career record.{" "}
        {graph.studies.every((study) => study.outcomes.length === 0)
          ? "They are self-reported, and no measured outcomes are published. "
          : ""}
        Images are illustrations of the published scope.
      </p>
      <noscript>
        <div className="mt-4">
          <p className="text-sm font-medium">All published case studies</p>
          <ul className="flex flex-wrap gap-x-5">
            {graph.studies.map((study) => (
              <li key={study.slug}>
                <a
                  href={study.href}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {study.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </noscript>
    </div>
  );
}

export function HomeUniverseExplorer() {
  const { graph, state, update, preview, showStudies } = usePortfolio();
  return (
    <UniverseExplorer
      graph={graph}
      state={state}
      onChange={(patch) => update(patch)}
      onSelect={(district, study) =>
        update((current) => {
          const selected = graph.studies.find(
            (item) => item.slug === (study ?? current.study),
          );
          return {
            district,
            study:
              selected &&
              selected.districts.some((item) => item.id === district)
                ? selected.slug
                : "",
          };
        })
      }
      onShowStudies={showStudies}
      onPreview={preview}
    />
  );
}

export function HomeUniverseLink() {
  const { graph, state } = usePortfolio();
  const district = graph.districts.find((item) => item.id === state.district);
  return (
    <Link
      href={district?.universeHref ?? "/universe/"}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-accent/45 bg-paper px-5 text-sm font-medium text-ink shadow-[0_0_20px_rgba(90,212,240,0.18)] transition-colors hover:border-accent hover:bg-accent/15"
    >
      Enter the Universe
      <span aria-hidden="true">→</span>
    </Link>
  );
}
