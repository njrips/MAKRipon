import { PageIntro } from "@/components/content/PageIntro";
import { ExperimentExamples } from "@/components/labs/ExperimentExamples";
import { Main } from "@/components/layout/Main";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/labs/experimentation",
  "Experimentation lab",
  "Synthetic two-proportion sample size and a fixed-horizon comparison. Not a business result.",
);

export default function ExperimentationLabPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        crumbs={[{ href: "/labs/", label: "Labs" }]}
        eyebrow="Synthetic model"
        title="Experimentation lab"
        lede="Plan a sample size and compare synthetic counts. Reading a result early withholds the decision."
        mark="experimentation"
      />
      <ExperimentExamples />
    </Main>
  );
}
