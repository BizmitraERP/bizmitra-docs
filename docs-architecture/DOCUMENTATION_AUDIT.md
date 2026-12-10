# docs.bizmitra.io audit (summary)

**Date:** December 2026 · **Docs base:** `main` @ `5c2771d`
**Labels:** VERIFIED · PARTIAL · OUTDATED · PLANNED · BEING CONFIRMED (awaiting the product owner)

This is the public summary. It is not published on the site (this folder is outside `docs/`).

## 1. What was examined
| Section | Pages |
|---|---|
| Developer (`docs/developer`) | 36 |
| Tally Connector (`docs/tally-connector`) | 10 |
| Connector & Portal guide (managed in the Bizmitra admin portal, rendered at `/developer/connector-guide/`) | 11 |
| ERP (`docs/erp`) | 89 |
| Integrations (`docs/integrations`) | 1 |

Claims were checked against the products themselves where possible. The Connector app, the Tally add-on and the mobile app could not be checked directly; claims that depend only on them are marked BEING CONFIRMED.

## 2. Structure before

```mermaid
flowchart LR
  HOME[Home] --> DEV[Developer]
  HOME --> TC[Tally Connector]
  HOME --> INT[Integrations]
  HOME --> ERP[ERP]
  DEV --> DT[Developer › Tally]
  DEV --> CG[Connector & Portal guide]
  TC --> TCP[10 owner pages]
  INT --> INTP[1 placeholder]
  ERP --> ERPT[ERP › Tally]
  ERP --> ERPO[11 sections, 73 placeholders]
```

## 3. Findings

### 3.1 The same Connector topics are written two or three times
Install, pairing, companies, sync settings, health, troubleshooting, FAQ, sandbox vs production and go-live each appear in two or three of: `tally-connector/*`, `developer/tally/*`, and the Connector & Portal guide.

### 3.2 Contradictions
| # | Conflict | Status |
|---|---|---|
| C1 | `developer/getting-started/sandbox` describes a "separate dev key" with no approval step; the guide describes sandbox and production keys, sandbox limits and production approval | `sandbox.md` OUTDATED |
| C2 | Whether there is a separate sandbox build of the Connector app | BEING CONFIRMED |
| C3 | How often the Connector app checks for work (30 s vs 90 s) | BEING CONFIRMED |
| C4 | For ERP users: pairing-code flow (guide) vs "private beta, TDL does the sync" (`erp/tally/connect`) | BEING CONFIRMED |
| C5 | Pairing error wording differs between the guide and `install-and-pair` | Guide likely right; BEING CONFIRMED |
| C6 | ERP pages use names the ERP menu doesn't (Customers, Suppliers, Warehouses, Stock Items, Purchase Bills, Delivery Challans, Branch access) | OUTDATED naming |

### 3.3 Positioning
1. **Developer read as Tally-only.** Its sidebar had a Tally group and 5 of 6 examples were Tally. Today the API's data source is TallyPrime only, so the fix is framing (a general platform, first data source TallyPrime), not new claims.
2. **Tally had three homes:** `/developer/tally/`, `/tally-connector/`, `/erp/tally/`.
3. **The home page described doc sections, not products.** CX, Notify, CRM, HRM and Partner Management were not mentioned.
4. **Integrations was a placeholder in the top nav.**

### 3.4 Placeholders
73 of 89 ERP pages were "coming soon" placeholders, all in the sidebar. Real ERP pages: `erp/tally/connect`, `erp/tally/why-bizmitra`, `erp/users/audit-history`.

### 3.5 Not documented yet
ERP journals, contra, GRN, stock journal; Ledger, Voucher Type and other masters; Day Book, Trial Balance and other reports; settings and print designer; HRM & Payroll; CRM; Bizmitra CX; Bizmitra Notify; BAI; B2B Order Management; the mobile app.

## 4. Recommendations
| Pages | Action |
|---|---|
| `tally-connector/*` | Owner hub; absorb owner content from the guide (decision D3) |
| Connector & Portal guide | Developer Portal walkthrough; links to owner pages (D3) |
| `developer/tally/*` | Keep as the TallyPrime data reference |
| `developer/getting-started/registration`, `sandbox`, `production/go-live-checklist` | Rewrite from the current portal |
| ERP placeholders | Out of the sidebar until written (D4, done) |
| ERP structure | Rebuild around the ERP's own menus |
| `integrations/index` | Show only confirmed integrations |

Nothing is deleted. Merged pages keep their URL as a pointer.
