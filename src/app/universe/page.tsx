import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { districtActions } from "@/content/districtActions";
import { site } from "@/content/site";
import { UniverseStage } from "@/features/universe/UniverseStage";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { buildPortfolioGraph } from "@/lib/content/portfolio-graph";

export const metadata = pageMetadata(
  "/universe",
  "Universe",
  "An optional spatial view of the six published districts. The list on the page is the record.",
);

export default function UniversePage() {
  const graph = buildPortfolioGraph(site);
  const districts = site.districts.flatMap((district) => {
    const action = districtActions[district.id];
    if (!action) return [];
    const view = graph.districts.find((item) => item.id === district.id);
    return [
      {
        id: district.id,
        name: district.name,
        summary: district.summary,
        href: action.href,
        label: action.label,
        note: view?.note ?? null,
        studies: (view?.studies ?? []).flatMap((slug) => {
          const study = graph.studies.find((item) => item.slug === slug);
          return study
            ? [
                {
                  slug: study.slug,
                  title: study.title,
                  href: study.href,
                  summary: study.summary,
                },
              ]
            : [];
        }),
        capabilities:
          district.id === "core"
            ? (view?.principles ?? [])
            : (view?.capabilities ?? []),
      },
    ];
  });

  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Optional"
        title="Universe"
        lede="A spatial view of the same six districts. The list is the record, and it stays available when the scene cannot load."
        mark="universe"
      />
      {districts.length === 0 ? (
        <p className="mx-auto mt-10 w-full max-w-[76rem] border border-dashed border-line px-5 py-8 text-sm text-muted">
          No districts are published yet.
        </p>
      ) : (
        <UniverseStage districts={districts} />
      )}
      <nav
        aria-label="District pages"
        className="mx-auto mt-10 w-full max-w-[76rem] px-6"
      >
        <h2 className="text-lg font-semibold tracking-tight">
          Read about each district
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {site.districts.map((district) => (
            <li key={district.id}>
              <Link
                href={`/capabilities/${district.id}/`}
                className="portfolio-button"
              >
                {district.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/guide/#explorer" className="portfolio-button">
              Explorer tour
            </Link>
          </li>
        </ul>
      </nav>
    </Main>
  );
}
