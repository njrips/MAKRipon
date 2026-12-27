"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  applyTheme,
  nextThemeChoice,
  readStoredTheme,
  subscribeTheme,
  type ThemeChoice,
  type ThemeScheme,
} from "@/lib/theme/theme";

type Shift = "sunrise" | "sunset";

function serverTheme(): ThemeChoice {
  return "system";
}

function subscribeScheme(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function resolvedScheme(): ThemeScheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function serverScheme(): ThemeScheme | null {
  return null;
}

function motionIsCalm() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.motion === "paused"
  );
}

function actionLabel(current: ThemeScheme, system: ThemeScheme): string {
  const next = nextThemeChoice(current, system);
  if (next === "system") return "Follow the system theme";
  return next === "light" ? "Switch to light theme" : "Switch to dark theme";
}

function tipFor(
  choice: ThemeChoice,
  current: ThemeScheme,
  system: ThemeScheme,
): string {
  const next = nextThemeChoice(current, system);
  if (choice === "system") {
    return current === "light"
      ? "Following the system. Click to use dark."
      : "Following the system. Click to use light.";
  }
  if (next === "system") return "Click to follow the system.";
  return next === "light" ? "Switch to light theme" : "Switch to dark theme";
}

function ThemeGlyph({ scheme }: { scheme: ThemeScheme | null }) {
  return (
    <span className="theme-glyph" data-scheme={scheme ?? undefined}>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="theme-glyph-sun"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4.1" fill="currentColor" stroke="none" />
        <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="theme-glyph-moon"
        fill="currentColor"
      >
        <path d="M15.2 3.4A8.4 8.4 0 1 0 20.6 16.7 6.7 6.7 0 0 1 15.2 3.4z" />
      </svg>
    </span>
  );
}

export function ThemeControl() {
  const tipId = useId();
  const shiftTimer = useRef<number | null>(null);
  const [shift, setShift] = useState<Shift | null>(null);
  const [tipDismissed, setTipDismissed] = useState(false);
  const [status, setStatus] = useState("");
  const choice = useSyncExternalStore(
    subscribeTheme,
    readStoredTheme,
    serverTheme,
  );
  const scheme = useSyncExternalStore(
    subscribeScheme,
    resolvedScheme,
    serverScheme,
  );
  const current = choice === "light" || choice === "dark" ? choice : scheme;
  const system = scheme ?? "light";
  const appearance = current ?? "light";
  const known = current !== null;

  useEffect(() => {
    return () => {
      if (shiftTimer.current) window.clearTimeout(shiftTimer.current);
    };
  }, []);

  function clearShift() {
    if (shiftTimer.current) window.clearTimeout(shiftTimer.current);
    shiftTimer.current = null;
    setShift(null);
  }

  function runChange(next: ThemeChoice, nextScheme: ThemeScheme) {
    const from = current ?? resolvedScheme();
    if (from === nextScheme || motionIsCalm()) {
      clearShift();
      applyTheme(next);
      return;
    }
    clearShift();
    setShift(nextScheme === "light" ? "sunrise" : "sunset");
    applyTheme(next);
    shiftTimer.current = window.setTimeout(() => {
      setShift(null);
    }, 920);
  }

  function toggle() {
    setTipDismissed(false);
    const resolved = current ?? resolvedScheme();
    const systemNow = resolvedScheme();
    const next = nextThemeChoice(resolved, systemNow);
    const nextScheme = next === "system" ? systemNow : next;
    runChange(next, nextScheme);
    setStatus(
      next === "system"
        ? `Following the system, currently ${systemNow}.`
        : next === "light"
          ? "Light theme."
          : "Dark theme.",
    );
  }

  return (
    <div
      className="theme-control print:hidden"
      data-tip-dismissed={tipDismissed ? "true" : undefined}
      onMouseLeave={() => setTipDismissed(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setTipDismissed(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setTipDismissed(true);
      }}
    >
      <div className="theme-icon-wrap">
        <button
          type="button"
          className="theme-icon"
          data-scheme={known ? appearance : undefined}
          aria-label={known ? actionLabel(appearance, system) : "Change theme"}
          aria-describedby={tipId}
          onClick={toggle}
        >
          <ThemeGlyph scheme={known ? appearance : null} />
        </button>
        <span id={tipId} className="theme-icon-tip" role="tooltip">
          {known
            ? tipFor(choice, appearance, system)
            : "Change the color theme."}
        </span>
      </div>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
      {shift ? (
        <div className={`theme-sky theme-sky-${shift}`} aria-hidden="true">
          <span className="theme-sky-orb" />
          <span className="theme-sky-moon" />
        </div>
      ) : null}
    </div>
  );
}
