import Link from "next/link";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/decisions", label: "Decisions" },
  { href: "/labs", label: "Labs" },
  { href: "/#approach", label: "Approach" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-8 text-sm sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-medium text-ink">NEXUS</p>
          <p className="mt-2 max-w-md text-muted">
            The engineering universe is optional. These pages are the record.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
