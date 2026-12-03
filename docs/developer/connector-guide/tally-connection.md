---
title: Connecting Tally
description: Turning on Tally's HTTP server, pairing the Connector, linking companies, and reading the Tally and company status.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="Connecting Tally"
  lead="The Connector talks to Tally on the same computer through Tally's built-in HTTP server. Turn it on, pair the PC, link your companies, and keep the company open." />

## How the Connector talks to Tally

- The Connector runs on the same computer as Tally and asks Tally for data at Tally's address: **localhost** and port **9000** unless you changed it.
- It reads only the Tally companies you **link**, and only while they are **open** in Tally.
- Tally answers one request at a time. An open dialog (for example Import › Exceptions) or a long report or backup holds every request, so the Connector waits.

## Turn on Tally's HTTP server

In **TallyPrime**:

1. Press **F1 (Help) → Settings → Connectivity → Client/Server configuration**.
2. Set **TallyPrime acts as** to **Both**.
3. Set **Enable ODBC** to **Yes** and **Port** to **9000**.
4. Accept, and keep Tally open with your company loaded.

In **Tally.ERP 9** the same options are under **F12: Configure → Advanced Configuration**.

## Pair the computer

<Shot id="c-pairing" />

1. Your developer generates a pairing code (Developer Portal › Customers › **Generate pairing code**). A Bizmitra ERP owner gets one from their ERP account instead.
2. Type the 12 characters after `BM-` and press **Pair this PC**. The code works once and expires 15 minutes after it was generated.
3. On success: "Paired — this computer is linked to your account".

If the computer is already paired with another account, the Connector asks before switching. Switching stops sync for that account on this computer; nothing already synced is deleted.

## The Tally connection settings

<Shot id="c-settings-tally" />

| Field | Meaning | Default |
|---|---|---|
| **Tally address** (host) | The computer Tally runs on | `localhost` |
| **Tally address** (port) | Tally's HTTP server port (1–65535) | `9000` |
| **Test connection** | Asks Tally for its company list once. Sync isn't affected. | Runs when you open the tab |

The address saves when you leave the field ("Tally address saved — host:port") and is then tested. Results: "Tally answered on host:port · checked …" or "No answer from host:port … Open Tally and turn on its HTTP server".

## Link companies

<Shot id="c-companies-available" />

1. Open the company in Tally.
2. In the Connector go to **Companies › Available in Tally** and press **Add**.
3. Choose the company in your account it syncs into, then **Link company**.

<Shot id="c-dialog-link-company" />

"{name} is linked. It syncs from the next check." Only linked companies are ever read.

::: tip The company must exist in your account first
For a developer integration, the company is created through the API (`POST /api/v1/companies`) and grouped under the customer whose pairing code was used. If the list in the dialog is empty, the developer has not created the company yet.
:::

**Bizmitra ERP owners** see **Approve** instead of a company list: the company is approved on this PC, and the account owner maps it to a company in Bizmitra ERP. Until then it shows **Awaiting owner**.

## Tally and company status

| Shown as | Meaning | What to do |
|---|---|---|
| <StatusPill tone="ok">Running</StatusPill> | Tally answers on its address | Nothing |
| <StatusPill tone="info">Not running</StatusPill> | Nothing answers on Tally's address: Tally is closed, or its HTTP server is off | Open Tally and turn on the HTTP server |
| <StatusPill tone="bad">Not responding</StatusPill> | Tally is running but not answering: a dialog is open, or a report or backup is running | Bring Tally to the front and close the dialog, or wait |
| <StatusPill tone="bad">Unreachable</StatusPill> | Something other than Tally answers on the address, or the address is wrong | Check host and port; another program may use the port |
| <StatusPill tone="off">Unknown</StatusPill> | Tally hasn't been checked for over a minute (the PC was asleep or busy) | Check again |
| <StatusPill tone="ok">Loaded</StatusPill> | A linked company is open in Tally | Nothing |
| <StatusPill tone="info">Not open in Tally</StatusPill> | No linked company is open | Open it in Tally (several can be open) |
| <StatusPill tone="info">None linked</StatusPill> | No company is linked yet | Companies › Available in Tally › Add |

<Shot id="c-home-tally-off" />

<Shot id="c-home-company-closed" />

## Common connection errors

| You see | Likely cause | Fix |
|---|---|---|
| "No answer from localhost:9000" | Tally closed or HTTP server off | Open Tally, turn on the HTTP server (above), **Check again** |
| "Tally is running but not answering on …" | A dialog or long task in Tally | Close the dialog (Import › Exceptions, backup prompt), wait for reports, **Check again** |
| "Something other than Tally answers on …" | Another program uses the port | Change Tally's port and the Connector's port to the same free number |
| "A different company is open in Tally" | The open company isn't linked | Open the linked company, or link the open one |
| "Tally's companies can't be read right now" | Tally busy or showing a dialog | Wait, then **Try again** |

All Connector messages: [Troubleshooting](/developer/connector-guide/troubleshooting).

## Next step

[Synchronization](/developer/connector-guide/synchronization): what syncs and how to check it.
