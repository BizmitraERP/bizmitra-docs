# Documentation changelog

Structural changes to docs.bizmitra.io: navigation, sections, merges and retirements. Content edits inside a page are not listed.

## December 2026 — information architecture redesign

### Navigation
- Top nav changed from `Developer · Tally Connector · Integrations · ERP` to `Overview · ERP · Tally Connector · Developers · Integrations`.
- New **Overview** section: What is Bizmitra?, Products, How the products fit together.
- Home page now leads with products and audiences.

### Developers
- New "What the platform covers today": the data source is TallyPrime; Bizmitra ERP, CRM, HRM & Payroll and CX records are not in the API.
- Sidebar: "Platform Concepts" → "Concepts"; "Tally" → "Data sources: TallyPrime" (moved after Webhooks); "Production" → "Going live"; "Examples" → "Examples (TallyPrime)". URLs unchanged.
- `developer/tally/connector-app`: end-user section is now a link to the Tally Connector pages.
- `developer/platform-concepts/connectors`: "Pairing codes" is now a pointer to `developer/tally/pairing`.

### Tally Connector
- Each owner task has one home in `tally-connector/`, with the facts from the Connector & Portal guide merged in.
- New page: **The Connector app, screen by screen** (`tally-connector/app-screens`).
- `tally-connector/customer-profiles` merged into `tally-connector/companies` ("Several customers on one computer"); the old URL is a pointer page.
- Connector & Portal guide: owner-facing pages open with a link to the authoritative page; its FAQ keeps developer questions only.

### ERP
- 73 placeholder pages and the 10 section overviews that only listed placeholders are out of the sidebar, search and sitemap until written. Files and URLs remain.
- Getting Started published (`erp/getting-started/`: overview, create-account, create-company, company-details, first-invoice). Written against the new interface; Invite users stays a placeholder.
- ERP overview lists published guides and, in plain text, the areas being written, using the ERP's own menu names.
- Published pages no longer link to placeholders.

### Working papers
- Added `docs-architecture/`: audit summary, product hierarchy, information architecture, relationship map, this governance and changelog (not published on the site).
