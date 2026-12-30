# Develop

*Reference for maintainers and other scripts' authors*. The repo-wide procedure is in the root [DEVELOP.md](../../DEVELOP.md).

## Server communication (internals)

The low-level MusicBrainz / archive.org traffic behind **Enter edit**. Below, `<art>` is `cover-art` on releases and `event-art` on events, and `<mbid>` is the release/event MBID.*

Art Station never screen-drives MB's edit UI. For each edit it reads the relevant edit **form once** for its hidden fields (CSRF token, the type-id vocabulary) and POSTs the same fields the form itself would, with `credentials: same-origin`. `getPostForm(url)` GETs the page and returns the parsed `<form>` (action + hidden inputs); `copyHidden()` copies those into the request body.

### Sourcing art from a store

The **URL (N)** imports, Ctrl+V, the picker's `addImageUrl` and Mission Control's apply don't touch MB. They go through the shared [image maximizer](../../dev/imgmax/README.md) (`// <ST-IMGMAX>`, #717): it reads the store's page or API for the cover(s), turns each into its largest version, and downloads it through `GM_xmlhttpRequest`. Art Station keeps JPEG, PNG, GIF and PDF (anything else is skipped with a log line), drops images under 200 px (store logos), and stages the rest as new covers with `_provUrl` (the page), `_provImageUrl` (the image taken) and `_provMaxFrom` (the image the store gave, when a bigger one was taken), which the cover's add edit note lists. Nothing is submitted at this stage.

On the add page, `x_seed.image.<n>.url` / `.types` / `.comment` and `x_seed.origin` (the seeding parameters Enhanced Cover Art Uploads defined, which Harmony and others link with) are read by Art Station and sourced the same way; the type ids map to names through the add form's checkboxes, and the origin goes into the commit note as *Seeded from …*. Rows another script drops into MB's native uploader are still harvested.

### Uploading a new cover — 3-step pipeline per image

`uploadStep` → `registerStep`:

1. **Sign** — `GET /ws/js/<art>-upload/<mbid>?mime_type=<mime>` → `{ action, image_id, formdata, nonce }`. Reserves an id and fetches an Internet Archive S3 policy. Concurrent sign calls for the same release **race and 500**, so signing is **serialised through a gate** (`_signGate`) and retries transient 5xx/429 with backoff + jitter.
2. **Upload** — `POST <action>` (an archive.org S3 URL) as **multipart**: the returned `formdata` policy fields + the file. Uses `XMLHttpRequest` for the upload progress, which also feeds the commit window's upload rate (#698), and the *Upload timeout* setting (#560); the live XHR is registered on the run's `AbortController` so **Cancel** aborts it mid-upload. Runs in **parallel** (concurrency 4).
3. **Register** — `POST /release/<mbid>/add-<art>` with `add-<art>.id` (= `image_id`), `.nonce`, `.mime_type`, `.position`, `.type_id` (repeated per type), `.comment`, `.edit_note`. Creates the *add artwork* edit. Also runs in **parallel** (#362).

### Open removals

The covers with a remove edit open for votes ([#787](https://github.com/majkinetor/musicbrainz-userscripts/issues/787)) come from one read of `<release>/open_edits` per gallery, through the browser-check gate. MusicBrainz translates its labels, so the page is read by structure: an `.edit-list` whose header is `.edit-header.open.remove-<art>`, the edit's `/edit/<n>` link, the artwork id from the `a.artwork-image` link (`…/<id>.<ext>`), and the closing time from the `title` (`YYYY-MM-DD HH:MM UTC`) of `.edit-expiration [title]`. Only the first page is read. Such a cover gets `_rmOpen = { edit, until }`: a chip on its card, and it can't be marked for removal again (it still counts in the reorder).

### Ordering — the reorder edit

`add-<art>.position` only places the whole upload as **one group**, so it does *not* reliably interleave several new covers (or a new cover slotted among existing ones). A single **reorder** edit fixes it:

> `POST /release/<mbid>/reorder-<art>` — the full artwork list: `reorder-<art>.artwork.<n>.id` + `.artwork.<n>.position` for every non-deleted cover, new ones referenced by their post-upload `image_id`.
>
> It must list **every** image the form lists: one left out (a cover marked for removal, whose remove edit is still open for votes) gets the form back with "The edit could not be applied because the images have changed" ([#784](https://github.com/majkinetor/musicbrainz-userscripts/issues/784)). So the covers the gallery drops go last. Like an add, an edit counts as entered only when MusicBrainz redirects away from its form; a 200 is the form again (its error) or the browser check.

It runs **last**, after every register, and is **re-run whenever a failed upload is retried** (it re-reads `MODEL` live, so a late success lands in the right slot). Because the reorder is authoritative for order, the register step doesn't need to be sequential.

### Other edits

- **Retype / comment** — `POST /release/<mbid>/edit-<art>/<id>` with `edit-<art>.type_id` / `.comment`.
- **Remove** — `POST /release/<mbid>/remove-<art>/<id>` (a 404 is treated as *already removed*, not an error).

Every edit body also carries `.edit_note` (crediting Art Station and the image's source, if any) and `.make_votable=1` when that box is ticked. **Dry run** (the ▾ menu on **Submit edits**) prints each request's method / URL / body instead of POSTing.

### Replacements and lost answers

[#1234](https://github.com/majkinetor/musicbrainz-userscripts/issues/1234).

- **A removal waits** (`removalWaitsFor`) while the upload that replaces it is failed: its own replacement (`replacementOf`), else a failed upload to the same release with a type in common. It isn't sent, its row counts as failed, so **Repeat** and auto-repeat take it again, and the cover (`_held`) keeps its place in the reorder.
- **An add whose answer was lost** may have gone in. `_sent` holds the signed upload from the register POST until MusicBrainz refuses it; a repeat then reads `<release>/cover-art` once and looks for that image id. There: done. Not there: signed, uploaded and registered anew. Page unreadable: the add stays failed.
- **An unchanged order isn't sent**: MusicBrainz refuses a reorder that changes nothing.

## Error queue

[#1233](https://github.com/majkinetor/musicbrainz-userscripts/issues/1233). The `eq*` functions and `EQ`. Releases only.

- **Storage**: IndexedDB `mbu-art-queue`, per origin. `entries` holds one entry per release MBID, `files` the images as `{ buf, name, type }` (an ArrayBuffer, not a Blob). `localStorage['artstation:queue']` is `{ n, bytes }`, read synchronously by the palette and the toolbar.
- **Entry**: `adds` (key `k`, file `fid`, types, comment, `p` = the item's `EQ_PROPS`, `replaces`, `sent` = the image id of a register whose answer is missing), `removes`, `edits` (`from`, `to`), `moved` and `order` (image ids, `+k` for a new one), `base` (the covers as they were at submit), `note`, `set`, `votable`, `tries`, `last`. It keeps state, not requests: MusicBrainz's upload nonce lasts an hour.
- **A run**: `eqBegin` writes the entries before anything is sent and holds a Web Lock per release (`mbu-art-queue:<mbid>`) until the commit window closes, so a run under way isn't listed and two tabs can't enter one release at once. `eqOp` takes each operation out as its row ends, `eqRound` counts the try. A change the person cancels leaves the entry unless it had failed or was queued before.
- **Staging**: `eqStage` compares with the gallery (`eqCompare`: already there, gone, or a clash), then puts the changes on `MODEL`. `eqDecide` settles a clash by moving `base` / `from` to what is there now (Continue) or dropping the change (Ignore), so the choice needs no record.
- **The gallery** is a release set with the key `queue:errors` (`#as-queue`). Each release is read from its cover-art page on MusicBrainz, once, as the archive's listing lags. While `EQ.on`, the model is never rebuilt from a snapshot, and `eqTouch` saves what changes. It opens over a release's gallery in Event Horizon's page even with changes staged there: `_grp.was` keeps them, and closing the queue brings them back.
- **Test hook**: `window.__asTest.eq`.

## Upscaled images

[#972](https://github.com/majkinetor/musicbrainz-userscripts/issues/972). The `up*` functions after `flatHash`. Nothing runs until the toolbar's **Upscaled?** button (`upBtn`, `upScan`); a second click sets `_upStop`, which the pass and the tile loop of `upRb` read.

- **Which**: an image B whose long side is over `UP_MIN` (1600 px) is checked when the gallery holds a copy of the same picture (dHash within `SAME_PICTURE`, neither hash flat) whose short side is at least `UP_GAIN` (1.25×) smaller. Bigs are taken smallest first.
- **How**: an enlarged image has soft edges, and shrinking it to its real size and back changes them little. `upRb(S)` is the median width of strong step edges (6×6 tiles of up to 256 px, edges read across the gradient) after a Lanczos3 round trip through `S`, over their width as it is. With `ref = rb(0.9·N)` (N = B's short side), for each copy size S, largest first, `slope = ln(rb(S)/ref) / ln(0.9·N/S)`; the first S with a slope under `UP_SLOPE` (0.3) is B's real size. Calibration: enlarged covers 0.09–0.23, genuine 0.35–0.63.
- **Cost**: each B and its copies are read once (an archive image or a store image is downloaded, a dropped file read in place), about 1.5 s of work per picture in a pass that yields to the page. The card being measured shows a bar (`it._upPct`, `upProg`): "Reading…" while `upTiles` reads the file, then the tiles done of every round trip not yet cached. Fingerprints and measures go in GM `artstation:upscale`, keyed `caa:<id>` or by the store image URL (a dropped file isn't kept), at most `UP_CAP` (200), newest kept; a verdict stays until a pass judges that image again.
- **Best cover**: `pickBest` sorts by `realArea`; within 2% a genuine image beats an enlarged one. `sourceBest` goes by the verdicts already found and doesn't start a check.
- **Tests**: `test/972-upscaled.spec.mjs` drops a drawn picture at 2400, the same at 1200, and that 1200 enlarged to 2400. The spec clicks the button and waits for the card's bar. `window.__asTest.up` (`scan`, `stop`, `busy`, `items`) with test hooks on.

## Plugin API

Another userscript can add its own source. It appears as **Import from &lt;name&gt;** in the URL panel, and its images are staged like any other. A site script that's logged in to a fan site, say, can fetch with its own session and hand the images over:

```js
window.ArtStation?.registerProvider({
  name: 'SpringsteenLyrics',              // the button label
  id: 'springsteen',                      // optional de-dupe key (defaults to name)
  icon: 'https://example.com/favicon.ico',// optional
  match: 'springsteenlyrics.com',         // optional: string | string[] | RegExp | (url) => boolean
  async run(ctx) {                        // ctx = { mbid, entity: 'release'|'event', artist, title, url, link, links }
    return [{ url: 'https://…/front.jpg', types: ['Front'], comment: '' }];
  },
});
```

- **`match`** shows the button only when the release or event links a matching URL; those are passed as `ctx.link` and `ctx.links`.
- Each returned item is `{ types?, comment? }` plus one image: **`url`** or **`dataUrl`** (preferred: Art Station fetches it itself), or **`blob`** with its **`source`** URL.
- If your manager isolates `window` between scripts, dispatch `artstation:register-provider` with the provider as `detail` instead.

## Viewer for other scripts

Outside an art page Art Station draws nothing and runs only as a read-only full-screen viewer. Another script opens it with a cancelable `mbu-gallery-open` event on `document`, whose `detail` is a JSON string, so it crosses managers' sandboxes:

```js
{ release: '<mbid>', start: <image id>, images: [{ id, types, comment, image }] }   // image: the original's URL
```

Art Station answers with `preventDefault()`. A caller that sees no answer shows the images its own way. On a cover-art page, the event opens the page's own full-screen view when it is for the same release, and goes unanswered otherwise.

### A release set's gallery

On Event Horizon's `/release-group/<mbid>/artwork` tab, Event Horizon reads the releases and hashes the images, and on each step sends a cancelable `mbu-art-group` on `document` (a JSON string):

```js
{ rg, name, wait, err,
  releases: [{ id, rel, date, country, catno, images }],   // images: the release's Cover Art Archive listing, null until read
  progress: { read, total, hn, ht, busy, paused, hashed },
  hashes: { <image id>: '<16 hex>' } }                     // look-alike when the first type matches and ≤ 10 bits differ
```

Art Station draws into `#as-gslot` and answers with `preventDefault()`; unanswered, Event Horizon shows its own card. Started after the tab, Art Station sends `mbu-art-group-ask` and gets the snapshot again. **Pause** sends `mbu-art-group-pause` with `{ rg, paused }`.

**Edit** (`grpEnter`) points the gallery at the whole group: it saves the page's state (`MODEL`, `CAA`, `VIEW_ONLY`, an embedded release's gallery…), fills `MODEL` with every image, each with its release (`_rel`, `_R` for the edit URLs), and mounts `#as-root` in the group gallery's `.as-gv-as`; `grpExit` puts it all back. While `_grp` is set, `buildPlan` makes a reorder per release whose order changed, and the commit window runs as usual. After a live run, each release that changed gets `mbu-art-group-edit` with `{ rg, release, now: true }`, so Event Horizon reads it again; what went in is kept over the snapshot (`_grp.done`) until the archive shows it too.

Art Station's own sets (artist, label, series, collection; `setLoad`) send the same snapshot to themselves, with `rg` and `setKey` both `<kind>:<mbid>` and `links: { <release id>: [url] }`, so no `/ws/2/release?release-group=` read follows and no open removals are read. The releases come from `/ws/2/release?<kind>=<mbid>&inc=labels+media+url-rels` in pages of 100, up to `SET_MAX` (500); a series from its `release-rels` and `release-group-rels`, one lookup each. Only releases whose `cover-art-archive.count` is above 0 get their archive listing read, 4 at a time. No hashes: merging stays off. `#as-artwork` in the address reopens the set on a reload. After a live run, `mbu-art-group-edit` with `now` makes Art Station read the edited releases' listings again (at once, then after 20, 60 and 180 s).

Per set (`grpSetKey()`, `rg:<mbid>` for a release group), GM storage keeps `artstation:excl:<key>` (the excluded releases) and `artstation:extra:<key>` (the pasted ones, read again when the set opens and added to every snapshot after). A pasted release joins without rebuilding `MODEL` (`grpAddRels`), so what is staged stays.

A new image knows its release from `meta.rel` (`newItem` → `grpTag`). A source import captures `_grp.to || _grp.cur` when it starts, so imports that run at once for several releases (Best front, `grpBestOne`) stay on their own. **Copy to…** fetches each published original (`gmFetch`) and calls `addFiles` with one meta per target release.

## AI scan

The ✦ menu prepares the image and the prompt as it opens, so a provider's click only has to write the clipboard and open the tab, inside the click's activation. The image goes on the clipboard as PNG (the one image type every browser's clipboard takes), at most 2400 px on its long side; the prompt goes in the chat's `?q=`, or with the image on the clipboard for Gemini, which has none. The release's title, artist credit and tracklist come from one ws/2 `release?inc=recordings+artist-credits` read per page, through the gate.

The chats, and whether a prompt fits in a chat's link or goes on the clipboard with the image, are the shared block `dev/ai/ai-chat.mjs`, used by Falcon's Translate too.

The prompt's rules (`aiScanPrompt`) restate [Group Therapy's Text parser](../group_therapy/README.md#text-parser) format, `{{…}}` patterns included: a change to that format changes them too.

## Zips

A zip is unpacked in the browser. Stored and deflated entries are read; an encrypted or ZIP64 archive is skipped with a message.

## Repeating failures

*Automatically repeat failures* (#566) re-runs only the failed operations until they succeed or the allowance runs out (10 minutes or 10 attempts by default), since Internet Archive uploads are unreliable and a failed booklet is expensive to redo by hand. The gap starts as the window spread over the allowance (10 min / 10 tries = a minute) and backs off: doubled from the 10th attempt, tripled from the 100th, the shape of Anakunda's [MB Auto-retry on upload to CAA error](https://greasyfork.org/en/scripts/475225-mb-auto-retry-on-upload-to-caa-error). Backing off never makes a run outlast its window.

*Upload timeout* (#560) replaced a fixed 5 minutes, which a 50–100 MB PDF booklet could outlast when the Archive was slow, while MusicBrainz's own uploader, which sets no timeout, got through.

## Mammoth

The detailed view's comment field carries `class="mmth-pin"` and `data-mmth-key="art-station-comment"`, so [Mammoth](../mammoth/DEVELOP.md)'s baby attaches to it, with its own list of saved comments.
