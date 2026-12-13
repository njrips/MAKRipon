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
import { districtActions } from "@/content/districtActions";
import { site } from "@/content/site";
import type { UniverseCanvasProps } from "@/features/universe/UniverseCanvas";

export type UniverseDistrict = {
  id: string;
  name: string;
  summary: string;
  href: string;
  label: string;
};

let scenePermission: boolean | undefined;

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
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
  const [reduced, setReduced] = useState(false);
  const [reading, setReading] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [CanvasView, setCanvasView] =
    useState<ComponentType<UniverseCanvasProps> | null>(null);
  const readingRef = useRef(false);
  const arrivedFor = useRef<string | null>(null);
  const timer = useRef<number | null>(null);
  const webgl = useSyncExternalStore(
    () => () => {},
    readScenePermission,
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
    const apply = () => setReduced(media.matches);
    const onChange = () => {
      apply();
      if (media.matches) stopReading();
    };
    apply();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [stopReading]);

  useEffect(() => {
    if (blocked || !webgl) return;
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
  }, [blocked, webgl]);

  const selected =
    districts.find((district) => district.id === selectedId) ?? districts[0];

  function select(id: string) {
    stopReading();
    writeHash(id, false);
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
            className="grid gap-1"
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
            <div className="mt-6 border-t border-white/15 pt-6">
              <h2 className="text-2xl font-semibold tracking-tight">
                {selected.name}
              </h2>
              <p className="site-hero-quiet mt-3 max-w-xl">
                {selected.summary}
              </p>
              <p className="mt-4">
                <Link
                  href={selected.href}
                  className="inline-flex min-h-11 items-center text-sm text-header-text underline underline-offset-4"
                >
                  {selected.label}
                </Link>
              </p>
            </div>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              aria-pressed={calm || reduced}
              className="inline-flex min-h-11 items-center border border-white/30 px-4 text-sm text-header-text"
              onClick={() => {
                stopReading();
                if (!reduced) setCalm((held) => !held);
              }}
            >
              Hold the camera still
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center border border-white/30 px-4 text-sm text-header-text"
              onClick={startReading}
            >
              Read the districts
            </button>
            {reading ? (
              <button
                type="button"
                className="inline-flex min-h-11 items-center border border-white/30 px-4 text-sm text-header-text"
                onClick={stopReading}
              >
                Stop
              </button>
            ) : null}
          </div>
        </section>
        <div className="district-stage order-1 w-full min-w-0 lg:order-2">
          {CanvasView && webgl && !blocked ? (
            <div className="aspect-[16/10] min-h-[24rem] w-full lg:min-h-[36rem]">
              <CanvasView
                ids={districts.map((district) => district.id)}
                selectedId={selected?.id ?? ""}
                framedId={framedId}
                calm={calm || reduced}
                onSelect={select}
                onContextLost={onContextLost}
                onArrive={onArrive}
              />
            </div>
          ) : webgl && !blocked ? (
            <div
              className="aspect-[16/10] min-h-[24rem] w-full bg-header lg:min-h-[36rem]"
              aria-hidden="true"
            />
          ) : (
            <DistrictMap
              variant="stage"
              districts={site.districts}
              actions={districtActions}
              note="Six problem areas around Nexus Core. Each shape opens the same route as the list. Shape, label, and position identify a district; color alone does not."
            />
          )}
        </div>
      </div>
    </div>
  );
}
