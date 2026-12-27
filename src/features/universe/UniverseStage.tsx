"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { ComponentType, KeyboardEvent } from "react";
import Link from "next/link";
import { DistrictMap } from "@/components/content/DistrictMap";
import { motionEvent } from "@/components/layout/MotionToggle";
import { districtActions } from "@/content/districtActions";
import { site } from "@/content/site";
import type { UniverseCanvasProps } from "@/features/universe/UniverseCanvas";

export type UniverseDistrict = {
  id: string;
  name: string;
  summary: string;
  href: string;
  label: string;
  note?: string | null;
  studies?: { slug: string; title: string; href: string; summary: string }[];
  capabilities?: { id: string; name: string; href: string }[];
};

let scenePermission: boolean | undefined;

const viewEvent = "nexus:universe-view";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener(viewEvent, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(viewEvent, onChange);
  };
}

function currentView() {
  const values = new URLSearchParams(window.location.search).getAll("view");
  return values.length === 1 && values[0] === "2d" ? "2d" : "3d";
}

function currentHash() {
  return window.location.hash.replace(/^#/, "");
}

function readScenePermission() {
  scenePermission ??= sceneAllowed();
  return scenePermission;
}

function sceneAllowed() {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  if (connection?.saveData) return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function writeHash(id: string, replace: boolean) {
  const next = `#${id}`;
  if (replace) {
    const url = `${window.location.pathname}${window.location.search}${next}`;
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    return;
  }
  if (window.location.hash === next) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    return;
  }
  window.location.hash = id;
}

export function UniverseStage({
  districts,
}: {
  districts: readonly UniverseDistrict[];
}) {
  const hash = useSyncExternalStore(subscribe, currentHash, () => "");
  const known = districts.some((district) => district.id === hash);
  const selectedId = known ? hash : (districts[0]?.id ?? "");
  const framedId = known ? hash : null;
  const [calm, setCalm] = useState(false);
  const [systemReduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = systemReduced || paused;
  const [reading, setReading] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [copyStatus, setCopyStatus] = useState("");
  const view = useSyncExternalStore(subscribe, currentView, () => "3d");
  const flat = view === "2d";
  const [CanvasView, setCanvasView] =
    useState<ComponentType<UniverseCanvasProps> | null>(null);
  const readingRef = useRef(false);
  const arrivedFor = useRef<string | null>(null);
  const timer = useRef<number | null>(null);
  const webgl = useSyncExternalStore(
    subscribe,
    () => (currentView() === "2d" ? false : readScenePermission()),
    () => false,
  );

  const onContextLost = useCallback(() => {
    setBlocked(true);
    setCanvasView(null);
  }, []);

  const clearTimer = useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  const stopReading = useCallback(() => {
    readingRef.current = false;
    setReading(false);
    clearTimer();
  }, [clearTimer]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      const sitePaused = document.documentElement.dataset.motion === "paused";
      setReduced(media.matches);
      setPaused(sitePaused);
      if (media.matches || sitePaused) stopReading();
    };
    onChange();
    media.addEventListener("change", onChange);
    window.addEventListener(motionEvent, onChange);
    return () => {
      media.removeEventListener("change", onChange);
      window.removeEventListener(motionEvent, onChange);
    };
  }, [stopReading]);

  useEffect(() => {
    if (blocked || !webgl || flat || currentView() === "2d") return;
    let cancel = false;
    void import("@/features/universe/UniverseCanvas")
      .then((mod) => {
        if (!cancel) setCanvasView(() => mod.UniverseCanvas);
      })
      .catch(() => {
        if (!cancel) setBlocked(true);
      });
    return () => {
      cancel = true;
    };
  }, [blocked, webgl, flat, attempt]);

  const selected =
    districts.find((district) => district.id === selectedId) ?? districts[0];

  function select(id: string) {
    stopReading();
    setCopyStatus("");
    writeHash(id, false);
  }

  function changeView(next: "2d" | "3d") {
    stopReading();
    const params = new URLSearchParams(window.location.search);
    if (next === "2d") params.set("view", "2d");
    else params.delete("view");
    const query = params.toString();
    window.history.pushState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );
    if (next === "2d") setCanvasView(null);
    window.dispatchEvent(new Event(viewEvent));
  }

  function retryScene() {
    stopReading();
    scenePermission = undefined;
    setCanvasView(null);
    setBlocked(false);
    setAttempt((value) => value + 1);
    window.dispatchEvent(new Event(viewEvent));
  }

  function showOverview() {
    stopReading();
    window.history.pushState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
    window.dispatchEvent(new Event(viewEvent));
  }

  async function copyDistrict() {
    if (!selected) return;
    try {
      const url = new URL(window.location.href);
      url.hash = selected.id;
      await navigator.clipboard.writeText(url.toString());
      setCopyStatus("District link copied.");
    } catch {
      setCopyStatus("Copy failed. Copy the address from your browser.");
    }
  }

  const onArrive = useCallback(() => {
    if (!readingRef.current) return;
    const ids = districts.map((district) => district.id);
    const current = window.location.hash.replace(/^#/, "");
    if (arrivedFor.current === current) return;
    arrivedFor.current = current;
    const index = ids.indexOf(current);
    if (index < 0) return;
    if (index >= ids.length - 1) {
      stopReading();
      return;
    }
    clearTimer();
    timer.current = window.setTimeout(() => {
      if (!readingRef.current) return;
      const next = ids[index + 1];
      if (next) writeHash(next, true);
    }, 700);
  }, [clearTimer, districts, stopReading]);

  const useFlat = flat || blocked || !webgl;

  useEffect(() => {
    if (!reading || !useFlat) return;
    const id = window.setTimeout(() => onArrive(), 0);
    return () => window.clearTimeout(id);
  }, [reading, useFlat, hash, onArrive]);

  useEffect(() => {
    if (!reading) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") stopReading();
    };
    const onVisibility = () => {
      if (document.hidden) stopReading();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reading, stopReading]);

  function startReading() {
    const ids = districts.map((district) => district.id);
    if (reduced) {
      const index = ids.indexOf(selectedId);
      const next = ids[(index + 1) % ids.length];
      if (next) writeHash(next, false);
      return;
    }
    const first = ids[0];
    if (!first) return;
    arrivedFor.current = null;
    readingRef.current = true;
    setReading(true);
    if (hash === first) onArrive();
    else writeHash(first, true);
  }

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
    select(next);
    document.getElementById(`district-option-${next}`)?.focus();
  }

  if (districts.length === 0) {
    return (
      <p className="mx-auto mt-10 w-full max-w-[76rem] border border-dashed border-line px-5 py-8 text-sm text-muted">
        No districts are published yet.
      </p>
    );
  }

  return (
    <div className="universe-stage bg-header text-header-text">
      <div className="mx-auto grid w-full max-w-[76rem] gap-10 px-6 py-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <section
          aria-label="District record"
          className="order-2 min-w-0 lg:order-1"
        >
          <div
            role="listbox"
            aria-label="Districts"
            className="universe-options grid gap-2 sm:grid-cols-2"
            onKeyDown={onListKeyDown}
          >
            {districts.map((district) => {
              const current = district.id === selected?.id;
              return (
                <button
                  key={district.id}
                  id={`district-option-${district.id}`}
                  type="button"
                  role="option"
                  aria-selected={current}
                  tabIndex={current ? 0 : -1}
                  className={[
                    "universe-option inline-flex min-h-11 items-center px-3 text-left text-sm",
                    current ? "bg-paper text-ink" : "text-header-text",
                  ].join(" ")}
                  onClick={() => select(district.id)}
                >
                  {district.name}
                </button>
              );
            })}
          </div>
          {selected ? (
            <div className="mt-6 border-t border-line pt-6">
              <h2 className="text-2xl font-semibold tracking-tight">
                {selected.name}
              </h2>
              <p className="site-hero-quiet mt-3 max-w-xl">
                {selected.summary}
              </p>
              {selected.note ? (
                <p className="mt-3 rounded-lg border border-line p-3 text-sm text-header-text">
                  {selected.note}
                </p>
              ) : null}
              {selected.studies ? (
                <div className="mt-5">
                  <h3 className="text-base font-semibold">
                    {selected.id === "core" ? "Principles" : "Related studies"}
                  </h3>
                  {selected.id === "core" ? (
                    <ul className="mt-1 flex flex-wrap gap-x-4">
                      {selected.capabilities?.map((item) => (
                        <li key={item.id}>
                          <Link
                            href={item.href}
                            className="inline-flex min-h-11 items-center text-sm text-header-text underline underline-offset-4"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : selected.studies.length > 0 ? (
                    <ul className="mt-2 space-y-2">
                      {selected.studies.map((study) => (
                        <li
                          key={study.slug}
                          className="rounded-xl border border-line bg-paper px-4 py-3 text-ink"
                        >
                          <Link
                            href={study.href}
                            className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4"
                          >
                            {study.title}
                          </Link>
                          <p className="text-sm leading-6 text-muted">
                            {study.summary}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="site-hero-quiet mt-2 text-sm">
                      No published study is filed under this district.
                    </p>
                  )}
                </div>
              ) : null}
              <p className="mt-4">
                <Link
                  href={`/capabilities/${selected.id}/`}
                  className="inline-flex min-h-11 items-center text-sm text-header-text underline underline-offset-4"
                >
                  Open this district
                </Link>
              </p>
              <p>
                <Link
                  href={selected.href}
                  className="inline-flex min-h-11 items-center text-sm text-header-text underline underline-offset-4"
                >
                  {selected.label}
                </Link>
              </p>
              <p>
                <Link
                  href={`/?district=${encodeURIComponent(selected.id)}#universe-map`}
                  className="inline-flex min-h-11 items-center text-sm text-header-text underline underline-offset-4"
                >
                  Return to the homepage map
                </Link>
              </p>
            </div>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              aria-pressed={calm || reduced}
              className="inline-flex min-h-11 items-center border border-line px-4 text-sm text-header-text"
              onClick={() => {
                stopReading();
                if (!reduced) setCalm((held) => !held);
              }}
            >
              Hold the camera still
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center border border-line px-4 text-sm text-header-text"
              onClick={startReading}
            >
              Read the districts
            </button>
            {reading ? (
              <button
                type="button"
                className="inline-flex min-h-11 items-center border border-line px-4 text-sm text-header-text"
                onClick={stopReading}
              >
                Stop
              </button>
            ) : null}
          </div>
          {reduced ? (
            <p className="site-hero-quiet mt-3 text-sm">
              {paused
                ? "Site motion is paused. The camera stays still, and the district tour advances one district at a time."
                : "Reduced motion is enabled. The camera stays still, and the district tour advances one district at a time."}
            </p>
          ) : null}
        </section>
        <div className="district-stage order-1 w-full min-w-0 lg:order-2">
          <div
            role="group"
            aria-label="Universe view"
            className="portfolio-enhanced mb-4 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              className="portfolio-button"
              aria-pressed={!flat}
              onClick={() => {
                if (flat) changeView("3d");
              }}
            >
              3D scene
            </button>
            <button
              type="button"
              className="portfolio-button"
              aria-pressed={flat}
              onClick={() => {
                if (!flat) changeView("2d");
              }}
            >
              2D map
            </button>
            {!useFlat ? (
              <button
                type="button"
                className="portfolio-button"
                disabled={!framedId}
                onClick={showOverview}
              >
                Show overview
              </button>
            ) : null}
          </div>
          {blocked ? (
            <div
              role="status"
              className="mb-4 rounded-xl border border-line p-4 text-sm"
            >
              <p>
                The 3D scene stopped or could not load. The 2D map and district
                list remain available.
              </p>
              <button
                type="button"
                className="portfolio-button mt-3"
                onClick={retryScene}
              >
                Retry 3D scene
              </button>
            </div>
          ) : null}
          {CanvasView && webgl && !blocked && !flat ? (
            <div className="aspect-[16/10] min-h-[24rem] w-full lg:min-h-[36rem]">
              <CanvasView
                key={attempt}
                ids={districts.map((district) => district.id)}
                selectedId={selected?.id ?? ""}
                framedId={framedId}
                calm={calm || reduced}
                onSelect={select}
                onContextLost={onContextLost}
                onArrive={onArrive}
              />
            </div>
          ) : webgl && !blocked && !flat ? (
            <div
              role="status"
              className="flex aspect-[16/10] min-h-[24rem] w-full items-center justify-center rounded-2xl border border-line bg-header text-sm lg:min-h-[36rem]"
            >
              Loading the 3D scene…
            </div>
          ) : (
            <DistrictMap
              variant="stage"
              districts={site.districts}
              actions={districtActions}
              routeTarget="action"
              selectedId={selectedId}
              note="Six problem areas around Engineering Core. Each shape opens the same route as the list. Shape, label, and position identify a district; color alone does not."
            />
          )}
          <div className="portfolio-enhanced mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="portfolio-button"
              onClick={() => {
                const index = districts.findIndex(
                  (district) => district.id === selectedId,
                );
                const previous =
                  districts[(index - 1 + districts.length) % districts.length];
                if (previous) select(previous.id);
              }}
            >
              Previous district
            </button>
            <span className="px-2 text-sm" aria-live="polite">
              {districts.findIndex((district) => district.id === selectedId) +
                1}{" "}
              of {districts.length}: {selected?.name}
            </span>
            <button
              type="button"
              className="portfolio-button"
              onClick={() => {
                const index = districts.findIndex(
                  (district) => district.id === selectedId,
                );
                const next = districts[(index + 1) % districts.length];
                if (next) select(next.id);
              }}
            >
              Next district
            </button>
            <button
              type="button"
              className="portfolio-button"
              onClick={copyDistrict}
            >
              Copy district link
            </button>
            <span role="status" className="text-sm">
              {copyStatus}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
