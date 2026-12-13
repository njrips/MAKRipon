import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { ExperimentExamples } from "@/components/labs/ExperimentExamples";
import { Main } from "@/components/layout/Main";

export const metadata: Metadata = {
  title: "Experimentation lab",
  description:
    "Synthetic two-proportion sample size and a fixed-horizon comparison. Not a business result.",
};

export default function ExperimentationLabPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        crumbs={[{ href: "/labs", label: "Labs" }]}
        eyebrow="Synthetic model"
        title="Experimentation lab"
        lede="The page sizes a test and then shows a short count that does not meet that size. Stopping early is not part of the calculation."
        mark="experimentation"
      />
      <ExperimentExamples />
    </Main>
  );
}
