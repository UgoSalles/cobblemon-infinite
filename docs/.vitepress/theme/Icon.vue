<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import data from './recipes.json'

const props = defineProps<{ id: string; size?: number }>()
const size = computed(() => props.size || 40)
const it = computed<any>(() => (data.items as any)[props.id] || {})
const url = (p: string) => withBase('/' + p)
const face = (p: string) => ({ backgroundImage: `url(${url(p)})` })
</script>

<template>
  <span class="mc-icon" :style="{ '--sz': size + 'px' }" :title="it.n">
    <span v-if="it.c" class="mc-cube">
      <i class="top" :style="face(it.c[0])" />
      <i class="left" :style="face(it.c[1])" />
      <i class="right" :style="face(it.c[2])" />
    </span>
    <img v-else-if="it.f" :src="url(it.f)" :alt="it.n" loading="lazy" />
    <b v-else class="mc-unknown">?</b>
  </span>
</template>
