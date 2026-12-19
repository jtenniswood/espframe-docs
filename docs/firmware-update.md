---
title: EspFrame Firmware Updates
description: Check, install, automate, and roll back EspFrame and Wi-Fi firmware updates from the device web interface.
---

# EspFrame Firmware Updates

OTA and HTTP updates come from GitHub Pages. Each display revision checks its own manifest on the existing firmware host.

- V1 is at `https://jtenniswood.github.io/espframe/firmware/manifest.json`.
- V2 is at `https://jtenniswood.github.io/espframe/firmware/jc8012p4a1-v2/manifest.json`.
- V3 is at `https://jtenniswood.github.io/espframe/firmware/jc8012p4a1-v3/manifest.json`.

Open the device web UI at `http://<device-ip>/`, choose **Device**, then expand **Firmware** in the **System** section to manage display and Wi-Fi firmware. The same update entities remain available in Home Assistant.

During OTA updates, EspFrame keeps the current backlight state while the update starts. If Home Assistant or the screen sleep control had already turned the display off, the screen stays off after the update reboot until it is woken again.

OTA updates and rollbacks preserve the Home Assistant encryption key stored on the frame, so installing a new version does not normally require re-pairing. Reinstalling factory firmware after a full flash erase is different: it can remove device preferences, including that key, and you may need to reconfigure the frame in Home Assistant. The Home Assistant encryption key is unrelated to the Immich API key saved through the EspFrame web UI.

<!-- ESPFRAME:SETTINGS_TABLE firmware_controls START -->
| Control | Type | Default | Description |
|---------|------|---------|-------------|
| **Auto Update** | Switch | On | Check at selected frequency and install when available |
| **Update Frequency** | Select | Daily | Hourly, Daily, Weekly, or Monthly |
| **WiFi Firmware Auto Update** | Switch | On | Check daily and install compatible ESP32-C6 WiFi firmware automatically |
<!-- ESPFRAME:SETTINGS_TABLE firmware_controls END -->

| Status or action | Type | Description |
|------------------|------|-------------|
| **Version** | Text sensor | Installed version |
| **Check for Update** | Button | Check stable firmware; does not install |

**Check for Update** only checks for updates; it does not install. To install, use the **Install Update** button that appears when a stable update is available, or turn on **Auto Update** so the device installs at the selected frequency.

The **Previous firmware** panel lists up to four earlier stable releases. Select a version and confirm the installation to roll back. The browser downloads that release, uploads it directly to the display, and waits for the display to restart. Do not remove power during an update.


## Upgrade from v1 to v2 over Wi-Fi

There are two versions of the v1.18.0 firmware. Open **Device → Firmware** and look for **Upload firmware file**. If you see it, follow the native steps below. Otherwise, follow the [ESPHome steps](#esphome-frames). The V1, V2 and V3 labels on the hardware are separate from the firmware version.

### Native frames showing “Not checked”

On native v1.18.0 and v2.0.0, **Check for Update** can show **Checking…** and then **Not checked** even when the frame has found a stable release. The page only displays preview releases. The built-in automatic updater can still install stable releases.

1. Keep the frame awake, connected to Wi-Fi and showing photos. Open **Device → Firmware → Auto updates**.
2. Leave **Auto Update** on for the display. Native v1.18.0 makes its first automatic check about an hour after startup, even on **Daily**. Leave the frame running without restarting it.
3. To request an earlier automatic check, turn **Auto Update** off, wait for the setting to save, leave it off for 15 seconds, then turn it back on. You can keep your usual **Update Frequency**.
4. Leave the frame powered on while it downloads the update and restarts. Reload the settings page and check **Current version**. Stable releases appear in the update list starting with native v2.0.1.

### ESPHome frames

1. Wake the frame and make sure it can display an Immich photo. Keep it powered and connected to Wi-Fi throughout both restarts.
2. Open **Device → Firmware → Auto updates** in the frame’s web settings. Leave **Auto Update** on for the display. To have the frame check within the next hour, set **Update Frequency** to **Hourly**. Keep the frame online without restarting it while you wait. On v1.18.0, restarting can cause the first check to run before Wi-Fi connects.
3. After the first restart, the frame may show a v2 version number while it still runs ESPHome. Leave **Auto Update** on and let it display a photo. The intermediate firmware checks that it started successfully, then downloads the native firmware automatically.
4. After the second restart, reload the web settings. Check the installed version under **Firmware** and confirm that the slideshow has resumed. Restore your preferred **Update Frequency**.

**To start sooner**, turn **Auto Update** off, wait for the change to save, then turn it back on while the frame is online. If you just used **Check for Update**, wait at least 30 seconds before toggling.

If the second restart doesn’t happen, open **Firmware** and check the migration message. Frames with WireGuard configured stay on ESPHome to preserve their tunnel settings.

## ESP32-C6 Wi-Fi Coprocessor Updates

The 10-inch ESP32-P4 frame also exposes separate controls in the **WiFi firmware** panel inside the grouped Firmware card. The Wi-Fi coprocessor has a separate firmware manifest.

| Status or action | Type | Description |
|------------------|------|-------------|
| **ESP32-C6: Update Available** | Text sensor | Shows whether the coprocessor firmware is up to date |
| **ESP32-C6: Current Firmware** | Text sensor | Installed ESP32-C6 firmware version |
| **ESP32-C6: Available Firmware** | Text sensor | Latest compatible ESP32-C6 firmware version |
| **WiFi Firmware: Auto Update** | Switch | Automatically install compatible updates; on by default |
| **Firmware ESP32-C6: Check for Update** | Button | Check for a coprocessor firmware update |
| **Firmware ESP32-C6: Install Update** | Button | Install the available coprocessor firmware update |

Automatic Wi-Fi firmware checks run every 24 hours. Turning automatic updates back on also starts an immediate check.
