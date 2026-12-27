"use client";

import { useEffect, useState } from "react";
import { SectionMark } from "@/components/content/SectionMark";

const homeSections = [
  { id: "work", label: "Featured Case Studies" },
  { id: "universe-map", label: "Explore the Engineering Universe" },
  { id: "capabilities", label: "Technical Capabilities" },
  { id: "experience", label: "My Career Journey" },
  { id: "labs", label: "Engineering Labs" },
  { id: "universe", label: "Step into the Engineering Universe" },
  { id: "evidence", label: "Evidence ledger" },
  { id: "approach", label: "Engineering approach" },
  { id: "contact", label: "Let's Connect" },
] as const;

export function PageContents({
  sections = homeSections,
  rail = false,
  compact = false,
}: {
  sections?: readonly { id: string; label: string }[];
  rail?: boolean;
  compact?: boolean;
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const header = document.querySelector("body > header");
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
      const line = Math.max(96, headerBottom + 32);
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

  const list = (
    <ol
      className={[
        "mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm",
        rail ? "lg:flex-col lg:gap-0" : "",
      ].join(" ")}
    >
      {sections.map((section) => {
        const current = active === section.id;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={current ? "true" : undefined}
              className={[
                "inline-flex min-h-11 items-center gap-2 text-ink underline-offset-4 decoration-2",
                current ? "underline" : "hover:underline",
              ].join(" ")}
              onClick={() => setActive(section.id)}
            >
              <SectionMark id={section.id} />
              {section.label}
            </a>
          </li>
        );
      })}
    </ol>
  );

  if (compact) {
    return (
      <nav
        aria-label="On this page"
        className="page-contents page-contents-compact mt-6 rounded-2xl border border-line/60 bg-paper p-4"
      >
        <details className="home-contents-disclosure md:hidden">
          <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">
            On this page
          </summary>
          {list}
        </details>
        <div className="hidden md:block">
          <p className="text-sm font-medium">On this page</p>
          {list}
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label="On this page"
      className={
        rail
          ? "page-contents page-contents-rail lg:sticky lg:top-[7.5rem] xl:top-[5.5rem]"
          : "page-contents mt-10"
      }
    >
      <p className="text-sm font-medium">On this page</p>
      {list}
    </nav>
  );
}
