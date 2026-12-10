#!/usr/bin/env node
// Builds the portal-managed docs guides (BizmitraERP/bizmitra_issue_tracking_repo#1559).
//
// Each guide listed in guides/guides.json is edited in the Bizmitra admin portal and
// published as a frozen snapshot. Before every docs build this script:
//   1. fetches the guide's published snapshot from the ERP's public feed
//      ("feed" in guides/guides.json, #1736; the BIZMITRA_GUIDES_FEED env var
//      overrides it, and BIZMITRA_GUIDES_FEED=off turns the feed off), or, when the guide
//      isn't published there yet, reads the committed bundle in guides/<key>/bundle.json;
//   2. writes its images to docs/public/images/guides/<key>/;
//   3. generates its pages as Markdown under docs/<base_path>/ and the screenshot
//      manifest + sidebar under .vitepress/guides/ (all git-ignored).
//
// Safety: admin text never becomes markup or script on docs.bizmitra.io. Text is
// rendered inside v-pre (no Vue interpolation), raw HTML is escaped, unsafe link
// targets are dropped, and component props are passed as escaped JSON literals.
//
// If the feed is configured but unreachable (network error / 5xx), the build FAILS
// so GitHub Pages keeps serving the last good site, instead of silently publishing
// stale content. Set GUIDES_ALLOW_BUNDLE_FALLBACK=1 to fall back to the bundle.
// Outside CI (no CI env var, e.g. `npm run docs:dev` on a laptop) the fallback is on
// by default, so local work never depends on bizmitra.io being reachable; set
// GUIDES_ALLOW_BUNDLE_FALLBACK=0 to make a local run strict. Every feed request
// times out after FEED_TIMEOUT_MS so a hung server can't stall the deploy.

import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const DOCS = path.join(ROOT, 'docs')
const GEN_META = path.join(ROOT, '.vitepress', 'guides')
let FEED = '' // set in main(): BIZMITRA_GUIDES_FEED, else guides.json "feed"
const FALLBACK_ENV = process.env.GUIDES_ALLOW_BUNDLE_FALLBACK
const ALLOW_FALLBACK = FALLBACK_ENV === '1' || (FALLBACK_ENV === undefined && !process.env.CI)
const FEED_TIMEOUT_MS = 30000
const KEY_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const FILE_RE = /^[a-f0-9]{64}\.(webp|png)$/
const SAFE_HREF = /^(https?:\/\/[^\s<>"']+|\/(?!\/)[^\s<>"']*|#[A-Za-z0-9_-]+)$/
const TONES = { note: ['tip', 'info', 'warning', 'danger', 'details'], pill: ['ok', 'info', 'warn', 'bad', 'off'] }

const log = (...a) => console.log('[guides]', ...a)
const warnings = []
const warn = (m) => { warnings.push(m); console.warn('[guides] WARNING:', m) }

// ── Escaping ────────────────────────────────────────────────────────────────

/** JSON literal safe inside a single-quoted HTML attribute that Vue evaluates. */
const prop = (v) => JSON.stringify(v).replace(/'/g, '\\u0027').replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
const html = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
/** Plain text for a Markdown heading / container title: no HTML, no Vue mustaches. */
const plain = (s) => String(s ?? '').replace(/\r?\n/g, ' ').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;')

let knownRoutes = new Set()

/** Light-formatted admin text → Markdown that cannot carry HTML or unsafe links. */
function text(md) {
  let s = String(md ?? '').replace(/\r\n/g, '\n')
  // Links: drop unsafe targets; turn links to pages that don't exist into plain text.
  s = s.replace(/\[([^\]]*)\]\(\s*([^)\s]+)\s*\)/g, (all, label, href) => {
    if (!SAFE_HREF.test(href)) { warn(`unsafe link target removed: ${href}`); return label }
    if (href.startsWith('/') && !routeExists(href)) { warn(`link to a page that does not exist turned into text: ${href}`); return label }
    return `[${label}](${href})`
  })
  // Escape '<' outside inline code spans (inside them Markdown already escapes).
  return s.split(/(`+[^`]*`+)/g).map((part, i) => (i % 2 ? part : part.replace(/</g, '&lt;'))).join('')
}
const vpre = (md) => (String(md).trim() ? `<div v-pre>\n\n${md}\n\n</div>` : '')
const cell = (s) => text(String(s ?? '').replace(/\r?\n/g, ' ')).replace(/\|/g, '\\|')

function routeExists(href) {
  const p = href.split('#')[0].replace(/\.html$/, '')
  if (p === '' || p === '/') return true
  const norm = p.endsWith('/') ? p : p
  return knownRoutes.has(norm) || knownRoutes.has(norm.replace(/\/$/, '')) || knownRoutes.has(norm + '/') ||
    // Links to non-page files (images, downloads) are left alone.
    /\.[a-z0-9]{2,5}$/i.test(p)
}

async function collectRoutes(dir, skip) {
  const out = new Set()
  async function walk(d) {
    for (const e of await fs.readdir(d, { withFileTypes: true })) {
      const full = path.join(d, e.name)
      if (skip.some((s) => full.startsWith(s))) continue
      if (e.isDirectory()) { if (e.name !== 'public') await walk(full) } else if (e.name.endsWith('.md')) {
        const rel = '/' + path.relative(DOCS, full).replace(/\\/g, '/').replace(/\.md$/, '')
        out.add(rel.endsWith('/index') ? rel.slice(0, -5) : rel)
      }
    }
  }
  await walk(dir)
  return out
}

// ── Sources ─────────────────────────────────────────────────────────────────

/** The guide's image folder, emptied first so no stale image is ever deployed. */
async function freshImageDir(key) {
  const dir = path.join(DOCS, 'public', 'images', 'guides', key)
  await fs.rm(dir, { recursive: true, force: true })
  await fs.mkdir(dir, { recursive: true })
  return dir
}

async function fromFeed(key) {
  if (!FEED) return null
  let res
  try {
    res = await fetch(`${FEED}/${key}`, { headers: { Accept: 'application/json', 'User-Agent': 'bizmitra-docs-build' }, signal: AbortSignal.timeout(FEED_TIMEOUT_MS) })
  } catch (e) {
    if (ALLOW_FALLBACK) { warn(`feed unreachable for ${key} (${e.message}); using the committed bundle`); return null }
    throw new Error(`The guides feed is unreachable for "${key}" (${e.message}). Failing so the last good site stays live.`)
  }
  if (res.status === 404) {
    const body = await res.json().catch(() => ({}))
    if (['guide_not_found', 'guide_not_published'].includes(body.error)) { log(`${key}: not published on the feed yet (${body.error}); using the committed bundle`); return null }
  }
  if (!res.ok) {
    if (ALLOW_FALLBACK) { warn(`feed answered HTTP ${res.status} for ${key}; using the committed bundle`); return null }
    throw new Error(`The guides feed answered HTTP ${res.status} for "${key}". Failing so the last good site stays live.`)
  }
  const snap = await res.json()
  if (snap.schema !== 1 || snap.guide?.key !== key) throw new Error(`Unexpected snapshot for "${key}" (schema ${snap.schema}).`)
  const outDir = await freshImageDir(key)
  const files = [...new Set(snap.shots.map((s) => s.file))]
  for (let i = 0; i < files.length; i += 6) {
    await Promise.all(files.slice(i, i + 6).map(async (f) => {
      if (!FILE_RE.test(f)) throw new Error(`Bad asset name "${f}" in "${key}".`)
      const target = path.join(outDir, f)
      const r = await fetch(`${FEED}/${key}/assets/${f}`, { headers: { 'User-Agent': 'bizmitra-docs-build' }, signal: AbortSignal.timeout(FEED_TIMEOUT_MS) })
      if (!r.ok) throw new Error(`Image ${f} of "${key}" could not be downloaded (HTTP ${r.status}).`)
      await fs.writeFile(target, Buffer.from(await r.arrayBuffer()))
    }))
  }
  log(`${key}: feed version ${snap.version} (${snap.pages.length} pages, ${snap.shots.length} screenshots)`)
  return { source: `admin portal v${snap.version}`, guide: snap.guide, pages: snap.pages, shots: snap.shots.map((s) => ({ ...s, src: `/images/guides/${key}/${s.file}` })) }
}

async function fromBundle(key) {
  const dir = path.join(ROOT, 'guides', key)
  const bundle = JSON.parse(await fs.readFile(path.join(dir, 'bundle.json'), 'utf8'))
  const outDir = await freshImageDir(key)
  for (const s of bundle.shots) {
    const name = path.basename(s.web)
    await fs.copyFile(path.join(dir, s.web), path.join(outDir, name))
    s.src = `/images/guides/${key}/${name}`
  }
  log(`${key}: committed bundle (${bundle.pages.length} pages, ${bundle.shots.length} screenshots)`)
  return { source: 'committed bundle', guide: bundle.guide, pages: bundle.pages, shots: bundle.shots }
}

// ── Page generation ─────────────────────────────────────────────────────────

function pageMarkdown(g, page, key) {
  const out = []
  const hasIndex = page.blocks.some((b) => b.type === 'shot_index')
  // Frontmatter strings are embedded by VitePress in the page's <script> block and in
  // <head>; angle brackets there could end the script tag. Use look-alike quotes.
  const fm = (s) => JSON.stringify(String(s ?? '').replace(/</g, '‹').replace(/>/g, '›'))
  out.push('---')
  out.push(`title: ${fm(page.title)}`)
  if (page.description) out.push(`description: ${fm(page.description)}`)
  out.push('pageClass: connector-guide')
  out.push(`guide: ${JSON.stringify(key)}`)
  out.push(hasIndex ? 'aside: false' : 'outline: [2, 3]')
  out.push('---', '')
  out.push(`<!-- Generated from the "${plain(g.guide.title)}" docs guide (${plain(g.source)}). Edit it in the Bizmitra admin portal, not here. -->`, '')

  // Hero
  const actions = (page.hero?.actions || []).filter((a) => a.label && SAFE_HREF.test(a.href || ''))
  const aside = page.hero?.aside_shot && g.shotMap.get(page.hero.aside_shot)
  const heroProps = `:title='${prop(page.title)}'` + (page.lead ? ` :lead='${prop(page.lead)}'` : '')
  if (actions.length || aside) {
    out.push(`<GuideHero ${heroProps}>`)
    if (actions.length) out.push(`  <template #actions>${actions.map((a) => `<a href="${html(a.href)}"><span v-pre>${html(a.label)}</span></a>`).join('')}</template>`)
    if (aside) out.push(`  <template #aside><img src="${html(aside.src)}" alt="${html(aside.title)}" /></template>`)
    out.push('</GuideHero>', '')
  } else {
    out.push(`<GuideHero ${heroProps} />`, '')
  }

  let step = 0
  let checklist = 0
  for (const b of page.blocks) {
    const d = b.data || {}
    switch (b.type) {
      case 'heading':
        if (d.level === 2) step = 0
        out.push(`${d.level === 3 ? '###' : '##'} ${plain(d.text)}`)
        break
      case 'text':
        out.push(vpre(text(d.markdown)))
        break
      case 'step': {
        step++
        const props = [`:n='${prop(step)}'`, `:title='${prop(d.title)}'`]
        if (d.nav) props.push(`:nav='${prop(d.nav)}'`)
        if (d.shot && g.shotMap.has(d.shot)) props.push(`:shot='${prop(d.shot)}'`)
        const body = [d.action && `**Action:** ${text(d.action)}`, d.expected && `**Expected result:** ${text(d.expected)}`, d.notes && text(d.notes)].filter(Boolean).join('\n\n')
        out.push(`<Step ${props.join(' ')}>`, '', vpre(body), '', '</Step>')
        break
      }
      case 'shot':
        if (g.shotMap.has(d.shot)) out.push(`<Shot :id='${prop(d.shot)}'${d.compact ? ' compact' : ''} />`)
        else warn(`page ${page.slug}: screenshot "${d.shot}" missing; block skipped`)
        break
      case 'note': {
        const tone = TONES.note.includes(d.tone) ? d.tone : 'info'
        out.push(`::: ${tone}${d.title ? ' ' + plain(d.title) : ''}`, vpre(text(d.markdown)), ':::')
        break
      }
      case 'table':
        out.push(vpre([
          '| ' + d.columns.map(cell).join(' | ') + ' |',
          '|' + d.columns.map(() => '---').join('|') + '|',
          ...d.rows.map((r) => '| ' + r.map(cell).join(' | ') + ' |'),
        ].join('\n')))
        break
      case 'status_table':
        out.push(vpre([
          '| ' + d.columns.map(cell).join(' | ') + ' |',
          '|' + d.columns.map(() => '---').join('|') + '|',
          ...d.rows.map((r) => {
            const tone = TONES.pill.includes(r.tone) ? r.tone : 'info'
            const pill = `<span class="cg-status is-${tone}"><span class="cg-status-dot" aria-hidden="true"></span>${html(r.label)}</span>`
            return '| ' + [pill, ...r.cells.map(cell)].join(' | ') + ' |'
          }),
        ].join('\n')))
        break
      case 'faq':
        out.push(`### ${plain(d.question)}`, '', vpre(text(d.answer)))
        break
      case 'checklist':
        checklist++
        out.push(`<Checklist :id='${prop(`${key}-${page.slug}-${checklist}`)}' :title='${prop(d.title)}' :items='${prop(d.items)}' />`)
        break
      case 'cards':
        out.push('<CardGrid>', '')
        for (const c of d.cards) {
          const p = [`:title='${prop(c.title)}'`]
          if (c.href && SAFE_HREF.test(c.href) && (!c.href.startsWith('/') || routeExists(c.href))) p.push(`:href='${prop(c.href)}'`)
          if (c.pill) p.push(`:pill='${prop(c.pill)}'`)
          if (c.rows?.length) p.push(`:rows='${prop(c.rows)}'`)
          out.push(`<DataCard ${p.join(' ')}>`, '', vpre(text(c.body)), '', '</DataCard>', '')
        }
        out.push('</CardGrid>')
        break
      case 'shot_index':
        out.push('<ShotIndex />')
        break
      default:
        warn(`page ${page.slug}: unknown block type "${b.type}" skipped`)
        continue
    }
    out.push('')
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n')
}

// ── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const config = JSON.parse(await fs.readFile(path.join(ROOT, 'guides', 'guides.json'), 'utf8'))
  // #1736: the feed address is committed here, so no repository variable is needed.
  // A non-empty BIZMITRA_GUIDES_FEED overrides it; BIZMITRA_GUIDES_FEED=off turns it off.
  const envFeed = (process.env.BIZMITRA_GUIDES_FEED || '').trim()
  FEED = (envFeed === 'off' ? '' : envFeed || String(config.feed || '')).replace(/\/+$/, '')
  if (FEED && !/^https:\/\/[a-z0-9.-]+(:\d+)?\/[^\s?#]*$/i.test(FEED) && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(FEED)) {
    throw new Error(`Bad guides feed address "${FEED}": use https://<host>/api/public/docs-guides.`)
  }
  log(FEED ? `feed: ${FEED}` : 'feed: off (committed bundles only)')
  const manifest = {}
  const sidebar = []
  const loaded = []

  for (const key of config.guides) {
    if (!KEY_RE.test(key)) throw new Error(`Bad guide key "${key}" in guides/guides.json`)
    const g = (await fromFeed(key)) || (await fromBundle(key))
    const base = g.guide.base_path
    if (!/^\/[a-z0-9\-/]+\/$/.test(base)) throw new Error(`Bad base path "${base}" for "${key}".`)
    g.key = key
    g.base = base
    g.outDir = path.join(DOCS, ...base.split('/').filter(Boolean))
    g.shotMap = new Map(g.shots.map((s) => [s.key, s]))
    loaded.push(g)
  }

  // Routes that exist: hand-written pages plus every generated guide page.
  knownRoutes = await collectRoutes(DOCS, loaded.map((g) => g.outDir))
  for (const g of loaded) for (const p of g.pages) knownRoutes.add(p.slug === 'index' ? g.base : g.base + p.slug)

  for (const g of loaded) {
    await fs.rm(g.outDir, { recursive: true, force: true })
    await fs.mkdir(g.outDir, { recursive: true })
    const usedOn = new Map()
    for (const p of g.pages) {
      const link = p.slug === 'index' ? g.base : g.base + p.slug
      for (const b of p.blocks) {
        const ref = (b.type === 'shot' || b.type === 'step') && b.data?.shot
        if (ref) usedOn.set(ref, [...new Set([...(usedOn.get(ref) || []), link])])
      }
      if (p.hero?.aside_shot) usedOn.set(p.hero.aside_shot, [...new Set([...(usedOn.get(p.hero.aside_shot) || []), link])])
      await fs.writeFile(path.join(g.outDir, `${p.slug}.md`), pageMarkdown(g, p, g.key), 'utf8')
    }
    manifest[g.key] = g.shots.map((s) => ({
      id: s.key, file: s.src, title: s.title, caption: s.caption || '', app: ['connector', 'portal'].includes(s.app) ? s.app : 'docs',
      screen: (s.frame_label || '').split('›').slice(1).join('›').trim() || s.frame_label || '', path: s.frame_label || '',
      width: s.width || 0, height: s.height || 0, callouts: s.callouts || [], pages: usedOn.get(s.key) || [],
    }))
    // VitePress renders sidebar (and prev/next) text as HTML, so it is escaped here.
    sidebar.push({ key: g.key, base: g.base, text: html(g.guide.sidebar_title || g.guide.title),
      items: g.pages.map((p) => ({ text: html(p.nav_label || p.title), link: p.slug === 'index' ? g.base : g.base + p.slug })) })
    log(`${g.key}: wrote ${g.pages.length} pages to ${path.relative(ROOT, g.outDir)} (${g.source})`)
  }

  await fs.mkdir(GEN_META, { recursive: true })
  await fs.writeFile(path.join(GEN_META, 'shots.json'), JSON.stringify(manifest), 'utf8')
  await fs.writeFile(path.join(GEN_META, 'sidebar.json'), JSON.stringify(sidebar, null, 2), 'utf8')
  log(`done${warnings.length ? ` with ${warnings.length} warning(s)` : ''}`)
}

main().catch((e) => { console.error('[guides] FAILED:', e.message); process.exit(1) })
