import { PageContents } from "@/components/content/PageContents";
import { SectionMark } from "@/components/content/SectionMark";
import { ComparisonTables } from "@/components/labs/ComparisonTables";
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
  const recordRows = rows.flatMap((row) =>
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
  );

  return (
    <div className="mx-auto w-full max-w-[76rem] px-6">
      <PageContents sections={sections} />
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
          Synthetic data. These rows are worked examples of a constant-rate
          model. They are not measurements from a production system.
        </p>
        <NarrowRecords rows={recordRows} />
        <ComparisonTables
          caption="Synthetic architecture examples with arrivals, capacity, throughput, queue growth, and rejected demand, in units per second."
          rows={recordRows}
        />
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
