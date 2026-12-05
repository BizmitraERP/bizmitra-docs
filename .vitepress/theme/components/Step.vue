<script setup lang="ts">
// One instruction step: number, title, where to go, the body (Action /
// Expected result / notes, written in Markdown in the slot) and its screenshot.
import NavPath from './NavPath.vue'
import Shot from './Shot.vue'

defineProps<{ n: number | string; title: string; nav?: string; shot?: string }>()
</script>

<template>
  <section class="cg-step">
    <div class="cg-step-rail" aria-hidden="true"><span class="cg-step-n">{{ n }}</span></div>
    <div class="cg-step-main">
      <h4 class="cg-step-title">{{ title }}</h4>
      <NavPath v-if="nav" :path="nav" />
      <div class="cg-step-body"><slot /></div>
      <Shot v-if="shot" :id="shot" />
    </div>
  </section>
</template>
