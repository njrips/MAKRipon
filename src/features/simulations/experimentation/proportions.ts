export const Z_TWO_SIDED_95 = 1.959963984540054;
export const Z_POWER_80 = 0.8416212335729143;
/** Chi-square alert used by published SRM checks. Stricter than 5% because the check is repeated. */
export const SAMPLE_RATIO_ALPHA = 0.001;
const FAMILY_WISE_ALPHA = 0.05;

export type SampleSizeInput = {
  controlRate: number;
  detectableDifference: number;
};

export type ProportionInput = {
  controlVisitors: number;
  controlConversions: number;
  variantVisitors: number;
  variantConversions: number;
  peeked: boolean;
};

export type ProportionDecision =
  | "withheld"
  | "below-planned-size"
  | "inside-planned-size"
  | "sample-ratio-mismatch";

export type ProportionResult = {
  ok: true;
  controlRate: number;
  variantRate: number;
  absoluteDifference: number;
  relativeDifference: number | null;
  intervalLow: number;
  intervalHigh: number;
  intervalIncludesZero: boolean;
  practicalPoint: boolean;
  z: number;
  twoSidedP: number;
  sampleRatioChiSquare: number;
  sampleRatioP: number;
  sampleRatioMismatch: boolean;
  plannedPerArm: number;
  decision: ProportionDecision;
  assumptions: string[];
};

export type ProportionFailure = {
  ok: false;
  reason: string;
};

const assumptions = [
  "Both arms are planned equal, and each visitor is counted once.",
  "The test is sized for a 5% two-sided false-positive rate and 80% power.",
  "The z test uses a pooled standard error. The 95% interval uses a separate, unpooled Wald standard error.",
  "Assignment is checked with a chi-square test against an equal split. A p-value under 0.001 is a sample-ratio mismatch, and the comparison is not interpreted.",
  "One p-value is one comparison.",
  "Reading the result early is not this test.",
  "This is a synthetic model, not a measured business result.",
];

function normalTail(z: number) {
  const sign = z < 0 ? -1 : 1;
  const coefficients = [
    1.061405429, -1.453152027, 1.421413741, -0.284496736, 0.254829592,
  ];
  const p = 0.3275911;
  const absolute = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + p * absolute);
  const polynomial = coefficients.reduce(
    (total, coefficient) => total * t + coefficient,
    0,
  );
  const erf = sign * (1 - polynomial * t * Math.exp(-absolute * absolute));
  return 0.5 * (1 + erf);
}

function rateInRange(value: number) {
  return Number.isFinite(value) && value > 0 && value < 1;
}

function wholeCount(value: number) {
  return Number.isInteger(value) && value >= 0;
}

export function plannedSampleSizePerArm(
  input: SampleSizeInput,
): { ok: true; perArm: number } | ProportionFailure {
  const variantRate = input.controlRate + input.detectableDifference;
  if (!rateInRange(input.controlRate) || !rateInRange(variantRate)) {
    return {
      ok: false,
      reason: "Both planned rates must be between 0 and 1.",
    };
  }
  if (input.detectableDifference === 0) {
    return { ok: false, reason: "The detectable difference must not be zero." };
  }

  const pooled = (input.controlRate + variantRate) / 2;
  const zSum = Z_TWO_SIDED_95 + Z_POWER_80;
  const perArm =
    (2 * pooled * (1 - pooled) * zSum * zSum) /
    (input.detectableDifference * input.detectableDifference);

  return { ok: true, perArm: Math.ceil(perArm) };
}

export function perComparisonBar(
  comparisons: number,
): { ok: true; bar: number } | ProportionFailure {
  if (!Number.isInteger(comparisons) || comparisons < 1) {
    return {
      ok: false,
      reason: "Comparison count must be a whole number of at least 1.",
    };
  }
  return { ok: true, bar: FAMILY_WISE_ALPHA / comparisons };
}

export function compareProportions(
  input: ProportionInput,
  design: SampleSizeInput,
  seed = 0,
): ProportionResult | ProportionFailure {
  if (!Number.isFinite(seed))
    return { ok: false, reason: "Seed must be a finite number." };

  const counts = [
    input.controlVisitors,
    input.controlConversions,
    input.variantVisitors,
    input.variantConversions,
  ];
  if (counts.some((count) => !wholeCount(count))) {
    return {
      ok: false,
      reason: "Visitor and conversion counts must be whole numbers.",
    };
  }
  if (
    input.controlConversions > input.controlVisitors ||
    input.variantConversions > input.variantVisitors ||
    input.controlVisitors < 1 ||
    input.variantVisitors < 1
  ) {
    return {
      ok: false,
      reason:
        "Each arm needs at least one visitor, and conversions cannot exceed visitors.",
    };
  }

  const planned = plannedSampleSizePerArm(design);
  if (!planned.ok) return planned;

  const controlRate = input.controlConversions / input.controlVisitors;
  const variantRate = input.variantConversions / input.variantVisitors;
  const absoluteDifference = variantRate - controlRate;
  const pooled =
    (input.controlConversions + input.variantConversions) /
    (input.controlVisitors + input.variantVisitors);
  const pooledError = Math.sqrt(
    pooled *
      (1 - pooled) *
      (1 / input.controlVisitors + 1 / input.variantVisitors),
  );
  const z = pooledError === 0 ? 0 : absoluteDifference / pooledError;
  const twoSidedP = Math.min(1, 2 * (1 - normalTail(Math.abs(z))));
  const intervalError = Math.sqrt(
    (controlRate * (1 - controlRate)) / input.controlVisitors +
      (variantRate * (1 - variantRate)) / input.variantVisitors,
  );
  const margin = Z_TWO_SIDED_95 * intervalError;
  const intervalLow = absoluteDifference - margin;
  const intervalHigh = absoluteDifference + margin;
  const expectedVisitors = (input.controlVisitors + input.variantVisitors) / 2;
  const sampleRatioChiSquare =
    (input.controlVisitors - expectedVisitors) ** 2 / expectedVisitors +
    (input.variantVisitors - expectedVisitors) ** 2 / expectedVisitors;
  const sampleRatioP = Math.min(
    1,
    2 * (1 - normalTail(Math.sqrt(sampleRatioChiSquare))),
  );
  const sampleRatioMismatch = sampleRatioP < SAMPLE_RATIO_ALPHA;
  const belowPlan =
    input.controlVisitors < planned.perArm ||
    input.variantVisitors < planned.perArm;
  // Rates are ratios of integers, so the difference can miss the bar by a binary rounding error.
  const practicalPoint =
    design.detectableDifference > 0
      ? absoluteDifference >= design.detectableDifference - 1e-9
      : absoluteDifference <= design.detectableDifference + 1e-9;

  return {
    ok: true,
    controlRate,
    variantRate,
    absoluteDifference,
    relativeDifference:
      controlRate === 0 ? null : absoluteDifference / controlRate,
    intervalLow,
    intervalHigh,
    intervalIncludesZero: intervalLow <= 0 && intervalHigh >= 0,
    practicalPoint,
    z,
    twoSidedP,
    sampleRatioChiSquare,
    sampleRatioP,
    sampleRatioMismatch,
    plannedPerArm: planned.perArm,
    decision: sampleRatioMismatch
      ? "sample-ratio-mismatch"
      : input.peeked
        ? "withheld"
        : belowPlan
          ? "below-planned-size"
          : "inside-planned-size",
    assumptions,
  };
}

export const proportionDesign: SampleSizeInput = {
  controlRate: 0.1,
  detectableDifference: 0.02,
};

export const proportionExamples: { title: string; input: ProportionInput }[] = [
  {
    title: "Short run, read at the end",
    input: {
      controlVisitors: 1000,
      controlConversions: 100,
      variantVisitors: 1000,
      variantConversions: 120,
      peeked: false,
    },
  },
  {
    title: "Same counts, read early",
    input: {
      controlVisitors: 1000,
      controlConversions: 100,
      variantVisitors: 1000,
      variantConversions: 120,
      peeked: true,
    },
  },
  {
    title: "Uneven assignment",
    input: {
      controlVisitors: 1000,
      controlConversions: 100,
      variantVisitors: 1200,
      variantConversions: 120,
      peeked: false,
    },
  },
];
