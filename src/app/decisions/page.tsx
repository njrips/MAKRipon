import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";
import { publishedDecisions } from "@/lib/content/publish";

export const metadata: Metadata = {
  title: "Decisions",
  description:
    "Approved engineering decisions. A record appears only after its context and rationale are verified.",
};

export default function DecisionsPage() {
  const decisions = publishedDecisions(site.decisions);

  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Record"
        title="Decisions"
        lede="Each record states the choice and why it won. Empty means no decision has been approved for publication."
      />
      <div className="mx-auto w-full max-w-5xl px-6">
        {decisions.length === 0 ? (
          <p className="border border-dashed border-line px-5 py-8 text-sm text-muted">
            No decision records are approved yet.
          </p>
        ) : (
          <ol className="divide-y divide-line border-y border-line">
            {decisions.map((item) => (
              <li key={item.id} id={item.id} className="scroll-mt-24 py-6">
                <h2 className="text-xl font-semibold tracking-tight">
                  {item.title}
                </h2>
                {item.visibility === "anonymized" ? (
                  <p className="mt-2 text-sm text-muted">Anonymized record</p>
                ) : null}
                <p className="mt-3 max-w-2xl text-muted">{item.context}</p>
                <p className="mt-3 max-w-2xl">{item.decision}</p>
                <p className="mt-3 max-w-2xl text-muted">{item.rationale}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </Main>
  );
}
