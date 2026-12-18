<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
// Icônes officielles de Cobblemon (gui/types.png), dans l'ordre de la planche.
const O = ['normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy']
const FR: any = { normal: 'Normal', fire: 'Feu', water: 'Eau', grass: 'Plante', electric: 'Électrik', ice: 'Glace', fighting: 'Combat', poison: 'Poison', ground: 'Sol', flying: 'Vol', psychic: 'Psy', bug: 'Insecte', rock: 'Roche', ghost: 'Spectre', dragon: 'Dragon', dark: 'Ténèbres', steel: 'Acier', fairy: 'Fée' }
const props = defineProps<{ t: string; size?: number; names?: boolean }>()
const list = computed(() => props.t.split(',').map(x => x.trim()).filter(x => FR[x]))
const st = (x: string) => ({ '--i': O.indexOf(x), '--ts': (props.size || 26) + 'px', backgroundImage: `url(${withBase('/img/types.png')})` })
</script>

<template>
  <span class="tys"><span v-for="x in list" :key="x" :class="['ty', 'ty-' + x, { nm: names }]" :title="FR[x]"><i class="ty-i" :style="st(x)" /><em v-if="names"> {{ FR[x] }} </em></span></span>
</template>
