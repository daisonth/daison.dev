---
title: WhoPacked
description: An X-ray for pump.fun coins. It shows who is really behind a coin's buyers.
date: 2026-12-29
status: active
url: https://whopacked.daison.dev
repo: https://github.com/daisonth/whopacked
image: ../../assets/projects/whopacked.png
imageAlt: WhoPacked's front page. Each suitcase is a coin being traded, and the things inside it are the wallets that hold it.
---

Open a coin on pump.fun and you'll see a price going up and a lot of people buying. What you won't see is that the
"people" might all be the same few wallets.

I looked at one coin that had 3,110 traders. 3,065 of them belonged to one group, buying the same coins together over
and over. On the chart it looked like a crowd. All of this is public, it's just buried in millions of transactions
nobody is going to read by hand.

So I built something that reads them for you. Paste a coin and you get a suitcase. Everything packed inside is a
wallet, and the bigger the thing, the more that wallet holds. If a bunch of wallets keep showing up together, I draw
them as a crew and give them a silly name, and you can follow that crew into every other coin they've touched. It's
live too, only a second or two behind the chain.

It didn't start out like this. The first version was long lists of addresses. Everything on it was correct, and it was
no fun at all. You had to study it to learn anything, so I threw that out and started drawing.

I'm careful about what it says. You'll see "6 of its 289 traders are one crew", but you'll never see the word "scam".
I can show you what happened. I can't tell you what somebody was thinking.

There's a lot you don't see as well. The website never touches the key to my data feed. A separate little program
holds it, and the site won't even start if the lock between the two isn't working. I also nearly had it copy every
single trade, until I worked out that would eat half the server's traffic for the month. Now it only looks closely at
a coin when someone opens it.

It won't catch everyone. It can't tell you who owns a wallet, and a group that's careful enough to never repeat itself
will get past it. But go and open a few suitcases. You'll look at those charts differently.

The code is [on GitHub](https://github.com/daisonth/whopacked) if you want to see how it works.
