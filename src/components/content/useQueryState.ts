"use client";

import { useCallback, useSyncExternalStore } from "react";

const eventName = "nexus:query-change";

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

/** Shareable page state stored only in the URL. */
export function useQueryState() {
  const search = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const update = useCallback(
    (
      patch: Record<string, string>,
      history: "push" | "replace" = "replace",
      clearHash = false,
    ) => {
      const url = new URL(window.location.href);
      for (const [key, value] of Object.entries(patch)) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      if (clearHash) url.hash = "";
      const next = `${url.pathname}${url.search}${url.hash}`;
      const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (next === current) return;
      try {
        if (history === "push") window.history.pushState(null, "", next);
        else window.history.replaceState(null, "", next);
      } catch {
        // Browsers can throttle history updates; the next update retries.
        return;
      }
      window.dispatchEvent(new Event(eventName));
    },
    [],
  );
  return { search, update };
}
