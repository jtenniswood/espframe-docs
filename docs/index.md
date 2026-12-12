---
title: EspFrame for Immich – DIY Digital Photo Frame on ESP32-P4
titleTemplate: :title
description: Build a digital photo frame for your Immich library with a 10.1-inch Guition touchscreen. Try the slideshow, find the display, and install EspFrame in a browser.
layout: page
pageClass: frame-landing
sidebar: false
---

<script setup>
import { withBase } from 'vitepress'
import FrameDemo from './.vitepress/theme/components/FrameDemo.vue'
import FrameSchedule from './.vitepress/theme/components/FrameSchedule.vue'
import './.vitepress/theme/home.css'
</script>

<main id="home" class="frame-home">
  <section class="frame-home__hero" aria-labelledby="espframe-for-immich">
    <img
      class="frame-home__hardware-photo"
      :src="withBase('/frame-at-home-1774.webp')"
      :srcset="[768, 1280, 1774].map(width => withBase('/frame-at-home-' + width + '.webp') + ' ' + width + 'w').join(', ')"
      sizes="(max-width: 760px) 152vw, 100vw"
      width="1774"
      height="887"
      fetchpriority="high"
      alt="A slim digital frame on an oak side table shows 18:42 over a pebble beach photo labelled South Coast, United Kingdom, September 2018"
    >
    <div class="frame-home__wrap frame-home__intro">

# Your photos, *right at home.* {#espframe-for-immich}

<p id="what-espframe-does" class="frame-home__lead">Turn a 10.1-inch touchscreen into a private photo frame for your <a href="https://immich.app/">Immich</a> library.</p>
      <div class="frame-home__actions">
        <a class="frame-home__button" :href="withBase('/install')">Get started <span aria-hidden="true">→</span></a>
        <a class="frame-home__button frame-home__button--secondary" href="#demo">Try the demo <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
  <FrameDemo />
  <FrameSchedule />
  <div class="frame-home__wrap">
    <section class="frame-home__setup" id="get-started" aria-labelledby="what-you-need">

## Build your *own frame.* {#what-you-need}

<p>Bring your Immich library, <a href="#where-to-buy">a touchscreen</a> and a USB-C data cable. EspFrame is free for <a :href="withBase('/license')">non-commercial use</a>.</p>
      <ol class="frame-home__steps">
        <li id="where-to-buy">
          <svg viewBox="0 0 160 104" aria-hidden="true">
            <path class="wash" d="M30 80C6 62 17 23 47 15S120 1 139 28 137 86 110 92 54 98 30 80Z"/>
            <path d="M112 39l18 44h-26m-7-52 17 52M17 85h127"/>
            <rect class="paper" x="27" y="22" width="96" height="62" rx="5" transform="skewX(-6)"/>
            <path d="M30 28h84l-5 50H25z"/>
            <path class="accent" d="m26 68 23-20 22 20 20-16 18 16v9H25z"/>
            <circle cx="79" cy="42" r="6" class="light"/>
          </svg>
          <h3>Choose the display</h3>
          <p>Look for the <a :href="withBase('/screens')">10.1-inch Guition ESP32-P4</a> touchscreen, model JC8012P4A1.</p>
          <div class="frame-home__stores">
            <a href="https://s.click.aliexpress.com/e/_c3W5rWxB">Buy on AliExpress</a>
            <a href="https://s.click.aliexpress.com/e/_c3YkE2a9">Buy on AliExpress (US)</a>
          </div>
        </li>
        <li>
          <svg viewBox="0 0 160 104" aria-hidden="true">
            <path class="wash" d="M26 33C46 2 84 2 115 15s38 49 10 67-62 16-87 3S12 54 26 33Z"/>
            <rect class="paper" x="23" y="17" width="99" height="66" rx="6"/>
            <path d="M23 31h99M31 24h1m5 0h1m5 0h1"/>
            <path class="accent" d="M67 40h10v15h8L72 68 59 55h8z"/>
            <path d="M56 73h32m21 4v6c0 13 27 13 27-1V59"/>
            <rect class="paper" x="129" y="45" width="14" height="20" rx="3"/>
            <path class="light" d="M132 45v-9h8v9z"/>
            <rect class="light" x="102" y="71" width="14" height="7" rx="2"/>
          </svg>
          <h3>Install in your browser</h3>
          <p>Connect the display to your computer over USB-C. Open the <a :href="withBase('/install#steps')">web installer</a> in desktop Chrome or Edge.</p>
        </li>
        <li>
          <svg viewBox="0 0 160 104" aria-hidden="true">
            <path class="wash" d="M19 50C20 17 67 0 100 11s51 42 34 62S81 99 48 89 18 73 19 50Z"/>
            <g transform="rotate(-12 58 60)">
              <rect class="paper" x="23" y="34" width="63" height="48" rx="4"/>
              <path class="light" d="M30 41h49v34H30z"/>
              <path d="m30 68 15-13 12 10 12-7 10 7"/>
            </g>
            <g transform="rotate(9 95 64)">
              <rect class="paper" x="65" y="42" width="67" height="47" rx="4"/>
              <path class="accent" d="M72 49h53v33H72z"/>
              <path d="m72 76 16-14 12 11 9-8 16 13"/>
              <circle cx="112" cy="57" r="4" class="paper"/>
            </g>
            <path d="M66 20q16-14 32 0M72 26q10-9 20 0M79 32q3-3 6 0"/>
          </svg>
          <h3>Connect to Immich</h3>
          <p>Connect the frame to Wi-Fi and open the address on the frame. Enter your Immich server URL and a <a :href="withBase('/api-key')">read-only API key</a>.</p>
        </li>
      </ol>
      <a class="frame-home__button" :href="withBase('/install')">Start installation <span aria-hidden="true">→</span></a>
    </section>
    <section class="frame-home__faq" aria-labelledby="faq">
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
  </div>
  <footer id="support-this-project" class="frame-home__footer">
    <div class="frame-home__wrap">
      <a href="#home">EspFrame for Immich <span aria-hidden="true">↑</span></a>
      <a :href="withBase('/partnerships')">Partnerships</a>
      <a href="https://www.buymeacoffee.com/jtenniswood">Support EspFrame</a>
    </div>
  </footer>
</main>
