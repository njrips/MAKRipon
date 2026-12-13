"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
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

export function UniverseStage({
  districts,
}: {
  districts: readonly UniverseDistrict[];
}) {
  const [selectedId, setSelectedId] = useState(districts[0]?.id ?? "");
  const [framedId, setFramedId] = useState<string | null>(null);
  const [calm, setCalm] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [CanvasView, setCanvasView] =
    useState<ComponentType<UniverseCanvasProps> | null>(null);
  const webgl = useSyncExternalStore(
    () => () => {},
    readScenePermission,
    () => false,
  );

  const onContextLost = useCallback(() => {
    setBlocked(true);
    setCanvasView(null);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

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
    setSelectedId(id);
    setFramedId(id);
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
    <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
      <section aria-label="District record" className="min-w-0">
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
                  current ? "bg-header text-header-text" : "text-ink",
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
            <p className="mt-3 max-w-xl text-muted">{selected.summary}</p>
            <p className="mt-4">
              <Link
                href={selected.href}
                className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
              >
                {selected.label}
              </Link>
            </p>
          </div>
        ) : null}
        <p className="mt-4">
          <button
            type="button"
            aria-pressed={calm || reduced}
            className="inline-flex min-h-11 items-center border border-line px-4 text-sm"
            onClick={() => {
              if (!reduced) setCalm((held) => !held);
            }}
          >
            Hold the camera still
          </button>
        </p>
      </section>
      <div className="min-w-0">
        {CanvasView && webgl && !blocked ? (
          <CanvasView
            ids={districts.map((district) => district.id)}
            selectedId={selected?.id ?? ""}
            framedId={framedId}
            calm={calm || reduced}
            onSelect={select}
            onContextLost={onContextLost}
          />
        ) : webgl && !blocked ? (
          <div
            className="aspect-[640/468] w-full bg-header"
            aria-hidden="true"
          />
        ) : (
          <DistrictMap districts={site.districts} actions={districtActions} />
        )}
      </div>
    </div>
  );
}
