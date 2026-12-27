"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { KeyboardEvent } from "react";
import Link from "next/link";
import { DistrictCatalog } from "@/components/content/DistrictCatalog";
import { DistrictSilhouette } from "@/components/content/DistrictSilhouette";
import { StatusChip } from "@/components/content/StatusChip";
import { districtNotes } from "@/content/districtNotes";
import { site } from "@/content/site";
import { studiesForDistrict } from "@/lib/content/publish";
import type { District } from "@/schemas/content";

type DistrictAction = { href: string; label: string };

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function currentHash() {
  return window.location.hash.replace(/^#/, "");
}

export function CapabilityRecord({
  districts,
  actions,
}: {
  districts: readonly District[];
  actions: Record<string, DistrictAction>;
}) {
  const hash = useSyncExternalStore(subscribe, currentHash, () => "");
  const selectedId = districts.some((district) => district.id === hash)
    ? hash
    : (districts[0]?.id ?? "");

  useEffect(() => {
    if (selectedId !== currentHash()) return;
    const node = document.getElementById(selectedId);
    const header = document.querySelector("body > header");
    if (!node || !header) return;
    if (
      node.getBoundingClientRect().top < header.getBoundingClientRect().bottom
    ) {
      node.scrollIntoView({ block: "start" });
    }
  }, [selectedId]);

  function onListKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const ids = districts.map((district) => district.id);
    const index = ids.indexOf(selectedId);
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? ids[(index + 1) % ids.length]
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? ids[(index - 1 + ids.length) % ids.length]
          : event.key === "Home"
            ? ids[0]
            : event.key === "End"
              ? ids[ids.length - 1]
              : undefined;
    if (!next) return;
    event.preventDefault();
    if (next === selectedId) return;
    window.location.hash = next;
    document.getElementById(`capability-option-${next}`)?.focus();
  }

  if (districts.length === 0) {
    return (
      <p className="border border-dashed border-line px-5 py-8 text-sm text-muted">
        No districts are published yet.
      </p>
    );
  }

  return (
    <div className="min-w-0">
      <div
        role="listbox"
        aria-label="Districts"
        className="universe-options grid gap-2 sm:grid-cols-2"
        onKeyDown={onListKeyDown}
      >
        {districts.map((district) => {
          const current = district.id === selectedId;
          return (
            <a
              key={district.id}
              id={`capability-option-${district.id}`}
              href={`#${district.id}`}
              role="option"
              aria-selected={current}
              tabIndex={current ? 0 : -1}
              className={[
                "universe-option inline-flex min-h-11 items-center px-3 text-left text-sm",
                current ? "bg-header text-header-text" : "text-ink",
              ].join(" ")}
            >
              {district.name}
            </a>
          );
        })}
      </div>
      <div className="capability-set">
        {districts.map((district) => {
          const action = actions[district.id];
          return (
            <section
              key={district.id}
              id={district.id}
              hidden={district.id !== selectedId}
              className="capability-record mt-6 border-t border-line pt-6"
              aria-labelledby={`${district.id}-title`}
            >
              <div className="flex items-center justify-between gap-3">
                <h2
                  id={`${district.id}-title`}
                  className="text-2xl font-semibold tracking-tight"
                >
                  {district.name}
                </h2>
                <DistrictSilhouette id={district.id} />
              </div>
              {districtNotes[district.id] ? (
                <p className="mt-3">
                  <StatusChip>Lab only</StatusChip>
                </p>
              ) : null}
              <p className="mt-3 max-w-xl text-muted">{district.summary}</p>
              {districtNotes[district.id] ? (
                <p className="mt-2 max-w-xl text-sm text-muted">
                  {districtNotes[district.id]}
                </p>
              ) : null}
              <p className="mt-4">
                <Link
                  href={`/capabilities/${district.id}/`}
                  className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                >
                  Open this district
                </Link>
              </p>
              {action ? (
                <p>
                  <Link
                    href={action.href}
                    className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                  >
                    {action.label}
                  </Link>
                </p>
              ) : null}
              <ul>
                {studiesForDistrict(site.projects, district.id).map((study) => (
                  <li key={study.id}>
                    <Link
                      href={`/projects/${study.slug}/`}
                      className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                    >
                      {study.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <DistrictCatalog districtId={district.id} headingLevel={3} />
            </section>
          );
        })}
      </div>
    </div>
  );
}
