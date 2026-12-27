export type ServiceMode = "sync" | "queue";

export type CapacityInput = {
  arrivalsPerSecond: number;
  servicePerWorkerPerSecond: number;
  workers: number;
  cacheHitRate: number;
  mode: ServiceMode;
};

export type CapacityResult = {
  ok: true;
  originArrivalsPerSecond: number;
  capacityPerSecond: number;
  throughputPerSecond: number;
  backlogGrowthPerSecond: number;
  rejectedPerSecond: number;
  stable: boolean;
  assumptions: string[];
};

export type CapacityFailure = {
  ok: false;
  reason: string;
};

const assumptions = [
  "Arrivals and service rates are constant.",
  "Workers serve independently at one fixed rate.",
  "Cache hits never reach the workers.",
  "This is a synthetic model, not a measured production system.",
];

function invalid(input: CapacityInput, seed: number): string | null {
  if (!Number.isFinite(seed)) return "Seed must be a finite number.";
  if (
    !Number.isFinite(input.arrivalsPerSecond) ||
    input.arrivalsPerSecond < 0
  ) {
    return "Arrivals per second must be zero or greater.";
  }
  if (
    !Number.isFinite(input.servicePerWorkerPerSecond) ||
    input.servicePerWorkerPerSecond < 0
  ) {
    return "Service per worker must be zero or greater.";
  }
  if (!Number.isInteger(input.workers) || input.workers < 1) {
    return "Worker count must be a whole number of at least 1.";
  }
  if (
    !Number.isFinite(input.cacheHitRate) ||
    input.cacheHitRate < 0 ||
    input.cacheHitRate > 1
  ) {
    return "Cache hit rate must be between 0 and 1.";
  }
  return null;
}

export function runCapacity(
  input: CapacityInput,
  seed = 0,
): CapacityResult | CapacityFailure {
  const reason = invalid(input, seed);
  if (reason) return { ok: false, reason };

  const originArrivalsPerSecond =
    input.arrivalsPerSecond * (1 - input.cacheHitRate);
  const capacityPerSecond = input.workers * input.servicePerWorkerPerSecond;
  const throughputPerSecond = Math.min(
    originArrivalsPerSecond,
    capacityPerSecond,
  );
  const excess = Math.max(0, originArrivalsPerSecond - capacityPerSecond);
  const queued = input.mode === "queue";

  return {
    ok: true,
    originArrivalsPerSecond,
    capacityPerSecond,
    throughputPerSecond,
    backlogGrowthPerSecond: queued ? excess : 0,
    rejectedPerSecond: queued ? 0 : excess,
    stable: excess === 0,
    assumptions: [
      ...assumptions,
      queued
        ? "Demand above capacity waits in a queue and is not discarded."
        : "Demand above capacity is rejected immediately.",
    ],
  };
}

export const capacityExamples: { title: string; input: CapacityInput }[] = [
  {
    title: "Queue keeps up",
    input: {
      arrivalsPerSecond: 10,
      servicePerWorkerPerSecond: 12,
      workers: 1,
      cacheHitRate: 0,
      mode: "queue",
    },
  },
  {
    title: "Queue falls behind",
    input: {
      arrivalsPerSecond: 10,
      servicePerWorkerPerSecond: 4,
      workers: 1,
      cacheHitRate: 0,
      mode: "queue",
    },
  },
  {
    title: "Synchronous service sheds load",
    input: {
      arrivalsPerSecond: 10,
      servicePerWorkerPerSecond: 4,
      workers: 1,
      cacheHitRate: 0,
      mode: "sync",
    },
  },
  {
    title: "Cache cuts origin demand",
    input: {
      arrivalsPerSecond: 10,
      servicePerWorkerPerSecond: 6,
      workers: 1,
      cacheHitRate: 0.5,
      mode: "queue",
    },
  },
];

/** Minimum worker count for the same synthetic demand and service rate. */
export function minimumWorkers(input: CapacityInput): number | null {
  const result = runCapacity(input, 1);
  if (!result.ok) return null;
  if (result.originArrivalsPerSecond === 0) return 1;
  if (input.servicePerWorkerPerSecond === 0) return null;
  let workers = Math.max(
    1,
    Math.ceil(result.originArrivalsPerSecond / input.servicePerWorkerPerSecond),
  );
  if (
    workers * input.servicePerWorkerPerSecond <
    result.originArrivalsPerSecond
  )
    workers += 1;
  if (
    workers > 1 &&
    (workers - 1) * input.servicePerWorkerPerSecond >=
      result.originArrivalsPerSecond
  )
    workers -= 1;
  return workers;
}

export function capacitySensitivity(input: CapacityInput) {
  return [0.5, 1, 1.5, 2, 3].flatMap((factor) => {
    const scenario = {
      ...input,
      arrivalsPerSecond: input.arrivalsPerSecond * factor,
    };
    const result = runCapacity(scenario, 1);
    return result.ok
      ? [{ factor, scenario, result, workers: minimumWorkers(scenario) }]
      : [];
  });
}
