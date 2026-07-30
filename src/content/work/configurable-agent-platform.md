---
title: "Agent orchestration where behaviour ships as configuration, not code"
summary: "A configurable agentic AI platform: prompts, models, tools and profiles driven by API and message queue, over a seven-tool layer granted per profile. Built before agent platforms were a category."
org: "Turtlemint"
period: "2022 — 2025"
order: 2
featured: true
tags:
  - Agent orchestration
  - Platform design
  - LangChain
  - Azure OpenAI
  - Tech lead
metrics:
  - label: "Behaviour change"
    value: "minutes"
    delta: { from: "days", to: "minutes" }
    note: "Config with an approver, instead of a release cycle"
  - label: "Assistant users"
    value: "1.5 lakh+"
    note: "150,000+ across WhatsApp, an embeddable SDK and Zendesk"
  - label: "Tool types"
    value: "7+"
    note: "Retrieval, compute, analytics, action, escalation — granted per profile"
  - label: "Pod"
    value: "3–4"
    unit: "engineers"
    note: "Tech-led, and hired end to end"
seoDescription: "Architecting a configurable agentic AI platform at Turtlemint — dynamic prompts, models, tools and profiles behind an API, powering a 1.5 lakh+ user assistant across three channels."
---

## The problem

The first version of any LLM feature is a prompt in a source file. Correct way
to start; terrible way to continue.

The assistant served insurance **sales** and **operations**, and each wanted
different tone, data, tools and guardrails.

- Every one of those differences arrived as a **code change, a review, a deploy
  and a regression risk**.
- Engineering had become **a bottleneck on prompt wording**.
- So the problem was not "build an assistant". It was **stop shipping code every
  time someone wants a different answer** — a platform problem wearing a feature
  problem's clothes.

This was 2023. Managed agent platforms were not yet something you could buy, so
we designed one.

## The constraints

- **Regulated domain.** Behaviour had to be *reviewable*, not merely changeable
  — different requirements, and only one of them is easy.
- **Multiple consumers.** Sales, operations and customer chat wanted the same
  engine with materially different behaviour.
- **Small pod.** Three to four engineers. Whatever we built, we also kept
  running.
- **It had to plug into what already existed** — the documents, databases and
  internal APIs the business ran on.

## What I built

### 1 · Profiles — the unit of behaviour

A *profile* is a named bundle: system prompt, model, parameters, the tools it
may hold, and its limits.

- **Sales runs one profile. Operations runs another.** One engine, one
  deployment, no fork.
- **Adding a variant stopped being a pull request** and became a configuration
  change with an author and an approver.
- **Behaviour changes went from a release cycle to minutes** — and stayed
  reviewable while they did.

> Moving behaviour out of the release cycle without moving it out of review is
> the whole thesis of the platform.

### 2 · The tool layer — how an agent does anything

| Tool | What it gives the agent |
| --- | --- |
| **RAG** | Grounded retrieval over policy documents and internal knowledge |
| **API** | Typed calls into internal services — how it *does* things, not describes them |
| **Database** | Read-only queries, scoped in advance |
| **ClickHouse** | Analytical queries over event and behavioural data |
| **Python** | Sandboxed compute, for answers needing arithmetic rather than recall |
| **Events** | Publishing to the message queue to start async workflows |
| **Transfer to human** | A structured handoff when confidence, policy or intent says stop |

Two of those matter more than they look:

- **Events.** Once an agent can publish one it stops being a chat box and
  becomes a participant in the existing event-driven architecture — where the
  real work of the business already happened. *An agent that can only talk is a
  demo. An agent that can put a message on a queue is a colleague.*
- **Transfer to human.** A production assistant in insurance is judged as much
  on when it declines as on when it answers. Making escalation a first-class
  tool — with conversation state and reason attached — rather than a fallback
  when parsing fails, is the difference between a system operations trusts and
  one they route around.

**Tools are granted per profile, not compiled in.** A sales profile never held
the tools an operations profile did, so the blast radius of every capability is
a decision someone signs off on. In a regulated domain that is not a nicety; it
is the entire safety argument.

### 3 · What ran on it

- **The AI insurance assistant** — LangChain and Azure OpenAI, grounded in
  documents, databases and internal APIs.
- **Three channels** — WhatsApp, an embeddable SDK, and Zendesk.
- **1.5 lakh+ (150,000+) users**, two internal customers with opposing
  requirements, neither needing a fork.

## The hard part

**Deciding what an agent is *not* allowed to do.**

Giving a model tools is easy and immediately impressive. Bounding each tool is
neither, and it is the entire safety story:

- Which tools may a profile hold?
- What is a database tool permitted to read?
- What happens when a tool call fails halfway through a conversation?
- What does the assistant say when it genuinely does not know?

None of those have engineering answers. I authored the design doc, ran the
design reviews, and worked the edges through with product, sales and operations
— because *"what should it refuse to answer?"* is a business question wearing a
technical costume, and getting it wrong in insurance is not a bug report.

**Hiring for it was the second hard part.** I built the AI team end to end —
wrote the JDs, designed the system-design and coding rounds, ran the loops.
Interviewing for LLM work in 2023 meant filtering for people who understood
retrieval and evaluation, in a market where every CV had discovered prompt
engineering the previous quarter.

## Where it landed

- **1.5 lakh+ user assistant**, live across three channels, on one engine.
- **Behaviour changes: deploy → configuration with an approver.** Faster to
  change and, more importantly, possible to audit.
- **Sales and operations from the same platform**, without a fork.
- **Seven composable tool types** letting agents retrieve, compute, act,
  escalate and publish.
- **A pod of 3–4 engineers**, hired and run end to end, with design docs and
  design reviews as the default.

> The interesting part of an agent system is not the agent. It is the contract
> around it.

## What I'd do differently

- **Version profiles from the first commit.** We got configurable behaviour
  before a clean history of *who changed what, when, and what it did to answer
  quality*. In a regulated domain that ordering is backwards — the audit trail
  should precede the flexibility.
- **Build the eval harness alongside the tool layer, not after it.** We could
  change behaviour faster than we could measure it, and that gap is where
  confidence quietly drains out of a system. Configuration without evaluation
  does not remove risk; it moves it somewhere harder to see.
