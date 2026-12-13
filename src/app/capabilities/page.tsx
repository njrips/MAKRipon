import type { Metadata } from "next";
import Link from "next/link";
import { DistrictMap } from "@/components/content/DistrictMap";
import { DistrictSilhouette } from "@/components/content/DistrictSilhouette";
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
      />
      <div className="mx-auto w-full max-w-5xl px-6">
        <DistrictMap districts={site.districts} actions={districtActions} />
        <ol className="grid gap-px bg-line sm:grid-cols-2">
          {site.districts.map((district, index) => {
            const action = districtActions[district.id];
            return (
              <li id={district.id} key={district.id} className="bg-paper p-5">
                <div className="flex items-center justify-between gap-3">
                  <p
                    className="font-mono text-xs text-muted"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <DistrictSilhouette id={district.id} />
                </div>
                <h2 className="mt-3 text-lg font-medium">{district.name}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {district.summary}
                </p>
                {action ? (
                  <p className="mt-4">
                    <Link
                      href={action.href}
                      className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
                    >
                      {action.label}
                    </Link>
                  </p>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </Main>
  );
}
