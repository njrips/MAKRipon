"use client";

import { useEffect, useId, useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  defaultCatalogFilter,
  filterCatalog,
  parseCatalogFilter,
  serializeCatalogFilter,
  type CatalogFilter,
  type CatalogItem,
  type CatalogKind,
} from "@/lib/content/catalog-index";

const eventName = "nexus:catalog";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(eventName, callback);
  };
}

const snapshot = () => window.location.search;
const serverSnapshot = () => "";

const groups: {
  kind: CatalogKind;
  title: string;
  note?: string;
}[] = [
  { kind: "capabilities", title: "Capabilities" },
  {
    kind: "technologies",
    title: "Technology exposure",
    note: "Named in the published roles and studies. Exposure, not a mastery claim.",
  },
  { kind: "principles", title: "Principles" },
];

function writeFilter(filter: CatalogFilter, clearHash = false) {
  const query = serializeCatalogFilter(window.location.search, filter);
  const url = `${window.location.pathname}${query ? `?${query}` : ""}${
    clearHash ? "" : window.location.hash
  }`;
  try {
    window.history.replaceState(null, "", url);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(eventName));
}

export function CatalogExplorer({
  items,
  districts,
}: {
  items: CatalogItem[];
  districts: { id: string; name: string }[];
}) {
  const uid = useId();
  const search = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const filter = useMemo(
    () =>
      parseCatalogFilter(
        search,
        districts.map((district) => district.id),
      ),
    [search, districts],
  );
  const visible = useMemo(() => filterCatalog(items, filter), [items, filter]);
  const visibleIds = new Set(visible.map((item) => item.id));
  const filtered =
    Boolean(filter.q) || filter.kind !== "all" || filter.district !== "all";

  useEffect(() => {
    function reveal(hash: string) {
      let id = hash.replace(/^#/, "");
      try {
        id = decodeURIComponent(id);
      } catch {
        return;
      }
      if (!items.some((item) => item.id === id)) return;
      const current = parseCatalogFilter(
        window.location.search,
        districts.map((district) => district.id),
      );
      if (!filterCatalog(items, current).some((item) => item.id === id)) {
        writeFilter({ ...defaultCatalogFilter, sort: current.sort });
        window.requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ block: "start" });
        });
      }
    }
    const onHash = () => reveal(window.location.hash);
    const onClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      if (
        url.origin === window.location.origin &&
        url.pathname === window.location.pathname &&
        url.hash
      ) {
        reveal(url.hash);
      }
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
      document.removeEventListener("click", onClick, true);
    };
  }, [items, districts]);

  function update(patch: Partial<CatalogFilter>) {
    const next = { ...filter, ...patch };
    let hash = window.location.hash.slice(1);
    try {
      hash = decodeURIComponent(hash);
    } catch {
      // Keep an undecodable hash unchanged.
    }
    const hidesTarget =
      items.some((item) => item.id === hash) &&
      !filterCatalog(items, next).some((item) => item.id === hash);
    writeFilter(next, hidesTarget);
  }

  return (
    <div id="catalog" className="mx-auto w-full max-w-[76rem] px-6 pb-10">
      <div className="visual-panel mb-8 rounded-2xl border border-line bg-paper p-4 sm:p-6">
        <div className="portfolio-enhanced">
          <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <label htmlFor={`${uid}-q`} className="text-sm font-medium">
                Search the catalog
              </label>
              <input
                id={`${uid}-q`}
                type="search"
                className="lab-input"
                placeholder="Technology, capability, study, or role"
                maxLength={120}
                value={filter.q}
                onChange={(event) => update({ q: event.target.value })}
              />
            </div>
            <div>
              <label
                htmlFor={`${uid}-district`}
                className="text-sm font-medium"
              >
                District
              </label>
              <select
                id={`${uid}-district`}
                className="lab-input"
                value={filter.district}
                onChange={(event) => update({ district: event.target.value })}
              >
                <option value="all">All districts</option>
                {districts.map((district) => (
                  <option key={district.id} value={district.id}>
                    {district.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${uid}-sort`} className="text-sm font-medium">
                Sort
              </label>
              <select
                id={`${uid}-sort`}
                className="lab-input"
                value={filter.sort}
                onChange={(event) =>
                  update({
                    sort: event.target.value === "name" ? "name" : "published",
                  })
                }
              >
                <option value="published">Published order</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>
          </div>
          <div
            role="group"
            aria-label="Catalog category"
            className="mt-4 flex flex-wrap gap-2"
          >
            {[{ kind: "all" as const, title: "All" }, ...groups].map(
              (group) => {
                const count =
                  group.kind === "all"
                    ? items.length
                    : items.filter((item) => item.kind === group.kind).length;
                return (
                  <button
                    key={group.kind}
                    type="button"
                    className="portfolio-button"
                    aria-pressed={filter.kind === group.kind}
                    onClick={() => update({ kind: group.kind })}
                  >
                    {group.title} ({count})
                  </button>
                );
              },
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-sm text-muted">
              Showing {visible.length} of {items.length} entries
            </p>
            {filtered || filter.sort !== "published" ? (
              <button
                type="button"
                className="portfolio-button"
                onClick={() => writeFilter(defaultCatalogFilter)}
              >
                Clear catalog filters
              </button>
            ) : null}
          </div>
        </div>
        <nav aria-label="Catalog categories" className="mt-1">
          <ul className="flex flex-wrap gap-x-5">
            {groups
              .filter((group) =>
                visible.some((item) => item.kind === group.kind),
              )
              .map((group) => (
                <li key={group.kind}>
                  <a
                    href={`#catalog-${group.kind}`}
                    className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line px-5 py-8">
          <p className="font-medium">No catalog entries match these filters.</p>
          <button
            type="button"
            className="portfolio-button mt-4"
            onClick={() => writeFilter(defaultCatalogFilter)}
          >
            Show all entries
          </button>
        </div>
      ) : null}

      <div className="space-y-10">
        {groups.map((group) => {
          const entries = visible.filter((item) => item.kind === group.kind);
          if (entries.length === 0) return null;
          return (
            <section
              key={group.kind}
              id={`catalog-${group.kind}`}
              aria-labelledby={`catalog-${group.kind}-heading`}
            >
              <h2
                id={`catalog-${group.kind}-heading`}
                className="font-display text-2xl font-semibold tracking-tight"
              >
                {group.title}
              </h2>
              {group.note ? (
                <p className="mt-2 text-sm text-muted">{group.note}</p>
              ) : null}
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {entries
                  .filter((item) => visibleIds.has(item.id))
                  .map((item) => (
                    <li
                      key={item.id}
                      id={item.id}
                      className="catalog-entry min-w-0 rounded-xl border border-line/60 bg-paper p-4"
                    >
                      <h3 className="text-base font-semibold">
                        <a
                          href={`#${item.id}`}
                          className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline"
                        >
                          {item.name}
                        </a>
                      </h3>
                      {item.kind !== "technologies" ||
                      item.summary !==
                        "Named in the published career record. Exposure, not a mastery claim." ||
                      (item.roles.length === 0 && item.studies.length === 0) ? (
                        <p className="mt-1 text-sm leading-6 text-muted">
                          {item.summary}
                        </p>
                      ) : null}
                      {item.studies.length > 0 ? (
                        <div className="mt-3">
                          <p className="font-mono text-xs tracking-wider text-muted uppercase">
                            Case studies
                          </p>
                          <ul>
                            {item.studies.map((study) => (
                              <li key={study.href}>
                                <Link
                                  href={study.href}
                                  className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
                                >
                                  {study.title}
                                </Link>
                                {study.note ? (
                                  <p className="text-xs leading-5 text-muted">
                                    {study.note}
                                  </p>
                                ) : null}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      {item.roles.length > 0 ? (
                        <div className="mt-3">
                          <p className="font-mono text-xs tracking-wider text-muted uppercase">
                            Named in career records
                          </p>
                          <ul className="flex flex-wrap gap-x-4">
                            {item.roles.map((role) => (
                              <li key={role.href}>
                                <Link
                                  href={role.href}
                                  className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
                                >
                                  {role.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </li>
                  ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
