// Bizmitra Docs theme: the default VitePress theme with the Bizmitra brand
// colours (brand.css, site-wide), plus the components used by the Connector &
// Developer Portal guide (/developer/connector-guide/). Everything guide-specific
// is scoped to pages with `pageClass: connector-guide`.
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { h } from 'vue'

import './brand.css'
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
import HomeHeroPanel from './components/HomeHeroPanel.vue'
import HomeDoors from './components/HomeDoors.vue'

export default {
  extends: DefaultTheme,
  // The home hero's right-hand side is a search entry plus starting points
  // (HomeHeroPanel), not an image. The slot only renders on `layout: home`.
  Layout: () => h(DefaultTheme.Layout, null, { 'home-hero-image': () => h(HomeHeroPanel) }),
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
    app.component('HomeDoors', HomeDoors)
  },
} satisfies Theme
