import Link from "next/link";
import { site } from "@/content/site";
import { catalogForStudies, studiesForDistrict } from "@/lib/content/publish";

function CatalogLinks({
  title,
  empty,
  items,
  headingLevel,
}: {
  title: string;
  empty: string;
  items: readonly { id: string; name: string }[];
  headingLevel: 2 | 3;
}) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <section className="mt-10">
      <Heading className="text-lg font-semibold tracking-tight">
        {title}
      </Heading>
      {items.length > 0 ? (
        <ul className="district-catalog-list mt-3 flex flex-wrap gap-2">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`/capabilities/#${item.id}`}
                className="inline-flex min-h-11 items-center rounded-lg border border-line/60 bg-paper px-3 py-2 text-sm underline underline-offset-4 hover:border-accent"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 max-w-2xl text-muted">{empty}</p>
      )}
    </section>
  );
}

export function DistrictCatalog({
  districtId,
  headingLevel = 2,
}: {
  districtId: string;
  headingLevel?: 2 | 3;
}) {
  const studies = studiesForDistrict(site.projects, districtId);
  const capabilities = catalogForStudies(
    studies,
    site.capabilities,
    "capabilityIds",
  );
  const technologies = catalogForStudies(
    studies,
    site.technologies,
    "technologyIds",
  );
  const principles =
    districtId === "core"
      ? site.principles
      : catalogForStudies(studies, site.principles, "principleIds");

  return (
    <>
      <CatalogLinks
        title="Related capabilities"
        empty="The published record does not contain a capability for this district."
        items={capabilities}
        headingLevel={headingLevel}
      />
      <CatalogLinks
        title="Named technologies"
        empty="The published record does not name a technology for this district."
        items={technologies}
        headingLevel={headingLevel}
      />
      <CatalogLinks
        title="Principles"
        empty="The published record does not assign a principle to this district."
        items={principles}
        headingLevel={headingLevel}
      />
    </>
  );
}
