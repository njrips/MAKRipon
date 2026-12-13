import Image from "next/image";
import Link from "next/link";
import { SectionMark } from "@/components/content/SectionMark";

export function PageIntro({
  eyebrow,
  title,
  lede,
  crumbs = [],
  portrait,
  mark,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  crumbs?: { href: string; label: string }[];
  portrait?: { src: string; width: number; height: number; alt: string };
  mark?: string;
}) {
  return (
    <header className="page-mast border-b border-white/10 bg-header text-header-text">
      <div
        className={
          portrait
            ? "mx-auto grid w-full max-w-[76rem] items-end gap-8 px-6 pt-10 pb-8 lg:grid-cols-[minmax(0,1fr)_13rem]"
            : "mx-auto w-full max-w-[76rem] px-6 pt-10 pb-8"
        }
      >
        <div>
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
          <p className="site-hero-quiet mt-6 flex items-center gap-2 font-mono text-xs tracking-widest">
            {mark ? (
              <SectionMark id={mark} className="size-5 shrink-0" />
            ) : null}
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-none">
            {title}
          </h1>
          <p className="site-hero-quiet mt-4 max-w-2xl text-lg leading-8">
            {lede}
          </p>
        </div>
        {portrait ? (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            className="aspect-[3/4] w-full max-w-52 object-cover object-top lg:max-w-none"
          />
        ) : null}
      </div>
    </header>
  );
}
