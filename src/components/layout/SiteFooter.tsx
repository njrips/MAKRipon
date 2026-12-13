"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationCurrent } from "@/lib/navigation/current";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/decisions", label: "Decisions" },
  { href: "/labs", label: "Labs" },
  { href: "/#approach", label: "Approach" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter({ brand }: { brand: string }) {
  const pathname = usePathname() || "/";

  return (
    <footer className="mt-auto border-t border-white/10 bg-header text-header-text">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-8 text-sm sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-medium">{brand}</p>
          <p className="site-hero-quiet mt-2 max-w-md">
            The engineering universe is optional. These pages are the record.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {links.map((link) => {
                const current = navigationCurrent(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current}
                      className={[
                        "inline-flex min-h-11 items-center text-header-text underline-offset-4 decoration-2",
                        current ? "underline" : "hover:underline",
                      ].join(" ")}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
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
