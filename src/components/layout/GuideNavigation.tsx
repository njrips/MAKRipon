"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useSyncExternalStore } from "react";
import { currentGuide, guideHref, type Guide } from "@/lib/navigation/guides";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
  };
}

export function GuideNavigation({
  position,
  guides,
}: {
  position: "start" | "end";
  guides: Guide[];
}) {
  const pathname = usePathname() || "/";
  const search = useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
  const current = useMemo(
    () => currentGuide(guides, pathname, search),
    [guides, pathname, search],
  );
  if (!current) return null;
  const { guide, index, stop } = current;
  const previous = guide.stops[index - 1];
  const next = guide.stops[index + 1];

  function exit() {
    const url = new URL(window.location.href);
    url.searchParams.delete("guide");
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  return (
    <nav
      aria-label={position === "start" ? "Guided tour" : "Continue guided tour"}
      className="guide-navigation mx-auto my-4 w-[calc(100%-3rem)] max-w-[73rem] rounded-2xl border border-accent/50 bg-paper p-4 text-ink print:hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-xs text-accent">
            {guide.title} · Stop {index + 1} of {guide.stops.length}
          </p>
          <p className="mt-1 text-sm font-medium">{stop.title}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {previous ? (
            <Link
              href={guideHref(guide, index - 1)}
              className="portfolio-button"
              aria-label={`Previous stop: ${previous.title}`}
            >
              Previous stop
            </Link>
          ) : null}
          {next ? (
            <Link
              href={guideHref(guide, index + 1)}
              className="portfolio-button portfolio-button-primary"
            >
              Next: {next.title}
            </Link>
          ) : (
            <Link
              href={`/guide/#${guide.id}`}
              className="portfolio-button portfolio-button-primary"
            >
              Finish tour
            </Link>
          )}
        </div>
      </div>
      {position === "start" ? (
        <details className="mt-2">
          <summary className="min-h-11 cursor-pointer py-3 text-sm">
            All stops in this tour
          </summary>
          <ol className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
            {guide.stops.map((item, itemIndex) => (
              <li key={`${item.href}-${itemIndex}`}>
                <Link
                  href={guideHref(guide, itemIndex)}
                  aria-current={itemIndex === index ? "step" : undefined}
                  className="flex min-h-11 items-center gap-2 text-sm underline-offset-4 hover:underline aria-[current=step]:font-semibold aria-[current=step]:underline"
                >
                  <span className="font-mono text-xs text-muted">
                    {itemIndex + 1}.
                  </span>
                  {item.title}
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-2 flex flex-wrap gap-2">
            <Link href={`/guide/#${guide.id}`} className="portfolio-button">
              Choose another tour
            </Link>
            <button type="button" className="portfolio-button" onClick={exit}>
              Exit tour
            </button>
          </div>
        </details>
      ) : null}
    </nav>
  );
}
