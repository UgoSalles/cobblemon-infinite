<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ groups: Record<string, string[]> }>()
const keys = Object.keys(props.groups)
const active = ref(keys[0])
</script>

<template>
  <div class="rtabs">
    <div class="rtabs-bar" role="tablist">
      <button v-for="k in keys" :key="k" role="tab" :class="{ on: k === active }" :aria-selected="k === active" @click="active = k">{{ k }}</button>
    </div>
    <div class="rtabs-grid">
      <Recipe v-for="id in groups[active]" :key="active + id" :id="id" />
    </div>
  </div>
</template>
