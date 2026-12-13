import { PageContents } from "@/components/content/PageContents";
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
  { id: "examples", label: "Worked examples" },
  { id: "trace", label: "One trace" },
  { id: "assumptions", label: "Assumptions" },
] as const;

export function AutomationExamples() {
  const rows = automationExamples.map((example) => ({
    title: example.title,
    result: runAutomation(example.input, 1),
  }));

  return (
    <div className="mx-auto w-full max-w-5xl px-6">
      <PageContents sections={sections} />
      <section
        id="examples"
        aria-labelledby="examples-heading"
        className="mt-10"
      >
        <h2
          id="examples-heading"
          className="text-lg font-semibold tracking-tight"
        >
          Worked examples
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Synthetic data. Each row is one fixed trace. A condition can stop the
          call, a retry stops at its bound, a non-idempotent action is sent
          once, and a person can still be required after success. None of these
          statuses is a production reliability claim.
        </p>
        <NarrowRecords
          rows={rows.flatMap((row) =>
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
          )}
        />
        <div className="mt-8 hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Synthetic automation traces with the final status and the number
              of API attempts.
            </caption>
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Example
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Attempts
                </th>
                <th scope="col" className="py-3 font-medium">
                  Final status
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) =>
                row.result.ok ? (
                  <tr key={row.title} className="border-b border-line">
                    <th scope="row" className="py-4 pr-4 font-medium">
                      {row.title}
                    </th>
                    <td className="py-4 pr-4">{row.result.attempts}</td>
                    <td className="py-4">{statusLabel[row.result.status]}</td>
                  </tr>
                ) : null,
              )}
            </tbody>
          </table>
        </div>
      </section>
      <section id="trace" aria-labelledby="trace-heading">
        <h2
          id="trace-heading"
          className="mt-10 text-lg font-semibold tracking-tight"
        >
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
          className="mt-10 text-lg font-semibold tracking-tight"
        >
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
    </div>
  );
}
