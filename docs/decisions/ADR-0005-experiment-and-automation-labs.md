# ADR-0005: Experimentation and automation labs

Date: 2026-12-07
Status: Accepted

## Decision

Extend ADR-0004 with two more pure TypeScript labs.

The experimentation lab sizes a two-proportion test with the Fleiss formula at a 5% two-sided false-positive rate and 80% power. It also computes one fixed-horizon z statistic for a published synthetic count. If the counts were read early, the page withholds a decision. The normal tail uses the Abramowitz and Stegun approximation 7.1.26.

The automation lab traces one fixed graph: trigger, check, a bounded API retry, and an optional human approval. A non-idempotent action is sent once. Exhausted retries are either kept or discarded. The seed is accepted and ignored because neither model is random.

## Why

ADR-0004 left these labs unbuilt until the formulas were written down. The research plan now has those formulas, and both models can be checked without a case study or a 3D scene.

## Consequences

The architecture lab is unchanged. These pages show worked examples and label them synthetic. They do not estimate a real experiment or a production workflow. A 3D district still waits for an approved case study.

## Amendment, 2026-12-07

The experimentation result now also reports a 95% Wald interval on the difference, using an unpooled standard error, and a chi-square check of the visitor split. The check expects the equal arms the sample-size formula assumed. A p-value under 0.001 is a sample-ratio mismatch, and that row is not interpreted. A separate function divides a 5% family-wise bar by the number of comparisons. The page states that clearing a bar is still not a business result.

The automation trace now records a transformation and a condition before the call. A failed condition stops the workflow with no API attempt. Exhausted and non-idempotent failures end at an error handler.

## What would change this

A request for a random generator, a sequential test, or a live connection to an external system.
