import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { ProfileJsonLd } from "@/components/seo/SiteJsonLd";
import { portraits } from "@/content/portraits";
import { approach, site } from "@/content/site";
import { buildPortfolioGraph } from "@/lib/content/portfolio-graph";
import { isEmptyList, publishedExperience } from "@/lib/content/publish";
import { pageMetadata } from "@/lib/seo/page-metadata";

const name = site.profile.name ?? "Profile";
const role = site.profile.role ?? "Software Engineer";

export const metadata = pageMetadata(
  "/about",
  "About",
  `${name}, ${role}. ${site.profile.promise}`,
);

export default function AboutPage() {
  const experience = publishedExperience(site.experience);
  const graph = buildPortfolioGraph(site);
  const featured = graph.featured.flatMap((slug) =>
    graph.studies.filter((study) => study.slug === slug),
  );

  return (
    <Main className="pb-16">
      <ProfileJsonLd />
      <PageIntro
        eyebrow="Identity"
        title={name}
        lede={site.profile.promise}
        portrait={portraits.hero}
        mark="experience"
      />
      <div className="profile-content mx-auto w-full max-w-[76rem] px-6 py-10">
        <div className="grid gap-8 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-12">
          <figure className="about-portrait max-w-xs self-start overflow-hidden rounded-2xl border border-line">
            <picture className="contents">
              <source
                type="image/webp"
                srcSet={portraits.desk.webpSrcSet}
                sizes="(min-width: 768px) 18rem, 20rem"
              />
              <Image
                src={portraits.desk.src}
                alt={portraits.desk.alt}
                width={portraits.desk.width}
                height={portraits.desk.height}
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </picture>
          </figure>
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              {role}
            </h2>
            {experience.length > 0 ? (
              <ol className="about-roles mt-5 divide-y divide-line border-y border-line">
                {experience.slice(0, 3).map((item) => (
                  <li key={item.id} className="py-4">
                    <p className="font-mono text-xs text-muted">
                      {item.start} — {item.end ?? "Open"}
                    </p>
                    <h3 className="mt-1 font-medium">
                      <Link
                        href={`/experience/#${item.id}`}
                        className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                      >
                        {item.title}, {item.organization}
                      </Link>
                    </h3>
                    <p className="text-sm leading-6 text-muted">
                      {item.summary}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-5 text-sm text-muted">No verified roles yet.</p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/experience/"
                className="portfolio-button portfolio-button-primary"
              >
                Open the career record
              </Link>
              <Link href="/cv/" className="portfolio-button">
                Open the CV
              </Link>
              <Link href="/contact/" className="portfolio-button">
                Contact
              </Link>
              <Link href="/guide/" className="portfolio-button">
                Guided tours
              </Link>
            </div>
            {site.profile.contact ? (
              <p className="mt-4">
                <a
                  href={`mailto:${site.profile.contact}`}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {site.profile.contact}
                </a>
              </p>
            ) : null}
          </div>
        </div>

        <section aria-labelledby="about-work" className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="about-work"
              className="font-display text-2xl font-semibold tracking-tight"
            >
              Featured work
            </h2>
            <Link
              href="/projects/"
              className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
            >
              View all projects
            </Link>
          </div>
          {featured.length > 0 ? (
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {featured.map((study) => (
                <li
                  key={study.id}
                  className="visual-card flex flex-col rounded-2xl border border-line/60 bg-paper p-5"
                >
                  {study.period ? (
                    <p className="font-mono text-xs text-muted">
                      {study.period}
                    </p>
                  ) : null}
                  <h3 className="mt-2 text-lg font-semibold">
                    <Link
                      href={study.href}
                      className="inline-flex min-h-11 items-center underline underline-offset-4"
                    >
                      {study.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {study.summary}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm text-muted">
              No approved case studies yet.
            </p>
          )}
        </section>

        <h2 className="mt-14 font-display text-2xl font-semibold tracking-tight">
          Engineering approach
        </h2>
        {isEmptyList(approach) ? (
          <p className="mt-6 border border-dashed border-line px-5 py-8 text-sm text-muted">
            No approach steps are published yet.
          </p>
        ) : (
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {approach.map((step, index) => (
              <li
                key={step.title}
                className="visual-card rounded-2xl border border-line/60 bg-paper p-5"
              >
                <p
                  className="inline-flex size-11 items-center justify-center rounded-xl border border-accent font-mono text-xs text-accent"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {step.summary}
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </Main>
  );
}
