# How the products fit together

```mermaid
flowchart LR
  subgraph ERPBOX["Bizmitra ERP"]
    ERP["ERP: billing, accounting,<br/>inventory, GST"]
    CRM["CRM module"]
    HRM["HRM & Payroll module"]
    WF["Workforce employee portal"]
    SHOP["Shopify ERP Integration<br/>(add-on)"]
    B2B["B2B Order Management<br/>(add-on)"]
    ERP --- CRM
    ERP --- HRM
    HRM --- WF
    ERP --- SHOP
    ERP --- B2B
  end

  subgraph TCBOX["Bizmitra Tally Connector"]
    API["Developer API<br/>and Developer Portal"]
    CONN["Connector app<br/>(Windows)"]
    API --> CONN
  end

  YOURS[("Your software")] --> API
  CONN --> TALLY[("TallyPrime")]
  ERP -. "Tally sync" .-> TALLY
  SHOP <--> SHOPIFY[("Shopify")]
```

Separate products with their own accounts, not shown above: **Bizmitra CX**, **Bizmitra Notify** and **Partner Management**.

## In plain words

- **Bizmitra ERP** is the main product. **CRM** and **HRM & Payroll** are parts of it, not separate purchases. Employees use the **Workforce employee portal** to see payslips and apply for leave.
- **Shopify ERP Integration** and **B2B Order Management** are add-ons you switch on in ERP.
- **Bizmitra CX**, **Bizmitra Notify** and **Partner Management** are separate products with their own accounts.
- **Bizmitra Tally Connector** is for software companies. Their software calls the **Developer API**. The **Connector app**, installed on the customer's computer, passes the work to **TallyPrime**. Businesses using Bizmitra ERP can also keep TallyPrime in step with ERP.

## Developers, the Tally Connector and integrations are not the same thing

| Term | What it is | Who it is for | Docs |
|---|---|---|---|
| **Developer platform** | The Developer Portal, the API and webhooks. Today its data source is TallyPrime | Developers at software companies | [Developers](/developer/) |
| **Connector app** | The Windows program that links TallyPrime to Bizmitra. It makes outbound connections only | The business that runs TallyPrime, and its IT person | [Tally Connector](/tally-connector/) |
| **Integrations** | Ready-made connections that Bizmitra builds and maintains, such as Shopify | Business owners | [Integrations](/integrations/) |

The developer platform does not yet give API access to Bizmitra ERP, CRM, HRM or CX records. Today the API reads and writes TallyPrime data through the Connector app.
