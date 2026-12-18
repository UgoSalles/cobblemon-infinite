<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
// Filtre les cartes Pokémon déjà présentes dans la page (aucune donnée à télécharger).
const T = ['normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy']
const R = [['1', 'Commun'], ['2', 'Peu commun'], ['3', 'Rare'], ['4', 'Ultra-rare']]
const q = ref(''), t = ref(''), r = ref(''), b = ref(''), n = ref(0), biomes = ref<string[]>([])
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
let cards: { el: HTMLElement; n: string; t: string; r: string; b: string[] }[] = []
const apply = () => {
  const s = norm(q.value.trim())
  let c = 0
  for (const x of cards) {
    const ok = (!s || x.n.includes(s)) && (!t.value || x.t.split(' ').includes(t.value)) && (!r.value || x.r.includes(r.value)) && (!b.value || x.b.includes(b.value))
    x.el.classList.toggle('off', !ok)
    if (ok) c++
  }
  n.value = c
}
onMounted(() => {
  cards = [...document.querySelectorAll<HTMLElement>('.dex > .pk')].map(el => ({ el, n: norm(el.dataset.n || ''), t: el.dataset.t || '', r: el.dataset.r || '', b: [...el.querySelectorAll('.bio')].map(e => (e.textContent || '').trim()) }))
  biomes.value = [...new Set(cards.flatMap(c => c.b))].filter(x => !x.startsWith('+')).sort((a, z) => a.localeCompare(z, 'fr'))
  apply()
})
watch([q, t, r, b], apply)
const reset = () => { q.value = t.value = r.value = b.value = '' }
</script>

<template>
  <div class="dxf">
    <div class="dxf-row">
      <label class="dxf-q"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg><input v-model="q" type="search" placeholder="Nom du Pokémon" aria-label="Nom du Pokémon" /></label>
      <select v-model="b" aria-label="Biome"><option value="">Tous les biomes</option><option v-for="x in biomes" :key="x" :value="x">{{ x }}</option></select>
      <div class="dxf-r"><button v-for="x in R" :key="x[0]" type="button" :class="['rar', 'r' + x[0], { on: r === x[0] }]" :aria-pressed="r === x[0]" @click="r = r === x[0] ? '' : x[0]">{{ x[1] }}</button></div>
    </div>
    <div class="dxf-t"><button v-for="x in T" :key="x" type="button" :class="{ on: t === x }" :aria-pressed="t === x" @click="t = t === x ? '' : x"><Types :t="x" :size="30" /></button></div>
    <p class="dxf-n"><b>{{ n }}</b> Pokémon <button v-if="q || t || r || b" type="button" @click="reset">Tout afficher</button></p>
  </div>
</template>
