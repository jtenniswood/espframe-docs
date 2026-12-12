<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'

const periods = [
  {
    name: 'Morning',
    image: '/bedside-day.webp',
    description: 'The screen brightens at sunrise so you can see your photos in daylight.',
    icon: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  },
  {
    name: 'Evening',
    image: '/bedside-evening.webp',
    description: 'Choose a softer brightness for evenings and let the screen dim at sunset.',
    icon: 'M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 4v3M3 8l2 2m16-2-2 2',
  },
  {
    name: 'Bedtime',
    image: '/bedside-sleep.webp',
    description: 'Set a bedtime and wake time. The display stays off while you sleep.',
    icon: 'M21 14a9.5 9.5 0 0 1-11-11 9.3 9.3 0 1 0 11 11Z',
  },
]
const period = ref(periods[1])
</script>

<template>
  <section class="frame-schedule" aria-labelledby="features">
    <div class="frame-home__wrap">
      <div class="frame-schedule__copy">
        <h2 id="features">From sunrise <em>to lights out.</em></h2>
        <div class="frame-schedule__picker" role="group" aria-label="Preview screen brightness by time of day">
          <button
            v-for="option in periods"
            :key="option.name"
            type="button"
            :aria-pressed="period.name === option.name"
            @click="period = option"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="option.icon" /></svg>
            {{ option.name }}
          </button>
        </div>
        <p aria-live="polite">{{ period.description }}</p>
        <a :href="withBase('/screen-settings')">Set your screen schedule <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="frame-schedule__room" aria-hidden="true">
      <img
        v-for="option in periods"
        :key="option.image"
        :class="{ active: period.name === option.name }"
        :src="withBase(option.image)"
        width="1200"
        height="900"
        loading="lazy"
        alt=""
      >
    </div>
  </section>
</template>
