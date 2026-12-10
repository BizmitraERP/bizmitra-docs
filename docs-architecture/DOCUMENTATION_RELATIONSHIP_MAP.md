# Bizmitra ecosystem and documentation map

**Status:** Proposal. Products and relationships are from code (see `PRODUCT_HIERARCHY.md`); items marked `?` need owner confirmation.

## 1. How the products fit together (for everyone)

```mermaid
flowchart TB
  subgraph Products["Bizmitra products"]
    ERP["Bizmitra ERP<br/>billing, accounting, inventory, GST"]
    CX["Bizmitra CX<br/>help desk - separate account"]
    NOTIFY["Bizmitra Notify<br/>email and WhatsApp - separate account"]
    PM["Partner Management<br/>on request"]
    TCX["Bizmitra Tally Connector<br/>for software companies"]
  end

  subgraph InsideERP["Inside ERP (no separate sign-up)"]
    CRM["CRM module"]
    HRM["HRM & Payroll module"]
    BAI["BAI assistant ?"]
  end

  subgraph ERPAddons["ERP add-ons"]
    SHOP["Shopify ERP Integration"]
    B2B["B2B Order Management"]
  end

  subgraph Ways["Ways in (interfaces)"]
    WEB["ERP web app"]
    MOB["Mobile app"]
    WF["Workforce employee portal"]
    BUY["Buyer / Members' portal"]
    DP["Developer Portal"]
  end

  subgraph External["Other software"]
    TALLY[("TallyPrime")]
    SHOPIFY[("Shopify")]
    THIRD[("Your SaaS / CRM / app")]
  end

  ERP --- CRM & HRM & BAI
  ERP --- SHOP & B2B
  WEB & MOB --> ERP
  WF --> HRM
  BUY --> B2B
  SHOP <--> SHOPIFY
  ERP -. "Tally sync (Connector or TDL add-on)" .-> TALLY

  THIRD -- "API v1 + webhooks" --> DP
  DP --- TCX
  TCX -- "Connector app on the Tally PC" --> TALLY
```

How to read it:
- **ERP** is the main product. CRM and HRM & Payroll are parts of it, not separate purchases.
- **CX, Notify and Partner Management** are separate products with their own accounts.
- **The Tally Connector** is sold to software companies. Their software talks to the **Developer API**, and the **Connector app** on the customer's PC talks to **TallyPrime**. ERP users can also use it to sync Tally.
- **Tally and Shopify** are other companies' software that Bizmitra connects to. They are not Bizmitra products.

## 2. Developer and integrations (for developers)

```mermaid
flowchart LR
  APP["Your application"] -- "HTTPS, API key<br/>(sandbox bmd_sk_ / production bmd_pk_)" --> API["Bizmitra API v1"]
  API -- "webhooks: connector, tally, company events" --> APP
  DEV["Developer Portal<br/>apps, keys, customers, companies,<br/>sandbox, production approval, builds"] --> API
  API --> BROKER["Bizmitra sync service"]
  BROKER <-- "outbound only, no open ports" --> CONN["Connector app<br/>(customer's Windows PC)"]
  CONN <--> TALLY[("TallyPrime")]
```

Today the API's only data source is TallyPrime. The API does not read or write Bizmitra ERP, CRM, HRM or CX records (VERIFIED).

## 3. Topic → one authoritative page (proposed)

| Reader question | Authoritative page (after the redesign) | Today it is spread over |
|---|---|---|
| What does Bizmitra offer? | `/` + new `/overview/products` | Home page only describes 4 doc sections |
| How do I use ERP feature X? | `/erp/…` (real pages only) | 89 pages, 73 placeholders |
| How do I install / pair / troubleshoot the Connector app? | `/tally-connector/…` | `tally-connector`, `developer/tally/connector-app`, Connector guide |
| How do I integrate my software? | `/developer/` → getting started → API | `developer/*`, Connector guide |
| Sandbox vs production? | `/developer/getting-started/sandbox` | 3 pages, 1 outdated |
| Which Tally vouchers and masters can I push or pull? | `/developer/tally/…` | One place already |
| What ready-made integrations exist? | `/integrations/` (once decided) | Placeholder + ERP Shopify stubs |
| Screenshot walkthrough of the Developer Portal | Connector & Portal guide | — (only place) |
