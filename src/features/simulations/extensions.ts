import { z } from "zod";
import {
  runCapacity,
  type CapacityInput,
} from "@/features/simulations/architecture/capacity";
import {
  runAutomation,
  type AutomationInput,
} from "@/features/simulations/automation/trace";
import {
  plannedSampleSizePerArm,
  type ProportionResult,
  type SampleSizeInput,
} from "@/features/simulations/experimentation/proportions";

const burstSchema = z.object({
  factor: z.number().finite().min(1).max(10),
  duration: z.number().int().min(1).max(120),
});

/** A temporary burst followed by normal traffic, starting from an empty queue. */
export function simulateBurst(
  input: CapacityInput,
  factor: number,
  duration: number,
) {
  const settings = burstSchema.safeParse({ factor, duration });
  if (!settings.success) return null;
  const normal = runCapacity(input, 1);
  const burst = runCapacity(
    { ...input, arrivalsPerSecond: input.arrivalsPerSecond * factor },
    1,
  );
  if (!normal.ok || !burst.ok) return null;

  const queued = input.mode === "queue";
  const capacity = normal.capacityPerSecond;
  const peak = burst.backlogGrowthPerSecond * duration;
  const drainRate = capacity - normal.originArrivalsPerSecond;
  let recovery: number | null = 0;
  if (queued && peak > 0) {
    recovery = drainRate > 0 ? peak / drainRate : null;
  }

  const end = Math.max(
    duration * 3,
    recovery !== null ? duration + recovery : duration * 3,
  );
  const burstRejected = burst.rejectedPerSecond * duration;
  const burstProcessed = Math.min(
    burst.originArrivalsPerSecond * duration,
    capacity * duration,
  );
  const burstCached =
    (input.arrivalsPerSecond * factor - burst.originArrivalsPerSecond) *
    duration;

  const burstGrowth = burst.backlogGrowthPerSecond;
  const burstRejectionRate = burst.rejectedPerSecond;
  const normalRejectionRate = normal.rejectedPerSecond;

  function at(time: number) {
    if (time <= duration) {
      return {
        time,
        queue: burstGrowth * time,
        rejected: burstRejectionRate * time,
      };
    }
    const after = time - duration;
    return {
      time,
      queue: queued ? Math.max(0, peak - drainRate * after) : 0,
      rejected: burstRejected + normalRejectionRate * after,
    };
  }

  const points = [at(0), at(duration)];
  if (recovery !== null && recovery > 0) {
    points.push(at(duration + recovery));
  }
  points.push(at(end));

  return {
    synthetic: true as const,
    end,
    peak,
    recovery,
    points,
    at,
    burstCached,
    burstProcessed,
    burstRejected,
    burstArrivals: input.arrivalsPerSecond * factor * duration,
  };
}

export function experimentInterval(result: ProportionResult) {
  if (result.sampleRatioMismatch || result.decision === "withheld") return null;
  const low = Math.min(0, result.intervalLow, result.absoluteDifference);
  const high = Math.max(0, result.intervalHigh, result.absoluteDifference);
  const span = high - low || 0.02;
  const padding = span * 0.08;
  const min = low - padding;
  const max = high + padding;
  const position = (value: number) => ((value - min) / (max - min)) * 100;
  return {
    min,
    max,
    low: result.intervalLow,
    high: result.intervalHigh,
    estimate: result.absoluteDifference,
    positions: {
      low: position(result.intervalLow),
      high: position(result.intervalHigh),
      estimate: position(result.absoluteDifference),
      zero: position(0),
    },
    descriptive: result.decision === "below-planned-size",
  };
}

const trafficSchema = z.object({
  daily: z.number().finite().min(1).max(100000000),
  allocation: z.number().finite().gt(0).lte(1),
});

export function planningDuration(
  design: SampleSizeInput,
  daily: number,
  allocation: number,
) {
  const settings = trafficSchema.safeParse({ daily, allocation });
  const plan = plannedSampleSizePerArm(design);
  if (!settings.success || !plan.ok) return null;
  return [0.5, 1, 1.5, 2].flatMap((factor) => {
    const difference = design.detectableDifference * factor;
    const result = plannedSampleSizePerArm({
      ...design,
      detectableDifference: difference,
    });
    if (!result.ok) return [];
    const total = result.perArm * 2;
    const enrolled = daily * allocation;
    // Each arm receives half of the enrolled visitors.
    const days = Math.ceil(result.perArm / (enrolled / 2));
    return [{ factor, difference, total, enrolled, days }];
  });
}

const retrySchema = z.object({
  base: z.number().finite().min(0.1).max(60),
  cap: z.number().finite().min(0.1).max(3600),
});

/** Illustrative capped exponential delays between actual synthetic attempts. */
export function retrySchedule(
  input: AutomationInput,
  base: number,
  cap: number,
) {
  const settings = retrySchema.safeParse({ base, cap });
  const trace = runAutomation(input, 1);
  if (!settings.success || !trace.ok) return null;
  let elapsed = 0;
  const rows = [];
  for (let attempt = 2; attempt <= trace.attempts; attempt += 1) {
    const delay = Math.min(cap, base * 2 ** (attempt - 2));
    elapsed += delay;
    rows.push({ attempt, delay, elapsed, capped: delay === cap });
  }
  return { rows, total: elapsed, attempts: trace.attempts };
}
