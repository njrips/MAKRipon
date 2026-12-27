import { PageIntro } from "@/components/content/PageIntro";
import { ReadingList } from "@/components/content/ReadingList";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";
import { buildPortfolioGraph } from "@/lib/content/portfolio-graph";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/collection",
  "Reading list",
  "Choose, order, share, and download a selection of published engineering case studies.",
);

export default function CollectionPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Explore"
        title="Reading list"
        lede="Build a selection of published case studies in the order you want to read them, then share, print, or download it."
        crumbs={[{ href: "/projects/", label: "Work" }]}
        mark="work"
      />
      <div className="mx-auto w-full max-w-[76rem] px-6 py-10">
        <ReadingList graph={buildPortfolioGraph(site)} />
      </div>
    </Main>
  );
}
