// The screenshot manifest: one entry per genuine screenshot, in guide order.
// Pages never hard-code an image path or a callout position; they ask for a
// screenshot by id, so retaking a screenshot (and re-running the manifest
// script) updates every page that shows it.
import manifest from '../../docs/developer/connector-guide/shots.json'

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

export const shots = manifest as ShotEntry[]

export function shotById(id: string): { shot: ShotEntry; number: number } | null {
  const i = shots.findIndex((s) => s.id === id)
  return i === -1 ? null : { shot: shots[i], number: i + 1 }
}
