import Link from "next/link";
import { CatalogExplorer } from "@/components/content/CatalogExplorer";
import { buildCatalog } from "@/lib/content/catalog-index";
import { CapabilityRecord } from "@/components/content/CapabilityRecord";
import { DistrictMap } from "@/components/content/DistrictMap";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { districtActions } from "@/content/districtActions";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/capabilities",
  "Capabilities",
  "Problem areas for the engineering practice. Technology names are not treated as equal mastery.",
);

export default function CapabilitiesPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Map"
        title="Capabilities"
        lede="These areas describe kinds of problems. A technology mention inside one of them is not a claim of equal depth."
        mark="capabilities"
      />
      <nav
        aria-label="Capabilities sections"
        className="mx-auto w-full max-w-[76rem] px-6 pt-6"
      >
        <ul className="flex flex-wrap gap-2">
          <li>
            <a href="#catalog" className="portfolio-button">
              Search capabilities and technologies
            </a>
          </li>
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
        </ul>
      </nav>
      {site.districts.length === 0 ? (
        <p className="mx-auto mt-10 w-full max-w-[76rem] border border-dashed border-line px-5 py-8 text-sm text-muted">
          No districts are published yet.
        </p>
      ) : (
        <div className="field-grid mx-auto grid w-full max-w-[76rem] gap-10 px-6 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <DistrictMap
            districts={site.districts}
            actions={districtActions}
            linkMode="record"
          />
          <CapabilityRecord
            districts={site.districts}
            actions={districtActions}
          />
        </div>
      )}
      {site.capabilities.length === 0 &&
      site.technologies.length === 0 &&
      site.principles.length === 0 ? (
        <p className="mx-auto mb-10 w-full max-w-[76rem] border border-dashed border-line px-5 py-8 text-sm text-muted">
          No capabilities, technologies, or principles are published yet.
        </p>
      ) : site.capabilities.length > 0 ||
        site.technologies.length > 0 ||
        site.principles.length > 0 ? (
        <CatalogExplorer
          items={buildCatalog(site)}
          districts={site.districts.map(({ id, name }) => ({ id, name }))}
        />
      ) : null}
    </Main>
  );
}
