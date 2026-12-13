import type { Metadata } from "next";
import { DecisionDetails } from "@/components/content/DecisionDetails";
import { PageIntro } from "@/components/content/PageIntro";
import { RecordOutline } from "@/components/content/RecordOutline";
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
      </div>
    </Main>
  );
}
