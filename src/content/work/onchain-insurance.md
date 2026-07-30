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
software has: **you cannot take it back.**

- No hot-fix on a deployed contract.
- No quiet re-run of a bad job.
- No patch that makes yesterday's state different.

Every transition is public, permanent, and denominated in someone else's money.
At CakeSoft I led development on four products with exactly that property.

At Turtlemint afterwards the question was narrower: insurance customers cannot
see what happens to a policy between submission and settlement — and a status
column in a database is not evidence, because anyone with write access can
change it.

## The constraints

- **No rollback.** The deploy *is* the release. Design happens before the code,
  because after it there are no second chances.
- **Every operation has a price.** Gas turns inefficiency into a line item the
  user pays.
- **State is public.** No assumption stays private.
- **Real money, small team.** I was the primary engineer across contracts,
  backend and integration on each product.

## What I built

### 1 · CakeSoft — four products, led end to end

- **NFT marketplace** on ERC-721 and ERC-1155 — fixed-price sales and auctions.
  Auctions are where the interesting failure modes live: settlement, refunds,
  and what happens when a transaction lands after the auction closed.
- **A customised decentralised exchange** with multi-entity fee distribution
  handled *inside* the swap rather than reconciled afterwards, so fees split
  across parties atomically with the trade.
- **A mass-payment module** turning a CSV upload into bulk transactions —
  cutting both the manual effort of paying many people and the gas cost of doing
  it one transfer at a time.
- **A games platform** with transparent pot distribution and automated
  settlement, where the payout logic being publicly auditable *is* the product.

### 2 · Turtlemint — traceability, used narrowly

- Web3 workflows on **ERC-20, NFTs, Hyperledger Fabric and Polygon**.
- A durable, tamper-evident record across the policy and claims path: what
  happened, when, and in what order.

> The honest assessment is the useful part: the technology was right for
> **auditability** and wrong for nearly everything else in the product. Knowing
> which is which is the skill — and why this is filed under earlier work rather
> than led with.

## The hard part

**Designing for the mistake you cannot undo.**

Every other environment lets you ship, watch, and correct. Immutability removes
the third step, which changes the first two:

- You write the migration plan **before** the feature.
- You reason about the failure path **before** the happy path.
- "We'll fix it in the next release" is not available to you.

A slow, uncomfortable way to work — and the single most useful habit I took out
of it.

## Where it landed

- **Four consumer products** shipped at CakeSoft, each led end to end.
- **Fee distribution, auction settlement and bulk payouts** working atomically
  rather than reconciled after the fact.
- **Insurance workflows with a tamper-evident audit trail** across policy and
  claim events.

## What carried over

Three things I use every week on AI platforms — which is why this page exists at
all:

- **Design for the failure you cannot undo.** Writing the migration plan before
  the feature is exactly what a 54-million document migration on live traffic
  needs — see [the knowledge base rebuild](/work/ai-knowledge-base).
- **Gas is a latency budget with a currency symbol.** Knowing the cost of every
  operation and removing the ones you do not need is the same discipline as
  optimising a retrieval path.
- **Public state forces honest interfaces.** When anyone can read your data you
  stop relying on private assumptions — which produces better API design in any
  domain, including deciding what an agent is allowed to touch.
