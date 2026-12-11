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
  "ledger_name": "Bizmitra Demo Customer", "amount": 10000, "is_debit": false, "is_party": true,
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

Every push is a **create**. There is no update endpoint and no delete endpoint,
and sending a voucher again does not amend the first one.

What happens if you try:

| What you send | What happens |
|---|---|
| The same voucher with the **same idempotency key** | Nothing is sent to Tally. You get the original job back with `idempotent_replay: true` — which is the de-duplication working, not an update |
| A corrected voucher with a **new** idempotency key | A **second voucher** in the customer's books. Nothing links it to the first |

So an edit in your system cannot currently be pushed as an edit. Model the
correction the way accounting does, which is also what the customer's auditor
expects:

- **Wrong amount or wrong lines on a sales invoice** — raise a credit note
  (`POST /api/v1/credit-notes`) and, if needed, a corrected invoice.
- **Wrong amount on a purchase** — raise a debit note.
- **Wrong ledger on a receipt or payment** — post the reversing entry, then the
  correct one.
- **A voucher that should never have existed** — the customer cancels or deletes
  it in Tally. Your side notices through the pulled-voucher feed.

::: info Why the GUID is still worth storing
[Jobs and transactions](/developer/platform-concepts/jobs-and-transactions#identifiers-and-which-one-to-keep)
tells you to keep `tally_voucher_guid`, and that still holds — it is how you
recognise the voucher in the pulled feed, follow its `tally_alter_id` when
somebody edits it in Tally, and how a future update endpoint will target it.
Today it is an identifier, not yet an instruction.
:::

Update and delete are both on the roadmap rather than shipped; the mechanism
Tally needs is understood and tested at the Tally boundary, and what is missing
is the API surface and the safety rules around it. We will not give a date here
until it is in a release.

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
