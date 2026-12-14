"use client";

import { useState } from "react";
import { StatusChip } from "@/components/content/StatusChip";
import {
  runCapacity,
  type ServiceMode,
} from "@/features/simulations/architecture/capacity";
import { plannedSampleSizePerArm } from "@/features/simulations/experimentation/proportions";
import {
  runAutomation,
  type ExhaustedPolicy,
} from "@/features/simulations/automation/trace";

const field =
  "mt-1 w-full min-h-11 border border-line bg-paper px-3 text-sm text-ink";

export function ArchitectureControls() {
  const [arrivals, setArrivals] = useState(10);
  const [service, setService] = useState(12);
  const [workers, setWorkers] = useState(1);
  const [cache, setCache] = useState(0);
  const [mode, setMode] = useState<ServiceMode>("queue");
  const result = runCapacity(
    {
      arrivalsPerSecond: arrivals,
      servicePerWorkerPerSecond: service,
      workers,
      cacheHitRate: cache,
      mode,
    },
    1,
  );

  return (
    <form
      className="mt-6 max-w-2xl border border-line p-5"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-base font-semibold">Try the same formulas</h3>
        <StatusChip>Synthetic</StatusChip>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">
        Number fields use the published constant-rate model. The table below
        stays the four worked examples.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          Arrivals per second
          <input
            className={field}
            type="number"
            min={0}
            step="any"
            value={arrivals}
            onChange={(event) => setArrivals(Number(event.target.value))}
          />
        </label>
        <label className="text-sm">
          Service per worker
          <input
            className={field}
            type="number"
            min={0}
            step="any"
            value={service}
            onChange={(event) => setService(Number(event.target.value))}
          />
        </label>
        <label className="text-sm">
          Workers
          <input
            className={field}
            type="number"
            min={1}
            step={1}
            value={workers}
            onChange={(event) => setWorkers(Number(event.target.value))}
          />
        </label>
        <label className="text-sm">
          Cache hit rate (0 to 1)
          <input
            className={field}
            type="number"
            min={0}
            max={1}
            step="0.1"
            value={cache}
            onChange={(event) => setCache(Number(event.target.value))}
          />
        </label>
        <label className="text-sm sm:col-span-2">
          Mode
          <select
            className={field}
            value={mode}
            onChange={(event) => setMode(event.target.value as ServiceMode)}
          >
            <option value="queue">Queue</option>
            <option value="sync">Synchronous</option>
          </select>
        </label>
      </div>
      {result.ok ? (
        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">Throughput</dt>
            <dd>{result.throughputPerSecond} /s</dd>
          </div>
          <div>
            <dt className="text-muted">Queue growth</dt>
            <dd>{result.backlogGrowthPerSecond} /s</dd>
          </div>
          <div>
            <dt className="text-muted">Rejected</dt>
            <dd>{result.rejectedPerSecond} /s</dd>
          </div>
          <div>
            <dt className="text-muted">Stable</dt>
            <dd>{result.stable ? "Yes" : "No"}</dd>
          </div>
        </dl>
      ) : (
        <p className="mt-4 text-sm text-muted">{result.reason}</p>
      )}
    </form>
  );
}

export function SampleSizeControls() {
  const [baseline, setBaseline] = useState(0.1);
  const [difference, setDifference] = useState(0.02);
  const result = plannedSampleSizePerArm({
    controlRate: baseline,
    detectableDifference: difference,
  });

  return (
    <form
      className="mt-6 max-w-2xl border border-line p-5"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-base font-semibold">Planned sample size</h3>
        <StatusChip>Synthetic</StatusChip>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">
        The published constants stay two-sided 5% and 80% power. The panel
        changes the baseline rate and the detectable difference. The default is
        10% versus a 2 point difference, which the formula rounds up to 3843 per
        arm. The worked examples below stay fixed.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          Baseline rate
          <input
            className={field}
            type="number"
            min={0}
            max={1}
            step="0.01"
            value={baseline}
            onChange={(event) => setBaseline(Number(event.target.value))}
          />
        </label>
        <label className="text-sm">
          Detectable difference
          <input
            className={field}
            type="number"
            step="0.01"
            value={difference}
            onChange={(event) => setDifference(Number(event.target.value))}
          />
        </label>
      </div>
      {result.ok ? (
        <p className="mt-4 text-sm">
          Planned size per arm:{" "}
          <span className="font-mono">{result.perArm}</span>
        </p>
      ) : (
        <p className="mt-4 text-sm text-muted">{result.reason}</p>
      )}
    </form>
  );
}

export function AutomationControls() {
  const [valid, setValid] = useState(true);
  const [conditionPasses, setConditionPasses] = useState(true);
  const [failures, setFailures] = useState(1);
  const [retries, setRetries] = useState(2);
  const [idempotent, setIdempotent] = useState(true);
  const [approval, setApproval] = useState(true);
  const [exhausted, setExhausted] = useState<ExhaustedPolicy>("dead-letter");
  const [stepIndex, setStepIndex] = useState(0);
  const result = runAutomation(
    {
      valid,
      conditionPasses,
      apiFailuresBeforeSuccess: failures,
      maxRetries: retries,
      idempotent,
      requiresApproval: approval,
      onExhausted: exhausted,
    },
    1,
  );

  return (
    <form
      className="mt-6 max-w-2xl border border-line p-5"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-base font-semibold">Step through a trace</h3>
        <StatusChip>Synthetic</StatusChip>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">
        These fields call the published workflow model. The table and the
        written trace below stay the worked examples.
      </p>
      <div className="mt-4 grid gap-3 text-sm">
        <label className="inline-flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            checked={valid}
            onChange={(event) => setValid(event.target.checked)}
          />
          Event passes validation
        </label>
        <label className="inline-flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            checked={conditionPasses}
            onChange={(event) => setConditionPasses(event.target.checked)}
          />
          Condition passes
        </label>
        <label className="inline-flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            checked={idempotent}
            onChange={(event) => setIdempotent(event.target.checked)}
          />
          Action is idempotent
        </label>
        <label className="inline-flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            checked={approval}
            onChange={(event) => setApproval(event.target.checked)}
          />
          Requires approval
        </label>
        <label>
          API failures before success
          <input
            className={field}
            type="number"
            min={0}
            step={1}
            value={failures}
            onChange={(event) => setFailures(Number(event.target.value))}
          />
        </label>
        <label>
          Retry bound
          <input
            className={field}
            type="number"
            min={0}
            step={1}
            value={retries}
            onChange={(event) => setRetries(Number(event.target.value))}
          />
        </label>
        <label>
          When retries run out
          <select
            className={field}
            value={exhausted}
            onChange={(event) =>
              setExhausted(event.target.value as ExhaustedPolicy)
            }
          >
            <option value="dead-letter">Dead letter</option>
            <option value="drop">Drop</option>
          </select>
        </label>
      </div>
      {result.ok ? (
        <div className="mt-4">
          <p className="text-sm">
            Status: <span className="font-mono">{result.status}</span>
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              className="inline-flex min-h-11 items-center border border-line px-3 text-sm"
              onClick={() =>
                setStepIndex((current) => Math.max(0, current - 1))
              }
            >
              Previous step
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center border border-line px-3 text-sm"
              onClick={() =>
                setStepIndex((current) =>
                  Math.min(result.steps.length - 1, current + 1),
                )
              }
            >
              Next step
            </button>
          </div>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
            {result.steps.map((step, position) => {
              const current =
                position === Math.min(stepIndex, result.steps.length - 1);
              return (
                <li
                  key={`${step.node}-${step.outcome}`}
                  aria-current={current ? "step" : undefined}
                  className={
                    current ? "bg-header px-2 py-1 text-header-text" : ""
                  }
                >
                  <span className="font-medium">{step.node}.</span>{" "}
                  {step.outcome}
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted">{result.reason}</p>
      )}
    </form>
  );
}
