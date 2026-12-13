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
import { districtActions } from "@/content/districtActions";
import { portraits } from "@/content/portraits";
import { approach, site } from "@/content/site";

export default function Home() {
  const { profile } = site;
  const promiseLabel =
    profile.promiseStatus === "working-copy" ? "Working copy" : "Positioning";

  return (
    <Main>
      <PersonJsonLd />
      <div className="home-frame mx-auto grid w-full max-w-[76rem] lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start">
        <section className="site-hero relative lg:col-start-2 lg:row-start-1">
          <div className="site-hero-corners z-10" aria-hidden="true" />
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(16rem,26rem)]">
            <div className="px-6 pt-16 pb-8 sm:pt-20 lg:px-10 lg:pt-16">
              <p className="font-mono text-xs tracking-widest text-header-text">
                Personal engineering portfolio
              </p>
              <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-header-text sm:text-7xl sm:leading-[0.92]">
                {profile.name ?? "Name pending verification"}
              </h1>
              <p className="mt-5 text-lg text-header-text">
                {profile.role ?? "Role pending verification"}
              </p>
              <figure className="mt-8 max-w-2xl border-l-2 border-accent pl-5">
                <blockquote className="text-xl leading-8 text-header-text">
                  {profile.promise}
                </blockquote>
                <figcaption className="site-hero-quiet mt-2 text-sm">
                  {promiseLabel}
                </figcaption>
              </figure>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/projects"
                  className="inline-flex min-h-11 items-center justify-center gap-2 bg-accent px-5 text-sm font-medium text-header-text"
                >
                  <SectionMark id="work" />
                  View engineering work
                </Link>
                <Link
                  href="/universe"
                  className="inline-flex min-h-11 items-center justify-center gap-2 border border-header-text/40 px-5 text-sm font-medium text-header-text"
                >
                  <SectionMark id="universe" />
                  Explore the universe
                </Link>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-px border border-header-text/20">
                <div className="p-3">
                  <dt className="site-hero-quiet text-xs">Case studies</dt>
                  <dd className="mt-1 font-mono text-lg text-header-text">
                    {site.projects.length}
                  </dd>
                </div>
                <div className="p-3">
                  <dt className="site-hero-quiet text-xs">Districts</dt>
                  <dd className="mt-1 font-mono text-lg text-header-text">
                    {site.districts.length}
                  </dd>
                </div>
              </dl>
            </div>
            <figure className="relative aspect-[3/4] overflow-hidden lg:col-start-2 lg:row-span-2 lg:aspect-auto lg:h-full lg:min-h-[36rem]">
              <Image
                src={portraits.hero.src}
                alt={portraits.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 34rem, 100vw"
                className="object-cover object-[center_18%]"
              />
            </figure>
            <div className="district-stage relative px-6 pb-16 lg:col-start-1 lg:px-10">
              <DistrictMap
                districts={site.districts}
                actions={districtActions}
                variant="stage"
              />
            </div>
          </div>
        </section>
        <div className="home-index bg-paper px-6 pt-8 lg:sticky lg:top-[5.5rem] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-start lg:px-6 lg:pt-16">
          <PageContents rail />
        </div>
        <div className="min-w-0 lg:col-start-2">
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
                Verified proof
              </h2>
              <p className="mt-2 max-w-2xl text-muted">
                No measured outcomes are published yet. The career record lists
                the approved roles. Outcome counts stay off until they are
                checked.
              </p>
            </div>
          </section>

          <section
            id="work"
            aria-labelledby="work-heading"
            className="relative overflow-hidden"
          >
            <Image
              src={portraits.desk.src}
              alt=""
              width={portraits.desk.width}
              height={portraits.desk.height}
              aria-hidden="true"
              className="portrait-wash pointer-events-none absolute inset-y-0 right-0 h-full w-[min(100%,28rem)] object-cover opacity-[0.16]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-paper from-45% via-paper/92 to-paper/55"
            />
            <div className="relative px-6 py-16 lg:px-10">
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
                Each case study needs a verified role, contribution, and outcome
                before it can appear.
              </p>
              <div className="mt-8">
                <ProjectList projects={site.projects} heading="h3" />
              </div>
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
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {district.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            id="approach"
            aria-labelledby="approach-heading"
            className="relative overflow-hidden border-t border-line"
          >
            <Image
              src={portraits.city.src}
              alt=""
              width={portraits.city.width}
              height={portraits.city.height}
              aria-hidden="true"
              className="portrait-wash pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.22]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-paper/86"
            />
            <div className="relative px-6 py-16 lg:px-10">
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
                <ul className="space-y-2 text-sm lg:pt-9">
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
