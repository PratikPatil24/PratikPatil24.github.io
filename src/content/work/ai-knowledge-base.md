---
title: "Retrieval that answers in under a second, a million times a day"
summary: "The AI Knowledge Base behind HighLevel's conversational and voice bots — ingest, index and retrieval across 95M documents, rebuilt from a 10-second p85 to a sub-second p95."
org: "HighLevel"
period: "2025 — now"
order: 2
featured: true
tags:
  - Retrieval
  - OpenSearch
  - Distributed systems
  - LangChain
  - TypeScript
metrics:
  - label: "Retrieval calls"
    value: "1M"
    unit: "/day"
  - label: "Retrieval latency"
    value: "0.5s"
    unit: "p95"
    delta: { from: "10s", to: "0.5s" }
  - label: "Documents indexed"
    value: "95M"
  - label: "Infra cost removed"
    value: "$130k"
    unit: "/yr"
seoDescription: "How I rebuilt HighLevel's AI Knowledge Base retrieval layer — 54M document migration from MongoDB to OpenSearch, 10s to 0.5s p95, $130k/yr saved."
---

## The problem

Every conversational and voice bot on HighLevel reads from one service: the AI
Knowledge Base. When a customer asks a bot a question, the bot's answer is only
as good as what that service hands back, and only as usable as how fast it
hands it back.

Both parts were under strain. The corpus had grown past **95 million documents**
across tenants, and the retrieval path was still reading from the same
general-purpose document store the product had launched on. At p85, a retrieval
took around ten seconds.

Ten seconds is fatal for text. For **voice** it is not a latency problem, it is
a product that does not exist — a caller has hung up long before the model has
anything to say.

## The constraints

The constraints were more interesting than the problem.

- **Multi-tenant, with real isolation.** One noisy account must not be able to
  degrade retrieval for anyone else, either in latency or in cost.
- **No maintenance window.** The service sits in the live path of customer
  conversations. Whatever the migration looked like, production kept serving
  throughout.
- **Cost had to go down, not up.** Faster is easy if you are allowed to
  over-provision. This had to be faster *and* cheaper.
- **Ingest never stops.** New documents, crawls and uploads land continuously,
  so there is no quiet moment where the old and new stores are naturally in
  sync.

## What I built

Three pieces, in the order they mattered.

### 1. Move the index to a store built for the access pattern

The retrieval workload is search — filtered, ranked, hybrid lexical and vector
lookup over a large corpus. It was being served by a document database, which
is excellent at being a document database and mediocre at being a search
engine.

I led the migration of **54M+ documents from MongoDB to OpenSearch**: a
backfill running against live traffic, dual-write during the cutover, then a
per-tenant switch of the read path so the blast radius of any problem was one
account rather than the platform.

That single change is where most of the win came from — **p85 retrieval of
about 10s became a sub-second p95**, and the run rate dropped by roughly
**$130,000 a year**.

The lesson generalises: almost nothing gets fast by being rewritten. It gets
fast by moving data to a store designed for how you actually read it.

### 2. Make ingest keep up without taking the site down

Knowledge bases are fed by crawling customer websites, and customers do not
have small websites. A naive crawler is a denial-of-service tool pointed at
your own tenants.

I designed **slot-based, account-level scheduling** for a Playwright crawler:
each account holds a bounded number of concurrent slots, work is admitted only
when a slot frees, and back-pressure propagates to the queue instead of to
memory. Static and dynamic pages take different paths, because rendering a SPA
costs an order of magnitude more than fetching HTML and they should not compete
for the same budget.

That design scales to **200k+ requests a day across tenants** with predictable
resource use, and — more importantly — a pathological site slows down its own
account and nobody else's.

### 3. Stop pulling large files into memory

Tabular sources were being loaded to be queried. At 250 MB and 100k rows, that
is a memory ceiling waiting to be hit in production.

I moved that path to **DuckDB over GCS streaming**: query the file where it
lives, project only the columns needed, never materialise the whole table. Peak
memory became a function of the query rather than of the file.

## The hard part

The migration, and not for the reason you would guess. Backfilling 54 million
documents is a throughput problem, and throughput problems are tractable.

The hard part was **agreeing what "the same results" meant.** A lexical store
and a search engine do not rank identically, and they should not — the whole
point was better retrieval. So "did the migration work?" could not be answered
by diffing result sets.

What made it answerable was instrumenting retrieval quality before the cutover
rather than after: capturing real queries, scoring what came back, and working
with product and customer-success teams on what a good answer actually looks
like for a support bot. That turned an argument about opinions into a
comparison of numbers, which is the only way a migration like this gets signed
off.

## Where it landed

| | Before | After |
| --- | --- | --- |
| Retrieval latency | ~10s p85 | **&lt;1s p95** |
| Documents indexed | — | **54M+ migrated, 95M total** |
| Crawl throughput | best effort | **200k+ req/day**, scheduled |
| Infra run rate | baseline | **~$130k/yr lower** |
| Retrieval calls served | — | **1M/day** |

Beyond the numbers: voice bots became viable on top of the Knowledge Base,
which they had not been at ten seconds.

## What I'd do differently

**Instrument retrieval quality on day one.** We built the measurement because
we needed it to justify a migration. It should have existed from the start —
it is the only signal that tells you whether the product is getting better, and
retrofitting it under deadline is the most stressful way to acquire it.

**Treat the crawler as a product, earlier.** It was scoped as a background job,
and background jobs get background-job design. It is actually the ingest half
of the product, and the difference between a good and a bad knowledge base is
usually upstream of retrieval entirely.
