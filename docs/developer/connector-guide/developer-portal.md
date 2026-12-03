---
title: The Developer Portal, section by section
description: Every section of the Bizmitra Developer Portal, where it is, why it exists, what its options mean and what to do next.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="The Developer Portal, section by section"
  lead="Where each section is, why it exists, who uses it, what its options mean, and what happens after you save." />

## Finding your way around

The portal is at [bizmitra.io/developer-portal](https://bizmitra.io/developer-portal/login). The sidebar has four groups; the **Application** group appears once an application is selected in the switcher (or automatically when you have only one).

| Group | Items |
|---|---|
| **Application** (the selected application) | Overview · API & Environments · Customers & Companies · Branding · Connector App · API Tools · Monitor |
| **Global** | Applications · Customers · Brand Library · Connector Setup |
| **Account** | Sandbox Setup · Sandbox Playground · Developer Profile · API Keys · Team · API Usage · Plan & Usage · Security & 2FA · Legal & Policies |
| **Resources** | Getting Started · API Change Log · Diagnostic Codes |

The top bar has a search (⌘K / Ctrl+K: APIs, payloads and diagnostic codes), **Documentation** (this site), **Notifications**, **Developer Profile** and **Sign out**. Pages you can open only by URL: **Webhooks** (`/developer-portal/webhooks`), **Request Logs** (from the Dashboard), **Connector Builds** (from the Dashboard and Connector App).

## Account and sign-in

<Shot id="p-login" />

- **Sign in** with your work email and password; with two-factor on, the next screen asks for the 6-digit code (or a recovery code under "Lost your device?").
- **Forgot password?** sends a reset link valid for 60 minutes. The answer is the same whether or not the email is registered.
- An account suspended or deactivated by Bizmitra cannot sign in; the message says which, and to contact support.

## Dashboard

<Shot id="p-dashboard" />

Your setup progress (with **Next: …** for the next step), tiles for API requests, applications, Connector builds and API keys, **Quick actions**, recent API activity and the latest API changes. **Try the API** opens the API Reference; **New API key** is for the account owner.

## Getting Started and Sandbox Setup

<Shot id="p-getting-started" />

Nine steps: Account created, Application created, Branding configured, API key generated, Sandbox tested, Tally connected, Connector generated, Production approved, Go live. The last two are set by Bizmitra.

<Shot id="p-sandbox-setup" />

Sandbox setup must reach **100%** before any key can be created. The six items and their weights: Name & developer type (20%), Verify your email (25%), Verify your mobile (20%), Country & time zone (10%), Enable two-factor (15%), Accept the policies (10%).

## Applications

<Shot id="p-applications" />

**Why it exists:** each application is one integration with its own sync products, keys and companies, so one developer account can run several integrations separately.

- **+ New application** (account owner) creates one; it always starts in the Sandbox.
- **Open** opens its page; **Deactivate** parks it (reactivate any time); **Delete** is refused while it still has active keys, companies or a production request.

<Shot id="p-application-create" />

<Shot id="p-app-overview" />

The application page has four panels:

1. **Production access**: see [Sandbox and Production](/developer/connector-guide/sandbox-and-production).
2. **Assigned products — sync permissions**: what the application may push and pull (below).
3. **API credentials**: its keys.
4. **Companies** and **Connectors**: the companies registered under it, and how many are linked to Tally.

## Sync products (Assigned products)

<Shot id="p-app-products" />

**Why it exists:** you decide exactly which Tally data an application may touch. The categories are **Push vouchers**, **Pull vouchers**, **Masters** and **Reports**.

- Tick what the application needs and press **Save product access**. You see a preview of what will be added and removed before saving.
- Unticked products are refused with `403 capability_not_allowed`. Removing a product applies to every customer of the application at once; data already synced stays.
- The API Reference shows, on each endpoint, which product it needs and whether this application has it.
- **Customer-specific scopes** (Customers & Companies › Allow customer-specific scopes) let one customer have *fewer* products than the application, never more.

## API keys and credentials

<Shot id="p-app-credentials" />

<Shot id="p-api-keys" />

| Option | What it does |
|---|---|
| **+ Generate sandbox key** / **+ New key** | Creates a key for an application. The secret is shown once. |
| **IP allowlist** | Optional: the key then works only from the listed IPs or CIDR ranges (IPv4 or IPv6). **Edit › Save allowlist** changes it without rotating. |
| **Rotate** | Issues a new secret for the same key id. The old secret stops working immediately; there is no overlap. |
| **Revoke** | The key stops working for good. |
| **Delete** | Removes a revoked key (account owner). |

<Shot id="p-api-key-create" />

**Safe handling:**

- Copy the secret once, into a password manager or your secret store.
- Never put it in code repositories, email, chat or screenshots.
- Use a separate key per worker or server, so one can be rotated without touching the others.
- Rotate at once if a secret may have leaked.

**Key formats:** sandbox `bmd_sk_…`, production `bmd_pk_…`, secret `bms_…`. Calls send `Authorization: Bearer {key_id}:{secret}` ([Authentication](/developer/api/authentication)).

::: info Key expiry
The portal does not set or show an expiry date on keys. A key works until it is rotated or revoked.
:::

<Shot id="p-app-environments" />

## Customers, companies and pairing codes

<Shot id="p-customers" />

**Why it exists:** a customer is one of your clients. Grouping their companies under one customer lets you give them **one pairing code** for all of them, and companies you add to the customer later appear on their Connector without pairing again.

- **Create customer** with your own reference (no contact details are stored).
- The **API handle** is the `customer_token` to pass when you create companies with `POST /api/v1/companies`.
- **Generate pairing code** creates a code for this customer's companies in the selected application. It is shown once and expires in 15 minutes.
- **Rotate handle** changes the API handle; already-paired computers keep working.

<Shot id="p-app-customers-companies" />

<Shot id="p-company-detail" />

A company's **setup** reads **Not paired**, **Paired, not linked**, **Linked**, **Unlinked** or **Error** (with "· sync paused" when paused). **Unbind this company** disconnects it from Tally; the Connector stays paired and can link it again without a new code.

## Connector: setup, builds and update channel

<Shot id="p-connector-setup" />

Connector Setup lists your paired Connectors (refreshed every 30 seconds) and explains how data moves. It does **not** have a download link; generate a build instead:

<Shot id="p-connector-builds-form" />

- **Generate Connector App** queues a build for the chosen application; **Download** appears in Build history when it is ready. The file is a `.zip` with the Connector program inside.
- Without white label, builds carry Bizmitra's name and logo. White label is a paid add-on Bizmitra enables per application, and production applications need an approved brand in the **Brand Library**.
- One build at a time; at most 10 a day, and your plan's monthly limit.

<Shot id="p-app-connector" />

<Shot id="p-connector-channel" />

The **update channel** decides which release track your own test devices follow (Stable, Beta, Release candidate). Customers stay on Stable unless you change them; a device is never downgraded.

## API Tools: reference, Try it and Postman

<Shot id="p-apis" />

- **Download for "{your application}"** gives a Postman collection with your key id filled in (never your secret); **Download template** uses placeholders. See [Postman](/developer/examples/postman).
- **Explore endpoints** lists every endpoint by category; each shows **Overview**, **Schema** and **Try it**.

<Shot id="p-apis-endpoint" />

<Shot id="p-apis-tryit" />

Try it runs read-only calls (GET) against the **sandbox** with your sandbox key and the secret you paste. For calls that change data, it gives you the `curl` command to run from your own backend.

## Sandbox Playground

<Shot id="p-sandbox-playground" />

**Generate sample data** creates up to 3 flagged sample companies with test invoices, so a first API call returns data without a real Tally. **Reset sandbox** removes only those samples.

## Monitor

<Shot id="p-monitor" />

For each application: requests and errors today, average response time, and tabs for **API Activity**, **Sync Operations**, **Failures**, **Connector Health** and **Diagnostics** (look up a request or transaction id). **Connector errors →** shows errors from Connector logs your customers sent to support.

## Profile, security and account

<Shot id="p-developer-profile" />

**Developer Profile** holds your business identity and its documents for verification (needed for Production). Documents are uploaded next to each field (PDF, JPG or PNG, up to 10 MB) and scanned before review.

<Shot id="p-two-factor" />

**Security & 2FA:** turn on an authenticator app, regenerate recovery codes, turn two-factor off (with your password), and change your login email (confirmed from both the old and new inbox).

<Shot id="p-plan-usage" />

**Plan & Usage** shows your usage against your plan's limits, separately for Sandbox and Production. **Team** invites teammates as Owner or Member, with permissions per member.

<Shot id="p-legal" />

<Shot id="p-diagnostic-codes" />

<Shot id="p-releases" />

**Legal & Policies** keeps the agreements you accepted (with PDFs and your history). **Diagnostic Codes** explains every code an API response can carry; **Download JSON** for your own tools. **API Change Log** lists API changes, their impact and deprecations.

## Not available in the portal

- **A general Connector download link.** Builds are generated per application; Connector Setup says to contact support for a link.
- **A support page or contact form.** Contact Bizmitra support through your usual channel.
- **Webhooks in the menu.** The page exists at `/developer-portal/webhooks`, but nothing links to it.

## Next step

Read [Sandbox and Production](/developer/connector-guide/sandbox-and-production) before you plan your go-live.
