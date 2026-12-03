<script setup lang="ts">
// A tickable checklist. Ticks are kept in this browser only (localStorage),
// so someone working through go-live can leave and come back. Nothing is sent
// anywhere; "Clear" resets the list.
import { computed, onMounted, ref, watch } from 'vue'

const props = defineProps<{ id: string; items: string[]; title?: string }>()
const done = ref<boolean[]>(props.items.map(() => false))
const key = computed(() => `bizmitra-docs:checklist:${props.id}`)

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(key.value) || '[]')
    if (Array.isArray(saved)) done.value = props.items.map((_, i) => !!saved[i])
  } catch { /* private mode or blocked storage: start empty */ }
})
watch(done, (v) => {
  try { localStorage.setItem(key.value, JSON.stringify(v)) } catch { /* ignore */ }
}, { deep: true })

const count = computed(() => done.value.filter(Boolean).length)
function clear() { done.value = props.items.map(() => false) }
</script>

<template>
  <div class="cg-check">
    <div class="cg-check-head">
      <span class="cg-check-title">{{ title || 'Checklist' }}</span>
      <span class="cg-check-count">{{ count }} of {{ items.length }} done</span>
      <button type="button" class="cg-check-clear" @click="clear">Clear</button>
    </div>
    <ul>
      <li v-for="(item, i) in items" :key="i">
        <label>
          <input v-model="done[i]" type="checkbox" />
          <span :class="{ 'is-done': done[i] }">{{ item }}</span>
        </label>
      </li>
    </ul>
  </div>
</template>
