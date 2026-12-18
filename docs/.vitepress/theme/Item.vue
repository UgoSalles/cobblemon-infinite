<script setup lang="ts">
import { computed } from 'vue'
import data from './recipes.json'

const props = defineProps<{ id: string; label?: string; size?: number; hide?: boolean }>()
const name = computed(() => props.label || (data.items as any)[props.id]?.n || props.id)
</script>

<template>
  <span class="mc-item">
    <Icon :id="id" :size="size || 26" />
    <span v-if="!hide" class="mc-item-name">{{ name }}</span>
  </span>
</template>
