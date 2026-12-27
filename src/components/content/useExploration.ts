"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  parseExploration,
  serializeExploration,
  type ExplorationState,
  type PortfolioGraph,
} from "@/lib/content/portfolio-graph";

const eventName = "nexus:exploration";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);
  window.addEventListener(eventName, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
    window.removeEventListener(eventName, callback);
  };
}

const getSnapshot = () => window.location.search;
const getServerSnapshot = () => "";
const subscribeHydration = () => () => {};

export function useHydrated() {
  return useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false,
  );
}

export function useExploration(
  graph: PortfolioGraph,
  mode: "home" | "index" = "home",
) {
  const search = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const state = useMemo(
    () => parseExploration(search, graph, mode),
    [search, graph, mode],
  );

  const update = useCallback(
    (
      change:
        | Partial<ExplorationState>
        | ((current: ExplorationState) => Partial<ExplorationState>),
      hash?: string,
    ) => {
      const current = parseExploration(window.location.search, graph, mode);
      const patch = typeof change === "function" ? change(current) : change;
      const next = { ...current, ...patch };
      const query = serializeExploration(
        next,
        graph,
        window.location.search,
        mode,
      );
      const url = `${window.location.pathname}${query ? `?${query}` : ""}${
        hash ?? window.location.hash
      }`;
      window.history.replaceState(null, "", url);
      window.dispatchEvent(new Event(eventName));
    },
    [graph, mode],
  );

  return { state, update };
}

export function motionReduced() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.motion === "paused"
  );
}

export function focusSection(targetId: string, sectionId = targetId) {
  window.requestAnimationFrame(() => {
    const target = document.getElementById(targetId);
    const section = document.getElementById(sectionId) ?? target;
    if (!target || !section) return;
    section.scrollIntoView({
      behavior: motionReduced() ? "auto" : "smooth",
      block: "start",
    });
    target.focus({ preventScroll: true });
  });
}
