import Link from "next/link";
import { DecisionDetails } from "@/components/content/DecisionDetails";
import { PageIntro } from "@/components/content/PageIntro";
import { RecordOutline } from "@/components/content/RecordOutline";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";
import { publishedDecisions, publishedProjects } from "@/lib/content/publish";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/decisions",
  "Decisions",
  "Approved engineering decisions. A record appears only after its context and rationale are verified.",
);

export default function DecisionsPage() {
  const decisions = publishedDecisions(site.decisions);
  const studies = publishedProjects(site.projects);

  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Record"
        title="Decisions"
        lede="Each record states the choice and why it won. Empty means no decision has been approved for publication."
        mark="decisions"
      />
      <div className="field-ledger mx-auto w-full max-w-[76rem] px-6 py-10">
        {decisions.length === 0 ? (
          <p className="border border-dashed border-line px-5 py-8 text-sm text-muted">
            No decision records are approved yet.
          </p>
        ) : (
          <ol className="divide-y divide-line border-y border-line">
            {decisions.map((item) => (
              <li key={item.id} id={item.id} className="py-6">
                <h2 className="text-xl font-semibold tracking-tight">
                  {item.title}
                </h2>
                {item.visibility === "anonymized" ? (
                  <p className="mt-2 text-sm text-muted">Anonymized record</p>
                ) : null}
                <DecisionDetails decision={item} />
              </li>
            ))}
          </ol>
        )}
        {decisions.length === 0 ? (
          <RecordOutline
            title="What a published record contains"
            items={[
              "The context the choice was made in.",
              "The constraints that ruled options out.",
              "The options that were compared.",
              "The decision, and why it won.",
              "The trade-offs and the consequences.",
              "The evidence the choice rests on.",
              "A retrospective, when one was written later.",
            ]}
          />
        ) : null}
        <section aria-labelledby="published-implementations" className="mt-12">
          <h2
            id="published-implementations"
            className="font-display text-2xl font-semibold tracking-tight"
          >
            Published implementations
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            These case studies describe the work that was built. They are
            separate from the decision archive.
          </p>
          {studies.length > 0 ? (
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {studies.map((study) => (
                <li
                  key={study.id}
                  className="visual-card min-w-0 rounded-2xl border border-line bg-paper p-5"
                >
                  <h3 className="text-lg font-semibold">
                    <Link
                      href={`/projects/${study.slug}/#study-implementation`}
                      className="inline-flex min-h-11 items-center underline underline-offset-4"
                    >
                      {study.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {study.solution}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted">
              No approved case studies yet.
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/insights/#approach" className="portfolio-button">
              Read the engineering approach
            </Link>
            <Link href="/guide/#technical" className="portfolio-button">
              Start a technical review
            </Link>
          </div>
        </section>
      </div>
    </Main>
  );
}
