---
title: "EspFrame FAQ: Immich Photo Frame Setup and Support"
description: "Answers to common questions about EspFrame hardware compatibility, Immich setup, installation, privacy, photo sources, updates, and troubleshooting."
---

# EspFrame Frequently Asked Questions

Start with the [slideshow demo](/#demo), [find the display](/screens), or [open the installer](/install#steps).

## What is EspFrame?

[EspFrame](/) is firmware that turns a Guition touchscreen into a digital photo frame for your Immich library. It reads photos directly from your server. You can swipe through photos on the frame and change the slideshow from a browser on your phone or computer.

## How much does EspFrame cost?

The firmware is [free for non-commercial use](/license). You supply the display and your own Immich server. EspFrame requires no subscription or extra account.

## Which display does EspFrame support?

Look for the [10.1-inch Guition ESP32-P4 JC8012P4A1](/screens) with a 1280 × 800 display. If you already have one, [identify your hardware revision](/screens/jc8012p4a1#identify-your-revision) before selecting firmware in the [installer](/install#choose-the-correct-panel-firmware).

## Does EspFrame work on other ESP32 displays?

The browser installer supports only the Guition JC8012P4A1. Check the full model number before buying, even if the screen size and chip match. See [where to buy](/screens).

## Do I need Home Assistant to use EspFrame?

No. EspFrame connects directly to Immich and works without Home Assistant, a hub, or a cloud service. Home Assistant integration is optional for dashboard controls and automations. See the [Home Assistant integration guide](/home-assistant).

## Do I need a self-hosted Immich server?

Yes. EspFrame is designed to display photos from an Immich server that you operate. The frame must be able to reach the server over your network using its configured HTTP or HTTPS URL. Read the [project overview](/) or [troubleshoot connection problems](/troubleshooting#immich-connection-problems).

## What do I need before installing EspFrame?

You need a supported Guition display, an Immich server, an Immich API key, a USB-C data cable, and a desktop computer running Chrome or Edge for browser flashing. See the [installation guide](/install) and [API key permissions](/api-key).

## How do I install EspFrame?

Connect your computer to the display’s bottom USB-C port with a data cable. Open the [installer](/install#steps) in desktop Chrome or Edge, choose your display revision, and follow the Wi-Fi and Immich setup steps. If the port is missing, see [USB flashing help](/usb-flashing).

## Which browser can flash EspFrame?

The browser installer requires Chrome or Edge on a desktop computer with Web Serial support. Safari and Firefox are not supported by the installer. See [browser and USB requirements](/usb-flashing#browser-requirements).

## What Immich API key permissions does EspFrame need?

Create a read-only Immich API key and enable the permissions listed in the [EspFrame API key guide](/api-key#recommended-permissions). EspFrame reads photo data and thumbnails without modifying or uploading your photos.

## Can I choose which Immich photos appear?

Yes. Choose an album or your favorites, or combine [filters for people, tags, dates, and places](/photo-sources). On This Day shows memories from prior years. It ignores your saved filters and can fall back to the full library when no memories are available.

## Can I put a frame in a relative’s home?

Yes. Set up [WireGuard](/wireguard) so the frame can reach your private Immich server from another network. For a family slideshow, choose a shared album and add photos to it in Immich.

## Are my photos uploaded to a cloud service?

EspFrame reads photos directly from your Immich server and does not upload them to an EspFrame cloud service. Use your server’s local address to keep photo traffic on your home network. If you use a remote address, the photos travel over that connection.

## Can EspFrame connect to Immich over HTTPS?

Yes. Configure the Immich server URL with `http://` or `https://` and make sure the address is reachable from the frame. Local IP addresses and domain names are both supported. See [Immich connection troubleshooting](/troubleshooting#immich-connection-problems).

## How do I update EspFrame firmware?

Open the device web interface, select Device, and expand Firmware in the System section to check for, install, or roll back EspFrame firmware. Automatic update controls are also available. See the [firmware update guide](/firmware-update).

## What should I check if the frame shows no photos?

Start with All Photos, confirm the Immich server URL and read-only API key, and check that the selected albums, people, tags, or date filters match photos in Immich. Follow [troubleshooting missing photos](/troubleshooting#photos-do-not-appear) and review [photo source filters](/photo-sources).

## Can I build EspFrame manually? {#can-i-build-espframe-manually-with-esphome}

Yes. The [manual setup guide](/manual-setup) explains how to configure YAML substitutions and install a local build of the legacy firmware.

## Can I use EspFrame commercially?

EspFrame project-owned code and documentation are licensed for non-commercial use. Commercial use needs separate permission from the project owner. Third-party components retain their own licenses. Read the [license terms](/license).

## How do I change the WiFi network without resetting my frame?

Use **Device → System → Wi-Fi** when the card is available. If the frame is already offline, join its setup hotspot and enter the new details there. See [Change a saved WiFi network](/troubleshooting#change-a-saved-wifi-network) for both methods.
