"use client";

import { useEffect } from "react";

/** Opens collapsed career entries and keeps a hashed role below the header. */
export function RoleAnchorScroll() {
  useEffect(() => {
    let frame = 0;
    const scroll = () => {
      let id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      try {
        id = decodeURIComponent(id);
      } catch {
        return;
      }
      const node = document.getElementById(id);
      const header = document.querySelector("body > header");
      if (!node || !header) return;

      let opened = false;
      let parent = node.parentElement;
      while (parent) {
        if (parent instanceof HTMLDetailsElement && !parent.open) {
          parent.open = true;
          opened = true;
        }
        parent = parent.parentElement;
      }

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (
          opened ||
          node.getBoundingClientRect().top <
            header.getBoundingClientRect().bottom
        ) {
          node.scrollIntoView({ block: "start" });
        }
      });
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link =
        event.target instanceof Element ? event.target.closest("a") : null;
      const href = link?.getAttribute("href");
      if (!href?.startsWith("#")) return;
      let id = href.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        return;
      }
      const details = document.getElementById(id)?.closest("details");
      if (details && !details.open) details.open = true;
    };

    scroll();
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", scroll);
    window.addEventListener("popstate", scroll);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", scroll);
      window.removeEventListener("popstate", scroll);
    };
  }, []);

  return null;
}
