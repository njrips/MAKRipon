import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { ProjectFilter } from "@/components/content/ProjectFilter";
import { RecordOutline } from "@/components/content/RecordOutline";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { buildPortfolioGraph } from "@/lib/content/portfolio-graph";

export const metadata = pageMetadata(
  "/projects",
  "Work",
  "Approved engineering case studies. Unpublished work stays out of this index.",
);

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
        <ProjectFilter graph={buildPortfolioGraph(site)} />
        <section
          aria-labelledby="projects-reading-list"
          className="visual-panel mt-10 rounded-2xl border border-line bg-paper p-5 sm:p-6 print:hidden"
        >
          <h2
            id="projects-reading-list"
            className="text-xl font-semibold tracking-tight"
          >
            Create your own reading list
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Choose the case studies you want to read and put them in order.
            Share the selection, print it, or download it.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/collection/"
              className="portfolio-button portfolio-button-primary"
            >
              Build a reading list
            </Link>
            <Link href="/insights/#study-matrix" className="portfolio-button">
              Explore the study matrix
            </Link>
          </div>
        </section>
        <RecordOutline
          title="What a published study contains"
          items={[
            "The context and the problem.",
            "The role on the work, and the individual contribution.",
            "The constraints and the options that lost.",
            "The architecture, when one is part of the record.",
            "The implementation that was built.",
            "The decisions that were written down.",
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
