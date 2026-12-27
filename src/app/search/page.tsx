import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { SearchPanel } from "@/components/content/SearchPanel";
import { Main } from "@/components/layout/Main";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/search",
  "Search",
  "A browser filter of the published pages, studies, districts, labs, roles, capabilities, technologies, principles, evidence ledger, and approach.",
);

export default function SearchPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Catalog"
        title="Search"
        lede="Find projects, experience, technologies, and engineering labs. Search runs in your browser, and you can share a link to your results."
        mark="capabilities"
      />
      <div className="mx-auto w-full max-w-[76rem] px-6 py-10">
        <SearchPanel />
        <div className="mt-10 border-t border-line pt-6">
          <Link href="/guide/" className="portfolio-button">
            Browse guided tours and the site directory
          </Link>
        </div>
      </div>
    </Main>
  );
}
