import { describe, expect, it } from "vitest";
import {
  capacityExamples,
  runCapacity,
} from "@/features/simulations/architecture/capacity";

const base = capacityExamples[0].input;

describe("runCapacity", () => {
  it("keeps a queue stable when workers can match demand", () => {
    const result = runCapacity(base);
    expect(result).toMatchObject({
      ok: true,
      throughputPerSecond: 10,
      backlogGrowthPerSecond: 0,
      rejectedPerSecond: 0,
      stable: true,
    });
  });

  it("grows a queue when demand exceeds capacity", () => {
    const result = runCapacity(capacityExamples[1].input);
    expect(result).toMatchObject({
      ok: true,
      throughputPerSecond: 4,
      backlogGrowthPerSecond: 6,
      rejectedPerSecond: 0,
      stable: false,
    });
  });

  it("rejects excess demand when the service is synchronous", () => {
    const result = runCapacity(capacityExamples[2].input);
    expect(result).toMatchObject({
      ok: true,
      throughputPerSecond: 4,
      backlogGrowthPerSecond: 0,
      rejectedPerSecond: 6,
      stable: false,
    });
  });

  it("treats exact capacity as stable", () => {
    const result = runCapacity({
      ...base,
      arrivalsPerSecond: 12,
      servicePerWorkerPerSecond: 6,
      workers: 2,
    });
    expect(result).toMatchObject({
      ok: true,
      stable: true,
      throughputPerSecond: 12,
    });
  });

  it("lets a cache reduce origin demand", () => {
    const result = runCapacity(capacityExamples[3].input);
    expect(result).toMatchObject({
      ok: true,
      originArrivalsPerSecond: 5,
      throughputPerSecond: 5,
      stable: true,
    });
  });

  it("ignores the seed because the model is not random", () => {
    expect(runCapacity(base, 1)).toEqual(runCapacity(base, 99));
  });

  it("rejects invalid inputs", () => {
    expect(runCapacity({ ...base, workers: 0 }).ok).toBe(false);
    expect(runCapacity({ ...base, cacheHitRate: 1.2 }).ok).toBe(false);
    expect(runCapacity({ ...base, arrivalsPerSecond: -1 }).ok).toBe(false);
    expect(runCapacity(base, Number.NaN).ok).toBe(false);
  });
});
