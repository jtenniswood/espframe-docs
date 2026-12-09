<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{ sizes: string }>()
</script>

<template>
  <img
    :src="withBase('/espframe-1024.webp')"
    :srcset="[480, 768, 1024].map(width => withBase('/espframe-' + width + '.webp') + ' ' + width + 'w').join(', ')"
    :sizes="sizes"
    alt="A Guition touchscreen on a desk showing a New York photo with the time, location, and photo age"
    width="1024"
    height="828"
  >
</template>
