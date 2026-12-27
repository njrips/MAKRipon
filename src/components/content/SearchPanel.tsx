"use client";

import Link from "next/link";
import { readingListHref } from "@/lib/content/reading-list";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  filterCatalog,
  highlightParts,
  partialSearch,
  searchCatalog,
  searchExcerpt,
  suggestSearch,
} from "@/lib/search/catalog";
import {
  parseSearch,
  searchGroups,
  searchHref,
  type SearchState,
} from "@/lib/search/state";

const eventName = "nexus:search";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(eventName, callback);
  };
}

const getSnapshot = () => window.location.search;
const getServerSnapshot = () => "";

export function SearchHighlight({
  text,
  query,
}: {
  text: string;
  query: string;
}) {
  return (
    <>
      {highlightParts(text, query).map((part, index) =>
        part.match ? (
          <mark key={index} className="search-highlight">
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  );
}

export function SearchPanel() {
  const search = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const state = useMemo(() => parseSearch(search), [search]);
  const catalog = useMemo(() => searchCatalog(), []);
  const input = useRef<HTMLInputElement>(null);
  const allMatches = useMemo(
    () => filterCatalog(state.q, catalog),
    [state.q, catalog],
  );
  const matches = useMemo(() => {
    const filtered =
      state.type === "all"
        ? allMatches
        : allMatches.filter((entry) => entry.group === state.type);
    if (!state.sort || state.sort === "relevance") return filtered;
    return [...filtered].sort((a, b) => {
      const byTitle = a.label.localeCompare(b.label, "en");
      if (state.sort === "category") {
        const order = (group: string) =>
          searchGroups.findIndex((item) => item === group);
        return order(a.group) - order(b.group) || byTitle;
      }
      return byTitle;
    });
  }, [allMatches, state.type, state.sort]);
  const matchingStudies = matches.flatMap((entry) => {
    if (entry.group !== "Work") return [];
    const match = /^\/projects\/([a-z0-9-]+)\/$/.exec(entry.href);
    return match ? [match[1]!] : [];
  });

  const suggestion = useMemo(
    () =>
      state.q.trim() && allMatches.length === 0
        ? suggestSearch(state.q, catalog)
        : null,
    [allMatches.length, catalog, state.q],
  );

  const partial = useMemo(
    () =>
      state.q.trim() && allMatches.length === 0
        ? partialSearch(
            state.q,
            state.type === "all"
              ? catalog
              : catalog.filter((entry) => entry.group === state.type),
          )
        : [],
    [allMatches.length, catalog, state.q, state.type],
  );

  function update(
    patch: Partial<SearchState>,
    history: "push" | "replace" = "replace",
  ) {
    const current = parseSearch(window.location.search);
    const next = { ...current, ...patch };
    const url = `${searchHref(next, window.location.search)}${window.location.hash}`;
    if (history === "push") window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(eventName));
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (
        event.key !== "/" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.isComposing
      ) {
        return;
      }
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select, [role='textbox']"))
      ) {
        return;
      }
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault();
      input.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <form
        className="search-surface"
        role="search"
        action="/search/"
        method="get"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label className="block text-sm font-medium" htmlFor="site-search">
          Filter the published catalog
        </label>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            ref={input}
            id="site-search"
            name="q"
            type="search"
            maxLength={120}
            autoComplete="off"
            placeholder="Search projects, technologies, roles…"
            value={state.q}
            aria-describedby="site-search-help"
            onChange={(event) => update({ q: event.target.value })}
            onKeyDown={(event) => {
              if (event.key === "Escape" && state.q) {
                event.preventDefault();
                update({ q: "" });
              }
            }}
            className="w-full min-w-0 min-h-12 rounded-xl border border-line bg-paper px-4 text-base text-ink"
          />
          <button
            type="button"
            className="portfolio-button portfolio-enhanced shrink-0"
            disabled={
              !state.q &&
              state.type === "all" &&
              (!state.sort || state.sort === "relevance")
            }
            onClick={() => {
              update({ q: "", type: "all", sort: "relevance" }, "push");
              input.current?.focus();
            }}
          >
            Clear search
          </button>
        </div>
        {state.type !== "all" ? (
          <input type="hidden" name="type" value={state.type} />
        ) : null}
        <p id="site-search-help" className="mt-2 text-sm text-muted">
          Enter several words in any order, or put a phrase in quotation marks.
          Press / to focus this field.
        </p>
        <details className="portfolio-enhanced mt-2">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">
            Advanced search
          </summary>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt>
                <code>type:labs</code>
              </dt>
              <dd className="text-muted">
                Limit results to a category, such as work, labs, or
                technologies.
              </dd>
            </div>
            <div>
              <dt>
                <code>title:shopify</code>
              </dt>
              <dd className="text-muted">Search only in titles.</dd>
            </div>
            <div>
              <dt>
                <code>shopify -labs</code>
              </dt>
              <dd className="text-muted">
                Exclude results containing a word or a quoted phrase.
              </dd>
            </div>
            <div>
              <dt>
                <code>laravel OR shopify</code>
              </dt>
              <dd className="text-muted">
                Use uppercase OR to find either alternative.
              </dd>
            </div>
          </dl>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "type:work shopify",
              "title:erp",
              "shopify OR laravel",
              "type:labs -architecture",
            ].map((example) => (
              <button
                key={example}
                type="button"
                className="portfolio-button font-mono"
                onClick={() => {
                  update({ q: example, type: "all" }, "push");
                  input.current?.focus();
                }}
              >
                {example}
              </button>
            ))}
          </div>
        </details>
        <noscript>
          <button type="submit" className="portfolio-button mt-3">
            Search
          </button>
          <p className="mt-2 text-sm text-muted">
            All published entries are listed below.
          </p>
        </noscript>
      </form>

      <div
        role="group"
        aria-label="Filter search results by category"
        className="portfolio-enhanced mt-5 flex flex-wrap gap-2"
      >
        <button
          type="button"
          className="portfolio-button"
          aria-pressed={state.type === "all"}
          onClick={() => {
            if (state.type !== "all") update({ type: "all" }, "push");
          }}
        >
          All <span className="font-mono text-xs">{allMatches.length}</span>
        </button>
        {searchGroups.map((group) => {
          const count = allMatches.filter(
            (entry) => entry.group === group,
          ).length;
          if (count === 0 && state.type !== group) return null;
          return (
            <button
              key={group}
              type="button"
              className="portfolio-button"
              aria-pressed={state.type === group}
              onClick={() => {
                if (state.type !== group) update({ type: group }, "push");
              }}
            >
              {group} <span className="font-mono text-xs">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted" aria-live="polite">
          {matches.length === 0
            ? "No matching entry."
            : `${matches.length} matching ${matches.length === 1 ? "entry" : "entries"}.`}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <label className="portfolio-enhanced flex items-center gap-2 text-sm text-muted">
            Sort results
            <select
              value={state.sort ?? "relevance"}
              onChange={(event) => {
                const value = event.target.value;
                update(
                  {
                    sort:
                      value === "title" || value === "category"
                        ? value
                        : "relevance",
                  },
                  "push",
                );
              }}
              className="min-h-11 rounded-xl border border-line bg-paper px-3 text-sm text-ink"
            >
              <option value="relevance">Relevance</option>
              <option value="title">Title A–Z</option>
              <option value="category">Category</option>
            </select>
          </label>
          {state.q ||
          state.type !== "all" ||
          (state.sort && state.sort !== "relevance") ? (
            <CopySearchLink key={search} />
          ) : null}
        </div>
      </div>

      {matches.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-line px-5 py-6">
          <p className="text-sm text-muted">
            Try fewer words or choose another category.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {suggestion ? (
              <button
                type="button"
                className="portfolio-button"
                onClick={() => {
                  update({ q: suggestion }, "push");
                  input.current?.focus();
                }}
              >
                Search for “{suggestion}”
              </button>
            ) : null}
            {state.type !== "all" && allMatches.length > 0 ? (
              <button
                type="button"
                className="portfolio-button"
                onClick={() => update({ type: "all" }, "push")}
              >
                Show all categories
              </button>
            ) : null}
          </div>
          {partial.length > 0 ? (
            <div className="mt-5 border-t border-line/60 pt-4">
              <h2 className="text-base font-semibold">
                Entries matching some of your words
              </h2>
              <ul className="mt-2 grid gap-2 md:grid-cols-2">
                {partial.map((entry) => (
                  <li key={`${entry.group}-${entry.href}-${entry.label}`}>
                    <a
                      href={entry.href}
                      className="flex min-h-11 items-center py-2 text-sm underline underline-offset-4"
                    >
                      {entry.label}
                      <span className="ml-2 font-mono text-xs text-muted">
                        {entry.group}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      {state.q.trim() && matchingStudies.length > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-line/60 bg-paper p-4 print:hidden">
          <Link
            href={readingListHref(matchingStudies)}
            className="portfolio-button"
          >
            Read matching case studies ({matchingStudies.length})
          </Link>
          <p className="text-sm text-muted">
            Open these case studies as a reading list you can reorder and share.
          </p>
        </div>
      ) : null}

      {matches.length > 0 ? (
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {matches.map((entry) => {
            const excerpt = searchExcerpt(entry, state.q);
            const content = (
              <>
                <span className="font-medium text-ink">
                  <SearchHighlight text={entry.label} query={state.q} />
                </span>{" "}
                <span className="font-mono text-xs text-accent">
                  {entry.group}
                </span>
                {excerpt ? (
                  <span className="mt-1 text-sm leading-6 text-muted">
                    <SearchHighlight text={excerpt} query={state.q} />
                  </span>
                ) : null}
              </>
            );
            const className =
              "search-result flex h-full min-h-11 min-w-0 flex-col justify-center rounded-xl border border-line/60 bg-paper/80 px-4 py-3 [overflow-wrap:anywhere] transition-colors hover:border-accent";
            return (
              <li key={`${entry.group}-${entry.href}-${entry.label}`}>
                {entry.href.endsWith(".pdf") ? (
                  <a href={entry.href} className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={entry.href} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

function CopySearchLink() {
  const [status, setStatus] = useState("");
  return (
    <span className="portfolio-enhanced inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="portfolio-text-button text-sm underline underline-offset-4"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href);
            setStatus("Link copied.");
          } catch {
            setStatus("Copy failed. Copy the address from your browser.");
          }
        }}
      >
        Copy search link
      </button>
      <span role="status" className="text-xs text-muted">
        {status}
      </span>
    </span>
  );
}
