import { PageContents } from "@/components/content/PageContents";
import { NarrowRecords } from "@/components/labs/NarrowRecords";
import {
  capacityExamples,
  runCapacity,
} from "@/features/simulations/architecture/capacity";

const sections = [
  { id: "examples", label: "Worked examples" },
  { id: "assumptions", label: "Assumptions" },
] as const;

function rate(value: number) {
  return `${value} /s`;
}

export function ArchitectureExamples() {
  const rows = capacityExamples.map((example) => ({
    title: example.title,
    input: example.input,
    result: runCapacity(example.input, 1),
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
          Synthetic data. These rows are worked examples of a constant-rate
          model. They are not measurements from a production system.
        </p>
        <NarrowRecords
          rows={rows.flatMap((row) =>
            row.result.ok
              ? [
                  {
                    title: row.title,
                    fields: [
                      { label: "Mode", value: row.input.mode },
                      {
                        label: "Throughput",
                        value: rate(row.result.throughputPerSecond),
                      },
                      {
                        label: "Queue growth",
                        value: rate(row.result.backlogGrowthPerSecond),
                      },
                      {
                        label: "Rejected",
                        value: rate(row.result.rejectedPerSecond),
                      },
                      {
                        label: "Stable",
                        value: row.result.stable ? "Yes" : "No",
                      },
                    ],
                  },
                ]
              : [],
          )}
        />
        <div className="mt-8 hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Synthetic architecture examples with arrivals, capacity,
              throughput, queue growth, and rejected demand, in units per
              second.
            </caption>
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Example
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Mode
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Throughput
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Queue growth
                </th>
                <th scope="col" className="py-3 pr-4 font-medium">
                  Rejected
                </th>
                <th scope="col" className="py-3 font-medium">
                  Stable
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
                    <td className="py-4 pr-4">{row.input.mode}</td>
                    <td className="py-4 pr-4">
                      {rate(row.result.throughputPerSecond)}
                    </td>
                    <td className="py-4 pr-4">
                      {rate(row.result.backlogGrowthPerSecond)}
                    </td>
                    <td className="py-4 pr-4">
                      {rate(row.result.rejectedPerSecond)}
                    </td>
                    <td className="py-4">{row.result.stable ? "Yes" : "No"}</td>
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
            ? rows[0].result.assumptions
                .filter((item) => !item.startsWith("Demand above"))
                .map((item) => <li key={item}>{item}</li>)
            : null}
          <li>Units are requests per second.</li>
        </ul>
      </section>
    </div>
  );
}
