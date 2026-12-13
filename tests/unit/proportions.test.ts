import { describe, expect, it } from "vitest";
import {
  compareProportions,
  perComparisonBar,
  plannedSampleSizePerArm,
  proportionDesign,
  proportionExamples,
} from "@/features/simulations/experimentation/proportions";

describe("plannedSampleSizePerArm", () => {
  it("rounds the 10% versus 12% plan up to 3843 per arm", () => {
    expect(plannedSampleSizePerArm(proportionDesign)).toEqual({
      ok: true,
      perArm: 3843,
    });
  });

  it("rejects a rate outside the open unit interval", () => {
    expect(
      plannedSampleSizePerArm({ controlRate: 0.9, detectableDifference: 0.2 }),
    ).toMatchObject({ ok: false });
  });
});

describe("compareProportions", () => {
  it("keeps a 1000-per-arm count below the plan", () => {
    const result = compareProportions(
      proportionExamples[0].input,
      proportionDesign,
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.absoluteDifference).toBeCloseTo(0.02);
    expect(result.relativeDifference).toBeCloseTo(0.2);
    expect(result.intervalLow).toBeCloseTo(-0.007411, 5);
    expect(result.intervalHigh).toBeCloseTo(0.047411, 5);
    expect(result.intervalIncludesZero).toBe(true);
    expect(result.practicalPoint).toBe(true);
    expect(result.sampleRatioChiSquare).toBe(0);
    expect(result.sampleRatioP).toBeCloseTo(1, 5);
    expect(result.sampleRatioMismatch).toBe(false);
    expect(result.z).toBeCloseTo(1.4293, 3);
    expect(result.twoSidedP).toBeCloseTo(0.1529, 3);
    expect(result.decision).toBe("below-planned-size");
    expect(result.plannedPerArm).toBe(3843);
  });

  it("refuses to interpret an uneven assignment", () => {
    const result = compareProportions(
      proportionExamples[2].input,
      proportionDesign,
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.sampleRatioChiSquare).toBeCloseTo(18.181818, 5);
    expect(result.sampleRatioP).toBeLessThan(0.001);
    expect(result.decision).toBe("sample-ratio-mismatch");
  });

  it("divides a 5% family-wise bar across the comparisons", () => {
    expect(perComparisonBar(5)).toEqual({ ok: true, bar: 0.01 });
    expect(perComparisonBar(0)).toMatchObject({ ok: false });
  });

  it("withholds a decision when the same counts are read early", () => {
    const result = compareProportions(
      proportionExamples[1].input,
      proportionDesign,
      4,
    );
    expect(result).toMatchObject({ ok: true, decision: "withheld" });
  });

  it("ignores the seed because the formula is not random", () => {
    const first = compareProportions(
      proportionExamples[0].input,
      proportionDesign,
      1,
    );
    const second = compareProportions(
      proportionExamples[0].input,
      proportionDesign,
      99,
    );
    expect(first).toEqual(second);
  });

  it("rejects a conversion count above the visitors", () => {
    expect(
      compareProportions(
        { ...proportionExamples[0].input, controlConversions: 1001 },
        proportionDesign,
      ),
    ).toMatchObject({ ok: false });
  });
});
