---
title: "An agent platform where behaviour is configuration, not a deploy"
summary: "A configurable agentic AI service for insurance sales and operations — prompts, models, tools and profiles driven by API and message queue, with a RAG/API/database/events tool layer underneath."
org: "Turtlemint"
period: "2022 — 2025"
order: 2
featured: true
tags:
  - Agent orchestration
  - LangChain
  - Azure OpenAI
  - Platform design
  - Tech lead
metrics:
  - label: "Users served"
    value: "200k+"
    note: "WhatsApp, SDK and Zendesk"
  - label: "Pod size"
    value: "3–4"
    unit: "engineers"
  - label: "Channels"
    value: "3"
    note: "One assistant, three surfaces"
seoDescription: "Designing a configurable agentic AI service at Turtlemint — dynamic prompts, models and tools behind an API, serving a 200k+ user multi-channel assistant."
---

## The problem

The first version of any LLM feature is a prompt in a source file. That is the
correct way to start and a terrible way to continue.

At Turtlemint the AI assistant served insurance sales and operations, and both
functions wanted it to behave differently — different tone, different data,
different tools, different guardrails. Every one of those differences arrived
as a code change, a review, a deploy and a regression risk. The engineering
team had accidentally become a bottleneck on prompt wording.

The problem was not "build an assistant". It was **stop shipping code every
time someone wants a different answer.**

## The constraints

- **Regulated domain.** Insurance answers have consequences. Whatever we built
  had to make behaviour reviewable, not just changeable.
- **Multiple consumers.** Sales, operations and customer-facing chat all wanted
  the same engine with different configurations.
- **Small pod.** Three to four engineers. Anything we built, we also had to
  keep running.
- **Existing systems, not a greenfield.** The assistant was only useful if it
  could reach the documents, databases and internal APIs the business already
  ran on.

## What I built

I architected a **configurable agentic AI service**: prompts, LLM models, tools
and profiles supplied through APIs and message queues rather than compiled in.

A *profile* is the unit of configuration — a named bundle of system prompt,
model, temperature, available tools and limits. Sales runs one profile,
operations another. Adding a variant became a configuration change with an
author and an approval, not a pull request.

The interesting half is the tool layer. I designed four kinds of tool the agent
could be granted:

- **RAG tools** — grounded retrieval over policy documents and internal
  knowledge, so answers cite something real instead of improvising.
- **API tools** — typed calls into existing internal services, which is how the
  assistant does anything rather than just describing it.
- **Database tools** — bounded, read-shaped queries for questions the documents
  cannot answer.
- **Event tools** — publishing into the message queue, so an agent can start an
  asynchronous workflow and let the rest of the system do its job.

That last one matters more than it looks. Once an agent can emit an event, it
stops being a chat box and becomes a participant in the existing event-driven
architecture — which is where the real work already lived.

On top of the platform, I led the **AI insurance assistant** on LangChain and
Azure OpenAI, and we shipped it across a **multi-channel chat platform —
WhatsApp, an embeddable SDK and Zendesk — serving 200k+ users**. One engine,
one configuration surface, three very different front doors.

## The hard part

**Deciding what an agent is not allowed to do.**

Giving a model tools is easy and immediately impressive. Deciding the blast
radius of each tool is neither, and it is the entire safety story: which tools a
profile may hold, what a database tool is permitted to read, what happens when a
tool call fails halfway through a conversation, and what the assistant says when
it genuinely does not know.

Getting that right needed people outside engineering. I authored the design doc,
ran the design reviews, and worked through the edges with product, sales and
operations — because "what should it refuse to answer?" is a business question
wearing a technical costume.

The second hard part was **hiring for it**. I built the AI team end to end —
wrote the job descriptions, designed the system-design and coding rounds, ran
the loops. Interviewing for LLM work in 2023 meant filtering for people who
understood retrieval and evaluation, in a market where almost every CV had
suddenly discovered prompt engineering.

## Where it landed

- A **200k+ user assistant** live across three channels.
- Behaviour changes moved from *deploy* to *configuration with an approver*.
- The same engine served sales and operations without a fork.
- A pod of 3–4 engineers, hired and run end to end, with design docs and design
  reviews as the default rather than the exception.

## What I'd do differently

**Version profiles from the first commit.** We got configurable behaviour
before we got a clean history of *who changed what, when, and what it did to
answer quality*. In a regulated domain that ordering is backwards; the audit
trail should have preceded the flexibility.

**Build the eval harness alongside the tool layer.** We could change behaviour
faster than we could measure it, and that gap is where confidence quietly
drains out of a system. Configuration without evaluation just moves the risk
somewhere it is harder to see.
