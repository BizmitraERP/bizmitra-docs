# Sandbox quickstart: installer to first invoice

This is the end-to-end starting point. It takes you from an empty developer account to a sales invoice you can open in a TallyPrime test company, and it shows what happens at each hop on the way.

There is no simulated Tally. Bizmitra talks to a real TallyPrime through a real Connector, so the sandbox is **a sandbox key, sandbox companies and a Tally company you are allowed to break**, not a mock server.

Budget about an hour. Most of it is getting a Windows PC with TallyPrime ready, not writing code.

## How does Bizmitra reach TallyPrime on a private network?

**Bizmitra never connects to the customer's PC.** TallyPrime usually sits on a private IP behind an office router, where nothing on the internet can reach it, and nothing needs to. The Connector on that network makes every connection, all of them outbound HTTPS. It asks Bizmitra for work, talks to Tally on the local network, and posts the result back.

So there is no inbound firewall rule, no port forwarding and no static IP. A normal office router that allows outbound HTTPS is enough.

```mermaid
sequenceDiagram
    autonumber
    participant App as Your application
    participant API as Bizmitra cloud API and job queue
    participant C as Connector on a Windows PC
    participant T as TallyPrime on the same network

    App->>API: POST /api/v1/invoices (your app initiates)
    API-->>App: 202 Accepted with transaction_id. The job is queued
    loop Every 30 seconds, and straight after each job
        C->>API: Any work for my open companies? (Connector initiates, outbound HTTPS)
        API-->>C: The response carries the queued job, or none
    end
    C->>T: Import the voucher over HTTP, e.g. localhost:9000 (Connector initiates, local network)
    T-->>C: Created, with the voucher GUID
    C->>API: POST the job result (Connector initiates, outbound HTTPS)
    App->>API: GET /api/v1/transactions/{transaction_id} (your app initiates, separately)
    API-->>App: status completed, with tally_voucher_guid
```

Read it as two independent conversations that never touch:

| Who starts it | Talks to | When |
|---|---|---|
| **Your application** | Bizmitra cloud API | Whenever you submit work or check on it |
| **Connector** | Bizmitra cloud API | Every 30 seconds by default, to ask for work and to report results |
| **Connector** | TallyPrime, on the local network | Only when it has a job to run |
| **Bizmitra** | Your application, or the Connector | Never, for this flow |

Your application never talks to the Connector or to Tally. It submits a job, and later asks how the job went.

::: tip The short version for an IT department
The Connector needs outbound HTTPS (port 443) to `bizmitra.io` and `drushtant.com`, and local access to TallyPrime's HTTP port (9000 by default). It needs nothing inbound. See [Network requirements](#network-requirements).
:::

## What "sandbox" means here

Sandbox and production run on the **same servers**. The difference is the API key you use, and everything that key creates stays in its environment.

| | Sandbox | Production |
|---|---|---|
| API host | `https://bizmitra.io/api/v1` | `https://bizmitra.io/api/v1`, the same host |
| API key | Sandbox key. `key_id` starts `bmd_sk_` | Production key. `key_id` starts `bmd_pk_` |
| Application | Every new application starts in Sandbox | Once Bizmitra approves production access for that application |
| Companies | Sandbox companies, created with a sandbox key | Production companies, created with a production key |
| Connector | The same download and the same pairing steps | The same download and the same pairing steps |
| Tally company | A dedicated test company | The customer's live company |

A key sees only its own environment's companies. A sandbox key naming a production company gets `404 company_not_found`, and the reverse is refused too. A pairing code minted with a sandbox key authorizes only that customer's sandbox companies.

**Why one Connector serves both.** A Connector installation is bound to the Bizmitra **servers** it paired with, and sandbox and production share those servers. There is no sandbox Connector to download and no sandbox host to point it at.

### Sandbox limits

Until an application is approved for production, its sandbox companies are limited:

| | Limit | Refusal code |
|---|---|---|
| Pushes: invoices, orders, the other voucher kinds and masters | 3 records per developer per day, one record per request | `SANDBOX_DAILY_PUSH_LIMIT`, `SANDBOX_ONE_RECORD_PER_REQUEST` |
| Pulled vouchers | Only vouchers dated the **1st, 2nd or last day** of a month. The newest 50 rows, at most 50 per company per day, with no paging or date filters | `SANDBOX_DATE_NOT_ALLOWED`, `SANDBOX_DAILY_PULL_LIMIT`, `SANDBOX_PAGING_UNAVAILABLE` |
| Reports | Not available | `SANDBOX_REPORTS_UNAVAILABLE` |

The day is the Indian business day (Asia/Kolkata). Three pushes are enough for this walkthrough, so don't spend them on experiments before step 9.

## Network requirements

| From | To | Port | Why |
|---|---|---|---|
| The Connector PC | `drushtant.com` | 443, HTTPS | Pairing, asking for jobs, posting results, heartbeats, support logs |
| The Connector PC | `bizmitra.io` | 443, HTTPS | Connector update checks and update downloads |
| The Connector PC | TallyPrime | 9000 by default, HTTP, local network only | Reading and writing vouchers |
| Your application | `bizmitra.io` | 443, HTTPS | The developer API |
| Anything on the internet | The Connector PC, or Tally | None | Nothing connects in |

On a normal office network nothing needs changing. The list matters only where outbound traffic is limited to an allowlist, or forced through a proxy that inspects TLS.

## Before you start

| You need | Detail |
|---|---|
| A developer account | [Register](/developer/getting-started/registration) at the developer portal |
| A Windows PC | On the same network as TallyPrime, ideally the PC Tally runs on |
| TallyPrime | Installed and running. Educational mode works for this walkthrough, because the sample invoice is dated the 1st of the month |
| A shell with `curl` | macOS, Linux, WSL or Git Bash. The commands below are bash |

## Quickstart

### 1. Unlock and create a sandbox key

In the [developer portal](https://bizmitra.io/developer-portal):

1. Open **Sandbox Setup** and finish the checklist: **Name & developer type**, **Verify your email**, **Verify your mobile**, **Country & time zone**, **Enable two-factor (MFA)** and **Accept the policies**. Sandbox keys stay locked until it reaches 100%.
2. Open **Applications**, choose **+ New application**, name it and choose **Create application**. It is created in **Sandbox**.
3. On the application's page, under **API credentials**, choose **+ Generate sandbox key**.
4. On **API key created**, choose **Copy key:secret**. The secret is shown only once.

Put the values in your shell, and never commit them:

```bash
export BIZ=https://bizmitra.io/api/v1
export BIZ_AUTH="Bearer bmd_sk_xxxxxxxxxxxxxxxxxxxxxxxx:bms_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

### 2. Create the Tally test company

On the Windows PC, in TallyPrime:

1. Create a company named **Bizmitra Test Co**. Leave GST off; the sample invoice needs no tax ledgers.
2. Create two ledgers, with the names typed exactly as shown:

   | Ledger | Under |
   |---|---|
   | `Example Customer` | Sundry Debtors |
   | `Consultancy Income` | Sales Accounts |

3. Make sure Tally's HTTP server is on, under **F1 → Settings → Connectivity**, and note the port (9000 by default).
4. Leave **Bizmitra Test Co** open.

::: warning Never use live books
Writes are real and there is no undo. Use a company that exists only for testing, never a copy of a customer's company that could be mistaken for the real one.
:::

### 3. Create the matching Bizmitra customer and company

The customer is the business; the company is one set of books inside it.

```bash
curl -s -X POST "$BIZ/customers" \
  -H "Authorization: $BIZ_AUTH" -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{"reference": "sandbox-test-customer"}'
```

Keep `share_token` from the response. It is the `customer_token` the next two calls take.

```bash
export CUSTOMER_TOKEN=<share_token from the response>

curl -s -X POST "$BIZ/companies" \
  -H "Authorization: $BIZ_AUTH" -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Bizmitra Test Co\", \"customer_token\": \"$CUSTOMER_TOKEN\"}"
```

The response is `201` with the new company. **Its `id` is the Bizmitra company ID**, a number such as `101`, and it is the value every call below takes, in the `X-Bizmitra-Company` header or in the URL path.

```bash
export COMPANY_ID=<id from the response>
```

::: warning The company ID is nothing from Tally
It is not the Tally company GUID, and it is not the **Company #** the Connector shows beside each Tally company. Both of those belong to Tally. API calls take only Bizmitra's numeric `id`.
:::

Companies are created through the API only. The portal lists them but has no create button.

### 4. Generate a pairing code

```bash
curl -s -X POST "$BIZ/connectors/pairing-code" \
  -H "Authorization: $BIZ_AUTH" -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d "{\"customer_token\": \"$CUSTOMER_TOKEN\", \"expires_in\": 3600}"
```

`pairing_code` looks like `BM-XXXX-XXXX-XXXX`. It is shown once and works once. This one expires in an hour; the default is 15 minutes. Generate it when you are ready to sit at the Windows PC.

### 5. Download and install the Connector

In the developer portal, open **Connector Builds**. From an application you can also reach it through **Connector App → Generate a build →**. Choose an application, or **— No application (sandbox) —**, and then **Generate Connector App**. Without white label the build carries Bizmitra's name either way. When the build is ready, choose **Download**.

The download is a `.zip`. Copy it to the Windows PC, extract it, and run the Connector `.exe` inside. It is the same Connector your customers run in production.

A new build carries the latest release. If an **Update available** dialog appears anyway, choose **Update now** and let the Connector restart before you pair.

### 6. Pair, find Tally, link the company

The Connector's first-run setup takes three steps.

1. **Set up · Step 1 of 3: Pair this PC.** Enter the pairing code from step 4. The `BM-` prefix is already filled in, and pasting the whole code works too. Choose **Pair this PC**.
2. **Set up · Step 2 of 3: Find Tally.** The Connector looks for Tally at `localhost`, port `9000`, and shows a tick when Tally answers. If it doesn't, correct the **Address** and choose **Check again**.
3. **Set up · Step 3 of 3: Choose companies.** **Bizmitra Test Co** is listed, read live from Tally. Choose **Link**. In **Link to a company in your account**, pick **Bizmitra Test Co (101)** and choose **Link company**. The number in brackets is the Bizmitra company ID, so it must match `$COMPANY_ID`. Then choose **Finish**.

To check the link later, open **Companies → Linked** and select the row. The detail panel shows **Account company ID**, the same number.

### 7. Ping

```bash
curl -s "$BIZ/ping" \
  -H "Authorization: $BIZ_AUTH" -H "Accept: application/json" \
  -H "X-Bizmitra-Company: $COMPANY_ID"
```

```json
{ "ok": true, "env": "sandbox", "company_id": 101, "company_name": "Bizmitra Test Co" }
```

`env: "sandbox"` confirms the key's environment. Ping proves the key and the company and nothing beyond; it does not reach Tally. It needs the `X-Bizmitra-Company` header, and answers `403` without it.

### 8. Check company health

```bash
curl -s "$BIZ/companies/$COMPANY_ID/health" \
  -H "Authorization: $BIZ_AUTH" -H "Accept: application/json"
```

Ready looks like this, abbreviated:

```json
{
  "company_id": 101,
  "connector_paired": true,
  "tally_company_name": "Bizmitra Test Co",
  "health": { "verdict": "healthy" },
  "checks": [
    { "name": "connector", "status": "pass" },
    { "name": "tally",     "status": "pass" },
    { "name": "company",   "status": "pass" },
    { "name": "sync",      "status": "pass" }
  ]
}
```

A check that does not pass carries a `code` naming the problem. See [Troubleshooting the three states](#troubleshooting-the-three-states).

### 9. Submit one invoice, with an idempotency key

This is an accounting invoice: no stock items, no GST, and only the two ledgers from step 2. It is dated the 1st of the current month.

```bash
export INVOICE_DATE=$(date +%Y-%m-01)

curl -s -X POST "$BIZ/invoices" \
  -H "Authorization: $BIZ_AUTH" -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -H "X-Bizmitra-Company: $COMPANY_ID" \
  -H "Idempotency-Key: INV-DEMO-001" \
  -d "{
    \"event_type\": \"invoice_create\",
    \"request_type\": \"in\",
    \"invoice\": {
      \"voucher_type\": \"Sales\",
      \"voucher_number\": \"INV-DEMO-001\",
      \"date\": \"$INVOICE_DATE\",
      \"party_ledger\": \"Example Customer\",
      \"ledger_entries\": [
        { \"ledger_name\": \"Example Customer\",   \"amount\": -1000, \"is_party\": true },
        { \"ledger_name\": \"Consultancy Income\", \"amount\":  1000 }
      ]
    }
  }"
```

```json
{
  "success": true,
  "transaction_id": "5d6c1f0e-…",
  "company_id": 101,
  "request_type": "in",
  "idempotency_key": "INV-DEMO-001"
}
```

The HTTP status is **`202 Accepted`**. Keep the `transaction_id`:

```bash
export TXN=<transaction_id from the response>
```

::: danger Accepted means queued, not created
A `202` means Bizmitra validated the request and stored the job durably. It does not mean the voucher is in Tally. The Connector has not collected the job yet, and when it does, Tally can still reject it. Only the transaction's outcome, in the next step, tells you whether Tally processed it.
:::

`idempotency_key` echoes the key back; if it is missing from the response, the key was not read. Send the identical request again with the same key and you get the same `transaction_id` with `idempotent_replay: true`, and no second voucher is queued.

### 10. Check the transaction

```bash
curl -s "$BIZ/transactions/$TXN" \
  -H "Authorization: $BIZ_AUTH" -H "Accept: application/json"
```

Poll every few seconds, widening the gap. Shortly after the Connector's next poll:

```json
{
  "success": true,
  "transaction": {
    "transaction_id": "5d6c1f0e-…",
    "status": "completed",
    "tally_voucher_guid": "…",
    "error_code": null,
    "error_message": null
  }
}
```

| `status` | Meaning |
|---|---|
| `pending` | Queued. No Connector has collected it yet |
| `reserved` | A Connector has it and is working on it |
| `completed` | Tally created the voucher. `tally_voucher_guid` identifies it |
| `failed` / `dead_letter` | Tally did not create it. `error_code` and `error_message` say why |

`success: true` only means the status request worked. Branch on `transaction.status`.

### 11. Confirm the voucher in Tally

In TallyPrime, open the **Day Book** of **Bizmitra Test Co** for the invoice date. **INV-DEMO-001** is there: a Sales voucher to Example Customer for 1,000.00, credited to Consultancy Income. In the Connector, **Sync → Vouchers → To Tally** shows it as **In Tally**.

That is the full round trip. Your environment is now real enough to build against.

## What happens while the PC or Tally is offline

Submit the invoice while the PC is off or Tally is closed, and the push is still accepted with `202`. Then:

| Situation | What the job does | What health shows |
|---|---|---|
| PC off, or the Connector not running | Stays `pending`. Nothing is asking for work, so nothing is handed out | `CONNECTOR_OFFLINE` |
| Connector running, Tally closed | Stays `pending`. The Connector reports no open companies, so Bizmitra hands it nothing | `TALLY_NOT_RUNNING` or `TALLY_UNREACHABLE` |
| Tally open, but not this company | Stays `pending` until the company is opened | `TALLY_COMPANY_NOT_OPEN` or `WRONG_COMPANY_OPEN` |
| The Connector went quiet in the middle of the job | The reservation lapses after about 2 minutes and the job returns to `pending`, marked to check Tally before writing again | `retry_count` goes up |

**A waiting job does not expire.** It runs once the Connector is back and the company is open, a minute later or after a long weekend. A job ends without a voucher only by being *attempted*: Tally rejecting the voucher (a missing ledger, say) fails it, and five deliveries without any result move it to `dead_letter`. Detail in [How long a queued job waits](/developer/platform-concepts/jobs-and-transactions#how-long-a-queued-job-waits).

## Troubleshooting the three states

These three look alike from your application, because the job sits at `pending`, but they have different causes and different fixes.

### Connector offline

| | |
|---|---|
| Health | The `connector` check fails with `CONNECTOR_OFFLINE` (no contact for over 2 minutes), `CONNECTOR_STALE` (late) or `CONNECTOR_NEVER_SEEN` (never started since pairing). The `tally` check is `unknown`, because nothing can see Tally |
| Fix | Switch the PC on, wake it, and start the Connector. On the PC, **Health → Checks** shows whether **Connector ↔ server** and **Network** pass. On a restricted network, check outbound HTTPS to `drushtant.com` |

### Connector online, Tally unreachable

| | |
|---|---|
| Health | `connector` passes. `tally` fails with `TALLY_NOT_RUNNING` or `TALLY_UNREACHABLE` |
| On the PC | **Home** shows **Waiting for Tally** with "Start Tally to continue", or "Tally is running but not answering on" an address. **Health → Checks → Tally** says **Not running** or **Unreachable** |
| Fix | Open TallyPrime. If it is open, check that its HTTP server is on under **F1 → Settings → Connectivity**, and that the Connector's **Settings → Tally connection → Tally address** uses the same port. Then choose **Test connection** |

### Tally reachable, but the test company is missing or linked incorrectly

| | |
|---|---|
| Health | `connector` and `tally` pass. `company` fails with `TALLY_COMPANY_NOT_OPEN` (no company open), `WRONG_COMPANY_OPEN` (a different company is open) or `COMPANY_NOT_LINKED` |
| Pushes | A company that was never linked is refused at once with `409 company_not_sync_ready`, and no job is queued. The `details` block names the missing step |
| On the PC | **Home** shows **Waiting for a company** with "Open Bizmitra Test Co in Tally". **Health → Checks → Company loaded** says **Not open in Tally** or **None linked** |
| Fix | Open **Bizmitra Test Co** in Tally. If it is open and the job still waits, open **Companies → Linked** and check that **Account company ID** equals `$COMPANY_ID`. If it is linked to the wrong company, choose **Stop syncing…** and link it again from **Available in Tally** |

**A wrong link is the costly one.** If Bizmitra company `101` is linked to a different Tally company, the invoice lands in that company's books. Check the pair when you link it.

If health passes and the transaction ends `failed`, the job reached Tally and Tally refused it. Read `error_message`; the usual cause is a ledger name that does not match exactly. See [Handle failure](/developer/examples/push-invoice#_4-handle-failure).

The customer-facing version of these three states is in the Connector's [Troubleshooting](/tally-connector/troubleshooting#offline-tally-unreachable-or-company-not-linked).

## Masters matter more than you expect

Bizmitra resolves the names in your payload against the masters that actually exist in the target company. A payload naming `"Example Customer"` needs a ledger called exactly that.

This is the most common reason a first integration fails. The request is well-formed, the API accepts it, and the job fails at the Tally boundary because a ledger name has a trailing space or a stock item was never created.

Two ways to handle it:

- **Create masters by hand** in the test company while you develop.
- **Push masters through the API**, `POST /api/v1/masters/{type}`, so your integration creates what it needs. See [Masters](/developer/tally/masters). In the sandbox a master push counts toward the three daily pushes.

## Test data hygiene

Use obviously fictional values. Real GSTINs, party names and invoice numbers have a way of ending up in a screenshot, a support ticket or a committed Postman collection.

The examples in these docs use placeholders like `INV-DEMO-001`, `Example Customer` and `24AAAAA0000A1Z5` for that reason.

## Before you trust the setup

- [ ] `GET /api/v1/ping` returns `env: "sandbox"` and your company.
- [ ] `GET /api/v1/companies/{id}/health` passes all four checks.
- [ ] A voucher entered by hand in Tally, **dated the 1st, 2nd or last day of a month**, appears in `GET /api/v1/pulled-vouchers`.
- [ ] An invoice submitted through the API reaches `completed` and appears in Tally.
- [ ] The same invoice sent again with the same idempotency key returns `idempotent_replay: true`, and Tally has one voucher, not two.

Don't skip the last one. Duplicate writes are the failure that hurts most in production, and they are far cheaper to understand now. See [Jobs and transactions](/developer/platform-concepts/jobs-and-transactions).

## Next

- [Your first request](/developer/getting-started/first-request): ping, health and reads in more depth.
- [Create an invoice in Tally](/developer/examples/push-invoice): item invoices, GST and failure handling.
- [Pairing a company](/developer/tally/pairing): adding companies later, and re-pairing.
