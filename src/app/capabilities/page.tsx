import type { Metadata } from "next";
import Link from "next/link";
import { DistrictMap } from "@/components/content/DistrictMap";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";

const districtActions: Record<string, { href: string; label: string }> = {
  core: { href: "/experience", label: "Open the career record" },
  systems: { href: "/labs/architecture", label: "Open the architecture lab" },
  product: { href: "/projects", label: "Open the project index" },
  commerce: {
    href: "/labs/experimentation",
    label: "Open the experimentation lab",
  },
  automation: { href: "/labs/automation", label: "Open the automation lab" },
  leadership: { href: "/decisions", label: "Open the decision archive" },
};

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
                <p className="font-mono text-xs text-muted" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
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
