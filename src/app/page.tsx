import Image from "next/image";
import Link from "next/link";
import { Main } from "@/components/layout/Main";
import { ContactAddress } from "@/components/content/ContactAddress";
import { DistrictMap } from "@/components/content/DistrictMap";
import { DistrictSilhouette } from "@/components/content/DistrictSilhouette";
import { ExperienceList } from "@/components/content/ExperienceList";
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

const counts = [
  site.projects.length > 0
    ? { label: "Case studies", value: site.projects.length }
    : null,
  site.experience.length > 0
    ? { label: "Roles", value: site.experience.length }
    : null,
  site.districts.length > 0
    ? { label: "Districts", value: site.districts.length }
    : null,
].filter((item): item is { label: string; value: number } => item !== null);

export default function Home() {
  const { profile } = site;

  return (
    <Main>
      <PersonJsonLd />
      <div className="home-frame mx-auto grid w-full max-w-[76rem] lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start">
        <section className="site-hero relative lg:col-start-2 lg:row-start-1">
          <div className="site-hero-corners z-10" aria-hidden="true" />
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(16rem,24rem)] lg:items-start">
            <div className="px-6 pt-10 pb-8 sm:pt-14 lg:px-10 lg:pt-14">
              <p className="font-mono text-xs tracking-widest text-header-text">
                Personal engineering portfolio
              </p>
              <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-header-text sm:text-7xl sm:leading-[0.92]">
                {profile.name ?? "Name pending verification"}
              </h1>
              <p className="mt-5 text-lg text-header-text">
                {profile.role ?? "Role pending verification"}
              </p>
              <p className="mt-3 max-w-xl text-header-text">
                The published record covers apparel systems, healthcare
                administration, retail software, Shopify, and A/B tests.
              </p>
              <figure className="mt-8 max-w-2xl border-l-2 border-accent pl-5">
                <blockquote className="text-xl leading-8 text-header-text">
                  {profile.promise}
                </blockquote>
              </figure>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:flex-wrap">
                <Link
                  href="/projects"
                  className="inline-flex min-h-11 items-center justify-center gap-2 bg-accent px-3 text-center text-sm font-medium text-header-text sm:px-5"
                >
                  <SectionMark id="work" />
                  View engineering work
                </Link>
                <Link
                  href="/universe"
                  className="inline-flex min-h-11 items-center justify-center gap-2 border border-header-text/40 px-3 text-center text-sm font-medium text-header-text sm:px-5"
                >
                  <SectionMark id="universe" />
                  Explore in 3D
                </Link>
                {profile.contact ? (
                  <a
                    href={`mailto:${profile.contact}`}
                    className="col-span-2 inline-flex min-h-11 items-center justify-center px-3 text-sm font-medium text-header-text underline underline-offset-4 sm:col-span-1 sm:px-5"
                  >
                    {profile.contact}
                  </a>
                ) : null}
                <a
                  href="/cv.pdf"
                  className="col-span-2 inline-flex min-h-11 items-center justify-center px-3 text-sm font-medium text-header-text underline underline-offset-4 sm:col-span-1 sm:px-5"
                >
                  Download CV
                </a>
              </div>
              {counts.length > 0 ? (
                <dl
                  className={[
                    "mt-8 grid gap-px border border-header-text/20",
                    counts.length === 3
                      ? "grid-cols-3"
                      : counts.length === 2
                        ? "grid-cols-2"
                        : "grid-cols-1",
                  ].join(" ")}
                >
                  {counts.map((item) => (
                    <div key={item.label} className="p-3">
                      <dt className="site-hero-quiet text-xs">{item.label}</dt>
                      <dd className="mt-1 font-mono text-lg text-header-text">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
            <figure className="relative aspect-video max-h-56 overflow-hidden lg:col-start-2 lg:row-start-1 lg:aspect-[3/4] lg:max-h-[32rem]">
              <Image
                src={portraits.hero.src}
                alt={portraits.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 100vw"
                className="object-cover object-[center_18%]"
              />
            </figure>
          </div>
        </section>
        <div className="home-index bg-paper px-6 pt-8 lg:sticky lg:top-[5.5rem] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start lg:px-6 lg:pt-16">
          <PageContents rail />
        </div>
        <div className="min-w-0 lg:col-start-2">
          <section
            id="work"
            aria-labelledby="work-heading"
            className="border-t border-line"
          >
            <div className="px-6 py-16 lg:px-10 lg:py-24">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="work-heading"
                  className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight"
                >
                  <SectionMark id="work" />
                  Engineering work
                </h2>
                <Link
                  href="/projects"
                  className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                >
                  Open the project index
                </Link>
              </div>
              <p className="mt-3 max-w-2xl text-muted">
                The two EchoLogyx studies, then the apparel ERP. These studies
                repeat the career record. They do not add outcomes. The index
                lists every study.
              </p>
              <div className="mt-8">
                <ProjectList
                  projects={featuredProjects}
                  heading="h3"
                  layout="cards"
                />
              </div>
            </div>
          </section>

          <section className="district-stage site-hero px-6 py-10 lg:px-10">
            <DistrictMap
              districts={site.districts}
              actions={districtActions}
              variant="stage"
            />
          </section>

          <section
            id="evidence"
            aria-labelledby="evidence-heading"
            className="field-ledger border-y border-line"
          >
            <div className="px-6 py-10 lg:px-10">
              <h2
                id="evidence-heading"
                className="section-rise flex items-center gap-3 text-lg font-semibold"
              >
                <SectionMark id="evidence" />
                Evidence ledger
              </h2>
              <p className="mt-2 max-w-2xl text-muted">
                No measured outcomes are published. Each line names its source.
                Outcome counts stay off until they are checked.
              </p>
              <ul className="mt-6 max-w-2xl divide-y divide-line border-y border-line">
                {evidenceLedger.map((item) => (
                  <li key={item.claim} className="py-4">
                    <StatusChip>{item.status}</StatusChip>
                    <p className="mt-2 text-sm leading-6">{item.claim}</p>
                    <a
                      href={item.href}
                      className="mt-1 inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                    >
                      {item.link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            id="capabilities"
            aria-labelledby="capabilities-heading"
            className="field-grid border-t border-line"
          >
            <div className="px-6 py-16 lg:px-10">
              <h2
                id="capabilities-heading"
                className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight"
              >
                <SectionMark id="capabilities" />
                Capability map
              </h2>
              <p className="mt-3 max-w-2xl text-muted">
                These are problem areas, not a list of languages claimed at
                equal depth. The same records are the optional universe.
              </p>
              <p className="mt-4">
                <Link
                  href="/capabilities"
                  className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                >
                  Open the capability index
                </Link>
              </p>
              <ol className="mt-8 grid gap-px bg-line sm:grid-cols-2">
                {site.districts.map((district, index) => (
                  <li
                    key={district.id}
                    className={[
                      "relative bg-paper p-5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent",
                      index === 0 ? "sm:col-span-2" : "",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-3">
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
                            ? "h-16 w-20 shrink-0"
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
            id="approach"
            aria-labelledby="approach-heading"
            className="border-t border-line"
          >
            <div className="px-6 py-16 lg:px-10">
              <h2
                id="approach-heading"
                className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight"
              >
                <SectionMark id="approach" />
                Engineering approach
              </h2>
              <p className="mt-3 max-w-2xl text-muted">
                Choices that survive review are written down as decision
                records.
              </p>
              <p className="mt-4">
                <Link
                  href="/decisions"
                  className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                >
                  Open the decision archive
                </Link>
              </p>
              <ol className="mt-8 divide-y divide-line border-y border-line">
                {approach.map((step, index) => (
                  <li
                    key={step.title}
                    className="approach-step grid gap-3 py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:items-start"
                  >
                    <p
                      className="inline-flex size-11 items-center justify-center border border-accent font-mono text-xs text-accent"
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
            id="experience"
            aria-labelledby="experience-heading"
            className="border-t border-line"
          >
            <div className="px-6 py-16 lg:px-10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="experience-heading"
                  className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight"
                >
                  <SectionMark id="experience" />
                  Experience
                </h2>
                <Link
                  href="/experience"
                  className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                >
                  Open the career record
                </Link>
              </div>
              <p className="mt-3 max-w-2xl text-muted">
                Roles appear after the organization, the dates, and the
                individual contribution are verified.
              </p>
              <div className="mt-8 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start lg:gap-10">
                <figure className="mb-8 lg:mb-0">
                  <Image
                    src={portraits.desk.src}
                    alt={portraits.desk.alt}
                    width={portraits.desk.width}
                    height={portraits.desk.height}
                    className="aspect-[3/4] w-full max-w-52 object-cover object-top lg:max-w-none"
                  />
                </figure>
                <ExperienceList items={site.experience} heading="h3" />
              </div>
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
              className="portrait-band pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-[center_40%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-header/82"
            />
            <div className="relative px-6 py-16 lg:px-10">
              <h2
                id="universe-heading"
                className="section-rise flex items-center gap-3 text-2xl font-semibold tracking-tight"
              >
                <SectionMark id="universe" />
                The universe
              </h2>
              <p className="site-hero-quiet mt-3 max-w-2xl leading-7">
                An optional spatial view of these same six districts sits on its
                own page. It is not required to read the work. Every page here
                works without WebGL.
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
            id="contact"
            aria-labelledby="contact-heading"
            className="field-close border-t border-line"
          >
            <div className="flex flex-col gap-4 px-6 py-12 sm:flex-row sm:items-center sm:justify-between lg:px-10">
              <div>
                <h2
                  id="contact-heading"
                  className="section-rise flex items-center gap-3 text-xl font-semibold tracking-tight"
                >
                  <SectionMark id="contact" />
                  Contact
                </h2>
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
                <Link
                  href="/cv"
                  className="inline-flex min-h-11 items-center justify-center border border-line px-5 text-sm font-medium"
                >
                  CV
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center border border-line px-5 text-sm font-medium"
                >
                  Contact page
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Main>
  );
}
