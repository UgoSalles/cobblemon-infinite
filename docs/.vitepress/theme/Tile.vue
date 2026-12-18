<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { cdn } from './cdn'
const props = defineProps<{ i?: string; img?: string; face?: string; h?: string; s?: number; tag?: string }>()
const href = computed(() => !props.h ? undefined : /^(http|#)/.test(props.h) ? props.h : withBase('/' + props.h))
</script>

<template>
  <component :is="href ? 'a' : 'div'" :href="href" :class="['tile', { link: href, pic: img }]">
    <span v-if="img" class="tile-pic"><img :src="cdn(img)" alt="" loading="lazy" /></span>
    <span v-if="i || face" class="tile-ic">
      <span v-if="face" class="face" :style="{ backgroundImage: `url(${withBase('/img/npc/' + face + '.png')})` }" />
      <Icon v-else-if="i" :id="i" :size="s || 48" />
    </span>
    <span class="tile-tx"><slot /></span>
    <span v-if="tag" class="tile-tag">{{ tag }}</span>
  </component>
</template>
