---
title: How Tally connects with Bizmitra ERP
description: Set up the Bizmitra TDL in TallyPrime, connect it to your Bizmitra account, and create your Tally company in Bizmitra ERP.
---

# How Tally connects with Bizmitra ERP

Tally connects to Bizmitra ERP through the **Bizmitra TDL**: a pair of `.tcp` files you add to TallyPrime. Once they're loaded, a **Bizmitra Module** menu appears inside Tally, and everything from setup to syncing happens from there.

This page takes you from downloading the files to having your Tally company created in Bizmitra.

::: tip What about the Bizmitra Connector?
The Bizmitra Connector desktop app is in private beta and, for ERP users, currently provides live Tally reports only. Masters and transactions sync through the TDL. See [How Bizmitra syncs with Tally](/erp/tally/why-bizmitra#how-bizmitra-syncs-with-tally).
:::

## Before you start

- **A registered Bizmitra account.** The TDL files can be downloaded only after you register.
- **TallyPrime**, with the company you want to connect.

## 1. Download the two TCP files

Sign in at [bizmitra.io](https://bizmitra.io), open your **Dashboard**, and download both files:

| File | What it does |
|---|---|
| **Bizmitra ERP TCP** | Adds the Bizmitra Module to Tally and does the syncing |
| **Auto-update TCP** | Keeps the Bizmitra ERP TCP up to date |

## 2. Load both files in TallyPrime

1. **Save both files in your Tally application folder**, the folder TallyPrime is installed in. The auto-update TCP works only when both files are in that folder.
2. In TallyPrime, press **F1** (Help) and choose **TDLs & AddOns**.
3. Press **F4** (Manage Local TDLs).
4. Set **Load selected TDL files on startup** to **Yes**.
5. Enter the full path of each file, one per line, then accept the screen.

## 3. Open the Bizmitra Module

Once the TCP files are active, **Gateway of Tally** shows a new **Bizmitra Module** option.

![Gateway of Tally with the Bizmitra Module option at the bottom of the menu](/images/erp/tally/tally-main-menu-bizmitra-tcp.png)

Open it to see its menu:

![The Bizmitra Module menu: BizmitraSetUp, CMP Report, Sync to Bizmitra, Sync From Bizmitra and Quit](/images/erp/tally/bizmitra-module-menu.png)

## 4. Connect Tally to your Bizmitra account

Open **BizmitraSetUp**. It has two options, **URL Setup** and **GetToken**.

![The BizmitraSetUp menu with URL Setup and GetToken](/images/erp/tally/bizmitra-setup-menu.png)

### URL Setup

Open **URL Setup** to check the connection details. The Bizmitra address is filled in for you, so there's nothing to type here.

![The URL Setup screen showing the Bizmitra API address, with an empty Company ID field](/images/erp/tally/bizmitra-url-setup.png)

**Company ID** stays empty for now. Bizmitra fills it in automatically once you sync the company in [step 5](#_5-sync-the-company).

### GetToken

Open **GetToken** and sign in with your Bizmitra email and password. Your **Admin ID** and **Access Token** are generated automatically.

![The Get Token Details screen with Bizmitra Email, Bizmitra Password, Admin ID and AccessToken fields](/images/erp/tally/bizmitra-token-generate.png)

## 5. Sync the company

"Sync company" means **create your company in Bizmitra ERP**. It sends only the company's own details, the ones entered in TallyPrime's company create or alter form: name, address, country, state, mobile number and so on. It also creates the company's first financial year in Bizmitra.

::: warning Sync Company doesn't sync your data
**Sync Company** doesn't move any masters or transactions. You do that next, by syncing masters. A step-by-step guide for that is being written.
:::

Sync the company from either place:

- **The main menu:** press **Alt + 9** (**Sync Company**) in the button bar on the right.
- **The CMP Report:** open **Bizmitra Module → CMP Report**, then press **Alt + 9** (**Sync Company**).

![The button bar with Sync Company greyed out, alongside Export Group, Import Orders from Bizmitra and Refresh Token](/images/erp/tally/bizmitra-sync-company.png)

Once the company exists in Bizmitra, the **Sync Company** button in the main menu is greyed out, as in the screenshot above. That's expected. To sync the company again, use the CMP Report, as described [below](#update-the-company-in-bizmitra).

### Check that it worked

Open **Bizmitra Module → CMP Report**. Your company now shows a **Company ID**, the ID Bizmitra assigned to it. The same Company ID also appears in **URL Setup**.

![The Company Master Report listing the company with its Company ID, country, state and financial year dates, and Sync Company in the button bar](/images/erp/tally/bizmitra-cmp-report.png)

If **Company ID** is empty, the company hasn't been created in Bizmitra yet. Sync it again.

### Update the company in Bizmitra

If you change the company's details in TallyPrime, for example its name or address:

1. Open **Bizmitra Module → CMP Report**.
2. Press **Alt + 9** (**Sync Company**).

Bizmitra updates the existing company with the new details. It doesn't create a second company.

## What's next

Your company now exists in Bizmitra. The next step is to sync your masters.

| I want to&nbsp;… | Go to |
|---|---|
| Sync ledgers, items and other masters, or choose which voucher types sync | Guides being written. [Contact Bizmitra](https://bizmitra.io/contact) if you need help now |
| Understand why to use Bizmitra with Tally | [Why use Bizmitra ERP with Tally](/erp/tally/why-bizmitra) |
