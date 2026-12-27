"use client";

import { useState } from "react";
import { districtLayouts } from "@/components/content/districtGeometry";
import { site } from "@/content/site";
import { studiesForDistrict } from "@/lib/content/publish";
import type { District } from "@/schemas/content";

type DistrictAction = { href: string; label: string };

const shortLabels: Record<string, string> = {
  core: "Core",
  systems: "Systems",
  product: "Product",
  commerce: "Commerce",
  automation: "Automation",
  leadership: "Leadership",
};

/** Place the name outside the silhouette so longer words are not clipped. */
const labelOffset: Record<string, number> = {
  core: 62,
  systems: -50,
  product: 54,
  commerce: 56,
  automation: 52,
  leadership: -58,
};

export function DistrictMap({
  districts,
  actions,
  variant = "panel",
  linkMode = "route",
  routeTarget = "district",
  note,
  selectedId,
}: {
  selectedId?: string;
  districts: readonly District[];
  actions: Record<string, DistrictAction>;
  variant?: "panel" | "stage";
  /** `record` keeps the visitor on this page and shows the matching district. */
  linkMode?: "route" | "record";
  /** Route mode opens the district page unless the caller keeps the lab route. */
  routeTarget?: "district" | "action";
  note?: string;
}) {
  const entries = districts.flatMap((district) => {
    const layout = districtLayouts[district.id];
    const action = actions[district.id];
    if (!layout || !action) return [];
    return [{ district, layout, action }];
  });

  const stage = variant === "stage";
  const [hover, setHover] = useState<{
    id: string;
    selectedId?: string;
  } | null>(null);
  const activeId =
    hover && hover.selectedId === selectedId
      ? hover.id
      : (selectedId ?? entries[0]?.district.id ?? "");
  const setActiveId = (id: string) => setHover({ id, selectedId });
  const active =
    entries.find((entry) => entry.district.id === activeId) ?? entries[0];
  const evidence = active
    ? studiesForDistrict(site.projects, active.district.id)[0]
    : undefined;

  if (entries.length === 0) {
    return (
      <p
        className={
          stage
            ? "site-hero-quiet border border-dashed border-line px-5 py-8 text-sm"
            : "border border-dashed border-line px-5 py-8 text-sm text-muted"
        }
      >
        No districts are published yet.
      </p>
    );
  }

  return (
    <figure
      className={
        stage
          ? "rounded-2xl border border-line bg-paper/80 p-4 shadow-[0_0_60px_rgba(18,110,180,0.18)] sm:p-6"
          : "mb-10 border border-line p-4 sm:p-6"
      }
    >
      <figcaption
        id="district-map-title"
        className={
          stage
            ? "font-mono text-xs uppercase tracking-widest text-accent"
            : "text-lg font-semibold"
        }
      >
        District map
      </figcaption>
      <p
        className={
          stage
            ? "site-hero-quiet mt-2 max-w-xl text-sm"
            : "mt-2 max-w-2xl text-sm text-muted"
        }
      >
        {note ??
          (stage
            ? "Each shape opens that district. The cards further down name the same six areas."
            : linkMode === "record"
              ? "Each shape shows that district in the record. Shape, label, and position identify a district; color alone does not."
              : `Six problem areas around ${districts.find((district) => district.id === "core")?.name ?? "the core"}. Each shape opens the same route as the card below. Shape, label, and position identify a district; color alone does not.`)}
      </p>
      <div
        className={
          stage
            ? "mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-center lg:gap-8"
            : ""
        }
      >
        <div
          className={
            stage
              ? "district-map-field overflow-hidden rounded-xl border border-line bg-header p-2 sm:p-4"
              : "district-map-field mt-6 bg-header p-3 sm:p-6"
          }
        >
          <svg
            className="district-map h-auto w-full max-w-3xl"
            viewBox="0 -28 640 440"
            aria-labelledby="district-map-title district-map-desc"
          >
            <desc id="district-map-desc">
              Engineering Core in the center, connected to Systems, Product,
              Commerce, Automation, and Leadership. Each district is a link.
            </desc>
            <defs>
              <radialGradient id="district-core-glow" cx="50%" cy="52%" r="48%">
                <stop offset="0%" stopColor="#5ad4f0" stopOpacity="0.28" />
                <stop offset="45%" stopColor="#125b91" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#050a14" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect
              y="-28"
              width="640"
              height="440"
              className="fill-header"
              aria-hidden="true"
            />
            {stage ? (
              <g aria-hidden="true">
                <circle
                  cx="320"
                  cy="200"
                  r="205"
                  fill="url(#district-core-glow)"
                />
                <circle
                  cx="320"
                  cy="200"
                  r="116"
                  fill="none"
                  stroke="#5ad4f0"
                  strokeOpacity="0.16"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="320"
                  cy="200"
                  r="178"
                  fill="none"
                  stroke="#5ad4f0"
                  strokeOpacity="0.1"
                />
              </g>
            ) : null}
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className={
                stage ? "text-accent opacity-45" : "text-header-text opacity-40"
              }
              aria-hidden="true"
            >
              <line x1="320" y1="200" x2="320" y2="86" />
              <line x1="320" y1="200" x2="468" y2="146" />
              <line x1="320" y1="200" x2="468" y2="254" />
              <line x1="320" y1="200" x2="172" y2="254" />
              <line x1="320" y1="200" x2="172" y2="146" />
            </g>
            {entries.map(({ district, layout, action }) => (
              <a
                key={district.id}
                href={
                  linkMode === "record"
                    ? `#${district.id}`
                    : routeTarget === "district"
                      ? `/capabilities/${district.id}/`
                      : action.href
                }
                className="district-map-node focus:outline-none"
                aria-current={selectedId === district.id ? "true" : undefined}
                aria-label={
                  linkMode === "record"
                    ? `${district.name}. Show this record`
                    : routeTarget === "district"
                      ? `${district.name}. Open this district`
                      : `${district.name}. ${action.label}`
                }
                onFocus={() => setActiveId(district.id)}
                onMouseEnter={() => setActiveId(district.id)}
              >
                <g transform={`translate(${layout.x} ${layout.y})`}>
                  <path
                    d={layout.path}
                    className="fill-accent stroke-header-text"
                    strokeWidth={selectedId === district.id ? 4 : 1.5}
                  />
                  <text
                    y={labelOffset[district.id] ?? 48}
                    textAnchor="middle"
                    className="fill-header-text"
                    style={{ fontSize: "13px", fontWeight: 600 }}
                  >
                    {shortLabels[district.id] ?? district.name}
                    {selectedId === district.id ? " ✓" : ""}
                  </text>
                </g>
              </a>
            ))}
          </svg>
        </div>
        {active ? (
          <div
            className={
              stage
                ? "rounded-2xl border border-accent/25 bg-paper p-6 shadow-[0_0_30px_rgba(90,212,240,0.08)]"
                : "mt-4 max-w-2xl"
            }
          >
            <p
              className={
                stage
                  ? "text-lg font-semibold text-header-text"
                  : "font-medium text-ink"
              }
            >
              {active.district.name}
            </p>
            <p
              className={
                stage
                  ? "site-hero-quiet mt-2 text-sm leading-6"
                  : "mt-1 text-sm text-muted"
              }
            >
              {active.district.summary}
            </p>
            <p className="mt-3">
              <a
                href={
                  evidence ? `/projects/${evidence.slug}/` : active.action.href
                }
                className={
                  stage
                    ? "inline-flex min-h-11 items-center text-sm font-medium text-accent underline underline-offset-4 hover:text-header-text"
                    : "inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                }
              >
                {evidence ? evidence.title : active.action.label}
              </a>
            </p>
          </div>
        ) : null}
      </div>
      {stage || linkMode === "record" ? null : (
        <ol className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
          {entries.map(({ district, action }, index) => (
            <li
              key={district.id}
              className="flex flex-wrap items-baseline gap-x-2"
            >
              <span className="font-mono text-xs text-muted" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <a
                href={`#${district.id}`}
                className="inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4"
              >
                {district.name}
              </a>
              <span className="text-muted">
                → {action.label.replace(/^Open the /i, "")}
              </span>
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}
