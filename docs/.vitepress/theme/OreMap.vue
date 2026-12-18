<script setup lang="ts">
// Coupe verticale de chaque dimension (échelle commune : Y = -64 à 128). top/bottom = hauteur du minerai.
const H = [
  { d: 'Monde normal', k: 'over', ore: 'vibranium', n: 'Vibranium', a: -60, b: 0, pick: '/ic/netherite_pickaxe.png', t: 'Y -60 à 0' },
  { d: 'Nether', k: 'nether', ore: 'vulpus', n: 'Vulpus', a: 0, b: 125, pick: 'immersiveores:vibranium_pickaxe', t: 'Y 0 à 125' },
  { d: 'End', k: 'end', ore: 'enderium', n: 'Enderium', a: 0, b: 125, pick: 'immersiveores:vulpus_pickaxe', t: 'Y 0 à 125' }
]
const y = (v: number) => ((128 - v) / 192) * 100
const dots = [[10, 34], [64, 40], [36, 50], [82, 62], [18, 72], [54, 70]]
</script>

<template>
  <div class="ores">
    <article v-for="o in H" :key="o.k" :class="['ore', 'ore-' + o.k]">
      <header><b>{{ o.n }}</b><small>{{ o.d }}</small></header>
      <div class="ore-cut">
        <span class="ore-zero" :style="{ top: y(0) + '%' }">Y 0</span>
        <div class="ore-band" :style="{ top: y(o.b) + '%', height: y(o.a) - y(o.b) + '%' }">
          <span v-for="(p, i) in dots" :key="i" class="ore-dot" :style="{ left: p[0] + '%', top: p[1] + '%' }"><Icon :id="'immersiveores:' + o.ore + '_ore'" :size="26" /></span>
          <em>{{ o.t }}</em>
        </div>
      </div>
      <footer><Icon :id="o.pick" :size="34" /><span>pioche minimum</span></footer>
    </article>
  </div>
</template>
