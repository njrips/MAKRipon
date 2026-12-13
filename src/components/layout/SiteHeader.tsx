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
    "inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 decoration-2",
    current ? "underline" : "",
  ].join(" ");
}

const links = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ brand }: { brand: string }) {
  const pathname = usePathname() || "/";

  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-header text-header-text">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3">
        <Link
          href="/"
          aria-current={navigationCurrent(pathname, "/")}
          className={markClass(navigationCurrent(pathname, "/"))}
        >
          <svg
            viewBox="0 0 32 32"
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              d="M16 4.5 26.5 10.5v11L16 27.5 5.5 21.5v-11Z"
            />
          </svg>
          {brand}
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
