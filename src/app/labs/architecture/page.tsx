import { PageIntro } from "@/components/content/PageIntro";
import { ArchitectureExamples } from "@/components/labs/ArchitectureExamples";
import { Main } from "@/components/layout/Main";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/labs/architecture",
  "Architecture lab",
  "Synthetic comparison of queued and synchronous service under a constant arrival rate.",
);

export default function ArchitectureLabPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        crumbs={[{ href: "/labs/", label: "Labs" }]}
        eyebrow="Synthetic model"
        title="Architecture lab"
        lede="Demand either waits in a queue or is rejected when workers cannot keep up. Adjust the synthetic inputs, compare scenarios, or review the fixed worked examples."
        mark="architecture"
      />
      <ArchitectureExamples />
    </Main>
  );
}
