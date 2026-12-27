"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationCurrent } from "@/lib/navigation/current";

const groups = [
  {
    id: "footer-record",
    label: "Record",
    links: [
      { href: "/about/", label: "About" },
      { href: "/experience/", label: "Experience" },
      { href: "/projects/", label: "Projects" },
      { href: "/collection/", label: "Reading list" },
      { href: "/capabilities/", label: "Capabilities" },
    ],
  },
  {
    id: "footer-explore",
    label: "Explore",
    links: [
      { href: "/labs/", label: "Labs" },
      { href: "/insights/", label: "Insights" },
      { href: "/universe/", label: "Universe" },
      { href: "/decisions/", label: "Decisions" },
      { href: "/guide/", label: "Guided tours" },
      { href: "/search/", label: "Search" },
    ],
  },
  {
    id: "footer-reach",
    label: "Reach",
    links: [
      { href: "/cv/", label: "CV" },
      { href: "/cv.pdf", label: "Download CV", file: true },
      { href: "/contact/", label: "Contact" },
    ],
  },
] as const;

function linkClass(current: "page" | "true" | undefined) {
  return [
    "inline-flex min-h-11 items-center underline-offset-4 decoration-2",
    current ? "text-accent underline" : "text-header-text hover:underline",
  ].join(" ");
}

export function FooterBrand({ brand }: { brand: string }) {
  const pathname = usePathname() || "/";
  const current = navigationCurrent(pathname, "/");

  return (
    <Link
      href="/"
      title={brand}
      aria-current={current}
      className="inline-flex min-h-11 items-center gap-2.5"
    >
      <span
        className="inline-flex size-8 items-center justify-center"
        aria-hidden="true"
      >
        <span className="brand-mark block size-6 bg-accent" />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-header-text">
        {brand}
      </span>
    </Link>
  );
}

export function FooterNav() {
  const pathname = usePathname() || "/";

  return (
    <nav aria-label="Footer">
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
        {groups.map((group) => (
          <div key={group.id}>
            <h2
              id={group.id}
              className="site-hero-quiet text-xs font-medium tracking-[0.16em] uppercase"
            >
              {group.label}
            </h2>
            <ul className="mt-2" aria-labelledby={group.id}>
              {group.links.map((link) => {
                const current =
                  "file" in link
                    ? undefined
                    : navigationCurrent(pathname, link.href);
                const className = linkClass(current);
                return (
                  <li key={link.href}>
                    {"file" in link ? (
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
          </div>
        ))}
      </div>
    </nav>
  );
}
