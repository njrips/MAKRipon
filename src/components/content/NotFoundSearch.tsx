"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { recoverPath } from "@/lib/search/recovery";

const subscribe = () => () => {};

export function NotFoundSearch() {
  const pathname = useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => "",
  );
  const suggestions = useMemo(
    () => (pathname ? recoverPath(pathname) : []),
    [pathname],
  );

  return (
    <div className="mx-auto mb-8 w-full max-w-[76rem] px-6">
      <form role="search" action="/search/" method="get" className="max-w-2xl">
        <label htmlFor="missing-page-search" className="text-sm font-medium">
          Search the site
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            id="missing-page-search"
            name="q"
            type="search"
            maxLength={120}
            placeholder="Search projects, technologies, roles…"
            className="min-h-11 w-full min-w-0 rounded-xl border border-line bg-paper px-3 text-base text-ink"
          />
          <button
            type="submit"
            className="portfolio-button portfolio-button-primary"
          >
            Search
          </button>
        </div>
      </form>
      {suggestions.length > 0 ? (
        <section aria-labelledby="suggested-pages" className="mt-6">
          <h2 id="suggested-pages" className="text-lg font-semibold">
            Pages you may be looking for
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {suggestions.map((entry) => (
              <li key={entry.href}>
                {entry.href.endsWith(".pdf") ? (
                  <a
                    href={entry.href}
                    className="flex h-full min-h-11 items-center rounded-xl border border-line bg-paper px-4 py-3 underline underline-offset-4"
                  >
                    {entry.label}
                  </a>
                ) : (
                  <Link
                    href={entry.href}
                    className="flex h-full min-h-11 items-center rounded-xl border border-line bg-paper px-4 py-3 underline underline-offset-4"
                  >
                    {entry.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
