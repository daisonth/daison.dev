---
title: ACL Sons
description: An online shop for a family grain and spice business in Kerala, trading since 1935.
date: 2026-09-26
status: active
url: https://dev.aclsons.com
repo: https://github.com/Aclsons/aclsons-go
image: ../../assets/projects/aclsons-shop.png
imageAlt: The ACL Sons shop. A photo of nuts and dried fruit at the top, and the product categories below it.
---

## The problem

A shop that has sold rice, pulses and spices since 1935 wanted to take orders online. The people running it also needed to
change prices, products and photos themselves, without calling a developer.

## What it does

Customers browse, fill a cart, and order for pickup or delivery, with or without an account. Behind it is an admin
panel for products, orders, customers and the words on the home page. It works on a phone and installs like an app.

## Decisions I'd make again

**The server sets the price.** The browser sends only which product and how many. The price is looked up when the order is
placed and saved with it, so nobody can edit a total, and changing a price later doesn't change old orders.

**Money is whole numbers.** Prices are stored in paise, not in rupees with a decimal point, so sums don't pick up rounding errors.

**Changes show straight away.** When someone at the shop edits a product, the next person to open the page sees it.
Nothing has to be rebuilt.

**Every edit leaves a trace.** The history shows who changed what, with the old value next to the new one. People who only
write the page content can't open the orders.

**One server, one database file.** A shop this size doesn't need more. There is less to pay for, and less to break.

## What it doesn't do yet

Payment is cash on delivery only, and delivery covers just a few postcodes in Kochi.
