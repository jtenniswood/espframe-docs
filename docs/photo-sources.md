---
title: EspFrame Smart Photo Filters for Immich
description: Combine Immich albums, people, tags, favorites, ratings, dates, locations, exclusions, and orientation in one photo filter.
---

# EspFrame Smart Photo Filters for Immich

Open the device web UI at `http://<device-ip>/` and use **Filters**. Start with the seven **Filter by** switches, then open only the groups you need. To use On This Day memories, open the **Memories** panel and turn on **Show Memories Only**. Dates, albums, people, tags, favorites, ratings, and location retain their saved values when switched off. Changes apply automatically shortly after you change a control.

<!-- ESPFRAME:SETTINGS_TABLE source START -->
| Setting | Default | Format | Description |
|---------|---------|--------|-------------|
| **Photo Source (legacy compatibility)** | All Photos | Select | Legacy compatibility source value; enable Memories from the dedicated Memories panel and use the Filters panel for the remaining photo sources. |
| **Memories Window** | `±2 Days` | `Same Day`, `±1 Day`, `±2 Days`, `±3 Days`, or `±7 Days` | When Memories is enabled, search this calendar-day window across prior years. |
| **Fallback to All Photos** | On | Toggle | When Memories has no result or fails, show an unfiltered All Photos result. |
| **Filter by Albums** | False | Toggle | Enable filtering by any selected album while preserving the list when disabled. |
| **Filter by People** | False | Toggle | Enable filtering by any selected person while preserving the list when disabled. |
| **Filter by Tags** | False | Toggle | Enable filtering by any selected tag while preserving the list when disabled. |
| **Filter by Favorites** | False | Toggle | Enable favorite filtering while preserving the selected favorite mode when disabled. |
| **Filter by Rating** | False | Toggle | Enable minimum rating filtering while preserving the selected rating when disabled. |
| **Filter by Location** | False | Toggle | Enable country, state or province, and city filtering as one group. |
| **Inclusion Groups** | Match all enabled groups | Select | Require every enabled album, people, and tag group, or rotate evenly through one enabled group per request. |
| **Album Matching** | Any selected album | Select | Legacy compatibility value; the Filters panel always uses any selected album. |
| **Person Matching** | Any selected person | Select | Legacy compatibility value; the Filters panel always uses any selected person. |
| **Legacy Tag Matching** | Any selected tag | Select | Legacy compatibility value; the Filters panel always uses any selected tag. |
| **Favorites** | Any | Select | Include any photo, require favorites, or exclude favorites. |
| **Minimum Rating** | Any | Select | Require at least the selected Immich rating; available with Immich 3.2 or newer. |
| **Country** |  | Exact text, up to 96 characters | Require an exact Immich country value. |
| **State or Province** |  | Exact text, up to 96 characters | Require an exact state or province value. |
| **City** |  | Exact text, up to 96 characters | Require an exact city value. |
| **Album Order** | Random albums | Select | Choose whether multiple albums are sampled randomly or cycled in the order shown in the Albums list. |
<!-- ESPFRAME:SETTINGS_TABLE source END -->

| Source | Extra setup | Best for |
|--------|-------------|----------|
| **All Photos** | None | Whole library |
| **Favorites** | Mark favorites in Immich | Curated highlights |
| **Album** | One or more album UUIDs | Specific albums |
| **Person** | One or more person UUIDs | Photos of specific people |
| **Tag** | One or more tag UUIDs | Photos with specific Immich tags |
| **Memories** | Immich `memory.read` permission | On This Day photos from prior years |
| **Custom** | Combine any controls | A composed smart filter |

---

## All Photos

Shows photos sampled across your entire Immich library. Set **Source** to **All Photos**; leave Albums, People, and Tags empty.

## Favorites

Shows only photos marked with the heart in Immich, sampled across the full favorites list. Set **Source** to **Favorites**. Ensure at least some photos are favorited.

## Album

Shows photos from one or more Immich albums. **Get the UUID:** open the album in Immich — the URL is `.../albums/<uuid>`. Paste one UUID into **Albums**, then optionally add a short description in **What is it?**. Use **Add an album** to add another album if needed.

The descriptions are saved with the IDs so the web UI can show friendly labels later. They do not affect which photos Immich returns.

Album photos are sampled through paged Immich search, using legacy page numbers or structured cursors as appropriate, so large albums are not limited to the first small batch of results.
Shared albums are sampled across photos added by every contributor, not only the account used by the frame's API key.

When you add more than one album, **Album Order** can either keep sampling albums randomly or cycle through the Albums list from top to bottom. Use the move buttons beside each album to set the list order. Photos inside each selected album are still chosen randomly.

Each frame makes its own random photo selections and shuffles cached photo batches locally. Two frames can use the same albums or tags without sharing a fixed photo sequence. No extra shuffle setting is needed. Random selections can repeat, and frames can occasionally show the same photo; this does not guarantee different photos in every room or a full album pass before repeats.

## Person

Shows photos where specific people (faces) appear. Requires face recognition in Immich. **Get the UUID:** open the person under **People** — the URL is `.../person/<uuid>`. Paste one UUID into **People**, then optionally add the person's name in **Who is it?**. Use **Add a person** to add another person if needed. With several IDs, each new image is chosen from **one** of those people at random, so you see photos featuring **any** of them (not only photos where everyone appears together). Your [API key](/api-key) needs `person.read`.

The names are saved with the IDs so the web UI can show friendly labels later. They do not need to match the name stored in Immich.

Person photos use Immich's random search across the selected person. When you add several people, EspFrame chooses one person for each photo instead of asking Immich for photos containing every selected person.

## Tag

Shows photos assigned to one or more Immich tags. **Get the UUID:** open the tag in Immich — the URL is typically `.../tags/<uuid>`. Paste one UUID into **Tags**, then optionally add a short description in **What tag is it?**. Use **Add a tag** to add another tag if needed. Your [API key](/api-key) needs `tag.read`.

Multiple selected tags use **Any selected tag**, so the slideshow includes photos from across the selected tags. Albums and people use the same any-selected behavior. The old matching settings remain stored for compatibility but are no longer shown in the web UI.

## Memories / On This Day

Turn on **Show Memories Only** in the **Memories** panel to show photos from the same calendar day in prior years, using Immich's On This Day memories. The frame searches the selected day plus or minus the configured **Memories Window**: **Same Day**, **±1 Day**, **±2 Days**, **±3 Days**, or **±7 Days**. The default is **±2 Days**.

Configured Memories window: Same Day through ±7 Days; default ±2 Days; matched across prior years.

Memories is an exclusive source. While it is enabled, all saved content filters—date, albums, people, tags, favorites, ratings, location, inclusion/exclusion rules, and album order—are ignored. Their values are preserved while Memories is active. Selecting **Custom** restores the composed filter; selecting a legacy preset such as **All Photos**, **Favorites**, **Album**, **Person**, or **Tag** applies that source's documented preset. Orientation, display mode, metadata, and portrait pairing are independent display options and remain available.

If no memory is found, or Immich cannot answer the memory request, **Fallback to All Photos** shows an unfiltered photo instead. Turn fallback off to keep the frame on its current photo and show the empty-state message when the selected window has no result. The frame needs the `memory.read` API permission for this source.

Fallback behavior: Falls back to unfiltered All Photos when the selected Memories window has no result or the Memories request fails.

## Album, Person, and Tag ID limits

The device stores each of **Album IDs**, **Album Labels**, **Person IDs**, **Person Labels**, **Tag IDs**, and **Tag Labels** as a single text field with a **255 character** maximum. For IDs, that is about six full UUIDs plus commas. The web UI blocks longer lists and shows an error so values are not silently cut short.

Saving multiple IDs uses an HTTP POST body for the value, so the request stays within URL length limits and avoids errors such as **414 URI Too Long**.

## Immich compatibility

EspFrame discovers the server version from Immich's public server-version endpoint. Immich 3.2 and newer support minimum ratings and exclusions. On older or unknown versions those controls show a clear compatibility message, saved values remain intact, and the frame refuses to silently omit an active unsupported rule.

The deprecated **Photos: Source** Home Assistant entity remains for one compatibility release as a preset adapter. **Memories** is supported as an active source again; selecting it disables the saved content filters without deleting their values. Selecting a legacy source resets the smart filter to that preset, while a composed filter reports **Custom**.

---

## Date Filtering

Use **Filters → Filter by Date** in the web UI to limit photos by when they were taken. You can use either fixed dates, such as a specific holiday range, or a rolling range, such as the last 6 months.

Date filter changes save automatically shortly after you change a control. You do not need to click an Apply button.

Date filtering is ignored while **Show Memories Only** is enabled; the **Memories Window** controls the calendar-day search instead. Your date-filter settings remain saved for when you turn Memories off.

<!-- ESPFRAME:SETTINGS_TABLE date_filtering START -->
| Setting | Default | Format | Description |
|---------|---------|--------|-------------|
| **Filter by Date** | Off | Toggle | Turns date filtering on or off. When off, saved date values are ignored. |
| **Mode** | `Fixed Range` | Select | Choose whether to use fixed dates or a relative range ending today. |
| **From** | *(empty)* | `YYYY-MM-DD` | In fixed mode, only show photos taken on or after this date. Leave empty for no lower bound. |
| **Until** | *(empty)* | `YYYY-MM-DD` | In fixed mode, only show photos taken on or before this date. Leave empty for no upper bound. |
| **Last** | `1` | Number | In relative mode, the amount of time to include. |
| **Unit** | `Years` | `Months` or `Years` | In relative mode, whether the amount is counted in months or years. |
<!-- ESPFRAME:SETTINGS_TABLE date_filtering END -->

Fixed mode and relative mode are mutually exclusive, so relative ranges do not combine with the fixed From or Until dates.

### Fixed Range

Use **Fixed Range** when you want a specific window of time. For example:

- Set **From** to `2024-12-01` and **Until** to `2024-12-31` to show photos taken during December 2024.
- Leave **From** empty and set **Until** to `2020-12-31` to show photos taken up to the end of 2020.
- Set **From** to `2023-01-01` and leave **Until** empty to show photos from 2023 onwards.

### Relative Range

Use **Relative Range** when you want the filter to move forward automatically over time. Set **Last** to a number and choose **Months** or **Years**.

Examples:

- **Last** `6`, **Unit** `Months` shows photos from the last 6 months.
- **Last** `1`, **Unit** `Years` shows photos from the last year.
- **Last** `2`, **Unit** `Years` shows photos from the last 2 years.

The relative range ends on today, using the frame's configured time. Set **Timezone** under **Clock** so "today" matches your local day.

::: tip
Use relative mode for ranges like the last 6 months, last 1 year, or last 2 years so the lower bound moves forward automatically.
:::

---

## Portrait Pairing

Use **Portrait Pairing** to display compatible portrait photos side-by-side on landscape screens.

<!-- ESPFRAME:SETTINGS_TABLE portrait_pairing START -->
| Setting | Default | Description |
|---------|---------|-------------|
| **Portrait Pairing** | On | Pairs compatible portrait photos side-by-side on landscape screens. |
| **Show Paired Portraits Only** | Off | Skip portrait photos unless both images in a compatible pair are ready; landscape photos are unaffected. |
| **Pairing Range** | Same Day | Allow companions from the same day, within 1, 2, 3, 5, 7, 14, or 30 calendar days either side, or from any time. |
<!-- ESPFRAME:SETTINGS_TABLE portrait_pairing END -->

Portrait pairing is disabled while the screen is in portrait rotation.

**Pairing Range** measures the gap between the two photos in calendar days. On legacy firmware, fixed ranges search the same day first and widen the search if needed. **Any Time** searches across all eligible dates and limits the number of pages it checks for each portrait. Your photo source and any configured date filter still apply.

Turn on **Show Paired Portraits Only** to skip a portrait when a complete pair cannot be loaded. Landscape photos continue to display normally. While EspFrame searches for another eligible photo, the last successfully displayed photo stays on screen.

---

## Photo Display

Use **Photo Display** to control how photos are fitted to the screen.

<!-- ESPFRAME:SETTINGS_TABLE layout START -->
| Setting | Default | Description |
|---------|---------|-------------|
| **Display Photos** | Any | Choose any photo, portrait-only photos, or landscape-only photos. Portrait-only is useful when the frame is mounted vertically. |
| **Display Mode** | Crop to fit | Crop to fit fills the screen and may crop edges; Show full image letterboxes without cropping. |
| **Transition** | Cross Fade | Animation used when the photo changes. Random picks a different transition for each photo. |
| **Transition Speed** | Fast | How long each transition takes: Fast (0.5s), Normal (1s), or Slow (1.5s). |
<!-- ESPFRAME:SETTINGS_TABLE layout END -->

**Transition** options: **Cross Fade** blends the old photo into the new one; **Fade to Black** and **Fade to White** fade out to a solid colour before the new photo fades in; **Slide** moves the new photo in over the old one, and runs in the opposite direction when you swipe back. When a portrait photo is joined by its pair, the pair cross-fades in instead of moving.

### Show single portraits in full

On native firmware with **Single portrait framing**, you can keep portraits in full view while cropping landscape photos to fill the screen.

1. Open **Immich → Photo Display** and set **Display Mode** to **Crop to fit**.
2. Set **Single portrait framing** to **Show full image**.
3. If **Portrait Pairing** is on, turn off **Show Paired Portraits Only** so portraits without a match can appear.

On a landscape screen, a single portrait now appears with black bars on either side. Landscape photos and portrait pairs keep their existing framing. To use **Display Mode** for single portraits again, choose **Follow photo framing** (the default).

---

## Metadata

Use **Metadata** in the **Immich** section of the web UI to control the photo information shown over the current image.

<!-- ESPFRAME:SETTINGS_TABLE metadata START -->
| Setting | Default | Description |
|---------|---------|-------------|
| **Location** | On | Shows the photo location when Immich has location data for the image. |
| **Date** | On | Shows the photo date. |
| **Date Format** | Date Taken | Choose whether the date uses the photo's taken date or a relative age. |
| **Date Taken Format** | `1 January, 2026` | Choose the display style used when **Date Format** is set to **Date Taken**. Select `January 2026` to show only the month and year. |
<!-- ESPFRAME:SETTINGS_TABLE metadata END -->

---

## Frequency

Use **Frequency** in the web UI to control slideshow timing and disconnect handling.

<!-- ESPFRAME:SETTINGS_TABLE frequency START -->
| Setting | Default | Description |
|---------|---------|-------------|
| **Slideshow Interval** | 15 seconds | How long each photo is shown before advancing (10 seconds to 24 hours). |
| **Slideshow Progress Ring** | Off | Show a ring in the top-right corner that fills as the next photo approaches. |
| **Connection Timeout** | 10 minutes | How long the frame waits without successfully displaying a new photo before showing the connection-failed screen (30 seconds to 30 minutes). |
<!-- ESPFRAME:SETTINGS_TABLE frequency END -->

Increase **Connection Timeout** if you have a slow server or large photo library and see false disconnects.

Before showing the connection-failed screen, EspFrame retries temporary Immich errors. If Immich returns an API key error, the frame shows **Invalid API Key**; otherwise it shows **Unable to connect to Immich**.

## Test offline photos on microSD

Offline photos are available in a native test build. Use a dedicated frame with
a microSD card and install the test image for your Guition revision. Use a FAT32
card or format it on the frame.

1. Set up Wi-Fi and Immich. Open the frame’s web settings with
   `?developer=experimental` at the end of the address.
2. Turn on **Enable in-development features**. Open **Offline photos**
   in the **Developer** card and turn on **Enable offline caching**.
3. Use **Current photo selection** to cache the frame’s filters, or choose
   **Selected album** and paste an Immich album link or ID.
4. Save the offline settings and select **Sync now**. Wait for the cached
   photo count and a successful sync before disconnecting the network.

The sync status shows downloaded and skipped photos and the card's free
space. During the first sync, the frame estimates the download after it
can measure preview sizes. This estimate requires a photo count from
Immich, which uses the API key's `asset.statistics` permission. Sync works
with the usual photo permissions if the estimate is unavailable.
The **Offline photos** card follows the frame's **Language** setting.

Under **Offline photos**, the storage bar shows space used by the active
photo selection, other data (including older caches), and available space.
The capacity estimate starts at 256 KiB per preview and adjusts to measured
sizes. The first sync shows an estimated time remaining when Immich supplies
a photo count and the frame has processed enough previews.

Open **Manage card** to check a card with caching on or off. Select **Check
again** after inserting or replacing a card. If the card responds but its
filesystem is unsupported or damaged, the frame can prepare it. On a readable
card, **Test SD card** writes and verifies a temporary 64 KiB file, removes
it, and reports approximate read and write speeds.

To prepare a card on the frame, select **Format SD card** in **Manage card**
and confirm the prompt. **Formatting erases every file on the inserted card.**
The frame checks the card identity, pauses automatic slide changes, and
verifies the new filesystem with a read and write test. Keep the card inserted
until **SD card formatted** appears. Enable caching and select **Sync now**
to fill the card if a refresh has not already started.

Choose **Sync while screen is off** to queue a single refresh. It waits for
the screen to turn off and pauses if the screen wakes. **Cancel sync** clears
this request. After an interrupted sync, the frame checks the selection with
Immich again and reuses completed previews with matching revisions. It
downloads a partially transferred preview again.

The frame stores compressed previews on the card. During an outage it can use
the cached selection, including after losing power and restarting. **Current
photo selection** can also keep recently downloaded previews. **Selected
album** keeps a specific album ready for outages while the online slideshow
uses the usual settings.

If the frame restarts without a valid clock, a relative capture-date filter
uses the last local date recorded with its synced or recently cached photos.
The filter returns to the current date once the clock is available.

The default storage limit is 4 GiB. Set the refresh to manual, hourly, daily,
weekly on Monday, or monthly on the first day. Refresh times use the frame’s
time zone. Hourly refreshes use the minute from the selected time. **Prefer
syncing while screen is off** gives playback priority and uses scheduled
screen sleep as a preferred sync window. The frame can also sync with the
screen on. It leaves a short gap between sync steps while the screen is
on. Waking the frame interrupts background sync so playback can resume.

The frame leaves space on the card for future refreshes. When an **All
Photos** cache reaches its limit, each refresh can add a small batch of new
previews. The frame checks older previews against Immich and keeps the photos
that still match and fit. If Immich fails to complete the check, the previous
offline selection stays available. Older Immich versions check one photo per
request, so a large cache may take longer to refresh. If the card runs low on
space, Espframe verifies the active catalogue before reclaiming its older
recovery copy.

If a manual or scheduled sync still needs space, Espframe can reclaim previews
from an inactive Espframe cache on the same card. It retires that selection
before removing previews. If you switch back to the retired selection, sync
again to rebuild it. The current selection and unrelated card files are
preserved during reclamation.

Try these checks on a dedicated test frame.

- Stop Immich while leaving Wi-Fi running. Verify that the frame continues
  showing cached photos and returns to online playback when Immich is back.
- Disconnect Wi-Fi and power-cycle the frame. Verify that the stored photos
  still play after the frame restarts.
- Repeat the offline power cycle with a relative capture-date filter. Check
  that the frame can play matches from the last recorded date before it
  regains its clock.
- Add or remove a photo in the selected album. Sync again, disconnect the
  network, and check the updated selection.
- Fill an **All Photos** cache to its limit. Archive one cached photo in
  Immich after it appears in offline playback. Refresh, disconnect Wi-Fi
  again, and swipe backward through the earlier photos without rebooting.
  The archived photo should be gone from swipe history. If it is still on
  screen when the refresh finishes, it can stay visible until the next
  transition.
- Near the card's cache limit, switch to a different selection and sync.
  Verify that the frame can reuse space from the previous cache and that
  unrelated files on the card are still present.
- Cancel a first sync after some previews have downloaded. The frame can
  reclaim those unpublished previews while disconnected. Connect again
  and run **Sync now** to verify that the recovered space can be reused.
- Interrupt a later refresh and verify that the prior cached selection is
  still available. Let the screen sleep to give cleanup time to run.
- On a test card, damage one cached preview. The frame skips it during
  offline playback and queues a replacement for when Immich is reachable.
- On a card with a very small test album, move the preview files out of
  the cache directory and leave the catalogue in place. Boot the frame
  without Wi-Fi. When the recovery hotspot starts, the screen should
  show its setup instructions. Keep one preview intact in a repeat of
  the test and verify that the frame can still start the slideshow.
- Revoke a test API key in Immich. Let the frame receive the rejection,
  disconnect Wi-Fi, then restart the frame. The old cache should stay out
  of playback. Restore access and sync to build a fresh cache.
- Remove and reinsert the card. Verify that the frame detects its absence
  and can play the cached selection again after reinsertion. Also test
  **Clear offline cache**.

When Immich reports that the API key is invalid, the frame stops using
that connection's cache. The rejection survives an offline restart. Once
Immich accepts the connection again, a new sync builds a fresh cache.

The card contains readable copies of photo previews, including from an
invalidated cache. **Clear offline cache** removes cached copies for the
current offline source. On older Immich
servers, the frame can cache photos that match any selected album, person
or tag. Each photo is stored once even if it matches multiple queries.
The first sync shows a download estimate when Immich can report a count
for the selection. Some filters still require structured search, including
exclusions and minimum ratings.
During outages, **Memories** can show the most recently synchronized
date window.
