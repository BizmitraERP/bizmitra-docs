---
layout: home

hero:
  name: Bizmitra Docs
  text: Find the steps for what you need to do
  tagline: Guides for Bizmitra ERP, for keeping TallyPrime (the desktop accounting software) in sync with Bizmitra, and for developers building on the Bizmitra API.
  image:
    src: /images/brand/logo-full.png
    alt: Bizmitra
  actions:
    - theme: brand
      text: Start here
      link: /overview/
    - theme: alt
      text: See all products
      link: /overview/products

features:
  - icon: { light: /images/brand/icons/link-light.svg, dark: /images/brand/icons/link-dark.svg }
    title: Connect Tally to Bizmitra ERP
    details: Add the Bizmitra TDL to TallyPrime, connect it to your Bizmitra account, and create your Tally company in Bizmitra ERP.
    link: /erp/tally/connect
    linkText: Connect Tally
  - icon: { light: /images/brand/icons/download-light.svg, dark: /images/brand/icons/download-dark.svg }
    title: Install the Connector app
    details: Set up the Bizmitra Connector app on the computer where TallyPrime runs, using the pairing code from your software provider. Private beta.
    link: /tally-connector/install-and-pair
    linkText: Install and pair
  - icon: { light: /images/brand/icons/wrench-light.svg, dark: /images/brand/icons/wrench-dark.svg }
    title: Fix a sync problem
    details: Data not showing up, or the Connector app reports a problem? Common causes and what to do about each.
    link: /tally-connector/troubleshooting
    linkText: Troubleshooting
  - icon: { light: /images/brand/icons/shield-light.svg, dark: /images/brand/icons/shield-dark.svg }
    title: Control who can do what
    details: How roles and company access work in Bizmitra ERP, and the history of who changed what.
    link: /erp/users/
    linkText: Users & Security
  - icon: { light: /images/brand/icons/terminal-light.svg, dark: /images/brand/icons/terminal-dark.svg }
    title: Make your first API request
    details: For developers. Three calls, in order, starting with a ping that checks your API key works.
    link: /developer/getting-started/first-request
    linkText: First request
  - icon: { light: /images/brand/icons/bell-light.svg, dark: /images/brand/icons/bell-dark.svg }
    title: Know when a connection changes
    details: For developers. Bizmitra sends a signed message to your address when a customer's Connector or Tally goes online or offline, or a company is linked or unlinked.
    link: /developer/webhooks/
    linkText: Webhooks
---

## Browse by area

- **[Bizmitra ERP](/erp/)**: billing, inventory, accounting and GST in the cloud, for the people who use it every day.
- **[Tally Connector](/tally-connector/)**: the app that keeps a business's TallyPrime in sync with Bizmitra.
- **[Developers](/developer/)**: connect your own software to your customers' TallyPrime through the Bizmitra API and webhooks.
- **[Integrations](/integrations/)**: ready-made connections that Bizmitra builds and maintains, such as Shopify.

Other Bizmitra products, such as Bizmitra CX and Bizmitra Notify, are listed with links on [Products](/overview/products).

::: tip Developers or Integrations?
An **integration** is finished: Bizmitra builds and maintains the connection, and the business owner switches it on. The **developer platform** is for engineers who build the connection themselves, with Bizmitra handling the hard parts of reaching TallyPrime safely.
:::
