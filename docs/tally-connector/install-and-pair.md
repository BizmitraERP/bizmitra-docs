# Install and pair

You do this once per machine. Adding companies later does not repeat any of it.

## Before you start

| | |
|---|---|
| **The machine** | Windows, on the same network as TallyPrime — ideally the machine Tally itself runs on |
| **TallyPrime** | Installed and running, with at least one company open |
| **A pairing code** | From your software provider |
| **Internet** | Ordinary outbound access. No firewall change, no port forwarding. A locked-down network must allow [two hostnames](/tally-connector/faq#which-hostnames-does-a-restricted-network-need-to-allow) |

::: tip Pick the machine that stays on
Syncing only happens while the machine is awake and Tally is open. A server or an always-on accounts PC is a far better host than a laptop someone takes home.
:::

## 1. Install

Run the installer your provider gave you and let it finish. It needs no special privileges beyond an ordinary Windows install, and it makes no changes to Tally.

## 2. Follow the first-run setup

The first time it opens, the Connector walks you through everything below in one guided flow. There is no separate settings hunt.

### A short introduction

Four screens explain what the Connector does, how it keeps Tally responsive during your working day, and what it does and does not read. Skip it if you already know, with **Skip intro**. You can replay it any time from **Help → Getting started → Replay intro**. Replaying it changes nothing, and the computer stays paired.

### Step 1 of 3: Pair this PC

Enter the pairing code your provider sent you. The prefix is already filled in. Type or paste the rest, and the Connector capitalises it and groups it into blocks as you go, so it is easy to check against the original. Pasting the whole code, prefix included, works too.

The code is 12 characters after `BM-`. Press **Pair this PC**. A code works once and expires 15 minutes after it was generated, so if yours is rejected it has almost certainly expired or already been used. Ask for a fresh one rather than retyping it. Your provider generates it in the Developer Portal (**Customers › Generate pairing code**); a Bizmitra ERP owner gets one from their ERP account instead. For ERP users the Connector is in private beta; see [ERP › Tally](/erp/tally/).

On success the Connector shows "Paired — this computer is linked to your account". If the computer is already paired with another account, it asks before switching. Switching stops sync for that account on this computer, and nothing already synced is deleted.

| Message | Cause | What to do |
|---|---|---|
| "Enter all 12 characters to continue (n of 12)." | The code is incomplete | Type the rest of the code |
| "This pairing code is invalid or has expired. Generate a new code from … and try again." | Wrong, already used, revoked, or older than 15 minutes | Ask your provider for a new code |
| "This pairing code can't be used by this device. Please generate a new one." | The code is not valid for this computer | Ask for a new code |
| "This computer is paired with another account" | The PC already belongs to another account | **Switch to this account** only if that is intended; otherwise **Cancel** |
| "Too many attempts. Please wait a moment and try again." | Rate limit | Wait a minute |
| "Can't reach … right now. Check your internet connection…" | No internet | Reconnect and try again |
| "… is having trouble right now. Please try again in a minute." | Server error | Try again shortly; contact support if it continues |

See it on screen: [pairing screens and errors](/developer/connector-guide/tally-connection#pair-the-computer).

Once accepted, the machine is registered and holds its own credentials. **You will not need a pairing code again on this machine.**

### Step 2 of 3: Find Tally

The Connector looks for Tally at the usual address (`localhost`, port `9000`) straight away. When Tally answers, you see a tick and can continue.

If there is no answer, it shows the address it tried so you can correct it, and **Check again** retries.

How the Connector talks to Tally:

- It runs on the same computer as Tally and asks Tally for data at Tally's address: `localhost` and port `9000` unless you changed it.
- It reads only the Tally companies you **link**, and only while they are **open** in Tally.
- Tally answers one request at a time. An open dialog (for example Import › Exceptions) or a long report or backup holds every request, so the Connector waits.

#### Turn on Tally's HTTP server

In **TallyPrime**:

1. Press **F1 (Help) → Settings → Connectivity → Client/Server configuration**.
2. Set **TallyPrime acts as** to **Both**.
3. Set **Enable ODBC** to **Yes** and **Port** to **9000**.
4. Accept, and keep Tally open with your company loaded.

In **Tally.ERP 9** the same options are under **F12: Configure → Advanced Configuration**.

| Problem | Fix |
|---|---|
| Tally is not open | Open TallyPrime with your company loaded, then **Check again** |
| Tally's HTTP server is off | In Tally, turn it on under **F1 → Settings → Connectivity** and note the port |
| Tally is on another machine | Enter that machine's name or IP instead of `localhost` |
| Port is different | Enter the port Tally uses |

**Skip for now** is there if you need it. You can find Tally later in **Settings → Tally connection**. But until Tally answers, nothing will sync.

#### The Tally connection settings

| Field | Meaning | Default |
|---|---|---|
| **Tally address** (host) | The computer Tally runs on | `localhost` |
| **Tally address** (port) | Tally's HTTP server port (1–65535) | `9000` |
| **Test connection** | Asks Tally for its company list once. Sync isn't affected | Runs when you open the tab |

The address saves when you leave the field ("Tally address saved — host:port") and is then tested. The results read "Tally answered on host:port · checked …" or "No answer from host:port … Open Tally and turn on its HTTP server". Messages for a failing connection are in [Troubleshooting](/tally-connector/troubleshooting#tally-and-company-problems).

See it on screen: [the Tally connection settings](/developer/connector-guide/tally-connection#the-tally-connection-settings).

### Step 3 of 3: Choose companies

Pairing establishes *who you are*. Linking establishes *which books to sync*.

The Connector lists the companies currently open in Tally. For each one you want synced, choose **Link** and pick the matching company in your account. The picker shows each account company with its ID in brackets, for example *Example Traders (101)*. If your provider gave you an ID, match it. Only the companies you link are ever read.

The company must already exist in your account. For a developer integration, the developer creates it through the API (`POST /api/v1/companies`) under the customer whose pairing code you used. If the list in the dialog is empty, the developer has not created the company yet. Bizmitra ERP owners (private beta) see **Approve** instead of a company list: the company is approved on this PC and the account owner maps it to a company in Bizmitra ERP, and until then it shows **Awaiting owner**. After linking you see "{name} is linked. It syncs from the next check." More in [Adding and changing companies](/tally-connector/companies#linking-a-company-the-dialog).

The screen also shows your sync schedule (by default, Business hours mode, 09:00 to 19:00, checking every 90 seconds), which you can change later in **Settings → Sync schedule**.

Choose **Finish** once at least one company is linked. If the company you want is not open in Tally yet, open it and choose **Check Tally again**, or choose **Add companies later**.

## 3. Linking companies later

Everything in the setup can be done again from the main screens:

1. Open **Companies → Available in Tally**. It lists the Tally companies it can see that are not yet linked.
2. Choose **Add** on the one you want.
3. Pick the matching account company from the list that appears, and choose **Link company**.

The company then appears under **Companies → Linked**, and syncing begins. Tally's address and the connection check stay in **Settings → Tally connection**.

Full detail, including swapping one company for another, is in [Adding and changing companies](/tally-connector/companies).

## 4. Confirm it is working

| Where | What good looks like |
|---|---|
| **Home** | One clear status line, and a next step only if something needs you |
| **Companies → Linked** | Your company listed, with the account company beside it |
| **Sync → Now** | Activity as work is processed |
| **Health → Checks** | Every check healthy; nothing expanded at the top |

Give it a few minutes. The first sync on a large book does the most work it will ever do; after that it only picks up what changed.

::: tip Install during working hours
Counter-intuitive, but deliberate. If you set the Connector to **Business Hours** mode first, the heavy first pass is deferred until the office closes — so the install itself barely touches Tally, and the bulk of the work happens overnight. See [Sync settings](/tally-connector/sync-settings).
:::

## Keeping it updated

Leave automatic updates on in **Settings → Updates**. Fixes that reduce the load the Connector puts on Tally ship regularly, and an out-of-date Connector is the first thing support will ask about. **Help → What's new** shows what changed in the version you are running.

**Automatically download updates** is off by default. When on, new versions download in the background, and the Connector never restarts on its own. **Check for updates** checks now. When a version is ready, **Update available** appears at the top of the window; **Update now** downloads it, and the update finishes when the Connector restarts (**Restart now**, or exit from the tray icon and open it again). A device is never downgraded.

See it on screen: [Settings › Updates](/developer/connector-guide/connector-app#updates).

## Moving to a different machine

Unpair the old computer (**Settings → Advanced → Unpair this computer…**). That stops sync at once and forgets the pairing, and to sync again you need a new pairing code. Then install on the new machine and pair it with a fresh code from your provider, then link the companies again. Ask your provider to remove the old machine so it stops appearing in their list. Linked companies and synced data stay in the account.

*Unverified:* moving a live installation has not been tested.

Your data and history are unaffected — only the route to Tally is rebuilt.
