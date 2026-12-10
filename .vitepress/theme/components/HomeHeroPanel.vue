<script setup lang="ts">
// Home hero, right-hand side: a visible search entry plus a few starting
// points. Replaces the logo image (docs home research, 10 Dec 2026): a
// search box and real next steps do a job; a second logo does not.
//
// VitePress has no public API to open its local search, so the button sends
// the same Ctrl/Cmd+K keystroke the search box already listens for.
import { onMounted, ref } from 'vue'

const shortcut = ref('Ctrl K')

onMounted(() => {
  if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.value = '⌘ K'
})

function openSearch() {
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, metaKey: true, bubbles: true }))
}

// "Start with" rather than "Popular": the site has no analytics, so nothing
// here may claim to be what most readers open.
const links = [
  { text: 'Connect Tally to Bizmitra ERP', link: '/erp/tally/connect' },
  { text: 'Fix a Connector sync problem', link: '/tally-connector/troubleshooting' },
  { text: 'Make your first API request', link: '/developer/getting-started/first-request' },
  { text: 'See who changed what in the ERP', link: '/erp/users/audit-history' },
]
</script>

<template>
  <div class="bz-hero-panel">
    <button type="button" class="bz-search" @click="openSearch">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <span class="bz-search-text">Search the docs</span>
      <kbd class="bz-search-kbd">{{ shortcut }}</kbd>
    </button>

    <p class="bz-panel-label" id="bz-start-with">Start with</p>
    <ul class="bz-panel-links" aria-labelledby="bz-start-with">
      <li v-for="item in links" :key="item.link">
        <a :href="item.link">
          <span>{{ item.text }}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.bz-hero-panel {
  position: relative;
  width: 100%;
  max-width: 400px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg);
  box-shadow: 0 12px 32px rgba(15, 69, 119, 0.1);
  /* the hero centres its text on small screens; this panel stays a list */
  text-align: left;
}
@media (max-width: 959px) {
  .bz-hero-panel {
    margin: 0 auto;
  }
}
/* a keyboard shortcut hint means nothing on a phone */
@media (hover: none) and (pointer: coarse) {
  .bz-search-kbd {
    display: none;
  }
}

.bz-search {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 15px;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s;
}
.bz-search:hover {
  border-color: var(--vp-c-brand-1);
}
.bz-search:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.bz-search-text {
  flex: 1;
}
.bz-search-kbd {
  padding: 2px 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-family: var(--vp-font-family-base);
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.bz-panel-label {
  margin: 20px 0 8px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
}

.bz-panel-links {
  margin: 0;
  padding: 0;
  list-style: none;
}
.bz-panel-links a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 4px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}
.bz-panel-links li:first-child a {
  border-top: 0;
}
.bz-panel-links a svg {
  flex-shrink: 0;
  color: var(--vp-c-brand-1);
}
.bz-panel-links a:hover {
  color: var(--vp-c-brand-1);
}
.bz-panel-links a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .bz-search,
  .bz-panel-links a {
    transition: none;
  }
}
</style>
