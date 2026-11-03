# CP SignalCheck v0.1.0

Compare controlled interventions to see what changes results.

Internal role: **Circuit Critic** (ROLE-CP12). Public name is provisional, not trademark-cleared.

## What Works

A deterministic, source-bound offline task kernel, usable from a local CLI or imported by an internal DreamNet adapter. It validates a scoped job and returns a hashed result with source lineage. Internal and standalone modes share the same implementation.

Input: A source-bound decision trace and an isolated resettable fixture.

Output direction: Intervention/ablation results identifying causal, redundant, inert or unresolved paths. The initial kernel implements only the structured calculation/comparison in example.json, not every future capability in that role brief.

## Run

Node.js 22 or newer. No installation, model or credentials needed.

```sh
npm test
npm run demo
node cli.mjs example.json
```

Import `run(job)` from engine.mjs and await its result for internal use. Existing mission/handoff owners must explicitly adopt this adapter; source availability is not active fleet wiring. JSON input is bounded and unknown control fields are rejected.

## Limits

No live monitor removal, system tampering or self-grading.

No model brain, scheduler, background worker, deployment, account changes or network calls. Synthetic examples are not benchmarks or production acceptance. Caller-supplied evidence is not independently verified. A hash binds supplied data, not its truth or authorization. No certified causal conclusion, hardware saving or live integration is claimed.

## Shared Foundation

Contract 0.1.0 is an exact vendored copy from the private ecosystem-bro product-contract.mjs, SHA-256 47792f2aec87c93898e816284d1aaea4cf79a59df9820163d841a0df00d7715a. This small portable contract is not a competing permissions, memory or truth service. Keep updates source-bound.

Apache-2.0 for original code. Built with Codex assistance for Brandon/DreamNet. Rollback is the previous source revision; no production state is changed.
