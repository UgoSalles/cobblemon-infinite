<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'
import { cdn } from './cdn'
const { page } = useData()
const route = useRoute()
const C = 'IqCPvv9e/images/', M = 'MdwFAVRL/images/'
const IMG: Record<string, [string, string?]> = {
  'Installation': [C + '4169daede90ebd05c4b39e98cefaef8136fdfd39.png'],
  'Premiers-pas': [C + '18a97b6e2c452db295667d2d31f5f10cc9c8b483.png'],
  'Regles': [C + '39348af47d234f6409bd7780cfec423cddceb2a9.png'],
  'Kanto-et-Arenes': [C + '998e2db4829c6ef0307187bf09b5d816d7886513.png', '50% 45%'],
  'Combat-Formes-Raids': [M + '9da617c7af3e4db862db86f9224cb7ed0a89d061.png'],
  'Legendaires': ['m6RyHSbV/images/4cf13e1de3c38062cfb31d01ef416551b47c9a59.jpeg', '50% 40%'],
  'Donjons-et-Difficulte': ['bq6nqeOx/images/d725b3abc1b99c694c0cd217afc5556d42bd7862.jpeg'],
  'Minerais-et-Armures': ['8oi3bsk5/images/e66c54081b2abbdeb6dfdb0bde26123f8641176c.jpeg', '50% 45%'],
  'Capture-Appats-Shiny': [M + '603fbf87f96e9bcd40136e16f11740f1a06b2281.png', '50% 40%'],
  'Elevage-Expeditions-Fossiles': [M + 'be77b431e9edf464675b328e82aa0c0e5b0fe022.png'],
  'Pokemon': [M + '1eae6526ac023e1ae700df64895903922d1cba2a.png', '50% 35%'],
  'Objets-CT-Boutiques': [C + '28d553fdd62b54ab920fdd53e030ebb4b2f178af.png'],
  'Cartes-et-Cuisine': ['R2OftAxM/images/814cbbb6eefd8f70af0c6f5137db8ff871ab584f.png'],
  'Telephone-PokeNav-Guides': [C + '228c493ef9e5ef6fc6cd1d13f849fd88cfb8d037.png'],
  'Confort-et-Voyage': [M + 'f6a1ac1010bf832d30a9747e2d54ff03ac57c546.png', '50% 40%'],
  'Les-mods': [C + 'b53faac4d3932c18249ccf9f9c68085dd771932f.png'],
  'Aide-et-FAQ': [C + 'e1a47a1ef7fb74f1893e75b0616742db72f8a71a.png']
}
// Les trois Pokémon de départ de chaque région, pour les pages de génération.
const ST: number[][] = [[], [1, 4, 7], [152, 155, 158], [252, 255, 258], [387, 390, 393], [495, 498, 501], [650, 653, 656], [722, 725, 728], [810, 813, 816], [906, 909, 912]]
const key = computed(() => route.path.split('/').pop()!.replace(/\.html$/, ''))
const gen = computed(() => +(key.value.match(/^Pokemon-Generation-(\d)/)?.[1] || 0))
const b = computed(() => IMG[key.value])
const art = (n: number) => `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/official-artwork/${n}.png`
</script>

<template>
  <div v-if="!page.isNotFound && (b || gen)" :key="key" :class="['bn', gen && 'bn-gen', gen && 'g' + gen]">
    <img v-if="b" class="bn-img" :src="cdn(b[0])" alt="" :style="{ objectPosition: b[1] || '50% 55%' }" />
    <div v-else class="bn-st"><img v-for="n in ST[gen]" :key="n" :src="art(n)" alt="" /></div>
  </div>
</template>
