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

Insurance runs on records that disagree.

The insurer's ledger, the internal system and the payment records are all
supposed to describe the same policies, and at any moment a meaningful number
of them do not. Somebody has to work out which, why, and what the correct
answer is — and at volume that somebody cannot be a person with a spreadsheet.

There were two jobs, and they were really one job:

1. **Reconcile** up to **two million records** per run across sources.
2. **Extract** structured data from the **2,000+ policy documents** arriving
   daily, across multiple tenants, in formats set by whoever issued them.

## The constraints

This is the sort of system where the constraints *are* the design.

- **You do not own the schema.** Each insurer sends what it sends, changes it
  without telling you, and is not going to adopt your format.
- **Partial failure is the normal case.** Out of two million records, some
  number will be unparseable. The run must still complete and must still be
  trustworthy.
- **Multi-tenant.** One tenant's malformed batch cannot stall everyone else's
  daily processing.
- **Answers must be explainable.** "The system says they don't match" is
  useless to an operations team. They need to know *which field*, *from which
  source*, and *what it said*.

## What I built

### Extraction, per tenant

Policy documents arrive from whoever issued them, in whatever shape they chose.
The pipeline runs **per tenant** and processes **2,000+ policies a day**, so one
account's backlog or malformed batch is bounded to that account.

Failures are **quarantined with the reason attached** rather than dropped. In a
financial workflow a silently skipped record is far worse than a loudly failed
one — the first is discovered by an auditor, the second by an engineer.

### Reconciliation with flexible schemas

The core decision was to stop treating incoming data as if it had a fixed
shape. Instead of a rigid model that breaks whenever a partner adds a column,
the system holds **flexible data schemas** — records are ingested as they
arrive and mapped into a comparison model, with the mapping itself being
configuration.

That turns "the insurer changed their export" from an incident into a
configuration change. Reconciliation then runs as a set-comparison over
normalised records, and produces not a boolean but a **difference** — field
level, source attributed, explainable to a human who has to act on it.

Two million records per run is a batching and memory-shape problem: stream,
chunk, never hold the full set, checkpoint so a failure resumes rather than
restarts.

### Event-driven, on purpose

Both pipelines emit into Kafka rather than calling downstream services
directly. Extraction finishing is an event; reconciliation completing is an
event. Whatever needs to react — notifications, workflows, the assistant —
subscribes. Adding a consumer never means touching the pipeline.

## The hard part

**Deciding what "matched" means.**

Exact equality is useless on real data: names have extra spaces, amounts round
differently across systems, dates arrive in three formats and two timezones,
identifiers get typed by hand. Too strict and operations drown in false
mismatches, too loose and you confidently reconcile two records that are not the
same policy.

The work was mostly not code. It was sitting with the operations team, going
through actual disagreements, and encoding *their* judgement into normalisation
and tolerance rules — then keeping those rules visible and adjustable rather
than buried in a comparison function.

The engineering lesson I took from it: in data reconciliation, correctness is a
product decision. Treating it as a purely technical one produces a system that
is precisely, verifiably wrong.

## Where it landed

- Reconciliation over **up to 2M records** per run, resumable and explainable
  at field level.
- Extraction of **2,000+ policies daily** across tenants, with quarantine
  rather than silent loss.
- Partner schema changes became configuration instead of incidents.
- Downstream consumers attach through events, so the pipelines stopped growing
  new callers.

## What I'd do differently

**Ship the operations view first.** We built the engine, then the interface for
the people who use its output. Doing it in that order means you optimise the
part you can see and discover late what the humans actually need. The
reconciliation UI should have been the first milestone, even backed by a fake
engine.

**Make tolerance rules first-class and observable.** They started as
configuration and drifted toward being tribal knowledge. Every rule should
carry a name, an owner, and a count of how often it fires — a rule that
silently matches ten thousand records a day is either load-bearing or a bug,
and you cannot tell which without the number.
