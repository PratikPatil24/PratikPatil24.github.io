---
title: "Traceable insurance workflows on-chain"
summary: "An earlier chapter — ERC-20, NFT and Hyperledger Fabric workflows for insurance transparency at Turtlemint, and consumer financial products on public chains before that."
org: "Turtlemint · CakeSoft"
period: "2020 — 2023"
order: 4
featured: false
tags:
  - Solidity
  - Polygon
  - Hyperledger Fabric
  - Earlier work
metrics:
  - label: "Years on-chain"
    value: "3"
    note: "Before I moved to AI platforms full time"
  - label: "Products shipped"
    value: "5"
    note: "Marketplace, DEX, mass payments, games, insurance traceability"
seoDescription: "Earlier work: on-chain insurance traceability at Turtlemint, and NFT marketplace, DEX and mass-payment products at CakeSoft."
---

## Why this is filed under "earlier"

I spent three years building on public chains, and it is not what I do now.
It is here because it explains how I think, not because it is the headline.

If you want the version that matters: **blockchain is where I learned to build
systems where mistakes are permanent.** You cannot hot-fix a deployed contract.
You cannot quietly re-run a job. Every state transition is public and every bug
has a price attached, denominated in someone else's money.

That is an unusually good school for the AI platform work I do now, where the
failure mode is subtler but the discipline is the same: bound the blast radius,
make behaviour reviewable before it ships, and assume you will be wrong about
something.

## Turtlemint — traceability where it was actually useful

Insurance has a real transparency problem: a customer cannot see what happened
to their policy or their claim between submission and settlement.

I built Web3 workflows using **ERC-20, NFTs, Hyperledger Fabric and Polygon**
to make parts of that path traceable — a durable, tamper-evident record of what
happened and when, rather than a state field in a database that anybody with
write access can change.

The honest assessment: the technology was right for *auditability* and wrong for
almost everything else in the product. Knowing which is which is the useful
part, and it is the reason I do not lead with it.

## CakeSoft — consumer products on public chains

Before Turtlemint I shipped four things at CakeSoft, all of them handling real
money:

- **NFT marketplace** supporting ERC-721 and ERC-1155 with both fixed-price and
  auction flows. Auctions are where the interesting failure modes live —
  settlement, refunds, and what happens when a transaction lands late.
- **A customised decentralised exchange** with multi-entity fee distribution, so
  fees split across several parties as part of the swap rather than as an
  afterthought.
- **A mass-payment module** taking a CSV upload and turning it into bulk
  transactions, which cut both the manual effort and the gas cost of paying a
  lot of people at once.
- **A games platform** with transparent pot distribution and automated
  settlement.

## What carried over

Three things, all of which I use every week now:

1. **Design for the failure you cannot undo.** Immutability makes you write the
   migration plan before the feature. That habit is exactly what a 54-million
   document migration on live traffic needs.
2. **Gas is a latency budget with a currency symbol.** Optimising contract calls
   is the same discipline as optimising a retrieval path — know the cost of
   every operation and stop doing the ones you do not need.
3. **Public state forces honest interfaces.** When anyone can read your data,
   you stop relying on private assumptions. That produces better API design in
   any domain.
