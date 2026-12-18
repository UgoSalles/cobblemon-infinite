<script setup lang="ts">
const a = [{ n: 'Nétherite', v: 20, p: 'minecraft:netherite' }, { n: 'Vibranium', v: 33, p: 'immersiveores:vibranium' }, { n: 'Vulpus', v: 46, p: 'immersiveores:vulpus' }, { n: 'Enderium', v: 60, p: 'immersiveores:enderium' }]
const parts = ['helmet', 'chestplate', 'leggings', 'boots']
</script>

<template>
  <div class="arm">
    <div v-for="x in a" :key="x.n" class="arm-r" :title="x.n + ' : ' + x.v + ' points d\'armure'">
      <b>{{ x.n }}</b>
      <span class="arm-set"><Icon v-for="p in parts" :key="p" :id="x.p + '_' + p" :size="32" /></span>
      <span class="arm-t"><span class="arm-b" :style="{ width: (x.v / 60) * 100 + '%' }" /></span>
      <strong>{{ x.v }}</strong>
    </div>
    <small class="arm-cap">Points d'armure, ensemble complet</small>
  </div>
</template>
