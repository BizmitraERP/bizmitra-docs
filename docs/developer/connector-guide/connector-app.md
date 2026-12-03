---
title: The Connector app, screen by screen
description: Every screen, button and setting in the Bizmitra Connector, what it does and when to use it.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="The Connector app, screen by screen"
  lead="Home, Companies, Sync, Health, Help and Settings: what each one shows, every button on it, and when you need it. Version 0.0.56." />

## Finding your way around

<CardGrid>
  <DataCard title="Left rail" :rows="[['Home', 'State and next step'], ['Companies', 'Which Tally companies sync'], ['Sync', 'Progress, history, vouchers, reports'], ['Health', 'Live checks and activity'], ['Help', 'Guides and support'], ['Settings', 'Tally, schedule, updates…']]">
    The main screens. At the bottom: **What's new**, **Collapse** and the version. A red number on **Sync** counts invoices that need attention; a number on **Health** counts failing checks.
  </DataCard>
  <DataCard title="Header" :rows="[['Company switcher', 'Show another linked company'], ['Status', 'Click for Health'], ['Update available', 'Shown only when there is one'], ['Search', 'Ctrl+K']]">
    Across the top: the company you are looking at, one status phrase for everything (for example "All systems healthy"), and a search that also runs commands.
  </DataCard>
  <DataCard title="Keyboard" :rows="[['Ctrl+K', 'Search or run a command'], ['Ctrl+R', 'Check all again'], ['Ctrl+Shift+S', 'Sync now'], ['Ctrl+,', 'Open Settings']]">
    Help › Shortcuts lists them all.
  </DataCard>
  <DataCard title="Tray icon" :rows="[['Click', 'Open the window'], ['Menu', 'Open, status, Exit'], ['Closing the window', 'Keeps running, if set']]">
    With **Keep running when I close the window** on, closing the window keeps the Connector syncing in the system tray. Exit it from the tray icon.
  </DataCard>
</CardGrid>

Status words use the same colours everywhere, and each also has a symbol, so colour is never the only signal: <StatusPill tone="ok">healthy</StatusPill> · <StatusPill tone="info">information</StatusPill> · <StatusPill tone="warn">needs a look</StatusPill> · <StatusPill tone="bad">action required</StatusPill> · <StatusPill tone="off">paused or offline</StatusPill>.

## Home

<Shot id="c-home-healthy" />

**What it is:** the Connector's state in one sentence, the one thing to do next, and the five parts that must work.

| Part | Healthy looks like | What it checks |
|---|---|---|
| **Connector** | <StatusPill tone="ok">Online</StatusPill> | The Connector can sign in to Bizmitra |
| **Network** | <StatusPill tone="ok">Online</StatusPill> | This computer reaches the server |
| **Tally** | <StatusPill tone="ok">Running</StatusPill> | Tally answers on its address (usually localhost:9000) |
| **Company** | <StatusPill tone="ok">Loaded</StatusPill> | A linked company is open in Tally |
| **Sync** | <StatusPill tone="ok">Up to date</StatusPill> | The last sync succeeded |

- **The next-step panel** says what to do when something needs you, with a button for it (Pair again, Check again, Resume, Retry, Go to Companies…). When it says **No action required**, there is nothing to do.
- **Recent activity** lists what happened (syncs, Tally starting and stopping, companies opening). **View all** opens Health › Activity.
- **Vouchers** counts what was found in Tally, pulled, left to pull and failed today. **Sync now** runs a sync at once; **Copy diagnostics** copies a safe summary for support.

Every Home state and what to do about it: [Troubleshooting](/developer/connector-guide/troubleshooting#home-screen-states).

## Companies

<Shot id="c-companies-linked" />

**What it is:** the Tally companies this Connector syncs (**Linked**) and the ones open in Tally that it could sync (**Available in Tally**).

- **Sync** column: <StatusPill tone="ok">Active</StatusPill> syncing; <StatusPill tone="off">Paused</StatusPill> on hold; <StatusPill tone="warn">Not syncing</StatusPill> stalled (the reason is shown on the company); <StatusPill tone="warn">Awaiting owner</StatusPill> approved but not yet mapped by the account owner.
- **In Tally** column: **Open**, **Not open** (open it in Tally for it to sync), or **—** when Tally isn't answering.
- Select a company to see its identifiers (each with **Copy**) and to **Pause syncing**, **Resume syncing** or **Stop syncing…**.
- **Refresh from Tally** re-reads the companies open in Tally.

<Shot id="c-companies-available" />

**Add** links a company that is open in Tally. You choose the company in your account it syncs into:

<Shot id="c-dialog-link-company" />

**Stop syncing…** asks first and explains exactly what stops. Nothing already synced is deleted, and you can link the company again later from Available in Tally:

<Shot id="c-dialog-stop-syncing" />

## Sync

**What it is:** what is syncing now, what synced before, every voucher's stage, invoices that need attention, and the reports.

- **Now:** live progress during a sync; otherwise when the last check ran and how often the Connector checks. **Vouchers by type** counts each type In Tally, Pulled, Still to pull, Collected and Failed for the period you pick (Today, Yesterday, Last 7 days, This month, All scanned). A type the application isn't allowed to sync shows as "(Not granted)".

<Shot id="c-sync-now-idle" />

- **History:** every sync cycle kept on this PC for 30 days. Filter by **All / Successful / Failed / Partial**; select a cycle to see what went wrong and its error code, and **Copy details** for support.

<Shot id="c-sync-history" />

- **Vouchers** and **Reports** are covered on [Synchronization](/developer/connector-guide/synchronization).
- **Needs attention:** invoices from your account that failed to import into Tally, with the reason. **Select all** and **Retry selected** queue them again.

<Shot id="c-sync-attention" />

- **Pause** / **Resume** in the header turns automatic sync off and on. Pending work is kept. **Sync now** runs at once, even when paused or outside business hours.

## Health

**What it is:** live checks of every part, and a timeline of what happened.

<Shot id="c-health-checks" />

The eight checks are **Connector ↔ server, Network, Authentication, Tally, Company loaded, Sync queue, Reports** and **Connector version**. A failing check opens as a card with the evidence, possible causes, what to do and an error code (see [Troubleshooting](/developer/connector-guide/troubleshooting)).

- **Check all again** (Ctrl+R) re-checks Tally, the server and the network now.
- **Copy diagnostics** copies a safe summary: no passwords, tokens or voucher data.
- **Activity** lists the last 30 days on this computer, filtered by Sync, Tally, Company or Connection.

<Shot id="c-health-activity" />

A **Logs** tab appears when **Settings › Advanced › Show advanced details** is on. It shows the Connector's log with tokens and passwords removed.

## Help

<Shot id="c-help-getting-started" />

- **Getting started:** five setup steps that tick themselves: pair the computer, open Tally with its HTTP server on, link a company, keep it open, see the first sync. **Replay intro** shows the introduction again.
- **Troubleshooting:** built-in articles. Each says what you see, why it happens and what to do, with buttons that take you there.

<Shot id="c-help-troubleshooting" />

- **Shortcuts:** the keyboard shortcuts.
- **Contact support:** describe the problem and see exactly what will be shared before anything leaves the computer. The log is attached only if you tick **Attach the Connector log** (choose the last 2 hours, 24 hours or 3 days).

<Shot id="c-help-contact" />

**Send to support** (installed Connector only) returns a reference to quote; **Copy report** copies everything to paste into a message instead.

- **What's new:** release notes for the installed version.

<Shot id="c-help-whats-new" />

When Bizmitra support asks for your log, a card appears at the top of Contact support with who asked, why and for which period. Nothing is sent until you press **Send log**; **Decline** tells support and sends nothing.

## Settings

Every change saves at once; the confirmation offers **Undo**.

### General

<Shot id="c-settings-general" />

| Setting | What it does |
|---|---|
| **Theme** | Light, Dark or Match Windows. Applies the next time the Connector opens. |
| **Start when I sign in to Windows** | Starts the Connector at sign-in for this Windows user. Available in the installed Connector only. |
| **Start minimized in the system tray** | Sign-in starts go straight to the tray. Needs the setting above. |
| **Keep running when I close the window** | Closing the window keeps syncing in the tray. When off, closing the window stops the Connector. |

### Tally connection and Sync schedule

Explained on [Tally connection](/developer/connector-guide/tally-connection#the-tally-connection-settings) and [Synchronization](/developer/connector-guide/synchronization#when-sync-runs-the-schedule).

### Notifications

<Shot id="c-settings-notifications" />

Windows notifications appear only while the Connector isn't in front, and never for routine syncs. Each kind has a switch: **Sync failed, Tally stopped answering during a sync, Sign-in rejected, Update ready, Restarted after a problem, Support asked for your log.** **Send a test** checks that notifications appear; if nothing shows, check Windows Focus assist.

### Updates

<Shot id="c-settings-updates" />

- **Automatically download updates** is off by default. When on, new versions download in the background; the Connector never restarts on its own.
- **Check for updates** checks now. When a version is ready, **Update available** appears at the top of the window:

<Shot id="c-dialog-update" />

**Update now** downloads it; the update finishes when the Connector restarts (**Restart now**, or exit from the tray icon and open it again).

### Advanced

<Shot id="c-settings-advanced" />

| Setting | What it does |
|---|---|
| **Show advanced details** | Adds the Logs tab to Health. |
| **Crash reports** | Ask before sending (default), Send automatically, or Never send. Crash reports contain no business data or passwords. |
| **Support log requests** | Ask me each time, or Never send. |
| **Customer profiles** | One pairing per customer on the same PC: **Switch…**, **Rename…**, **Remove…**, **Pair another customer…**. Switching restarts the Connector. |
| **Installation folder** | Where the Connector is installed, with **Open folder**. |
| **Unpair this computer…** | Stops sync at once and forgets the pairing. To sync again you need a new pairing code. |

### About

<Shot id="c-settings-about" />

Product, version and environment, plus the Computer ID and Account ID support may ask for (hidden in this guide).

## Next step

Set up the Tally side: [Tally connection](/developer/connector-guide/tally-connection).
