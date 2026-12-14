"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { site } from "@/content/site";
import { publishedProjects } from "@/lib/content/publish";

const pages = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Work" },
  { href: "/experience/", label: "Experience" },
  { href: "/capabilities/", label: "Capabilities" },
  { href: "/labs/", label: "Labs" },
  { href: "/labs/architecture/", label: "Architecture lab" },
  { href: "/labs/experimentation/", label: "Experimentation lab" },
  { href: "/labs/automation/", label: "Automation lab" },
  { href: "/decisions/", label: "Decisions" },
  { href: "/cv/", label: "CV" },
  { href: "/contact/", label: "Contact" },
  { href: "/universe/", label: "Explore in 3D" },
  { href: "/cv.pdf", label: "Download CV" },
];

export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const matches = useMemo(() => {
    const studies = publishedProjects(site.projects).map((project) => ({
      href: `/projects/${project.slug}/`,
      label: project.title,
    }));
    const catalog = [...pages, ...studies];
    const needle = query.trim().toLowerCase();
    if (!needle) return catalog;
    return catalog.filter((page) => page.label.toLowerCase().includes(needle));
  }, [query]);
  const index = matches.length === 0 ? 0 : Math.min(active, matches.length - 1);

  function open() {
    const node = dialog.current;
    if (!node || node.open) return;
    setQuery("");
    setActive(0);
    node.showModal();
    input.current?.focus();
  }

  function close() {
    dialog.current?.close();
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function onInputKey(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(Math.min(matches.length - 1, index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(Math.max(0, index - 1));
    } else if (event.key === "Enter" && matches[index]) {
      event.preventDefault();
      const href = matches[index].href;
      close();
      window.location.assign(href);
    }
  }

  return (
    <>
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-3 text-header-text underline underline-offset-4 print:hidden"
        onClick={open}
      >
        Find a page
        <kbd className="font-mono text-xs">Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="command-palette w-[min(32rem,calc(100%-2rem))] border border-line bg-paper p-4 text-ink"
        onClose={() => {
          setQuery("");
          setActive(0);
        }}
      >
        <h2 id={titleId} className="text-lg font-semibold">
          Find a page
        </h2>
        <input
          ref={input}
          value={query}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            matches[index] ? `${listId}-option-${index}` : undefined
          }
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          className="mt-3 w-full min-h-11 border border-line px-3 text-sm"
          aria-label="Filter pages"
        />
        <ul
          id={listId}
          role="listbox"
          aria-label="Matching pages"
          className="mt-3 max-h-80 overflow-auto"
        >
          {matches.map((page, option) => (
            <li
              key={page.href}
              id={`${listId}-option-${option}`}
              role="option"
              aria-selected={option === index}
            >
              <Link
                href={page.href}
                className={[
                  "inline-flex min-h-11 w-full items-center px-2 underline-offset-4 hover:underline",
                  option === index ? "bg-header text-header-text" : "",
                ].join(" ")}
                onClick={close}
              >
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
        {matches.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No matching page.</p>
        ) : null}
        <button
          type="button"
          className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          onClick={close}
        >
          Close
        </button>
      </dialog>
    </>
  );
}
