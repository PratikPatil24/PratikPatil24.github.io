---
title: "A knowledge base service: four source types in, sub-second answers out"
summary: "The AI Knowledge Base behind HighLevel's conversational and voice bots — FAQs, websites, tables and files ingested into one retrieval model, serving 1M calls a day over 95M documents."
org: "HighLevel"
period: "2025 — now"
order: 1
featured: true
tags:
  - Retrieval
  - Ingest pipelines
  - OpenSearch
  - Multi-tenancy
  - Distributed systems
metrics:
  - label: "Retrieval calls"
    value: "1M"
    unit: "/day"
  - label: "Documents indexed"
    value: "95M"
  - label: "Retrieval latency"
    value: "0.5s"
    unit: "p95"
    delta: { from: "10s", to: "0.5s" }
  - label: "Source types"
    value: "4"
    note: "FAQs, websites, tables and files — seven ingest modes between them"
seoDescription: "Building HighLevel's AI Knowledge Base service — multi-source ingest (FAQs, websites, CSV/Sheets, PDF/Docs) and retrieval at 1M calls a day over 95M documents, sub-second p95."
---

## The problem

Every conversational and voice bot on HighLevel reads from one service. It is
two products in one:

- **Ingest** must accept whatever a customer already has — a help centre, a
  website, a pricing sheet, a folder of PDFs. Nobody arrives with a clean corpus.
- **Retrieval** must be fast enough to use. At 95M documents, served from the
  general-purpose document store the product launched on, p85 was **~10 seconds**.

Ten seconds is bad for text. For **voice it is not a latency problem, it is a
product that does not exist** — the caller hung up nine seconds ago.

## The constraints

- **Take the data as it is.** Their formats, not one we invented.
- **Multi-tenant isolation.** One noisy account must not degrade ingest *or*
  retrieval for anyone else — in latency or in cost.
- **No maintenance window.** It sits in the live path of customer conversations.
- **Cheaper, not just faster.** Faster is easy if you may over-provision.
- **Ingest never stops.** Crawls, uploads and edits land continuously.

## What I built

### 1 · The source surface

| Source | Modes | Ceiling per KB |
| --- | --- | --- |
| **FAQs** | Authored question/answer pairs | — |
| **Websites** | **Exact** (one URL) · **Path** (a subtree) · **Domain** (whole host) | **7,000 URLs** |
| **Tables** | CSV upload · Google Sheets | **50,000 rows** |
| **Files** | Markdown · PDF · Word/Docs | **~40 files** |

- **Seven ingest modes, four source types.** Each has its own parsing, chunking,
  refresh and failure behaviour.
- **The three website modes are one feature to a user, three problems to
  schedule.** *Exact* is a single fetch. *Domain* is a crawl budget re-spent
  every refresh cycle.
- **Normalise early.** Everything is parsed, chunked and embedded into one
  retrieval model — so ranking, filtering and the bots never need to know
  whether an answer came from a PDF or row 4,812 of a spreadsheet.

### 2 · Websites — a crawl scheduler with a floor and a ceiling

Crawl a whole domain naively across tenants and you have built a
denial-of-service tool aimed at your own platform. So the scheduler is a
**fair-share allocator**, not a queue:

- **2,000 URL peak budget**, per mode.
- **Floor — 50 slots per tenant.** A small account is never starved by a large
  one, and always makes visible progress.
- **Ceiling — 40% of the budget per tenant.** Nobody takes the crawler hostage,
  however many URLs they have queued.
- **Back-pressure to the queue, not to memory.** Work is admitted only as slots
  free.
- **Static and dynamic pages take separate paths.** Rendering a SPA costs an
  order of magnitude more than fetching HTML; they should not share a budget.

> The floor and the ceiling are the whole design. A floor without a ceiling
> still lets one tenant dominate. A ceiling without a floor still starves the
> small ones.

**200k+ requests a day across tenants** — and a pathological site slows down its
own account and nobody else's.

### 3 · Tables — never hold the file in memory

A 50,000-row sheet is not large until you load it to answer one question, per
tenant, continuously. So nothing is loaded. The whole path streams:

- **Signed URL** — scoped, expiring access to the object in GCS, without routing
  bytes through the service.
- **DuckDB** — queries the file where it lives, projecting only the columns the
  question needs.
- **Parquet streaming** — columnar reads touch what they need and skip the rest.

Peak memory becomes a function of the **query**, not the **file**. That is what
lets the service accept **200 MB CSV uploads** on the same pods that serve
everything else, rather than a separate fleet sized for the worst spreadsheet
anyone might upload.

### 4 · Retrieval — a store built for the access pattern

The workload is search: filtered, ranked, hybrid lexical and vector lookup. It
was being served by a document database — excellent at being a document
database, mediocre at being a search engine.

- **Migrated 54M+ documents** from MongoDB to OpenSearch.
- **Backfilled against live traffic**, dual-writing through the cutover.
- **Switched the read path per tenant**, so any blast radius was one account
  rather than the platform.
- **~10s p85 → sub-second p95**, and **~$130k/yr** off the run rate.

> Almost nothing gets fast by being rewritten. It gets fast by moving data to a
> store designed for how you actually read it.

### 5 · Running it

Owning a service means owning what it costs and how you debug it at 2am.

- **Standardised logging** — consistent structure and correlation, so "what
  happened to this tenant's crawl" is one query rather than an archaeology
  expedition across five formats.
- **Tuned horizontal pod autoscaling** — the defaults were provisioned for a
  peak that rarely arrived, the most invisible way to waste money in Kubernetes.
  Thresholds matched to the real load shape cut resource use at the same
  throughput.

## The hard part

**Agreeing what "the same results" meant.**

Backfilling 54M documents is a throughput problem, and those are tractable. But
a document store and a search engine do not rank identically — and should not,
since better retrieval was the point. So "did the migration work?" could not be
answered by diffing result sets.

What made it answerable: instrumenting retrieval quality **before** the cutover.
Capturing real queries, scoring what came back, and agreeing with product and
customer success what a good answer looks like for a support bot. That turned an
argument about opinions into a comparison of numbers.

**Every source type fails differently.** A Sheet loses its permissions. A PDF is
a scan with no text layer. A site adds a bot wall mid-crawl. Making that legible
to a non-technical customer — *this source is stale, and here is why* — is most
of the difference between a knowledge base people trust and one they quietly
stop updating.

## Where it landed

| | Before | After |
| --- | --- | --- |
| Retrieval latency | ~10s p85 | **&lt;1s p95** |
| Documents indexed | — | **54M+ migrated, 95M total** |
| Retrieval calls served | — | **1M/day** |
| Crawl throughput | best effort | **200k+ req/day**, fair-shared |
| Largest CSV handled | in-memory ceiling | **200 MB**, streamed |
| Infra run rate | baseline | **~$130k/yr lower** |
| Source types | — | **FAQs, websites, tables, files** |

Beyond the numbers: **voice bots became viable**, which they had not been at ten
seconds.

## What I'd do differently

- **Instrument retrieval quality on day one.** We built it to justify a
  migration. It is the only signal that says whether the product is getting
  better, and retrofitting it under deadline is the worst way to acquire it.
- **Treat ingest as the product, not the plumbing.** The crawler was scoped as a
  background job and got background-job design. The difference between a good
  and a bad knowledge base is usually decided upstream of retrieval entirely.
