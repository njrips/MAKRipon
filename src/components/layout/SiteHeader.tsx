"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { openSearchEvent } from "@/components/layout/CommandPalette";
import { ThemeControl } from "@/components/layout/ThemeControl";
import { site } from "@/content/site";
import { navigationCurrent } from "@/lib/navigation/current";

function navClass(current: "page" | "true" | undefined) {
  return [
    "inline-flex min-h-11 items-center text-sm font-medium decoration-transparent transition-all duration-150",
    current
      ? "text-accent underline drop-shadow-[0_0_10px_rgba(90,212,240,0.55)]"
      : "text-header-text/80 hover:text-header-text hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]",
  ].join(" ");
}

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/experience/", label: "Experience" },
  { href: "/universe/", label: "Universe" },
  { href: "/projects/", label: "Projects" },
  { href: "/labs/", label: "Labs" },
  { href: "/insights/", label: "Insights" },
  { href: "/contact/", label: "Contact" },
];

const universeLinks = [
  { href: "/universe/", label: "Enter the Universe" },
  ...site.districts.map((district) => ({
    href: `/capabilities/${district.id}/`,
    label: district.name,
  })),
];

export function SiteHeader({ brand }: { brand: string }) {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/";
  const menuId = useId();
  const root = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [path, setPath] = useState(pathname);

  if (path !== pathname) {
    setPath(pathname);
    setOpen(false);
  }

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = () => {
    cancelClose();
    setOpen(true);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  };

  useEffect(() => {
    return () => cancelClose();
  }, []);

  useEffect(() => {
    const header = root.current;
    const inner = header?.querySelector<HTMLElement>(".site-header-inner");
    const brandElement = inner?.querySelector<HTMLElement>(".site-brand");
    const actions = inner?.querySelector<HTMLElement>(".site-header-actions");
    const list = inner?.querySelector<HTMLElement>(".site-header-nav");
    const theme = actions?.querySelector<HTMLElement>(".theme-control");
    if (!header || !inner || !brandElement || !actions || !list) return;
    const html = document.documentElement;

    const measure = () => {
      // Measure the default layout before deciding whether to rearrange it.
      delete header.dataset.stacked;
      const width = window.innerWidth;
      const style = getComputedStyle(inner);
      const available =
        inner.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);
      const gap = parseFloat(style.columnGap) || 0;
      const brandWidth = brandElement.scrollWidth;

      const items = [...list.children]
        .map((item) => item.getBoundingClientRect().width)
        .filter((itemWidth) => itemWidth > 0);
      const listGap = parseFloat(getComputedStyle(list).columnGap) || 0;
      const navWidth =
        items.reduce((sum, itemWidth) => sum + itemWidth, 0) +
        listGap * Math.max(0, items.length - 1);

      let stacked = false;
      if (width >= 1180) {
        stacked =
          brandWidth +
            navWidth +
            actions.getBoundingClientRect().width +
            gap * 2 >
          available + 1;
      } else if (width < 640) {
        const controls = [
          theme,
          actions.querySelector<HTMLElement>(".site-header-cv"),
          actions.querySelector<HTMLElement>(".site-header-universe"),
        ].filter((item): item is HTMLElement => Boolean(item));
        const controlsWidth = controls.reduce(
          (sum, item) => sum + item.getBoundingClientRect().width,
          0,
        );
        // The brand cannot shrink below its unwrapped content.
        const text = brandElement.lastElementChild as HTMLElement | null;
        const icon = brandElement.firstElementChild as HTMLElement | null;
        let naturalBrand = brandWidth;
        if (text && icon) {
          const range = document.createRange();
          range.selectNodeContents(text);
          naturalBrand =
            icon.getBoundingClientRect().width +
            (parseFloat(getComputedStyle(brandElement).columnGap) || 0) +
            range.getBoundingClientRect().width;
        }
        stacked =
          naturalBrand + controlsWidth + gap * controls.length > available + 1;
      }

      if (stacked) header.dataset.stacked = "true";
      else delete header.dataset.stacked;

      html.style.removeProperty("--measured-header-height");
      const height = Math.ceil(header.getBoundingClientRect().height);
      html.style.setProperty("--measured-header-height", `${height + 8}px`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(inner);
    observer.observe(brandElement);
    observer.observe(list);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    document.fonts?.addEventListener("loadingdone", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      document.fonts?.removeEventListener("loadingdone", measure);
      html.style.removeProperty("--measured-header-height");
    };
  }, [pathname]);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        cancelClose();
        setOpen(false);
        const menu = document.getElementById(menuId);
        if (menu?.contains(document.activeElement)) {
          root.current
            ?.querySelector<HTMLButtonElement>(`[aria-controls="${menuId}"]`)
            ?.focus();
        }
      }
    };
    const onFocus = (event: FocusEvent) => {
      if (
        event.target instanceof Node &&
        !root.current?.contains(event.target)
      ) {
        cancelClose();
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open, menuId]);

  const headerClass = isHome
    ? [
        "theme-dark-island fixed inset-x-0 top-0 z-40 border-b text-header-text transition-all duration-200",
        scrolled || open
          ? "border-white/10 bg-header/88 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md"
          : "border-white/[0.08] bg-transparent shadow-[0_1px_24px_rgba(90,212,240,0.06)]",
      ].join(" ")
    : "sticky top-0 z-40 border-b border-line bg-header/95 text-header-text shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-md";

  return (
    <header
      ref={root}
      className={headerClass}
      data-scrolled={isHome && (scrolled || open) ? "true" : undefined}
    >
      <span className="reading-progress" aria-hidden="true" />
      <div className="site-header-inner mx-auto flex w-full max-w-[76rem] flex-col gap-1 px-4 py-2.5 sm:px-6 lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-4 lg:px-10 xl:gap-6">
        <div className="site-header-top flex items-center justify-between gap-3 lg:contents">
          <Link
            href="/"
            aria-current={navigationCurrent(pathname, "/")}
            className="site-brand inline-flex min-h-11 shrink-0 items-center gap-2 lg:order-1 lg:justify-self-start"
          >
            <span
              className="inline-flex size-7 items-center justify-center drop-shadow-[0_0_12px_rgba(90,212,240,0.7)] sm:size-8"
              aria-hidden="true"
            >
              <span className="brand-mark block size-6 bg-accent" />
            </span>
            <span
              className="font-display text-base font-semibold tracking-tight whitespace-nowrap text-header-text"
              title={brand}
            >
              {brand}
            </span>
          </Link>
          <div className="site-header-actions flex flex-wrap items-center justify-end gap-2 lg:order-3 lg:flex-nowrap lg:justify-self-end">
            <Link
              href="/search/"
              aria-label="Search"
              title="Search"
              aria-current={navigationCurrent(pathname, "/search")}
              className="site-header-search size-11 shrink-0 items-center justify-center rounded-full border border-line text-header-text transition-colors hover:border-accent hover:text-accent print:hidden"
              onClick={(event) => {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  event.button !== 0
                ) {
                  return;
                }
                const open = new Event(openSearchEvent, { cancelable: true });
                window.dispatchEvent(open);
                if (open.defaultPrevented) event.preventDefault();
              }}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </Link>
            <ThemeControl />
            <Link
              href="/cv/"
              aria-current={navigationCurrent(pathname, "/cv")}
              className="site-header-cv inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-paper px-4 text-sm font-medium text-ink"
            >
              CV
            </Link>
            <Link
              href="/universe/"
              title="Explore Universe"
              aria-current={navigationCurrent(pathname, "/universe")}
              className="site-header-universe inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-accent/45 bg-paper px-4 text-sm font-medium whitespace-nowrap text-ink shadow-[0_0_22px_rgba(90,212,240,0.24)] transition-all duration-200 hover:border-accent hover:brightness-110"
            >
              <span className="site-header-universe-label">
                Explore Universe
              </span>
              <RocketIcon />
            </Link>
          </div>
        </div>
        <nav
          aria-label="Primary"
          className="min-w-0 lg:order-2 lg:justify-self-center"
        >
          <ul className="site-header-nav flex flex-wrap items-center gap-x-5 gap-y-1 text-sm sm:gap-x-6 lg:justify-center lg:gap-x-4 xl:gap-x-6">
            {links.map((link) => {
              const current = navigationCurrent(pathname, link.href);
              if (link.label === "Universe") {
                return (
                  <li
                    key={link.href}
                    className="flex shrink-0 items-center gap-0.5"
                    onMouseEnter={openMenu}
                    onMouseLeave={scheduleClose}
                  >
                    <Link
                      href={link.href}
                      aria-current={current}
                      className={navClass(current)}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      className="inline-flex min-h-11 min-w-11 items-center justify-center text-header-text/80 transition-colors hover:text-header-text"
                      aria-expanded={open}
                      aria-controls={menuId}
                      aria-label="Universe sections"
                      onClick={() => {
                        cancelClose();
                        setOpen((value) => !value);
                      }}
                    >
                      <ChevronIcon open={open} />
                    </button>
                  </li>
                );
              }
              const className = navClass(current);
              return (
                <li key={link.href} className="shrink-0">
                  {link.href.includes("#") ? (
                    <a href={link.href} className={className}>
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      aria-current={current}
                      className={className}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              );
            })}
            <li className="shrink-0 sm:hidden">
              <Link
                href="/search/"
                aria-current={navigationCurrent(pathname, "/search")}
                className={navClass(navigationCurrent(pathname, "/search"))}
              >
                Search
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      {open ? (
        <div
          id={menuId}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          className="pointer-events-none absolute inset-x-0 top-full px-4 pt-2"
        >
          <ul className="pointer-events-auto mx-auto grid w-full max-w-xl gap-1 rounded-2xl border border-accent/25 bg-header/95 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:grid-cols-2">
            {universeLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  aria-current={navigationCurrent(pathname, link.href)}
                  className="flex min-h-11 items-center rounded-xl px-3.5 text-sm text-header-text transition-colors hover:bg-accent/12 hover:text-accent aria-[current]:bg-accent/12 aria-[current]:text-accent"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={[
        "size-3.5 transition-transform duration-200",
        open ? "rotate-180 text-accent" : "",
      ].join(" ")}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M3.5 6 8 10.5 12.5 6" />
    </svg>
  );
}

function RocketIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-4 rotate-45 text-accent drop-shadow-[0_0_6px_rgba(90,212,240,0.7)]"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M12 2.5c1.4 2.4 2.2 4.6 2.2 7L12 12.2 9.8 9.5C9.8 7.1 10.6 4.9 12 2.5z" />
      <path d="M9.8 8.6 7 8l.7 2.8" />
      <path d="M14.2 8.6 17 8l-.7 2.8" />
      <path d="M12 12.2 11.2 16" />
    </svg>
  );
}
