---
title: Synchronization
description: What the Connector syncs, how sync products control it, the sync schedule, starting and pausing sync, and checking the results.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="Synchronization"
  lead="What can sync, who decides it, when it runs, and how to see that it worked." />

## What can sync

<CardGrid>
  <DataCard title="Pulled from Tally" :rows="[['Vouchers', 'Sales, purchase, receipt, payment, contra, journal, notes, orders…'], ['Masters', 'Ledgers, groups, stock items, units, godowns…'], ['Reports', 'Stock, TDS, GST, bank recon, cash flow, bills…']]">
    Read from the linked companies and delivered to Bizmitra, where your software collects them through the API.
  </DataCard>
  <DataCard title="Pushed into Tally" :rows="[['Invoices and vouchers', 'Created by your software through the API'], ['Masters', 'When allowed']]">
    Your software sends them to the API; the Connector imports them into Tally and reports back.
  </DataCard>
</CardGrid>

## Who decides what syncs

Two settings together decide it:

1. **The application's sync products** in the Developer Portal (Applications › your application › **Assigned products — sync permissions**). Only ticked products sync. A customer can be given fewer with customer-specific scopes. Changes reach the Connector within about a minute.
2. **The linked companies** on the Connector (Companies). Only linked, open companies are read.

<Shot id="p-app-products" />

The portal's labels are of the form **Push: Sales invoice**, **Pull: Purchase**, **Push: Masters**, **Report: Stock summary**, **Report: GST (GSTR-1 + GSTR-3B)**. On the Connector, a voucher type that isn't granted appears in Sync as "(Not granted)".

## When sync runs: the schedule

<Shot id="c-settings-schedule" />

| Setting | What it does | Default |
|---|---|---|
| **Sync mode** | **Business hours**: light syncs and GST during the day, full sync and heavy reports after hours. **Around the clock**: everything all the time. **Paused**: nothing new starts; pending work is kept. | Business hours |
| **Business hours** | The day window, in 24-hour HH:MM | 09:00–19:00 |
| **Business days** | Which days count as business days | Mon–Sat |
| **Time zone** | Leave empty to use this computer's clock | This computer |
| **Run full sync and heavy reports outside business hours** | Stock summary, cash flow, ledgers, financial statements and other large reports wait until after hours. GST still refreshes hourly. | On |
| **Check interval** | How often the Connector looks for new vouchers (15–3600 seconds). Under 30 seconds can slow Tally on a busy book. | 90 seconds |
| **Sync window** | Which dates to pull: current financial year (from Tally), a chosen year, custom dates, from a date onwards, or the entire book | Current financial year |

The schedule is shown on Home ("Business hours mode (09:00–19:00)").

<Shot id="c-home-business-hours" />

## Start, pause and resume

| Action | Where | What happens |
|---|---|---|
| **Sync now** | Home, Sync header, Ctrl+Shift+S | Runs a sync at once, even when paused or outside business hours |
| **Pause** / **Resume** | Sync header, Home, Settings › Sync mode | Automatic sync off and on; pending work is kept |
| **Pause syncing** / **Resume syncing** | Companies › a company | Just that company |
| **Stop syncing…** | Companies › a company | The company stops syncing; nothing synced is deleted |

<Shot id="c-home-sync-paused" />

## Checking that it worked

<Shot id="c-home-sync-running" />

<Shot id="c-sync-vouchers" />

**Vouchers** shows each voucher's stage. **From Tally:** Found in Tally → Pulled → **Collected** (your software has read it) or **Failed**. **To Tally:** Sent to Tally → **In Tally**, or **Failed** (with the reason and **Retry**).

<Shot id="c-sync-reports" />

**Reports** shows each report's status: Available; Not enabled for this company (ask the developer to tick it); Waiting (runs after business hours); Last pull failed (retried next cycle); Not pulled yet.

<Shot id="c-sync-history" />

**History** keeps every sync cycle for 30 days, with Completed, Partial or Failed, and the error code when something went wrong.

On the developer side, the portal's **Monitor › Sync Operations** and each company's live health show the same picture.

## When sync fails

| You see | Meaning | What to do |
|---|---|---|
| "Sync failed — Tally stopped answering" | Tally stopped responding mid-sync | Make sure Tally is responsive, then **Retry** |
| "Sync failed — the server could not be reached" | No connection to Bizmitra | Check the internet, then **Retry** |
| "Part of the sync failed" | One part failed; the rest went through | **Retry now** |
| "Sync failed — it stopped on an unexpected error" | An error inside the Connector | **Retry**; if it repeats, **Copy diagnostics** for support |
| Invoices in **Needs attention** | Tally refused an invoice (for example a missing voucher type or ledger) | Fix it in Tally, then **Retry selected** |

<Shot id="c-home-sync-failed" />

A failed cycle is retried on the next cycle on its own. More: [Troubleshooting](/developer/connector-guide/troubleshooting#sync).

## Next step

Learn every message the apps can show: [Troubleshooting](/developer/connector-guide/troubleshooting).
