"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { districtActions } from "@/content/districtActions";
import { site } from "@/content/site";
import { navigationCurrent } from "@/lib/navigation/current";

function navClass(current: "page" | "true" | undefined) {
  return [
    "inline-flex min-h-11 items-center text-sm font-medium text-[#d5e6f5] decoration-accent decoration-2 underline-offset-[0.7rem]",
    current ? "text-white underline" : "hover:text-white",
  ].join(" ");
}

const links = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "About" },
  { href: "/universe", label: "Universe" },
  { href: "/projects", label: "Projects" },
  { href: "/labs", label: "Labs" },
  { href: "/#evidence", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

const universeLinks = [
  { href: "/universe", label: "Enter the Universe" },
  ...site.districts.map((district) => ({
    href: districtActions[district.id]?.href ?? "/universe",
    label: district.name,
  })),
];

export function SiteHeader({ brand }: { brand: string }) {
  const pathname = usePathname() || "/";
  const menuId = useId();
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState(pathname);

  if (path !== pathname) {
    setPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      ref={root}
      className="sticky top-0 z-40 border-b border-white/10 bg-[#07111f]/95 text-header-text backdrop-blur"
    >
      <div className="mx-auto flex w-full max-w-[76rem] flex-col gap-1 px-6 py-2 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex items-center justify-between gap-3 lg:contents">
          <Link
            href="/"
            aria-current={navigationCurrent(pathname, "/")}
            className="inline-flex min-h-11 items-center gap-2.5 lg:order-1"
          >
            <span
              className="inline-flex size-9 items-center justify-center rounded-lg bg-[#061018] text-accent shadow-[0_0_18px_rgba(90,212,240,0.45)] ring-1 ring-accent/50"
              aria-hidden="true"
            >
              <span className="brand-mark block size-5" />
            </span>
            <span
              className="text-[15px] font-semibold tracking-[0.22em]"
              title={brand}
            >
              NEXUS
            </span>
          </Link>
          <Link
            href="/universe"
            aria-current={navigationCurrent(pathname, "/universe")}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/70 bg-[#07111f] px-4 text-sm font-medium text-header-text lg:order-3"
          >
            Explore Universe
            <RocketIcon />
          </Link>
        </div>
        <nav aria-label="Primary" className="min-w-0 lg:order-2 lg:flex-1">
          <ul className="flex flex-nowrap items-center gap-x-5 overflow-x-auto text-sm lg:justify-center lg:overflow-visible">
            {links.map((link) => {
              const current = navigationCurrent(pathname, link.href);
              if (link.label === "Universe") {
                return (
                  <li key={link.href} className="flex shrink-0 items-center">
                    <Link
                      href={link.href}
                      aria-current={current}
                      className={navClass(current)}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      className="inline-flex size-11 items-center justify-center text-[#d5e6f5]"
                      aria-expanded={open}
                      aria-controls={menuId}
                      aria-label="Universe sections"
                      onClick={() => setOpen((value) => !value)}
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
          </ul>
        </nav>
      </div>
      {open ? (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full border-b border-white/10 bg-[#07111f] shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
        >
          <ul className="mx-auto grid w-full max-w-[76rem] gap-1 px-6 py-3 sm:grid-cols-2 lg:grid-cols-3">
            {universeLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm text-[#d5e6f5] hover:text-white"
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
      className={["size-3.5", open ? "rotate-180" : ""].join(" ")}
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
      className="size-4 text-accent"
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
