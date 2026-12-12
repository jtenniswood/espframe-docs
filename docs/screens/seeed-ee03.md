---
description: Identify and test the Seeed XIAO ePaper Display Board EE03 with its 10.3-inch grayscale panel.
---

# Seeed EE03 with 10.3-inch e-paper

The EE03 pairs a XIAO ESP32-S3 Plus with a 10.3-inch, 1872 × 1404 monochrome panel capable of 16 gray levels. Its onboard IT8951 controller drives the panel through the EE03's ribbon connector. Check the EE03 model on the carrier and record the panel part number and VCOM marking from the ribbon.

- [Seeed EE03 assembly and board identification](https://wiki.seeedstudio.com/getting_started_with_ee03/)
- [ESPHome IT8951 display configuration](https://esphome.io/components/display/it8951/)

## Connect the panel

Disconnect USB power before inserting the panel ribbon. Follow Seeed's instructions for the latch and ribbon orientation, then connect USB to the EE03. The stock EE03 has the controller and signal routing onboard.

The firmware uses the EE03 preset of 1400 mV for VCOM. Before running the
panel test, compare it with the magnitude of the value printed on the panel
ribbon. For a different value, build the EE03 firmware with
`ee03_panel_vcom_mv` set to that value in millivolts.

## Check the grayscale test pattern

Use the EE03 panel-test firmware and join the **Espframe EE03 Panel Test** setup network. Connect the board to Wi-Fi, open its device page, and press **Refresh Grayscale Test**.

Look for 16 bands from black to white and a thin border with one to four marks clockwise from the top left. The next refresh reverses the order of the bands. Record the panel's orientation, the visible gray steps, and the time it takes to finish refreshing. Check the panel ribbon and its printed VCOM value if grayscale appears uneven.

The USB serial log reports how long the driver took to send the update. Time
the visible refresh separately. To test controller sleep, build the panel-test
firmware with `ee03_bench_sleep` set to `true`. Run two refreshes at least
three minutes apart and check that both gradients render.

## Using the photo frame

Full grayscale refreshes can flash while the panel changes photos. The frame keeps the previous image displayed between refreshes. From a browser, enter your Immich server URL and a key created with the [Immich API key guide](/api-key).

On first boot, the panel displays a setup card. If the frame still needs Wi-Fi,
join the network named on the card and follow the captive setup page. If the
frame is already connected, open the address on the card to configure Immich.
The first successful photo refresh replaces the card.

### Change the photo now

Open **Immich → Frequency** and press **Next Photo**, or press **BUTTON1**
on the EE03. This requests a photo immediately, even when the slideshow is
paused. If the frame is busy, it finishes the current update first. Several
presses during an update request one more photo.

The **Frequency** card shows when the frame is fetching a photo or sending it
to the panel. Allow a few seconds for the download and grayscale refresh.
If only one photo matches your filters, the frame can refresh the same image.

**Slideshow Interval** controls automatic changes. The default is 15 minutes
and the minimum is three minutes. A manual refresh restarts the interval.
If you paused the slideshow, it stays paused until you press **Resume**.

### Pair portrait photos

Open **Immich → Portrait Pairing**. Pairing is on by default. The frame looks
for a second portrait taken on the **Same Day**. Change **Pairing Range** to
widen the search, or choose **Any Time**. Turn on **Show Paired Portraits Only**
to skip portraits that have no match. Landscape photos can still appear unless
you select **Portrait Only** under **Filters**.

The frame fits each Immich preview into the 1872 × 1404 display, or into
936 × 1404 for each portrait in a pair. It keeps the original proportions,
so some photos have white margins. Image detail depends on the preview
resolution available from Immich.

Use [Filters](/photo-sources) to choose albums, people, tags, or an orientation.
**Memories** shows On This Day photos from Immich. Its optional fallback
returns to the general library when a memory is unavailable.

The EE03 settings omit backlight brightness, colour temperature, transitions,
live clocks, and other controls designed for the Guition LCD. The EE03 can
restore connection and playback settings from an Espframe backup. A restored
slideshow interval below three minutes is set to three minutes.
