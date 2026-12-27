import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Main } from "@/components/layout/Main";
import { ContactAddress } from "@/components/content/ContactAddress";
import { DistrictSilhouette } from "@/components/content/DistrictSilhouette";
import { HeroStage } from "@/components/content/HeroStage";
import { PageContents } from "@/components/content/PageContents";
import { LabIllustration } from "@/components/labs/LabIllustration";
import { SectionMark } from "@/components/content/SectionMark";
import {
  FeaturedCaseStudies,
  HomeUniverseExplorer,
  HomeUniverseLink,
  PortfolioProvider,
} from "@/components/content/PortfolioExplorer";
import { StatusChip } from "@/components/content/StatusChip";
import { districtNotes } from "@/content/districtNotes";
import { evidenceLedger } from "@/content/ledger";
import { portraits } from "@/content/portraits";
import { approach, site } from "@/content/site";
import { isEmptyList, publishedExperience } from "@/lib/content/publish";
import {
  capacityExamples,
  runCapacity,
} from "@/features/simulations/architecture/capacity";
import { buildPortfolioGraph } from "@/lib/content/portfolio-graph";
import { canonicalPath } from "@/lib/seo/canonical";

const brand = site.profile.name ?? "Profile";
const siteUrl = "https://makripon.com";

export const metadata: Metadata = {
  alternates: { canonical: canonicalPath("/") },
  openGraph: {
    title: brand,
    siteName: brand,
    description: site.profile.promise,
    type: "website",
    locale: "en",
    url: `${siteUrl}/`,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "M.A.K. Ripon, software engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: brand,
    description: site.profile.promise,
    images: [
      {
        url: "/og.png",
        alt: `${brand}, software engineer`,
      },
    ],
  },
};

const sample = capacityExamples[0];
const sampleResult = sample ? runCapacity(sample.input, 1) : null;

const portfolio = buildPortfolioGraph(site);

const earlierCareer = new Set([
  "intelligent-image-management",
  "egen-solutions",
]);

const journey = publishedExperience(site.experience).filter(
  (item) => !earlierCareer.has(item.id),
);

const labs = [
  {
    href: "/labs/architecture/",
    mark: "architecture",
    title: "Architecture",
    summary: "A constant-rate comparison of a queue and a synchronous service.",
  },
  {
    href: "/labs/experimentation/",
    mark: "experimentation",
    title: "Experimentation",
    summary:
      "A sample-size plan, a 95% interval, and a sample-ratio check on synthetic counts.",
  },
  {
    href: "/labs/automation/",
    mark: "automation",
    title: "Automation",
    summary:
      "A fixed trace with a condition, a bounded retry, an error handler, and a human approval.",
  },
] as const;

export default function Home() {
  const { profile } = site;

  return (
    <Main>
      <HeroStage
        name={profile.name ?? "Name pending verification"}
        promise={profile.promise}
      />
      <PortfolioProvider graph={portfolio}>
        <div className="home-frame mx-auto w-full max-w-[76rem]">
          <section id="work" aria-labelledby="work-heading">
            <div className="px-6 pt-12 pb-16 lg:px-10 lg:pt-16 lg:pb-20">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2
                    id="work-heading"
                    tabIndex={-1}
                    className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                  >
                    <SectionMark id="work" />
                    Featured Case Studies
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
                    Selected work in commerce, experimentation, and business
                    systems.
                  </p>
                </div>
                <Link
                  href="/projects/"
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-paper px-5 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:bg-accent/10"
                >
                  View All Projects
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="mt-8">
                <FeaturedCaseStudies />
              </div>
              <PageContents compact />
            </div>
          </section>

          <section
            id="universe-map"
            aria-labelledby="universe-map-heading"
            className="district-stage border-t border-line bg-header px-6 py-16 text-header-text lg:px-10"
          >
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="universe-map-heading"
                  className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight text-header-text sm:text-3xl"
                >
                  <SectionMark id="universe" />
                  Explore the Engineering Universe
                </h2>
                <p className="site-hero-quiet mt-2 max-w-xl text-sm sm:text-base">
                  Select a district to see its studies, capabilities, and labs.
                </p>
              </div>
              <HomeUniverseLink />
            </div>
            <HomeUniverseExplorer />
          </section>

          <section
            id="capabilities"
            aria-labelledby="capabilities-heading"
            className="field-grid border-t border-line"
          >
            <div className="px-6 py-16 lg:px-10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2
                    id="capabilities-heading"
                    className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                  >
                    <SectionMark id="capabilities" />
                    Technical Capabilities
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
                    These are problem areas, not a list of languages claimed at
                    equal depth.
                  </p>
                </div>
                <Link
                  href="/capabilities/"
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-paper px-5 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:bg-accent/10"
                >
                  View Skills
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
              {site.districts.length === 0 ? (
                <p className="mt-8 border border-dashed border-line px-5 py-8 text-sm text-muted">
                  No districts are published yet.
                </p>
              ) : (
                <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {site.districts.map((district, index) => (
                    <li
                      key={district.id}
                      className="visual-card home-capability-card relative flex flex-col items-center rounded-2xl border border-line bg-paper p-6 text-center transition-all hover:border-accent/55 hover:shadow-[0_0_28px_rgba(90,212,240,0.12)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
                    >
                      <span
                        className="font-mono text-[11px] tracking-widest text-accent/70"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="mt-2 flex size-14 items-center justify-center rounded-full border border-accent/35 bg-accent/10 shadow-[0_0_22px_rgba(90,212,240,0.2)]">
                        <DistrictSilhouette
                          id={district.id}
                          className="h-7 w-8 shrink-0"
                        />
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-ink">
                        <Link
                          href={`/capabilities/#${district.id}`}
                          className="underline underline-offset-4 after:absolute after:inset-0"
                        >
                          {district.name}
                        </Link>
                      </h3>
                      {districtNotes[district.id] ? (
                        <p className="relative z-10 mt-2">
                          <StatusChip>Lab only</StatusChip>
                        </p>
                      ) : null}
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {district.summary}
                      </p>
                      {districtNotes[district.id] ? (
                        <p className="relative z-10 mt-2 text-xs leading-5 text-muted">
                          {districtNotes[district.id]}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>

          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="border-t border-line"
          >
            <div className="px-6 py-16 lg:px-10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="experience-heading"
                  className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  <SectionMark id="experience" />
                  My Career Journey
                </h2>
                <Link
                  href="/experience/"
                  className="inline-flex min-h-11 items-center rounded-full border border-accent/40 px-5 text-sm text-ink transition-colors hover:border-accent hover:bg-accent/10"
                >
                  View Full Timeline
                </Link>
              </div>
              <p className="mt-3 max-w-2xl text-muted">
                Published roles, with the organization and the dates from the
                record.
              </p>
              {journey.length === 0 ? (
                <p className="mt-8 border border-dashed border-line px-5 py-8 text-sm text-muted">
                  No verified roles yet.
                </p>
              ) : (
                <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {journey.map((item, index) => (
                    <li
                      key={item.id}
                      className={`home-career-card relative rounded-2xl border border-accent/25 bg-paper p-5 transition-colors hover:border-accent/60 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${
                        index === 0 ? "home-career-latest sm:col-span-2" : ""
                      }`}
                    >
                      <p className="font-mono text-xs text-accent">
                        {item.start} — {item.end ?? "Open"}
                      </p>
                      <h3 className="mt-3 text-lg font-semibold tracking-tight">
                        <Link
                          href={`/experience/#${item.id}`}
                          className="underline underline-offset-4 after:absolute after:inset-0"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm font-medium text-ink">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-muted">
                        {item.summary}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>

          <section
            id="labs"
            aria-labelledby="labs-heading"
            className="border-t border-line"
          >
            <div className="px-6 py-16 lg:px-10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="labs-heading"
                  className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  <SectionMark id="labs" />
                  Engineering Labs
                </h2>
                <Link
                  href="/labs/"
                  className="inline-flex min-h-11 items-center rounded-full border border-accent/40 px-5 text-sm text-ink transition-colors hover:border-accent hover:bg-accent/10"
                >
                  View All Labs
                </Link>
              </div>
              <p className="mt-3 max-w-2xl text-muted">
                Explore. Experiment. Learn. The inputs are made up, and the labs
                do not describe a client system.
              </p>
              <ul className="mt-8 grid gap-4 lg:grid-cols-3">
                {labs.map((lab) => (
                  <li
                    key={lab.href}
                    className="visual-card relative overflow-hidden rounded-2xl border border-accent/25 bg-paper p-5 transition-colors hover:border-accent/60 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
                  >
                    <LabIllustration kind={lab.mark} />
                    <SectionMark id={lab.mark} className="size-5 text-accent" />
                    <h3 className="mt-4 text-lg font-semibold">
                      <Link
                        href={lab.href}
                        className="underline underline-offset-4 after:absolute after:inset-0"
                      >
                        {lab.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {lab.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            id="universe"
            aria-labelledby="universe-heading"
            className="relative isolate overflow-hidden border-t border-line bg-header text-header-text"
          >
            <picture className="contents">
              <source
                type="image/webp"
                srcSet={portraits.city.webpSrcSet}
                sizes="100vw"
              />
              <Image
                src={portraits.city.src}
                alt=""
                width={portraits.city.width}
                height={portraits.city.height}
                aria-hidden="true"
                className="portrait-band pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-[center_28%]"
              />
            </picture>
            <div
              aria-hidden="true"
              className="home-universe-scrim pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-header/95 via-header/82 to-header/55"
            />
            <div className="relative px-6 py-16 lg:px-10">
              <h2
                id="universe-heading"
                className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                <SectionMark id="universe" />
                Step into the Engineering Universe
              </h2>
              <p className="site-hero-quiet mt-3 max-w-2xl leading-7">
                An optional spatial view of these same six districts. Every page
                here works without WebGL.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/universe/"
                  className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-button-ink"
                >
                  Explore the Universe
                </Link>
                <Link
                  href="/universe/?view=2d"
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-header px-5 text-sm font-medium text-header-text hover:border-accent"
                >
                  Explore the 2D map
                </Link>
              </div>
              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                <div className="home-universe-panel">
                  <h3 className="text-lg font-medium">Reading order</h3>
                  <ol className="site-hero-quiet mt-3 list-decimal space-y-2 pl-5 text-sm leading-6">
                    <li>
                      <a
                        href="#capabilities"
                        className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
                      >
                        Overview
                      </a>
                      . The six districts on this page.
                    </li>
                    <li>
                      <Link
                        href="/capabilities/"
                        className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
                      >
                        One district
                      </Link>
                      . The same record, with a link to its lab, its work, or
                      its decisions.
                    </li>
                    <li>
                      The detail. A lab, a case study, or a decision record.
                      Those pages stay available if the optional scene is never
                      opened.
                    </li>
                  </ol>
                </div>
                <div className="home-universe-panel text-sm">
                  <h3 className="mb-3 text-lg font-medium">Synthetic labs</h3>
                  {sample && sampleResult?.ok ? (
                    <p className="site-hero-quiet mb-4 max-w-md leading-6">
                      {sample.title}. Synthetic. Throughput{" "}
                      {sampleResult.throughputPerSecond} /s.{" "}
                      {sampleResult.stable ? "Stable." : "Not stable."}
                    </p>
                  ) : null}
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/labs/architecture/"
                        className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
                      >
                        Open the synthetic architecture lab
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/labs/experimentation/"
                        className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
                      >
                        Open the synthetic experimentation lab
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/labs/automation/"
                        className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
                      >
                        Open the synthetic automation lab
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section
            id="evidence"
            aria-labelledby="evidence-heading"
            className="field-ledger border-y border-line"
          >
            <div className="px-6 py-16 lg:px-10">
              <h2
                id="evidence-heading"
                className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                <SectionMark id="evidence" />
                Evidence ledger
              </h2>
              <p className="mt-3 max-w-2xl text-muted">
                No measured outcomes are published. Each line names its source.
                Outcome counts stay off until they are checked.
              </p>
              {isEmptyList(evidenceLedger) ? (
                <p className="mt-8 border border-dashed border-line px-5 py-8 text-sm text-muted">
                  No evidence lines are published yet.
                </p>
              ) : (
                <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {evidenceLedger.map((item) => (
                    <li
                      key={item.claim}
                      className="visual-card flex flex-col justify-between rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-accent/45"
                    >
                      <div>
                        <StatusChip>{item.status}</StatusChip>
                        <p className="mt-3 text-sm leading-6">{item.claim}</p>
                      </div>
                      <a
                        href={item.href}
                        className="mt-3 inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                      >
                        {item.link}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section
            id="approach"
            aria-labelledby="approach-heading"
            className="border-t border-line"
          >
            <div className="px-6 py-16 lg:px-10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2
                    id="approach-heading"
                    className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                  >
                    <SectionMark id="approach" />
                    Engineering approach
                  </h2>
                  <p className="mt-3 max-w-2xl text-muted">
                    Choices that survive review are written down as decision
                    records.
                  </p>
                </div>
                <Link
                  href="/decisions/"
                  className="inline-flex min-h-11 items-center rounded-full border border-accent/40 px-5 text-sm text-ink transition-colors hover:border-accent hover:bg-accent/10"
                >
                  Open the decision archive
                </Link>
              </div>
              {isEmptyList(approach) ? (
                <p className="mt-8 border border-dashed border-line px-5 py-8 text-sm text-muted">
                  No approach steps are published yet.
                </p>
              ) : (
                <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {approach.map((step, index) => (
                    <li
                      key={step.title}
                      className="approach-step home-approach-step grid content-start gap-4 rounded-2xl border border-line bg-paper p-5"
                    >
                      <p
                        className="inline-flex size-11 items-center justify-center rounded-xl border border-accent font-mono text-xs text-accent"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <div>
                        <h3 className="font-medium">{step.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted">
                          {step.summary}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>

          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="border-t border-line"
          >
            <div className="home-contact m-6 flex flex-col gap-4 rounded-3xl border border-accent/30 bg-paper px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:mx-10">
              <div>
                <h2
                  id="contact-heading"
                  className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight"
                >
                  <SectionMark id="contact" />
                  Let&apos;s Connect
                </h2>
                <p className="mt-2 max-w-xl text-sm text-muted">
                  The published address is the way to write. This site does not
                  collect messages.
                </p>
                {profile.contact ? (
                  <p className="mt-2">
                    <ContactAddress contact={profile.contact} />
                  </p>
                ) : (
                  <p className="mt-2 max-w-xl text-muted">
                    A public contact path will be added after it is approved.
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/cv.pdf"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-button-ink"
                >
                  Download CV
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-accent/40 px-5 text-sm font-medium transition-colors hover:border-accent hover:bg-accent/10"
                >
                  Contact page
                </Link>
                <Link
                  href="/guide/"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-accent/40 px-5 text-sm font-medium transition-colors hover:border-accent hover:bg-accent/10"
                >
                  Guided tours
                </Link>
              </div>
            </div>
          </section>
        </div>
      </PortfolioProvider>
    </Main>
  );
}
