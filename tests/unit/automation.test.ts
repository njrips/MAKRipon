import { describe, expect, it } from "vitest";
import {
  automationExamples,
  runAutomation,
} from "@/features/simulations/automation/trace";

describe("runAutomation", () => {
  it("stops an invalid event before any API attempt", () => {
    const result = runAutomation(automationExamples[0].input);
    expect(result).toMatchObject({ ok: true, status: "rejected", attempts: 0 });
  });

  it("retries once and then waits for a person", () => {
    const result = runAutomation(automationExamples[1].input);
    expect(result).toMatchObject({
      ok: true,
      status: "waiting-for-approval",
      attempts: 2,
    });
    if (!result.ok) return;
    expect(result.steps.map((step) => step.node)).toEqual([
      "Trigger",
      "Validation",
      "Transformation",
      "Condition",
      "API",
      "Retry",
      "Approval",
    ]);
  });

  it("keeps the event when the retry bound runs out", () => {
    const result = runAutomation(automationExamples[2].input);
    expect(result).toMatchObject({
      ok: true,
      status: "dead-letter",
      attempts: 2,
    });
    if (!result.ok) return;
    expect(result.steps.at(-1)?.node).toBe("Error handler");
  });

  it("filters an event before any API attempt when the condition fails", () => {
    const result = runAutomation(automationExamples[5].input);
    expect(result).toMatchObject({ ok: true, status: "filtered", attempts: 0 });
    if (!result.ok) return;
    expect(result.steps.map((step) => step.node)).toEqual([
      "Trigger",
      "Validation",
      "Transformation",
      "Condition",
    ]);
  });

  it("does not replay a non-idempotent failure", () => {
    expect(runAutomation(automationExamples[3].input)).toMatchObject({
      ok: true,
      status: "not-replayed",
      attempts: 1,
    });
  });

  it("discards a failure when that policy is selected", () => {
    expect(runAutomation(automationExamples[4].input)).toMatchObject({
      ok: true,
      status: "dropped",
      attempts: 2,
    });
  });

  it("ignores the seed because the trace is fixed", () => {
    expect(runAutomation(automationExamples[1].input, 1)).toEqual(
      runAutomation(automationExamples[1].input, 8),
    );
  });

  it("rejects a negative retry bound", () => {
    expect(
      runAutomation({ ...automationExamples[1].input, maxRetries: -1 }),
    ).toMatchObject({ ok: false });
  });
});
