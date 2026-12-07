import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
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
        <ol className="grid gap-px bg-line sm:grid-cols-2">
          {site.districts.map((district, index) => (
            <li
              id={district.id}
              key={district.id}
              className="scroll-mt-24 bg-paper p-5"
            >
              <p className="font-mono text-xs text-muted" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 text-lg font-medium">{district.name}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {district.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Main>
  );
}
