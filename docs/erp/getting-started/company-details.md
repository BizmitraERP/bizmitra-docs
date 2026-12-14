---
title: Configure company details
description: Add your company's address, state, PAN, logo and GSTIN, set the books beginning date, and check the financial year before you raise invoices.
---

# Configure company details

The setup that creates your company asks only for its name, GSTIN and financial year. Before you raise invoices, add the rest: the address and **state** printed on every invoice, your logo and your tax settings.

You need to be the account owner or a **Super Admin** of the company. Other users don't see these settings.

All company settings are under **Settings**: open your avatar menu (top right) and choose **Settings**.

## Address, state and logo

1. In **Settings**, under **Organization**, choose **Companies**.
2. Select **Edit** on your company's row.
3. Fill in the sections below, then select **Save**.

<!-- screenshot: Edit Company form, Company Identity + Address sections, demo values → /images/erp/getting-started/edit-company.png -->

| Section | Fields |
|---|---|
| **Company Identity** | **Name**, **Company Type** (Private Limited, Partnership Firm, LLP or Sole Proprietor), and **CIN / LLP No.** if you have one. |
| **Contact** | **Mobile**, **Email**, **Website** and **UPI ID**. These can be printed on your invoices. |
| **Address** | **Address 1**, **Address 2**, **Address 3**, **Country**, **State**, **City**, **Pin / Zip Code**. |
| **Compliance & Branding** | **PAN Number** (India only), **Tax Entity** (GST, VAT or Exempt), **Decimal Points** (2 to 4, for amounts), **Company Logo**, **Description**, and your MSME Udyam registration if you have one (India only). |
| **Books** | **Books Beginning Date**: see below. |

::: warning Set the State
Set **State** even if you set nothing else. On each invoice Bizmitra compares your company's state with the customer's state: the same state means CGST + SGST, and a different state means IGST. The setup doesn't ask for your state, so until you set it here, Bizmitra can't make that choice for you.
:::

**Logo:** a JPG, PNG, WebP or GIF image up to 4 MB. It's used on your printed invoices.

### Books Beginning Date

The **Books Beginning Date** is the first date your books in Bizmitra cover. No voucher can be dated before it.

It can be set **only once**. After you save it, it's shown read-only and can only be cleared by wiping the company's transactions. Leave it empty if you're not sure, and set it once you know the date you're starting from, for example the first day of the financial year you're bringing over from TallyPrime.

## GSTIN and tax settings

Your GSTIN and tax switches are in **Company features**, not in the company form.

1. In **Settings**, under **Organization**, choose **Company features**.
2. Open **Tax & compliance**.
3. Under **Tax settings**:
   - Switch on **Tax applicable**.
   - Set **Tax system** to **GST** (or **VAT** outside India).
   - Enter your GSTIN in **Tax registration number**. If you entered it during setup, it's already filled in.
   - Set **Tax effective date**: the date from which your invoices carry tax.
4. Under **GST & e-invoice**, switch on **Auto duty**. With Auto duty on, Bizmitra adds CGST, SGST or IGST to each invoice for you. The tax ledgers it uses are set up when you [create your first invoice](/erp/getting-started/first-invoice#set-up-gst-once).
5. Save your changes.

<!-- screenshot: Company features → Tax & compliance, with demo GSTIN → /images/erp/getting-started/company-features-tax.png -->

Leave **E-invoice** and **E-way bill** off until you need them; they need extra setup with the GST portal.

**Company features** also controls the other parts of Bizmitra, such as inventory, godowns and printing options. If the setup switched something on that you don't use, you can switch it off here.

## Financial years

Your first financial year was created during setup. To add the next one, or change which year you're working in, go to **Settings** → **Organization** → **Financial years**.

## Invoice layout

Choose and adjust how your invoices print in **Settings** → **Customization** → **Print templates**.

## Next

[Create your first invoice](/erp/getting-started/first-invoice)
