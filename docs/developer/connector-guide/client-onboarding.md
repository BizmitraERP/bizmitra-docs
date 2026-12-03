---
title: Client onboarding, step by step
description: From the first sign-up to a live Tally sync, with every click in the Developer Portal and the Bizmitra Connector.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="Client onboarding, step by step"
  lead="Nine stages, in the order they happen. Each step says who does it, where to click, what happens next, and shows the real screen." />

| Stage | What happens | Who |
|---|---|---|
| [1. Getting started](#stage-1-getting-started) | Understand the pieces and gather what you need | Developer |
| [2. Developer Portal access](#stage-2-developer-portal-access) | Create the account, sign in, finish sandbox setup | Developer |
| [3. Application setup](#stage-3-application-setup) | Create the application, choose what it may sync, create a key | Developer |
| [4. Get the Connector to your client](#stage-4-get-the-connector-to-your-client) | Register companies, make a pairing code, generate the Connector | Developer |
| [5. Install and pair the Connector](#stage-5-install-and-pair-the-connector) | Start the Connector and pair the PC | Business user |
| [6. Connect Tally](#stage-6-connect-tally) | Find Tally and link companies | Business user |
| [7. Synchronization](#stage-7-synchronization) | Watch the first sync and read the results | Both |
| [8. Verification and troubleshooting](#stage-8-verification-and-troubleshooting) | Check every part is healthy | Both |
| [9. Moving to Production](#stage-9-moving-to-production) | Get verified and approved, switch to Production keys | Developer |

## Stage 1: Getting started

**What the Bizmitra Connector is.** A small Windows program that runs on the computer where TallyPrime runs. It reads the Tally companies the business chooses, sends their data to Bizmitra over an encrypted connection, and can post invoices from your software back into Tally. Tally never needs to be reachable from the internet.

**Why your client needs it.** Your software calls the Bizmitra API; the Connector is what lets that API reach your client's Tally. Without it, nothing in Tally can be read or written.

**What you need before starting** (details in [Before you start](/developer/connector-guide/#before-you-start)):

- a work email address and an authenticator app on your phone (developer);
- a Windows PC with Tally, Tally's HTTP server switched on, and internet access (business user).

**Next:** create your developer account (Stage 2).

## Stage 2: Developer Portal access

<Step n="1" title="Start the sign-up" nav="bizmitra.io › Developer Portal › Create one" shot="p-register-start">

**Action:** open [the sign-up page](https://bizmitra.io/developer-portal/register) and choose **Yes — I build or run software that needs Tally integration**.

**Expected result:** the developer sign-up form opens. If you are a business that only wants Tally integration for its own books, choose **No** instead: that takes you to Bizmitra ERP, which does not need a developer account.

</Step>

<Step n="2" title="Create your developer account" nav="Create your developer account" shot="p-register-form">

**Action:** fill in Company name, Your name, Developer type, Country (the two-letter code, for example `IN`), Work email and a password of at least 8 characters, tick the terms, then press **Create account**.

**Expected result:** you are signed in and land on the Dashboard with "Account created. Welcome — your developer portal is ready." A verification email is on its way.

**Avoid:** role addresses such as `support@` and disposable addresses are refused. Use a named personal work address.

</Step>

<Step n="3" title="Verify your email" nav="Your inbox › Bizmitra verification email">

**Action:** open the link in the email.

**Expected result:** "Email verified — you can now use sandbox + production API keys." If the link has been used or is wrong you see "This verification link is invalid or has already been used." You can resend it from the banner in the portal.

</Step>

<Step n="4" title="Accept the developer policies" nav="Legal & Policies › Review & accept">

**Action:** the portal shows a banner until you accept the required developer policies. Open **Review & accept →**, read them, tick the box and press **Accept and continue**.

**Expected result:** "Thank you — all developer policies accepted." Keys, branding, Connector downloads and other protected pages unlock.

</Step>

<Step n="5" title="Sign in" nav="Developer Portal › Sign in" shot="p-login">

**Action:** sign in with your work email and password. With two-factor on, enter the 6-digit code from your authenticator app next.

**Expected result:** the Dashboard opens with "Welcome back."

</Step>

<Step n="6" title="Read the Dashboard" nav="Dashboard" shot="p-dashboard">

The Dashboard shows how far your setup has gone and the next step, with one button for it. **Getting Started** in the sidebar lists every step (next screenshot).

</Step>

<Step n="7" title="Follow the Getting Started checklist" nav="Resources › Getting Started" shot="p-getting-started">

Nine steps from "Account created" to "Go live". Each ticks itself when the portal sees it done; **Go →** opens the page for that step. "Production approved" and "Go live" are set by Bizmitra.

</Step>

<Step n="8" title="Finish sandbox setup (100%)" nav="Account › Sandbox Setup" shot="p-sandbox-setup">

**Action:** complete all six items: name and developer type, email, mobile, country and time zone, two-factor (MFA), and the policies. Save your details with **Save details**; turn on MFA from **Security & 2FA**.

**Expected result:** "All set — generate a sandbox key from any application." Until this reaches 100%, the portal refuses to create keys and says which items are missing.

::: warning Mobile verification
For India accounts the mobile is verified with a 6-digit code sent on WhatsApp. If your account sees "Mobile verification by WhatsApp is being rolled out gradually and isn't available for your account yet", this item stays pending: contact Bizmitra. For accounts outside India, providing the number is enough; Bizmitra confirms it at review.
:::

</Step>

**Next:** create your application (Stage 3).

## Stage 3: Application setup

An **application** is one integration. It owns what it may sync (its *sync products*), its API keys and the companies registered under it. Every application starts in the **Sandbox**; Production access is requested later, per application ([Sandbox and Production](/developer/connector-guide/sandbox-and-production)).

<Step n="1" title="Open Applications" nav="Global › Applications" shot="p-applications">

**Action:** press **+ New application**.

**Expected result:** the create form opens. Existing applications are listed with their environment, status, products and companies.

</Step>

<Step n="2" title="Create the application" nav="Applications › Create an application" shot="p-application-create">

**Action:** enter a name (3–100 characters) and an optional description, then press **Create application**.

**Expected result:** "Application created. Assign products and generate credentials to go live." The application's page opens. Its URL slug is generated for you.

</Step>

<Step n="3" title="Choose what the application may sync" nav="Applications › your application › Assigned products — sync permissions" shot="p-app-products">

**Action:** tick each voucher type, master or report this application may push to or pull from Tally, then press **Save product access**.

**Expected result:** "Product access updated." The same set is enforced by the API at once and sent to the Connector within about a minute.

**Important:** anything not ticked is refused with `403 capability_not_allowed`, and an application with nothing ticked can push and pull nothing. Removing a product stops it for every customer of the application; data already synced is not deleted.

</Step>

<Step n="4" title="Create a sandbox API key" nav="Applications › your application › API credentials" shot="p-app-credentials">

**Action:** press **+ Generate sandbox key**. (You can also use **API Keys › + New key** and choose the application.)

**Expected result:** a one-time page shows the key id and the secret (next screenshot). Sandbox key ids start with `bmd_sk_`.

</Step>

<Step n="5" title="Copy the secret once" nav="API key created" shot="p-api-key-created">

**Action:** press **Copy secret** (or **Copy key:secret**) and store it in your password manager or secret store.

**Important:** Bizmitra keeps only a hash of the secret. If you leave or refresh the page, the secret is gone; **Rotate** issues a new one and the old one stops working immediately. Never paste a secret into email, chat or a screenshot.

**Use it:** every API call sends `Authorization: Bearer {key_id}:{secret}`. See [Authentication](/developer/api/authentication).

</Step>

<Step n="6" title="Try the API (optional, recommended)" nav="Application › API Tools › an endpoint › Try it" shot="p-apis-tryit">

**Action:** open **API Tools**, pick an endpoint, open **Try it**, choose your sandbox key, paste the secret and send the request. Or download the Postman collection from the same page ([Postman guide](/developer/examples/postman)).

**Expected result:** an `HTTP 200` response and a ready `curl` command. Only read-only (GET) calls run from the portal; calls that change data show the `curl` command to run from your own backend.

</Step>

**Next:** register your client's companies and give them the Connector (Stage 4).

## Stage 4: Get the Connector to your client

<Step n="1" title="Register your client's companies" nav="Your backend › POST /api/v1/companies">

Companies are created through the API, not in the portal: `POST /api/v1/companies` with your sandbox key and the customer's `customer_token` (below). Each company is one set of books your client will link in Tally. To try the flow without a client, **Sandbox Playground › Generate sample data** creates flagged sample companies.

</Step>

<Step n="2" title="Create a customer and group the companies" nav="Global › Customers" shot="p-customers">

**Action:** create a customer for your client (the reference is your own tag, for example their CRM id), then use **Add to customer** to group their companies. The customer's **API handle** is the `customer_token` you pass when creating companies.

**Expected result:** "Customer created." The customer card lists its companies.

</Step>

<Step n="3" title="Generate the pairing code" nav="Global › Customers › your customer › Generate pairing code">

**Action:** select the application in the application switcher, then press **Generate pairing code** on the customer.

**Expected result:** a code that authorises this customer's companies of that application. It is shown **once** and **expires in 15 minutes**. Give it to your client over a channel you trust.

**If it fails:** "Add at least one company to this customer before generating a pairing code." means the customer is empty. "…the sync bridge is unavailable. Try again." means Bizmitra's sync service didn't answer; try again shortly.

</Step>

<Step n="4" title="Generate the Connector for your client" nav="Connector Builds › Generate Connector App" shot="p-connector-builds-form">

**Action:** choose the application and press **Generate Connector App**. The page refreshes while the build runs.

**Expected result:** "Connector build queued. You can download it here once it is ready." When it is ready, **Download** appears under **Build history**. The download is a `.zip` file containing the Connector program and its branding files.

**Branding:** without the white-label add-on, the build carries Bizmitra's name, logo and colours. Your own brand needs an approved brand in the Brand Library and white label enabled on the application by Bizmitra.

::: info There is no public download link
The portal has no general "download the Connector" link: Connector Setup says to contact support for one. Send your client the build you generated here.
:::

</Step>

**Next:** your client installs and pairs the Connector (Stage 5).

## Stage 5: Install and pair the Connector

This stage happens on your client's computer, the one that runs Tally.

<Step n="1" title="Install and start the Connector" nav="The .zip from your developer">

**Action:** extract the whole `.zip` into a folder (keep the files together), then start the Connector program inside it.

**Expected result:** the Bizmitra Connector opens on a short introduction (next step). A second start brings the already-running window to the front.

**If it does not start:** see [Connector not opening](/developer/connector-guide/troubleshooting#the-connector-does-not-open).

</Step>

<Step n="2" title="Read or skip the introduction" nav="Connector › Intro" shot="c-intro">

Four short screens explain what the Connector does. Press **Continue** to move on, or **Skip intro**; the last step's **Pair this PC** opens pairing.

</Step>

<Step n="3" title="Enter the pairing code" nav="Connector › Pair this PC" shot="c-pairing">

**Action:** type the 12 characters of the pairing code (the `BM-` prefix is already there; pasting a full `BM-…` code works too), then press **Pair this PC**.

**Expected result:** "Paired — this computer is linked to your account". The Connector moves on to Find Tally.

**If the code is refused:** "This pairing code is invalid or has expired. Generate a new code…" Codes expire after 15 minutes and work once. Ask your developer for a new one.

</Step>

<Step n="4" title="If the code is refused" nav="Connector › Pair this PC" shot="c-pairing-error">

The message under the button says why. Typing in the field clears it so you can try again. All pairing messages are listed in [Troubleshooting](/developer/connector-guide/troubleshooting#pairing).

</Step>

**Next:** connect Tally (Stage 6).

## Stage 6: Connect Tally

<Step n="1" title="Turn on Tally's HTTP server" nav="TallyPrime › F1 Help › Settings › Connectivity">

In TallyPrime press **F1 (Help) → Settings → Connectivity → Client/Server configuration**, set **TallyPrime acts as** to **Both**, **Enable ODBC** to **Yes** and the **port** to **9000**, then accept. In Tally.ERP 9 the same options are under **F12: Configure → Advanced Configuration**. Keep Tally open with the company loaded.

</Step>

<Step n="2" title="Let the Connector find Tally" nav="Connector › Set up · Step 2 of 3 · Find Tally" shot="c-find-tally">

**Action:** nothing, if Tally is open: the Connector checks automatically.

**Expected result:** "✓ Tally answered on localhost:9000", then **Continue**. If there is no answer, an Address row appears: correct the host or port, or open Tally and press **Check again**.

</Step>

<Step n="3" title="Link the companies to sync" nav="Connector › Set up · Step 3 of 3 · Choose companies" shot="c-choose-companies">

**Action:** press **Link** next to each Tally company to sync, choose the matching company in your account, then **Finish**.

**Expected result:** the row shows "✓ Linked". Only linked companies are ever read. Not ready? **Add companies later** links them any time from **Companies › Available in Tally**.

</Step>

<Step n="4" title="Pick the matching company in your account" nav="Link to a company in your account" shot="c-dialog-link-company">

The company whose name matches the Tally company is preselected. Press **Link company**. The result: "{name} is linked. It syncs from the next check."

</Step>

**Next:** watch the first sync (Stage 7).

## Stage 7: Synchronization

<Step n="1" title="Check the Home screen" nav="Connector › Home" shot="c-home-healthy">

**Expected result:** within a couple of minutes Home says **Everything is up to date** and the five health cells (Connector, Network, Tally, Company, Sync) are green. The Connector checks Tally every 90 seconds by default.

</Step>

<Step n="2" title="Watch a sync run" nav="Connector › Sync › Now" shot="c-sync-now">

While a sync runs, **Now** shows the company, progress, the current task and the time left. The first sync of a large company can take a while; keep Tally open until it finishes.

</Step>

<Step n="3" title="See each voucher's stage" nav="Connector › Sync › Vouchers" shot="c-sync-vouchers">

Every voucher moves through **Found in Tally → Pulled → Collected** (collected by your application through the API). **Failed** shows what didn't make it. Switch to **To Tally** for invoices your software posted into Tally.

</Step>

<Step n="4" title="Read the data through the API" nav="Your backend › Pulled vouchers API">

Your software reads what the Connector pulled with the pulled-vouchers endpoints (for example `GET /api/v1/pulled-vouchers`), and posts invoices with the push endpoints. See the [API reference](/developer/api/reference).

</Step>

More: [Synchronization](/developer/connector-guide/synchronization).

## Stage 8: Verification and troubleshooting

<Step n="1" title="Check every part on Health" nav="Connector › Health › Checks" shot="c-health-checks">

Eight live checks with the evidence for each. **Check all again** re-checks Tally, the server and the network (Ctrl+R). **Copy diagnostics** copies a safe summary for support: no passwords, tokens or voucher data.

</Step>

<Step n="2" title="When something fails" nav="Connector › Health › Checks" shot="c-health-tally-hung">

A failing check becomes a card with the evidence, the likely causes, what to do and an error code. The same codes are explained in the [troubleshooting guide](/developer/connector-guide/troubleshooting) and the portal's Diagnostic Codes.

</Step>

<Step n="3" title="Check the company from the portal" nav="Applications › your application › Customers & Companies › Open" shot="p-company-detail">

On the developer side, each company shows its setup (connector, Tally company, linked since) and live health, updated every 15 seconds. **Monitor** shows your API calls, syncs and failures.

</Step>

## Stage 9: Moving to Production

Production is approved **per application**, after Bizmitra verifies **you** as a developer. Sandbox keys keep working while you go live.

<Step n="1" title="Get verified as a developer" nav="Account › Developer Profile" shot="p-developer-profile">

**Action:** on Developer Profile press **Request Production Access**, complete your business details and documents to 100%, then **Submit for verification**.

**Expected result:** "Submitted for verification. We'll notify you of the decision." Bizmitra approves, asks for more information, or explains a rejection; the banner on this page shows which.

</Step>

<Step n="2" title="Request Production for the application" nav="Applications › your application › Production access" shot="p-app-production">

**Action:** check the readiness list, describe what you will ship, then press **Request Production access**.

**Expected result:** "Production request submitted. We'll review it and notify you of the decision." The status pill shows **Production — pending review**, then **approved** (or rejected, with a note).

</Step>

<Step n="3" title="Create a Production key" nav="Applications › your application › API credentials" shot="p-app-b-credentials">

**Action:** once approved, choose **Production** next to the key label and press **+ Generate key**.

**Expected result:** a Production key (`bmd_pk_…`). Your email must be verified. Use it only for live customer data.

</Step>

Then work through the [go-live checklist](/developer/connector-guide/go-live-checklist).

## What you have now

- A verified developer account with an application that may sync exactly what you ticked.
- Sandbox (and, after approval, Production) keys stored safely.
- Your client's PC paired, Tally connected and companies linked.
- A first sync you can see in the Connector and read through the API.

**Stuck anywhere?** Start with [Troubleshooting](/developer/connector-guide/troubleshooting).
