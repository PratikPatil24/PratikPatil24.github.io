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

Every conversational and voice bot on HighLevel reads from one service: the AI
Knowledge Base. It is the thing that decides whether a bot can answer at all.

That makes it two products in one trench coat, and both were under strain.

**The ingest half** has to accept whatever a customer already has. Nobody
arrives with a clean corpus — they have a help centre, a website, a pricing
spreadsheet, and a folder of PDFs. If the service cannot take those in the shape
they exist, the bot has nothing to say.

**The retrieval half** has to answer fast enough to be usable. The corpus had
grown past **95 million documents** across tenants and the retrieval path was
still reading from the general-purpose document store the product launched on.
At p85, a retrieval took around ten seconds.

Ten seconds is fatal for text. For **voice** it is not a latency problem, it is
a product that does not exist — the caller has hung up long before the model has
anything to say.

## The constraints

- **Take the customer's data as it is.** Not a format we invented. Whatever they
  already maintain.
- **Multi-tenant, with real isolation.** One noisy account must not degrade
  retrieval — or ingest — for anyone else, in latency or in cost.
- **No maintenance window.** The service sits in the live path of customer
  conversations. Whatever changed, production kept serving.
- **Cost had to go down, not up.** Faster is easy if you may over-provision.
  This had to be faster *and* cheaper.
- **Ingest never stops.** Crawls, uploads and edits land continuously, so there
  is no quiet moment when anything is naturally in sync.

## What I built

### The source surface

A knowledge base is not a pile of text. It is whatever a customer can point at,
and each source type has its own parsing, chunking, refresh and failure
behaviour:

| Source | Modes | Ceiling per knowledge base |
| --- | --- | --- |
| **FAQs** | Authored question/answer pairs | — |
| **Websites** | **Exact** (one URL) · **Path** (a URL subtree) · **Domain** (everything under a host) | **7,000 URLs** |
| **Tables** | CSV upload · Google Sheets | **50,000 rows** |
| **Files** | Markdown · PDF · Word/Docs | **~40 files** |

The three website modes matter more than they look. *Exact* is a single page.
*Path* is "everything under `/docs`". *Domain* is "the whole site, and keep it
current". They are the same feature to a user and three very different problems
to schedule — the first is one fetch, the last is a crawl budget that has to be
re-spent every refresh cycle without ever becoming a denial-of-service tool
pointed at your own tenant.

The design decision underneath all of it: **normalise early**. Every source
type is parsed, chunked and embedded into one retrieval model, so nothing
downstream — ranking, filtering, the bots themselves — needs to know whether an
answer came from a PDF or row 4,812 of a spreadsheet.

### Websites: a crawler that schedules itself

Customers do not have small websites, and *domain* mode means we crawl all of
one. I designed **slot-based, account-level scheduling** for a Playwright
crawler: each account holds a bounded number of concurrent slots, work is
admitted only when a slot frees, and back-pressure propagates to the queue
rather than to memory.

Static and dynamic pages take different paths, because rendering a SPA costs an
order of magnitude more than fetching HTML and the two should not compete for
the same budget.

That design carries **200k+ requests a day across tenants** with predictable
resource use — and, more importantly, a pathological site slows down its own
account and nobody else's.

### Tables: query the file, don't load it

A 50,000-row sheet is not large until you load it to answer one question, and
then do that per tenant, continuously. At 250 MB and 100k rows the naive path is
a memory ceiling waiting to be hit in production.

I moved that path to **DuckDB over GCS streaming**: query the file where it
lives, project only the columns needed, never materialise the whole table. Peak
memory became a function of the query rather than of the file.

### Retrieval: move the index to a store built for the access pattern

The retrieval workload is search — filtered, ranked, hybrid lexical and vector
lookup over a large corpus. It was being served by a document database, which is
excellent at being a document database and mediocre at being a search engine.

I led the migration of **54M+ documents from MongoDB to OpenSearch**: a backfill
running against live traffic, dual-write through the cutover, then a per-tenant
switch of the read path so the blast radius of any problem was one account
rather than the platform.

That change is where most of the win came from — **p85 retrieval of around 10s
became a sub-second p95**, and the run rate dropped by roughly **$130,000 a
year**.

The lesson generalises: almost nothing gets fast by being rewritten. It gets
fast by moving data to a store designed for how you actually read it.

## The hard part

Not the backfill. Fifty-four million documents is a throughput problem, and
throughput problems are tractable.

The hard part was **agreeing what "the same results" meant.** A document store
and a search engine do not rank identically, and they should not — better
retrieval was the entire point. So "did the migration work?" could not be
answered by diffing result sets.

What made it answerable was instrumenting retrieval quality *before* the
cutover: capturing real queries, scoring what came back, and working with
product and customer-success teams on what a good answer actually looks like for
a support bot. That turned an argument about opinions into a comparison of
numbers, which is the only way a change like this gets signed off.

The second hard part is quieter: **every source type fails differently.** A
Google Sheet gets its permissions revoked. A PDF is a scan with no text layer. A
site adds a bot wall halfway through a crawl. Making those legible to a
non-technical customer — *this source is stale, and here is why* — is most of
the difference between a knowledge base people trust and one they stop updating.

## Where it landed

| | Before | After |
| --- | --- | --- |
| Retrieval latency | ~10s p85 | **&lt;1s p95** |
| Documents indexed | — | **54M+ migrated, 95M total** |
| Retrieval calls served | — | **1M/day** |
| Crawl throughput | best effort | **200k+ req/day**, scheduled |
| Infra run rate | baseline | **~$130k/yr lower** |
| Source types | — | **FAQs, websites, tables, files** |

Beyond the numbers: voice bots became viable on top of the Knowledge Base, which
they had not been at ten seconds.

## What I'd do differently

**Instrument retrieval quality on day one.** We built the measurement because we
needed it to justify a migration. It should have existed from the start — it is
the only signal that says whether the product is getting better, and
retrofitting it under deadline is the most stressful way to acquire it.

**Treat ingest as the product, not the plumbing.** The crawler was scoped as a
background job, and background jobs get background-job design. Ingest is
actually half the product: the difference between a good and a bad knowledge
base is usually decided upstream of retrieval entirely.
