import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { ArchitectureExamples } from "@/components/labs/ArchitectureExamples";
import { Main } from "@/components/layout/Main";

export const metadata: Metadata = {
  title: "Architecture lab",
  description:
    "Synthetic comparison of queued and synchronous service under a constant arrival rate.",
};

export default function ArchitectureLabPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        crumbs={[{ href: "/labs", label: "Labs" }]}
        eyebrow="Synthetic model"
        title="Architecture lab"
        lede="Demand either waits in a queue or is rejected when workers cannot keep up. The figures below are calculated from fixed examples."
        mark="architecture"
      />
      <ArchitectureExamples />
    </Main>
  );
}
