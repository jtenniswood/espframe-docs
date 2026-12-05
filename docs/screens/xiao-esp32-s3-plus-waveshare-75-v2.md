---
description: Wire and test a Waveshare 7.5-inch V2 monochrome e-paper display with Espframe on a XIAO ESP32-S3 Plus.
---

# XIAO ESP32-S3 Plus with Waveshare 7.5-inch e-paper

This configuration pairs a Seeed Studio **XIAO ESP32-S3 Plus** with a wired Waveshare **7.5-inch e-Paper HAT V2**, an 800 × 480 black-and-white SPI display. Check the label on the display and record the driver-board revision. The product family includes different resolutions and red/black/white models that require different firmware.

- [Seeed Studio XIAO ESP32-S3 Plus pinout](https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/#xiao-esp32-s3-plus-front)
- [Waveshare 7.5-inch e-Paper HAT manual](https://www.waveshare.com/wiki/7.5inch_e-Paper_HAT_Manual)

## Wiring

Connect the display through its SPI driver board. Disconnect USB and panel power before wiring. Check the driver board's power and logic requirements before connecting VCC. The XIAO uses 3.3 V GPIO.

| Waveshare signal | XIAO pin | ESP32-S3 GPIO |
| --- | --- | --- |
| CLK | D8 | GPIO7 |
| DIN | D10 | GPIO9 |
| CS | D1 | GPIO2 |
| DC | D3 | GPIO4 |
| RST | D4 | GPIO5 |
| BUSY | D5 | GPIO6 |
| GND | GND | — |
| VCC | Supply approved for the driver-board revision | — |

## Verify the display

The developer build includes a **Refresh Test Pattern** button. Connect to the setup network, provision Wi-Fi, then open the frame's web page. The first pattern has one to four marks clockwise from the top left, a one-pixel border, black and white blocks, and a dithered gradient. The next pattern switches the background polarity. The test firmware waits at least three minutes after each attempt before it accepts another refresh. ESPHome logs the time for a completed refresh and panel sleep.

If the pattern is blank or inverted, check the exact panel model and carrier revision, the supply voltage, the BUSY connection, and the shared ground. Confirm that the XIAO stays reachable in a browser during the display refresh.

## Using the frame

Keep the XIAO powered by USB so you can change its settings from a browser. The screen retains a photo between updates. Full updates can flash black and white while the panel changes to the next photo. A **Next Photo** request may wait for the panel's minimum refresh interval, even when the slideshow is paused.

Use the frame's Wi-Fi setup network to get connected, then follow the [Immich API key guide](/api-key) to provide your server URL and API key. The frame connects directly to your Immich server.
