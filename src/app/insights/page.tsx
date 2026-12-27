import Link from "next/link";
import { RecordFilter } from "@/components/content/RecordFilter";
import { StudyMatrix } from "@/components/content/StudyMatrix";
import { buildPortfolioGraph } from "@/lib/content/portfolio-graph";
import { PageIntro } from "@/components/content/PageIntro";
import { StatusChip } from "@/components/content/StatusChip";
import { Main } from "@/components/layout/Main";
import { evidenceLedger } from "@/content/ledger";
import { approach, site } from "@/content/site";
import { isEmptyList } from "@/lib/content/publish";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/insights",
  "Insights",
  "The published evidence ledger and the engineering approach. No measured outcomes are added.",
);

export default function InsightsPage() {
  const records = evidenceLedger.map((item, index) => ({
    id: `evidence-${index + 1}`,
    text: [item.claim, item.status, item.link].join(" "),
    category: item.status,
  }));
  const categories: string[] = [
    ...new Set<string>(evidenceLedger.map((item) => item.status)),
  ];
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Record"
        title="Insights"
        lede="Each line names its source. Outcome counts stay off until they are checked."
        mark="evidence"
      />
      <div className="field-ledger mx-auto w-full max-w-[76rem] px-6 py-10">
        <nav
          aria-label="Insights sections"
          className="mb-8 flex flex-wrap gap-2 print:hidden"
        >
          <a href="#ledger" className="portfolio-button">
            Evidence ledger
          </a>
          <a href="#study-matrix" className="portfolio-button">
            Study matrix
          </a>
          <a href="#approach" className="portfolio-button">
            Engineering approach
          </a>
          <Link href="/decisions/" className="portfolio-button">
            Decision archive
          </Link>
        </nav>
        <h2 id="ledger" className="text-2xl font-semibold tracking-tight">
          Evidence ledger
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          No measured outcomes are published. Each line names its source.
        </p>
        {isEmptyList(evidenceLedger) ? (
          <p className="mt-8 border border-dashed border-line px-5 py-8 text-sm text-muted">
            No evidence lines are published yet.
          </p>
        ) : (
          <div className="mt-8">
            <RecordFilter
              name="evidence"
              label="Search evidence"
              noun={{ one: "evidence line", many: "evidence lines" }}
              records={records}
              categories={categories}
            >
              <ul className="grid gap-4 md:grid-cols-2">
                {evidenceLedger.map((item, index) => (
                  <li
                    key={item.claim}
                    id={`evidence-${index + 1}`}
                    data-filter-record={`evidence-${index + 1}`}
                    className="visual-card flex flex-col justify-between rounded-2xl border border-line bg-paper p-5"
                  >
                    <div>
                      <StatusChip>{item.status}</StatusChip>
                      <p className="mt-3 text-sm leading-6">{item.claim}</p>
                    </div>
                    <a
                      href={item.href}
                      className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
                    >
                      {item.link}
                    </a>
                  </li>
                ))}
              </ul>
            </RecordFilter>
          </div>
        )}
        <StudyMatrix graph={{ studies: buildPortfolioGraph(site).studies }} />
        <h2
          id="approach"
          className="mt-16 text-2xl font-semibold tracking-tight"
        >
          Engineering approach
        </h2>
        {isEmptyList(approach) ? (
          <p className="mt-6 border border-dashed border-line px-5 py-8 text-sm text-muted">
            No approach steps are published yet.
          </p>
        ) : (
          <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {approach.map((step, index) => (
              <li
                key={step.title}
                className="visual-card grid content-start gap-3 rounded-2xl border border-line/60 bg-paper p-5"
              >
                <p
                  className="inline-flex size-11 items-center justify-center rounded-xl border border-accent font-mono text-xs text-accent"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {step.summary}
                  </p>
                  {site.principles
                    .filter((principle) => principle.name === step.title)
                    .map((principle) => (
                      <Link
                        key={principle.id}
                        href={`/capabilities/#${principle.id}`}
                        className="mt-1 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
                      >
                        View {principle.name} in the capabilities catalog
                      </Link>
                    ))}
                </div>
              </li>
            ))}
          </ol>
        )}
        <p className="mt-8">
          <Link
            href="/decisions/"
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            Open the decision archive
          </Link>
        </p>
      </div>
    </Main>
  );
}
