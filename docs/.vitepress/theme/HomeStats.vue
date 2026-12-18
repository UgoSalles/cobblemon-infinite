<script setup lang="ts">
const open = () => {
  const b = document.querySelector('.VPNavBarSearch button') as HTMLElement | null
  if (b) b.click()
  else window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))
}
const stats = [
  { n: '1025', l: 'Pokémon et leurs biomes' },
  { n: '8', l: 'arènes, puis la Ligue' },
  { n: '15', l: 'chapitres de quêtes' },
  { n: '261', l: 'quêtes guidées' }
]
</script>

<template>
  <section class="hs">
    <button class="hs-search" type="button" @click="open">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
      <span>Rechercher un Pokémon, un mod, une arène…</span>
      <kbd>Ctrl K</kbd>
    </button>
    <ul class="hs-stats">
      <li v-for="s in stats" :key="s.l"><b>{{ s.n }}</b><span>{{ s.l }}</span></li>
    </ul>
  </section>
</template>
