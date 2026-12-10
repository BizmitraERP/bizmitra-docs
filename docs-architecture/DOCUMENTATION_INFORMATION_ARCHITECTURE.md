# docs.bizmitra.io information architecture

**Status:** Decided (D0–D4, D13) and implemented, December 2026. D5–D12 are open.

## 1. Principles
1. The top nav lists what a reader came to do, grouped by product. A product and one of its features never sit at the same level.
2. One authoritative page per topic. Other places link to it.
3. No placeholder pages in the navigation. A page appears when it is written.
4. The product's own words first (Ledger, Godown, Product), with a plain-words gloss.
5. Say what exists today. Planned items are labelled Planned.
6. Products without docs yet are named on the product overview with one line and a link to their page on bizmitra.io, not given empty sections.

## 2. Top navigation
**Before:** Developer · Tally Connector · Integrations · ERP · Bizmitra ▾
**Proposed:** Overview · ERP · Tally Connector · Developers · Integrations · Bizmitra ▾

| Item | Contains | For |
|---|---|---|
| Overview | What Bizmitra is, product directory, how products relate, where to start | Everyone |
| ERP | Written ERP guides, organised like the ERP menus | ERP users |
| Tally Connector | Install, pair, companies, sync, health, troubleshooting, FAQ | The business running the Connector app |
| Developers | Platform overview, getting started, concepts, API, webhooks, data sources › TallyPrime, going live, examples, Developer Portal walkthrough | Software companies |
| Integrations | Ready-made integrations that are live | Business owners |

## 3. Developers sidebar (proposed)
```
Developer platform — Overview
Getting started — Account · Sandbox and production · First request
Concepts — Applications · Customers and companies · Connectors · Jobs and transactions · Data model
API — Authentication · Conventions · Errors · Reference · Versioning
Webhooks — Overview · Endpoints · Signatures · Delivery
Data sources — TallyPrime: Connector app · Pairing · Company health · Voucher kinds · Masters
Going live — Security · Go-live checklist
Examples
Portal walkthrough — Connector & Portal guide
```
Existing `/developer/tally/*` URLs stay; only the sidebar label changes.

## 4. Decisions
| # | Decision | Status |
|---|---|---|
| D0 | Public summary here; full working papers kept privately by Bizmitra | Decided |
| D3 | Owner tasks live in `tally-connector/*`; the Connector & Portal guide keeps the Developer Portal walkthrough and links to the owner pages | Decided |
| D4 | Placeholder pages stay out of the sidebar and section lists until written | Decided, done |
| D13 | Restructure now; the open sandbox-quickstart PR (#23) is rebased afterwards | Decided |
| D1, D2 | Product hierarchy and top navigation as proposed | Decided, done |
| D5–D12 | Product facts awaiting confirmation (BAI, CRM/Workforce classification, ERP Tally path, Connector details, rate limits, live integrations, audit retention, branch access) | Open |

## 5. Phases
1. Navigation and positioning: Overview and product directory, home page, Developers framing, Integrations (needs D1, D2).
2. Consolidation: merge duplicate Connector topics (D3); rewrite sandbox, registration and go-live pages; fix ERP naming.
3. New content with product owners: ERP Transactions, Masters, Reports; HRM & Payroll; CRM.

Each phase ends with a full build and link check.
