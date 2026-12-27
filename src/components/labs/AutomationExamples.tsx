import { PageContents } from "@/components/content/PageContents";
import { SectionMark } from "@/components/content/SectionMark";
import { ComparisonTables } from "@/components/labs/ComparisonTables";
import { AutomationControls } from "@/components/labs/LabControls";
import { LabNavigation } from "@/components/labs/LabNavigation";
import { NarrowRecords } from "@/components/labs/NarrowRecords";
import {
  automationExamples,
  runAutomation,
} from "@/features/simulations/automation/trace";

const statusLabel = {
  rejected: "Rejected",
  filtered: "Filtered",
  "waiting-for-approval": "Waiting for approval",
  completed: "Completed",
  "dead-letter": "Dead letter",
  dropped: "Discarded",
  "not-replayed": "Not replayed",
} as const;

const sections = [
  { id: "interactive-automation-section", label: "Interactive lab" },
  { id: "examples", label: "Worked examples" },
  { id: "trace", label: "One trace" },
  { id: "assumptions", label: "Assumptions" },
] as const;

export function AutomationExamples() {
  const rows = automationExamples.map((example) => ({
    title: example.title,
    result: runAutomation(example.input, 1),
  }));
  const recordRows = rows.flatMap((row) =>
    row.result.ok
      ? [
          {
            title: row.title,
            fields: [
              { label: "Attempts", value: String(row.result.attempts) },
              {
                label: "Final status",
                value: statusLabel[row.result.status],
              },
            ],
          },
        ]
      : [],
  );

  return (
    <div className="mx-auto w-full max-w-[76rem] px-6">
      <PageContents sections={sections} />
      <section
        id="interactive-automation-section"
        aria-labelledby="interactive-automation-section-heading"
        className="mt-10"
      >
        <h2
          id="interactive-automation-section-heading"
          className="text-lg font-semibold tracking-tight"
        >
          Interactive lab
        </h2>
        <AutomationControls />
      </section>
      <section
        id="examples"
        aria-labelledby="examples-heading"
        className="mt-10"
      >
        <h2
          id="examples-heading"
          className="flex items-center gap-3 text-lg font-semibold tracking-tight"
        >
          <SectionMark id="examples" />
          Worked examples
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Synthetic data. Each row is one fixed trace. A condition can stop the
          call, a retry stops at its bound, a non-idempotent action is sent
          once, and a person can still be required after success. None of these
          statuses is a production reliability claim.
        </p>
        <NarrowRecords rows={recordRows} />
        <ComparisonTables
          caption="Synthetic automation traces with the final status and the number of API attempts."
          rows={recordRows}
        />
      </section>
      <section id="trace" aria-labelledby="trace-heading">
        <h2
          id="trace-heading"
          className="mt-10 flex items-center gap-3 text-lg font-semibold tracking-tight"
        >
          <SectionMark id="trace" />
          One trace
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Retry then wait for approval, step by step.
        </p>
        <ol className="mt-4 max-w-2xl list-decimal space-y-2 pl-5 text-sm">
          {rows[1]?.result.ok
            ? rows[1].result.steps.map((step) => (
                <li key={`${step.node}-${step.outcome}`}>
                  <span className="font-medium">{step.node}.</span>{" "}
                  {step.outcome}
                </li>
              ))
            : null}
        </ol>
      </section>
      <section id="assumptions" aria-labelledby="assumptions-heading">
        <h2
          id="assumptions-heading"
          className="mt-10 flex items-center gap-3 text-lg font-semibold tracking-tight"
        >
          <SectionMark id="assumptions" />
          Assumptions
        </h2>
        <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-sm text-muted">
          {rows[0]?.result.ok
            ? rows[0].result.assumptions.map((item) => (
                <li key={item}>{item}</li>
              ))
            : null}
        </ul>
      </section>
      <LabNavigation />
    </div>
  );
}
