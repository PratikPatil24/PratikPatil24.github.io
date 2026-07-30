---
title: "Four consumer products on public chains, where mistakes are permanent"
summary: "An NFT marketplace, a decentralised exchange, a mass-payment module and a games platform — led end to end at CakeSoft — plus the on-chain traceability work that followed at Turtlemint."
org: "CakeSoft · Turtlemint"
period: "2020 — 2023"
order: 4
featured: false
tags:
  - Solidity
  - Ethereum
  - Polygon
  - Hyperledger Fabric
  - Earlier work
metrics:
  - label: "Products led"
    value: "4"
    note: "Marketplace, exchange, mass payments, games"
  - label: "Years on-chain"
    value: "3"
    note: "Before I moved to AI platforms full time"
  - label: "Token standards"
    value: "3"
    note: "ERC-721, ERC-1155 and ERC-20, plus Hyperledger Fabric"
seoDescription: "Leading four consumer financial products on public chains at CakeSoft, and on-chain insurance traceability at Turtlemint — earlier work that shaped how I build AI platforms now."
---

## The problem

Consumer financial products on a public chain have a property almost no other
software has: **you cannot take it back.** There is no hot-fix on a deployed
contract, no quiet re-run of a bad job, no patch that makes yesterday's state
different. Every transition is public, permanent, and denominated in someone
else's money.

At CakeSoft I led development on four products with exactly that property.

At Turtlemint afterwards the question was narrower: insurance customers cannot
see what happens to a policy or a claim between submission and settlement, and a
status column in a database is not evidence — anyone with write access can
change it.

## The constraints

- **No rollback.** The deploy *is* the release. Design has to happen before the
  code, because after it there are no second chances.
- **Every operation has a price.** Gas turns inefficiency into a line item the
  user pays, so the cost of each call is a design input rather than an
  afterthought.
- **State is public.** Anyone can read everything, so no assumption can stay
  private.
- **Real money, small team.** I was the primary engineer across contracts,
  backend and integration on each product.

## What I built

### CakeSoft — four products, led end to end

**NFT marketplace** on ERC-721 and ERC-1155, covering fixed-price sales and
auctions. Auctions are where the interesting failure modes live: settlement,
refunds, and what happens when a transaction lands after the auction closed.

**A customised decentralised exchange** with multi-entity fee distribution
handled inside the swap itself rather than reconciled afterwards, so fees split
across several parties atomically with the trade.

**A mass-payment module** that turns a CSV upload into bulk transactions —
cutting both the manual effort of paying many people and the gas cost of doing
it one transfer at a time.

**A games platform** with transparent pot distribution and automated settlement,
where the payout logic being publicly auditable *is* the product.

### Turtlemint — traceability, used narrowly

Web3 workflows on **ERC-20, NFTs, Hyperledger Fabric and Polygon**, giving parts
of the policy and claims path a durable, tamper-evident record: what happened,
when, and in what order.

The honest assessment is the useful part. The technology was right for
**auditability** and wrong for nearly everything else in the product. Knowing
which is which is the skill — and it is why this page is filed under earlier
work rather than led with.

## The hard part

**Designing for the mistake you cannot undo.**

Every other environment I have worked in lets you ship, watch, and correct.
Immutability removes the third step, which changes the first two: you write the
migration plan before the feature, you reason about the failure path before the
happy path, and you accept that "we'll fix it in the next release" is not
available to you.

It is a slow, uncomfortable way to work, and it is the single most useful habit
I took out of it.

## Where it landed

- **Four consumer products** shipped at CakeSoft, each led end to end.
- Fee distribution, auction settlement and bulk payouts working atomically
  rather than reconciled after the fact.
- Insurance workflows with a tamper-evident audit trail across policy and claim
  events.

## What carried over

Three things I use every week on AI platforms — which is the reason this page
exists at all:

**Design for the failure you cannot undo.** Writing the migration plan before
the feature is exactly what a 54-million document migration on live traffic
needs — see [the knowledge base rebuild](/work/ai-knowledge-base).

**Gas is a latency budget with a currency symbol.** Knowing the cost of every
operation and removing the ones you do not need is the same discipline as
optimising a retrieval path.

**Public state forces honest interfaces.** When anyone can read your data you
stop relying on private assumptions, and that produces better API design in any
domain — including deciding what an agent is allowed to touch.
