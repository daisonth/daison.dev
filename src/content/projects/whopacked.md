---
title: WhoPacked
description: An X-ray for pump.fun coins. It shows who is really behind a coin's buyers.
date: 2026-12-29
status: active
url: https://whopacked.daison.dev
image: ../../assets/projects/whopacked.png
imageAlt: WhoPacked's front page. Each suitcase is a coin being traded, and the things inside it are the wallets that hold it.
---

## The problem

A coin on pump.fun can show thousands of buyers and still have almost nobody behind it. In one coin I looked at,
3,065 of its 3,110 traders were a single group of wallets, buying the same coins together again and again. The chart
looked like a crowd.

All of this is public on the blockchain. It's just not something a person can read.

## What it does

You paste a coin and see a suitcase. Everything inside is a wallet, and bigger things hold more. Wallets that keep
turning up together are drawn as one group, with a made-up name, and you can follow that group to every other coin it has been in.

It updates live, a second or two behind the chain.

## Decisions I'd make again

**Pictures before tables.** The first version was lists of addresses. It was correct, and you had to study it to
learn anything.

**Say what happened, not what it means.** The site says "6 of its 289 traders are one crew". It never says
"scam". The first is a record. The second is a guess about somebody.

**Keep the key away from the website.** Only one small program holds the key to the paid data source. The public website
can't read it, can't open outgoing connections, and refuses to start if that lock doesn't hold.

**Measure before paying for data.** Copying every trade would have used about half of the server's monthly traffic. Watching
balances, and looking up a coin when somebody opens it, costs a small part of that.

## What it can't do

It can't tell who owns a wallet, or why wallets move together. A careful group that never repeats itself will slip
through.
