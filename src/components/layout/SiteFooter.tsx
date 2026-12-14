"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { MotionToggle } from "@/components/layout/MotionToggle";
import { SectionMark } from "@/components/content/SectionMark";
import { navigationCurrent } from "@/lib/navigation/current";

const links = [
  { href: "/experience", label: "About", mark: "experience" },
  { href: "/projects", label: "Projects", mark: "work" },
  { href: "/labs", label: "Labs", mark: "labs" },
  { href: "/#evidence", label: "Insights", mark: "evidence" },
  { href: "/contact", label: "Contact", mark: "contact" },
  { href: "/capabilities", label: "Capabilities", mark: "capabilities" },
  { href: "/cv", label: "CV", mark: "cv" },
];

export function SiteFooter({ brand }: { brand: string }) {
  const pathname = usePathname() || "/";

  return (
    <footer className="mt-auto border-t border-white/10 bg-header text-header-text">
      <div className="mx-auto flex w-full max-w-[76rem] flex-col gap-6 px-6 py-8 text-sm sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 font-medium">
            <span
              className="brand-mark inline-block h-8 w-8 shrink-0"
              aria-hidden="true"
            />
            NEXUS
          </p>
          <p className="site-hero-quiet mt-2 max-w-md">
            Engineering Beyond Code
          </p>
          <p className="site-hero-quiet mt-2 text-xs">
            © {new Date().getFullYear()} {brand}. All rights reserved.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {links.map((link) => {
                const current = navigationCurrent(pathname, link.href);
                const className = [
                  "inline-flex min-h-11 items-center gap-2 text-header-text underline-offset-4 decoration-2",
                  current ? "underline" : "hover:underline",
                ].join(" ");
                const content = (
                  <>
                    <SectionMark id={link.mark} />
                    {link.label}
                  </>
                );
                return (
                  <li key={link.href}>
                    {link.href.includes("#") ? (
                      <a href={link.href} className={className}>
                        {content}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        aria-current={current}
                        className={className}
                      >
                        {content}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <CommandPalette />
          <MotionToggle />
          <a
            href="#top"
            className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4 print:hidden"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
