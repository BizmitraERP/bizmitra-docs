# Documentation governance for docs.bizmitra.io

How the docs stay accurate and organised after the December 2026 redesign. It applies to everyone who edits this repository or the portal-managed guides.

## 1. One home
- **This repository is the only public documentation site.** There is no second docs root. Product pages on bizmitra.io are marketing; docs link to them for prices and sign-up.
- **Portal-managed guides** (edited in the Bizmitra admin portal, listed in `guides/guides.json`) are part of this site. Each guide covers a topic that no hand-written page covers. The Connector & Portal guide is the Developer Portal walkthrough; owner tasks for the Connector app live in `docs/tally-connector/`.
- **Working papers** (this folder) are not published. Internal evidence stays in Bizmitra's private engineering repository.

## 2. Where a page goes
Classify the subject with `PRODUCT_HIERARCHY.md`, then:

| Subject | Section |
|---|---|
| What Bizmitra offers, how products relate | `docs/overview/` |
| Using Bizmitra ERP, its modules and add-ons | `docs/erp/<area>/`, named like the ERP's own menu |
| The Connector app, for the business that runs TallyPrime | `docs/tally-connector/` |
| Building on the developer platform | `docs/developer/` (Tally-specific pages under `docs/developer/tally/`, shown as "Data sources: TallyPrime") |
| Ready-made integrations that are live | `docs/integrations/` |

A product without docs yet gets one row on `docs/overview/products.md`, never an empty section.

## 3. One page per topic
- Before writing, search the site for the topic. If a page exists, improve it; don't start a second one.
- Other pages link to the authoritative page instead of repeating it.
- When pages are merged, the old file stays as a short pointer page so its URL keeps working.

## 4. Status of content
| Status | How it is shown |
|---|---|
| Available | Normal text |
| Planned | Labelled **Planned**, with no instructions for using it |
| Preview / beta | `<Badge type="warning" text="Private beta" />` or an info box saying who can use it |
| Not written yet | Page has `stub: true` and `search: false` in its frontmatter. `stub: true` keeps it out of the sidebar and sitemap and marks it noindex; `search: false` keeps it out of site search. Removing both lines publishes it |
| Retired | Page says what replaced it and links there; it leaves the sidebar |

Never describe a capability that the product does not have today. If a fact can't be checked, ask the product owner before publishing it.

## 5. Names
- Use the names in `PRODUCT_HIERARCHY.md` §4, and the words the reader sees on screen.
- Write "TallyPrime" for the product, "Tally" only in fixed labels.
- Qualify plan names ("ERP Growth plan", "Developer Growth plan").

## 6. Navigation changes
- Top navigation changes need product-owner approval and an entry in `DOCUMENTATION_CHANGELOG.md`.
- Sidebar entries are added together with their page. Groups with no published page disappear automatically.
- `npm run docs:build` must pass before merging. It fails on any dead link.

## 7. Ownership and review
Owners are roles; the names are to be filled in by Bizmitra.

| Area | Owner |
|---|---|
| Overview, navigation, this governance | Documentation lead |
| ERP guides | ERP product owner |
| Tally Connector guides | Connector product owner |
| Developer docs and the Connector & Portal guide | Developer platform owner |
| Integrations | Owner of each integration |

Each page shows its last-updated date. A page not reviewed for 12 months, or describing a screen that changed, is checked by its owner. Version-specific answers (for example "from Connector 0.0.53") are rechecked at each Connector release.
