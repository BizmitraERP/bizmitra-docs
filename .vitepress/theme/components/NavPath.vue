<script setup lang="ts">
// "Dashboard › Applications › Credentials" (or with ">") as a row of chips,
// using the app's real labels so the reader can match them on screen.
import { computed } from 'vue'

const props = defineProps<{ path: string }>()
const parts = computed(() => props.path.split(/[>›]/).map((p) => p.trim()).filter(Boolean))
</script>

<template>
  <p class="cg-nav" aria-label="Where to go">
    <template v-for="(p, i) in parts" :key="i">
      <span class="cg-nav-chip">{{ p }}</span>
      <span v-if="i < parts.length - 1" class="cg-nav-sep" aria-hidden="true">›</span>
    </template>
  </p>
</template>
