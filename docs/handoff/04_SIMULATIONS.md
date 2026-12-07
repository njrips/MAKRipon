# Simulation specifications

## Shared contract
Each lab is a deterministic, independent TypeScript module with inputs/units, run/reset, result summary, explanation, explicit assumptions, synthetic-data disclosure, reproducible seed if random, accessible text/table results, and unit tests. No React/Three imports in the simulation engine.

```ts
interface SimulationDefinition<Input, State, Result> {
  createInitialState(input: Input): State;
  run(input: Input, state: State, seed: number): Result;
  explain(result: Result): string[];
  reset(input: Input): State;
}
```

## A. Architecture & Resilience Lab
Model client → gateway → API/service → worker → queue → database, with optional cache. Inputs: traffic/sec, service availability, latency/failure injection, worker count/capacity, queue depth/policy, cache hit rate, recovery. Compare sync vs queue, cache vs no cache, one vs multiple workers. Outputs: estimated throughput/bottleneck, simplified latency indicators, queue growth/drain, error/recovery. Explain model assumptions; do not market it as production capacity planning.

## B. Experimentation & CRO Lab
Inputs: control/variant visitors and conversions or rates, traffic split, sample size, expected effect/MDE, duration, early-stopping toggle with warning. Outputs: visitors/conversions, observed rates, absolute/relative uplift, uncertainty interval, test statistic, p-value explanation, sample-size/power interpretation, insufficient-sample warning. Implement a documented two-proportion test with known test cases. Explain randomization, sample-ratio mismatch, peeking, multiple comparisons, and practical vs statistical significance. A short simulation is not proof of real business lift.

## C. Automation Workflow Lab
Node types: trigger, validation, transformation, condition, API, retry, error handler, human approval, output. Trace node order, input/output summaries, simulated duration, errors, retries, final status. Compare retry policies, dead-letter vs silent failure, approval vs automatic execution, idempotent vs non-idempotent actions.

## Shared UX
Useful without 3D; plain-language definitions; visible assumptions; no fake precision; reset/replay; mobile vertical layout; keyboard/screen-reader support.
