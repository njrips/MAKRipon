import Link from "next/link";

export function LabNavigation() {
  return (
    <nav
      aria-label="Engineering labs"
      className="visual-panel mt-12 rounded-2xl border border-line bg-paper p-5 sm:p-6"
    >
      <h2 className="text-lg font-semibold tracking-tight">
        Continue exploring the labs
      </h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {[
          ["/labs/architecture/", "Architecture lab"],
          ["/labs/experimentation/", "Experimentation lab"],
          ["/labs/automation/", "Automation lab"],
          ["/labs/", "All labs"],
        ].map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="portfolio-button">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
