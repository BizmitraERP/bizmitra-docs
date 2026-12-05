<script setup lang="ts">
// A card that ends in key/value rows (the facts a reader scans for).
// rows: [["Where", "Developer Portal > API Keys"], ["Who", "Developer"]]
import { withBase } from 'vitepress'

defineProps<{ title: string; href?: string; pill?: string; rows?: [string, string][] }>()
</script>

<template>
  <component :is="href ? 'a' : 'div'" class="cg-card" :href="href ? withBase(href) : undefined">
    <div class="cg-card-head">
      <span class="cg-card-title">{{ title }}</span>
      <span v-if="pill" class="cg-pill">{{ pill }}</span>
    </div>
    <div class="cg-card-body"><slot /></div>
    <dl v-if="rows && rows.length" class="cg-card-rows">
      <template v-for="(r, i) in rows" :key="i">
        <dt>{{ r[0] }}</dt>
        <dd>{{ r[1] }}</dd>
      </template>
    </dl>
  </component>
</template>
