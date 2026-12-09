---
title: EspFrame for Immich – DIY Digital Photo Frame on ESP32-P4
titleTemplate: :title
description: Build a digital photo frame for your Immich library with a 10.1-inch Guition touchscreen. Try the slideshow, find the display, and install EspFrame in a browser.
layout: page
sidebar: false
---

<script setup>
import { withBase } from 'vitepress'
import FrameDemo from './.vitepress/theme/components/FrameDemo.vue'
import FramePhoto from './.vitepress/theme/components/FramePhoto.vue'
import './.vitepress/theme/home.css'
</script>

<main class="frame-home">
  <section class="frame-home__hero" aria-labelledby="espframe-for-immich">
    <div class="frame-home__wrap frame-home__hero-layout">
      <div class="frame-home__intro">

# A photo frame *for Immich* {#espframe-for-immich}

<p id="what-espframe-does" class="frame-home__lead">EspFrame brings albums, favorites, and memories from your own <a href="https://immich.app/">Immich</a> server to a 10.1-inch Guition touchscreen. No extra account or subscription.</p>
        <div class="frame-home__actions">
          <a class="frame-home__button" :href="withBase('/install')">Install EspFrame</a>
          <a class="frame-home__button frame-home__button--secondary" href="#demo">Try the demo</a>
        </div>
        <p class="frame-home__buy">Need a screen? <a href="#where-to-buy">See where to buy</a></p>
      </div>
      <FramePhoto
        class="frame-home__hardware-photo"
        sizes="(max-width: 760px) calc(100vw - max(40px, 9vw)), (max-width: 1247px) 49vw, 604px"
        fetchpriority="high"
      />
    </div>
  </section>
  <div class="frame-home__wrap">
    <FrameDemo />
    <section class="frame-home__features" aria-labelledby="features">

## Your daily slideshow {#features}

<div class="frame-home__feature-grid">
        <article>
          <h3>Revisit a favorite trip</h3>
          <p>Pick an album, filter by place and date, or switch to On This Day to see what you were doing in years past.</p>
          <a :href="withBase('/photo-sources')">Choose your photos</a>
        </article>
        <article>
          <h3>Show portraits together</h3>
          <p>Pair two vertical photos from the same day side by side. Widen the date range to find more matches.</p>
          <a :href="withBase('/photo-sources#portrait-pairing')">Set up portrait pairing</a>
        </article>
        <article>
          <h3>Dim the screen at dusk</h3>
          <p>Set a gentler brightness for evenings, turn the screen off at bedtime, and wake it in time for breakfast.</p>
          <a :href="withBase('/screen-settings')">Set a screen schedule</a>
        </article>
      </div>
    </section>
    <section class="frame-home__split frame-home__setup" id="get-started" aria-labelledby="what-you-need">
      <div>

## What you’ll need {#what-you-need}

<p>EspFrame firmware is free for <a :href="withBase('/license')">non-commercial use</a>. You supply the display and an Immich server. The browser installer takes you through setup.</p>
        <a class="frame-home__button" :href="withBase('/install')">Install EspFrame</a>
      </div>
      <ol class="frame-home__steps">
        <li id="where-to-buy">
          <h3>Choose the display</h3>
          <p>Look for the <a :href="withBase('/screens')">10.1-inch Guition ESP32-P4 JC8012P4A1</a> touchscreen.</p>
          <div class="frame-home__stores">
            <a href="https://s.click.aliexpress.com/e/_c3W5rWxB">Buy on AliExpress</a>
            <a href="https://s.click.aliexpress.com/e/_c3YkE2a9">Buy on AliExpress (US)</a>
          </div>
        </li>
        <li>
          <h3>Install from your browser</h3>
          <p>Connect the screen with a USB-C data cable. Open the <a :href="withBase('/install#steps')">web installer</a> in desktop Chrome or Edge and select your display revision.</p>
        </li>
        <li>
          <h3>Connect to Immich</h3>
          <p>Join your Wi-Fi network, then open the address shown on the frame. Enter your Immich server URL and a <a :href="withBase('/api-key')">read-only API key</a>.</p>
        </li>
      </ol>
    </section>
    <section class="frame-home__split frame-home__faq" aria-labelledby="faq">
      <div>

## Common questions {#faq}

<p><a :href="withBase('/faq')">Read the full FAQ</a></p>
      </div>
      <div class="frame-home__faq-list">
        <details>
          <summary>Can I use a different display?</summary>
          <p>The browser installer supports the Guition JC8012P4A1. If you have one already, <a :href="withBase('/screens/jc8012p4a1#identify-your-revision')">check your hardware revision</a> before installing.</p>
        </details>
        <details>
          <summary>Do I need an Immich server?</summary>
          <p>Yes. Immich stores and organizes your photos on your own server. Follow the <a href="https://docs.immich.app/overview/quick-start/">Immich quick start</a> if you’re setting up your library for the first time.</p>
        </details>
        <details>
          <summary id="privacy">Where do my photos go?</summary>
          <p>The frame reads photos directly from your Immich server. Use its local address to keep photo traffic on your home network. EspFrame never uploads your photos.</p>
        </details>
        <details>
          <summary>Can I set up a frame for family elsewhere?</summary>
          <p>Yes. A frame at a relative’s home can reach your private Immich server through <a :href="withBase('/wireguard')">a WireGuard VPN</a>. Choose a shared album for the slideshow.</p>
        </details>
        <details>
          <summary>Do I need Home Assistant?</summary>
          <p>No. You can manage the frame from a browser on your network. Connect <a :href="withBase('/home-assistant')">Home Assistant</a> if you’d like to automate it, for example to wake the screen when someone enters the room.</p>
        </details>
      </div>
    </section>
    <footer id="support-this-project" class="frame-home__footer">
      <a :href="withBase('/partnerships')">Partnerships</a>
      <a href="https://www.buymeacoffee.com/jtenniswood">Support EspFrame</a>
    </footer>
  </div>
</main>
