<script setup lang="ts">
import { withBase } from 'vitepress'
const s = [
  { l: 'Départ', v: 15, i: 'cobblemon:poke_ball' }, { l: 'Pierre', v: 25, f: 'brock' }, { l: 'Ondine', v: 35, f: 'misty' }, { l: 'Major Bob', v: 45, f: 'lt_surge' },
  { l: 'Erika', v: 55, f: 'erika' }, { l: 'Koga', v: 65, f: 'koga' }, { l: 'Morgane', v: 75, f: 'sabrina' }, { l: 'Auguste', v: 75, f: 'blaine' }, { l: 'Clair', v: 85, f: 'clair' },
  { l: 'Ligue', v: 100, i: 'cobblemon:master_ball' }
]
</script>

<template>
  <figure class="cap" role="img" aria-label="Niveau maximum après chaque victoire : départ 15, Pierre 25, Ondine 35, Major Bob 45, Erika 55, Koga 65, Morgane 75, Auguste 75, Clair 85, Ligue 100">
    <div v-for="x in s" :key="x.l" class="cap-c" :title="x.l + ' : niveau maximum ' + x.v">
      <b>{{ x.v }}</b>
      <span class="cap-b" :style="{ '--v': x.v }" />
      <span v-if="x.f" class="face" :style="{ backgroundImage: `url(${withBase('/img/npc/' + x.f + '.png')})` }" />
      <Icon v-else :id="x.i!" :size="32" />
      <small>{{ x.l }}</small>
    </div>
  </figure>
</template>
