"use client";

import { useEffect } from "react";

/** Keeps a hashed role below the sticky header after a client navigation. */
export function RoleAnchorScroll() {
  useEffect(() => {
    const scroll = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      const node = document.getElementById(id);
      const header = document.querySelector("body > header");
      if (!node || !header) return;
      if (
        node.getBoundingClientRect().top < header.getBoundingClientRect().bottom
      ) {
        node.scrollIntoView({ block: "start" });
      }
    };

    scroll();
    window.addEventListener("hashchange", scroll);
    return () => window.removeEventListener("hashchange", scroll);
  }, []);

  return null;
}
