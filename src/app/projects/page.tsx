import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { ProjectList } from "@/components/content/ProjectList";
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
        lede="This index lists only records that are approved for publication. Empty means nothing has cleared that bar yet."
      />
      <div className="mx-auto w-full max-w-5xl px-6">
        <ProjectList projects={site.projects} />
      </div>
    </Main>
  );
}
