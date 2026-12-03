---
title: FAQ
description: Short answers to the questions developers and business users ask about the Bizmitra Connector and the Developer Portal.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="Frequently asked questions"
  lead="Short answers, each linked to the page with the detail. Answers marked Unverified could not be confirmed in the apps." />

## For business users

### Does Tally have to stay open?

Yes. The Connector reads Tally through Tally's HTTP server, so Tally must be running with the linked company open. Several companies can be open at once. If Tally is closed, nothing is lost: the Connector catches up when Tally opens again. See [Connecting Tally](/developer/connector-guide/tally-connection).

### Does the Connector change my Tally data?

It reads the companies you link. It writes into Tally only when the developer's application is allowed to push (for example **Push: Sales invoice**) and their software sends a record. Every write shows in **Sync › Vouchers** under **To Tally**. See [Who decides what syncs](/developer/connector-guide/synchronization#who-decides-what-syncs).

### Which companies does it read?

Only the companies you **link** under **Companies**, and only while they are open in Tally. Other companies in the same Tally are never read.

### Where do I get the pairing code?

From the developer whose software you use. They generate it in the Developer Portal under **Customers**. It is 12 characters after `BM-`, works once, and expires 15 minutes after it is generated.

### I lost the pairing code or it expired. What now?

Ask the developer for a new one. Old codes can't be reused.

### Can I pause syncing?

Yes: **Pause** on Home or the Sync header, or **Settings › Sync schedule › Sync mode › Paused**. One company can be paused from **Companies**. Pending work is kept, and **Resume** carries on.

### Will sync slow down Tally during the day?

In **Business hours** mode (the default), light syncs and GST run during the day and the full sync and heavy reports wait until after hours. A check interval under 30 seconds can slow Tally on a busy book. See [the schedule](/developer/connector-guide/synchronization#when-sync-runs-the-schedule).

### What happens if the internet goes down?

The Connector shows "This computer is offline", keeps working with Tally locally, and catches up when the connection returns.

### What is sent when I contact support from the Connector?

**Help › Contact support** shows exactly what is shared before you send it. The log file is attached only if you tick it. **Copy diagnostics** gives a summary without passwords, tokens or voucher data.

### Does the Connector update itself?

**Settings › Updates** controls it. Automatic download is off by default; when an update is available the Connector tells you and you choose when to install it. A device is never downgraded.

### Can I move the Connector to another computer?

Unpair on the old computer (**Settings › Advanced › Unpair this computer…**), then pair the new computer with a new code. Linked companies and synced data stay in the account. *Unverified:* we did not test moving a live installation.

## For developers

### Do I need Tally to start building?

No. **Sandbox Playground › Generate sample data** creates up to 3 sample companies with test invoices, so your first API calls return data without Tally. See [Developer Portal › Sandbox Playground](/developer/connector-guide/developer-portal#sandbox-playground).

### Why can't I create an API key?

Sandbox setup must be at 100% first (name and developer type, email, mobile, country and time zone, two-factor, policies). After the grace period, two-factor is required to create or rotate keys. Production keys also need a verified email.

### I lost an API secret. Can I see it again?

No. The secret is shown once. **Rotate** the key to get a new secret (the old one stops working immediately), then update your servers.

### Do API keys expire?

The portal does not set or show an expiry date. A key works until it is rotated or revoked.

### What is the difference between an application and a customer?

An **application** is one integration: its sync products, keys and companies. A **customer** is one of your clients inside an application. Grouping a client's companies under one customer gives them a single pairing code for all of them. See [Customers, companies and pairing codes](/developer/connector-guide/developer-portal#customers-companies-and-pairing-codes).

### How do I give one customer less access than others?

Turn on customer-specific scopes for that customer (**Customers & Companies**). A customer can have fewer products than the application, never more.

### Why do I get `403 capability_not_allowed`?

The application doesn't have the product the endpoint needs. Tick it under **Assigned products — sync permissions** and press **Save product access**. Changes reach the Connector within about a minute.

### Why do I get `404 company_not_found` for a company I can see?

Usually the key and the company are in different environments: a sandbox key can't see production companies and the reverse. See [Sandbox and Production](/developer/connector-guide/sandbox-and-production).

### Can I call Production from Try it?

No. Try it runs read-only calls against the Sandbox. Call Production from your own backend.

### How does my client get the Connector?

Generate a build in **Connector Builds** (or the application's **Connector App** page) and send them the `.zip`. The portal has no general download link. Builds carry Bizmitra's name unless white label is enabled for the application.

### How long does Production approval take?

The portal does not say. The application's status shows **Production — pending review** until Bizmitra decides, and any note from the reviewer appears on the same panel.

### Where do I see what my customers' Connectors are doing?

**Monitor** (Sync Operations, Connector Health, Failures) and each company's page in **Customers & Companies**. **Connector Setup** lists every paired Connector.

## Next step

Ready for live customers? Work through the [go-live checklist](/developer/connector-guide/go-live-checklist).
