<script setup lang="ts">
import { withBase } from 'vitepress'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

const photos = [
  {
    src: '/demo-dog-portraits.webp',
    alt: 'Two side-by-side portraits of a tan dog wearing a blue collar',
    location: 'London',
    date: 'December 2026',
  },
  {
    src: '/demo-colosseum.webp',
    alt: 'Inside the Colosseum, with visitors on the arena floor below rows of stone arches',
    location: 'Rome, Italy',
    date: 'October 2019',
  },
  {
    src: '/demo-gin-and-woodpile.webp',
    alt: 'Gin bottles and tasting glasses on the left, a stack of cut logs on the right',
    location: 'London, United Kingdom',
    date: 'November 2019',
  },
  {
    src: '/demo-pebble-beach.webp',
    alt: 'A pebble beach with weathered wooden fencing beneath a cloud-dotted blue sky',
    location: 'South Coast, United Kingdom',
    date: 'September 2018',
  },
]

const photoSizes = '(max-width: 760px) 100vw, (max-width: 1264px) calc(100vw - 64px), 1200px'
const swipeDelay = 5000
const dragThreshold = 8
const swipeThreshold = 36
const screen = ref<HTMLButtonElement | null>(null)
const track = ref<HTMLElement | null>(null)
const index = ref(0)
const asleep = ref(false)
const clock = ref('')
const announcement = ref('')
const screenVisible = ref(false)
const photosReady = ref(false)
const pageVisible = ref(false)
const reducedMotion = ref(false)
const keyboardFocused = ref(false)
const paused = ref(false)
const press = ref<{
  id: number
  x: number
  y: number
  time: number
  width: number
  axis: 'pending' | 'horizontal' | 'vertical'
} | null>(null)
const dragOffset = ref(0)
const settling = ref(false)
const swipePreview = ref<'idle' | 'loading' | 'showing'>('idle')
const photo = computed(() => photos[index.value])
const visiblePhotos = computed(() => (screenVisible.value ? [0, 1, -1] : [0]).map(offset => ({
  offset,
  photo: photos[photoIndex(offset)],
})))
const canAutoSwipe = computed(() =>
  screenVisible.value && pageVisible.value && !reducedMotion.value &&
  !paused.value && !keyboardFocused.value && !press.value && !settling.value && !asleep.value
)
const clockFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

function photoIndex(offset: number) {
  return (index.value + offset + photos.length) % photos.length
}

function photoSrcset(src: string) {
  const stem = src.slice(0, -'.webp'.length)
  const candidates: [string, number][] = [
    [stem + '-480.webp', 480],
    [stem + '-800.webp', 800],
    [src, 1280],
  ]
  return candidates.map(([path, width]) => withBase(path) + ' ' + width + 'w').join(', ')
}

function move(direction: number) {
  swipePreview.value = 'idle'
  index.value = photoIndex(direction)
}

function moveManually(direction: number) {
  if (asleep.value || press.value || settling.value) return
  paused.value = true
  move(direction)
  announcement.value = photo.value.alt
}

function toggleSleep() {
  swipePreview.value = 'idle'
  asleep.value = !asleep.value
  lastTap = null
  announcement.value = asleep.value ? 'Screen asleep.' : photo.value.alt
}

function startSwipePreview() {
  if (swipePreview.value !== 'loading') return
  const next = track.value?.querySelector<HTMLImageElement>('.frame-demo__next-photo')
  if (next?.complete) swipePreview.value = next.naturalWidth ? 'showing' : 'idle'
}

function finishSwipePreview() {
  if (swipePreview.value !== 'showing') return
  move(1)
  announcement.value = ''
}

watch([canAutoSwipe, swipePreview, index], ([allowed, state], _, onCleanup) => {
  if (!allowed) {
    swipePreview.value = 'idle'
    return
  }
  if (state !== 'idle') return
  const timer = window.setTimeout(() => {
    swipePreview.value = 'loading'
    startSwipePreview()
  }, swipeDelay)
  onCleanup(() => window.clearTimeout(timer))
})

let clockTimer: number
let observer: IntersectionObserver | undefined
let preloadObserver: IntersectionObserver | undefined
let motionPreference: MediaQueryList
let dragAnimation: Animation | undefined

function updateClock() {
  clock.value = clockFormat.format(new Date())
}

function updateVisibility() {
  pageVisible.value = !document.hidden
}

function updateMotionPreference() {
  reducedMotion.value = motionPreference.matches
  if (reducedMotion.value) dragAnimation?.finish()
}

onMounted(() => {
  updateClock()
  clockTimer = window.setInterval(updateClock, 1000)
  updateVisibility()
  document.addEventListener('visibilitychange', updateVisibility)
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateMotionPreference()
  motionPreference.addEventListener('change', updateMotionPreference)
  if (!screen.value || !('IntersectionObserver' in window)) {
    photosReady.value = true
    return
  }

  preloadObserver = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return
    photosReady.value = true
    observer.disconnect()
  }, { rootMargin: '350px' })
  preloadObserver.observe(screen.value)

  observer = new IntersectionObserver(([entry]) => {
    screenVisible.value = entry.isIntersecting
  })
  observer.observe(screen.value)
})

onUnmounted(() => {
  dragAnimation?.cancel()
  window.clearInterval(clockTimer)
  document.removeEventListener('visibilitychange', updateVisibility)
  motionPreference.removeEventListener('change', updateMotionPreference)
  observer?.disconnect()
  preloadObserver?.disconnect()
})

let lastTap: { x: number; y: number; time: number } | null = null

function focusScreen(event: FocusEvent) {
  keyboardFocused.value = (event.currentTarget as HTMLButtonElement).matches(':focus-visible')
}

function startPress(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0 || settling.value) return
  keyboardFocused.value = false
  const screen = event.currentTarget as HTMLElement
  press.value = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    time: event.timeStamp,
    width: screen.clientWidth,
    axis: 'pending',
  }
  screen.setPointerCapture(event.pointerId)
}

function drag(event: PointerEvent) {
  const gesture = press.value
  if (gesture?.id !== event.pointerId || asleep.value) return

  const dx = event.clientX - gesture.x
  const dy = event.clientY - gesture.y
  if (gesture.axis === 'pending' && Math.max(Math.abs(dx), Math.abs(dy)) >= dragThreshold) {
    gesture.axis = Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical'
  }
  if (gesture.axis === 'horizontal') {
    dragOffset.value = Math.max(-100, Math.min(100, 100 * dx / gesture.width))
  }
}

function settleDrag(direction: number) {
  const target = -direction * 100
  const finish = () => {
    dragOffset.value = 0
    settling.value = false
    if (direction) moveManually(direction)
  }
  if (reducedMotion.value || !track.value || dragOffset.value === target) {
    finish()
    return
  }

  settling.value = true
  const animation = track.value.animate([
    { transform: `translateX(${dragOffset.value}%)` },
    { transform: `translateX(${target}%)` },
  ], { duration: 230, easing: 'ease-out', fill: 'forwards' })
  dragAnimation = animation
  animation.onfinish = () => {
    finish()
    animation.cancel()
    dragAnimation = undefined
  }
}

function cancelPress(event: PointerEvent) {
  if (press.value?.id !== event.pointerId) return
  press.value = null
  lastTap = null
  settleDrag(0)
}

function finishPress(event: PointerEvent) {
  const gesture = press.value
  if (gesture?.id !== event.pointerId) return
  const dx = event.clientX - gesture.x
  const dy = event.clientY - gesture.y
  const duration = event.timeStamp - gesture.time
  drag(event)
  press.value = null

  if (gesture.axis === 'horizontal') {
    lastTap = null
    const direction = dx < 0 ? 1 : -1
    settleDrag(Math.abs(dx) >= swipeThreshold ? direction : 0)
  } else if (gesture.axis === 'vertical' || Math.hypot(dx, dy) > 18) {
    lastTap = null
  } else if (asleep.value || duration >= 3000) {
    toggleSleep()
  } else if (
    lastTap && event.timeStamp - lastTap.time <= 350 &&
    Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) <= 24
  ) {
    lastTap = null
    moveManually(1)
  } else {
    lastTap = { x: event.clientX, y: event.clientY, time: event.timeStamp }
  }
}

function activateScreen(event: MouseEvent) {
  // Keyboard and assistive-technology clicks have no corresponding pointer gesture.
  if (event.detail !== 0 || press.value || settling.value) return
  keyboardFocused.value = true
  if (asleep.value) toggleSleep()
  else moveManually(1)
}
</script>

<template>
  <section id="demo" class="frame-demo frame-home__wrap frame-home__row" tabindex="-1" aria-labelledby="demo-heading">
    <div class="frame-demo__intro">
      <h2 id="demo-heading">Give it a swipe.</h2>
      <p>Pick an <a :href="withBase('/photo-sources')">Immich album</a> or revisit this day in years past. EspFrame can even <a :href="withBase('/photo-sources#portrait-pairing')">pair two portraits</a> from the same day.</p>
    </div>
    <div class="frame-demo__display">
      <div class="frame-demo__stage">
        <div class="frame-demo__bezel">
          <button
            ref="screen"
            type="button"
            class="frame-demo__screen"
            :class="{ 'frame-demo__screen--asleep': asleep }"
            :aria-label="asleep ? 'Tap to wake the display' : 'Advance the slideshow'"
            aria-describedby="frame-gestures"
            @pointerdown="startPress"
            @pointermove="drag"
            @pointerup="finishPress"
            @pointercancel="cancelPress"
            @lostpointercapture="cancelPress"
            @focus="focusScreen"
            @blur="keyboardFocused = false"
            @contextmenu.prevent
            @click="activateScreen"
          >
            <template v-if="!asleep && photosReady">
              <span
                ref="track"
                class="frame-demo__slides"
                :class="{
                  'frame-demo__slides--swiping': swipePreview === 'showing',
                  'frame-demo__slides--dragging': dragOffset !== 0 || settling,
                }"
                :style="{ '--drag-offset': `${dragOffset}%` }"
              >
                <img
                  v-for="slide in visiblePhotos"
                  :key="slide.photo.src"
                  :class="{ 'frame-demo__next-photo': slide.offset === 1 }"
                  :style="{ left: `${slide.offset * 100}%` }"
                  :src="withBase(slide.photo.src)"
                  :srcset="photoSrcset(slide.photo.src)"
                  :sizes="photoSizes"
                  :alt="slide.offset === 0 ? slide.photo.alt : ''"
                  width="1280"
                  height="800"
                  decoding="async"
                  draggable="false"
                  @load="startSwipePreview"
                  @error="startSwipePreview"
                >
              </span>
              <span class="frame-demo__overlay" aria-hidden="true">
                <span v-if="clock" class="frame-demo__clock">{{ clock }}</span>
                <span v-if="photo.location || photo.date" class="frame-demo__metadata">{{ photo.location }}<br v-if="photo.location && photo.date">{{ photo.date }}</span>
              </span>
              <img
                v-if="screenVisible"
                class="frame-demo__swipe-hand"
                :class="{ 'frame-demo__swipe-hand--swiping': swipePreview === 'showing' }"
                :src="withBase('/swipe-hand.svg')"
                alt=""
                width="220"
                height="220"
                draggable="false"
                aria-hidden="true"
                @animationend="finishSwipePreview"
              >
            </template>
            <span v-else-if="asleep" class="frame-demo__wake">Tap to wake</span>
          </button>
        </div>
      </div>

      <p class="frame-demo__sr-only" aria-live="polite">{{ announcement }}</p>
    </div>
    <div class="frame-demo__controls-wrap">
      <div class="frame-demo__controls" role="group" aria-label="Slideshow controls">
        <button type="button" aria-label="Previous photo" :disabled="asleep" @click="moveManually(-1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button
          v-for="(sample, i) in photos"
          :key="sample.src"
          class="frame-demo__thumbnail"
          type="button"
          :aria-label="'Show photo ' + (i + 1) + ': ' + sample.alt"
          :aria-pressed="index === i"
          :disabled="asleep"
          @click="moveManually(i - index)"
        >
          <img :src="withBase(sample.src.replace('.webp', '-480.webp'))" width="64" height="48" loading="lazy" alt="">
        </button>
        <button type="button" aria-label="Next photo" :disabled="asleep" @click="moveManually(1)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        <button v-if="!reducedMotion" type="button" :aria-label="paused ? 'Play' : 'Pause'" :disabled="asleep" @click="paused = !paused">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="paused ? 'M6 4l13 8-13 8Z' : 'M8 5v14M16 5v14'" /></svg>
        </button>
      </div>
      <p id="frame-gestures">Swipe, drag or choose a photo above. Double-tap to skip. Hold for three seconds to sleep and tap to wake.</p>
      <details class="frame-demo__guides">
        <summary>Slideshow guides</summary>
        <div>
          <a :href="withBase('/touch-controls')">Touch controls</a>
          <a :href="withBase('/photo-sources#photo-display')">Slideshow settings</a>
          <a :href="withBase('/photo-sources#metadata')">Photo captions</a>
        </div>
      </details>
    </div>
  </section>
</template>
