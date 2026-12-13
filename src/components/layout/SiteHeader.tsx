"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationCurrent } from "@/lib/navigation/current";

function navClass(current: "page" | "true" | undefined) {
  return [
    "inline-flex min-h-11 items-center underline-offset-4 decoration-2",
    current ? "underline" : "hover:underline",
  ].join(" ");
}

function markClass(current: "page" | "true" | undefined) {
  return [
    "inline-flex min-h-11 items-center text-sm font-semibold tracking-[0.18em] underline-offset-4 decoration-2",
    current ? "underline" : "",
  ].join(" ");
}

const links = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";

  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-header text-header-text">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3">
        <Link
          href="/"
          aria-current={navigationCurrent(pathname, "/")}
          className={markClass(navigationCurrent(pathname, "/"))}
        >
          NEXUS
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center gap-x-5 text-sm">
            {links.map((link) => {
              const current = navigationCurrent(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current}
                    className={navClass(current)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
