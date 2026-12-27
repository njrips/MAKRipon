import { z } from "zod";
import {
  fieldError,
  type FieldSpec,
  type LabValue,
  type ValuesOf,
} from "@/lib/labs/state";

export const maxLabReportBytes = 64 * 1024;

const reportSchema = z.object({
  synthetic: z.literal(true),
  lab: z.string().max(200),
  inputs: z.record(z.string(), z.union([z.string().max(40), z.boolean()])),
});

export type LabImport<S extends Record<string, FieldSpec>> =
  { ok: true; values: ValuesOf<S> } | { ok: false; error: string };

/** Restore only validated inputs. Stored results are recalculated by the lab. */
export function parseLabReport<S extends Record<string, FieldSpec>>(
  text: string,
  title: string,
  spec: S,
): LabImport<S> {
  if (new TextEncoder().encode(text).length > maxLabReportBytes) {
    return { ok: false, error: "The report is larger than 64 KB." };
  }
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: "The file is not a readable JSON report." };
  }
  const parsed = reportSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Choose a synthetic report downloaded from this lab.",
    };
  }
  if (parsed.data.lab !== title) {
    return {
      ok: false,
      error: `This report belongs to a different lab. Choose a report for “${title}”.`,
    };
  }
  const inputs = parsed.data.inputs;
  const keys = Object.keys(spec);
  if (
    Object.keys(inputs).length !== keys.length ||
    keys.some((key) => !Object.hasOwn(inputs, key))
  ) {
    return {
      ok: false,
      error: "The report inputs do not match the fields in this lab.",
    };
  }
  const values: Record<string, LabValue> = {};
  for (const [key, field] of Object.entries(spec)) {
    const value = inputs[key];
    const error = fieldError(field, value);
    if (error) return { ok: false, error };
    values[key] = value;
  }
  return { ok: true, values: values as ValuesOf<S> };
}

export type LabHistory<S extends Record<string, FieldSpec>> = {
  past: ValuesOf<S>[];
  future: ValuesOf<S>[];
};

export function sameLabValues<S extends Record<string, FieldSpec>>(
  spec: S,
  a: ValuesOf<S>,
  b: ValuesOf<S>,
): boolean {
  return Object.keys(spec).every(
    (key) =>
      (a as Record<string, LabValue>)[key] ===
      (b as Record<string, LabValue>)[key],
  );
}

export function recordLabChange<S extends Record<string, FieldSpec>>(
  history: LabHistory<S>,
  previous: ValuesOf<S>,
): LabHistory<S> {
  return {
    past: [...history.past.slice(-49), previous],
    future: [],
  };
}

function csvCell(value: string): string {
  // Prevent spreadsheet applications from interpreting text as a formula.
  const numeric = /^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value);
  const safe =
    !numeric && (/^[\s]*[=+\-@]/.test(value) || /^[\t\r\n]/.test(value))
      ? `'${value}`
      : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

export function labCsv<S extends Record<string, FieldSpec>>(
  title: string,
  spec: S,
  values: ValuesOf<S>,
  report: unknown,
): string {
  const rows: string[][] = [
    ["Type", "Name", "Value"],
    ["Notice", "Data", "Synthetic educational model"],
    ["Notice", "Lab", title],
  ];
  for (const [key, field] of Object.entries(spec)) {
    const value = (values as Record<string, LabValue>)[key];
    rows.push([
      "Input",
      field.label,
      field.type === "choice"
        ? (field.choices.find((choice) => choice.value === value)?.label ??
          String(value))
        : typeof value === "boolean"
          ? value
            ? "Yes"
            : "No"
          : value,
    ]);
  }
  if (report && typeof report === "object") {
    for (const [key, value] of Object.entries(report)) {
      if (key === "ok") continue;
      if (
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean"
      ) {
        rows.push([
          "Result",
          key.replace(/([a-z0-9])([A-Z])/g, "$1 $2"),
          String(value),
        ]);
      }
    }
  }
  return `${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}\r\n`;
}
