<script setup lang="ts">
import { useRoute, withBase } from 'vitepress'
const route = useRoute()
const here = () => route.path.replace(/\.html$/, '').replace(/\/$/, '')
const is = (p: string) => here() === withBase(p).replace(/\/$/, '')
const search = () => {
  const b = document.querySelector('.VPNavBarSearch button') as HTMLElement | null
  if (b) b.click()
  else window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))
}
const menu = () => (document.querySelector('.VPLocalNav .menu') as HTMLElement | null)?.click()
</script>

<template>
  <nav class="mb" aria-label="Navigation rapide">
    <a :href="withBase('/')" :class="{ on: is('/') }">
      <svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" /></svg><span>Accueil</span>
    </a>
    <a :href="withBase('/Premiers-pas')" :class="{ on: is('/Premiers-pas') }">
      <svg viewBox="0 0 24 24"><path d="M5 21V4m0 0h12l-2 4 2 4H5" /></svg><span>Débuter</span>
    </a>
    <a :href="withBase('/Pokemon')" :class="{ on: is('/Pokemon') }">
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h6m6 0h6" /><circle cx="12" cy="12" r="3" /></svg><span>Pokémon</span>
    </a>
    <button type="button" @click="search">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg><span>Chercher</span>
    </button>
    <button type="button" @click="menu">
      <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg><span>Menu</span>
    </button>
  </nav>
</template>
