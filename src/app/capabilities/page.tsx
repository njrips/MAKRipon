import type { Metadata } from "next";
import { CapabilityRecord } from "@/components/content/CapabilityRecord";
import { DistrictMap } from "@/components/content/DistrictMap";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { districtActions } from "@/content/districtActions";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Problem areas for the engineering practice. Technology names are not treated as equal mastery.",
};

export default function CapabilitiesPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Map"
        title="Capabilities"
        lede="These areas describe kinds of problems. A technology mention inside one of them is not a claim of equal depth."
        mark="capabilities"
      />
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
    </Main>
  );
}
