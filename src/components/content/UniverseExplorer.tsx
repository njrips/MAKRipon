"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { DistrictSilhouette } from "@/components/content/DistrictSilhouette";
import { CopyLink } from "@/components/content/StudyDialogs";
import { districtLayouts } from "@/components/content/districtGeometry";
import {
  layers,
  type ExplorationState,
  type PortfolioGraph,
} from "@/lib/content/portfolio-graph";

const positions: Record<string, { x: number; y: number }> = {
  systems: { x: 400, y: 112 },
  leadership: { x: 164, y: 218 },
  product: { x: 636, y: 218 },
  core: { x: 400, y: 300 },
  automation: { x: 164, y: 438 },
  commerce: { x: 636, y: 438 },
};

const layerLabels: Record<ExplorationState["layer"], string> = {
  studies: "Studies",
  capabilities: "Capabilities",
  labs: "Labs and records",
};

const shortNames: Record<string, string> = {
  core: "Engineering Core",
  systems: "Systems Architecture",
  product: "Product Engineering",
  commerce: "Commerce & Experimentation",
  automation: "Automation & Intelligence",
  leadership: "Engineering Leadership",
};

function Landmark({ id }: { id: string }) {
  switch (id) {
    case "core":
      return (
        <g>
          <path d="M0-78 30-60v36L0-6l-30-18v-36z" className="ux-structure" />
          <path d="M-30-60 0-42l30-18M0-42V-6" className="ux-detail" />
          <ellipse cx="0" cy="-42" rx="48" ry="16" className="ux-detail" />
        </g>
      );
    case "systems":
      return (
        <g>
          {[-62, -42, -22].map((y) => (
            <g key={y}>
              <rect
                x="-34"
                y={y}
                width="68"
                height="16"
                rx="3"
                className="ux-structure"
              />
              <circle cx="-22" cy={y + 8} r="2.5" className="ux-dot" />
              <path d={`M-10 ${y + 8}h30`} className="ux-detail" />
            </g>
          ))}
        </g>
      );
    case "product":
      return (
        <g>
          <rect
            x="-40"
            y="-66"
            width="64"
            height="48"
            rx="5"
            className="ux-structure"
          />
          <path d="M-40-54h64M-8-18v12m-14 0h28" className="ux-detail" />
          <rect
            x="14"
            y="-46"
            width="28"
            height="44"
            rx="5"
            className="ux-structure"
          />
          <path d="M23-36h10" className="ux-detail" />
        </g>
      );
    case "commerce":
      return (
        <g>
          <path d="M-40-42-30-62h60l10 20z" className="ux-structure" />
          <path d="M-34-42v36h68v-36" className="ux-structure" />
          <path d="M-10-6v-24h20v24M-40-42h80" className="ux-detail" />
          <path d="M-24-42v-2m24 2v-2m24 2v-2" className="ux-detail" />
        </g>
      );
    case "automation":
      return (
        <g>
          <path d="M-28-18h28v-28h28M0-46v-18" className="ux-detail" />
          <rect
            x="-44"
            y="-30"
            width="24"
            height="24"
            rx="4"
            className="ux-structure"
          />
          <rect
            x="20"
            y="-58"
            width="24"
            height="24"
            rx="4"
            className="ux-structure"
          />
          <circle cx="0" cy="-66" r="10" className="ux-structure" />
          <path d="M0-18v12" className="ux-detail" />
        </g>
      );
    case "leadership":
      return (
        <g>
          <path
            d="M0-54v18m-28 0h56m-56 0v12m28-12v12m28-12v12"
            className="ux-detail"
          />
          <circle cx="0" cy="-64" r="11" className="ux-structure" />
          {[-28, 0, 28].map((x) => (
            <circle key={x} cx={x} cy="-14" r="10" className="ux-structure" />
          ))}
        </g>
      );
    default:
      return null;
  }
}

export function UniverseExplorer({
  graph,
  state,
  onSelect,
  onChange,
  onShowStudies,
  onPreview,
}: {
  graph: PortfolioGraph;
  state: ExplorationState;
  onSelect: (district: string, study?: string) => void;
  onChange: (patch: Partial<ExplorationState>) => void;
  onShowStudies: (district: string) => void;
  onPreview: (slug: string) => void;
}) {
  const uid = useId().replace(/:/g, "");
  const [hovered, setHovered] = useState<string | null>(null);
  const [tour, setTour] = useState(false);
  const tourRef = useRef<HTMLDivElement>(null);

  function changeTour(value: boolean) {
    setTour(value);
    window.requestAnimationFrame(() => {
      const target = tourRef.current?.querySelector<HTMLButtonElement>(
        value ? "[data-tour-primary]" : "[data-tour-start]",
      );
      target?.focus({ preventScroll: true });
    });
  }
  const active =
    graph.districts.find((item) => item.id === state.district) ??
    graph.districts[0];
  const highlightedStudy = graph.studies.find(
    (item) => item.slug === state.study,
  );
  const highlightedDistricts = new Set(
    highlightedStudy?.districts.map((item) => item.id) ?? [],
  );

  if (!active) {
    return (
      <p className="site-hero-quiet border border-dashed border-line px-5 py-8 text-sm">
        No districts are published yet.
      </p>
    );
  }

  const activeIndex = graph.districts.findIndex(
    (item) => item.id === active.id,
  );
  const studies = active.studies.flatMap((slug) => {
    const study = graph.studies.find((item) => item.slug === slug);
    return study ? [study] : [];
  });

  function indicator(id: string) {
    const district = graph.districts.find((item) => item.id === id);
    if (!district) return "";
    if (state.layer === "capabilities") {
      const count =
        district.id === "core"
          ? district.principles.length
          : district.capabilities.length;
      return district.id === "core"
        ? `${count} principles`
        : `${count} ${count === 1 ? "capability" : "capabilities"}`;
    }
    if (state.layer === "labs") {
      if (district.note) return "Lab only";
      return district.action?.href.startsWith("/labs/")
        ? "Synthetic lab"
        : "Published record";
    }
    const count = district.studies.length;
    if (count === 0) return district.note ? "Lab only" : "Career record";
    return `${count} ${count === 1 ? "study" : "studies"}`;
  }

  function onKeys(event: KeyboardEvent<HTMLDivElement>) {
    const keys = [
      "ArrowRight",
      "ArrowDown",
      "ArrowLeft",
      "ArrowUp",
      "Home",
      "End",
    ];
    if (!keys.includes(event.key)) return;
    const buttons = [
      ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
        "[data-district-select]",
      ),
    ];
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) return;
    event.preventDefault();
    let next = index;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    else if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % buttons.length;
    else next = (index - 1 + buttons.length) % buttons.length;
    buttons[next]?.focus();
  }

  function step(direction: number) {
    const next =
      graph.districts[
        (activeIndex + direction + graph.districts.length) %
          graph.districts.length
      ];
    if (next) onSelect(next.id);
  }

  const core = positions.core!;
  const crossLinks: { from: string; to: string }[] = [];
  if (highlightedStudy) {
    const ids = highlightedStudy.districts.map((item) => item.id);
    for (let i = 0; i < ids.length - 1; i++) {
      crossLinks.push({ from: ids[i]!, to: ids[i + 1]! });
    }
  }

  return (
    <div className="ux-shell">
      <div className="ux-toolbar portfolio-enhanced">
        <div
          role="group"
          aria-label="Map layer"
          className="flex flex-wrap gap-2"
        >
          {layers.map((layer) => (
            <button
              key={layer}
              type="button"
              className="portfolio-button"
              aria-pressed={state.layer === layer}
              onClick={() => onChange({ layer })}
            >
              {layerLabels[layer]}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Universe view" className="flex gap-2">
          {(["map", "list"] as const).map((view) => (
            <button
              key={view}
              type="button"
              className="portfolio-button"
              aria-pressed={state.map === view}
              onClick={() => onChange({ map: view })}
            >
              {view === "map" ? "Map" : "List"}
            </button>
          ))}
        </div>
      </div>

      {highlightedStudy ? (
        <div className="ux-highlight">
          <p>
            Highlighting <strong>{highlightedStudy.title}</strong> in{" "}
            {highlightedStudy.districts.map((item) => item.name).join(" and ")}.
          </p>
          <button
            type="button"
            className="portfolio-text-button"
            onClick={() => onChange({ study: "" })}
          >
            Clear highlight
          </button>
        </div>
      ) : null}

      {state.map === "list" ? (
        <ol className="ux-list">
          {graph.districts.map((district, index) => (
            <li
              key={district.id}
              className={
                district.id === active.id
                  ? "ux-list-item ux-list-active"
                  : "ux-list-item"
              }
            >
              <div className="flex items-center gap-3">
                <DistrictSilhouette id={district.id} />
                <div>
                  <p className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-lg font-semibold text-ink">
                    {district.name}
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">
                {district.summary}
              </p>
              {district.note ? (
                <p className="mt-2 text-sm text-ink">{district.note}</p>
              ) : null}
              <div className="mt-3 text-sm">
                {state.layer === "studies" ? (
                  district.studies.length > 0 ? (
                    <ul>
                      {district.studies.map((slug) => {
                        const study = graph.studies.find(
                          (item) => item.slug === slug,
                        );
                        return study ? (
                          <li key={slug}>
                            <Link
                              href={study.href}
                              className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
                            >
                              {study.title}
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  ) : (
                    <p className="py-2 text-muted">
                      No published study is filed under this district.
                    </p>
                  )
                ) : state.layer === "capabilities" ? (
                  <p className="py-2 text-ink">
                    {(district.id === "core"
                      ? district.principles
                      : district.capabilities
                    )
                      .map((item) => item.name)
                      .join(", ") || "No published capability is filed here."}
                  </p>
                ) : district.action ? (
                  <Link
                    href={district.action.href}
                    className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
                  >
                    {district.action.label}
                  </Link>
                ) : null}
              </div>
              <div className="mt-auto flex flex-wrap gap-2 pt-3">
                <button
                  type="button"
                  className="portfolio-button"
                  aria-pressed={district.id === active.id}
                  onClick={() => onSelect(district.id)}
                  aria-label={`Select ${district.name}`}
                >
                  Select
                </button>
                <Link
                  href={district.href}
                  className="portfolio-button"
                  aria-label={`Open ${district.name}`}
                >
                  Open district
                </Link>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="ux-layout">
          <div className="ux-map-column">
            <div className="ux-map">
              <svg
                viewBox="0 0 800 540"
                className="ux-svg"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <radialGradient id={`${uid}-glow`}>
                    <stop
                      offset="0%"
                      stopColor="var(--accent)"
                      stopOpacity="0.28"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--accent)"
                      stopOpacity="0"
                    />
                  </radialGradient>
                  <pattern
                    id={`${uid}-grid`}
                    width="40"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M0 12 20 0l20 12-20 12z"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity="0.12"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="540" fill={`url(#${uid}-grid)`} />
                <ellipse
                  cx="400"
                  cy="290"
                  rx="350"
                  ry="250"
                  fill={`url(#${uid}-glow)`}
                />
                <g fill="none" stroke="var(--accent)">
                  <ellipse
                    cx="400"
                    cy="300"
                    rx="300"
                    ry="190"
                    strokeOpacity="0.28"
                    strokeDasharray="3 9"
                  />
                  <ellipse
                    cx="400"
                    cy="300"
                    rx="220"
                    ry="132"
                    strokeOpacity="0.22"
                  />
                  <ellipse
                    cx="400"
                    cy="300"
                    rx="130"
                    ry="76"
                    strokeOpacity="0.3"
                  />
                  <ellipse
                    cx="400"
                    cy="322"
                    rx="300"
                    ry="190"
                    strokeOpacity="0.1"
                  />
                </g>

                {graph.districts
                  .filter((district) => district.id !== "core")
                  .map((district) => {
                    const point = positions[district.id];
                    if (!point) return null;
                    const selected =
                      district.id === active.id ||
                      highlightedDistricts.has(district.id);
                    const midX = (core.x + point.x) / 2;
                    const d = `M${core.x} ${core.y} C${midX} ${core.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
                    return (
                      <g key={district.id}>
                        <path
                          d={d}
                          className={
                            selected
                              ? "ux-connection ux-connection-active"
                              : "ux-connection"
                          }
                        />
                        {selected ? (
                          <path d={d} className="ux-connection-flow" />
                        ) : null}
                      </g>
                    );
                  })}

                {crossLinks.map(({ from, to }) => {
                  const a = positions[from];
                  const b = positions[to];
                  if (!a || !b) return null;
                  return (
                    <path
                      key={`${from}-${to}`}
                      d={`M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - 80} ${b.x} ${b.y}`}
                      className="ux-crosslink"
                    />
                  );
                })}

                {[...graph.districts]
                  .sort(
                    (a, b) =>
                      (positions[a.id]?.y ?? 0) - (positions[b.id]?.y ?? 0),
                  )
                  .map((district) => {
                    const point = positions[district.id];
                    const layout = districtLayouts[district.id];
                    if (!point || !layout) return null;
                    const selected = district.id === active.id;
                    const related = highlightedDistricts.has(district.id);
                    return (
                      <g
                        key={district.id}
                        transform={`translate(${point.x} ${point.y})`}
                        className="ux-node"
                        data-selected={selected || undefined}
                        data-related={related || undefined}
                        data-hovered={hovered === district.id || undefined}
                        onClick={() => onSelect(district.id)}
                        onMouseEnter={() => setHovered(district.id)}
                        onMouseLeave={() => setHovered(null)}
                      >
                        <ellipse
                          cx="0"
                          cy="28"
                          rx="104"
                          ry="34"
                          className="ux-shadow"
                        />
                        <path
                          d="M-88 0v16c0 24 176 24 176 0V0"
                          className="ux-platform-side"
                        />
                        <ellipse
                          cx="0"
                          cy="0"
                          rx="88"
                          ry="34"
                          className="ux-platform"
                        />
                        <ellipse
                          cx="0"
                          cy="0"
                          rx="72"
                          ry="25"
                          className="ux-platform-inner"
                        />
                        <g transform="translate(0 2) scale(1.15 0.48)">
                          <path d={layout.path} className="ux-silhouette" />
                        </g>
                        <g className="ux-landmark">
                          <Landmark id={district.id} />
                        </g>
                        {selected || related ? (
                          <ellipse
                            cx="0"
                            cy="0"
                            rx="102"
                            ry="43"
                            className="ux-selection-ring"
                          />
                        ) : null}
                      </g>
                    );
                  })}
              </svg>

              {graph.districts.map((district) => {
                const point = positions[district.id];
                if (!point) return null;
                return (
                  <div
                    key={district.id}
                    aria-hidden="true"
                    className="ux-map-label"
                    data-selected={district.id === active.id || undefined}
                    style={{
                      left: `${(point.x / 800) * 100}%`,
                      top: `${((point.y + 40) / 540) * 100}%`,
                    }}
                    onClick={() => onSelect(district.id)}
                  >
                    <span>{shortNames[district.id] ?? district.name}</span>
                    <span className="ux-map-label-meta">
                      {indicator(district.id)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              className="ux-selector portfolio-enhanced"
              role="group"
              aria-label="Choose a district"
              onKeyDown={onKeys}
            >
              {graph.districts.map((district) => (
                <button
                  key={district.id}
                  type="button"
                  data-district-select={district.id}
                  className="ux-select"
                  aria-pressed={district.id === active.id}
                  onClick={() => onSelect(district.id)}
                  onFocus={() => setHovered(district.id)}
                  onBlur={() => setHovered(null)}
                >
                  <DistrictSilhouette
                    id={district.id}
                    className="h-5 w-6 shrink-0"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">
                      {district.name}
                    </span>
                    <span className="block text-xs text-muted">
                      {indicator(district.id)}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div
            className="ux-panel"
            id="universe-district-panel"
            tabIndex={-1}
            aria-labelledby="universe-district-title"
            role="region"
          >
            <p className="sr-only" role="status">
              {active.name} selected.
            </p>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs tracking-widest text-accent uppercase">
                  District {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(graph.districts.length).padStart(2, "0")}
                </p>
                <h3
                  id="universe-district-title"
                  className="mt-2 text-xl font-semibold tracking-tight text-ink"
                >
                  {active.name}
                </h3>
              </div>
              <DistrictSilhouette
                id={active.id}
                className="h-10 w-12 shrink-0"
              />
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">
              {active.summary}
            </p>
            {active.note ? (
              <p className="mt-3 rounded-lg border border-line p-3 text-sm text-ink">
                {active.note}
              </p>
            ) : null}

            {state.layer === "studies" ? (
              <div className="mt-5">
                <h4 className="text-sm font-semibold text-ink">
                  Related studies
                </h4>
                {studies.length > 0 ? (
                  <ul className="mt-2 space-y-2">
                    {studies.map((study) => (
                      <li
                        key={study.slug}
                        className="ux-study"
                        data-highlighted={
                          study.slug === state.study || undefined
                        }
                      >
                        <Link
                          href={study.href}
                          className="inline-flex min-h-11 min-w-0 flex-1 items-center text-sm font-medium text-ink underline underline-offset-4"
                        >
                          {study.title}
                        </Link>
                        <button
                          type="button"
                          className="portfolio-text-button portfolio-enhanced"
                          onClick={() => onPreview(study.slug)}
                          aria-label={`Preview ${study.title} from the Universe`}
                          aria-haspopup="dialog"
                        >
                          Preview
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm leading-6 text-muted">
                    No published study is filed under this district.
                  </p>
                )}
              </div>
            ) : null}

            {state.layer === "studies" &&
            (active.capabilities.length > 0 ||
              active.technologies.length > 0 ||
              active.principles.length > 0) ? (
              <details
                key={active.id}
                className="mt-4 rounded-lg border border-line px-3"
              >
                <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-ink">
                  {active.id === "core"
                    ? "Principles"
                    : "Capabilities and technologies"}
                </summary>
                <div className="pb-3">
                  <PanelLinks
                    title={active.id === "core" ? "Principles" : "Capabilities"}
                    items={
                      active.id === "core"
                        ? active.principles
                        : active.capabilities
                    }
                    empty="No published capability is filed under this district."
                  />
                  {active.technologies.length > 0 ? (
                    <PanelLinks
                      title="Technologies in the record"
                      items={active.technologies}
                      empty=""
                    />
                  ) : null}
                </div>
              </details>
            ) : null}

            {state.layer === "capabilities" ? (
              <div className="mt-5 space-y-4">
                <PanelLinks
                  title={active.id === "core" ? "Principles" : "Capabilities"}
                  items={
                    active.id === "core"
                      ? active.principles
                      : active.capabilities
                  }
                  empty="No published capability is filed under this district."
                />
                <PanelLinks
                  title="Technologies in the record"
                  items={active.technologies}
                  empty="No technology is published for this district."
                />
              </div>
            ) : null}

            {state.layer === "labs" ? (
              <div className="mt-5">
                <h4 className="text-sm font-semibold text-ink">
                  Continue exploring
                </h4>
                {active.action ? (
                  <>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {active.action.href.startsWith("/labs/")
                        ? "This lab uses synthetic data. It is a separate demonstration, not a model of a client system."
                        : "Continue with the published HTML record for this district."}
                    </p>
                    <Link
                      href={active.action.href}
                      className="portfolio-button mt-3"
                    >
                      {active.action.label}
                    </Link>
                  </>
                ) : (
                  <p className="mt-2 text-sm text-muted">
                    No further action is published for this district.
                  </p>
                )}
                {active.decisions.length > 0 ? (
                  <PanelLinks
                    title="Decisions"
                    items={active.decisions}
                    empty=""
                  />
                ) : null}
              </div>
            ) : null}

            <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4">
              <Link
                href={active.href}
                className="portfolio-button portfolio-button-primary justify-center"
              >
                Open district
              </Link>
              <Link
                href={active.universeHref}
                className="portfolio-button justify-center"
              >
                Enter the Universe here
              </Link>
              {state.layer !== "labs" && active.action ? (
                <Link
                  href={active.action.href}
                  className="portfolio-text-button justify-center"
                >
                  {active.action.label}
                </Link>
              ) : null}
              {studies.length > 0 ? (
                <button
                  type="button"
                  className="portfolio-text-button portfolio-enhanced justify-center"
                  onClick={() => onShowStudies(active.id)}
                >
                  Show these studies above
                </button>
              ) : null}
            </div>

            <div className="portfolio-enhanced mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  className="portfolio-button"
                  onClick={() => step(-1)}
                  aria-label="Previous district"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  className="portfolio-button"
                  onClick={() => step(1)}
                  aria-label="Next district"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
              <CopyLink label="Copy district link" hash="#universe-map" />
            </div>
          </div>
        </div>
      )}

      <div
        ref={tourRef}
        className="portfolio-enhanced mt-4 rounded-xl border border-line bg-paper p-3 text-ink sm:px-4"
      >
        {tour ? (
          <div
            role="group"
            aria-label="Self-paced district tour"
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <p className="text-sm" aria-live="polite">
              <span className="font-semibold">
                Tour stop {activeIndex + 1} of {graph.districts.length}:{" "}
                {active.name}.
              </span>{" "}
              <span className="text-muted">
                {state.map === "list"
                  ? "Switch to Map to see the selected district's full details."
                  : "The tour advances only when you choose."}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="portfolio-button"
                disabled={activeIndex === 0}
                onClick={() => step(-1)}
              >
                Previous stop
              </button>
              {activeIndex < graph.districts.length - 1 ? (
                <button
                  type="button"
                  data-tour-primary
                  className="portfolio-button portfolio-button-primary"
                  onClick={() => {
                    if (activeIndex === graph.districts.length - 2) {
                      window.requestAnimationFrame(() =>
                        tourRef.current
                          ?.querySelector<HTMLButtonElement>("[data-tour-end]")
                          ?.focus({ preventScroll: true }),
                      );
                    }
                    step(1);
                  }}
                >
                  Next stop
                </button>
              ) : null}
              <button
                type="button"
                data-tour-end
                className="portfolio-button"
                onClick={() => changeTour(false)}
              >
                {activeIndex === graph.districts.length - 1
                  ? "Finish tour"
                  : "End tour"}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              Visit all six districts at your own pace.
            </p>
            <button
              type="button"
              data-tour-start
              className="portfolio-button"
              onClick={() => {
                changeTour(true);
                const first = graph.districts[0];
                if (first) onChange({ district: first.id, study: "" });
              }}
            >
              Start district tour
            </button>
          </div>
        )}
      </div>

      <p className="site-hero-quiet mt-4 text-xs leading-5">
        A conceptual map of six districts. Each district has a distinct shape
        and name. The 3D view loads only when you enter the Universe.
      </p>
      <noscript>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {graph.districts.map((district) => (
            <li key={district.id}>
              <a
                href={district.href}
                className="inline-flex min-h-11 items-center underline"
              >
                {district.name}
              </a>
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  );
}

function PanelLinks({
  title,
  items,
  empty,
}: {
  title: string;
  items: { id: string; name: string; href: string }[];
  empty: string;
}) {
  return (
    <div className="mt-3">
      <h4 className="text-sm font-semibold text-ink">{title}</h4>
      {items.length > 0 ? (
        <ul className="mt-1 flex flex-wrap gap-x-4">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-muted">{empty}</p>
      )}
    </div>
  );
}
