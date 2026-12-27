import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DistrictCatalog } from "@/components/content/DistrictCatalog";
import { DistrictSilhouette } from "@/components/content/DistrictSilhouette";
import { ProjectPreview } from "@/components/content/ProjectPreview";
import { PageIntro } from "@/components/content/PageIntro";
import { StatusChip } from "@/components/content/StatusChip";
import { Main } from "@/components/layout/Main";
import { districtActions } from "@/content/districtActions";
import { districtNotes } from "@/content/districtNotes";
import { site } from "@/content/site";
import {
  buildPortfolioGraph,
  homeMapHref,
} from "@/lib/content/portfolio-graph";
import {
  publishedExperience,
  studiesForDistrict,
  studiesForOrganization,
} from "@/lib/content/publish";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return site.districts.map((district) => ({ district: district.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ district: string }>;
}): Promise<Metadata> {
  const { district: id } = await params;
  const district = site.districts.find((item) => item.id === id);
  if (!district) return { title: "Capabilities" };
  return pageMetadata(
    `/capabilities/${district.id}`,
    district.name,
    district.summary,
  );
}

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ district: string }>;
}) {
  const { district: id } = await params;
  const district = site.districts.find((item) => item.id === id);
  if (!district) notFound();

  const action = districtActions[district.id];
  const studies = studiesForDistrict(site.projects, district.id);
  const graph = buildPortfolioGraph(site);
  const relatedRoles = publishedExperience(site.experience).filter(
    (role) =>
      district.id === "core" ||
      studiesForOrganization(studies, role.organization).length > 0,
  );
  const index = site.districts.findIndex((item) => item.id === district.id);
  const previous =
    site.districts[(index - 1 + site.districts.length) % site.districts.length];
  const next = site.districts[(index + 1) % site.districts.length];

  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="District"
        title={district.name}
        lede={district.summary}
        crumbs={[{ href: "/capabilities/", label: "Capabilities" }]}
        mark="capabilities"
      />
      <div className="mx-auto w-full max-w-[76rem] px-6 py-10">
        <nav aria-label="All districts" className="mb-8 print:hidden">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {site.districts.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/capabilities/${item.id}/`}
                  aria-current={item.id === district.id ? "page" : undefined}
                  className="district-switch flex h-full min-h-11 items-center justify-center rounded-xl border border-line/60 bg-paper px-3 py-2 text-center text-sm hover:border-accent"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="district-overview">
          <div className="district-emblem">
            <DistrictSilhouette id={district.id} className="h-16 w-20" />
          </div>
          <div className="min-w-0">
            {districtNotes[district.id] ? (
              <p className="mt-6">
                <StatusChip>Lab only</StatusChip>
              </p>
            ) : null}
            {districtNotes[district.id] ? (
              <p className="mt-3 max-w-2xl text-muted">
                {districtNotes[district.id]}
              </p>
            ) : null}
            {action ? (
              <p className="mt-6">
                <Link
                  href={action.href}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {action.label}
                </Link>
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={homeMapHref(district.id)}
                className="portfolio-button"
              >
                Return to the homepage map
              </Link>
              <Link
                href={`/universe/#${district.id}`}
                className="portfolio-button portfolio-button-primary"
              >
                Enter the Universe here
              </Link>
              <Link
                href={`/universe/?view=2d#${district.id}`}
                className="portfolio-button"
              >
                Open the 2D map here
              </Link>
              {studies.length > 0 ? (
                <>
                  <Link
                    href={`/projects/?filter=${district.id}`}
                    className="portfolio-button"
                  >
                    Filter the project index
                  </Link>
                  <Link
                    href={`/projects/?filter=${district.id}&layout=timeline`}
                    className="portfolio-button"
                  >
                    View district timeline
                  </Link>
                  <Link
                    href={`/cv/?version=${district.id}`}
                    className="portfolio-button"
                  >
                    Open the focused CV
                  </Link>
                </>
              ) : null}
            </div>
          </div>
        </div>
        <h2 className="mt-10 text-lg font-semibold tracking-tight">
          Related studies
        </h2>
        {studies.length > 0 ? (
          <ul className="mt-3 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {studies.map((study) => {
              const view = graph.studies.find(
                (item) => item.slug === study.slug,
              );
              return (
                <li
                  key={study.id}
                  className="visual-card flex flex-col overflow-hidden rounded-2xl border border-line bg-paper"
                >
                  <ProjectPreview slug={study.slug} transition />
                  <div className="flex flex-1 flex-col p-5">
                    {view?.period ? (
                      <p className="font-mono text-xs text-muted">
                        {view.period}
                      </p>
                    ) : null}
                    <h3 className="mt-1 text-lg font-semibold tracking-tight">
                      <Link
                        href={`/projects/${study.slug}/`}
                        className="inline-flex min-h-11 items-center underline underline-offset-4"
                      >
                        {study.title}
                      </Link>
                    </h3>
                    <p className="text-sm font-medium">{study.role}</p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {study.summary}
                    </p>
                    {view && view.tools.length > 0 ? (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {view.tools.map((tool) => (
                          <li key={tool} className="portfolio-chip">
                            {tool}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 max-w-2xl text-muted">
            The published record does not contain a study for this district.
          </p>
        )}
        {relatedRoles.length > 0 ? (
          <section aria-labelledby="district-career" className="mt-10">
            <h2
              id="district-career"
              className="text-lg font-semibold tracking-tight"
            >
              Related career roles
            </h2>
            <ul className="mt-3 grid gap-3 md:grid-cols-2">
              {relatedRoles.map((role) => (
                <li key={role.id}>
                  <Link
                    href={`/experience/#${role.id}`}
                    className="flex h-full min-h-11 flex-col justify-center rounded-xl border border-line/60 bg-paper px-4 py-3 hover:border-accent"
                  >
                    <span className="font-medium underline underline-offset-4">
                      {role.title}, {role.organization}
                    </span>
                    <span className="mt-1 font-mono text-xs text-muted">
                      {role.start} — {role.end ?? "Open"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <DistrictCatalog districtId={district.id} />
        {district.id === "leadership" ? (
          <p className="mt-10 max-w-2xl text-muted">
            The published record does not contain a decision for this district.
          </p>
        ) : null}
        <nav
          aria-label="Other districts"
          className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
        >
          {previous && previous.id !== district.id ? (
            <Link
              href={`/capabilities/${previous.id}/`}
              className="flex min-h-11 flex-col justify-center rounded-xl border border-line p-4"
            >
              <span className="text-xs text-muted">Previous district</span>
              <span className="underline underline-offset-4">
                {previous.name}
              </span>
            </Link>
          ) : null}
          {next && next.id !== district.id && next.id !== previous?.id ? (
            <Link
              href={`/capabilities/${next.id}/`}
              className="flex min-h-11 flex-col justify-center rounded-xl border border-line p-4 sm:items-end sm:text-right"
            >
              <span className="text-xs text-muted">Next district</span>
              <span className="underline underline-offset-4">{next.name}</span>
            </Link>
          ) : null}
        </nav>
      </div>
    </Main>
  );
}
