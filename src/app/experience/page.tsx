import Image from "next/image";
import Link from "next/link";
import { ExperienceList } from "@/components/content/ExperienceList";
import { RoleAnchorScroll } from "@/components/content/RoleAnchorScroll";
import { PageIntro } from "@/components/content/PageIntro";
import { RecordOutline } from "@/components/content/RecordOutline";
import { Main } from "@/components/layout/Main";
import { portraits } from "@/content/portraits";
import { site } from "@/content/site";
import {
  publishedExperience,
  studiesForOrganization,
} from "@/lib/content/publish";
import { careerTechnologies } from "@/lib/content/record-filter";
import { RecordFilter } from "@/components/content/RecordFilter";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/experience",
  "Experience",
  "Verified roles and contributions. The CV is generated from these records.",
);

export default function ExperiencePage() {
  const roles = publishedExperience(site.experience);
  const timeline = careerTechnologies(site);
  const records = roles.map((role) => ({
    id: role.id,
    text: [
      role.title,
      role.organization,
      role.start,
      role.end ?? "Open",
      role.summary,
      ...role.contribution,
      ...studiesForOrganization(site.projects, role.organization).map(
        (study) => study.title,
      ),
    ].join("\n"),
  }));
  const technologies = [
    ...new Set(
      timeline.flatMap((entry) =>
        entry.technologies.map((technology) => technology.name),
      ),
    ),
  ].sort((a, b) => a.localeCompare(b, "en"));
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Career record"
        title="Experience"
        lede="Career history and individual contributions, listed from the most recent role, with links to related published case studies."
        portrait={portraits.hero}
        mark="experience"
      />
      <RoleAnchorScroll />
      <div className="field-ledger mx-auto w-full max-w-[76rem] px-6 py-8">
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_12rem]">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-3">
              <Link
                href="/cv/"
                className="portfolio-button portfolio-button-primary"
              >
                Open the CV
              </Link>
              <a href="#technology-exposure" className="portfolio-button">
                Technology exposure
              </a>
              <Link
                href="/projects/?layout=timeline"
                className="portfolio-button"
              >
                Project timeline
              </Link>
            </div>
            {roles.length > 0 ? (
              <nav aria-label="Career timeline" className="mt-6">
                <h2 className="text-lg font-semibold tracking-tight">
                  Career timeline
                </h2>
                <ol className="mt-3 grid grid-cols-2 gap-2">
                  {roles.map((role) => (
                    <li key={role.id}>
                      <a
                        href={`#${role.id}`}
                        className="flex min-h-11 h-full flex-col justify-center rounded-xl border border-line/60 bg-paper/80 px-4 py-3 hover:border-accent"
                      >
                        <span className="text-sm font-medium">
                          {role.organization}
                        </span>
                        <span className="mt-1 font-mono text-xs text-muted">
                          {role.start} — {role.end ?? "Open"}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
          </div>
          <figure className="hidden overflow-hidden rounded-2xl border border-accent/25 md:block">
            <picture className="contents">
              <source
                type="image/webp"
                srcSet={portraits.desk.webpSrcSet}
                sizes="12rem"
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
        </div>
        <div className="mt-8">
          {roles.length > 0 ? (
            <RecordFilter
              name="career"
              label="Search career history"
              noun={{ one: "role", many: "roles" }}
              records={records}
              suggestions={technologies}
            >
              <ExperienceList items={site.experience} />
            </RecordFilter>
          ) : (
            <ExperienceList items={site.experience} />
          )}
        </div>
        <div id="technology-exposure" className="mt-12">
          <h2 className="text-lg font-semibold tracking-tight">
            Technology exposure
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Named in the published roles. This is exposure, not a mastery claim.
          </p>
          {timeline.length > 0 ? (
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {timeline.map((entry) => (
                <li
                  key={entry.id}
                  className="grid gap-3 py-4 lg:grid-cols-[12rem_minmax(0,1fr)] lg:items-start"
                >
                  <div>
                    <a
                      href={`#${entry.id}`}
                      className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4"
                    >
                      {entry.organization}
                    </a>
                    <p className="font-mono text-xs text-muted">
                      {entry.period}
                    </p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {entry.technologies.map((technology) => (
                      <li key={technology.id}>
                        <Link
                          href={`/capabilities/#${technology.id}`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line px-2 font-mono text-xs text-muted underline-offset-4 hover:underline"
                        >
                          {technology.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-4 text-sm text-muted">
              No technologies are named in the published roles yet.
            </p>
          )}
        </div>
        {site.experience.length === 0 ? (
          <RecordOutline
            title="What a published role contains"
            items={[
              "The role title.",
              "The organization.",
              "The start, and the end or that the end is open.",
              "A summary of the work.",
              "The individual contribution, kept separate from the team's outcome.",
            ]}
          />
        ) : null}
      </div>
    </Main>
  );
}
