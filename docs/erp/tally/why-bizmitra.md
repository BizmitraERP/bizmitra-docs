---
title: Why use Bizmitra ERP with Tally
description: Bizmitra ERP is a cloud ERP built for TallyPrime users. Your team works from anywhere on web and mobile, and you choose exactly what syncs with Tally.
---

# Why use Bizmitra ERP with Tally

Bizmitra ERP is cloud-based ERP software that works on top of TallyPrime. It is designed specifically for businesses that already run their books in Tally.

You keep Tally. Bizmitra gives the rest of your team a way to work with it from anywhere.

## Bizmitra in front, Tally behind

The simplest way to picture it: **Bizmitra is the front end, Tally is the back end.**

```mermaid
flowchart LR
    F["<b>Field staff</b><br/>mobile app"] --> B["<b>Bizmitra ERP</b><br/>in the cloud"]
    R["<b>Branches and<br/>operations staff</b><br/>desktop or laptop"] --> B
    B <-->|"you choose what syncs"| T["<b>TallyPrime</b><br/>at your office"]
    A["<b>Accounts team</b>"] --> T
```

- **Field staff, remote branches and operations staff** work in Bizmitra from wherever they are, on a desktop, a laptop or a phone.
- **The accounts team** stays in TallyPrime at the central office, and syncs the data between the two whenever they choose.

Because the sync is in your hands, you get the reach of a cloud system without giving up control of your Tally books.

## Work from any device

Your team can use Bizmitra through:

- the Bizmitra website, from any computer
- the Android app
- the iOS app

Nobody needs to be sitting at the machine that runs Tally.

## What it changes for each person

### Field and sales staff

Salespeople who live on their phones can do their whole job on the spot:

- **Create sales orders and sales invoices** with line items, at the customer's location.
- **Print them** in a normal format or on a thermal printer, including a handheld one.
- **Share them** with the customer right away on WhatsApp.
- **Get the correct number every time.** Every sales invoice and sales order gets the right next number in its series. See [below](#invoice-and-order-numbers) for how that works when several people bill at once.
- **Check stock** and the godowns it is allocated to before promising anything.
- **See a party's balance** without calling anyone.

#### Invoice and order numbers

Two or more salespeople can create an invoice or sales order at the same moment, and their create screens may all show the same next number. That number is only a preview.

When each person taps **Submit**, Bizmitra checks the next available number in the series, following your numbering rule, and assigns it then. Every saved invoice and order gets its own correct number, even if the screens showed the same one.

### The accounts team

- **No re-entry.** Invoices and orders raised in Bizmitra don't have to be typed into TallyPrime again.
- **Sync when it suits you.** The office decides when transactions move between Bizmitra and Tally.
- **Fewer interruptions.** Field staff no longer call the office to ask about a party's balance or what's in stock.

### The business owner

- **Decide who sees what.** An authorised user sets roles and rights for each salesperson: what they can open, and how much they can do.
- **Decide what syncs.** You choose which voucher types and which data go to Bizmitra. See the next section.

## How Bizmitra syncs with Tally

Bizmitra ERP connects to Tally in two ways. Today they do different jobs.

| | **Tally TDL** | **Bizmitra Connector** <Badge type="warning" text="Private beta" /> |
|---|---|---|
| What it is | A Bizmitra TDL (`.tcp` file) that runs inside TallyPrime | A Windows desktop app that runs alongside TallyPrime |
| What it does today | **Syncs your masters and transactions** | **Live Tally reports only.** Masters and transactions don't sync through it yet for ERP users |
| How you get it | Download the Bizmitra TCP from your Bizmitra dashboard, attach it to Tally, and follow the setup instructions | By invitation only, for a limited set of Bizmitra ERP customers |
| How it reaches Tally | From inside Tally itself | Over a local port on your machine that is not exposed to the internet |

### What you control with the TDL

| | Synced? |
|---|---|
| **Masters** | **Always, all of them.** The TDL doesn't let you pick individual masters. |
| **Transactions** | **Only the voucher types you choose.** |

You choose by voucher type, in TallyPrime. Each voucher type has a **Sync to Bizmitra** option:

- Set to **Yes**: every transaction of that voucher type syncs to Bizmitra.
- Otherwise: transactions of that voucher type stay in Tally only.

[Sync transactions](/erp/tally/sync-transactions) will walk through setting this up, step by step with screenshots.

::: info Coming to the Connector
Syncing masters and transactions through the Connector will be rolled out to ERP users in phases. When it arrives, you'll stay in control: only an authorised person can allow or block what syncs, from the Connector app or from Bizmitra ERP.
:::

## Sync only what you need

This is what sets Bizmitra apart: **it never forces you to sync all your transactions from Tally.**

Beyond the masters, you choose what moves. For example, a distributor might sync only:

- sales data
- stock positions
- godowns

That's enough for their sales team to work. They don't have to bring payments, purchase invoices or the rest of the books into Bizmitra just to make it work.

The business owner decides and controls which voucher types, and which voucher data, sync to Bizmitra ERP.

## Live Tally reports without syncing your books <Badge type="warning" text="Private beta" />

Even a business that syncs only its sales invoices can view Tally reports from a remote computer or the mobile app. The reports come straight from TallyPrime, so they are always up to date.

In other words, **you don't have to sync all your data to Bizmitra ERP to see real-time figures from Tally.**

::: info Private beta
Live reports are still being built. They are available to selected customers only, and they need the [Bizmitra Connector](/tally-connector/) app running alongside TallyPrime. [Contact Bizmitra](https://bizmitra.io/contact) if you'd like to take part.
:::

## Next steps

| I want to&nbsp;… | Go to |
|---|---|
| Understand how the two connect | [How Tally connects with Bizmitra ERP](/erp/tally/connect) |
| Choose which Tally company to sync | [How to sync a Tally company to Bizmitra](/erp/tally/company-sync) |
| Install the Windows Connector | [Tally Connector](/tally-connector/) |
| See everything in the ERP | [All ERP docs](/erp/) |
