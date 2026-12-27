"use client";

import { useId, useState, type ReactNode } from "react";
import type { CapacityInput } from "@/features/simulations/architecture/capacity";
import type { AutomationInput } from "@/features/simulations/automation/trace";
import {
  experimentInterval,
  planningDuration,
  retrySchedule,
  simulateBurst,
} from "@/features/simulations/extensions";
import type {
  ProportionResult,
  SampleSizeInput,
} from "@/features/simulations/experimentation/proportions";
import { formatNumber, numericValue } from "@/lib/labs/state";

function Extension({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <details className="mt-5 rounded-xl border border-line/60 p-3">
      <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold">
        {title}
      </summary>
      <div className="mt-2 min-w-0">{children}</div>
    </details>
  );
}

function Field({
  label,
  value,
  onChange,
  min,
  max,
  step = "any",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  step?: string;
}) {
  const id = useId();
  const n = numericValue(value);
  const invalid =
    !Number.isFinite(n) ||
    n < min ||
    n > max ||
    (step === "1" && !Number.isInteger(n));
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm">
        {label}
      </label>
      <input
        id={id}
        className="lab-input"
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-invalid={invalid || undefined}
        aria-describedby={`${id}-range`}
        onChange={(event) => onChange(event.target.value)}
      />
      <p id={`${id}-range`} className="mt-1 text-xs text-muted">
        {formatNumber(min)} to {formatNumber(max)}
        {step === "1" ? ", whole numbers" : ""}
      </p>
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-6 text-muted">{children}</p>;
}

export function BurstExplorer({ input }: { input: CapacityInput }) {
  const id = useId();
  const [factor, setFactor] = useState("2");
  const [duration, setDuration] = useState("10");
  const [fraction, setFraction] = useState(0);
  const result = simulateBurst(
    input,
    numericValue(factor),
    numericValue(duration),
  );
  const queued = input.mode === "queue";
  const time = result ? result.end * fraction : 0;
  const current = result?.at(time);
  const values =
    result?.points.map((point) => (queued ? point.queue : point.rejected)) ??
    [];
  const max = Math.max(1, ...values);
  const x = (t: number) => 12 + (result ? (t / result.end) * 576 : 0);
  const y = (value: number) => 168 - (value / max) * 150;

  return (
    <Extension title="Explore a temporary traffic burst">
      <Note>
        Synthetic data. Traffic rises for a short time and then returns to the
        current arrivals. The simulation starts empty. These extra controls are
        temporary and are not included in scenario links or reports.
      </Note>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field
          label="Burst traffic multiplier"
          value={factor}
          onChange={setFactor}
          min={1}
          max={10}
        />
        <Field
          label="Burst duration in seconds"
          value={duration}
          onChange={setDuration}
          min={1}
          max={120}
          step="1"
        />
      </div>
      {result && current ? (
        <>
          <p className="mt-4 text-sm leading-6" aria-live="polite">
            {queued
              ? result.peak === 0
                ? "The workers keep up with this burst, so no queue forms."
                : `Peak queue: ${formatNumber(result.peak)} requests. ${
                    result.recovery === null
                      ? "Normal traffic leaves no spare capacity, so the queue does not clear."
                      : `The queue clears ${formatNumber(result.recovery)} seconds after the burst ends.`
                  }`
              : `During the burst, ${formatNumber(result.burstRejected)} requests are rejected. Synchronous mode keeps no queue.`}
          </p>
          <figure className="mt-4">
            <figcaption className="mb-2 text-sm font-semibold">
              Synthetic{" "}
              {queued ? "queue length" : "cumulative rejected requests"}
            </figcaption>
            <p className="font-mono text-xs text-muted">
              Vertical scale: 0 to {formatNumber(max)} requests
            </p>
            <svg
              viewBox="0 0 600 180"
              className="w-full text-accent"
              aria-hidden="true"
            >
              <rect
                x={x(0)}
                y={18}
                width={x(numericValue(duration)) - x(0)}
                height={150}
                fill="var(--accent)"
                opacity={0.12}
              />
              <line x1={12} x2={588} y1={168} y2={168} stroke="var(--muted)" />
              <polyline
                points={result.points
                  .map(
                    (point) =>
                      `${x(point.time)},${y(queued ? point.queue : point.rejected)}`,
                  )
                  .join(" ")}
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={x(time)}
                x2={x(time)}
                y1={18}
                y2={168}
                stroke="var(--ink)"
                strokeDasharray="4 4"
              />
              <circle
                cx={x(time)}
                cy={y(queued ? current.queue : current.rejected)}
                r={5}
                fill="var(--ink)"
              />
            </svg>
            <div className="flex justify-between font-mono text-xs text-muted">
              <span>0 s</span>
              <span>{formatNumber(result.end)} s</span>
            </div>
            <p className="mt-1 text-xs text-muted">
              The shaded area marks the burst.
            </p>
          </figure>
          <label htmlFor={id} className="mt-4 block text-sm">
            Inspect a point in time
          </label>
          <input
            id={id}
            type="range"
            min={0}
            max={100}
            step={1}
            value={Math.round(fraction * 100)}
            aria-valuetext={`${formatNumber(time)} seconds`}
            onChange={(event) => setFraction(Number(event.target.value) / 100)}
            className="min-h-11 w-full accent-[var(--accent)]"
          />
          <p className="text-sm">
            At {formatNumber(time)} s:{" "}
            {queued
              ? `${formatNumber(current.queue)} requests queued.`
              : `${formatNumber(current.rejected)} requests rejected.`}
          </p>
          <div
            className="mt-4 overflow-x-auto"
            role="region"
            aria-label="Burst timeline values"
            tabIndex={0}
          >
            <table className="lab-table">
              <caption>Synthetic burst timeline</caption>
              <thead>
                <tr>
                  <th scope="col">Time</th>
                  <th scope="col">{queued ? "Queued" : "Rejected so far"}</th>
                </tr>
              </thead>
              <tbody>
                {result.points
                  .filter(
                    (point, index, all) =>
                      index === 0 || point.time !== all[index - 1]!.time,
                  )
                  .map((point) => (
                    <tr key={point.time}>
                      <th scope="row">{formatNumber(point.time)} s</th>
                      <td>
                        {formatNumber(queued ? point.queue : point.rejected)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-muted">
            During the burst, {formatNumber(result.burstArrivals)} requests
            arrive: {formatNumber(result.burstCached)} are served by the cache,{" "}
            {formatNumber(result.burstProcessed)} by workers, and the rest are{" "}
            {queued ? "queued" : "rejected"}.
          </p>
        </>
      ) : (
        <p role="status" className="mt-3 text-sm">
          Enter burst settings within the ranges shown.
        </p>
      )}
    </Extension>
  );
}

export function IntervalPlot({ result }: { result: ProportionResult }) {
  const interval = experimentInterval(result);
  if (!interval) return null;
  const p = interval.positions;
  return (
    <figure className="mt-5 rounded-xl border border-line/60 bg-paper p-4">
      <figcaption className="text-sm font-semibold">
        Synthetic 95% confidence interval
        {interval.descriptive ? " (descriptive)" : ""}
      </figcaption>
      <div className="relative mx-2 mt-5 h-14" aria-hidden="true">
        <div className="absolute inset-x-0 top-1/2 border-t border-line" />
        <div
          className="absolute inset-y-0 border-l-2 border-dashed border-ink"
          style={{ left: `${p.zero}%` }}
        />
        <div
          className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-accent"
          style={{
            left: `${p.low}%`,
            width: `${Math.max(0, p.high - p.low)}%`,
          }}
        />
        {[p.low, p.high].map((position, index) => (
          <div
            key={index}
            className="absolute top-1/2 h-5 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-accent"
            style={{ left: `${position}%` }}
          />
        ))}
        <div
          className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-ink"
          style={{ left: `${p.estimate}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between gap-2 font-mono text-xs text-muted">
        <span>{formatNumber(interval.min * 100)}</span>
        <span>{formatNumber(interval.max * 100)}</span>
      </div>
      <p className="mt-3 text-sm leading-6">
        Difference: {formatNumber(interval.estimate * 100)} percentage points.
        Interval: {formatNumber(interval.low * 100)} to{" "}
        {formatNumber(interval.high * 100)}.{" "}
        {result.intervalIncludesZero
          ? "The interval includes zero."
          : "The interval does not include zero."}
      </p>
      <p className="mt-1 text-xs leading-5 text-muted">
        The dot is the observed difference. The dashed line is zero. The axis is
        in percentage points. This unadjusted 95% interval is separate from the
        adjusted comparison threshold.
      </p>
    </figure>
  );
}

export function DurationPlanner({ design }: { design: SampleSizeInput }) {
  const [daily, setDaily] = useState("1000");
  const [allocation, setAllocation] = useState("100");
  const rows = planningDuration(
    design,
    numericValue(daily),
    numericValue(allocation) / 100,
  );
  return (
    <Extension title="Estimate experiment duration">
      <Note>
        Synthetic data. Enrolled visitors are split equally between two arms.
        The rows change the size of the detectable difference. These extra
        controls are temporary and are not included in scenario links or
        reports.
      </Note>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field
          label="Eligible visitors per day"
          value={daily}
          onChange={setDaily}
          min={1}
          max={100000000}
        />
        <Field
          label="Visitors enrolled (%)"
          value={allocation}
          onChange={setAllocation}
          min={1}
          max={100}
        />
      </div>
      {rows ? (
        <div
          className="mt-4 overflow-x-auto"
          role="region"
          aria-label="Experiment duration estimates"
          tabIndex={0}
        >
          <table className="lab-table">
            <caption>Synthetic duration by detectable difference</caption>
            <thead>
              <tr>
                <th scope="col">Difference</th>
                <th scope="col">Total visitors</th>
                <th scope="col">Days</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.factor}>
                  <th scope="row">
                    {formatNumber(row.difference * 100, 4)} points
                    {row.factor === 1 ? " (current)" : ""}
                  </th>
                  <td>{formatNumber(row.total, 0)}</td>
                  <td>{formatNumber(row.days, 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs leading-5 text-muted">
            Durations are rounded up to whole days. Alternatives that would put
            the variant rate outside 0 to 1 are omitted.
          </p>
        </div>
      ) : (
        <p role="status" className="mt-3 text-sm">
          Enter traffic settings within the ranges shown.
        </p>
      )}
    </Extension>
  );
}

export function RetryTimeline({ input }: { input: AutomationInput }) {
  const [base, setBase] = useState("1");
  const [cap, setCap] = useState("30");
  const result = retrySchedule(input, numericValue(base), numericValue(cap));
  const max = result ? Math.max(0, ...result.rows.map((row) => row.delay)) : 0;
  return (
    <Extension title="Explore retry delays">
      <Note>
        Synthetic data. This illustration adds a capped exponential delay before
        each retry in the current trace. Request and approval times are
        excluded. These extra controls are temporary and are not included in
        scenario links or reports.
      </Note>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field
          label="Initial delay in seconds"
          value={base}
          onChange={setBase}
          min={0.1}
          max={60}
        />
        <Field
          label="Maximum delay in seconds"
          value={cap}
          onChange={setCap}
          min={0.1}
          max={3600}
        />
      </div>
      {result ? (
        result.rows.length === 0 ? (
          <p className="mt-4 text-sm">
            This trace makes no retries, so there is no retry delay.
          </p>
        ) : (
          <>
            <p className="mt-4 text-sm" aria-live="polite">
              Total retry delay: {formatNumber(result.total)} seconds across{" "}
              {result.rows.length}{" "}
              {result.rows.length === 1 ? "retry" : "retries"}.
            </p>
            <ol className="mt-3 max-h-96 space-y-3 overflow-y-auto pr-1">
              {result.rows.map((row) => (
                <li key={row.attempt}>
                  <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <span>Before attempt {row.attempt}</span>
                    <span className="font-mono">
                      {formatNumber(row.delay)} s{row.capped ? " (limit)" : ""}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-1 h-2.5 overflow-hidden rounded-full border border-line/50 bg-paper"
                  >
                    <div
                      className="lab-bar h-full rounded-full bg-accent"
                      style={{
                        width: `${max > 0 ? (row.delay / max) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </>
        )
      ) : (
        <p role="status" className="mt-3 text-sm">
          Enter delay settings within the ranges shown.
        </p>
      )}
    </Extension>
  );
}
