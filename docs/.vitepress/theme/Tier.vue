<script setup lang="ts">
import { cdn } from './cdn'
defineProps<{ n: string; dim: string; img: string; gear: string }>()
</script>

<template>
  <article :class="['tier', 'dim-' + dim]">
    <div class="tier-pic"><img :src="cdn(img)" alt="" loading="lazy" /><span class="tier-n">{{ n }}</span></div>
    <div class="tier-body">
      <div class="tier-pips" :aria-label="'Difficulté ' + n + ' sur 6'"><i v-for="k in 6" :key="k" :class="{ on: k <= +n }" /></div>
      <div class="tier-tx"><slot /></div>
      <div class="tier-gear"><small>Équipement conseillé</small><span><Icon v-for="g in gear.split(',')" :key="g" :id="g" :size="34" /></span></div>
    </div>
  </article>
</template>
