import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Sidebar groups of the guides managed in the Bizmitra admin portal (#1559),
// written by scripts/guides/build-guides.mjs before every dev/build run.
type GuideSidebar = { key: string; base: string; text: string; items: { text: string; link: string }[] }
const guideSidebarFile = fileURLToPath(new URL('./guides/sidebar.json', import.meta.url))
const guideSidebars: GuideSidebar[] = existsSync(guideSidebarFile) ? JSON.parse(readFileSync(guideSidebarFile, 'utf8')) : []
const guideGroups = (prefix: string) => guideSidebars
  .filter((g) => g.base.startsWith(prefix))
  .map((g) => ({ text: g.text, collapsed: false, items: g.items }))

// Placeholder pages declare `stub: true` in their frontmatter. They are real
// routes — the sidebar links to them and a reader can land on one — but they
// hold no answer yet, so they are kept out of Google and out of the sitemap.
// Removing the flag from a page's frontmatter is all it takes to publish it.
const stubRoutes = new Set<string>()

// Placeholder pages are also kept OUT OF THE SIDEBAR (docs IA decision D4,
// 10 Dec 2026): a reader should never browse into "coming soon". The page files
// stay, so their URLs keep working; once a page is written and its `stub: true`
// line removed, it shows up in the sidebar again with no config change.
// A group left with no published page disappears with it.
type SidebarItem = { text: string; link?: string; items?: SidebarItem[]; collapsed?: boolean }
const docsDir = fileURLToPath(new URL('../docs/', import.meta.url))
const isStubPage = (link: string): boolean => {
  if (!link.startsWith('/')) return false
  const route = link.replace(/[#?].*$/, '').replace(/^\//, '')
  const file = docsDir + (route === '' || route.endsWith('/') ? route + 'index' : route) + '.md'
  if (!existsSync(file)) return false
  const front = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)
  return !!front && /^stub:\s*true\s*$/m.test(front[1])
}
const withoutStubs = (items: SidebarItem[]): SidebarItem[] => items.flatMap((item) => {
  if (item.link && isStubPage(item.link)) return []
  if (!item.items) return [item]
  const kept = withoutStubs(item.items)
  return kept.length || item.link ? [{ ...item, items: kept }] : []
})
const publishedSidebar = (sidebar: Record<string, SidebarItem[]>) =>
  Object.fromEntries(Object.entries(sidebar).map(([base, groups]) => [base, withoutStubs(groups)]))

const SITE_URL = 'https://docs.bizmitra.io'

// First plain paragraph after the page's H1, as text, cut to about 160
// characters at a word boundary. Skips containers, tables, lists, code, HTML
// and includes, so the description is always the page's own opening words.
const leadParagraph = (relativePath: string): string | undefined => {
  const file = docsDir + relativePath
  if (!existsSync(file)) return
  const body = readFileSync(file, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
  const lines = body.split(/\r?\n/)
  const h1 = lines.findIndex((l) => /^#\s/.test(l))
  const para: string[] = []
  let fence = false
  for (const line of lines.slice(h1 + 1)) {
    if (/^(```|~~~)/.test(line)) { fence = !fence; continue }
    if (fence) continue
    const t = line.trim()
    if (!t) { if (para.length) break; continue }
    if (/^(#|:::|\||<|!\[|[-*+] |\d+\. |>|<!--)/.test(t)) { if (para.length) break; continue }
    para.push(t)
  }
  if (!para.length) return
  const text = para.join(' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= 160) return text
  return text.slice(0, 157).replace(/\s+\S*$/, '') + '…'
}

export default withMermaid(defineConfig({
  title: 'Bizmitra Docs',
  titleTemplate: ':title | Bizmitra Docs',
  description:
    'Bizmitra provides a business-data interoperability layer for Tally, ERP, and third-party applications.',

  srcDir: 'docs',
  // Shared markdown fragments pulled in with <!--@include:-->. They are not
  // pages, so they must not be built or indexed as pages.
  srcExclude: ['**/_partials/**'],
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: false,

  head: [
    // Brand assets are cut from the Bizmitra logo (images/brand/, 10 Dec 2026).
    ['link', { rel: 'icon', href: '/images/brand/favicon-32.png', type: 'image/png', sizes: '32x32' }],
    ['link', { rel: 'apple-touch-icon', href: '/images/brand/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#185fa5' }],
  ],

  sitemap: {
    hostname: 'https://docs.bizmitra.io',
    transformItems: (items) => items.filter((item) => !stubRoutes.has(item.url)),
  },

  transformPageData(pageData) {
    // A page without its own `description:` gets one from its first plain
    // paragraph, so every published page has a distinct search snippet
    // without anyone writing new text for it.
    if (!pageData.frontmatter.description && !pageData.frontmatter.stub) {
      const lead = leadParagraph(pageData.relativePath)
      if (lead) pageData.description = lead
    }

    // A moved page (`canonical:` pointing elsewhere) stays reachable but is
    // left out of the sitemap, which should list canonical URLs only.
    if (typeof pageData.frontmatter.canonical === 'string') {
      stubRoutes.add(pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, ''))
    }

    if (!pageData.frontmatter.stub) return

    // sitemap urls are the built path without a leading slash
    stubRoutes.add(pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, ''))

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(['meta', { name: 'robots', content: 'noindex, follow' }])

    // A scaffolded page has never been written, so a "Last updated" date on it
    // would only date the scaffolding. The footer returns once the flag goes.
    pageData.frontmatter.lastUpdated = false
  },

  // Canonical URL and link-preview tags (Open Graph / X) for every published
  // page. Placeholder pages are noindex, so they get none, and neither does
  // the 404 page. Runs at build time only.
  transformHead({ pageData, title, description }) {
    if (pageData.frontmatter.stub || pageData.isNotFound || pageData.relativePath === '404.md') return
    const route = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    // A page that has moved names its new home as canonical (`canonical:` in
    // frontmatter, a site path), so search engines index the target instead.
    const canonical = typeof pageData.frontmatter.canonical === 'string' ? pageData.frontmatter.canonical : `/${route}`
    const url = `${SITE_URL}${canonical}`
    const image = `${SITE_URL}/images/brand/og-default.png`
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:type', content: route === '' ? 'website' : 'article' }],
      ['meta', { property: 'og:site_name', content: 'Bizmitra Docs' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:image:alt', content: 'Bizmitra Docs' }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ]
  },

  themeConfig: {
    siteTitle: 'Bizmitra Docs',
    logo: { src: '/images/brand/logo-mark.png', alt: 'Bizmitra' },

    nav: [
      // Docs IA decision D2 (10 Dec 2026): products first, then audiences.
      { text: 'Overview', link: '/overview/', activeMatch: '/overview/' },
      { text: 'ERP', link: '/erp/', activeMatch: '/erp/' },
      { text: 'Tally Connector', link: '/tally-connector/', activeMatch: '/tally-connector/' },
      { text: 'Developers', link: '/developer/', activeMatch: '/developer/' },
      { text: 'Integrations', link: '/integrations/', activeMatch: '/integrations/' },
      {
        text: 'Bizmitra',
        items: [
          { text: 'Website', link: 'https://bizmitra.io' },
          { text: 'Developer portal', link: 'https://bizmitra.io/developer-portal/register' },
          { text: 'Status', link: 'https://bizmitra.io/status' },
        ],
      },
    ],

    sidebar: publishedSidebar({
      '/overview/': [
        {
          text: 'Overview',
          collapsed: false,
          items: [
            { text: 'What is Bizmitra?', link: '/overview/' },
            { text: 'Products', link: '/overview/products' },
            { text: 'How the products fit together', link: '/overview/how-it-fits' },
          ],
        },
      ],

      '/developer/': [
        {
          text: 'Developer Platform',
          link: '/developer/',
        },
        {
          text: 'Getting Started',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/developer/getting-started/' },
            { text: 'Create a developer account', link: '/developer/getting-started/registration' },
            { text: 'Sandbox and test data', link: '/developer/getting-started/sandbox' },
            { text: 'Your first request', link: '/developer/getting-started/first-request' },
          ],
        },
        ...guideGroups('/developer/'),
        {
          text: 'Concepts',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/developer/platform-concepts/' },
            { text: 'Applications', link: '/developer/platform-concepts/applications' },
            { text: 'Customers and companies', link: '/developer/platform-concepts/customers-and-companies' },
            { text: 'Connectors', link: '/developer/platform-concepts/connectors' },
            { text: 'Jobs and transactions', link: '/developer/platform-concepts/jobs-and-transactions' },
            { text: 'Data model', link: '/developer/platform-concepts/data-model' },
          ],
        },
        {
          text: 'API',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/developer/api/' },
            { text: 'Authentication', link: '/developer/api/authentication' },
            { text: 'Conventions', link: '/developer/api/conventions' },
            { text: 'Errors', link: '/developer/api/errors' },
            { text: 'API reference', link: '/developer/api/reference' },
            { text: 'Versioning and lifecycle', link: '/developer/api/lifecycle' },
          ],
        },
        {
          text: 'Webhooks',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/developer/webhooks/' },
            { text: 'Managing endpoints', link: '/developer/webhooks/endpoints' },
            { text: 'Verifying signatures', link: '/developer/webhooks/signatures' },
            { text: 'Delivery and retries', link: '/developer/webhooks/delivery' },
          ],
        },
        {
          text: 'Data sources: TallyPrime',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/developer/tally/' },
            { text: 'The Connector App', link: '/developer/tally/connector-app' },
            { text: 'Pairing a company', link: '/developer/tally/pairing' },
            { text: 'Company health', link: '/developer/tally/company-health' },
            { text: 'Voucher kinds and types', link: '/developer/tally/voucher-kinds' },
            { text: 'Masters', link: '/developer/tally/masters' },
          ],
        },
        {
          text: 'Going live',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/developer/production/' },
            { text: 'Security', link: '/developer/production/security' },
            { text: 'Go-live checklist', link: '/developer/production/go-live-checklist' },
          ],
        },
        {
          text: 'Examples (TallyPrime)',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/developer/examples/' },
            { text: 'Pull vouchers from Tally', link: '/developer/examples/pull-vouchers' },
            { text: 'Create an invoice in Tally', link: '/developer/examples/push-invoice' },
            { text: 'Settle invoices with a receipt', link: '/developer/examples/push-receipt' },
            { text: 'Build an MCP server for TallyPrime', link: '/developer/examples/mcp-server' },
            { text: 'Postman collection', link: '/developer/examples/postman' },
          ],
        },

        // ---------------------------------------------------------------
        // Deferred sections. Uncomment a block when its pages are written.
        // Keep the order: Connectors and Integrations sit after
        // "Data sources: TallyPrime", Migrations sits before Webhooks.
        // ---------------------------------------------------------------
        //
        // {
        //   text: 'Connectors',
        //   collapsed: true,
        //   items: [
        //     { text: 'Overview', link: '/developer/connectors/' },
        //   ],
        // },
        // {
        //   text: 'Building Integrations',
        //   collapsed: true,
        //   items: [
        //     { text: 'Overview', link: '/developer/building-integrations/' },
        //   ],
        // },
        // {
        //   text: 'Migrations',
        //   collapsed: true,
        //   items: [
        //     { text: 'Overview', link: '/developer/migrations/' },
        //   ],
        // },
      ],

      '/tally-connector/': [
        {
          text: 'Tally Connector',
          collapsed: false,
          items: [
            { text: 'Overview', link: '/tally-connector/' },
            { text: 'How it all fits together', link: '/tally-connector/how-it-works' },
            { text: 'Install and pair', link: '/tally-connector/install-and-pair' },
            { text: 'Adding and changing companies', link: '/tally-connector/companies' },
            { text: 'The app, screen by screen', link: '/tally-connector/app-screens' },
            { text: 'Sync settings', link: '/tally-connector/sync-settings' },
            { text: 'Health checks', link: '/tally-connector/health' },
            { text: 'Troubleshooting', link: '/tally-connector/troubleshooting' },
            { text: 'Sharing logs with support', link: '/tally-connector/support-logs' },
            { text: 'FAQ', link: '/tally-connector/faq' },
          ],
        },
      ],

      '/integrations/': [
        {
          text: 'Integrations',
          items: [{ text: 'Overview', link: '/integrations/' }],
        },
      ],

      '/erp/': [
        {
          text: 'Bizmitra ERP',
          link: '/erp/',
        },
        {
          text: 'Getting Started',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/getting-started/' },
            { text: 'Create your Bizmitra account', link: '/erp/getting-started/create-account' },
            { text: 'Create your first company', link: '/erp/getting-started/create-company' },
            { text: 'Configure company details', link: '/erp/getting-started/company-details' },
            { text: 'Invite users', link: '/erp/users/invite' },
            { text: 'Create your first invoice', link: '/erp/getting-started/first-invoice' },
          ],
        },
        {
          text: 'GST & Tax',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/gst/' },
            { text: 'Set up GST', link: '/erp/gst/setup' },
            { text: 'GST registration types', link: '/erp/gst/registration-types' },
            { text: 'Configure HSN/SAC', link: '/erp/gst/hsn-sac' },
            { text: 'Configure tax rates', link: '/erp/gst/tax-rates' },
            { text: 'Intra-state vs inter-state GST', link: '/erp/gst/intra-vs-inter-state' },
            { text: 'Reverse charge', link: '/erp/gst/reverse-charge' },
            { text: 'Generate an e-Invoice', link: '/erp/gst/e-invoice' },
            { text: 'Cancel an e-Invoice', link: '/erp/gst/e-invoice-cancel' },
            { text: 'Generate an e-Way Bill', link: '/erp/gst/e-way-bill' },
            { text: 'Credit Notes', link: '/erp/sales/credit-notes' },
            { text: 'Debit Notes', link: '/erp/purchase/debit-notes' },
          ],
        },
        {
          text: 'Sales',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/sales/' },
            { text: 'Customers', link: '/erp/sales/customers' },
            { text: 'Quotations', link: '/erp/sales/quotations' },
            { text: 'Sales Orders', link: '/erp/sales/orders' },
            { text: 'Delivery Challans', link: '/erp/sales/delivery-challans' },
            { text: 'Sales Invoices', link: '/erp/sales/invoices' },
            { text: 'Service Invoices', link: '/erp/sales/service-invoices' },
            { text: 'Credit Notes', link: '/erp/sales/credit-notes' },
            { text: 'Receipts', link: '/erp/sales/receipts' },
            { text: 'Outstanding Receivables', link: '/erp/sales/outstanding-receivables' },
          ],
        },
        {
          text: 'Purchase',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/purchase/' },
            { text: 'Suppliers', link: '/erp/purchase/suppliers' },
            { text: 'Purchase Orders', link: '/erp/purchase/orders' },
            { text: 'Purchase Bills', link: '/erp/purchase/bills' },
            { text: 'Debit Notes', link: '/erp/purchase/debit-notes' },
            { text: 'Payments', link: '/erp/purchase/payments' },
            { text: 'Outstanding Payables', link: '/erp/purchase/outstanding-payables' },
          ],
        },
        {
          text: 'Inventory',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/inventory/' },
            { text: 'Stock Items', link: '/erp/inventory/stock-items' },
            { text: 'Units', link: '/erp/inventory/units' },
            { text: 'Categories', link: '/erp/inventory/categories' },
            { text: 'Warehouses', link: '/erp/inventory/warehouses' },
            { text: 'Opening Stock', link: '/erp/inventory/opening-stock' },
            { text: 'Stock Transfers', link: '/erp/inventory/stock-transfers' },
            { text: 'Batch/Serial Numbers', link: '/erp/inventory/batch-serial' },
            { text: 'Inventory Reports', link: '/erp/inventory/reports' },
          ],
        },
        {
          text: 'Banking',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/banking/' },
            { text: 'Add Bank Accounts', link: '/erp/banking/bank-accounts' },
            { text: 'Import Bank Statements', link: '/erp/banking/import-statements' },
            { text: 'Match Transactions', link: '/erp/banking/match-transactions' },
            { text: 'Bank Reconciliation', link: '/erp/banking/reconciliation' },
            { text: 'Bank Reports', link: '/erp/banking/reports' },
          ],
        },
        {
          text: 'Online Payments',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/payments/' },
            { text: 'Payment Gateway Setup', link: '/erp/payments/gateway-setup' },
            { text: 'Payment Links', link: '/erp/payments/payment-links' },
            { text: 'Online Collections', link: '/erp/payments/online-collections' },
            { text: 'Payment Status', link: '/erp/payments/payment-status' },
            { text: 'Refunds', link: '/erp/payments/refunds' },
            { text: 'Reconciliation', link: '/erp/payments/reconciliation' },
          ],
        },
        {
          text: 'Tally',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/tally/' },
            { text: 'Why use Bizmitra ERP with Tally', link: '/erp/tally/why-bizmitra' },
            { text: 'How Tally connects with Bizmitra ERP', link: '/erp/tally/connect' },
            { text: 'How to sync a Tally company to Bizmitra', link: '/erp/tally/company-sync' },
            { text: 'Sync masters', link: '/erp/tally/sync-masters' },
            { text: 'Sync transactions', link: '/erp/tally/sync-transactions' },
            { text: 'Understanding sync status', link: '/erp/tally/sync-status' },
            { text: 'Troubleshooting', link: '/tally-connector/troubleshooting' },
          ],
        },
        {
          text: 'Shopify',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/shopify/' },
            { text: 'Connect Shopify', link: '/erp/shopify/connect' },
            { text: 'Import orders', link: '/erp/shopify/import-orders' },
            { text: 'Prepaid orders', link: '/erp/shopify/prepaid-orders' },
            { text: 'COD orders', link: '/erp/shopify/cod-orders' },
            { text: 'Refunds', link: '/erp/shopify/refunds' },
            { text: 'Shopify → Tally workflow', link: '/erp/shopify/shopify-to-tally' },
          ],
        },
        {
          text: 'Reports',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/reports/' },
            { text: 'Sales Reports', link: '/erp/reports/sales' },
            { text: 'Purchase Reports', link: '/erp/reports/purchase' },
            { text: 'GST Reports', link: '/erp/reports/gst' },
            { text: 'Receivables', link: '/erp/reports/receivables' },
            { text: 'Payables', link: '/erp/reports/payables' },
            { text: 'Inventory Reports', link: '/erp/inventory/reports' },
            { text: 'Financial Reports', link: '/erp/reports/financial' },
          ],
        },
        {
          text: 'Users & Security',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/users/' },
            { text: 'Invite users', link: '/erp/users/invite' },
            { text: 'Roles', link: '/erp/users/roles' },
            { text: 'Permissions', link: '/erp/users/permissions' },
            { text: 'Branch access', link: '/erp/users/branch-access' },
            { text: 'Audit history', link: '/erp/users/audit-history' },
          ],
        },
        {
          text: 'Troubleshooting',
          collapsed: true,
          items: [
            { text: 'Overview', link: '/erp/troubleshooting/' },
            { text: 'Invoice not generating', link: '/erp/troubleshooting/invoice-not-generating' },
            { text: 'GST calculation incorrect', link: '/erp/troubleshooting/gst-calculation' },
            { text: 'E-Invoice rejected', link: '/erp/troubleshooting/e-invoice-rejected' },
            { text: 'Tally not syncing', link: '/erp/troubleshooting/tally-not-syncing' },
            { text: 'Bank statement import failed', link: '/erp/troubleshooting/bank-import-failed' },
            { text: 'Payment not reconciled', link: '/erp/troubleshooting/payment-not-reconciled' },
          ],
        },
      ],
    }),

    outline: { level: [2, 3] },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/BizmitraERP' },
    ],

    editLink: {
      pattern: 'https://github.com/BizmitraERP/bizmitra-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    search: {
      provider: 'local',
    },

    footer: {
      message:
        'Documentation content is all rights reserved; code samples are MIT licensed. Use of the Bizmitra API, Connector App, and hosted services is governed separately by Bizmitra’s commercial terms.',
      copyright: '© Drushtant Infoweb Pvt. Ltd.',
    },
  },

  // Mermaid diagrams follow the reader's light/dark theme.
  mermaid: {
    theme: 'default',
  },
}))
