<script setup lang="ts">
// <x-shape kind="rect|rounded|ellipse|diamond|arrow-right|arrow-left|arrow-up|arrow-down|line">
// Цвет и размер задаются CSS-классами слайда (background, width, height, border).
defineProps<{ kind?: string }>()
</script>

<template>
  <div class="x-shape" :class="`x-shape-${kind ?? 'rect'}`" aria-hidden="true" />
</template>
