---
title: Troubleshooting
description: Every status and error the Bizmitra Connector and Developer Portal show, what causes it, how to fix it, and when to contact Bizmitra support.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="Troubleshooting"
  lead="Find what you see, check the cause, fix it, and confirm it worked. Every message here is one the apps really show." />

::: tip First, in the Connector
1. Open **Health** and press **Check all again** (Ctrl+R).
2. A failing check shows the evidence, the likely cause and what to do.
3. **Help › Troubleshooting** has the same articles, with buttons that take you to the fix.
:::

## Home screen states

The Home screen always shows one state and what to do next. They are listed here in the order the Connector checks them.

| Home says | Cause | What to do |
|---|---|---|
| **Pair this computer to start syncing** | Not paired | Enter a pairing code ([Tally connection](/developer/connector-guide/tally-connection#pair-the-computer)) |
| **Pair this Connector again to keep syncing** | Paired with a different server address than the one in use now | Unpair (Settings › Advanced) and pair with a new code |
| **The server no longer accepts this Connector** | The sign-in was refused, for example the computer was removed from the account | Get a new pairing code, **Pair again** |
| **This computer is offline** | Windows reports no network | Reconnect; nothing is lost, it catches up |
| **The server can't be reached** | Network is fine but Bizmitra isn't answering | Nothing; it retries on its own. After an hour, contact support |
| **Sync is paused** | Paused in the app or by support | **Resume** |
| **Start Tally to continue** | Tally closed or HTTP server off | Open Tally, turn on the HTTP server |
| **Tally is running but not answering on …** | A dialog or long task in Tally | Close the dialog, **Check again** |
| **Link a company to start syncing** | No company linked | **Go to Companies** › Available in Tally › Add |
| **Open {company} in Tally** | The linked company isn't open | Open it in Tally |
| **Sync is waiting for the account owner's approval** | Data-processing consent not given | The account owner approves in their account; sync starts on its own |
| **Sync failed — …** | The last sync didn't finish | **Retry**; see [Sync](#sync) |
| **Sync looks delayed — …** | No success for a while although everything is up | **Sync now**; then **View details** |
| **No action required** | Everything works | Nothing |

<Shot id="c-home-tally-hung" />
<Shot id="c-home-not-linked" />
<Shot id="c-home-auth-rejected" />
<Shot id="c-home-network-off" />
<Shot id="c-home-consent" />

## The Connector does not open

| You see | Possible cause | Resolution | Verify |
|---|---|---|---|
| Nothing appears, or it opens and the old window comes to the front | The Connector is already running, perhaps in the system tray | Click the tray icon (or start it again: it brings the running window forward) | The window shows Home |
| "The application had an unexpected problem" at start | It crashed last time | **Send report** (no business data or passwords), **Not now** or **Don't send** | Home loads |
| Windows blocks or quarantines the program | *Unverified:* antivirus or Windows SmartScreen | Allow the program, or ask your IT team; keep all files from the .zip together | It starts |

**Contact support** if it still won't start: describe what you see and your Windows version.

## Pairing

| You see | Cause | Resolution |
|---|---|---|
| "Enter all 12 characters to continue (n of 12)." | The code is incomplete | Type the rest of the code |
| "This pairing code is invalid or has expired. Generate a new code from … and try again." | Wrong, used, or older than 15 minutes | Ask the developer for a new code |
| "This pairing code can't be used by this device. Please generate a new one." | The code is not valid for this computer | New code |
| "This computer is paired with another account" | The PC already belongs to another account | **Switch to this account** only if that is intended; otherwise **Cancel** |
| "Too many attempts. Please wait a moment and try again." | Rate limit | Wait a minute |
| "Can't reach … right now. Check your internet connection…" | No internet | Reconnect, try again |
| "… is having trouble right now. Please try again in a minute." | Server error | Try again shortly; contact support if it continues |

<Shot id="c-pairing-error" />

**Developer side:**
- "Add at least one company to this customer before generating a pairing code." The customer has no companies; add them in **Customers**.
- "Could not generate a pairing code — the sync bridge is unavailable." Bizmitra's sync service didn't answer; try again.

## Tally

| You see | Cause | How to confirm | Resolution |
|---|---|---|---|
| Tally **Not running** | Tally closed, or its HTTP server is off | Health › Tally: "Nothing is answering on …" | Open Tally; F1 › Settings › Connectivity: acts as **Both**, ODBC **Yes**, port **9000**; **Check again** |
| Tally **Not responding** | A dialog (Import › Exceptions, backup prompt) or long report holds Tally | Health card "Tally could not be reached", code `TALLY_UNREACHABLE` | Bring Tally to the front, close the dialog, wait; if it happens daily, move heavy reports after hours |
| "Something other than Tally answers on …" | Another program uses the port | Code `TALLY_UNAVAILABLE` | Use a free port in both Tally and Settings › Tally connection |
| Tally **Unknown** | Not checked recently (sleep, busy PC) | Code `TALLY_STATUS_UNKNOWN` | **Check again**; reopen the Connector if it stays |

<Shot id="c-health-tally-hung" />

## Companies

| You see | Cause | Resolution |
|---|---|---|
| "No company is linked yet" (`COMPANY_NOT_LINKED`) | Nothing linked | Open it in Tally, then Companies › Available in Tally › **Add** |
| "{company} isn't open in Tally" (`TALLY_COMPANY_NOT_OPEN`) | Closed in Tally | Open it (Select Company) and keep it open |
| "A different company is open in Tally" (`WRONG_COMPANY_OPEN`) | Another company is open | Open the synced one too (several can be open), or link the open one |
| The link dialog lists no companies | The company doesn't exist in the account yet | Developer creates it with `POST /api/v1/companies` for this customer |
| Company shows **Not syncing: …** | It failed this cycle; the reason is shown | Follow the reason; it retries on its own |

## Network and server

| You see | Cause | Resolution |
|---|---|---|
| Header "No internet connection", Health "This computer is offline" | Windows offline | Reconnect; the Connector catches up |
| "The server's address can't be looked up" | DNS problem on the network | Check the network or ask IT |
| "The secure connection to the server fails" | An antivirus or proxy inspecting connections, or a wrong date and time | Set the clock to automatic; ask IT to allow the Connector |
| "The connection to the server is blocked" | Firewall or proxy | Ask IT to allow the Connector out to the internet |
| "The server can't be reached", HTTP 5xx | Bizmitra is having trouble | Wait; it retries automatically. Contact support after an hour |

## Sign-in rejected

"The server rejected this Connector's sign-in" (`AUTH_FAILED`) or "This Connector is paired with a different server".

1. Get a new pairing code.
2. Go to **Settings › Advanced › Unpair this computer…**.
3. Pair again.

Linked companies and synced data stay in the account.

## Sync

| You see | Code | Resolution |
|---|---|---|
| "Sync failed — Tally stopped answering" | `tally_unreachable` | Make Tally responsive, **Retry** |
| "Sync failed — the server could not be reached" | `broker_unreachable` | Check the internet, **Retry** |
| "Sync failed — the server no longer accepts this connector's sign-in" | `auth_rejected` | Pair again |
| "Part of the sync failed" | `section_failed` | **Retry now**; the rest went through |
| "Sync failed — it stopped on an unexpected error" | `cycle_exception` | **Retry**; if repeated, **Copy diagnostics** for support |
| "Sync looks delayed" | `DATA_STALE` | **Sync now**; keep Tally open |
| "The sync worker isn't running" | `CONNECTOR_EXECUTION_ERROR` | Restart the Connector; contact support if it stops again |
| Invoices in **Needs attention** | Tally refused the import | Fix the cause shown (for example the voucher type or ledger doesn't exist), then **Retry selected** |

<Shot id="c-sync-attention" />

**Missing data?**
- Check that the voucher type or report is ticked in the application's sync products.
- Check the **Sync window** (Settings › Sync schedule).
- Check whether it is a heavy report that waits until after business hours.

## Reports

| Reports tab says | Resolution |
|---|---|
| Not enabled for this company | The developer ticks the report in the application's sync products; it starts within the hour |
| Waiting — runs after {time} | Normal in Business hours mode; **Run now** on Home runs it at once |
| Last pull failed — retried next cycle | Nothing; **Sync now** retries at once |
| "{Report} is out of date" | Older than 48 hours (Business hours mode) or 6 hours (Around the clock): keep Tally open after hours, **Sync now** |

## Developer Portal and API

| You see | Cause | Resolution |
|---|---|---|
| "Complete your sandbox setup before generating keys: …" | Sandbox setup below 100% | Finish the missing items |
| "Two-factor authentication is now required. Enable MFA to generate or rotate keys." | MFA grace period over | Turn on two-factor in Security & 2FA |
| "Verify your email before issuing production keys." | Email not verified | Use the link in the email, or **Resend** |
| `403 capability_not_allowed` | The product isn't ticked for the application | Tick it under Assigned products |
| `403 sync_capability_not_assigned` | The application has it, this customer doesn't | Give the customer the product (customer scopes) or put them back on the application default |
| `404 company_not_found` | Wrong id, another application's company, or the other environment's company | Check the id and the key's environment |
| `404 company_environment_mismatch` | A production key named a sandbox company | Use the sandbox key, or create the company in Production |
| `422 invalid_request` with `conflicting_fields` | The call named two different companies | Send one company identifier |
| `409 company_not_sync_ready` | The company isn't linked to a Connector and Tally yet | Pair the Connector and link the company |
| `SANDBOX_…` codes | A sandbox data limit | See [Sandbox data limits](/developer/connector-guide/sandbox-and-production#sandbox-data-limits) |
| "Secret does not match the selected key." (Try it) | Wrong secret pasted | Paste the secret copied at creation, or rotate |

Every code is explained in the portal under **Resources › Diagnostic Codes** and in [Errors](/developer/api/errors).

<Shot id="p-diagnostic-codes" />

## When to contact Bizmitra support

- A problem lasts more than an hour after the steps above, or the server stays unreachable.
- A sync keeps failing on an unexpected error.
- You need a production decision, white label, or a Connector download link.

**From the Connector**, use **Help › Contact support**. You see exactly what is shared, the log is attached only if you tick it, and you get a reference to quote. **Copy diagnostics** gives support a safe summary: no passwords, tokens or voucher data.

## Next step

Common questions: [FAQ](/developer/connector-guide/faq).
