import Link from "next/link";
import { Main } from "@/components/layout/Main";
import { ProjectList } from "@/components/content/ProjectList";
import { approach, site } from "@/content/site";

export default function Home() {
  const { profile } = site;
  const promiseLabel =
    profile.promiseStatus === "working-copy" ? "Working copy" : "Positioning";

  return (
    <Main>
      <section className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
        <p className="text-sm font-medium tracking-wide text-accent">
          Personal engineering portfolio
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-none">
          {profile.name ?? "Name pending verification"}
        </h1>
        <p className="mt-4 text-lg text-muted">
          {profile.role ?? "Role pending verification"}
        </p>
        <figure className="mt-8 max-w-2xl border-l-2 border-accent pl-5">
          <blockquote className="text-xl leading-8">
            {profile.promise}
          </blockquote>
          <figcaption className="mt-2 text-sm text-muted">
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
          <a
            href="#universe"
            className="inline-flex min-h-11 items-center justify-center border border-line px-5 text-sm font-medium"
          >
            Explore the universe
          </a>
        </div>
        <dl className="mt-12 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-muted">Identity</dt>
            <dd className="mt-1 font-medium">Pending verification</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Approved case studies</dt>
            <dd className="mt-1 font-medium">{site.projects.length}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Capability areas</dt>
            <dd className="mt-1 font-medium">
              {site.districts.length} defined
            </dd>
          </div>
        </dl>
      </section>

      <section
        aria-labelledby="evidence-heading"
        className="border-y border-line"
      >
        <div className="mx-auto w-full max-w-5xl px-6 py-10">
          <h2 id="evidence-heading" className="text-lg font-semibold">
            Verified proof
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            No proof points are published yet. Dates, employers, and outcomes
            stay off this site until they are checked and approved.
          </p>
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="work-heading"
        className="mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-16"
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
            className="text-sm text-ink underline-offset-4 hover:underline"
          >
            Open the project index
          </Link>
        </div>
        <p className="mt-3 max-w-2xl text-muted">
          Each case study needs a verified role, contribution, and outcome
          before it can appear.
        </p>
        <div className="mt-8">
          <ProjectList projects={site.projects} />
        </div>
      </section>

      <section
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
            depth. The same records will feed the optional universe later.
          </p>
          <p className="mt-4">
            <Link
              href="/capabilities"
              className="text-sm text-ink underline-offset-4 hover:underline"
            >
              Open the capability index
            </Link>
          </p>
          <ol className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {site.districts.map((district, index) => (
              <li key={district.id} className="bg-paper p-5">
                <p className="font-mono text-xs text-muted" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-medium">
                  <Link
                    href={`/capabilities/#${district.id}`}
                    className="underline-offset-4 hover:underline"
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
        className="scroll-mt-24 border-t border-line"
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
              className="text-sm text-ink underline-offset-4 hover:underline"
            >
              Open the decision archive
            </Link>
          </p>
          <ol className="mt-8 grid gap-6 lg:grid-cols-5">
            {approach.map((step, index) => (
              <li key={step.title} className="border-t border-line pt-4">
                <p className="font-mono text-xs text-muted" aria-hidden="true">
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
        id="universe"
        aria-labelledby="universe-heading"
        className="scroll-mt-24 border-t border-line"
      >
        <div className="mx-auto w-full max-w-5xl px-6 py-16">
          <h2
            id="universe-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            The universe
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted">
            An optional explorable layer will sit on top of these same records.
            It is not required to read the work, and it is not built yet. Every
            page here works without WebGL.
          </p>
          <p className="mt-4">
            <Link
              href="/labs/architecture"
              className="text-sm text-ink underline-offset-4 hover:underline"
            >
              Open the synthetic architecture lab
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Contact</h2>
            <p className="mt-2 max-w-xl text-muted">
              {profile.contact ??
                "A public contact path will be added after it is approved."}
            </p>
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
