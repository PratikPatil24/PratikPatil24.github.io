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

The first version of any LLM feature is a prompt in a source file. That is the
correct way to start and a terrible way to continue.

At Turtlemint the AI assistant served insurance sales and operations, and both
functions wanted it to behave differently — different tone, different data,
different tools, different guardrails. Every one of those differences arrived as
a code change, a review, a deploy and a regression risk. The engineering team
had accidentally become a bottleneck on prompt wording.

So the problem was not "build an assistant". It was **stop shipping code every
time someone wants a different answer** — which is a platform problem wearing a
feature problem's clothes.

This was 2023. Managed agent platforms were not yet something you could buy, so
we designed one.

## The constraints

- **Regulated domain.** Insurance answers have consequences. Whatever we built
  had to make behaviour *reviewable*, not merely changeable — those are very
  different requirements, and only one of them is easy.
- **Multiple consumers.** Sales, operations and customer-facing chat all wanted
  the same engine with materially different behaviour.
- **Small pod.** Three to four engineers. Anything we built, we also had to keep
  running.
- **It had to plug into what already existed.** The assistant was only worth
  anything if it could reach the documents, databases and internal APIs the
  business already ran on.

## What I built

I architected a **configurable agentic AI service**: prompts, LLM models, tools
and profiles supplied through APIs and message queues rather than compiled in.

### Profiles — the unit of behaviour

A *profile* is a named bundle: system prompt, model, parameters, the set of
tools it is allowed to hold, and its limits. Sales runs one profile. Operations
runs another. They share one engine and one deployment.

Adding a variant stopped being a pull request and became a configuration change
with an author and an approver. Changing how an agent behaves went from a
release cycle to **minutes** — and, more importantly, stayed reviewable while it
did. Moving behaviour out of the release cycle without moving it out of review
is the whole thesis of the platform.

### The tool layer — how an agent does anything

The more interesting half, and the part I would build the same way again. A
profile could be granted any of these:

| Tool | What it gives the agent |
| --- | --- |
| **RAG** | Grounded retrieval over policy documents and internal knowledge, so answers cite something real instead of improvising |
| **API** | Typed calls into existing internal services — how the assistant *does* things rather than describing them |
| **Database** | Read-only queries, scoped in advance, for the questions documents cannot answer |
| **ClickHouse** | Analytical queries over event and behavioural data, for questions that are aggregations rather than lookups |
| **Python** | Sandboxed computation, for the cases where the answer needs arithmetic rather than recall |
| **Events** | Publishing into the message queue, so an agent can start an asynchronous workflow |
| **Transfer to human** | A structured handoff when confidence, policy or intent said stop |

Two of those matter more than they look.

**Events**, because once an agent can publish one it stops being a chat box and
becomes a **participant in the existing event-driven architecture** — which is
where the real work of the business already happened. An agent that can only
talk is a demo. An agent that can put a message on a queue is a colleague.

**Transfer to human**, because a production assistant in insurance is judged as
much on when it declines as on when it answers. Making escalation a first-class
tool — with the conversation state and the reason attached — rather than a
fallback that fires when parsing fails, is the difference between a system
operations trusts and one they route around.

And because tools are granted **per profile** rather than compiled into the
agent, the blast radius of every capability is a decision someone signs off on.
A sales profile never held the tools an operations profile did. In a regulated
domain that is not a nicety; it is the entire safety argument.

### What ran on it

On top of the platform I led the **AI insurance assistant** — LangChain and
Azure OpenAI, grounded in documents, databases and internal APIs — and we
shipped it across a **multi-channel chat platform: WhatsApp, an embeddable SDK
and Zendesk, serving 1.5 lakh+ (150,000+) users**.

One engine. One configuration surface. Three very different front doors, and two
internal customers with opposing requirements, neither of whom needed a fork.

## The hard part

**Deciding what an agent is not allowed to do.**

Giving a model tools is easy and immediately impressive. Bounding each tool is
neither, and it is the entire safety story: which tools a profile may hold, what
a database tool is permitted to read, what happens when a tool call fails
halfway through a conversation, and what the assistant says when it genuinely
does not know.

None of those are engineering questions with engineering answers. I authored the
design doc, ran the design reviews, and worked the edges through with product,
sales and operations — because *"what should it refuse to answer?"* is a
business question wearing a technical costume, and getting it wrong in insurance
is not a bug report.

The second hard part was **hiring for it**. I built the AI team end to end —
wrote the job descriptions, designed the system-design and coding rounds, ran
the loops. Interviewing for LLM work in 2023 meant filtering for people who
understood retrieval and evaluation, in a market where every CV had discovered
prompt engineering the previous quarter.

## Where it landed

- A **1.5 lakh+ user assistant** live across three channels, on one engine.
- Behaviour changes moved from *deploy* to *configuration with an approver* —
  faster to change and, more importantly, possible to audit.
- Sales and operations served from the same platform without a fork.
- Seven composable tool types that let agents retrieve, compute, act, escalate
  and publish.
- A pod of 3–4 engineers, hired and run end to end, with design docs and design
  reviews as the default rather than the exception.

The pattern generalises, and it is the one I still build to: **the interesting
part of an agent system is not the agent. It is the contract around it.**

## What I'd do differently

**Version profiles from the first commit.** We got configurable behaviour before
we got a clean history of *who changed what, when, and what it did to answer
quality*. In a regulated domain that ordering is backwards — the audit trail
should have preceded the flexibility rather than caught up with it.

**Build the eval harness alongside the tool layer, not after it.** We could
change behaviour faster than we could measure it, and that gap is exactly where
confidence quietly drains out of a system. Configuration without evaluation does
not remove risk; it moves it somewhere harder to see. It is the first thing I
build now.
