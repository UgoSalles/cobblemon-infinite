<script setup lang="ts">
import { withBase } from 'vitepress'
import { cdn } from './cdn'
defineProps<{ n: string; face: string; img: string; type: string; weak?: string; badge?: string; lv?: string; pos?: string }>()
</script>

<template>
  <article class="gym">
    <div class="gym-pic"><img :src="cdn(img)" alt="" loading="lazy" :style="{ objectPosition: pos || '50% 60%' }" /><span class="gym-n">{{ n }}</span><span v-if="badge" class="gym-badge"><Icon :id="'cobblemonpokemonbadges:' + badge" :size="44" /></span></div>
    <div class="gym-who">
      <span class="face" :style="{ backgroundImage: `url(${withBase('/img/npc/' + face + '.png')})` }" />
      <div class="gym-name"><slot /></div>
      <Types :t="type" :size="34" />
    </div>
    <div v-if="weak" class="gym-weak"><small>À emmener</small><Types :t="weak" :size="26" /></div>
    <div v-if="lv" class="gym-lv"><small>Niveau max.</small><b>{{ lv }}</b></div>
  </article>
</template>
