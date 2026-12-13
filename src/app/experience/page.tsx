import type { Metadata } from "next";
import { ExperienceList } from "@/components/content/ExperienceList";
import { PageIntro } from "@/components/content/PageIntro";
import { RecordOutline } from "@/components/content/RecordOutline";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Verified roles and contributions. The CV is generated from these records.",
};

export default function ExperiencePage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Career record"
        title="Experience"
        lede="Roles appear here only after the organization, dates, and individual contribution are verified. Technology exposure is not listed as mastery."
      />
      <div className="mx-auto w-full max-w-5xl px-6">
        <ExperienceList items={site.experience} />
        {site.experience.length === 0 ? (
          <RecordOutline
            title="What a published role contains"
            items={[
              "The role title.",
              "The organization.",
              "The start, and the end or that the end is open.",
              "A summary of the work.",
              "The individual contribution, kept separate from the team's outcome.",
            ]}
          />
        ) : null}
      </div>
    </Main>
  );
}
