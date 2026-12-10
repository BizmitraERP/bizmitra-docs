# Voucher kinds and types

## The two fields

| Field | Owned by | Stable | Use for |
|---|---|---|---|
| `voucher_kind` | Bizmitra | Yes | Filtering, branching, business logic |
| `voucher_type` | The customer's Tally company | No | Display, and matching an exact configured type |

Tally lets users create and rename voucher types. Your customers will have done so. Any logic that switches on `voucher_type` works against your test company and fails on a real one.

**Branch on `voucher_kind`.**

## Writing vouchers

Each kind has its own endpoint:

| Endpoint | Creates |
|---|---|
| `POST /api/v1/invoices` | Sales invoice |
| `POST /api/v1/orders` | Sales order |
| `POST /api/v1/credit-notes` | Credit note |
| `POST /api/v1/debit-notes` | Debit note |
| `POST /api/v1/purchases` | Purchase |
| `POST /api/v1/receipts` | Receipt |
| `POST /api/v1/payments` | Payment |
| `POST /api/v1/contras` | Contra |
| `POST /api/v1/journals` | Journal |

All of them are asynchronous. All return a `transaction_id` you must check. See [Jobs and transactions](/developer/platform-concepts/jobs-and-transactions).

The document shape is common across kinds — see [Data model](/developer/platform-concepts/data-model). What differs is which parts are meaningful:

| Kind | `inventory_entries` | `ledger_entries` | Notes |
|---|---|---|---|
| Invoice, purchase | Optional | Always | Goods invoices carry both; a service invoice or expense bill carries only ledger entries — see [an invoice with no stock items](/developer/examples/push-invoice#an-invoice-with-no-stock-items) |
| Credit / debit note | Usually | Always | Should reference the original document |
| Receipt, payment | No | Always | Money movement. Add `bill_allocations` to the party line to say which invoices it settles — see below |
| Contra | No | Always | Between the business's own accounts |
| Journal | No | Always | Adjustments; must balance |
| Sales order | Usually | Rarely | An order is not yet a financial posting |

### Settling invoices from a receipt or payment

A receipt that only moves money leaves Tally guessing which invoices it paid, and Tally does not guess — it parks the amount as unallocated, and the customer's Bills Outstanding report keeps showing the invoices open. Nothing errors; the ledger balance is correct.

Name the bills on the party line:

```json
{
  "ledger_name": "Acme Pvt Ltd", "amount": 10000, "is_debit": false, "is_party": true,
  "bill_allocations": [
    { "name": "Bm/26-27/1", "bill_type": "Agst Ref", "amount": 5000 },
    { "name": "Bm/26-27/2", "bill_type": "Agst Ref", "amount": 5000 }
  ]
}
```

One receipt can clear several invoices, which is why this is a list rather than a field. `bill_type` is `Agst Ref` when settling an existing bill, `New Ref` when opening one, `Advance` for money taken before the bill exists, and `On Account` for a deliberately unallocated amount (the only type that carries no `name`). It defaults to `Agst Ref` when you supply a name.

An `Agst Ref` name must match a bill genuinely outstanding for that party. It is not free text — Tally rejects the voucher if it cannot find the bill. Full field rules in [Data model](/developer/platform-concepts/data-model#bill-wise-allocations).

Pulled vouchers carry the same field, on every kind: an invoice that opened a bill reports `New Ref`, a receipt that cleared one reports `Agst Ref`. So a pulled voucher can be pushed back unchanged.

## Updating and deleting vouchers

### Updating a voucher you pushed

Send the corrected voucher to the same family's endpoint with the original
`transaction_id` in the path. The body is the same shape as the create:

| Method | Path |
|---|---|
| `PUT` | `/api/v1/invoices/{transaction_id}` |
| `PUT` | `/api/v1/orders/{transaction_id}` |
| `PUT` | `/api/v1/credit-notes/{transaction_id}` |
| `PUT` | `/api/v1/debit-notes/{transaction_id}` |
| `PUT` | `/api/v1/purchases/{transaction_id}` |
| `PUT` | `/api/v1/receipts/{transaction_id}` |
| `PUT` | `/api/v1/payments/{transaction_id}` |
| `PUT` | `/api/v1/contras/{transaction_id}` |
| `PUT` | `/api/v1/journals/{transaction_id}` |

`{transaction_id}` is the id the original `POST` returned. Updates are in a
**limited pilot**: a company Bizmitra has not added to it gets `403 update_not_enabled`.

#### The body: the complete voucher, plus `expected_alter_id`

An update **replaces the whole voucher** in Tally. Nothing is merged with what is
there:

- Send every line you want to keep. A line, ledger allocation or bill reference
  you leave out is not sent, and the voucher should no longer have it.
- An optional field you leave out (reference, buyer or consignee details, GST
  context) is not sent. Do not rely on Tally keeping the old value: send it again.
- The voucher number and date may change. Tally keeps the same voucher (same
  GUID); no second voucher is created.

`expected_alter_id` is **required**. It is the voucher's Tally alteration counter
(ALTERID) as you last saw it. If the voucher was changed in Tally since then, the
update is refused with `VOUCHER_CHANGED_IN_TALLY` and nothing is written.
Get the current value from either:

- the `tally_alter_id` on the transaction status of the original push, or of
  your last successful update of this voucher; or
- the voucher's `tally_alter_id` in the pulled-voucher feed.

```http
PUT {{base_url}}/api/v1/invoices/11111111-1111-1111-1111-111111111111
Authorization: Bearer <key_id>:<secret>
X-Bizmitra-Company: 45
Idempotency-Key: inv-1042-rev-2
Content-Type: application/json

{ "expected_alter_id": 18342, "invoice": { "...": "the full corrected invoice" } }
```

```json
{
  "success": true,
  "transaction_id": "7c0e…",
  "alters_transaction_id": "11111111-1111-1111-1111-111111111111",
  "company_id": 45,
  "request_type": "in"
}
```

The update is a job of its own: poll its `transaction_id` exactly as for a push.
When it completes, the Connector has read the voucher back from Tally and checked
that it matches what you sent. The status then carries the voucher's new
`tally_alter_id`: use it as `expected_alter_id` for the next update.

Send an idempotency key per revision; re-sending the same key returns the same
update job instead of queueing another. Updates of one voucher are taken one at a
time: while one is queued, the next is refused with `UPDATE_IN_PROGRESS`.

Updates are limited to 60 a minute per application and company (`429`
`too_many_requests` beyond that).

#### Refused before anything is queued

The body is
`{ "status": "error", "error": "<code>", "message": "…", "transaction_id": "…", "outcome": "not_sent" }`.

| HTTP | `error` | Why |
|---|---|---|
| `422` | `expected_alter_id_required` | `expected_alter_id` is missing or not a positive whole number |
| `403` | `update_not_enabled` | Updates are in a limited pilot and this company has not been added to it yet. Ask Bizmitra support |
| `404` | `VOUCHER_NOT_FOUND` | No voucher you pushed for this company and kind has that `transaction_id` |
| `409` | `VOUCHER_NOT_SYNCED` | The original push has not completed yet (or failed). Wait for it, or fix and re-push it |
| `409` | `VOUCHER_NOT_UPDATABLE` | Tally's identity for the original is not known, so it cannot be matched safely. Post a correcting voucher instead |
| `409` | `UPDATE_IN_PROGRESS` | An earlier update of this voucher is still queued. Wait for it to finish |
| `409` | `IDEMPOTENCY_KEY_REUSED` | This idempotency key was already used for a different voucher or push. Send each update with its own key |
| `409` | `CONNECTOR_UPDATE_REQUIRED` | The customer's Bizmitra Connector is older than 0.0.58. Ask them to update it |

Compare `error` exactly, case included: the first checks return lower-case codes (`expected_alter_id_required`, `update_not_enabled`, and `too_many_requests` with `429`), and every other update code is upper-case.

#### Refused at the Connector (on the transaction; nothing written to Tally)

| `error` | Why |
|---|---|
| `VOUCHER_NOT_FOUND` | The voucher is no longer in Tally (deleted or cancelled there). An update never creates a voucher |
| `VOUCHER_CHANGED_IN_TALLY` | Its ALTERID is not your `expected_alter_id`: someone changed it in Tally. Read it again (pulled-voucher feed) and decide |
| `VOUCHER_AMBIGUOUS` | More than one voucher in Tally carries this voucher's id |
| `VOUCHER_STATE_UNSUPPORTED` | During the pilot, these vouchers are not updated through the API: e-invoiced, bank-reconciled, settled in part or full by other vouchers, optional, post-dated, or with cost-centre allocations. The message names which |
| `VOUCHER_STATE_UNKNOWN` | The voucher's state could not be determined reliably, so it was not changed |
| `BILL_REFERENCE_NOT_FOUND` / `DUPLICATE_BILL_REFERENCE` | A bill reference would be misread by Tally (for example an `Agst Ref` naming a bill that is not outstanding) |

#### Written, but needs a person (never re-sent automatically)

| `error` | Why |
|---|---|
| `ALTER_VERIFICATION_FAILED` | Tally accepted the update, but the voucher read back does not match what you sent. The message lists the differences. Check the voucher in Tally |
| `ALTER_UNVERIFIED` | Tally accepted the update, but the voucher could not be read back to check it. Check the voucher in Tally |
| `ALTER_NOT_APPLIED` | Tally created a new voucher instead of updating the existing one. Remove the new one in Tally |

None of these three stores a new `tally_alter_id` on the transaction. Before the next
update of that voucher, read its current `tally_alter_id` from the pulled-voucher
feed and send that as `expected_alter_id`.

::: warning A narrow window remains
`expected_alter_id` is checked immediately before the update is sent. An edit made
in Tally in the moment between that check and the write can still be overwritten.
:::

Only vouchers pushed through this API can be updated: Tally matches the voucher
by the id Bizmitra stamped on it at push time. A voucher created directly in
Tally cannot be updated through the API.

### Deleting a voucher

There is no delete endpoint yet. Model a reversal the way accounting does, which
is also what the customer's auditor expects:

- **A sale that should not stand** — raise a credit note (`POST /api/v1/credit-notes`).
- **A purchase** — raise a debit note.
- **A receipt or payment** — post the reversing entry.
- **A voucher that should never have existed** — the customer cancels or deletes
  it in Tally. Your side notices through the pulled-voucher feed.

## Reading vouchers

Vouchers created in Tally arrive through the pulled-voucher queue:

```http
GET /api/v1/pulled-vouchers?company_id={company_id}
```

Filter with either field:

| Parameter | Purpose |
|---|---|
| `voucher_kind` | Normalized kind — `sales`, `purchase`, `receipt`, … |
| `voucher_type` | Exact Tally type name |
| `status` | Consumption status |
| `start_date`, `end_date` | Inclusive voucher-date window |
| `limit`, `offset` | Pagination |

Use `voucher_kind` unless you have a specific reason not to.

::: tip The `invoices` response key
List responses return results under `invoices`, and detail responses under `invoice`, whatever the voucher kind. A purchase arrives under `invoices` too. Historical wire names, retained for compatibility — read them as "vouchers".
:::

## Dates

Pulled vouchers carry `voucher_date` in Tally's compact form:

```json
"voucher_date": "20260601"
```

That is `YYYYMMDD` — 1 June 2026. Payloads you submit use ISO dates (`"date": "2026-06-01"`). Convert deliberately at your boundary rather than passing strings through and hoping.

Filter parameters `start_date` and `end_date` are inclusive on both ends.

## Voucher numbers

`voucher_number` comes from Tally, and Tally's numbering is configured per voucher type per company. Some are automatic, some manual, some restart annually.

Do not assume voucher numbers are unique across a company, sequential, or gap-free. They are none of those things in general. Use `transaction_id` and `tally_voucher_guid` as identifiers; treat the number as a human-facing label.

## Discovering what a company actually uses

Before building against a customer's data, look at what is there. Pull a page of recent vouchers and inspect the distinct `voucher_type` values against their `voucher_kind`.

You will find things like:

| `voucher_type` in the wild | `voucher_kind` |
|---|---|
| `Sales` | `sales` |
| `GST Sales Invoice` | `sales` |
| `Retail Bill` | `sales` |
| `Tax Invoice - Branch` | `sales` |

Four names, one kind. This is normal, and it is the entire reason `voucher_kind` exists.
