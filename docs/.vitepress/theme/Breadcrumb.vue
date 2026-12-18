<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
const { theme, page } = useData()
const route = useRoute()
const strip = (s: string) => s.replace(/<[^>]+>/g, '')
const crumb = computed(() => {
  const here = route.path.replace(/\.html$/, '').replace(/\/$/, '')
  for (const g of (theme.value.sidebar || []) as any[]) {
    for (const it of g.items || []) {
      if (withBase(it.link) === here) return { group: strip(g.text), title: strip(it.text) }
    }
  }
  return null
})
</script>

<template>
  <nav v-if="crumb && !page.isNotFound" class="crumb" aria-label="Fil d'Ariane">
    <a :href="withBase('/')">Accueil</a>
    <span class="crumb-sep">›</span>
    <span class="crumb-group">{{ crumb.group }}</span>
    <span class="crumb-sep">›</span>
    <span class="crumb-cur">{{ crumb.title }}</span>
  </nav>
</template>
