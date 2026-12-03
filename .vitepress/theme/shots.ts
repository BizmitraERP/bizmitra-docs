// Screenshot manifests for the portal-managed guides (#1559), keyed by guide.
// Generated before every build by scripts/guides/build-guides.mjs from the guide
// snapshot published in the Bizmitra admin portal. Pages ask for a screenshot by
// id; the guide comes from the page's frontmatter (`guide: <key>`), so numbering
// and ids are per guide.
import manifest from '../guides/shots.json'

export interface Callout {
  n: number
  label: string
  // Rectangle of the control, in % of the image.
  x: number
  y: number
  w: number
  h: number
}

export interface ShotEntry {
  id: string
  file: string
  title: string
  caption: string
  app: 'connector' | 'portal' | 'docs'
  screen: string
  path?: string
  width: number
  height: number
  callouts: Callout[]
  pages: string[]
}

const all = manifest as Record<string, ShotEntry[]>

export function shotsOf(guide: string | undefined): ShotEntry[] {
  return (guide && all[guide]) || []
}

export function shotById(guide: string | undefined, id: string): { shot: ShotEntry; number: number } | null {
  const list = shotsOf(guide)
  const i = list.findIndex((s) => s.id === id)
  return i === -1 ? null : { shot: list[i], number: i + 1 }
}
