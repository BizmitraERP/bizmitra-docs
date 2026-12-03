<script setup lang="ts">
// The rounded lead panel at the top of each guide page.
defineProps<{ title: string; lead?: string }>()
</script>

<template>
  <section class="cg-hero">
    <div class="cg-hero-text">
      <h1 class="cg-hero-title">{{ title }}</h1>
      <p v-if="lead" class="cg-hero-lead">{{ lead }}</p>
      <div v-if="$slots.actions" class="cg-hero-actions"><slot name="actions" /></div>
    </div>
    <div v-if="$slots.aside" class="cg-hero-aside"><slot name="aside" /></div>
  </section>
</template>
