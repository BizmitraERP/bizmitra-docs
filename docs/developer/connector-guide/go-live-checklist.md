---
title: Go-live checklist
description: A tickable checklist for moving a Bizmitra Tally integration and its first customer from the Sandbox to Production.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="Go-live checklist"
  lead="Tick each item as you finish it. Ticks are saved in this browser only, so you can leave and come back." />

This checklist covers the portal and the Connector. For your own code (retries, idempotency, pagination, logging) also work through the [API go-live checklist](/developer/production/go-live-checklist).

## Developer account

<Checklist id="cg-account" title="Developer account" :items="[
  'Sandbox setup is at 100%',
  'Two-factor authentication is on, and the recovery codes are stored safely',
  'Email address is verified',
  'Developer profile is verified (✓ You are a verified developer)',
  'The policies in Legal & Policies are accepted',
  'Teammates who need access are invited under Team, with only the permissions they need',
]" />

## Application

<Checklist id="cg-application" title="Application" :items="[
  'Only the sync products the integration needs are ticked under Assigned products',
  'Customers who need less access have customer-specific scopes',
  'The integration was tested in the Sandbox with sample data or a test Tally company',
  'An approved brand is in the Brand Library (needed for white label)',
  'Production access is requested and the status reads Production — approved',
]" />

## Keys

<Checklist id="cg-keys" title="Production keys" :items="[
  'A production key (bmd_pk_…) is created for the application',
  'The secret is stored in a secret manager, never in code, email, chat or screenshots',
  'An IP allowlist is set on the key, if your servers have fixed addresses',
  'Each server or worker has its own key',
  'You know how to rotate a key, and that the old secret stops working at once',
  'The sandbox key is kept for testing and is not used in production',
]" />

## Customer and Connector

<Checklist id="cg-customer" title="First live customer" :items="[
  'The customer is created under the production application',
  'Their companies are created with the production key and the customer_token',
  'A Connector build is generated and the .zip is sent to the business user',
  'Tally on their computer has the HTTP server on (Both, ODBC Yes, port 9000)',
  'The Connector is paired with a fresh code (it expires in 15 minutes)',
  'Every company is linked under Companies and open in Tally',
  'The sync schedule suits the business (Business hours, Around the clock)',
  'Home reads No action required',
  'A test voucher appears in Sync › Vouchers and in your software',
]" />

## Monitoring and support

<Checklist id="cg-monitor" title="After go-live" :items="[
  'Monitor shows sync operations for the customer without failures',
  'Someone checks Monitor › Failures and Connector Health regularly',
  'The business user knows Help › Contact support and Copy diagnostics',
  'Your support team has the Troubleshooting page and the Diagnostic Codes list',
]" />

<Shot id="p-monitor" compact />

## Next step

If something doesn't work, see [Troubleshooting](/developer/connector-guide/troubleshooting).
