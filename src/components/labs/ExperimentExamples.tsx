import { PageContents } from "@/components/content/PageContents";
import { NarrowRecords } from "@/components/labs/NarrowRecords";
import {
  compareProportions,
  perComparisonBar,
  proportionDesign,
  proportionExamples,
} from "@/features/simulations/experimentation/proportions";

const decisionLabel = {
  withheld: "Withheld",
  "below-planned-size": "Below the plan",
  "inside-planned-size": "Inside the plan",
  "sample-ratio-mismatch": "Sample ratio",
} as const;

const sections = [
  { id: "examples", label: "Worked examples" },
  { id: "assumptions", label: "Assumptions" },
] as const;

function percent(value: number) {
  return `${(value * 100).toFixed(1)}%`;
}

function points(value: number) {
  const scaled = value * 100;
  const text = Math.abs(scaled).toFixed(1);
  return scaled < 0 ? `−${text}` : text;
}

export function ExperimentExamples() {
  const rows = proportionExamples.map((example) => ({
    title: example.title,
    input: example.input,
    result: compareProportions(example.input, proportionDesign, 1),
  }));
  const planned = rows.find((row) => row.result.ok)?.result;
  const shortRun = rows[0]?.result;
  const uneven = rows.find(
    (row) => row.result.ok && row.result.sampleRatioMismatch,
  );
  const family = perComparisonBar(5);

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
          Synthetic data. The plan is a 10% rate against a 12% rate, which asks
          for{" "}
          {planned?.ok ? planned.plannedPerArm.toLocaleString("en-US") : "—"}{" "}
          observations in each arm. A p-value on this page is a fixed-horizon
          calculation. It is not a business result, and reading it early is a
          different method.
        </p>
        {shortRun?.ok ? (
          <p className="mt-4 max-w-2xl text-sm text-muted">
            On the short run the variant rate is{" "}
            {shortRun.relativeDifference === null
              ? "not comparable with a zero control rate. "
              : `${(shortRun.relativeDifference * 100).toFixed(0)}% higher than the control rate. `}
            The point estimate {shortRun.practicalPoint ? "matches" : "misses"}{" "}
            the {(proportionDesign.detectableDifference * 100).toFixed(0)} point
            gap the plan was sized for.
            {shortRun.intervalIncludesZero
              ? " The 95% interval still includes no difference."
              : " The 95% interval excludes no difference."}{" "}
            {shortRun.decision === "below-planned-size"
              ? "The sample is still below the plan."
              : null}
          </p>
        ) : null}
        {family.ok && shortRun?.ok ? (
          <p className="mt-4 max-w-2xl text-sm text-muted">
            The p-value is one comparison. Five comparisons sharing a 5% bar
            would each have to clear {(family.bar * 100).toFixed(0)}%. The
            short-run p-value is {shortRun.twoSidedP < 0.05 ? "under" : "above"}{" "}
            the single 5% bar and{" "}
            {shortRun.twoSidedP < family.bar ? "under" : "above"} that stricter
            bar. Clearing either bar would still not be a business result.
          </p>
        ) : null}
        {uneven?.result.ok ? (
          <p className="mt-4 max-w-2xl text-sm text-muted">
            One example assigns{" "}
            {uneven.input.controlVisitors.toLocaleString("en-US")} and{" "}
            {uneven.input.variantVisitors.toLocaleString("en-US")} visitors to
            the same 10% rate. Its chi-square p-value is below 0.001, so the
            decision is a sample-ratio mismatch and the z statistic is not
            interpreted.
          </p>
        ) : null}
        <NarrowRecords
          rows={rows.flatMap((row) =>
            row.result.ok
              ? [
                  {
                    title: row.title,
                    fields: [
                      {
                        label: "Difference",
                        value: percent(row.result.absoluteDifference),
                      },
                      {
                        label: "95% interval",
                        value: `${points(row.result.intervalLow)} to ${points(row.result.intervalHigh)}`,
                      },
                      { label: "z", value: row.result.z.toFixed(2) },
                      {
                        label: "Two-sided p",
                        value: row.result.twoSidedP.toFixed(3),
                      },
                      {
                        label: "Decision",
                        value: decisionLabel[row.result.decision],
                      },
                    ],
                  },
                ]
              : [],
          )}
        />
        <div className="mt-8 hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[48rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Synthetic two-proportion examples with the absolute difference,
              the 95% Wald interval, the z statistic, the two-sided p-value, and
              whether a decision is withheld.
            </caption>
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Example
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Difference
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  95% interval
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  z
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Two-sided p
                </th>
                <th scope="col" className="py-3 font-medium">
                  Decision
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
                    <td className="py-4 pr-4">
                      {percent(row.result.absoluteDifference)}
                    </td>
                    <td className="py-4 pr-4">
                      {points(row.result.intervalLow)} to{" "}
                      {points(row.result.intervalHigh)}
                    </td>
                    <td className="py-4 pr-4">{row.result.z.toFixed(2)}</td>
                    <td className="py-4 pr-4">
                      {row.result.twoSidedP.toFixed(3)}
                    </td>
                    <td className="py-4">
                      {decisionLabel[row.result.decision]}
                    </td>
                  </tr>
                ) : null,
              )}
            </tbody>
          </table>
        </div>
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
