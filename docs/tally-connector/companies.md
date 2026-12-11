---
description: Add a Tally company for sync, replace or pause one, find a company that does not appear, and run several companies or customers on one machine.
---

# Adding and changing companies

Everything on this page happens inside the Connector you already have installed.

::: tip The short answer
**No, you never need a new installer or a new pairing code to change which companies sync.** Pairing registers the *machine*; linking companies is a separate, repeatable action you can do as often as you like.
:::

Worth reading [How it all fits together](/tally-connector/how-it-works) first if "Tally company" versus "Bizmitra company" is not yet clear — the rest of this page depends on it.

## Add a company for sync

The **Companies** screen has two tabs. **Available** lists Tally companies the Connector can see that are **not yet linked**; **Linked** lists the ones it is already syncing.

1. Open **Companies → Available**. Each row shows the company's name, GUID and Company #.
2. If the one you want is not listed, open it in TallyPrime and choose **Refresh from Tally**.
3. Choose **Add** on its row.
4. A picker opens listing the Bizmitra companies this machine is authorized for. Search for the right one and choose **Link company**.

It now appears under **Linked**, and syncing starts. That tab shows the Tally company name and the account company it syncs into side by side, so you can confirm the pair at a glance.

### Linking a company: the dialog

You choose the company in your account that the Tally company syncs into, then **Link company**. The Connector confirms with "{name} is linked. It syncs from the next check." Only linked companies are ever read, and only while they are open in Tally.

- **The company must exist in your account first.** For a developer integration, the developer creates the company through the API (`POST /api/v1/companies`), grouped under the customer whose pairing code was used. If the list in the dialog is empty, the developer has not created the company yet.
- **Bizmitra ERP owners** <Badge type="warning" text="Private beta" /> see **Approve** instead of a company list. The company is approved on this PC, and the account owner maps it to a company in Bizmitra ERP. Until then it shows **Awaiting owner**. For what the Connector does for ERP users today, see [ERP › Tally](/erp/tally/).

### What the Companies columns say

| Column | Value | Meaning |
|---|---|---|
| **Sync** | Active | Syncing |
| | Paused | On hold |
| | Not syncing | Stalled. The reason is shown on the company |
| | Awaiting owner | Approved, but not yet mapped by the account owner |
| **In Tally** | Open | The company is open in Tally |
| | Not open | Open it in Tally for it to sync |
| | — | Tally isn't answering |

Select a company to see its identifiers (each with **Copy**) and to **Pause syncing**, **Resume syncing** or **Stop syncing…**. **Refresh from Tally** re-reads the companies open in Tally. **Stop syncing…** asks first and explains exactly what stops.

See it on screen: [Companies, the link dialog and Stop syncing](/developer/connector-guide/connector-app#companies).

::: warning Link the right pair
The link decides which books data is written into. Match on the business, not on a similar-looking name — a wrong link sends real vouchers into the wrong company's books. If two names are close, confirm with your provider before linking.
:::

## Replace one company with another

The common case: yesterday you linked the wrong Tally company, and today you want a different one instead.

Nothing needs reinstalling. Unlink the first, link the second.

1. Open **Companies → Linked** and select the company you linked by mistake.
2. Choose **Stop syncing…** and confirm. You can note a reason; it is optional.
3. Switch to the **Available** tab and choose **Refresh from Tally**. The unlinked company reappears there, and so should the one you actually want.
4. Choose **Add** on the correct company, and link it to the right Bizmitra company.

**Worked example.** Yesterday you linked Tally company **87001**. Today you want **Bizmitra Sandbox Company** instead.

| Step | Where | Action |
|---|---|---|
| 1 | **Companies → Linked** | Select company 87001 → **Stop syncing…** |
| 2 | TallyPrime | Make sure Bizmitra Sandbox Company is open |
| 3 | **Companies → Available** | **Refresh from Tally** |
| 4 | **Companies → Available** | Bizmitra Sandbox Company → **Add** |
| 5 | Picker | Choose the matching Bizmitra company → **Link company** |

No new download, no new code, no call to your provider — unless Bizmitra Sandbox Company is missing from one of the two lists, which is covered below.

### What "Stop syncing" does

| | |
|---|---|
| New sync jobs for that company | Stop being sent to Tally |
| Jobs already pending for it | Stop being processed |
| Data already synced | Unaffected — nothing is deleted |
| Re-linking it later | Allowed, from **Companies → Available**, any time |

## Pause instead of unlinking

If the interruption is temporary — a month-end close, an audit, a data repair in Tally — pausing is the better tool.

On **Companies → Linked**, select the company and choose **Pause syncing**; choose **Resume syncing** when you are ready. The link stays intact, so you do not have to find and re-link the right pair afterwards.

| Use | When |
|---|---|
| **Pause syncing** | Temporary. You intend to resume this same company |
| **Stop syncing** | Permanent, or you linked the wrong thing |

To stop **all** syncing rather than one company, use the sync mode instead — see [Sync settings](/tally-connector/sync-settings).

## When a company does not appear

Two lists, two different causes. Find which list is missing it and the fix follows.

### Missing from the Tally list (Companies → Available)

This list is read live from TallyPrime.

| Cause | Fix |
|---|---|
| The company is not open in Tally | Open it, then **Refresh from Tally** |
| TallyPrime is not running | Start it, then **Refresh from Tally** |
| It is already linked | Look under the **Linked** tab — a linked company is deliberately not repeated here |
| Tally is on another machine and unreachable | Check **Settings → Tally connection** and the network |

### Missing from the Bizmitra picker

This list is the set of companies your provider has authorized for this machine.

| Cause | Fix |
|---|---|
| The company has not been created in Bizmitra yet | Ask your provider to create it under your customer record |
| It exists, but is not attached to your customer | Ask your provider to attach it |
| It is already linked to another Tally company on this machine | Unlink that one first, or ask for a separate Bizmitra company |

When your provider creates or attaches a company, it is granted to your already-paired machines automatically. Reopen the picker — or restart the Connector if it has been sitting open a long time — and it will be there.

::: tip Still no re-pairing
A newly created company reaching a machine that is already paired is an automatic flow. If a provider asks you to re-pair for this, they can instead attach the company to your customer record and it will arrive on its own.
:::

## Running several companies on one machine

Supported and normal. Link as many as you need; each syncs independently and can be paused on its own.

Two things to know:

- **All of them share one TallyPrime.** Tally handles one request at a time, so more linked companies means more work queued against the same instance. If Tally starts feeling slow, [Sync settings](/tally-connector/sync-settings) is where you fix it.
- **They must all be open in Tally.** A company that is closed in Tally cannot be synced, even though it stays listed under **Linked**.

This page is about several *companies* belonging to one business. If the computer needs to serve **several unrelated businesses** — an accountant's office running books for multiple clients — that is a different arrangement: see [Several customers on one computer](#several-customers-on-one-computer) below.

## Several customers on one computer

One Connector install can hold pairings for **more than one customer** — several unrelated businesses — and switch between them. This is for the accountant's office or the shared back-office machine that keeps books for multiple clients.

It is not how you add a second company to the same business. For that, see the sections above: one customer's companies all sync at once, with no switching.

::: warning Only one profile is active at a time
Switching is not a way to sync two customers simultaneously. The profile you switch to is the one that syncs; the other sits parked until you switch back. If two businesses both need continuous syncing, they need two computers — or two installs' worth of availability, which is really the same thing.
:::

### What a profile is

A **customer profile** is one complete pairing:

| Belongs to the profile | Shared across profiles |
|---|---|
| The pairing with your provider's server | The Connector program itself |
| Which Bizmitra companies it is authorized for | The computer, and its TallyPrime |
| Which Tally companies are linked to them | — |
| Its sync history and activity | — |

The list of profiles lives on the server, not on the computer. That is deliberate: it means the arrangement survives a reinstall, and your provider can see it.

### Where it lives

**Settings → Advanced → Customer profiles**, with four actions:

| Action | What happens |
|---|---|
| **Switch…** | Pick another profile. The Connector restarts under it |
| **Rename…** | Give a profile a name you will recognise. Worth doing immediately — a profile you cannot identify is a profile you will switch into by mistake |
| **Remove…** | Removes a profile other than the one you are using. Its companies are unlinked on the server and stop syncing; pairing that customer again needs a new code. The profile you are on is unaffected |
| **Pair another customer…** | Adds a new one — see below |

**Switch…** needs at least two profiles to be useful; with only one, the app tells you to use **Pair another customer…** instead.

### Adding a second customer

1. Get a pairing code for the new customer from your provider — the same kind of code as a first-time install.
2. **Settings → Advanced → Pair another customer…**
3. Confirm. The Connector restarts and opens unpaired, ready for the new code.
4. Enter the code, then link that customer's Tally companies as usual.

The customer you were on **stays on the server** and is parked when the new code is redeemed. You can switch back to it any time; nothing about it was discarded.

::: tip The restart is expected, not a failure
Both switching and adding restart the Connector. Syncing resumes under the profile you landed on once it is back.
:::

### Switching between them

1. **Settings → Advanced → Customer profiles → Switch…**
2. Pick the profile. The one you are on is marked as current.
3. Confirm. The Connector restarts as that profile.

What you will see afterwards: that customer's linked companies on **Companies**, that customer's history on **Sync** and **Health → Activity**. Nothing from the other profile is visible, which is the point.

### What this does not change

- **Tally is still one Tally.** Every profile on the machine reaches the same TallyPrime, so the relevant companies must be open there. See [Sync settings](/tally-connector/sync-settings) if that starts to strain Tally.
- **No profile can see another's books.** Authorization is enforced on the server per pairing, exactly as with one customer per machine.
- **Companies still cannot be moved between profiles.** A company belongs to the customer your provider created it under. If it is under the wrong customer, that is a change your provider makes.

### For software providers with several customers

Each profile is a separate pairing against your API, and the server owns the list. Nothing special is needed to support this arrangement beyond issuing a pairing code per customer as usual — the Connector handles parking and switching.

API-level detail is in [Pairing a company](/developer/tally/pairing#one-machine-several-customers).

## For software providers

Adding a company for a customer who is already paired:

1. Create the company under that customer.
2. Nothing else. It is granted to their paired machines automatically.

Onboarding a brand-new customer:

1. Create the customer.
2. Create their companies and attach them to that customer.
3. Generate a pairing code for the customer — it authorizes all of their companies at once.
4. Send them the Connector and the code.

API-level detail is in [Pairing a company](/developer/tally/pairing) and [Customers and companies](/developer/platform-concepts/customers-and-companies).
