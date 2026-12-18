<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{ icon?: string; img?: string; title: string; caption?: string }>()
</script>

<template>
  <section class="feat">
    <div class="feat-media">
      <Icon v-if="icon" :id="icon" :size="112" />
      <figure v-else-if="img">
        <img :src="img.startsWith('http') ? img : withBase(img)" :alt="title" loading="lazy" />
        <figcaption v-if="caption">{{ caption }}</figcaption>
      </figure>
    </div>
    <div class="feat-body">
      <h3>{{ title }}</h3>
      <slot />
    </div>
  </section>
</template>
