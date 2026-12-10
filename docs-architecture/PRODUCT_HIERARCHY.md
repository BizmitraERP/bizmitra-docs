# Bizmitra product hierarchy

**Status:** Proposal, December 2026. Used to organise docs.bizmitra.io.
**Basis:** Bizmitra's public product list ([bizmitra.io/our_products](https://bizmitra.io/our_products)), the products' own menus, and the public pricing pages. Items marked *being confirmed* are awaiting a product-owner decision.

## 1. Classes
| Class | Meaning |
|---|---|
| **Product** | Has its own sign-up, account or pricing |
| **Add-on** | Switched on or bought on top of a product |
| **Module** | A menu area inside a product, with no separate sign-up |
| **Feature** | A capability inside a module |
| **Portal / app** | A separate sign-in or app through which people use a product |
| **Integration** | Moves data between Bizmitra and another company's software |
| **Platform** | An API or service that other software builds on |

A menu item is not a product just because it appears in a menu.

## 2. Hierarchy

| Item | Class | Part of | For | Sold separately |
|---|---|---|---|---|
| **Bizmitra ERP** | Product | — | Traders, distributors, manufacturers, service businesses | Yes (ERP plans) |
| › Transactions, Masters, Reports | Modules | ERP | ERP users | — |
| › GST e-invoice and e-way bill (India) | Feature | ERP | Indian companies | — |
| › Bank statement import, audit log, print designer, imports | Features | ERP | ERP users | — |
| › **CRM** (leads, contacts, pipeline) | Module | ERP | Sales teams | No — inside ERP |
| › **HRM & Payroll** (employees, attendance, payroll, leave) | Module | ERP | HR teams | No — inside ERP |
| › › **Workforce** employee portal (payslips, leave, attendance) | Portal | HRM & Payroll | Employees | No |
| › **BAI** AI assistant | Feature set | ERP | ERP users | *being confirmed* |
| › **B2B Order Management** (buyer portal; Members' Portal mode) | Add-on, delivered as a portal | ERP | Invited buyers and members | ERP add-on |
| › **Shopify ERP Integration** | Add-on (integration) | ERP | Shopify merchants | Yes |
| › Mobile app (Android, iOS) | App | ERP | ERP users | Part of ERP |
| **Bizmitra CX** | Product | — | Support teams | Yes (own sign-up and plans) |
| **Bizmitra Notify** | Product | — | Businesses and software teams | Separate account |
| **Bizmitra Partner Management** | Product | — | Businesses with reseller channels | On request |
| **Bizmitra Tally Connector** | Product for software companies | — | SaaS, ERP and CRM teams; also ERP users who sync Tally | Yes (per Tally company; separate from ERP pricing) |
| › Connector app (Windows) | Integration | Tally Connector | The business that runs TallyPrime | — |
| › **Developer Portal** | Portal | Developer platform | Software companies | Free account; usage plans |
| › **Developer API v1** and webhooks | Platform | Developer platform | Developers | Through usage plans |
| **TallyPrime**, **Shopify** | Other companies' software (integration targets) | — | — | Not Bizmitra products |

## 3. What the Developer platform covers today
The Developer platform is the Developer Portal, API v1 and webhooks.

| Capability | Today |
|---|---|
| Developer accounts, teams, two-factor sign-in | Available |
| Applications, API keys (rotate, revoke, IP restrictions) | Available |
| Sandbox and Production, with approval before Production | Available |
| Capabilities per application (push, pull, reports) | Available |
| Webhooks for connector, Tally and company events | Available |
| Data source | **TallyPrime**, through the Connector app |
| Access to Bizmitra ERP, CRM, HRM or CX records through the API | Not available |
| OAuth | Not available (API keys) |
| Updating pushed vouchers and masters | Planned |

The docs describe the Developer platform as a general integration platform whose data source today is TallyPrime. They do not describe API access that does not exist.

## 4. Names used in the docs
| Thing | Name in the docs |
|---|---|
| The Tally offering / the Windows program | **Bizmitra Tally Connector** / **Connector app** |
| Shopify add-on | **Shopify ERP Integration** |
| Buyer portal | **B2B Order Management** (product), **buyer portal** (sign-in) |
| HR | **HRM & Payroll** (module), **Workforce employee portal** |
| Plans | Always qualified: "ERP Growth plan", "Developer Growth plan" |
| API permissions | **capabilities** |
| ERP masters | The ERP's own menu words: **Ledger**, **Godown**, **Product** |
