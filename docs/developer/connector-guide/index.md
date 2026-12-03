---
title: Connector & Developer Portal guide
description: A screenshot-by-screenshot guide to the Bizmitra Developer Portal and the Bizmitra Connector app, from the first sign-up to a working Tally sync.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="Connector & Developer Portal guide"
  lead="Every screen of the Bizmitra Developer Portal and the Bizmitra Connector app, in the order you meet them, with what each option does and what to do next.">
  <template #actions>
    <a href="/developer/connector-guide/client-onboarding">Start the step-by-step guide</a>
    <a href="/developer/connector-guide/troubleshooting">Fix a problem</a>
  </template>
  <template #aside>
    <img src="/images/connector-guide/28-c-home-healthy.webp" alt="The Bizmitra Connector Home screen showing everything up to date" />
  </template>
</GuideHero>

## Who this guide is for

Two people take part in a Bizmitra Tally integration. Most steps belong to one of them, and each step in this guide says whose it is.

<CardGrid>
  <DataCard title="Developer" pill="Developer Portal" :rows="[['Works in', 'bizmitra.io/developer-portal'], ['Does', 'Applications, API keys, customers, pairing codes, Connector builds'], ['Start at', 'Stage 2 of the onboarding guide']]">
    The company building software that reads from or writes to Tally through Bizmitra: a SaaS product, a CRM, an internal tool.
  </DataCard>
  <DataCard title="Business user" pill="Connector app" :rows="[['Works in', 'The Connector on the Tally PC'], ['Does', 'Pairs the PC, links companies, keeps Tally open'], ['Start at', 'Stage 4 of the onboarding guide']]">
    The business whose books are in TallyPrime. They install the Connector on the computer that runs Tally and enter the pairing code the developer gives them.
  </DataCard>
</CardGrid>

## How the pieces fit

1. **Tally** stays where it is, on the business's own computer.
2. The **Bizmitra Connector** runs on that same computer. It reads only the companies the business links, sends their vouchers, masters and reports to Bizmitra, and posts invoices back into Tally when the application is allowed to.
3. The developer's software talks to the **Bizmitra API** with an API key. It never connects to Tally directly.
4. The **Developer Portal** is where the developer sets all of this up: the application, what it may sync, its keys, its customers and the Connector build.

## The guide

<CardGrid>
  <DataCard title="Client onboarding" href="/developer/connector-guide/client-onboarding" pill="Start here" :rows="[['Covers', 'Stages 1–9, sign-up to go-live'], ['Screenshots', '40+']]">
    The whole journey in order, with every click and what happens after it.
  </DataCard>
  <DataCard title="Developer Portal" href="/developer/connector-guide/developer-portal" :rows="[['Covers', 'Every portal section'], ['For', 'Developers']]">
    Each section of the portal: where it is, why it exists and what each option means.
  </DataCard>
  <DataCard title="Connector app" href="/developer/connector-guide/connector-app" :rows="[['Covers', 'Every screen and setting'], ['For', 'Business users and support']]">
    Home, Companies, Sync, Health, Help and Settings, explained control by control.
  </DataCard>
  <DataCard title="Sandbox and Production" href="/developer/connector-guide/sandbox-and-production" :rows="[['Covers', 'The two environments'], ['For', 'Developers']]">
    What differs, which keys work where, and how an application moves to Production.
  </DataCard>
  <DataCard title="Tally connection" href="/developer/connector-guide/tally-connection" :rows="[['Covers', 'Tally setup, pairing, companies'], ['For', 'Business users']]">
    Turning on Tally's HTTP server, pairing the PC and linking companies.
  </DataCard>
  <DataCard title="Synchronization" href="/developer/connector-guide/synchronization" :rows="[['Covers', 'What syncs, when and how to check it'], ['For', 'Both']]">
    Sync products, the schedule, Sync now, and reading the results.
  </DataCard>
  <DataCard title="Troubleshooting" href="/developer/connector-guide/troubleshooting" :rows="[['Covers', 'Every status and error in the apps'], ['For', 'Both, and support']]">
    What you see, why it happens, how to fix it and when to contact Bizmitra.
  </DataCard>
  <DataCard title="FAQ" href="/developer/connector-guide/faq" :rows="[['Covers', 'The questions clients ask'], ['For', 'Everyone']]">
    Short answers to the questions that come up in demos.
  </DataCard>
  <DataCard title="Go-live checklist" href="/developer/connector-guide/go-live-checklist" :rows="[['Covers', 'Production readiness'], ['For', 'Developers']]">
    A tickable checklist for moving a customer to Production.
  </DataCard>
  <DataCard title="Screenshot index" href="/developer/connector-guide/screenshot-index" :rows="[['Covers', 'All 77 screenshots'], ['For', 'Sales, support, demos']]">
    Every screenshot in the guide, with the pages that use it.
  </DataCard>
</CardGrid>

## Before you start

| You need | Who | Why |
|---|---|---|
| A work email address you can receive mail at | Developer | Sign-up refuses role addresses such as support@ and disposable addresses, and the email must be verified before keys are issued. |
| An authenticator app (Google Authenticator, Microsoft Authenticator, Authy, 1Password…) | Developer | Two-factor authentication is part of sandbox setup and becomes required to create or rotate keys. |
| A Windows computer that runs TallyPrime (or Tally.ERP 9) | Business user | The Connector runs on the same computer as Tally and talks to it there. |
| Tally's HTTP server turned on (usually port 9000) | Business user | The Connector reads Tally through it. See [Tally connection](/developer/connector-guide/tally-connection#turn-on-tally-s-http-server). |
| Internet access from that computer | Business user | The Connector sends data to Bizmitra over an encrypted connection. |

## Links you will use

Links to the Developer Portal need you to be signed in; the portal asks you to sign in first and then opens the page.

| Link | What it opens | When |
|---|---|---|
| [Developer Portal sign-up](https://bizmitra.io/developer-portal/register) | Create a developer account | Stage 2 |
| [Developer Portal sign-in](https://bizmitra.io/developer-portal/login) | Sign in | Every visit |
| [Sandbox setup](https://bizmitra.io/developer-portal/sandbox-setup) | The six items that unlock sandbox keys | Stage 2 |
| [Applications](https://bizmitra.io/developer-portal/applications) | Your applications | Stage 3 |
| [API Keys](https://bizmitra.io/developer-portal/api-keys) | Create, rotate and revoke keys | Stage 3 |
| [Customers](https://bizmitra.io/developer-portal/customers) | Customers and pairing codes | Stage 4 |
| [Connector Builds](https://bizmitra.io/developer-portal/connector-builds) | Generate and download the Connector | Stage 4 |
| [API Reference](https://bizmitra.io/developer-portal/apis) | Every endpoint, Try it, and the Postman collection | Stage 3 and later |
| [Developer profile](https://bizmitra.io/developer-portal/production-profile) | Verification for Production | Stage 9 |
| [API reference on this site](/developer/api/reference) | The full API documentation | Any time |
| [Postman guide on this site](/developer/examples/postman) | Using the Postman collection | Stage 3 |

::: info About the screenshots
Every screenshot is taken from the real Developer Portal and the real Bizmitra Connector (version 0.0.56). The sample business is Drushtant Infoweb Pvt. Ltd., Bizmitra's own company; identifiers that belong to a real computer and every API secret are hidden. The Connector screenshots use its built-in preview mode, which shows the real screens with sample data.
:::

## Next step

Open the [client onboarding guide](/developer/connector-guide/client-onboarding) and follow it from Stage 1. Each stage ends by saying what to do next.
