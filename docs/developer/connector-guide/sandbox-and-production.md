---
title: Sandbox and Production
description: What the two environments are, which keys work where, the limits while you are in the Sandbox, and how an application moves to Production.
pageClass: connector-guide
outline: [2, 3]
---

<GuideHero
  title="Sandbox and Production"
  lead="Build and test in the Sandbox; move each application to Production once Bizmitra has verified you and approved it." />

<CardGrid>
  <DataCard title="Sandbox" pill="Always available" :rows="[['Keys', 'bmd_sk_…'], ['Data', 'Test companies and sample data'], ['Unlocked by', 'Sandbox setup at 100%'], ['Use for', 'Building and testing']]">
    Every application starts here. Use it with sample data or a test Tally company.
  </DataCard>
  <DataCard title="Production" pill="After approval" :rows="[['Keys', 'bmd_pk_…'], ['Data', 'Live customer data'], ['Unlocked by', 'Developer verified + application approved'], ['Use for', 'Real customers']]">
    Approved per application, after Bizmitra verifies your developer profile.
  </DataCard>
</CardGrid>

## What differs

| | Sandbox | Production |
|---|---|---|
| **API key** | `bmd_sk_…` | `bmd_pk_…` (needs a verified email) |
| **Companies** | Created with a sandbox key | Created with a production key |
| **Seeing the other environment** | A sandbox key never sees production companies | A production key never sees sandbox companies |
| **Try it in the portal** | Yes | No: Try it is sandbox only |
| **Limits** | Your plan's Sandbox limits | Your plan's Production limits (Plan & Usage) |

A company belongs to the environment of the key that created it (`POST /api/v1/companies`). Create test companies with your sandbox key and live companies with your production key.

## Sandbox data limits

While an application is not approved for Production, Bizmitra can limit what flows through it. These limits apply only when Bizmitra has switched them on for the platform, and the portal does not show them:

- Pulled vouchers only for the 1st, 2nd and last day of each month.
- At most 50 pulled rows per company per day, without paging, date windows or sorting.
- At most 3 pushed records per developer per day, one per request.
- No reports.

A call over a limit returns an error code starting with `SANDBOX_` (for example `SANDBOX_DAILY_PUSH_LIMIT`). Look it up in the portal's **Diagnostic Codes**.

## Moving an application to Production

<Step n="1" title="Finish sandbox setup" nav="Account › Sandbox Setup">

All six items at 100% (see [Stage 2](/developer/connector-guide/client-onboarding#stage-2-developer-portal-access)).

</Step>

<Step n="2" title="Get your developer profile verified" nav="Account › Developer Profile" shot="p-developer-profile">

**Request Production Access**, complete the profile and documents to 100%, then **Submit for verification**. Bizmitra's decision appears at the top of the page:

- "✓ You are a verified developer"
- "We need more information" (with the reviewer's note); update and resubmit
- "Your last submission was not approved" (with the note)

</Step>

<Step n="3" title="Request Production for the application" nav="Applications › your application › Production access" shot="p-app-production">

The readiness list has two required items and three recommended ones:

| Item | Required? |
|---|---|
| Developer identity verified | Required |
| No production request already in progress | Required |
| An active API key for this application | Recommended |
| Tested in sandbox (a company or a used key) | Recommended |
| An approved brand in the Brand Library | Recommended |

Describe what you will ship, your expected daily requests and company scale, then press **Request Production access**.

</Step>

<Step n="4" title="Wait for the decision" nav="Applications › your application">

The status pill shows **Sandbox only → Production — pending review → Production — approved**. It can also show **rejected**, **suspended** or **revoked**, with a note. If Bizmitra needs more information, the note appears on the same panel.

</Step>

<Step n="5" title="Create a Production key" nav="Applications › your application › API credentials" shot="p-app-b-credentials">

Choose **Production** next to the label and press **+ Generate key**. Keep using your sandbox key for testing.

</Step>

<Step n="6" title="Create live companies and pair your customers" nav="Your backend › POST /api/v1/companies">

Create each live company with the **production** key and the customer's `customer_token`, then generate the pairing code as in [Stage 4](/developer/connector-guide/client-onboarding#stage-4-get-the-connector-to-your-client).

</Step>

## Plan and usage

<Shot id="p-plan-usage" />

Applications, companies, customers, Connector builds, branding configurations and API requests per day are counted separately for Sandbox and Production. A full bar blocks the matching action, with a message naming the limit.

## Common mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Using a sandbox key with a production company (or the reverse) | `404 company_not_found` (a production key naming a sandbox company of its own application gets `company_environment_mismatch`) | Use the key of the company's environment. |
| Creating live companies with the sandbox key | The companies are Sandbox companies and fall under the sandbox limits. | Create them again with the production key. |
| Expecting Try it to call Production | Try it runs only in the Sandbox. | Call Production from your own backend. |
| Requesting Production before your profile is verified | "Get your developer profile verified before requesting Production for an application." | Finish Developer Profile first. |

::: details Unverified: Connector builds for Production
The build page marks portal-generated builds as Sandbox. How a Connector for live customers is distributed is not shown in the portal. Confirm with Bizmitra before your first live installation.
:::

## Next step

When you are ready, work through the [go-live checklist](/developer/connector-guide/go-live-checklist).
