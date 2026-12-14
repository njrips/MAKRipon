import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { ProjectFilter } from "@/components/content/ProjectFilter";
import { RecordOutline } from "@/components/content/RecordOutline";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Approved engineering case studies. Unpublished work stays out of this index.",
};

export default function ProjectsPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Case studies"
        title="Engineering work"
        lede="These studies repeat the career record. They do not add outcomes, client metrics, or decisions that were never written down."
        mark="work"
      />
      <div className="field-grid mx-auto w-full max-w-[76rem] px-6 py-10">
        <ProjectFilter projects={site.projects} districts={site.districts} />
        <RecordOutline
          title="What a published study contains"
          items={[
            "The context and the problem.",
            "The role on the work, and the individual contribution.",
            "The solution that was built.",
            "The architecture, when one is part of the record.",
            "The decisions, including the constraints and the options that lost.",
            "How the result was checked.",
            "Outcomes that name their evidence.",
            "What remained imperfect, and what changed.",
            "The districts, capabilities, technologies, and principles the study belongs to.",
          ]}
        />
      </div>
    </Main>
  );
}
