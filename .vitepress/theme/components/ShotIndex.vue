<script setup lang="ts">
// Every screenshot in the guide, generated from the manifest: number, image,
// what it shows, which app, and the pages that use it.
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { shotsOf } from '../shots'

const { frontmatter } = useData()
const filter = ref<'all' | 'connector' | 'portal'>('all')
const rows = computed(() => shotsOf(frontmatter.value.guide)
  .map((s, i) => ({ ...s, number: i + 1 }))
  .filter((s) => filter.value === 'all' || s.app === filter.value))
const pageName = (p: string) => (p.endsWith('/') ? 'overview' : p.split('/').pop()!.replace(/-/g, ' '))
</script>

<template>
  <div class="cg-index">
    <div class="cg-index-filter" role="group" aria-label="Show screenshots from">
      <button v-for="f in (['all', 'connector', 'portal'] as const)" :key="f" type="button"
        :class="{ 'is-on': filter === f }" @click="filter = f">
        {{ f === 'all' ? 'All' : f === 'connector' ? 'Connector app' : 'Developer Portal' }}
      </button>
    </div>
    <table>
      <thead><tr><th>#</th><th>Screenshot</th><th>Shows</th><th>Used on</th></tr></thead>
      <tbody>
        <tr v-for="s in rows" :key="s.id">
          <td class="cg-index-n">{{ s.number }}</td>
          <td><a :href="withBase(s.file)" target="_blank" rel="noopener"><img :src="withBase(s.file)" :alt="s.title" loading="lazy" /></a></td>
          <td>
            <strong>{{ s.title }}</strong>
            <div class="cg-index-meta">{{ s.app === 'connector' ? 'Connector app' : 'Developer Portal' }} · {{ s.screen }} · <code>{{ s.id }}</code></div>
            <div>{{ s.caption }}</div>
          </td>
          <td><a v-for="p in s.pages" :key="p" class="cg-index-page" :href="withBase(p)">{{ pageName(p) }}</a></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
