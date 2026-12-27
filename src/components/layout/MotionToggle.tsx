"use client";

import { useEffect, useState } from "react";

export const motionEvent = "nexus:motion-change";

export function MotionToggle() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "play";
    window.dispatchEvent(new Event(motionEvent));
  }, [paused]);

  return (
    <button
      type="button"
      aria-pressed={paused}
      className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4 print:hidden"
      onClick={() => setPaused((current) => !current)}
    >
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
