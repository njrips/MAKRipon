# ADR-0003: 3D rendering boundary

Date: 2026-12-07
Status: Accepted

## Decision

The professional site is HTML and does not load a 3D scene. A universe, when one is built, loads only after the visitor chooses it. React Three Fiber 9 would own the canvas. HTML would keep routing, copy, and accessibility. The scene would emit events and would not store projects. WebGPU is not a requirement.

## Why

The portfolio has to be readable with WebGL unavailable, and the current release has no approved 3D assets. Fiber 9 matches the pinned React 19.3 line. Fiber 10 defaults to WebGPU, so it stays out until a later decision.

## Consequences

No `three`, `@react-three/fiber`, or GSAP dependency is installed in this phase. District pages are ordinary HTML. Keyboard use, a 2D fallback, pause-when-hidden, and disposal of GPU resources are requirements for the first scene, not for the pages that exist now.

## What would change this

An approved vertical slice that names one district, one case study, and one lab, written down before the renderer is added.
