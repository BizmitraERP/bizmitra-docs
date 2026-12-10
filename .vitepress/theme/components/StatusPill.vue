<script setup lang="ts">
// The status words the apps show, in the same colour family (ok / warn / bad / info / off).
defineProps<{ tone?: 'ok' | 'warn' | 'bad' | 'info' | 'off' }>()
</script>

<template>
  <span class="cg-status" :class="`is-${tone || 'info'}`"><span class="cg-status-dot" aria-hidden="true" /><slot /></span>
</template>
