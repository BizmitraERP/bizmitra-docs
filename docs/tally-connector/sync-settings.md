# Sync settings

These settings control **how hard the Connector works Tally**. They exist because of one fact about TallyPrime, and everything here follows from it.

## Why this matters

Tally's HTTP gateway is not a background service. It is served on the same thread that draws Tally's window, so **while Tally is producing data for the Connector it can do nothing else** — the window stops repainting and other requests wait.

That leads to the single most useful insight in this documentation:

::: warning A "frozen" Tally is usually a working Tally
Tally not repainting during a sync is not a crash. It is Tally busy answering the Connector. The freeze is the symptom of sync progressing, not of something being broken.
:::

So the goal is never "sync less". It is **sync the heavy things when nobody is using Tally**.

## Light work and heavy work

The Connector separates its own work into two classes, and the settings below treat them differently.

| | What it is | Cost to Tally |
|---|---|---|
| **Light** | The regular check for changed vouchers, plus invoices and orders pushed into Tally by a user | Small, frequent |
| **Heavy** | The first bulk pull of a book, and report snapshots such as stock, financial statements, ledgers and bank reconciliation | Large, occasional |

Light work is what makes the integration feel live. Heavy work is what makes Tally stutter. Business hours mode keeps the first and defers the second.

### Masters refresh during the day too

Ledgers, voucher types, stock items and the other masters are neither fully light nor fully heavy. A voucher type or ledger edited this morning is needed this morning, so masters keep refreshing during business hours on their own slower schedule: at most once an hour by default, more often outside business hours. Pausing still holds them back, and so do the first few quiet minutes after Tally starts.

::: info Upgrading from v0.0.51 or earlier
On those versions masters counted as heavy work and waited for off-hours. On a computer switched off every evening, off-hours never came, and masters could fall weeks out of date while vouchers kept syncing normally. Updating fixes it.
:::

### Reports are spread out

Even outside business hours, the Connector runs **at most one heavy report per cycle** and pauses briefly between its requests to Tally, so that no single burst holds Tally for long. Ledger and bank reconciliation reports read only the current period, not the whole book. A sync you start yourself with **Sync now** is not held back by any of this.

## Sync modes

**Settings → Sync schedule → Sync mode.**

| Mode | Behaviour |
|---|---|
| **Business hours** | Inside your window, only light work runs; heavy work waits for off-hours. Outside the window, everything runs. The default |
| **Around the clock** | Everything runs whenever it is due |
| **Paused** | No new automatic work starts |

### Business hours

The default, and the right answer whenever someone is using Tally interactively on the same machine. Your team keeps a responsive Tally all day, and the expensive passes run after hours.

### Around the clock

Fine where nothing competes for Tally — a small book, or a machine nobody works on directly. It is the old **Normal** mode under a clearer name.

### Paused

Stops new automatic work. What it does **not** do:

- It does not cancel work already in flight — the current cycle finishes.
- It does not discard pending jobs. They stay queued and run when you unpause.
- It does not unlink anything.

Use it while repairing data in Tally, during a Tally version upgrade, or when asked to by support. Unpausing restores your previous schedule exactly — pausing does not overwrite your business-hours configuration.

## Configuring business hours

These fields become editable once the mode is **Business hours**.

| Field | Default | Notes |
|---|---|---|
| **Business hours** | `09:00` – `19:00` | 24-hour clock. A window that crosses midnight (e.g. `22:00`–`06:00`) is handled correctly |
| **Business days** | Mon – Sat | Days the window applies to. A day left unticked is treated as entirely off-hours |
| **Time zone** | Blank | Blank means the machine's own clock — right for a Connector sitting in your office. Set an IANA name such as `Asia/Kolkata` when the machine's clock is not in your business's timezone |
| **Run full sync and heavy reports outside business hours** | On | Leave it on. Turning it off means heavy work only ever runs when someone triggers it. Stock summary, cash flow, ledgers, financial statements and other large reports wait until after hours; GST still refreshes hourly |

::: tip Set the window wider than your working day
If people occasionally work until 20:00, set the window to 20:00. Heavy work starting while one person is still in Tally is exactly what this mode exists to prevent.
:::

### A worked example

A six-day office, 09:30 to 19:30, machine clock correct:

| Setting | Value |
|---|---|
| Sync mode | Business hours |
| Business hours | `09:30` to `19:30` |
| Business days | Mon, Tue, Wed, Thu, Fri, Sat |
| Time zone | *(blank)* |
| Run full sync and heavy reports outside business hours | On |

Result: invoices and orders keep flowing all day, changed vouchers are picked up continuously, and masters refresh about hourly. The bulk pull and report snapshots run from 19:30 and all day Sunday.

The schedule is also shown on **Home** (for example "Business hours mode (09:00–19:00)"). See it on screen: [the schedule settings](/developer/connector-guide/synchronization#when-sync-runs-the-schedule).

## Check interval

**Settings → Sync schedule → Check interval**, in seconds: how often the Connector looks for new vouchers. Default 90; permitted range 15 to 3600. Under 30 seconds can slow Tally on a busy book.

This is how often the light cycle runs. Shorter is not better — each cycle takes a turn at Tally's single request slot.

| Interval | Suitable for |
|---|---|
| 15 – 30s | Only where near-real-time matters and the book is small. The app warns below 30s |
| 60 – 120s | The sensible range for most installations |
| 300s+ | Large books, or a busy Tally where responsiveness beats freshness |

## How much history to sync

**Settings → Sync schedule → Sync window** decides how far back the Connector reads.

| Option | Use |
|---|---|
| **Current financial year (from Tally)** | The default and the right answer almost always. The year comes from the company's own *Books beginning from* date, so a book that starts in January gets its real year rather than an assumed April–March one |
| **A financial year…** | A specific past year, on the April–March calendar |
| **Custom dates…** | A specific period, from and to |
| **From a date onwards…** | Everything since a cutover date |
| **Entire book (all years)** | Rarely. Prior years nobody asked for get carried through every full scan |

::: warning "Entire book" scales with your history, not your needs
On one production book this meant 21,000 vouchers from a closed prior year being re-read on every full pass, on top of the 19,000 anyone cared about. Choose the narrowest window that covers what you actually need.
:::

## What can sync, and who decides

| Direction | What | Examples |
|---|---|---|
| **Pulled from Tally** | Read from the linked companies and delivered to Bizmitra, where your provider's software collects them through the API | Vouchers (sales, purchase, receipt, payment, contra, journal, notes, orders…), masters (ledgers, groups, stock items, units, godowns…), reports (stock, TDS, GST, bank reconciliation, cash flow, bills…) |
| **Pushed into Tally** | Your provider's software sends them to the API; the Connector imports them into Tally and reports back | Invoices and vouchers created by their software; masters, when allowed |

Two settings together decide what syncs:

1. **The application's sync products** in the Developer Portal (Applications › your application › **Assigned products — sync permissions**). Only ticked products sync. A customer can be given fewer with customer-specific scopes. Changes reach the Connector within about a minute. The portal's labels look like **Push: Sales invoice**, **Pull: Purchase**, **Push: Masters**, **Report: Stock summary**, **Report: GST (GSTR-1 + GSTR-3B)**. On the Connector, a voucher type that isn't granted appears in **Sync** as "(Not granted)". If something you expect is missing, ask your provider to check these products.
2. **The linked companies** on the Connector (**Companies**). Only linked, open companies are read.

See it on screen: [Who decides what syncs](/developer/connector-guide/synchronization#who-decides-what-syncs).

## Start, pause and resume

| Action | Where | What happens |
|---|---|---|
| **Sync now** | Home, the Sync header, Ctrl+Shift+S | Runs a sync at once, even when paused or outside business hours |
| **Pause** / **Resume** | The Sync header, Home, Settings › Sync mode | Automatic sync off and on. Pending work is kept |
| **Pause syncing** / **Resume syncing** | Companies › a company | Just that company |
| **Stop syncing…** | Companies › a company | The company stops syncing. Nothing synced is deleted |

## Checking that it worked

**Sync → Vouchers** shows each voucher's stage:

- **From Tally:** Found in Tally → Pulled → **Collected** (your provider's software has read it) or **Failed**.
- **To Tally:** Sent to Tally → **In Tally**, or **Failed** (with the reason and **Retry**).

**Vouchers by type** counts each type as In Tally, Pulled, Still to pull, Collected and Failed, for the period you pick (Today, Yesterday, Last 7 days, This month, All scanned).

**Sync → Reports** shows each report's status:

| Status | Meaning |
|---|---|
| Available | The report has data |
| Not enabled for this company | Ask your provider to tick it in the application's sync products |
| Waiting | Runs after business hours |
| Last pull failed | Retried next cycle |
| Not pulled yet | It has not run yet |

**Sync → History** keeps every sync cycle on this PC for 30 days, with Completed, Partial or Failed and the error code when something went wrong. Filter by **All / Successful / Failed / Partial**; select a cycle to see what went wrong, and **Copy details** for support. Your provider sees the same picture in the portal's **Monitor › Sync Operations** and on each company's live health.

See it on screen: [Checking that it worked](/developer/connector-guide/synchronization#checking-that-it-worked).

## When a sync fails

| You see | Meaning | What to do |
|---|---|---|
| "Sync failed — Tally stopped answering" | Tally stopped responding mid-sync | Make sure Tally is responsive, then **Retry** |
| "Sync failed — the server could not be reached" | No connection to Bizmitra | Check the internet, then **Retry** |
| "Part of the sync failed" | One part failed; the rest went through | **Retry now** |
| "Sync failed — it stopped on an unexpected error" | An error inside the Connector | **Retry**; if it repeats, **Copy diagnostics** for support |
| Invoices in **Needs attention** | Tally refused an invoice (for example a missing voucher type or ledger) | Fix it in Tally, then **Retry selected** |

A failed cycle is retried on the next cycle on its own. Codes and the full list are in [Troubleshooting](/tally-connector/troubleshooting#sync).

## If Tally still feels slow

In order:

1. **Update the Connector.** Several fixes specifically reducing its load on Tally have shipped; an old build can hold Tally far longer than a current one.
2. **Switch to Business hours mode** and set the window to your real working day.
3. **Narrow the sync window** to the current financial year.
4. **Lengthen the check interval** to 120s or more.
5. **Contact your provider.** Finer controls — how large a share of Tally's time the Connector may take, and how large each export chunk is — can be tuned remotely. The change reaches the Connector on its next check-in, with no reinstall and no restart.

::: tip Leaving it running is safer than switching it off
Backlog is what makes the next run heavy. A Connector stopped for a week faces a week of catch-up when it starts. If the machine must be shut down — an instance you power up for an hour each evening, say — tell your provider, because that shapes how they tune it.
:::

## Related

- [Health checks](/tally-connector/health) — what the Connector says about its own state
- [Troubleshooting](/tally-connector/troubleshooting) — when Tally freezes or nothing syncs
- [FAQ](/tally-connector/faq)
