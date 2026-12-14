---
title: Create your first invoice
description: Raise your first GST sales invoice in Bizmitra ERP end to end, from setting up the tax and sales ledgers to adding a customer and product, saving, printing and emailing it.
---

# Create your first invoice

This page takes you from a new company to a GST invoice you can send a customer. The first time takes about 15 minutes, because a few things are set up once: your GST ledgers, a sales ledger, a customer and a product. After that, an invoice takes a minute.

**Before you start:** your company's **State** and GST settings should be filled in. See [Configure company details](/erp/getting-started/company-details).

You need permission to create ledgers, products and sales invoices. The account owner and Super Admins have it.

## Set up GST once

A new company has no tax ledgers. Create one ledger for each tax you charge, then tell the Sales voucher type to use them.

**1. Create the tax ledgers.** Go to **Masters** → **Ledger** and select **New ledger**. Create three ledgers:

| Name | Parent | Duty Ledger | Type of Duty | Tax Type |
|---|---|---|---|---|
| CGST | Duties & Taxes | On | GST | Central Tax (CGST) |
| SGST | Duties & Taxes | On | GST | State Tax (SGST) |
| IGST | Duties & Taxes | On | GST | Integrated Tax (IGST) |

For each one, enter the **Name**, pick the **Parent**, switch on **Duty Ledger**, choose the **Type of Duty** and then the **Tax Type**, and select **Save**. If your business is in a union territory without a legislature, create a UTGST ledger with **Union Territory Tax (UGST)** instead of SGST.

<!-- screenshot: Ledger form for CGST with Duty Ledger section open → /images/erp/getting-started/ledger-cgst.png -->

**2. Link them to sales invoices.**

1. Go to **Masters** → **Voucher Type** and open **Sales**.
2. Switch on **Enable Auto Duty**.
3. In **Ledger Set Up for Auto Duty**, choose CGST, SGST and IGST.
4. Save.

**3. Check that Auto duty is on** for the company: **Settings** → **Company features** → **Tax & compliance** → **Auto duty**. It's described in [Configure company details](/erp/getting-started/company-details#gstin-and-tax-settings).

From now on, Bizmitra adds the right tax to each invoice: CGST + SGST when the customer is in your state, IGST when they aren't.

## Create a sales ledger

Sales are posted to a sales ledger. Go to **Masters** → **Ledger** → **New ledger**, enter a **Name** such as `Sales`, choose **Sales Accounts** as the **Parent**, and select **Save**.

## Add your customer

Customers are ledgers under **Sundry Debtors**.

1. Go to **Masters** → **Ledger** → **New ledger**.
2. Enter the customer's **Name** and choose **Sundry Debtors** as the **Parent**.
3. Switch on **Address** (**Add Address**) and fill in the address. Choose the **Country** and **State** carefully: the state decides between CGST + SGST and IGST.
4. If the customer is GST-registered, switch on **Tax Registration** and fill in:
   - **GST / VAT Registration Number**: the customer's GSTIN.
   - **GST Registration Type**: usually **Regular**. Choose **Unregistered** or **Consumer** for a customer without a GSTIN.
5. Select **Save**.

<!-- screenshot: customer ledger with Address and Tax Registration sections, demo customer → /images/erp/getting-started/customer-ledger.png -->

You can also add a customer without leaving the invoice: in the invoice's **Customer** field, use the option to create a new customer.

## Add a product

1. Go to **Masters** → **Product** and select **New product**.
2. Under **Product Identity**, enter:
   - **Name**: as it should print on the invoice.
   - **Group**: choose a stock group, or create one from the list.
   - **Primary Unit**: for example Nos or Kg. If the unit you need isn't listed, create it from the list.
3. Switch on **Tax Details** and fill in:
   - **HSN Number**: the product's HSN code (SAC for a service).
   - **GST Rate**: for example 18.
   - **Effective Date**: the date this rate applies from. Use the start of your financial year if you're not sure.
4. Optional: if your company uses standard prices (**Standard rate in product** in **Company features**), enter a **Standard Selling** price under **Product Pricing**.
5. Select **Save**.

<!-- screenshot: product form with Product Identity and Tax Details, demo product → /images/erp/getting-started/product-form.png -->

With Tax Details on, Bizmitra won't save the product without an HSN code and an effective date. If you see "Enter the HSN code, or switch Tax Details off.", add the code.

## Raise the invoice

1. Go to **Transactions** → **Sales Invoice** and select **New invoice**.
2. Under **Invoice Details**, check the **Voucher Type** (**Sales**) and the **Date**. The **Voucher No.** is filled in automatically when you save.
3. Choose the **Customer** and the **Sales Ledger** you created.

   Bizmitra shows the **Customer State** and the **Company State** under them. If either is empty, set it on the customer or the company before you continue, or the tax may come out wrong.
4. Select **Add Product**. Choose the **Product**, enter the **Quantity** and **Rate**, and a **Discount (%)** if you give one. The **Tax Rate** comes from the product. Select **Add Product** in the window to add the line.

   Repeat for each item.
5. Check the totals. Bizmitra shows the **Amount Before Tax** and the **Tax Amount**, and adds the CGST and SGST, or IGST, lines automatically.
6. Select **Submit**.

<!-- screenshot: completed invoice form with one item and CGST/SGST lines, demo data → /images/erp/getting-started/invoice-form.png -->

## Print, download or email it

Your invoice now appears in the **Sales Invoice** list. Open the actions menu on its row:

| Action | What it does |
|---|---|
| **Print** | Opens the invoice to print, with your logo and the layout from **Print templates**. |
| **Download** | Saves the invoice as a PDF. |
| **Email** | Emails the invoice to the customer. |

<!-- screenshot: Sales Invoice list with the row actions menu open → /images/erp/getting-started/invoice-actions.png -->

The same menu has **Edit**, **Cancel Invoice**, and **Credit note (sales return)** for later changes.

::: tip Need e-invoicing or an e-way bill?
Switch them on in **Settings** → **Company features** → **GST & e-invoice** first. They also need your GST portal API login, so set them up after your first invoices work.
:::

## Something not right?

| Problem | Likely cause |
|---|---|
| No tax is added to the invoice | **Auto duty** is off for the company, or the Sales voucher type has no ledgers in **Ledger Set Up for Auto Duty**. See [Set up GST once](#set-up-gst-once). |
| IGST instead of CGST + SGST (or the other way round) | The **Company State** or **Customer State** shown on the invoice is wrong or empty. Fix the state on the company or the customer ledger. |
| The customer isn't in the **Customer** list | The ledger's **Parent** isn't **Sundry Debtors**. |
| The sales ledger isn't in the **Sales Ledger** list | The ledger's **Parent** isn't **Sales Accounts**. |
| You can't open **New invoice** | Your role doesn't allow creating sales invoices. Ask your account owner or a Super Admin. |
