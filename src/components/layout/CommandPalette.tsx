"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { SearchHighlight } from "@/components/content/SearchPanel";
import {
  filterCatalog,
  searchCatalog,
  suggestSearch,
} from "@/lib/search/catalog";
import { searchGroups, searchHref, type SearchState } from "@/lib/search/state";

export const openSearchEvent = "nexus:open-search";

export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const listId = useId();
  const [openState, setOpenState] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [type, setType] = useState<SearchState["type"]>("all");
  const catalog = useMemo(() => searchCatalog(), []);
  const allMatches = useMemo(
    () => filterCatalog(query, catalog),
    [query, catalog],
  );
  const matches = useMemo(
    () =>
      type === "all"
        ? allMatches
        : allMatches.filter((entry) => entry.group === type),
    [allMatches, type],
  );
  const suggestion = useMemo(
    () =>
      openState && query.trim() && matches.length === 0
        ? suggestSearch(
            query,
            type === "all"
              ? catalog
              : catalog.filter((entry) => entry.group === type),
          )
        : null,
    [catalog, matches.length, openState, query, type],
  );
  const index = matches.length === 0 ? 0 : Math.min(active, matches.length - 1);
  const activeId = matches[index] ? `${listId}-option-${index}` : undefined;

  useEffect(() => {
    if (!openState || !activeId) return;
    document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId, openState]);

  function open() {
    const node = dialog.current;
    if (!node || node.open) return;
    const other = document.querySelector("dialog[open]");
    if (other && other !== node) return;
    returnFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setQuery("");
    setType("all");
    setActive(0);
    node.showModal();
    setOpenState(true);
    input.current?.focus();
  }

  function close() {
    dialog.current?.close();
  }

  function go(href: string) {
    close();
    window.location.assign(href);
  }

  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  });

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        event.key.toLowerCase() === "k"
      ) {
        if (dialog.current?.open) {
          event.preventDefault();
          close();
        } else if (!document.querySelector("dialog[open]")) {
          event.preventDefault();
          openRef.current();
        }
      }
    }
    function onOpen(event: Event) {
      event.preventDefault();
      openRef.current();
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(openSearchEvent, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(openSearchEvent, onOpen);
    };
  }, []);

  function onInputKey(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (matches.length > 0) setActive((index + 1) % matches.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (matches.length > 0)
        setActive((index - 1 + matches.length) % matches.length);
    } else if (event.key === "Enter" && matches[index]) {
      event.preventDefault();
      go(matches[index].href);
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
        <kbd className="font-mono text-xs">⌘K / Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="command-palette w-[min(36rem,calc(100%-2rem))] rounded-2xl border border-line bg-paper p-4 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          ) {
            close();
          }
        }}
        onClose={() => {
          setOpenState(false);
          setQuery("");
          setType("all");
          setActive(0);
          if (returnFocus.current?.isConnected) {
            returnFocus.current.focus({ preventScroll: true });
          }
          returnFocus.current = null;
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id={titleId} className="font-display text-lg font-semibold">
            Find a page
          </h2>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 text-sm underline underline-offset-4"
            onClick={close}
          >
            Close
          </button>
        </div>
        <input
          ref={input}
          value={query}
          maxLength={120}
          autoComplete="off"
          placeholder="Search projects, technologies, roles…"
          role="combobox"
          aria-expanded={openState}
          aria-controls={listId}
          aria-haspopup="listbox"
          aria-autocomplete="list"
          aria-activedescendant={activeId}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          className="mt-3 w-full min-h-11 rounded-xl border border-line bg-paper px-3 text-base text-ink"
          aria-label="Filter pages"
        />
        <div className="mt-3 flex items-center gap-3">
          <label htmlFor={`${listId}-category`} className="text-sm text-muted">
            Category
          </label>
          <select
            id={`${listId}-category`}
            value={type}
            onChange={(event) => {
              const value = event.target.value;
              setType(searchGroups.find((group) => group === value) ?? "all");
              setActive(0);
            }}
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 text-sm text-ink"
          >
            <option value="all">All categories ({allMatches.length})</option>
            {searchGroups.map((group) => {
              const count = allMatches.filter(
                (entry) => entry.group === group,
              ).length;
              if (count === 0 && type !== group) return null;
              return (
                <option key={group} value={group}>
                  {group} ({count})
                </option>
              );
            })}
          </select>
        </div>
        <ul
          id={listId}
          role="listbox"
          aria-label="Matching pages"
          className="mt-3 max-h-[min(24rem,50dvh)] overflow-auto"
          hidden={matches.length === 0}
        >
          {matches.map((page, option) => (
            <li
              key={`${page.group}-${page.href}-${page.label}`}
              id={`${listId}-option-${option}`}
              role="option"
              aria-selected={option === index}
              className={[
                "flex min-h-11 cursor-pointer flex-col justify-center rounded-lg px-3 py-2 [overflow-wrap:anywhere]",
                option === index ? "bg-header text-header-text" : "",
              ].join(" ")}
              onMouseMove={() => {
                if (option !== index) setActive(option);
              }}
              onClick={() => go(page.href)}
            >
              <span>
                <SearchHighlight text={page.label} query={query} />
              </span>
              <span
                className={
                  option === index
                    ? "text-xs text-header-text"
                    : "text-xs text-muted"
                }
              >
                {page.group}
              </span>
            </li>
          ))}
        </ul>
        {suggestion ? (
          <button
            type="button"
            className="portfolio-button mt-3"
            onClick={() => {
              setQuery(suggestion);
              setActive(0);
              input.current?.focus();
            }}
          >
            Search for “{suggestion}”
          </button>
        ) : null}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 border-t border-line/50 pt-2">
          <p className="text-sm text-muted" aria-live="polite">
            {matches.length === 0
              ? "No matching page."
              : `${matches.length} matching ${matches.length === 1 ? "page" : "pages"}.`}
          </p>
          <a
            href={searchHref({ q: query, type })}
            className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
            onClick={() => close()}
          >
            Open full search
          </a>
        </div>
        <p className="text-xs text-muted">
          ↑ ↓ to move · Enter to open · Esc to close
        </p>
      </dialog>
    </>
  );
}
