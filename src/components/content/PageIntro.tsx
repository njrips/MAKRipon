import Link from "next/link";

export function PageIntro({
  eyebrow,
  title,
  lede,
  crumbs = [],
}: {
  eyebrow: string;
  title: string;
  lede: string;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <header className="page-mast border-b border-white/10 bg-header text-header-text">
      <div className="mx-auto w-full max-w-5xl px-6 pt-10 pb-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
              >
                Home
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-x-2">
                <span aria-hidden="true" className="site-hero-quiet">
                  /
                </span>
                <Link
                  href={crumb.href}
                  className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
                >
                  {crumb.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-x-2" aria-current="page">
              <span aria-hidden="true" className="site-hero-quiet">
                /
              </span>
              <span>{title}</span>
            </li>
          </ol>
        </nav>
        <p className="site-hero-quiet mt-6 font-mono text-xs tracking-widest">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-none">
          {title}
        </h1>
        <p className="site-hero-quiet mt-4 max-w-2xl text-lg leading-8">
          {lede}
        </p>
      </div>
    </header>
  );
}
