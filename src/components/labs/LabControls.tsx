"use client";

import { useState } from "react";
import {
  BurstExplorer,
  DurationPlanner,
  IntervalPlot,
  RetryTimeline,
} from "@/components/labs/LabExtensions";
import {
  LabBars,
  LabMetrics,
  LabWorkbench,
  useLab,
} from "@/components/labs/LabWorkbench";
import {
  capacityExamples,
  capacitySensitivity,
  minimumWorkers,
  runCapacity,
  type CapacityInput,
  type CapacityResult,
} from "@/features/simulations/architecture/capacity";
import {
  automationExamples,
  runAutomation,
  type AutomationInput,
  type AutomationStatus,
} from "@/features/simulations/automation/trace";
import {
  compareProportions,
  perComparisonBar,
  plannedSampleSizePerArm,
  proportionDesign,
  proportionExamples,
} from "@/features/simulations/experimentation/proportions";
import {
  architectureSpec,
  automationSpec,
  experimentSpec,
  formatNumber,
  initialValues,
  numericValue,
  planningSpec,
} from "@/lib/labs/state";

const rate = (value: number) => `${formatNumber(value)} /s`;
const percent = (value: number) => `${formatNumber(value * 100, 2)}%`;
const probability = (value: number) =>
  value < 0.001 ? "< 0.001" : value.toFixed(3);

function architectureValues(input: CapacityInput) {
  return {
    arrivals: String(input.arrivalsPerSecond),
    service: String(input.servicePerWorkerPerSecond),
    workers: String(input.workers),
    cache: String(input.cacheHitRate),
    mode: input.mode,
  };
}

function automationValues(input: AutomationInput) {
  return {
    valid: input.valid,
    condition: input.conditionPasses,
    idempotent: input.idempotent,
    approval: input.requiresApproval,
    failures: String(input.apiFailuresBeforeSuccess),
    retries: String(input.maxRetries),
    exhausted: input.onExhausted,
  };
}

export function ArchitectureControls() {
  const lab = useLab("architecture", architectureSpec);
  const v = lab.values;
  const input: CapacityInput = {
    arrivalsPerSecond: numericValue(v.arrivals),
    servicePerWorkerPerSecond: numericValue(v.service),
    workers: numericValue(v.workers),
    cacheHitRate: numericValue(v.cache),
    mode: v.mode === "sync" ? "sync" : "queue",
  };
  const result = lab.valid ? runCapacity(input, 1) : null;
  const alternative = lab.valid
    ? runCapacity(
        { ...input, mode: input.mode === "queue" ? "sync" : "queue" },
        1,
      )
    : null;
  const [saved, setSaved] = useState<{
    input: CapacityInput;
    result: CapacityResult;
  } | null>(null);

  const current = result?.ok ? result : null;
  const queued = input.mode === "queue" ? current : alternative;
  const sync = input.mode === "sync" ? current : alternative;
  const utilization =
    current && current.capacityPerSecond > 0
      ? current.originArrivalsPerSecond / current.capacityPerSecond
      : null;

  return (
    <LabWorkbench
      id="interactive-architecture"
      title="Try the same formulas"
      description="Change the synthetic inputs to see how caching, workers, and service mode affect demand. The fixed worked examples remain below."
      spec={architectureSpec}
      lab={lab}
      presets={[
        { title: "Default", values: initialValues(architectureSpec) },
        ...capacityExamples.map((example) => ({
          title: example.title,
          values: architectureValues(example.input),
        })),
      ]}
      report={result}
    >
      {current ? (
        <>
          <LabMetrics
            items={[
              { label: "Throughput", value: rate(current.throughputPerSecond) },
              {
                label: "Queue growth",
                value: rate(current.backlogGrowthPerSecond),
              },
              { label: "Rejected", value: rate(current.rejectedPerSecond) },
              {
                label: "Worker demand",
                value:
                  utilization === null
                    ? current.originArrivalsPerSecond === 0
                      ? "No demand"
                      : "No capacity"
                    : percent(utilization),
              },
            ]}
          />
          <p className="mt-4 text-sm leading-6">
            <strong>{current.stable ? "Stable." : "Overloaded."}</strong>{" "}
            {current.stable
              ? "The workers can serve all demand that reaches them."
              : input.mode === "queue"
                ? "Demand exceeds worker capacity, so the queue grows continuously."
                : "Demand exceeds worker capacity, so excess requests are rejected."}
          </p>
          <LabBars
            title="Request flow, requests per second"
            items={[
              {
                label: "Arrivals",
                value: input.arrivalsPerSecond,
                display: rate(input.arrivalsPerSecond),
              },
              {
                label: "Served by cache",
                value:
                  input.arrivalsPerSecond - current.originArrivalsPerSecond,
                display: rate(
                  input.arrivalsPerSecond - current.originArrivalsPerSecond,
                ),
              },
              {
                label: "Reaching workers",
                value: current.originArrivalsPerSecond,
                display: rate(current.originArrivalsPerSecond),
              },
              {
                label: "Worker capacity",
                value: current.capacityPerSecond,
                display: rate(current.capacityPerSecond),
              },
            ]}
          />
          <div className="mt-5 overflow-x-auto">
            <table className="lab-table">
              <caption>Accumulated excess from an empty start</caption>
              <thead>
                <tr>
                  <th scope="col">Time</th>
                  <th scope="col">Queued mode</th>
                  <th scope="col">Synchronous mode</th>
                </tr>
              </thead>
              <tbody>
                {[10, 30, 60].map((seconds) => (
                  <tr key={seconds}>
                    <th scope="row">{seconds} s</th>
                    <td>
                      {queued?.ok
                        ? `${formatNumber(queued.backlogGrowthPerSecond * seconds)} queued`
                        : "—"}
                    </td>
                    <td>
                      {sync?.ok
                        ? `${formatNumber(sync.rejectedPerSecond * seconds)} rejected`
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <details className="mt-5 rounded-xl border border-line/60 p-3">
            <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold">
              Explore changes in traffic
            </summary>
            <p className="mt-2 text-sm leading-6 text-muted">
              Synthetic scenarios vary arrivals while keeping the service rate,
              cache, and mode unchanged.
            </p>
            {(() => {
              const needed = minimumWorkers(input);
              return (
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <p className="text-sm">
                    {needed === null
                      ? "No worker count can serve this demand when the service rate is zero."
                      : `Minimum workers for the current demand: ${formatNumber(needed, 0)}.`}
                  </p>
                  {needed !== null &&
                  needed <= architectureSpec.workers.max &&
                  needed !== input.workers ? (
                    <button
                      type="button"
                      className="portfolio-button"
                      onClick={() => lab.set("workers", String(needed))}
                    >
                      Use minimum workers
                    </button>
                  ) : null}
                  {needed !== null && needed > architectureSpec.workers.max ? (
                    <p className="text-sm text-muted">
                      This exceeds the lab limit of{" "}
                      {formatNumber(architectureSpec.workers.max, 0)} workers.
                    </p>
                  ) : null}
                </div>
              );
            })()}
            <p className="mt-3 text-xs text-muted sm:hidden">
              Scroll the table horizontally to see all columns.
            </p>
            <div
              className="mt-3 overflow-x-auto"
              role="region"
              aria-label="Traffic sensitivity scenarios"
              tabIndex={0}
            >
              <table className="lab-table lab-table-wide">
                <caption>Synthetic traffic sensitivity</caption>
                <thead>
                  <tr>
                    <th scope="col">Traffic</th>
                    <th scope="col">Arrivals</th>
                    <th scope="col">Status</th>
                    <th scope="col">Minimum workers</th>
                    <th scope="col">Apply</th>
                  </tr>
                </thead>
                <tbody>
                  {capacitySensitivity(input).map((item) => (
                    <tr key={item.factor}>
                      <th scope="row">{formatNumber(item.factor)}×</th>
                      <td>{rate(item.scenario.arrivalsPerSecond)}</td>
                      <td>{item.result.stable ? "Stable" : "Overloaded"}</td>
                      <td>
                        {item.workers === null
                          ? "Unavailable"
                          : formatNumber(item.workers, 0)}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="portfolio-button"
                          disabled={
                            item.factor === 1 ||
                            item.scenario.arrivalsPerSecond >
                              architectureSpec.arrivals.max
                          }
                          aria-label={`Apply ${formatNumber(item.factor)} times the current traffic`}
                          onClick={() =>
                            lab.set(
                              "arrivals",
                              String(item.scenario.arrivalsPerSecond),
                            )
                          }
                        >
                          Apply
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <BurstExplorer input={input} />
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              className="portfolio-button"
              onClick={() => setSaved({ input, result: current })}
            >
              Save as comparison
            </button>
            {saved ? (
              <button
                type="button"
                className="portfolio-button"
                onClick={() => setSaved(null)}
              >
                Clear comparison
              </button>
            ) : null}
          </div>
          {saved ? (
            <div className="mt-4 overflow-x-auto">
              <table className="lab-table">
                <caption>
                  Saved scenario: {formatNumber(saved.input.workers)}{" "}
                  {saved.input.workers === 1 ? "worker" : "workers"},{" "}
                  {percent(saved.input.cacheHitRate)} cache,{" "}
                  {saved.input.mode === "queue" ? "queue" : "synchronous"}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Measure</th>
                    <th scope="col">Saved</th>
                    <th scope="col">Current</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ["Throughput", "throughputPerSecond"],
                      ["Queue growth", "backlogGrowthPerSecond"],
                      ["Rejected", "rejectedPerSecond"],
                    ] as const
                  ).map(([label, key]) => (
                    <tr key={key}>
                      <th scope="row">{label}</th>
                      <td>{rate(saved.result[key])}</td>
                      <td>{rate(current[key])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </>
      ) : result && !result.ok ? (
        <p className="text-sm">{result.reason}</p>
      ) : null}
    </LabWorkbench>
  );
}

export function SampleSizeControls() {
  const lab = useLab("planning", planningSpec);
  const design = {
    controlRate: numericValue(lab.values.baseline),
    detectableDifference: numericValue(lab.values.difference),
  };
  const result = lab.valid ? plannedSampleSizePerArm(design) : null;

  return (
    <LabWorkbench
      id="interactive-planning"
      title="Planned sample size"
      description="Enter rates as decimals between 0 and 1. The plan uses a two-sided 5% false-positive rate and 80% power. Smaller differences require more visitors."
      spec={planningSpec}
      lab={lab}
      presets={[
        { title: "Default", values: initialValues(planningSpec) },
        {
          title: "Smaller difference",
          values: { baseline: "0.1", difference: "0.01" },
        },
        {
          title: "Larger difference",
          values: { baseline: "0.1", difference: "0.05" },
        },
      ]}
      report={result}
    >
      {result?.ok ? (
        <>
          <LabMetrics
            items={[
              {
                label: "Planned size per arm",
                value: formatNumber(result.perArm, 0),
              },
              {
                label: "Total across two arms",
                value: formatNumber(result.perArm * 2, 0),
              },
              {
                label: "Baseline rate",
                value: percent(design.controlRate),
              },
              {
                label: "Planned variant rate",
                value: percent(
                  design.controlRate + design.detectableDifference,
                ),
              },
            ]}
          />
          <DurationPlanner design={design} />
          <LabBars
            title="Planned conversion rates"
            items={[
              {
                label: "Control",
                value: design.controlRate,
                display: percent(design.controlRate),
              },
              {
                label: "Variant",
                value: design.controlRate + design.detectableDifference,
                display: percent(
                  design.controlRate + design.detectableDifference,
                ),
              },
            ]}
          />
        </>
      ) : result && !result.ok ? (
        <p role="status" className="text-sm">
          {result.reason}
        </p>
      ) : null}
    </LabWorkbench>
  );
}

const decisionText = {
  withheld:
    "The result was read early. This fixed-horizon test withholds a decision.",
  "below-planned-size":
    "At least one arm has fewer visitors than the plan requires.",
  "inside-planned-size":
    "Both arms reached the planned sample size and the assignment check passed.",
  "sample-ratio-mismatch":
    "The visitor split differs from the planned equal assignment. The comparison is not interpreted.",
} as const;

const decisionLabel = {
  withheld: "Withheld",
  "below-planned-size": "Below the plan",
  "inside-planned-size": "Planned size reached",
  "sample-ratio-mismatch": "Sample ratio mismatch",
} as const;

export function ExperimentControls() {
  const lab = useLab("experiment", experimentSpec);
  const v = lab.values;
  const result = lab.valid
    ? compareProportions(
        {
          controlVisitors: numericValue(v.controlVisitors),
          controlConversions: numericValue(v.controlConversions),
          variantVisitors: numericValue(v.variantVisitors),
          variantConversions: numericValue(v.variantConversions),
          peeked: v.peeked,
        },
        proportionDesign,
        1,
      )
    : null;
  const comparisons = perComparisonBar(numericValue(v.comparisons));
  const threshold = comparisons.ok ? comparisons.bar : 0.05;
  const interpretable = result?.ok && result.decision === "inside-planned-size";

  return (
    <LabWorkbench
      id="interactive-experiment"
      title="Analyze a synthetic A/B test"
      description={`Enter synthetic visitor and conversion counts. This comparison uses the fixed plan of 10% versus 12%, requiring ${(() => {
        const plan = plannedSampleSizePerArm(proportionDesign);
        return plan.ok ? formatNumber(plan.perArm, 0) : "—";
      })()} visitors per arm.`}
      spec={experimentSpec}
      lab={lab}
      presets={[
        { title: "Completed test", values: initialValues(experimentSpec) },
        ...proportionExamples.map((example) => ({
          title: example.title,
          values: {
            controlVisitors: String(example.input.controlVisitors),
            controlConversions: String(example.input.controlConversions),
            variantVisitors: String(example.input.variantVisitors),
            variantConversions: String(example.input.variantConversions),
            comparisons: "1",
            peeked: example.input.peeked,
          },
        })),
      ]}
      report={
        result?.ok
          ? result.sampleRatioMismatch || result.decision === "withheld"
            ? {
                ok: true,
                decision: result.decision,
                controlRate: result.controlRate,
                variantRate: result.variantRate,
                sampleRatioP: result.sampleRatioP,
                sampleRatioMismatch: result.sampleRatioMismatch,
                plannedPerArm: result.plannedPerArm,
                interpretation: decisionText[result.decision],
                assumptions: result.assumptions,
              }
            : { ...result, comparisonThreshold: threshold }
          : result
      }
    >
      {result?.ok ? (
        <>
          <h4 className="text-base font-semibold">
            {decisionLabel[result.decision]}
          </h4>
          <p className="mt-2 mb-4 text-sm leading-6">
            {decisionText[result.decision]}
          </p>
          <LabBars
            title="Observed synthetic conversion rates"
            items={[
              {
                label: "Control",
                value: result.controlRate,
                display: percent(result.controlRate),
              },
              {
                label: "Variant",
                value: result.variantRate,
                display: percent(result.variantRate),
              },
            ]}
          />
          {result.sampleRatioMismatch || result.decision === "withheld" ? (
            <p className="mt-4 text-sm text-muted">
              Statistical interpretation is hidden for this scenario.
            </p>
          ) : (
            <div className="mt-5">
              <LabMetrics
                items={[
                  {
                    label: "Absolute difference",
                    value: `${formatNumber(result.absoluteDifference * 100)} points`,
                  },
                  {
                    label: "Relative difference",
                    value:
                      result.relativeDifference === null
                        ? "Undefined"
                        : percent(result.relativeDifference),
                  },
                  {
                    label: "95% interval",
                    value: `${formatNumber(result.intervalLow * 100)} to ${formatNumber(result.intervalHigh * 100)} points`,
                  },
                  {
                    label: "Two-sided p-value",
                    value: probability(result.twoSidedP),
                  },
                  {
                    label: "Comparison threshold",
                    value: threshold.toPrecision(2),
                  },
                  {
                    label: "Assignment check p-value",
                    value: probability(result.sampleRatioP),
                  },
                ]}
              />
              <IntervalPlot result={result} />
              {interpretable ? (
                <p className="mt-4 text-sm leading-6">
                  {result.twoSidedP < threshold
                    ? "The p-value is below the selected threshold."
                    : "The p-value does not clear the selected threshold."}{" "}
                  {result.practicalPoint
                    ? "The observed difference reaches the planned practical difference."
                    : "The observed difference does not reach the planned practical difference."}{" "}
                  This synthetic result does not establish a business outcome.
                </p>
              ) : (
                <p className="mt-4 text-sm leading-6 text-muted">
                  These statistics are descriptive because the planned sample
                  size has not been reached.
                </p>
              )}
              {[
                numericValue(v.controlConversions),
                numericValue(v.controlVisitors) -
                  numericValue(v.controlConversions),
                numericValue(v.variantConversions),
                numericValue(v.variantVisitors) -
                  numericValue(v.variantConversions),
              ].some((count) => count < 5) ? (
                <p className="mt-3 text-sm leading-6 text-muted">
                  Some conversion or non-conversion counts are below 5, so the
                  normal approximation may be unreliable.
                </p>
              ) : null}
            </div>
          )}
        </>
      ) : result && !result.ok ? (
        <p role="status" className="text-sm">
          {result.reason}
        </p>
      ) : null}
    </LabWorkbench>
  );
}

const statusLabels: Record<AutomationStatus, string> = {
  rejected: "Rejected",
  filtered: "Filtered",
  "waiting-for-approval": "Waiting for approval",
  completed: "Completed",
  "dead-letter": "Dead letter",
  dropped: "Discarded",
  "not-replayed": "Not replayed",
};

export function AutomationControls() {
  const lab = useLab("automation", automationSpec);
  const v = lab.values;
  const input: AutomationInput = {
    valid: v.valid,
    conditionPasses: v.condition,
    apiFailuresBeforeSuccess: numericValue(v.failures),
    maxRetries: numericValue(v.retries),
    idempotent: v.idempotent,
    requiresApproval: v.approval,
    onExhausted: v.exhausted === "drop" ? "drop" : "dead-letter",
  };
  const result = lab.valid ? runAutomation(input, 1) : null;
  const alternative = lab.valid
    ? runAutomation({ ...input, idempotent: !input.idempotent }, 1)
    : null;
  const signature = JSON.stringify(v);
  const [position, setPosition] = useState({ signature: "", index: 0 });
  const steps = result?.ok ? result.steps : [];
  const index =
    position.signature === signature
      ? Math.min(position.index, Math.max(0, steps.length - 1))
      : 0;
  const select = (next: number) => setPosition({ signature, index: next });

  return (
    <LabWorkbench
      id="interactive-automation"
      title="Step through a trace"
      description="Change the synthetic workflow and inspect each step. This simulation runs entirely in your browser and does not call an external service."
      spec={automationSpec}
      lab={lab}
      presets={[
        { title: "Default", values: initialValues(automationSpec) },
        ...automationExamples
          .filter((example) => example.title !== "Retry then wait for approval")
          .map((example) => ({
            title: example.title,
            values: automationValues(example.input),
          })),
      ]}
      report={result}
    >
      {result?.ok ? (
        <>
          <LabMetrics
            items={[
              { label: "Status", value: statusLabels[result.status] },
              { label: "API attempts", value: String(result.attempts) },
            ]}
          />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="portfolio-button"
              disabled={index === 0}
              onClick={() => select(Math.max(0, index - 1))}
            >
              Previous step
            </button>
            <button
              type="button"
              className="portfolio-button"
              disabled={index >= steps.length - 1}
              onClick={() => select(Math.min(steps.length - 1, index + 1))}
            >
              Next step
            </button>
            <span className="text-sm text-muted" aria-live="polite">
              Step {index + 1} of {steps.length}: {steps[index]?.node}.{" "}
              {steps[index]?.outcome}
            </span>
          </div>
          <progress
            className="lab-progress mt-3 w-full"
            value={index + 1}
            max={steps.length}
            aria-label="Trace progress"
          />
          <ol className="mt-4 max-h-[28rem] space-y-2 overflow-y-auto pr-1">
            {steps.map((step, stepIndex) => (
              <li key={`${step.node}-${stepIndex}`}>
                <button
                  type="button"
                  aria-current={stepIndex === index ? "step" : undefined}
                  onClick={() => select(stepIndex)}
                  className={`flex min-h-11 w-full items-start gap-3 rounded-lg border px-3 py-2 text-left text-sm ${
                    stepIndex === index
                      ? "border-accent bg-header text-header-text"
                      : "border-line/50 bg-paper text-ink"
                  }`}
                >
                  <span className="font-mono text-xs leading-5">
                    {String(stepIndex + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="font-medium">{step.node}.</span>{" "}
                    {step.outcome}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <RetryTimeline input={input} />
          {alternative?.ok ? (
            <div className="mt-5 overflow-x-auto">
              <table className="lab-table">
                <caption>Effect of idempotency on the same event</caption>
                <thead>
                  <tr>
                    <th scope="col">Action</th>
                    <th scope="col">Attempts</th>
                    <th scope="col">Final status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: "Idempotent",
                      value: input.idempotent ? result : alternative,
                    },
                    {
                      label: "Non-idempotent",
                      value: input.idempotent ? alternative : result,
                    },
                  ].map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.value.attempts}</td>
                      <td>{statusLabels[row.value.status]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </>
      ) : result && !result.ok ? (
        <p className="text-sm">{result.reason}</p>
      ) : null}
    </LabWorkbench>
  );
}
