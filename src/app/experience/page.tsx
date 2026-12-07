import type { Metadata } from "next";
import { ExperienceList } from "@/components/content/ExperienceList";
import { PageIntro } from "@/components/content/PageIntro";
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
      </div>
    </Main>
  );
}
