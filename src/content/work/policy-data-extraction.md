---
title: "Extracting 2,000 policy documents a day from formats nobody controls"
summary: "A multi-tenant pipeline that turns insurance policy documents into structured data, and the reconciliation system that checks the result — built for messy inputs and partial failure."
org: "Turtlemint"
period: "2022 — 2025"
order: 3
featured: true
tags:
  - Data pipelines
  - Document extraction
  - Multi-tenancy
  - Reliability
  - Kafka
metrics:
  - label: "Policies extracted"
    value: "2,000+"
    unit: "/day"
    note: "Per-tenant pipelines, isolated so one bad batch stays local"
  - label: "Records reconciled"
    value: "2M"
    unit: "/run"
    note: "Streamed and checkpointed, resumable rather than restartable"
  - label: "Partner schemas"
    value: "config"
    note: "A format change is a config edit, not an incident"
seoDescription: "A multi-tenant insurance policy document extraction pipeline and a 2M-record reconciliation system at Turtlemint — built for schemas set by whoever issued them."
---

## The problem

Insurance runs on records that disagree. The insurer's ledger, the internal
system and the payment records all describe the same policies — and at any
moment a meaningful number of them do not.

Two jobs that are really one job:

1. **Extract** structured data from **2,000+ policy documents a day**, across
   tenants, in formats set by whoever issued them.
2. **Reconcile** up to **2 million records** per run across those sources.

At that volume, "somebody works out which ones, and why" cannot be a person with
a spreadsheet.

## The constraints

The sort of system where the constraints *are* the design.

- **You do not own the schema.** Each insurer sends what it sends, changes it
  without telling you, and will not adopt your format.
- **Partial failure is normal.** Out of two million records some will be
  unparseable. The run must still complete, and still be trustworthy.
- **Multi-tenant.** One tenant's malformed batch cannot stall everyone else's
  daily processing.
- **Answers must be explainable.** "The system says they don't match" is useless
  to operations. They need *which field*, *from which source*, *and what it said*.

## What I built

### 1 · Extraction, per tenant

- **2,000+ policies a day**, processed per tenant — so one account's backlog or
  bad batch is bounded to that account.
- **Failures are quarantined with the reason attached**, not dropped.

> In a financial workflow a silently skipped record is far worse than a loudly
> failed one. The first is found by an auditor; the second by an engineer.

### 2 · Reconciliation with flexible schemas

The core decision: stop treating incoming data as if it had a fixed shape.

- **Flexible schemas.** Records are ingested as they arrive and mapped into a
  comparison model — and **the mapping is configuration**.
- **A partner changing their export becomes a config edit, not an incident.**
- **The output is a difference, not a boolean** — field level, source
  attributed, explainable to whoever has to act on it.
- **2M records per run is a memory-shape problem.** Stream, chunk, never hold
  the full set, checkpoint so a failure resumes rather than restarts.

### 3 · Event-driven, on purpose

- Both pipelines **emit into Kafka** rather than calling downstream services.
- Extraction finishing is an event; reconciliation completing is an event.
- Notifications, workflows and the assistant **subscribe**. Adding a consumer
  never means touching the pipeline.

## The hard part

**Deciding what "matched" means.**

Exact equality is useless on real data — names carry extra spaces, amounts round
differently across systems, dates arrive in three formats and two timezones,
identifiers get typed by hand.

- **Too strict** and operations drown in false mismatches.
- **Too loose** and you confidently reconcile two records that are not the same
  policy.

The work was mostly not code. It was sitting with the operations team, walking
through actual disagreements, and encoding *their* judgement into normalisation
and tolerance rules — then keeping those rules visible and adjustable rather
than buried in a comparison function.

> In data reconciliation, correctness is a product decision. Treat it as a
> purely technical one and you get a system that is precisely, verifiably wrong.

## Where it landed

- **2,000+ policies extracted daily** across tenants, with quarantine rather
  than silent loss.
- **Up to 2M records reconciled per run**, resumable and explainable at field
  level.
- **Partner schema changes became configuration**, not incidents.
- **Downstream consumers attach through events**, so the pipelines stopped
  growing new callers.

## What I'd do differently

- **Ship the operations view first.** We built the engine, then the interface
  for the people who use its output. That order means you optimise what you can
  see and discover late what the humans actually need. The reconciliation UI
  should have been milestone one, even backed by a fake engine.
- **Make tolerance rules first-class and observable.** They started as
  configuration and drifted into tribal knowledge. Every rule should carry a
  name, an owner, and a count of how often it fires — a rule silently matching
  ten thousand records a day is either load-bearing or a bug, and you cannot
  tell which without the number.
