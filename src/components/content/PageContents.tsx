"use client";

import { useEffect, useState } from "react";

const homeSections = [
  { id: "evidence", label: "Verified proof" },
  { id: "work", label: "Engineering work" },
  { id: "capabilities", label: "Capability map" },
  { id: "approach", label: "Engineering approach" },
  { id: "experience", label: "Experience" },
  { id: "universe", label: "The universe" },
  { id: "contact", label: "Contact" },
] as const;

export function PageContents({
  sections = homeSections,
}: {
  sections?: readonly { id: string; label: string }[];
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const line = Math.max(96, window.innerHeight * 0.28);
      const scrolling = document.scrollingElement ?? document.documentElement;
      const atEnd =
        scrolling.scrollTop + window.innerHeight >= scrolling.scrollHeight - 4;
      let next: string | null = null;
      for (const section of sections) {
        const node = document.getElementById(section.id);
        if (!node) continue;
        if (node.getBoundingClientRect().top <= line) next = section.id;
      }
      if (atEnd) {
        const last = [...sections]
          .reverse()
          .find((section) => document.getElementById(section.id));
        if (last) next = last.id;
      }
      setActive(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, [sections]);

  return (
    <nav aria-label="On this page" className="mt-10">
      <p className="text-sm font-medium">On this page</p>
      <ol className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {sections.map((section) => {
          const current = active === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={current ? "true" : undefined}
                className={[
                  "inline-flex min-h-11 items-center text-ink underline-offset-4 decoration-2",
                  current ? "underline" : "hover:underline",
                ].join(" ")}
                onClick={() => setActive(section.id)}
              >
                {section.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
