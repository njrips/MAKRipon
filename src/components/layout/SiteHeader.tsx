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
  { href: "/labs", label: "Labs" },
  { href: "/decisions", label: "Decisions" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
  { href: "/universe", label: "Explore in 3D" },
];

export function SiteHeader({ brand }: { brand: string }) {
  const pathname = usePathname() || "/";

  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-header text-header-text">
      <div className="mx-auto flex w-full max-w-[76rem] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-3">
        <Link
          href="/"
          aria-current={navigationCurrent(pathname, "/")}
          className={markClass(navigationCurrent(pathname, "/"))}
        >
          <span
            className="brand-mark site-mark inline-block h-8 w-8 shrink-0"
            aria-hidden="true"
          />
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
