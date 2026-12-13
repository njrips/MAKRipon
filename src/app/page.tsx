import Link from "next/link";
import { Main } from "@/components/layout/Main";
import { ContactAddress } from "@/components/content/ContactAddress";
import { DistrictMap } from "@/components/content/DistrictMap";
import { DistrictSilhouette } from "@/components/content/DistrictSilhouette";
import { ExperienceList } from "@/components/content/ExperienceList";
import { PageContents } from "@/components/content/PageContents";
import { ProjectList } from "@/components/content/ProjectList";
import { PersonJsonLd } from "@/components/seo/SiteJsonLd";
import { districtActions } from "@/content/districtActions";
import { approach, site } from "@/content/site";

export default function Home() {
  const { profile } = site;
  const promiseLabel =
    profile.promiseStatus === "working-copy" ? "Working copy" : "Positioning";

  return (
    <Main>
      <PersonJsonLd />
      <section className="site-hero relative">
        <div className="site-hero-corners" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-5xl gap-12 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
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
                className="inline-flex min-h-11 items-center justify-center bg-accent px-5 text-sm font-medium text-header-text"
              >
                View engineering work
              </Link>
              <Link
                href="/universe"
                className="inline-flex min-h-11 items-center justify-center border border-header-text/40 px-5 text-sm font-medium text-header-text"
              >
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
          <DistrictMap
            districts={site.districts}
            actions={districtActions}
            variant="stage"
          />
        </div>
      </section>
      <div className="mx-auto w-full max-w-5xl px-6">
        <PageContents />
      </div>

      <section
        id="evidence"
        aria-labelledby="evidence-heading"
        className="border-y border-line"
      >
        <div className="mx-auto w-full max-w-5xl px-6 py-10">
          <h2 id="evidence-heading" className="text-lg font-semibold">
            Verified proof
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            No measured outcomes are published yet. The career record lists the
            approved roles. Outcome counts stay off until they are checked.
          </p>
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="work-heading"
        className="mx-auto w-full max-w-5xl px-6 py-16"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="work-heading"
            className="text-2xl font-semibold tracking-tight"
          >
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
      </section>

      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="border-t border-line"
      >
        <div className="mx-auto w-full max-w-5xl px-6 py-16">
          <h2
            id="capabilities-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            Capability map
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            These are problem areas, not a list of languages claimed at equal
            depth. The same records are the optional universe.
          </p>
          <p className="mt-4">
            <Link
              href="/capabilities"
              className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
            >
              Open the capability index
            </Link>
          </p>
          <ol className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {site.districts.map((district, index) => (
              <li
                key={district.id}
                className="relative bg-paper p-5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
              >
                <div className="flex items-center justify-between gap-3">
                  <p
                    className="font-mono text-xs text-muted"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <DistrictSilhouette id={district.id} />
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
        className="border-t border-line"
      >
        <div className="mx-auto w-full max-w-5xl px-6 py-16">
          <h2
            id="approach-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            Engineering approach
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Choices that survive review are written down as decision records.
          </p>
          <p className="mt-4">
            <Link
              href="/decisions"
              className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
            >
              Open the decision archive
            </Link>
          </p>
          <ol className="mt-8 grid gap-6 lg:grid-cols-5">
            {approach.map((step, index) => (
              <li key={step.title} className="border-t-2 border-accent pt-4">
                <p
                  className="inline-flex size-11 items-center justify-center border border-accent font-mono text-xs text-accent"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {step.summary}
                </p>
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
        <div className="mx-auto w-full max-w-5xl px-6 py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="experience-heading"
              className="text-2xl font-semibold tracking-tight"
            >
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
            Roles appear after the organization, the dates, and the individual
            contribution are verified.
          </p>
          <div className="mt-8">
            <ExperienceList items={site.experience} heading="h3" />
          </div>
        </div>
      </section>

      <section
        id="universe"
        aria-labelledby="universe-heading"
        className="border-t border-line"
      >
        <div className="mx-auto w-full max-w-5xl px-6 py-16">
          <h2
            id="universe-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            The universe
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted">
            An optional spatial view of these same six districts sits on its own
            page. It is not required to read the work. Every page here works
            without WebGL.
          </p>
          <h3 className="mt-8 text-lg font-medium">Reading order</h3>
          <ol className="mt-3 max-w-2xl list-decimal space-y-2 pl-5 text-sm leading-6 text-muted">
            <li>
              <a
                href="#capabilities"
                className="text-ink underline underline-offset-4"
              >
                Overview
              </a>
              . The six districts on this page.
            </li>
            <li>
              <Link
                href="/capabilities"
                className="text-ink underline underline-offset-4"
              >
                One district
              </Link>
              . The same record, with a link to its lab, its work, or its
              decisions.
            </li>
            <li>
              The detail. A lab, a case study, or a decision record. Those pages
              stay available if the optional scene is never opened.
            </li>
          </ol>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link
                href="/labs/architecture"
                className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
              >
                Open the synthetic architecture lab
              </Link>
            </li>
            <li>
              <Link
                href="/labs/experimentation"
                className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
              >
                Open the synthetic experimentation lab
              </Link>
            </li>
            <li>
              <Link
                href="/labs/automation"
                className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
              >
                Open the synthetic automation lab
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-line"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="contact-heading"
              className="text-xl font-semibold tracking-tight"
            >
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
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center border border-line px-5 text-sm font-medium"
          >
            Contact page
          </Link>
        </div>
      </section>
    </Main>
  );
}
