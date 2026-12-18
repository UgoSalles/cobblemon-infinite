<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
const pct = ref(0)
const showTop = ref(false)
let raf = 0
const update = () => {
  raf = 0
  const h = document.documentElement
  const max = h.scrollHeight - h.clientHeight
  pct.value = max > 0 ? Math.min(1, h.scrollTop / max) : 0
  showTop.value = h.scrollTop > 700
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); update() })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
const top = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <div class="rp" aria-hidden="true"><i :style="{ transform: `scaleX(${pct})` }" /></div>
  <button class="to-top" :class="{ show: showTop }" aria-label="Retour en haut" @click="top">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
  </button>
</template>
