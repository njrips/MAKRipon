# ADR-0001: Static-first architecture

Date: 2026-12-07
Status: Accepted

## Decision

NEXUS ships as a Next.js static export. Pages are generated at build time. There is no database, server action, or Worker in this phase.

## Why

The professional site has to work as ordinary HTML, and the approved content is known at build time. Official Next.js docs still support `output: "export"`. Cloudflare Pages documents that output directory as `out`.

## Consequences

Image optimization uses prebuilt files, with `images.unoptimized` until a build-time pipeline exists. Sitemap and robots files wait until a real domain exists. A contact form, if one is approved later, needs its own decision before any server runtime is added.

## What would change this

A requirement that cannot be computed at build time, written down and approved before the runtime is added.
