# ADR-0004: Simulation engine

Date: 2026-12-07
Status: Accepted

## Decision

Labs are pure TypeScript. They do not import React or Three.js. The architecture lab uses a constant-rate comparison: throughput is the smaller of origin demand and worker capacity. A queue stores the excess. A synchronous service rejects it. The page shows fixed worked examples and labels them synthetic.

## Why

The professional site has to explain the model without WebGL, and the result has to be reproducible in unit tests. A queueing-theory formula with randomness would be harder to check and easier to misread as a capacity plan.

## Consequences

The experimentation lab and the automation lab are not built. A later lab must keep the same boundary: deterministic core, visible units, and no claim that the output is a production measurement.

## What would change this

A requirement for randomness, statistical tests, or a graph of node execution, written down before that lab is added.
