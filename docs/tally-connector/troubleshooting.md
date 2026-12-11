# Troubleshooting

Start with **Home**. It shows one status and, when something needs you, the next step to take. If that is not enough, **Health → Checks** tests each part separately and explains whatever is failing at the top of the list.

## Quick triage

| Symptom | Most likely cause | Go to |
|---|---|---|
| Tally freezes or feels slow | Tally is busy answering the Connector | [Tally hangs](#tally-hangs-or-feels-slow) |
| Invoices waiting, never reaching Tally | Connector offline, Tally unreachable, or the company not open or linked | [Three states](#offline-tally-unreachable-or-company-not-linked) |
| Nothing syncing at all | Machine asleep, Tally closed, or sync paused | [Nothing is syncing](#nothing-is-syncing) |
| One company not syncing | That company is paused, or closed in Tally | [One company](#one-company-is-not-syncing) |
| Data going to the wrong place | Wrong link | [Wrong company](#data-in-the-wrong-company) |
| Company missing from a list | Depends which list | [Adding and changing companies](/tally-connector/companies#when-a-company-does-not-appear) |
| Vouchers showing as failed | Usually a missing master in Tally | [Failed vouchers](#vouchers-are-failing) |
| A message you cannot interpret | — | [Health checks](/tally-connector/health), or the tables below |
| Home shows a state you don't recognise | — | [Home screen states](#home-screen-states) |
| The Connector does not open | Already running in the tray, or it crashed last time | [The Connector does not open](#the-connector-does-not-open) |
| The pairing code is refused | Expired, used or mistyped | [Pairing](#pairing) |
| Tally shows Not running, Not responding or Unreachable | Tally closed, a dialog is open, or the port is shared | [Tally and company problems](#tally-and-company-problems) |
| "Sync failed — …" messages | See the code | [Sync](#sync) |

First, in the Connector: open **Health** and press **Check all again** (Ctrl+R). A failing check shows the evidence, the likely cause and what to do. **Help → Troubleshooting** has the same articles, with buttons that take you to the fix.

## Home screen states

The Home screen always shows one state and what to do next. They are listed in the order the Connector checks them.

| Home says | Cause | What to do |
|---|---|---|
| **Pair this computer to start syncing** | Not paired | Enter a pairing code ([Install and pair](/tally-connector/install-and-pair#step-1-of-3-pair-this-computer)) |
| **Pair this Connector again to keep syncing** | Paired with a different server address than the one in use now | Unpair (Settings › Advanced) and pair with a new code |
| **The server no longer accepts this Connector** | The sign-in was refused, for example the computer was removed from the account | Get a new pairing code, **Pair again** |
| **This computer is offline** | Windows reports no network | Reconnect. Nothing is lost, it catches up |
| **The server can't be reached** | Network is fine but Bizmitra isn't answering | Nothing: it retries on its own. After an hour, contact support |
| **Sync is paused** | Paused in the app or by support | **Resume** |
| **Start Tally to continue** | Tally closed or HTTP server off | Open Tally, turn on the HTTP server |
| **Tally is running but not answering on …** | A dialog or long task in Tally | Close the dialog, **Check again** |
| **Link a company to start syncing** | No company linked | **Go to Companies** › Available in Tally › Add |
| **Open {company} in Tally** | The linked company isn't open | Open it in Tally |
| **Sync is waiting for the account owner's approval** | Data-processing consent not given | The account owner approves in their account. Sync starts on its own |
| **Sync failed — …** | The last sync didn't finish | **Retry**; see [Sync](#sync) |
| **Sync looks delayed — …** | No success for a while although everything is up | **Sync now**, then **View details** |
| **No action required** | Everything works | Nothing |

See it on screen: [Home states](/developer/connector-guide/troubleshooting#home-screen-states).

## The Connector does not open

| You see | Possible cause | Resolution | Verify |
|---|---|---|---|
| Nothing appears, or it opens and the old window comes to the front | The Connector is already running, perhaps in the system tray | Click the tray icon (or start it again: it brings the running window forward) | The window shows Home |
| "The application had an unexpected problem" at start | It crashed last time | **Send report** (no business data or passwords), **Not now** or **Don't send** | Home loads |
| Windows blocks or quarantines the program | *Unverified:* antivirus or Windows SmartScreen | Allow the program, or ask your IT team. Keep all files from the .zip together | It starts |

Contact support if it still won't start: describe what you see and your Windows version.

## Pairing

The messages are listed in [Install and pair](/tally-connector/install-and-pair#step-1-of-3-pair-this-computer). The ones that need a fix from your provider:

- "This pairing code is invalid or has expired…": ask the developer for a new code (a code works once and lasts 15 minutes).
- "Add at least one company to this customer before generating a pairing code." (developer side): the customer has no companies. Add them in **Customers**.
- "Could not generate a pairing code — the sync bridge is unavailable." (developer side): Bizmitra's sync service didn't answer. Try again.

## Tally and company problems

| You see | Cause | How to confirm | Resolution |
|---|---|---|---|
| Tally **Not running** | Tally closed, or its HTTP server is off | Health › Tally: "Nothing is answering on …" | Open Tally. F1 › Settings › Connectivity: acts as **Both**, ODBC **Yes**, port **9000**. Then **Check again** |
| Tally **Not responding** | A dialog (Import › Exceptions, backup prompt) or long report holds Tally | Health card "Tally could not be reached", code `TALLY_UNREACHABLE` | Bring Tally to the front, close the dialog, wait. If it happens daily, move heavy reports after hours |
| "Something other than Tally answers on …" | Another program uses the port | Code `TALLY_UNAVAILABLE` | Use a free port in both Tally and Settings › Tally connection (the same number) |
| Tally **Unknown** | Not checked recently (sleep, busy PC) | Code `TALLY_STATUS_UNKNOWN` | **Check again**. Reopen the Connector if it stays |

Messages on the Settings › Tally connection screen:

| You see | Likely cause | Fix |
|---|---|---|
| "No answer from localhost:9000" | Tally closed or HTTP server off | Open Tally, turn on the HTTP server, **Check again** |
| "Tally is running but not answering on …" | A dialog or long task in Tally | Close the dialog (Import › Exceptions, backup prompt), wait for reports, **Check again** |
| "Something other than Tally answers on …" | Another program uses the port | Change Tally's port and the Connector's port to the same free number |
| "A different company is open in Tally" | The open company isn't linked | Open the linked company, or link the open one |
| "Tally's companies can't be read right now" | Tally busy or showing a dialog | Wait, then **Try again** |

Company messages:

| You see | Cause | Resolution |
|---|---|---|
| "No company is linked yet" (`COMPANY_NOT_LINKED`) | Nothing linked | Open it in Tally, then Companies › Available in Tally › **Add** |
| "{company} isn't open in Tally" (`TALLY_COMPANY_NOT_OPEN`) | Closed in Tally | Open it (Select Company) and keep it open |
| "A different company is open in Tally" (`WRONG_COMPANY_OPEN`) | Another company is open | Open the synced one too (several can be open), or link the open one |
| The link dialog lists no companies | The company doesn't exist in the account yet | The developer creates it with `POST /api/v1/companies` for this customer |
| Company shows **Not syncing: …** | It failed this cycle; the reason is shown | Follow the reason. It retries on its own |

See it on screen: [Tally problems](/developer/connector-guide/troubleshooting#tally).

## Network and server

| You see | Cause | Resolution |
|---|---|---|
| Header "No internet connection", Health "This computer is offline" | Windows offline | Reconnect. The Connector catches up |
| "The server's address can't be looked up" | DNS problem on the network | Check the network or ask IT |
| "The secure connection to the server fails" | An antivirus or proxy inspecting connections, or a wrong date and time | Set the clock to automatic. Ask IT to allow the Connector |
| "The connection to the server is blocked" | Firewall or proxy | Ask IT to allow the Connector out to the internet |
| "The server can't be reached", HTTP 5xx | Bizmitra is having trouble | Wait: it retries automatically. Contact support after an hour |

## Sign-in rejected

"The server rejected this Connector's sign-in" (`AUTH_FAILED`) or "This Connector is paired with a different server".

1. Get a new pairing code.
2. Go to **Settings → Advanced → Unpair this computer…**.
3. Pair again.

Linked companies and synced data stay in the account.

## Sync

| You see | Code | Resolution |
|---|---|---|
| "Sync failed — Tally stopped answering" | `tally_unreachable` | Make Tally responsive, **Retry** |
| "Sync failed — the server could not be reached" | `broker_unreachable` | Check the internet, **Retry** |
| "Sync failed — the server no longer accepts this connector's sign-in" | `auth_rejected` | Pair again |
| "Part of the sync failed" | `section_failed` | **Retry now**. The rest went through |
| "Sync failed — it stopped on an unexpected error" | `cycle_exception` | **Retry**. If repeated, **Copy diagnostics** for support |
| "Sync looks delayed" | `DATA_STALE` | **Sync now**. Keep Tally open |
| "The sync worker isn't running" | `CONNECTOR_EXECUTION_ERROR` | Restart the Connector. Contact support if it stops again |
| Invoices in **Needs attention** | Tally refused the import | Fix the cause shown (for example the voucher type or ledger doesn't exist), then **Retry selected** |

**Missing data?**

- Check that the voucher type or report is ticked in the application's sync products.
- Check the **Sync window** (Settings › Sync schedule).
- Check whether it is a heavy report that waits until after business hours.

Reports tab messages:

| Reports tab says | Resolution |
|---|---|
| Not enabled for this company | The developer ticks the report in the application's sync products. It starts within the hour |
| Waiting — runs after {time} | Normal in Business hours mode. **Run now** on Home runs it at once |
| Last pull failed — retried next cycle | Nothing. **Sync now** retries at once |
| "{Report} is out of date" | Older than 48 hours (Business hours mode) or 6 hours (Around the clock). Keep Tally open after hours, **Sync now** |

See it on screen: [Sync problems and Needs attention](/developer/connector-guide/troubleshooting#sync).

## Offline, Tally unreachable, or company not linked

When work is waiting but never reaches Tally, it is almost always one of three states. Each has a different cause. Nothing is lost in any of them: the work waits on Bizmitra's side and runs once the cause is fixed.

### 1. The Connector is offline

| | |
|---|---|
| What you see | Your provider says the Connector is offline. On this computer, the Connector is closed, or **Health → Checks → Connector ↔ server** or **Network** is failing |
| Why | The computer is off or asleep, the Connector is not running, or the network blocks its outbound connection |
| Fix | Switch the computer on and start the Connector. On a restricted network, allow outbound HTTPS to `drushtant.com` and `bizmitra.io`. See the [FAQ](/tally-connector/faq#which-hostnames-does-a-restricted-network-need-to-allow) |

### 2. The Connector is online, but cannot reach Tally

| | |
|---|---|
| What you see | **Home** says **Waiting for Tally** ("Start Tally to continue"), or that Tally is running but not answering. **Health → Checks → Tally** says **Not running** or **Unreachable** |
| Why | TallyPrime is closed, its HTTP server is off, or the Connector is looking at the wrong address or port |
| Fix | Open TallyPrime. If it is already open, turn its HTTP server on under **F1 → Settings → Connectivity**, then check that **Settings → Tally connection → Tally address** uses the same port, and choose **Test connection** |

### 3. Tally answers, but the company is not open or not linked correctly

| | |
|---|---|
| What you see | **Home** says **Waiting for a company** ("Open *company* in Tally"). **Health → Checks → Company loaded** says **Not open in Tally**, **A different company is open in Tally**, or **None linked** |
| Why | The linked company is not open in Tally, a different one is open, or the Tally company was never linked, or was linked to the wrong account company |
| Fix | Open the right company in Tally. If nothing is linked, link it from **Companies → Available in Tally**. To check a link, open **Companies → Linked** and select the company. The **Account company ID** must be the one your provider expects. If it is wrong, see [Data in the wrong company](#data-in-the-wrong-company) |

For developers, the same three states and their API health codes are in the [Sandbox quickstart](/developer/getting-started/sandbox#troubleshooting-the-three-states).

## Tally hangs or feels slow

The most reported problem, and the most misunderstood.

### What is actually happening

TallyPrime serves its HTTP gateway on the same thread that draws its window. While Tally is generating an export for the Connector it cannot repaint, and other requests to it wait.

**So a Tally that stops responding during a sync is usually a Tally that is working.** It is not a crash, nothing is corrupted, and the sync is progressing. On a large book a single export can legitimately hold Tally for tens of seconds.

::: warning Do not force-close Tally mid-export
Tally does not stop building an export because you stopped waiting for it. Killing and restarting Tally discards the work, and the Connector will begin it again — usually with more to do than before. Wait for it to come back.
:::

### What to do

**First — is it a genuine problem, or Tally doing its job?** If freezes last a few seconds and then clear, that is normal operation on a busy book. If they last minutes, or happen continuously through the working day, work through the list below.

1. **Update the Connector.** Several fixes that materially reduce how long it holds Tally have shipped. An old build is the single most common reason for this complaint. Check for updates in **Settings → Updates**.

2. **Check the sync mode is Business hours.** Settings → Sync schedule. Set the window to your real working day. Heavy work (the bulk pull and report snapshots) then defers to off-hours while invoices and changed vouchers keep flowing all day. See [Sync settings](/tally-connector/sync-settings).

3. **Narrow the sync window** to the current financial year. Syncing the entire book re-reads closed years on every full pass.

4. **Lengthen the check interval** to 120 seconds or more.

5. **Check what is actually linked.** Every linked company shares one TallyPrime. If companies are linked that nobody needs synced, unlink them on **Companies → Linked**.

6. **Ask your provider to tune it.** They can adjust how large a share of Tally's time the Connector may take and how large each export chunk is, remotely. Smaller chunks turn one long freeze into several short ones — often the difference between unusable and unnoticeable. Tell them:
   - which Connector version you are on,
   - roughly how big the book is,
   - when the freezes happen, and how long they last.

::: tip Turning the Connector off makes tomorrow worse
Backlog is what makes a run heavy. A Connector switched off for a week meets a week of catch-up. Pausing briefly to get through a deadline is reasonable; leaving it off is not a fix.
:::

### If Tally freezes when the Connector is not running

Then it is not the Connector. Confirm by setting the sync mode to **Paused** and watching for the rest of the day — if the freezes continue, take it up with your Tally support.

## Nothing is syncing

**Health → Checks** answers most of this list in one screen — it reports the server connection, the network, authentication, Tally, the loaded company, the sync queue, reports and the version. Work down the list below for anything it does not settle.

| Check | Where |
|---|---|
| Is the machine on and awake? | Windows power settings — sleep stops everything |
| Is the Connector running? | It should be open, or running in the background |
| Do the **Health** checks pass? | Health → Checks |
| Is TallyPrime running with the company open? | TallyPrime |
| Is the sync mode **Paused**? | Settings → Sync schedule |
| Is the company itself paused? | **Companies → Linked** |
| Is the internet working? | Any browser |

If the checks are healthy but **Sync → Now** stays quiet, there may genuinely be nothing to do. Make a change in Tally and watch for it.

### After an office move or a new router

The machine may have come back on a different network connection, or with Tally on a new address. Check **Settings → Tally connection** and re-test the connection.

## One company is not syncing

| Check | Fix |
|---|---|
| Status on **Companies → Linked** | If paused, select it and choose **Resume syncing** |
| Is that company open in Tally? | A closed company cannot be synced even while it stays listed |
| Was it unlinked? | If it is not on **Linked** at all, re-link it from the **Available in Tally** tab |
| Is the whole Connector paused? | Settings → Sync schedule |

## Data in the wrong company

Stop syncing first, investigate second.

1. Open **Companies → Linked**, select the company, choose **Pause syncing**.
2. Confirm which account company it is linked to — the **Linked** tab shows the Tally name and the account name side by side.
3. If the link is wrong, choose **Stop syncing…** and re-link correctly from the **Available in Tally** tab.
4. Tell your provider what was written where. Vouchers already sent are in Tally, and correcting them is an accounting task, not a Connector one.

Prevention: check the pair carefully at link time. See [Adding and changing companies](/tally-connector/companies).

## Vouchers are failing

The **Sync** screen holds this, split by what you are looking for:

| Tab | What it shows |
|---|---|
| **Now** | What is running at this moment, and what just ran |
| **History** | Completed cycles — time, status, scope, direction, records, duration |
| **Vouchers** | Individual vouchers pulled and pushed, with their status. The search box also finds a voucher by date, typed as `01-07-2026`, `01/07/2026`, `010726` or `2026-07-01` |
| **Needs attention** | Pushes that failed and failed cycles from today — the list to work from |
| **Reports** | Each report, and why it has no data when it has none. See the [FAQ](/tally-connector/faq#a-report-says-waiting-or-last-pull-failed-is-something-broken) |

| Pattern | Usual cause |
|---|---|
| A single voucher fails, the rest succeed | Something it refers to is missing in Tally — a ledger, a stock item, a voucher type |
| Everything fails from one moment on | Tally closed, the company closed, or the connection dropped |
| Everything fails from the start | Wrong company linked, or the book is not set up for what is being sent |

Most failures are a missing master. Tally will not accept a voucher naming a ledger that does not exist, and the name must match exactly — trailing spaces and differing capitalisation both count.

Failed pushes are retried from **Needs attention** once the underlying cause is fixed: select the rows and choose **Retry selected**, or use **Retry** on a single row.

### Reading an error

Each failure shows **What went wrong** in plain language, with an **Error code** beneath it. The code is a support reference, not the explanation — quote it when you report the problem, but work from the sentence above it. Older versions showed only the bare code.

## The Connector shows as offline to my provider

They see what the machine last reported.

| Cause | Fix |
|---|---|
| Machine off, asleep, or restarted | Switch it on; check Windows sleep settings |
| Connector not running | Start it |
| Internet down | Check any browser |
| Connector disabled by your provider | Ask them — disabling is deliberate and reversible |

Office machines get switched off. It is not usually an incident.

## Collecting information for support

**Help → Contact support** assembles most of this for you. Describe the problem and the Connector attaches its version, the state of each part with Health's checks and error codes, and the last sync result. It lists exactly what will be shared and what never is, and nothing leaves the computer until you press send.

If you are writing to support yourself instead, have these ready:

- The Connector version, from **Settings → About**.
- What **Health → Checks** shows, and anything expanded at the top of it.
- The company name, and its status on **Companies → Linked**.
- The failure from **Sync → Needs attention** — the plain-language reason and the error code beneath it.
- When it started, and what changed around then (a Tally upgrade, an office move, a new machine).

Support may also ask for the Connector's log, or ask you to switch on detailed logging for a few hours. Both arrive as a card you approve or decline, and both are covered in [Sharing logs with support](/tally-connector/support-logs).

## Still stuck

Contact support when a problem lasts more than an hour after the steps above, when the server stays unreachable, or when a sync keeps failing on an unexpected error. Production decisions, white label and a Connector download link come from your provider or Bizmitra, not from the Connector. From the Connector, use **Help → Contact support**: you see exactly what is shared, the log is attached only if you tick it, and you get a reference to quote.

Contact whoever provided your Bizmitra connection. They can see your Connector's status and its full job history, which is more than the app shows you.

For anything else, [contact Bizmitra](https://bizmitra.io/contact).
