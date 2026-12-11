# FAQ

## Companies

### I added the wrong company yesterday. Do I need a new Connector installer?

No. Pairing registers the **machine**, not a company. Once a machine is paired you can link, unlink and re-link companies as often as you like.

Open **Companies → Linked**, select the wrong company, choose **Stop syncing…**. Then switch to the **Available in Tally** tab, choose **Refresh from Tally**, and **Add** the right one.

Step by step in [Adding and changing companies](/tally-connector/companies#replace-one-company-with-another).

### Do I need a new pairing code to add a company?

No. A pairing code is used once, when the machine is first set up. Adding companies afterwards needs no code.

### My provider created a new company for me. How do I get it?

It reaches your machine automatically — companies created under your customer record are granted to your already-paired machines with no re-pairing.

Open **Companies → Available in Tally**, choose **Add** on the Tally company you want, and the new Bizmitra company will be in the picker. If the Connector has been open for a long time, restart it first.

### Can one Connector sync several companies?

Yes, and it is the normal arrangement. Each company syncs independently and can be paused on its own.

They all share one TallyPrime, though, so more linked companies means more work queued against the same instance. If Tally starts feeling slow, see [Sync settings](/tally-connector/sync-settings).

### Can one computer serve several unrelated businesses?

Yes. Each business is a separate **customer profile** — its own pairing, its own linked companies, its own history — and you switch between them in **Settings → Advanced**. Only one profile is active at a time. See [Several customers on one computer](/tally-connector/companies#several-customers-on-one-computer).

### Which companies does the Connector read?

Only the companies you **link** under **Companies**, and only while they are open in Tally. Other companies in the same Tally are never read.

### What is "Company Number"?

Tally's own number for a company in its company list. It is meaningful only inside your Tally installation — it is not a Bizmitra identifier and two unrelated businesses can both have the same company number.

The Connector shows it purely so you can tell similarly-named companies apart.

### The company I want is not in the list

Which list is missing it tells you who fixes it.

| Missing from | Cause | Fix |
|---|---|---|
| **Companies → Available in Tally** | Not open in Tally | Open it in Tally, then **Refresh from Tally** |
| The Bizmitra picker | Not created or not attached to your customer | Ask your provider |

Full table in [Adding and changing companies](/tally-connector/companies#when-a-company-does-not-appear).

### Can I pause syncing?

Yes: **Pause** on Home or the Sync header, or **Settings → Sync schedule → Sync mode → Paused**. One company can be paused from **Companies**. Pending work is kept, and **Resume** carries on.

### What is the difference between pausing and stopping sync?

**Pause syncing** is temporary and keeps the link — use it for a month-end close or an audit, then **Resume syncing**. **Stop syncing** removes the link entirely; you re-link from **Companies → Available in Tally** if you want it back.

Neither deletes any data.

## Tally performance

### Tally hangs when the Connector is running. What do I do?

Most often, Tally is not hanging — it is working.

Tally serves its data gateway on the same thread that draws its window, so while it is producing an export it cannot repaint. A freeze during sync is the symptom of sync progressing.

If the freezes are long or constant, in order:

1. Update the Connector — fixes that cut how long it holds Tally ship regularly.
2. Check the sync mode is **Business hours**, so heavy work defers to off-hours.
3. Narrow the sync window to the current financial year.
4. Lengthen the check interval to 120 seconds or more.
5. Ask your provider to tune it remotely — smaller export chunks turn one long freeze into several short ones.

Detail in [Troubleshooting](/tally-connector/troubleshooting#tally-hangs-or-feels-slow).

### Should I close Tally when it freezes during a sync?

No. Tally does not stop building an export because you stopped waiting for it, so force-closing discards the work and the Connector starts it again — with more to do than before. Wait for it to come back.

### Should I switch the Connector off during busy periods?

Pausing briefly to get through a deadline is reasonable. Leaving it off is not, because backlog is what makes the next run heavy — a week switched off means a week of catch-up.

Use **Business hours** mode instead. It keeps light sync running all day and moves only the expensive work to off-hours.

### Does the Connector slow Tally down because of CPU or memory?

No. Its footprint is negligible. What matters is the share of time it holds Tally's single request slot, which is exactly what the sync settings control.

## Sync settings

### How do I set business hours?

**Settings → Sync schedule.** Set **Sync mode** to *Business hours* — it is the default — then set the window, the days, and a time zone if the machine's clock is not in your business's timezone. Leave *Run full sync and heavy reports outside business hours* ticked.

Defaults are 09:00–19:00, Monday to Saturday. Full detail in [Sync settings](/tally-connector/sync-settings#configuring-business-hours).

### How do I pause syncing during business hours?

You probably want **Business hours** mode rather than a pause — it keeps invoices and changed vouchers flowing while deferring only the heavy work. A full pause stops everything, including invoices your team is trying to push into Tally.

If you do want everything stopped: **Settings → Sync schedule → Sync mode → Paused**.

### What happens to work in progress when I pause?

The cycle already running finishes. No new automatic work starts. Pending jobs stay queued and run when you unpause. Nothing is lost.

### Does pausing lose my business-hours settings?

No. Pause and the schedule are separate settings, so unpausing restores your configuration exactly as it was.

### What counts as "heavy" work?

The first bulk pull of a book, and report snapshots such as stock, financial statements, cash flow, ledgers and bank reconciliation. GST still refreshes hourly, even in Business hours mode.

"Light" work is the regular check for changed vouchers and the invoices and orders pushed into Tally by a user. Light work keeps running during business hours; heavy work is what defers.

### Do ledgers and voucher types refresh during business hours?

Yes, from v0.0.52. Masters refresh during the day on their own slower schedule, at most about once an hour by default, so a ledger or voucher type edited in the morning arrives the same day. Earlier versions deferred them to off-hours, which on a computer switched off at night meant never. If masters look stale, update the Connector first.

### A report says "Waiting" or "Last pull failed". Is something broken?

Usually not. **Sync → Reports** says why a report has no data yet:

| What it says | Meaning |
|---|---|
| **Waiting — runs after 19:00** (your business-hours end) | Business hours mode is holding this heavy report until the evening |
| **Waiting — runs on a later cycle** | Only one heavy report runs per cycle; this one's turn is coming |
| **Pulled — Tally has nothing for it** | It ran, and Tally had no data for this report in this company |
| **Last pull failed — retried next cycle** | It failed and will be tried again by itself. **Health → Checks → Reports** shows the cause |
| **Not enabled for this company** | The report is not switched on for this company. Ask your provider |

### Do I need to request the Balance Sheet, Trial Balance or P&L?

No, from v0.0.53. For companies that have financial statements enabled, they are pulled on the regular report schedule, each head with its parties (Sundry Debtors lists every debtor and what they owe, for example).

### How often should the Connector sync?

60 to 120 seconds suits most installations. Below 30 seconds the app warns you, because frequent cycles compete with your own use of Tally. Large or busy books are usually better at 300 seconds or more.

### How far back does it sync?

The current financial year by default, taken from the company's own *Books beginning from* date in Tally — which is the right answer almost always. You can set a specific year, a date range, a start date, or the entire book in **Settings → Sync schedule → Sync window** — but syncing the entire book re-reads closed years on every full pass.

## Setup and machines

### Where should the Connector be installed?

On the machine running TallyPrime, or another on the same network that can reach it. If Tally runs on a server, install it there rather than on a workstation someone switches off at the end of the day.

### Tally is on a private IP behind our router. How does Bizmitra reach it?

It doesn't. Bizmitra never connects into your network. The Connector, on the same network as Tally, asks Bizmitra for work over outbound HTTPS, every 30 seconds by default. A waiting job comes back in that reply. The Connector runs it against Tally locally and posts the result back, outbound again.

So a private IP behind an ordinary office router is the normal, supported arrangement. The request sequence and an end-to-end test are in the [Sandbox quickstart](/developer/getting-started/sandbox#how-does-bizmitra-reach-tallyprime-on-a-private-network).

### Do I need to open a firewall port?

No. The Connector makes outbound connections only. No port forwarding, no static IP, no inbound rule. Bizmitra never connects into your network.

### Which hostnames does a restricted network need to allow?

Outbound HTTPS, port 443, to:

| Host | Used for |
|---|---|
| `drushtant.com` | Pairing, collecting work, reporting results, status, and support logs you approve |
| `bizmitra.io` | Checking for and downloading Connector updates |

Plus local access from the Connector to TallyPrime's HTTP port, 9000 by default. If a proxy inspects TLS, exempt both hosts.

### Does Tally have to be open?

Yes. The Connector reads from and writes to a running TallyPrime, with the relevant company open. Several companies can be open at once. If Tally closes, syncing pauses and resumes by itself when it comes back. Nothing is lost: the Connector catches up when Tally opens again.

### What happens if the internet goes down?

The Connector shows "This computer is offline", keeps working with Tally locally, and catches up when the connection returns.

### Where do I get the pairing code?

From your provider, the developer whose software you use. They generate it in the Developer Portal under **Customers**. It is 12 characters after `BM-`, works once, and expires 15 minutes after it is generated. A Bizmitra ERP owner gets the code from their ERP account.

### I lost the pairing code or it expired. What now?

Ask your provider for a new one. Old codes can't be reused.

### Can I install it on more than one machine?

Yes — each machine pairs with its own code. Link each company to one machine; two machines syncing the same company would duplicate work.

### What if I change the machine?

Unpair the old computer (**Settings → Advanced → Unpair this computer…**), install on the new one, pair it with a fresh code from your provider, and link the companies again. Ask your provider to remove the old machine. Linked companies, your data and history stay in the account. *Unverified:* moving a live installation has not been tested.

### My pairing code was rejected

Codes are short-lived and single-use. Rejection almost always means it has expired or has already been redeemed. Ask your provider for a fresh one rather than retyping the old one.

### Is the Connector specific to my company?

No — it is one universal program. Even a build carrying your provider's branding is the same application with a small branding file alongside it. Nothing about it is generated per company, so there is nothing to regenerate when your company list changes.

### Should I let it update automatically?

Yes. Updates regularly include fixes that reduce the load the Connector puts on Tally, and an out-of-date build is the first thing support will ask about.

Note that **Settings → Updates → Automatically download updates** is off by default. When an update is available the Connector tells you, and you choose when to install it. It never restarts on its own, and a device is never downgraded.

## Data and security

### Can this Connector see other businesses' data?

No. When it is paired it is authorized for your companies only, and that authorization is enforced on the server. It cannot list or reach another business's books.

### Does Bizmitra store my Tally data?

Partly. The Bizmitra ERP application does not keep a copy of the Tally data your provider pulls or pushes through the developer API. Bizmitra's connector middleware — the sync service between your provider and the Connector — does store what passes through it: the jobs your provider pushes, vouchers pulled from Tally (as structured data and as the raw Tally XML), masters, and report snapshots.

No automatic deletion schedule has been published for that stored data yet. Your provider's product keeps its own copy under its own terms, so ask them what they store and for how long; for what Bizmitra holds, ask your provider or Bizmitra support.

### What does the Connector send back?

The data the operation calls for, plus operational information: whether Tally is reachable, what jobs ran, and what Tally returned.

Its **log** is a separate thing and stays on the computer. If support needs it, they ask — the Connector shows a request card, you preview exactly what would be sent, and you approve or decline it. See [Sharing logs with support](/tally-connector/support-logs).

### Support asked me to turn on detailed logging. What does that do?

It makes the log on your computer record routine steps and the start of Tally's replies, which can include item names, quantities and amounts. It is time-limited, switches itself off when the time is up, and you can switch it off sooner. Approving it sends nothing — the log leaves the computer only if you choose to send it. Detail in [Sharing logs with support](/tally-connector/support-logs).

### Does it change anything in Tally on its own?

It reads the companies you link. It performs only the work it has been authorized and asked to do — it writes into Tally only when the developer's application is allowed to push (for example **Push: Sales invoice**) and their software sends a record. It makes no unprompted changes to your books or your Tally configuration. Every write shows in **Sync → Vouchers** under **To Tally**. See [Sync settings](/tally-connector/sync-settings#what-can-sync-and-who-decides).

### What is sent when I contact support from the Connector?

**Help → Contact support** shows exactly what is shared before you send it. The log file is attached only if you tick it. **Copy diagnostics** gives a summary without passwords, tokens or voucher data. See [Sharing logs with support](/tally-connector/support-logs).

## Getting help

### Who do I contact?

Whoever provided your Bizmitra connection — usually the software company whose product you are connecting to Tally. They can see whether your Connector is online and its full job history, which is more than the app shows you.

For anything else, [contact Bizmitra](https://bizmitra.io/contact).

### What should I tell them?

Easiest is **Help → Contact support**: describe the problem and the Connector attaches its version, the state of each part with Health's checks and error codes, and the last sync result — showing you what is shared before anything is sent.

Writing to them yourself, include:

- The Connector version, from **Settings → About**
- What **Health → Checks** shows
- The company name and its status on **Companies → Linked**
- The failure from **Sync → Needs attention** — the reason and the error code beneath it
- When it started, and what changed around then
