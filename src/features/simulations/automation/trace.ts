export type ExhaustedPolicy = "dead-letter" | "drop";

export type AutomationInput = {
  valid: boolean;
  conditionPasses: boolean;
  apiFailuresBeforeSuccess: number;
  maxRetries: number;
  idempotent: boolean;
  requiresApproval: boolean;
  onExhausted: ExhaustedPolicy;
};

export type AutomationStatus =
  | "rejected"
  | "filtered"
  | "waiting-for-approval"
  | "completed"
  | "dead-letter"
  | "dropped"
  | "not-replayed";

export type TraceStep = {
  node: string;
  outcome: string;
};

export type AutomationResult = {
  ok: true;
  status: AutomationStatus;
  attempts: number;
  steps: TraceStep[];
  assumptions: string[];
};

export type AutomationFailure = {
  ok: false;
  reason: string;
};

const assumptions = [
  "The event, the check, and the API failures are fixed inputs.",
  "A retry has a bound. An unbounded retry is not a control.",
  "A non-idempotent action is sent at most once.",
  "This is a synthetic trace, not a production workflow.",
];

function invalid(input: AutomationInput, seed: number): string | null {
  if (!Number.isFinite(seed)) return "Seed must be a finite number.";
  if (
    !Number.isInteger(input.apiFailuresBeforeSuccess) ||
    input.apiFailuresBeforeSuccess < 0
  ) {
    return "API failures must be a whole number of zero or more.";
  }
  if (!Number.isInteger(input.maxRetries) || input.maxRetries < 0) {
    return "Retry bound must be a whole number of zero or more.";
  }
  if (input.maxRetries > 100) {
    return "Retry bound must be 100 or less.";
  }
  if (!Number.isSafeInteger(input.apiFailuresBeforeSuccess)) {
    return "API failures must be a safe whole number.";
  }
  return null;
}

export function runAutomation(
  input: AutomationInput,
  seed = 0,
): AutomationResult | AutomationFailure {
  const reason = invalid(input, seed);
  if (reason) return { ok: false, reason };

  const steps: TraceStep[] = [
    { node: "Trigger", outcome: "A synthetic event arrives." },
  ];

  if (!input.valid) {
    steps.push({
      node: "Validation",
      outcome: "The check fails and the workflow stops.",
    });
    return {
      ok: true,
      status: "rejected",
      attempts: 0,
      steps,
      assumptions,
    };
  }

  steps.push({ node: "Validation", outcome: "The check passes." });
  steps.push({
    node: "Transformation",
    outcome: "The payload is reshaped before the call.",
  });

  if (!input.conditionPasses) {
    steps.push({
      node: "Condition",
      outcome: "The condition does not match, so the call is not sent.",
    });
    return { ok: true, status: "filtered", attempts: 0, steps, assumptions };
  }

  steps.push({ node: "Condition", outcome: "The condition matches." });

  const attemptsAllowed = input.idempotent ? input.maxRetries + 1 : 1;
  let failuresLeft = input.apiFailuresBeforeSuccess;
  let attempts = 0;
  let succeeded = false;

  while (attempts < attemptsAllowed && !succeeded) {
    attempts += 1;
    const failed = failuresLeft > 0;
    if (failed) failuresLeft -= 1;
    steps.push({
      node: attempts === 1 ? "API" : "Retry",
      outcome: failed
        ? `Attempt ${attempts} fails.`
        : `Attempt ${attempts} succeeds.`,
    });
    succeeded = !failed;
  }

  if (!succeeded && !input.idempotent) {
    steps.push({
      node: "Error handler",
      outcome: "The action is not idempotent, so it is not sent again.",
    });
    return { ok: true, status: "not-replayed", attempts, steps, assumptions };
  }

  if (!succeeded && input.onExhausted === "drop") {
    steps.push({
      node: "Error handler",
      outcome: "The retry bound is reached and the failure is discarded.",
    });
    return { ok: true, status: "dropped", attempts, steps, assumptions };
  }

  if (!succeeded) {
    steps.push({
      node: "Error handler",
      outcome: "The retry bound is reached and the event is kept.",
    });
    return { ok: true, status: "dead-letter", attempts, steps, assumptions };
  }

  if (input.requiresApproval) {
    steps.push({
      node: "Approval",
      outcome: "A person still has to approve the result.",
    });
    return {
      ok: true,
      status: "waiting-for-approval",
      attempts,
      steps,
      assumptions,
    };
  }

  steps.push({
    node: "Output",
    outcome: "The workflow finishes with no further approval.",
  });
  return { ok: true, status: "completed", attempts, steps, assumptions };
}

const base: AutomationInput = {
  valid: true,
  conditionPasses: true,
  apiFailuresBeforeSuccess: 0,
  maxRetries: 2,
  idempotent: true,
  requiresApproval: false,
  onExhausted: "dead-letter",
};

export const automationExamples: { title: string; input: AutomationInput }[] = [
  {
    title: "Invalid event stops",
    input: { ...base, valid: false, apiFailuresBeforeSuccess: 3 },
  },
  {
    title: "Retry then wait for approval",
    input: {
      ...base,
      apiFailuresBeforeSuccess: 1,
      requiresApproval: true,
    },
  },
  {
    title: "Retries run out",
    input: { ...base, apiFailuresBeforeSuccess: 5, maxRetries: 1 },
  },
  {
    title: "Unsafe action is not replayed",
    input: { ...base, apiFailuresBeforeSuccess: 1, idempotent: false },
  },
  {
    title: "Failure is discarded",
    input: {
      ...base,
      apiFailuresBeforeSuccess: 4,
      maxRetries: 1,
      onExhausted: "drop",
    },
  },
  {
    title: "Condition filters the event",
    input: { ...base, conditionPasses: false, apiFailuresBeforeSuccess: 1 },
  },
];
