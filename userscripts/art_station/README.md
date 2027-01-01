# Art Station <img src="icon.png" align="left" width="48">

A cover and event art editor for MusicBrainz: one gallery to view, sort, reorder, retype, comment, remove, download and source a release's art, all staged and applied on **Enter edit**.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/art_station/art_station.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/art_station/art_station.user.js)
  - Or via bundle: [String Theory](../string_theory/README.md)
  - [Picker](./as_picker/README.md) companion: [install](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/art_station/as_picker/as_picker.user.js)
- [Changelog](./CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=edit_note_content&conditions.0.operator=includes&conditions.0.args.0=Art+Station)

![](./screenshots/main-pc.png)

## Features

- **[Gallery](#gallery)** on a release's _Cover art_ and an event's _Event art_ tab: views, grouping, sorting and reordering by drag.
- **[Actions](#actions)** on one cover or the selection: type, comment, remove, download, report.
- **[Add images](#add-images)**: files, folders, zips, URLs, MH Covers, reverse-image search.
- **[Upscaled images](#upscaled-images)**: a big file that is a smaller picture enlarged shows its real size.
- **[Full-screen viewer](#full-screen-viewer)** with zoom, pan and slideshow.
- **[Release sets](#release-sets)**: the art of many releases at once: a release group's, an artist's, a label's, a series', a collection's.
- **[File names ⇄ types](#file-names--types)**: a downloaded archive re-adds with its types and comments.
- **[AI scan](#ai-scan)** reads a cover's printed credits for Group Therapy's Text parser.
- **[Applying changes](#applying-changes)** as parallel edits, with automatic retries.
- **[Error queue](#error-queue)**: what couldn't be entered is kept, to enter later in bulk

## Gallery

Thumbnail size, a grid or a detailed view, grouping by [type](https://musicbrainz.org/doc/Cover_Art/Types), and sorting by position, type, dimensions or date. Drag one cover, or a whole selection, to reorder; select with right-click or right-drag.

Art Station's corner icon switches to MusicBrainz's own page and back; right-click it for the settings (⚙). In Event Horizon, the settings open from Art Station's entry in the corner dock.

| Grouped by type                    | Detailed view                      |
| ---------------------------------- | ---------------------------------- |
| ![](./screenshots/screenshot2.png) | ![](./screenshots/screenshot3.png) |

Each cover shows its size and resolution, and with _Show each cover's file type next to its size_ (⚙) its format: `3.2Mb PNG`.

## Actions

- **Set type**: tick one or more types; right-click a type to set only that one.
- **Set comment**: Enter moves to the next cover's comment. With [Mammoth](../mammoth) installed, the comment field gets its 🦣 memory.
- **Remove**, or the trash can on a cover's hover: the cover moves under the gallery to _Marked for removal_, with a **REMOVE** ribbon, until **Enter edit** removes it. **↺ keep** on one, or **↺ Keep** on a selection, brings it back. A cover whose removal is open for votes stays in the gallery, dashed red, with a **removal open · 6 days** chip that opens the edit, on its card and in the full-screen viewer.
- **✓ only this** on a new cover marks every other new cover for removal; the release's own covers stay.
- **Download** as a zip, [named by type](#file-names--types).
- **Report** in HTML or Markdown: inline, captioned, or a table (position, file, resolution, size) that also serves as the archive's `README.md`.

## Add images

| Source                                        |                                                                                  |
| --------------------------------------------- | -------------------------------------------------------------------------------- |
| Files                                         | drop or pick; the type is [guessed from the name](#file-names--types)            |
| Folder                                        | drop one, or Shift-click the drop zone; one level of subfolders, up to 100 files |
| Zip                                           | drop or pick one; unpacked in the browser like a folder                          |
| URL                                           | **Ctrl+V** a URL anywhere on the gallery, or the **URL (N)** panel               |
| [MH Covers](https://covers.musichoarders.xyz) | pick a cover; it's staged as a new one                                           |
| Reverse-image search                          | 🔍 on a cover searches Yandex, Google Lens, TinEye or Bing for a bigger copy      |

An Art Station download, added back as a zip, restores each cover's types and comment.

The Cover Art Archive takes JPEG, PNG, GIF and PDF, so a WebP, AVIF, BMP or TIFF is converted as it's added: to JPEG when lossy, to PNG when lossless or transparent (`WEBP→JPEG` with the file type shown). TIFF converts only where the browser shows it (Safari); elsewhere it's skipped.

The **URL (N)** panel has an import for each source the release links, plus any [registered providers](DEVELOP.md#plugin-api). A middle-click imports from all and keeps the best cover: the largest front (each source's first image) by its [real size](#upscaled-images), then the smallest file.

Each other link the release has, such as a label's or a blog's page, gets **All images from &lt;site&gt;**: every image that page shows, each at its largest, leaving out those under 250 px and banners. These stay out of the import from all; the **URL** button counts them in a second, outlined marker.

A URL can be a store's release page, an image or a PDF. Art Station takes the store's largest version; the edit note names the page, the image and the smaller one offered:

| Store pages                                      |                                                           |
| ------------------------------------------------ | --------------------------------------------------------- |
| Apple Music, Deezer, Spotify, Tidal, Qobuz       | the cover; Qobuz adds its digital booklet when it has one |
| Bandcamp                                         | the cover and each package's photos, named by package     |
| Beatport, 7digital, Juno, Melon, Bugs, AllMusic  | the cover                                                 |
| Discogs, Amazon, eBay                            | every image                                               |
| YouTube Music, from any YouTube link to an album | the cover                                                 |
| Amazon Music                                     | the cover, which Amazon keeps at 500 px                   |
| Audiomack                                        | the cover as uploaded, converted from WebP                |
| VGMdb                                            | every scan, typed by its caption                          |
| any other page                                   | its preview image                                         |

Links that open the add page with images, as Harmony's do, import with their types and comment.

With the [Picker](./as_picker/README.md), clicking a copy in the search results sends it back to the gallery.

## Upscaled images

Stores sometimes offer a bigger file that is only a smaller picture enlarged, such as a 3000 px cover made from a 1500 px one. **Upscaled?** on the toolbar checks every image over 1600 px that has a smaller copy of the same picture in the gallery, and shows an enlarged one's real size next to the file's: `3000 × 3000 → ≈1500 × 1500`. The full-screen viewer also names the copy it was compared with.

- The check is slow, a few seconds an image, so it runs only when clicked. The card being checked shows its progress, and the button shows how far the check has got; clicking it again stops the check.
- An image checked once isn't checked again, so a second click is quick.
- Picking the best cover goes by the real size once a check has found it, and a genuine image wins a near tie. Nothing is hidden or removed.

> [!NOTE]
> The check can be fooled: an image enlarged by AI looks genuine, and a very plain cover, or one heavily compressed, can be misjudged.

## Full-screen viewer

Its keys are in [Shortcuts](#shortcuts). A zoomed image follows the mouse, or drags with that off in ⚙.

**↶ ↷** by **Download** turn the cover 90°. A new cover rotates in place; an existing one is staged as a rotated new copy with its type, comment and position, and the original is marked for removal. PNGs rotate losslessly, JPEGs are re-saved at high quality.

**✂ Trim** crops the plain border around a cover, such as the white table around a photographed CD. A little JPEG noise or dust does not stop it. It stages the result as rotate does, and says so when there is no plain border.

## Release sets

A release set is many releases whose art you work on together. Event Horizon gives you a release group's set in its **Artwork** tab; without it, a release group's page has the same **Artwork** icon by its name. On an artist, label, series or collection page, **Artwork** opens that page's releases, the first 500, in the page (a series of release groups gives every release of each group): with Event Horizon it is an action in the header's row, as on a release group, otherwise that icon by the page's name. On any other page, String Theory's palette (Ctrl+K) opens your own set: it starts empty, you fill it with **+ Releases**, and it is the same set on every page. **←** takes you back.

**Viewing.** Images of a type that look alike are merged into one, shown by its largest copy and marked with how many releases have them. Each release's booklet is one stack, marked with its page count. A PDF booklet whose comment gives its pages (`44 pages`) is marked the same way. Merging works only in Event Horizon's tab.
- Group by release (as it opens), type or nothing. Grouped, **Jump to** lists the groups and takes you to one.
- **Booklets only** and **PDF** narrow the view. **Merge look-alikes** turns merging off; the count above the gallery says how many were merged.
- An image whose removal is open for votes is marked **removal open**. One the release no longer has says **Not on the release**.
- Select images with right-click or right-drag, then **Download zip**: the selection, the largest copy of each merged image, or everything. Each release gets a folder, and each file is [named](#file-names--types) as that release's own download names it: `1984 JP CP35-3017/05 booklet.jpg`.
- Clicking an image opens the viewer. The thumbnail sizes work as in the main gallery.
- **Pause** stops the reading.

**Edit** opens the main gallery over the set, nothing merged, and starts by itself on an artist, label, series or collection set. The rail on the left lists every release, the ones without art too. Its edge drags it wider.
- The filters: **All**, **No front**, **Low-res**, **Staged**, and **No front found** and **Excluded** when they have any. **All** shows the releases the filter lists.
- **One** shows a release's gallery with adding on: files, the picker, **URL**, the sources. **All** shows every release in one scroll, a line between them, with the same toolbar working on the release in view, which is marked; a click on a release's empty space makes it that release; **Add image** puts its drop zone in that release. Double-click a release there to open it in **One**.
- **All** has **Sections** and **Fronts**. **Fronts** is a tile per release with its front. Click a front to preview it. A staged new front is marked; right-click it to drop it.
- Files dropped on a rail row are staged on that release.
- **Exclude** a release with **⊘** on its row, or press `x`. It stays excluded for the set; best front and **Enter edit** skip it.
- Click a row to go to it. Right-click or right-drag selects rows, as images in the gallery; shift-click selects a range, and ctrl-click adds one more.
- **★ Best front** finds a front for many releases at once, 3 at a time. Pick what it works on: the releases with no front; those plus fronts under 500 or under 1000 px; or the selected rows. Each release imports from the sources it links and keeps the largest image as its Front. **Replace a front only with a larger image** is on by default; **Also stage the sources' other images** keeps the rest, untyped. Each row says what it found. **Pause** and **Stop** hold the run, and what is staged stays. When it ends, the rail shows **Staged** and the gallery **Fronts**. Middle-click **★ Best front** to run the last choice at once.
- **+ Releases** adds releases to the set: paste release or release group links or MBIDs. They stay in the set.
- **Copy to…**, with images selected, stages copies of them on other releases of the set, with their types and comments.
- All the changes are staged per release. One **Enter edit** applies them all, each edit naming its release.
- After you commit, the Cover Art Archive can take a while to show the changes.

## File names ⇄ types

When an added image has no type, it's guessed from its file name (switch it off in ⚙):

| Type | Name contains |
| --- | --- |
| Front | `front`, `folder`, `cover`, `frontal`, `recto` |
| Back | `back`, `rear`, `verso` |
| Booklet | `booklet`, `inlay`, `insert` |
| Medium | `cd`, `disc`, `disk`, `vinyl`, `medium`, `label`, `side a/b/…` |
| _by name_ | `tray`, `obi`, `spine`, `sticker`, `liner`, `poster`, `matrix`, `runout`, `track`, `top`, `bottom`, `raw`, `unedited`, `watermark`; for events `flyer`, `ticket`, `setlist`, `banner`, `program`, `schedule`, `map`, `logo`, `merch` |

Matching is by whole word and order-aware: `back cover` is **Back**, and _Super Disco Pirata_ is no type at all.

Downloads are named `<NN> <types> <comment>.<ext>`, with `none` for no type, e.g. `09 front,sticker Front cover with the sticker.jpg`.

## AI scan

**✦** on a cover sends it to an AI chat to read its printed credits: ChatGPT, Claude, Gemini, Perplexity, Grok or Copilot. The chat opens with the instructions, the release and its tracklist, and the image is on the clipboard: press **Ctrl+V**, then **Enter**. Right-click **✦** for the last AI used; **Copy prompt** copies only the instructions, for any other AI.

The answer is the credits as printed, each line with its [pattern](../group_therapy/README.md#patterns): paste it into [Group Therapy's Text parser](../group_therapy/README.md#text-parser) on the release's relationship editor and compare it with the cover there.

> [!NOTE]
> Gemini takes no instructions in its address, so they go on the clipboard with the image. Event art and PDFs have no **✦**.

## Applying changes

**Enter edit** lists the staged operations and submits them as MusicBrainz edits, with one edit note and _make votable_ for all.

- Each operation shows its cover and progress; the top bar counts the batch, with the upload rate while images upload.
- The edit note starts folded to its first line; click it to edit.
- **Dry run** is in the menu on **Submit edits** (▾): it shows what each edit would send, and submits nothing.
- Uploads go first, then removes and edits, in parallel; one reorder edit runs last and sets the final order.
- A removed cover that a new one replaces (its rotated copy, or the larger front [Mission Control](../mission_control/README.md) brings) says so in its edit note: the new image's address, size and source, the edit that added it, and the removed one's size.
- A cover whose replacement failed to upload isn't removed: its removal waits (⏸) and goes in with the replacement on **Repeat**.
- **Repeat** re-runs only the failed operations, and the reorder after them.
- _Automatically repeat failures_ (⚙, on) repeats them up to 10 times or 10 minutes, counting down in the footer; **Later** stops it and closes the window. What didn't go in waits in the [error queue](#error-queue).
- After 5 failed uploads in a row the rest isn't tried until the next repeat.
- The log of a page where edits were submitted is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and release. **Clear history** deletes Art Station's.

> [!NOTE]
> _Upload timeout_ (⚙, default 10 minutes, at most 120) is how long one file may take to reach the Internet Archive. Raise it for large PDF booklets when the Archive is slow; the failure message says when this limit was hit.

## Error queue

Release art that couldn't be entered is kept in your browser until it goes in or you drop it: the images as you cropped, trimmed or rotated them, their types, comments and order, removals, and the edit note. A closed tab or a crash loses nothing.

- **On the release's cover-art page** a line says what didn't go in: **Restore** stages it there again, **Drop** deletes it.
- **All of them** are in the error queue, a [release set](#release-sets) of those releases with their changes staged. Open it from the **▾** on **Enter edit**, from ⚙, or from String Theory's palette (Ctrl+K).
- Each release's row says what waits (`+2` new, `−1` removed, `✎1` edited, `⇅` reordered), the last error, the tries and the day; each image says its own error. The filters list the releases by error.
- A release whose commit window is still open in another tab is listed as such, and its changes are staged once that window closes.
- Change anything before you submit: it is saved in the queue.
- **Enter edit** enters everything. Each release keeps its own edit note, after what you type. What goes in leaves the queue.
- The bin on a row, or **Drop** with rows selected, removes releases from the queue. **Clear** in ⚙ empties it.

If someone changed the release meanwhile in a way that clashes with yours (added a cover of the same type, changed the same types or comment, reordered too), the row says so and **Enter edit** skips that release until you choose: **Continue** applies your change all the same, **Ignore** drops it. A change that is already there, or whose cover is gone, leaves the queue by itself.

> [!NOTE]
> The queue belongs to one browser and one site: musicbrainz.org and beta.musicbrainz.org each have their own. Clearing the site's data deletes it. Event art isn't kept.

## Shortcuts

| Key       | Where           |                                           |
| --------- | --------------- | ----------------------------------------- |
| Ctrl+V    | gallery         | import the URL on the clipboard           |
| ← → ↑ ↓   | gallery         | move between covers                       |
| Enter     | gallery         | open the cover full-screen                |
| Space     | gallery         | select or deselect the cover              |
| Delete    | gallery, viewer | mark for removal (the selection, if any)  |
| ← → / ↑ ↓ | viewer          | previous, next / zoom                     |
| Enter     | viewer          | edit the comment                          |
| D         | viewer          | download the original                     |
| P         | viewer          | slideshow                                 |
| J / K     | release set     | the next / previous release               |
| X         | release set     | exclude the release, or the selected rows |

| Mouse                                                   |                                                    |
| ------------------------------------------------------- | -------------------------------------------------- |
| right-click / right-drag                                | select / paint-select covers                       |
| right-click **URL (N)**                                 | import from every source                           |
| middle-click **URL (N)**                                | import from every source, keep only the best cover |
| wheel on the size buttons, or right button held + wheel | resize thumbnails in fine steps                    |
| viewer: wheel                                           | zoom toward the cursor                             |

## Notes

Another userscript can add its own image source, shown as **Import from &lt;name&gt;** in the URL panel; how is in [DEVELOP.md](DEVELOP.md#plugin-api).

Discogs' full-size images, Amazon, Juno and 7digital check for bots: when an import asks, open the store page once in the same browser and import again. VGMdb checks every request. If you add a VGMdb link by hand, Art Station opens the album in a background tab, reads the scans there and closes the tab. If the tab shows a check, solve it there. The bulk imports and Mission Control skip VGMdb, because they cannot open a tab. How each store is read is in [DEVELOP.md](DEVELOP.md#sourcing-art-from-a-store).
