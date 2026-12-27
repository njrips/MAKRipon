import Image from "next/image";
import Link from "next/link";
import { SectionMark } from "@/components/content/SectionMark";
import { jsonLdScript } from "@/components/seo/SiteJsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumb";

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
  portrait?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    webpSrcSet?: string;
  };
  mark?: string;
}) {
  return (
    <header
      className="page-mast border-b border-line bg-header text-header-text"
      data-portrait={portrait ? "true" : undefined}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(breadcrumbJsonLd(title, crumbs)),
        }}
      />
      <div
        className={
          portrait
            ? "page-mast-inner page-mast-profile mx-auto grid w-full max-w-[76rem] items-center gap-6 px-6 pt-6 pb-8 lg:grid-cols-[minmax(0,1fr)_13rem]"
            : "page-mast-inner mx-auto w-full max-w-[76rem] px-6 pt-6 pb-8"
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
          <p className="page-mast-eyebrow site-hero-quiet mt-4 flex items-center gap-2 font-mono text-xs tracking-widest">
            {mark ? (
              <SectionMark id={mark} className="size-5 shrink-0" />
            ) : null}
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-6xl sm:leading-none">
            {title}
          </h1>
          <p className="site-hero-quiet mt-4 max-w-2xl text-lg leading-8">
            {lede}
          </p>
        </div>
        {portrait ? (
          <picture className="page-mast-portrait">
            {portrait.webpSrcSet ? (
              <source
                type="image/webp"
                srcSet={portrait.webpSrcSet}
                sizes="13rem"
              />
            ) : null}
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </picture>
        ) : (
          <div className="page-mast-art" aria-hidden="true">
            <svg viewBox="0 0 320 240" fill="none">
              <g className="page-mast-orbits" stroke="currentColor">
                <circle cx="160" cy="120" r="108" strokeDasharray="3 7" />
                <circle cx="160" cy="120" r="82" />
                <ellipse
                  cx="160"
                  cy="120"
                  rx="148"
                  ry="48"
                  transform="rotate(-24 160 120)"
                />
                <path d="M160 12v28M160 200v28M52 120h28M240 120h28" />
              </g>
              <path
                d="M160 66l47 27v54l-47 27-47-27V93z"
                className="page-mast-core"
                stroke="currentColor"
              />
              <path
                d="M160 84l31 18v36l-31 18-31-18v-36z"
                stroke="currentColor"
                opacity=".45"
              />
              <g fill="currentColor">
                <circle cx="160" cy="12" r="4" />
                <circle cx="242" cy="120" r="4" />
                <circle cx="89" cy="162" r="3" />
                <circle cx="294" cy="62" r="4" />
                <circle cx="26" cy="178" r="3" />
              </g>
            </svg>
            <span className="page-mast-symbol">
              <SectionMark id={mark ?? "work"} className="size-10" />
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
