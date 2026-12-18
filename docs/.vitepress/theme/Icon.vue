<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import data from './recipes.json'

const props = defineProps<{ id: string; size?: number }>()
const size = computed(() => props.size || 40)
const it = computed<any>(() => props.id === 'minecraft:chest' ? { f: 'img/ic/chest.png', n: 'Coffre' } : props.id[0] === "/" ? { f: "img" + props.id } : (data.items as any)[props.id] || {})
const url = (p: string) => withBase('/' + p)
const m = computed<any>(() => it.value.m)
const mat = (a: number[]) => `matrix(${a[5]} ${a[6]} ${a[7]} ${a[8]} ${a[9]} ${a[10]})`
</script>

<template>
  <span class="mc-icon" :style="{ '--sz': size + 'px' }" :title="it.n">
    <svg v-if="m" class="mc-iso" :viewBox="m.vb[0] + ' ' + m.vb[1] + ' ' + m.vb[2] + ' ' + m.vb[2]" xmlns="http://www.w3.org/2000/svg">
      <g v-for="(f, i) in m.f" :key="i" :transform="mat(f)">
        <svg width="1" height="1" :viewBox="f[1] + ' ' + f[2] + ' ' + f[3] + ' ' + f[4]" preserveAspectRatio="none">
          <image :href="url(m.t[f[0]])" x="0" y="0" width="16" :height="16 * f[12]" preserveAspectRatio="none" />
        </svg>
        <rect v-if="f[13]" width="1" height="1" fill="#79c05a" style="mix-blend-mode: multiply" />
        <rect v-if="f[11]" width="1" height="1" fill="#000" :opacity="f[11]" />
      </g>
    </svg>
    <img v-else-if="it.f" :src="url(it.f)" :alt="it.n" loading="lazy" />
    <b v-else class="mc-unknown">?</b>
  </span>
</template>
