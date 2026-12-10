# The Connector app, screen by screen

Home, Companies, Sync, Health, Help and Settings: what each one shows, every button on it, and when you need it. Written from Connector version 0.0.56. To see each screen with screenshots, follow the "See it on screen" links to the [screenshot walkthrough](/developer/connector-guide/connector-app).

## Finding your way around

| Area | What it holds |
|---|---|
| **Left rail** | The main screens: **Home** (state and next step), **Companies** (which Tally companies sync), **Sync** (progress, history, vouchers, reports), **Health** (live checks and activity), **Help** (guides and support), **Settings** (Tally, schedule, updates…). At the bottom: **What's new**, **Collapse** and the version. A red number on **Sync** counts invoices that need attention; a number on **Health** counts failing checks |
| **Header** | The company you are looking at, one status phrase for everything (for example "All systems healthy"), and a search that also runs commands |
| **Tray icon** | With **Keep running when I close the window** on, closing the window keeps the Connector syncing in the system tray. Click opens the window; the menu has Open, status and Exit |

Header items: the **company switcher** shows another linked company, the status phrase opens Health when clicked, **Update available** is shown only when there is one, and search is Ctrl+K.

| Shortcut | Does |
|---|---|
| Ctrl+K | Search or run a command |
| Ctrl+R | Check all again |
| Ctrl+Shift+S | Sync now |
| Ctrl+, | Open Settings |

**Help › Shortcuts** lists them all.

Status words use the same colours everywhere, and each also has a symbol, so colour is never the only signal: healthy, information, needs a look, action required, and paused or offline.

## Home

The Connector's state in one sentence, the one thing to do next, and the five parts that must work (Connector, Network, Tally, Company, Sync), explained in [Health checks](/tally-connector/health#tally-and-company-status).

- **The next-step panel** says what to do when something needs you, with a button for it (Pair again, Check again, Resume, Retry, Go to Companies…). When it says **No action required**, there is nothing to do.
- **Recent activity** lists what happened (syncs, Tally starting and stopping, companies opening). **View all** opens Health › Activity.
- **Vouchers** counts what was found in Tally, pulled, left to pull and failed today. **Sync now** runs a sync at once. **Copy diagnostics** copies a safe summary for support.

Every Home state and what to do about it: [Troubleshooting](/tally-connector/troubleshooting#home-screen-states). See it on screen: [Home](/developer/connector-guide/connector-app#home).

## Companies

The Tally companies this Connector syncs (**Linked**) and the ones open in Tally that it could sync (**Available in Tally**). Columns, linking and stopping are in [Adding and changing companies](/tally-connector/companies). See it on screen: [Companies](/developer/connector-guide/connector-app#companies).

## Sync

What is syncing now, what synced before, every voucher's stage, invoices that need attention, and the reports.

- **Now:** live progress during a sync. Otherwise it shows when the last check ran and how often the Connector checks. **Vouchers by type** counts each type In Tally, Pulled, Still to pull, Collected and Failed for the period you pick (Today, Yesterday, Last 7 days, This month, All scanned). A type the application isn't allowed to sync shows as "(Not granted)".
- **History:** every sync cycle kept on this PC for 30 days. Filter by **All / Successful / Failed / Partial**. Select a cycle to see what went wrong and its error code, and **Copy details** for support.
- **Vouchers** and **Reports** are covered in [Sync settings](/tally-connector/sync-settings#checking-that-it-worked).
- **Needs attention:** invoices from your account that failed to import into Tally, with the reason. **Select all** and **Retry selected** queue them again.
- **Pause** / **Resume** in the header turns automatic sync off and on. Pending work is kept. **Sync now** runs at once, even when paused or outside business hours.

See it on screen: [Sync](/developer/connector-guide/connector-app#sync).

## Health

Live checks of every part, and a timeline of what happened. The eight checks, their buttons and the Activity and Logs tabs are in [Health checks](/tally-connector/health). See it on screen: [Health](/developer/connector-guide/connector-app#health).

## Help

- **Getting started:** five setup steps that tick themselves: pair the computer, open Tally with its HTTP server on, link a company, keep it open, see the first sync. **Replay intro** shows the introduction again.
- **Troubleshooting:** built-in articles. Each says what you see, why it happens and what to do, with buttons that take you there.
- **Shortcuts:** the keyboard shortcuts above.
- **Contact support:** describe the problem and see exactly what will be shared before anything leaves the computer. See [Sharing logs with support](/tally-connector/support-logs).
- **What's new:** release notes for the installed version.

When Bizmitra support asks for your log, a card appears at the top of Contact support with who asked, why and for which period. Nothing is sent until you press **Send log**; **Decline** tells support and sends nothing.

See it on screen: [Help](/developer/connector-guide/connector-app#help).

## Settings

Every change saves at once, and the confirmation offers **Undo**. Tally connection is in [Install and pair](/tally-connector/install-and-pair#the-tally-connection-settings) and Sync schedule is in [Sync settings](/tally-connector/sync-settings#sync-modes).

### General

| Setting | What it does |
|---|---|
| **Theme** | Light, Dark or Match Windows. Applies the next time the Connector opens |
| **Start when I sign in to Windows** | Starts the Connector at sign-in for this Windows user. Available in the installed Connector only |
| **Start minimized in the system tray** | Sign-in starts go straight to the tray. Needs the setting above |
| **Keep running when I close the window** | Closing the window keeps syncing in the tray. When off, closing the window stops the Connector |

### Notifications

Windows notifications appear only while the Connector isn't in front, and never for routine syncs. Each kind has a switch: **Sync failed, Tally stopped answering during a sync, Sign-in rejected, Update ready, Restarted after a problem, Support asked for your log.** **Send a test** checks that notifications appear. If nothing shows, check Windows Focus assist.

### Updates

See [Install and pair](/tally-connector/install-and-pair#keeping-it-updated).

### Advanced

| Setting | What it does |
|---|---|
| **Show advanced details** | Adds the Logs tab to Health |
| **Crash reports** | Ask before sending (default), Send automatically, or Never send. Crash reports contain no business data or passwords |
| **Support log requests** | Ask me each time, or Never send |
| **Customer profiles** | One pairing per customer on the same PC: **Switch…**, **Rename…**, **Remove…**, **Pair another customer…**. Switching restarts the Connector. See [Several customers on one computer](/tally-connector/companies#several-customers-on-one-computer) |
| **Installation folder** | Where the Connector is installed, with **Open folder** |
| **Unpair this computer…** | Stops sync at once and forgets the pairing. To sync again you need a new pairing code |

### About

Product, version and environment, plus the Computer ID and Account ID support may ask for.

See it on screen: [Settings](/developer/connector-guide/connector-app#settings).
