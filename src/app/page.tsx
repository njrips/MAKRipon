import Image from "next/image";
import Link from "next/link";
import { Main } from "@/components/layout/Main";
import { ContactAddress } from "@/components/content/ContactAddress";
import { DistrictMap } from "@/components/content/DistrictMap";
import { DistrictSilhouette } from "@/components/content/DistrictSilhouette";
import { HeroStage } from "@/components/content/HeroStage";
import { PageContents } from "@/components/content/PageContents";
import { SectionMark } from "@/components/content/SectionMark";
import { ProjectList } from "@/components/content/ProjectList";
import { PersonJsonLd } from "@/components/seo/SiteJsonLd";
import { StatusChip } from "@/components/content/StatusChip";
import { districtActions } from "@/content/districtActions";
import { districtNotes } from "@/content/districtNotes";
import { evidenceLedger } from "@/content/ledger";
import { portraits } from "@/content/portraits";
import { approach, site } from "@/content/site";
import { publishedExperience } from "@/lib/content/publish";
import {
  capacityExamples,
  runCapacity,
} from "@/features/simulations/architecture/capacity";

const sample = capacityExamples[0];
const sampleResult = sample ? runCapacity(sample.input, 1) : null;

const featuredSlugs = [
  "splitbase-client-experiments",
  "wubbleyou-experiments",
  "apparel-erp",
] as const;

const featuredProjects = featuredSlugs.flatMap((slug) => {
  const project = site.projects.find((item) => item.slug === slug);
  return project ? [project] : [];
});

const earlierCareer = new Set([
  "intelligent-image-management",
  "egen-solutions",
]);

const journey = publishedExperience(site.experience).filter(
  (item) => !earlierCareer.has(item.id),
);

const labs = [
  {
    href: "/labs/architecture",
    mark: "architecture",
    title: "Architecture",
    summary: "A constant-rate comparison of a queue and a synchronous service.",
  },
  {
    href: "/labs/experimentation",
    mark: "experimentation",
    title: "Experimentation",
    summary:
      "A sample-size plan, a 95% interval, and a sample-ratio check on synthetic counts.",
  },
  {
    href: "/labs/automation",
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
      <PersonJsonLd />
      <HeroStage
        name={profile.name ?? "Name pending verification"}
        promise={profile.promise}
      />
      <div className="home-frame mx-auto w-full max-w-[76rem]">
        <section id="work" aria-labelledby="work-heading">
          <div className="px-6 pt-10 pb-16 lg:px-10 lg:pt-14 lg:pb-24">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="work-heading"
                className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                <SectionMark id="work" />
                Featured Case Studies
              </h2>
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/40 px-5 text-sm text-ink transition-colors hover:border-accent hover:bg-accent/10"
              >
                View All Projects
                <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="mt-3 max-w-2xl text-muted">
              The two EchoLogyx studies, then the apparel ERP. These studies
              repeat the career record. They do not add outcomes.
            </p>
            <div className="mt-8">
              <ProjectList
                projects={featuredProjects}
                heading="h3"
                layout="cards"
              />
            </div>
            <PageContents />
          </div>
        </section>

        <section className="district-stage site-hero mx-6 mt-2 mb-12 rounded-3xl border border-accent/25 px-6 py-12 lg:mx-10 lg:px-10">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                <SectionMark id="universe" />
                Explore the NEXUS Universe
              </h2>
              <p className="site-hero-quiet mt-2 max-w-xl text-sm">
                A connected world of the same six districts. It is optional, and
                these pages work without WebGL.
              </p>
            </div>
            <Link
              href="/universe"
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-[#041018] transition-opacity hover:opacity-90"
            >
              Enter the Universe
            </Link>
          </div>
          <DistrictMap
            districts={site.districts}
            actions={districtActions}
            variant="stage"
            note="Shape, label, and position identify a district. Color alone does not."
          />
        </section>

        <section
          id="capabilities"
          aria-labelledby="capabilities-heading"
          className="field-grid border-t border-line"
        >
          <div className="px-6 py-16 lg:px-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="capabilities-heading"
                className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                <SectionMark id="capabilities" />
                Technical Capabilities
              </h2>
              <Link
                href="/capabilities"
                className="inline-flex min-h-11 items-center rounded-full border border-accent/40 px-5 text-sm text-ink transition-colors hover:border-accent hover:bg-accent/10"
              >
                View Skills
              </Link>
            </div>
            <p className="mt-3 max-w-2xl text-muted">
              These are problem areas, not a list of languages claimed at equal
              depth.
            </p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {site.districts.map((district, index) => (
                <li
                  key={district.id}
                  className={[
                    "relative rounded-2xl border border-accent/25 bg-paper p-5 transition-colors hover:border-accent/60 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent",
                  ].join(" ")}
                >
                  <div className="flex h-12 items-center justify-between gap-3">
                    <p
                      className="font-mono text-xs text-muted"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <DistrictSilhouette
                      id={district.id}
                      className={
                        index === 0
                          ? "h-12 w-14 shrink-0"
                          : "h-10 w-12 shrink-0"
                      }
                    />
                  </div>
                  <h3 className="mt-3 font-medium">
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
                    <p className="relative z-10 mt-2 text-sm leading-6 text-muted">
                      {districtNotes[district.id]}
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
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
                href="/experience"
                className="inline-flex min-h-11 items-center rounded-full border border-accent/40 px-5 text-sm text-ink transition-colors hover:border-accent hover:bg-accent/10"
              >
                View Full Timeline
              </Link>
            </div>
            <p className="mt-3 max-w-2xl text-muted">
              Published roles, with the organization and the dates from the
              record.
            </p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {journey.map((item) => (
                <li
                  key={item.id}
                  className="relative rounded-2xl border border-accent/25 bg-paper p-5 transition-colors hover:border-accent/60 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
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
                  <p className="mt-2 text-sm text-muted">{item.organization}</p>
                </li>
              ))}
            </ol>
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
                href="/labs"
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
                  className="relative overflow-hidden rounded-2xl border border-accent/25 bg-paper p-5 transition-colors hover:border-accent/60 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
                >
                  <div
                    aria-hidden="true"
                    className="mb-4 h-24 rounded-xl border border-accent/20 bg-[radial-gradient(circle_at_30%_20%,rgba(90,212,240,0.35),transparent_55%),linear-gradient(160deg,#12304a,#07111f)]"
                  />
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
          className="relative isolate overflow-hidden border-t border-white/10 bg-header text-header-text"
        >
          <Image
            src={portraits.city.src}
            alt=""
            width={portraits.city.width}
            height={portraits.city.height}
            aria-hidden="true"
            className="portrait-band pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-[center_28%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-header/95 via-header/82 to-header/55"
          />
          <div className="relative px-6 py-16 lg:px-10">
            <h2
              id="universe-heading"
              className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              <SectionMark id="universe" />
              Step into the NEXUS Universe
            </h2>
            <p className="site-hero-quiet mt-3 max-w-2xl leading-7">
              An optional spatial view of these same six districts. Every page
              here works without WebGL.
            </p>
            <p className="mt-6">
              <Link
                href="/universe"
                className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-[#041018]"
              >
                Explore the Universe
              </Link>
            </p>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="text-lg font-medium">Reading order</h3>
                <ol className="site-hero-quiet mt-3 list-decimal space-y-2 pl-5 text-sm leading-6">
                  <li>
                    <a
                      href="#capabilities"
                      className="text-header-text underline underline-offset-4"
                    >
                      Overview
                    </a>
                    . The six districts on this page.
                  </li>
                  <li>
                    <Link
                      href="/capabilities"
                      className="text-header-text underline underline-offset-4"
                    >
                      One district
                    </Link>
                    . The same record, with a link to its lab, its work, or its
                    decisions.
                  </li>
                  <li>
                    The detail. A lab, a case study, or a decision record. Those
                    pages stay available if the optional scene is never opened.
                  </li>
                </ol>
              </div>
              <div className="text-sm lg:pt-9">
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
                      href="/labs/architecture"
                      className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
                    >
                      Open the synthetic architecture lab
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/labs/experimentation"
                      className="inline-flex min-h-11 items-center text-header-text underline underline-offset-4"
                    >
                      Open the synthetic experimentation lab
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/labs/automation"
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
            <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {evidenceLedger.map((item) => (
                <li
                  key={item.claim}
                  className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-accent/45"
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
                href="/decisions"
                className="inline-flex min-h-11 items-center rounded-full border border-accent/40 px-5 text-sm text-ink transition-colors hover:border-accent hover:bg-accent/10"
              >
                Open the decision archive
              </Link>
            </div>
            <ol className="mt-8 divide-y divide-line border-y border-line">
              {approach.map((step, index) => (
                <li
                  key={step.title}
                  className="approach-step grid gap-3 py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:items-start"
                >
                  <p
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-accent font-mono text-xs text-accent"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className="font-medium sm:pt-2">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {step.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border-t border-line"
        >
          <div className="m-6 flex flex-col gap-4 rounded-3xl border border-accent/30 bg-paper px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:mx-10">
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
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-[#041018]"
              >
                Download CV
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-accent/40 px-5 text-sm font-medium transition-colors hover:border-accent hover:bg-accent/10"
              >
                Contact page
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Main>
  );
}
