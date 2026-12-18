<script setup lang="ts">
import { computed } from 'vue'
import data from './recipes.json'

const props = defineProps<{ id: string; title?: string }>()
const items = data.items as any
const r = computed<any>(() => (data.recipes as any)[props.id])
const nm = (id: string) => items[id]?.n || id
const TYPES: any = { s: 'Établi', l: 'Établi (sans forme)', f: 'Four', m: 'Table de forge' }
const FURN: any = { smelting: 'Four', blasting: 'Haut fourneau', smoking: 'Fumoir', campfire_cooking: 'Feu de camp' }
const kind = computed(() => (r.value?.t === 'f' ? FURN[r.value.k] || 'Four' : TYPES[r.value?.t] || ''))
const cells = computed(() => {
  const g: (string | null)[] = r.value.g
  if (r.value.t === 'l') return Array.from({ length: 9 }, (_, i) => g[i] || null)
  return g
})
const legend = computed(() => {
  const m = new Map<string, number>()
  for (const id of r.value.g) if (id) m.set(id, (m.get(id) || 0) + 1)
  return [...m].map(([id, n]) => ({ id, n }))
})
</script>

<template>
  <div v-if="r" class="rc">
    <div class="rc-head">
      <Icon :id="r.r" :size="30" />
      <b>{{ title || nm(r.r) }}</b>
      <span class="rc-tag">{{ kind }}<template v-if="r.t === 'f'"> · {{ r.s }} s</template></span>
    </div>
    <div class="rc-body">
      <div v-if="r.t === 's' || r.t === 'l'" class="rc-grid">
        <span v-for="(c, i) in cells" :key="i" class="slot" :title="c ? nm(c) : ''"><Icon v-if="c" :id="c" :size="36" /></span>
      </div>
      <div v-else-if="r.t === 'f'" class="rc-furnace">
        <span class="slot" :title="nm(r.g[0])"><Icon :id="r.g[0]" :size="36" /></span>
        <span class="rc-flame">🔥</span>
      </div>
      <div v-else class="rc-furnace">
        <span v-for="(c, i) in r.g" :key="i" class="slot" :title="c ? nm(c) : ''"><Icon v-if="c" :id="c" :size="36" /></span>
      </div>
      <div class="rc-arrow" aria-hidden="true">➜</div>
      <span class="slot slot-out" :title="nm(r.r)"><Icon :id="r.r" :size="40" /><em v-if="r.n > 1">{{ r.n }}</em></span>
    </div>
    <ul class="rc-legend">
      <li v-for="l in legend" :key="l.id"><Icon :id="l.id" :size="18" /> <b>{{ l.n }}×</b> {{ nm(l.id) }}</li>
    </ul>
  </div>
  <div v-else class="rc rc-missing">Recette introuvable : {{ id }}</div>
</template>
