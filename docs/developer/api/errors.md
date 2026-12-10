# Errors

## Two places things fail

This is the distinction that matters most, and it is easy to miss.

```mermaid
flowchart LR
    A["Your request"] --> B{"API boundary"}
    B -->|"rejected"| E1["Synchronous error<br/>4xx / 5xx"]
    B -->|"accepted"| C["Job queued"]
    C --> D{"Tally boundary"}
    D -->|"rejected"| E2["Failed transaction<br/>status: failed"]
    D -->|"executed"| S["status: completed"]
```

**Synchronous errors** happen at the API boundary. Bad credential, missing parameter, unauthorized company. You get an HTTP error immediately.

**Asynchronous failures** happen at the Tally boundary. The request was valid, the job ran, and Tally refused it. You get `success: true` first, and only discover the failure when you check the transaction.

An integration that only handles the first kind will appear to work and will silently lose writes.

## HTTP status codes

| Status | Meaning | Usual cause |
|---|---|---|
| `200` | Accepted or returned | For writes: queued, not completed |
| `400` | Bad request | Malformed payload, missing required field |
| `401` | Unauthenticated | Wrong or malformed credential |
| `403` | Unauthorized | Key valid, but not for this company |
| `404` | Not found | Wrong identifier, or a resource outside your scope |
| `409` | Conflict | An update can't be applied in the current state (see [Update refusals](#update-refusals)) |
| `422` | Validation failed | Payload well-formed but semantically invalid |
| `429` | Too many requests | Back off |
| `5xx` | Server error | Retry with backoff |

::: info Changing in the next release
When the next release ships:

- A `company_id` that belongs to another application or another environment returns `404`.
- Scoped reads can return `503` with `error: "BROKER_SCOPE_UNSUPPORTED"` when the scope cannot be applied safely. Retry later with backoff; never read it as "no data".
- Capability checks widen: `/api/v1/masters*` needs the master capability, `/api/v1/transactions*` the push capability, and `/api/v1/tally/{resource}` `pull.master` (and only `GET ledgers` / `GET units`). Missing capabilities return the `403` errors below.
:::

## `401` vs `403`

Worth separating, because the fixes are unrelated.

**`401`** — the credential itself. Check the header format is `Bearer {key_id}:{secret}`, with no trailing whitespace, and that the key has not been revoked.

**`403`** — the credential is fine, something about the *relationship* or the
*permission* is not. The body's `error` says which, and they are fixed in
different places:

| `error` | Meaning | Where the fix is |
|---|---|---|
| `capability_not_allowed` | Your **application** is not allowed to use this endpoint | Tick the product the message names under the application's **Assigned products** |
| `sync_capability_not_assigned` | Your application has it; this **customer** was not given it | The customer's sync scope, under the application's **Customers & Companies** |
| others | The company is not attached to a customer under your application, or the `company_id` belongs to a different application | Provisioning |

Sending a Tally company GUID where `company_id` is expected also lands here.

::: warning A 403 is about provisioning, never about load or luck
A key that works does not start failing on its own. Every `403` above is a
deliberate, persistent "this is not enabled" — so the same request will be
refused identically until something is changed in the portal, and retrying
cannot help. If a request that used to work now returns `403`, look for a
product that was unticked or a customer whose scope changed, not for a transient
fault.

Capability denials are also the reason a `403` can appear *after* a working
integration test: the products a new application starts with are not the ones a
live application ends up with.
:::

## Update refusals

`PUT` on a voucher or master is checked before anything is queued. A refusal means nothing was sent to Tally.

| HTTP | `error` | What to do |
|---|---|---|
| `422` | `expected_alter_id_required` | Send `expected_alter_id`: the voucher's `tally_alter_id` from its last transaction status or the pulled-voucher feed |
| `403` | `update_not_enabled` | Updates are in a limited pilot and this company has not been added to it yet. Ask Bizmitra support to add it |
| `404` | `VOUCHER_NOT_FOUND` | Check the `transaction_id`, the company and the kind: it must be a voucher **you** pushed to **this** company with the same endpoint |
| `409` | `VOUCHER_NOT_SYNCED` | The original push has not completed. Wait for it; if it failed, fix and re-push it instead |
| `409` | `VOUCHER_NOT_UPDATABLE` | Tally's identity for the original is not known, so it cannot be matched safely. Post a correcting voucher |
| `409` | `UPDATE_IN_PROGRESS` | Wait for the earlier update of this voucher to finish, then retry |
| `409` | `IDEMPOTENCY_KEY_REUSED` | This idempotency key was already used for a different voucher or push. Send each update with its own key |
| `409` | `CONNECTOR_UPDATE_REQUIRED` | The customer must update the Bizmitra Connector to 0.0.58 or later |

Compare `error` exactly, case included: the first checks return lower-case codes (`expected_alter_id_required`, `update_not_enabled`, and `too_many_requests` with `429`), and every other update code is upper-case.

If a person retries an older update from the Connector after a newer update of the same voucher was sent, the older one is not sent again; its transaction shows `UPDATE_SUPERSEDED`.

Once queued, an update can still fail at the Connector, on the transaction, with nothing written:
- `VOUCHER_NOT_FOUND` / `MASTER_NOT_FOUND`: the record is no longer in Tally;
- `VOUCHER_CHANGED_IN_TALLY`: its ALTERID is not your `expected_alter_id`;
- `VOUCHER_AMBIGUOUS`: more than one voucher carries its id;
- `VOUCHER_STATE_UNSUPPORTED`: e-invoiced, bank-reconciled, settled, optional, post-dated or with cost centres;
- `VOUCHER_STATE_UNKNOWN`: its state could not be determined;
- `MASTER_RENAME_UNSUPPORTED`;
- `BILL_REFERENCE_NOT_FOUND` / `DUPLICATE_BILL_REFERENCE`.

Three codes mean Tally **was** written to and a person must check. They are never re-sent automatically:
- `ALTER_VERIFICATION_FAILED`: the voucher read back does not match;
- `ALTER_UNVERIFIED`: it could not be read back;
- `ALTER_NOT_APPLIED`: Tally created a new record; remove it.

None of these three stores a new `tally_alter_id` on the transaction. Before the next
update of that voucher, read its current `tally_alter_id` from the pulled-voucher
feed and send that as `expected_alter_id`.

An update never creates a record.

## Failed transactions

```json
{
  "success": true,
  "transaction": {
    "job_id": "11111111-1111-1111-1111-111111111111",
    "transaction_id": "invoice-2026-0042",
    "status": "failed",
    "retry_count": 1,
    "max_retries": 5,
    "error_code": "TALLY_IMPORT_FAILED",
    "error_label": "Tally import failed",
    "error_message": "Ledger 'Online Sales' does not exist!",
    "payload": {
      "voucher_number": "INV-0042",
      "voucher_type": "Sales"
    }
  }
}
```

`success: true` means the status query succeeded; `transaction.status: "failed"` means the work failed. Branch on `transaction.status`, not on `success`.

`error_code` is the stable machine-readable value, `error_label` is suitable for display, and `error_message` is a sanitized human-readable reason. For a Tally rejection, Bizmitra extracts the useful message from Tally's response; raw XML, stack traces, secrets, and internal service details are not part of the public contract.

Common causes, in rough order of frequency:

| Cause | Fix |
|---|---|
| A named master does not exist | Create it, or correct the name. See [Masters](/developer/tally/masters). |
| Master name mismatch — case, trailing space | Match the company exactly |
| Statutory validation | Correct the `gst` block; check the company has GST enabled |
| Unbalanced entries | Debits and credits must net correctly |
| Voucher type not configured | The company has no such voucher type |
| Connector offline mid-job | Retry once it is back |

## Diagnosing in order

Work down this list rather than starting with the payload. The payload is usually the last thing wrong.

1. **`GET /api/v1/ping`** — is the credential valid?
2. **`GET /api/v1/companies/{id}/health`** — is the Connector online and Tally reachable?
3. **`GET /api/v1/connectors/{machine}/jobs`** — what has this connector actually been doing?
4. **`GET /api/v1/transactions/{id}`** — what did Tally say about this specific job?
5. **The payload** — do all named masters exist, exactly as written?

Most "the API is broken" reports resolve at step 2.

## Retry policy

| Failure | Retry? |
|---|---|
| `5xx`, `429` | Yes, exponential backoff with jitter |
| Network timeout on a write | **Poll first.** The job may have succeeded. |
| `401`, `403` | No. Fix the credential or provisioning. |
| `400`, `422` | No. Fix the payload. |
| Transaction failed on validation | No, not blindly. Fix the cause, then resubmit. |

That second row is the important one. A timeout tells you nothing about whether the work happened. Retrying immediately is how duplicate vouchers get created. Poll the transaction, and only resubmit if it genuinely is not there.

Never build an unbounded automatic retry against a validation failure. Tally rejected the payload once and will reject it identically forever, while generating noise in the customer's system and yours.

## What to log

- `transaction_id` for every write, before anything else.
- `key_id` — never the secret.
- `company_id`, and the request path.
- The public transaction response (`error_code`, `error_label`, and `error_message`) for failed transactions.

When a customer disputes something six months later, these identifiers and public failure fields provide a safe audit trail without storing internal diagnostics in application logs.
