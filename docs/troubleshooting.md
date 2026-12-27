---
title: Troubleshooting EspFrame Install and Immich Setup
description: Fix common EspFrame setup problems, including web installer failures, WiFi setup, Immich connection errors, API key permissions, and missing photos.
---

# Troubleshooting EspFrame Install and Immich Setup

Use this page when EspFrame does not flash, connect to WiFi, reach Immich, or show photos from your library.

## Web Installer Problems

If the browser installer cannot find the display, first check the basics:

- Use Chrome or Edge on a desktop computer.
- Use the bottom USB-C port on the Guition ESP32-P4 display.
- Use a USB-C data cable, not a charge-only cable.
- Close any other serial monitor or flashing tool.

See [USB Flashing Help for Guition ESP32-P4](/usb-flashing) for more detail.

## WiFi Setup Problems

After flashing, keep the display connected to USB so the installer can offer WiFi setup in the same browser tab. If that form does not appear, or you are setting up without USB, join the temporary WiFi network named on the display: **espframe_** followed by a device suffix.

Older firmware uses **espframe** without a suffix. After updating, use the setup name shown on the display whenever you need WiFi recovery. A custom setup SSID in your YAML keeps its configured name.

Connect to this network from your phone or laptop. Choose your home network on the setup page, enter its password, then press **Save**. If the page does not open automatically, visit `http://192.168.4.1`.

If you do not see the frame on your network:

- Check that the WiFi name and password were entered correctly.
- Make sure the frame is close enough to the access point.
- Look again for the setup network named on the display from a phone or laptop.
- Reboot the frame and wait for the setup screen to appear.

### Change a saved WiFi network

Open **Device → System → Wi-Fi** while the frame is online. Pick a nearby network or choose **Enter a network name** and type it in. Enter the password and select **Save network**. A row of dots represents the saved password. Leave the dots in place to keep the password, type a replacement, or clear the field for an open network. Choose **Restart frame** to apply the change. The frame may get a new IP address on the network it joins.

If the frame cannot connect, it shows the WiFi setup screen and opens the same hotspot used during first-time setup after about 90 seconds. Join the open hotspot named on the screen. Open [the WiFi setup page](http://192.168.4.1) if it does not open automatically, then enter the correct network name and password. Your photo and display settings stay on the frame.

## Immich Connection Problems

The Immich server URL must include `http://` or `https://`. Local IP addresses and domain names both work, for example:

```text
http://192.168.1.30:2283
https://photos.example.com
```

If the frame cannot connect:

- Open the same URL from a browser on the same network.
- Confirm the Immich server is running.
- Check that the frame and Immich server can reach each other across your network.
- If using HTTPS, confirm the address works cleanly from another device.

## API Key Problems

EspFrame needs a read-only Immich API key. If the key is missing permissions, photos or metadata may fail to load.

Create a fresh key using the recommended [Immich API key permissions for EspFrame](/api-key), then paste it into the frame web UI.

## Home Assistant Reports “Connection Requires Encryption”

This message concerns the encryption key shared by Home Assistant and the frame.

1. Update Home Assistant to **2026.8.1** or newer so dynamically provisioned keys are synchronized with Device Builder.
2. Find your frame in **Settings → Devices & Services** and choose **Reconfigure**. Enter the frame’s encryption key if Home Assistant requests it.
3. If the frame was adopted in Device Builder, confirm its `api → encryption → key` matches the key Home Assistant is using before installing another Device Builder build.
4. If the key was lost during a full erase or factory reinstall, remove the frame’s integration entry and [add the frame again](/home-assistant#adding-the-device) so Home Assistant can provision a new per-device key.

Normal EspFrame OTA updates preserve the stored key. Do not paste the Immich API key into Home Assistant's encryption-key prompt.

## Photos Do Not Appear

If the frame connects but does not show the photos you expect:

- Start with **All Photos** as the source to confirm the basic connection works.
- Check that favorites, albums, people, or memories exist in Immich before selecting those sources.
- Confirm album and person UUIDs were copied from the Immich URL correctly.
- Review [EspFrame Smart Photo Filters for Immich](/photo-sources) for filter rules and version compatibility.
- Disable date filtering temporarily if the selected range may exclude all photos.

## Screen or Display Issues

If the image is distorted immediately after boot, check your hardware against the [firmware selection table](/install#choose-the-correct-panel-firmware), then reinstall the matching firmware. If you are unsure which option matches, [identify your display](/screens/jc8012p4a1#identify-your-revision).

Display behavior is configured from the frame web UI:

- Use [screen brightness and display settings](/screen-settings) for brightness, schedules, and rotation.
- Use [screen tone and night warmth](/screen-tone) if the panel looks too blue or too warm.
- Use [touch controls](/touch-controls) if you need wake, sleep, or next-photo gestures, including left/right image-set navigation.

## Capture the Screen and Device Logs {#diagnostics}

Open the frame’s web page and choose **Device → System → Diagnostics**. On native firmware that supports this feature, **Enable Diagnostics** is off by default. Turn it on before reproducing the problem.

- **Capture current frame** shows a snapshot of the display. If the screen is asleep, wake it and try again. Choose **Download capture** to save `espframe-screen.png` at the display’s full resolution. Capture again to refresh the preview.
- **View live logs** opens the **Logs** tab. You can also open that tab directly with Diagnostics off.
- **Export device logs** saves `espframe-device-logs.txt` with up to 64 recent application messages collected since you enabled Diagnostics or last restarted the frame. If there are no entries yet, reproduce the problem and try again. Export before restarting or turning Diagnostics off to keep those messages.

Anyone with access to the frame’s settings can use these tools while Diagnostics is on. The switch stays on after a restart, so turn it off when you finish. Review photos, captions and network details before sharing either file.

If you can’t reach the web page or need the full startup log, [collect logs over USB](/collect-usb-logs).

## Manual Firmware Builds {#manual-esphome-builds}

If you are building locally instead of using the web installer, start with [Manual Setup for EspFrame](/manual-setup). Manual setup is useful when you want direct control over YAML substitutions, secrets, and local build behavior.
