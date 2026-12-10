<script setup lang="ts">
// A numbered, annotated screenshot. The image file is the untouched original;
// the numbered callouts are drawn on top from the manifest, so the same image
// can be reused anywhere (demos, slides) without baked-in annotations.
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { shotById } from '../shots'

const props = defineProps<{ id: string; compact?: boolean }>()
const { frontmatter } = useData()
const found = computed(() => shotById(frontmatter.value.guide, props.id))
const active = ref<number | null>(null)
const src = computed(() => (found.value ? withBase(found.value.shot.file) : ''))
</script>

<template>
  <figure v-if="found" class="cg-shot" :class="{ 'is-compact': compact }" :id="`shot-${found.shot.id}`">
    <figcaption class="cg-shot-head">
      <span class="cg-shot-no">Screenshot {{ found.number }}</span>
      <span class="cg-shot-title">{{ found.shot.title }}</span>
    </figcaption>
    <div class="cg-frame" :class="`is-${found.shot.app}`">
      <div class="cg-frame-bar" aria-hidden="true">
        <span class="cg-dot" /><span class="cg-dot" /><span class="cg-dot" />
        <span class="cg-frame-label">{{ found.shot.path || (found.shot.app === 'connector' ? 'Bizmitra Connector' : 'Developer Portal') }}</span>
      </div>
      <div class="cg-canvas">
        <a :href="src" target="_blank" rel="noopener" class="cg-open" :title="`Open screenshot ${found.number} at full size`">
          <img :src="src" :alt="`${found.shot.title}. ${found.shot.caption}`" :width="found.shot.width" :height="found.shot.height" loading="lazy" />
        </a>
        <template v-for="c in found.shot.callouts" :key="c.n">
          <span
            class="cg-box"
            :class="{ 'is-active': active === c.n }"
            :style="{ left: c.x + '%', top: c.y + '%', width: c.w + '%', height: c.h + '%' }"
            aria-hidden="true"
          />
          <button
            type="button"
            class="cg-pin"
            :class="{ 'is-active': active === c.n }"
            :style="{ left: c.x + '%', top: c.y + '%' }"
            :aria-label="`${c.n}: ${c.label}`"
            @mouseenter="active = c.n"
            @mouseleave="active = null"
            @focus="active = c.n"
            @blur="active = null"
          >{{ c.n }}</button>
        </template>
      </div>
    </div>
    <p class="cg-shot-caption">{{ found.shot.caption }}</p>
    <ol v-if="found.shot.callouts.length && !compact" class="cg-legend">
      <li
        v-for="c in found.shot.callouts"
        :key="c.n"
        :class="{ 'is-active': active === c.n }"
        @mouseenter="active = c.n"
        @mouseleave="active = null"
      >
        <span class="cg-legend-n">{{ c.n }}</span>{{ c.label }}
      </li>
    </ol>
  </figure>
  <div v-else class="cg-missing">Screenshot "{{ id }}" is not in the manifest.</div>
</template>
