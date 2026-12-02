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

Codes are short-lived by design. If yours is rejected, it has almost certainly expired or already been used. Ask for a fresh one rather than retyping it.

| Message | Meaning |
|---|---|
| Code expired | Too much time passed since it was generated. Ask for a new one |
| Code already used | It was redeemed on another machine. Ask for a new one |
| Code not found | Mistyped, or revoked. Check it character by character, then ask for a new one |

Once accepted, the machine is registered and holds its own credentials. **You will not need a pairing code again on this machine.**

### Step 2 of 3: Find Tally

The Connector looks for Tally at the usual address (`localhost`, port `9000`) straight away. When Tally answers, you see a tick and can continue.

If there is no answer, it shows the address it tried so you can correct it, and **Check again** retries.

| Problem | Fix |
|---|---|
| Tally is not open | Open TallyPrime with your company loaded, then **Check again** |
| Tally's HTTP server is off | In Tally, turn it on under **F1 → Settings → Connectivity** and note the port |
| Tally is on another machine | Enter that machine's name or IP instead of `localhost` |
| Port is different | Enter the port Tally uses |

**Skip for now** is there if you need it. You can find Tally later in **Settings → Tally connection**. But until Tally answers, nothing will sync.

### Step 3 of 3: Choose companies

Pairing establishes *who you are*. Linking establishes *which books to sync*.

The Connector lists the companies currently open in Tally. For each one you want synced, choose **Link** and pick the matching company in your account. The picker shows each account company with its ID in brackets, for example *Example Traders (101)*. If your provider gave you an ID, match it. Only the companies you link are ever read.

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

## Moving to a different machine

Install on the new machine and pair it with a fresh code from your provider, then link the companies again. Ask your provider to remove the old machine so it stops appearing in their list.

Your data and history are unaffected — only the route to Tally is rebuilt.
