// Bizmitra Docs theme: the default VitePress theme plus the components used by
// the Connector & Developer Portal guide (/developer/connector-guide/).
// Everything guide-specific is scoped to pages with `pageClass: connector-guide`,
// so the rest of the site looks exactly as before.
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import './connector-guide.css'
import GuideHero from './components/GuideHero.vue'
import Shot from './components/Shot.vue'
import Step from './components/Step.vue'
import NavPath from './components/NavPath.vue'
import CardGrid from './components/CardGrid.vue'
import DataCard from './components/DataCard.vue'
import Checklist from './components/Checklist.vue'
import ShotIndex from './components/ShotIndex.vue'
import StatusPill from './components/StatusPill.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('GuideHero', GuideHero)
    app.component('Shot', Shot)
    app.component('Step', Step)
    app.component('NavPath', NavPath)
    app.component('CardGrid', CardGrid)
    app.component('DataCard', DataCard)
    app.component('Checklist', Checklist)
    app.component('ShotIndex', ShotIndex)
    app.component('StatusPill', StatusPill)
  },
} satisfies Theme
