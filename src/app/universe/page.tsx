import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { districtActions } from "@/content/districtActions";
import { site } from "@/content/site";
import { UniverseStage } from "@/features/universe/UniverseStage";

export const metadata: Metadata = {
  title: "Universe",
  description:
    "An optional spatial view of the six published districts. The list on the page is the record.",
};

export default function UniversePage() {
  const districts = site.districts.flatMap((district) => {
    const action = districtActions[district.id];
    if (!action) return [];
    return [
      {
        id: district.id,
        name: district.name,
        summary: district.summary,
        href: action.href,
        label: action.label,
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
      <UniverseStage districts={districts} />
    </Main>
  );
}
