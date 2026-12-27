import { z } from "zod";

export type LabValue = string | boolean;
export type LabValues = Record<string, LabValue>;

export type NumberSpec = {
  type: "number";
  initial: string;
  label: string;
  min: number;
  max: number;
  step?: string;
  integer?: boolean;
};

export type BooleanSpec = { type: "boolean"; initial: boolean; label: string };

export type FieldSpec =
  | NumberSpec
  | BooleanSpec
  | {
      type: "choice";
      initial: string;
      label: string;
      choices: readonly { value: string; label: string }[];
    };

export type LabSpec<T extends LabValues> = { [K in keyof T]: FieldSpec };

const number = (
  label: string,
  initial: number,
  min: number,
  max: number,
  options: { integer?: boolean; step?: string } = {},
): NumberSpec => ({
  type: "number",
  label,
  initial: String(initial),
  min,
  max,
  ...options,
});

const bool = (label: string, initial: boolean): BooleanSpec => ({
  type: "boolean",
  label,
  initial,
});

export const architectureSpec = {
  arrivals: number("Arrivals per second", 10, 0, 1000000),
  service: number("Service per worker", 12, 0, 1000000),
  workers: number("Workers", 1, 1, 1000, { integer: true, step: "1" }),
  cache: number("Cache hit rate (0 to 1)", 0, 0, 1, { step: "0.1" }),
  mode: {
    type: "choice",
    label: "Mode",
    initial: "queue",
    choices: [
      { value: "queue", label: "Queue" },
      { value: "sync", label: "Synchronous" },
    ],
  },
} satisfies Record<string, FieldSpec>;

export const planningSpec = {
  baseline: number("Baseline rate", 0.1, 0, 1, { step: "0.01" }),
  difference: number("Detectable difference", 0.02, -1, 1, { step: "0.01" }),
} satisfies Record<string, FieldSpec>;

export const experimentSpec = {
  controlVisitors: number("Control visitors", 4000, 1, 10000000, {
    integer: true,
    step: "1",
  }),
  controlConversions: number("Control conversions", 400, 0, 10000000, {
    integer: true,
    step: "1",
  }),
  variantVisitors: number("Variant visitors", 4000, 1, 10000000, {
    integer: true,
    step: "1",
  }),
  variantConversions: number("Variant conversions", 500, 0, 10000000, {
    integer: true,
    step: "1",
  }),
  comparisons: number("Number of comparisons", 1, 1, 100, {
    integer: true,
    step: "1",
  }),
  peeked: bool("Result was read before the planned end", false),
} satisfies Record<string, FieldSpec>;

export const automationSpec = {
  valid: bool("Event passes validation", true),
  condition: bool("Condition passes", true),
  idempotent: bool("Action is idempotent", true),
  approval: bool("Requires approval", true),
  failures: number("API failures before success", 1, 0, 50, {
    integer: true,
    step: "1",
  }),
  retries: number("Retry bound", 2, 0, 20, { integer: true, step: "1" }),
  exhausted: {
    type: "choice",
    label: "When retries run out",
    initial: "dead-letter",
    choices: [
      { value: "dead-letter", label: "Dead letter" },
      { value: "drop", label: "Drop" },
    ],
  },
} satisfies Record<string, FieldSpec>;

export type ValuesOf<S extends Record<string, FieldSpec>> = {
  [K in keyof S]: S[K] extends { type: "boolean" } ? boolean : string;
};

const rawSchema = z.string().max(40);

export function numericValue(value: LabValue): number {
  if (typeof value !== "string") return Number.NaN;
  const text = value.trim();
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(text)) {
    return Number.NaN;
  }
  return Number(text);
}

export function fieldError(spec: FieldSpec, value: LabValue): string | null {
  if (spec.type === "boolean") {
    return typeof value === "boolean" ? null : `${spec.label} is invalid.`;
  }
  if (spec.type === "choice") {
    return spec.choices.some((choice) => choice.value === value)
      ? null
      : `${spec.label} is invalid.`;
  }
  const n = numericValue(value);
  if (
    !Number.isFinite(n) ||
    n < spec.min ||
    n > spec.max ||
    (spec.integer && !Number.isInteger(n))
  ) {
    return `${spec.label} must be ${spec.integer ? "a whole number" : "a number"} from ${spec.min.toLocaleString("en-US")} to ${spec.max.toLocaleString("en-US")}.`;
  }
  return null;
}

export function initialValues<S extends Record<string, FieldSpec>>(
  spec: S,
): ValuesOf<S> {
  return Object.fromEntries(
    Object.entries(spec).map(([key, field]) => [key, field.initial]),
  ) as ValuesOf<S>;
}

export function parseLab<S extends Record<string, FieldSpec>>(
  search: string,
  namespace: string,
  spec: S,
): { values: ValuesOf<S>; invalidLink: boolean } {
  const params = new URLSearchParams(search);
  const values = { ...initialValues(spec) } as Record<string, LabValue>;
  let invalidLink = false;
  for (const [key, field] of Object.entries(spec)) {
    const entries = params.getAll(`${namespace}.${key}`);
    if (entries.length === 0) continue;
    const parsed = rawSchema.safeParse(entries[0]);
    if (entries.length !== 1 || !parsed.success) {
      invalidLink = true;
      continue;
    }
    if (field.type === "boolean") {
      if (parsed.data === "true" || parsed.data === "false") {
        values[key] = parsed.data === "true";
      } else invalidLink = true;
    } else if (field.type === "choice") {
      if (fieldError(field, parsed.data)) invalidLink = true;
      else values[key] = parsed.data;
    } else {
      // Keep an empty or unfinished numeric entry while the visitor edits it.
      values[key] = parsed.data;
    }
  }
  return { values: values as ValuesOf<S>, invalidLink };
}

export function serializeLab<S extends Record<string, FieldSpec>>(
  search: string,
  namespace: string,
  spec: S,
  values: ValuesOf<S>,
): string {
  const params = new URLSearchParams(search);
  for (const [key, field] of Object.entries(spec)) {
    const name = `${namespace}.${key}`;
    params.delete(name);
    const value = (values as Record<string, LabValue>)[key];
    if (value !== field.initial) params.set(name, String(value));
  }
  return params.toString();
}

export function labErrors<S extends Record<string, FieldSpec>>(
  spec: S,
  values: ValuesOf<S>,
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const [key, field] of Object.entries(spec)) {
    const error = fieldError(field, (values as Record<string, LabValue>)[key]);
    if (error) errors[key] = error;
  }
  return errors;
}

export function formatNumber(value: number, digits = 2) {
  if (!Number.isFinite(value)) return "—";
  return value.toLocaleString("en-US", { maximumFractionDigits: digits });
}
