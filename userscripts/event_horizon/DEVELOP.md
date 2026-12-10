# Develop

*Reference for maintainers and other scripts' authors*. The repo-wide procedure is in the root [DEVELOP.md](../../DEVELOP.md); tests are in [`test/`](test/).

## Alias editor

The alias popup and Aliases page use the same shared editor as Apollo. Its Discogs importer is described in [Apollo's Discogs artist links](../apollo_editor/DEVELOP.md#discogs-artist-links); it uses the already-loaded native aliases page, without relying on Event Horizon's rendered sidebar.

## Pages without page loads

Event Horizon moves from page to page with `history.pushState` and draws each page in `#app`; the browser loads nothing. A userscript runs once, when the tab loads, so a script that starts from the page it finds sees only the page the tab loaded, never one reached inside Event Horizon. It runs on the wrong page, or not at all: Platform Check needs a release page with a sidebar, and a release opened on its History (`/release/<mbid>/edits`) has none, so at its Overview inside Event Horizon there was no Platform Check ([#847](https://github.com/majkinetor/musicbrainz-userscripts/issues/847)).

Never fix that with a reload. The maintainer is already on the page, and a reload throws away what Event Horizon shows. Event Horizon tells the other scripts what it shows instead, and they follow it, as Mission Control drives Platform Check.

## Edit search

Both empty and populated `/search/edits` pages use the history viewer. `esMount` moves the live native `#edit-search` form, preserving MusicBrainz's delegated condition handlers, hidden `#fields` templates and entity autocomplete. `esPark` puts it back at its original marker before a redraw or navigation; `esMoving` prevents this temporary move from closing a focused picker. Drafts and picker state survive history regrouping. Turning EH off restores the native controls. The empty page does not request results. Search results retain the server's order instead of the history viewer's default descending ID order. The history toolbar sticks below the pinned header using `--eh-pin-h`.

Every native select gets a filterable sibling picker; never wrap or replace the select, since MusicBrainz's handlers depend on its immediate parent. Pickers retain original values, including comma-separated edit-type groups, repeated arguments and distinct `no` (no vote) and `0` (No) values. Changes bubble from the original select. The observer rebuilds controls for native row changes and removes presentation nodes cloned with the trailing condition row. Native autocomplete menus follow their inputs into the visible body.

`esTop` compacts the native sentence into three icon menus. Edit kind and sort retain their original selects and every native option; only trigger labels are shortened. A nameless matching select projects All/Any/None/Not all onto the original `negation`/`combinator` pair: `0/and`, `0/or`, `1/or`, `1/and`. Only the native pair is serialized. Native controls and text nodes are retained and restored when EH is switched off. [`search-options.spec.mjs`](test/search-options.spec.mjs) checks all four saved-query combinations and the native/EH round trip.

Arrow keys change the active option without moving focus from the filter; `aria-activedescendant` identifies it, and Enter selects or toggles it. Every editable form input, including native dates and lookups, saved-search names and picker filters, uses `type=search`, autocomplete off and password-manager ignore attributes. Originally numeric fields keep a numeric input mode; original types are restored when EH is switched off.

Edit-search links and submissions load the destination normally so MusicBrainz initializes its own form and autocomplete there. This is a new search navigation, not a reload of the entity already showing. New search removes the live condition rows, restores the top controls' defaults and pushes the empty search URL through EH without loading a page; MusicBrainz's condition counter can keep increasing, as it does when native rows are removed. The homepage entry sits immediately after Advanced search.

`editSearches` in GM storage holds `{name, query}` entries. Queries serialize the live form, without pagination or the unprefixed trailing `field`; repeated arguments and draft values are preserved. Loading uses the current MusicBrainz origin. The saved-search toolbar uses one name input for editing and library filtering, with Save and a More menu. Save updates the selected entry, including a renamed name; a case-insensitive collision with another entry is rejected. Save a copy clears the selected identity and proposes an unused name. A transient `eh.editSearch` sessionStorage entry carries the selected name and query across navigation, distinguishing entries with identical filters; query comparison ignores pair order, pagination and the empty trailing field. Existing entries are recognized by their query without migrating GM storage. [`edit-search.spec.mjs`](test/edit-search.spec.mjs) covers every native predicate and option, ranges, native lookup selection, saved-search round trips and the homepage entry; [`saved-search-toolbar.spec.mjs`](test/saved-search-toolbar.spec.mjs) covers renaming, copying, collisions, filtered loading, deletion and New search.

## URL search

A search page with `type=url` (`/search?type=url&query=…&tt=…&rt=…&tid=…`), routed like any search but fed by ws/2's URL index instead of MusicBrainz's search page, after chaban's prototype ([#1049](https://github.com/majkinetor/musicbrainz-userscripts/issues/1049)). `urlQuery` builds the Lucene query (`url:`, `targettype:`, `relationtype:`, `targetid:`); an address with `/` or `:` is quoted whole, or, with a wildcard, has them escaped. `urlPage` asks 100 URLs per page and gives one row per relationship; `next` is the next offset, so `srMore` pages it like the HTML search. URL searches aren't kept in recent searches. test.musicbrainz.org's URL index is sparse (no Bandcamp links), so [`url-search.spec.mjs`](test/url-search.spec.mjs) searches `*discogs*`.

## Tags

One tags view serves three keys: `utags/<editor>`, `etags/<type>:<mbid>` and `atags/all` for MusicBrainz's most used tags (`/tags`). `/tags` has no tag list, only two `ul.tag-cloud` lists, the genres first, and each count is only in the item's `title` ("'x' has been used 24,865 times"); `tagsParse` takes its last number. The most used tags have no votes and no Downvotes switch, link to `/tag/<name>` and keep their own view in `atagView` (default Cloud). [`tags-all.spec.mjs`](test/tags-all.spec.mjs) covers the page and the homepage link.

## The release shown

After a successful write, Mission Control, Platform Check and ISRC Scout dispatch a cancelable `mbu-refresh-release` event on `document` with `{ release: <MBID> }` in its detail. When Event Horizon is on and showing that release it cancels the event, invalidates kept MusicBrainz answers and quietly reloads the release without replacing the player. Requests close together are coalesced. Once the refreshed release is drawn, `mbu-release-refreshed` carries its MBID as a string; consumers read the fresh shared lookup and refresh their own state. `<html data-mbu-release-refreshed="<MBID>">` also marks the stale native body for scripts that start later, and is removed when Event Horizon leaves that release or is turned off. Platform Check follows the same release again, ISRC Scout waits for its editor to close, and Mission Control uses the shared release when next opened. Callers that would otherwise reload can use the dispatch return value to fall back when Event Horizon did not handle it; a request for a different release is left unhandled.

While Event Horizon shows a release, `<html>` carries `data-mbu-release="<mbid>"`. Turning Event Horizon off, or showing anything that isn't a release, removes it. `ehRelMark` sets it from `setOn` and from `show`.

Platform Check follows it ([its DEVELOP.md](../platform_check/DEVELOP.md#following-event-horizon)): it watches the attribute and scans each release named there, reading it from the API. ISRC Scout (`isFollow`) and Mission Control (`mcFollow`) do the same while their windows are shut, with no reload. Mission Control reads its tracklist off the page only on the release the tab loaded. A script that wants to follow does the same: a `MutationObserver` on `document.documentElement` with `attributeFilter: ['data-mbu-release']`, plus one read at start, since the attribute may already be there.

## The page shown

Account pages use the cached profile avatar and tabs when both are available; otherwise they fetch the signed-in editor's profile once to fill the header. Applications confirms revocation in the row, posts MusicBrainz's confirmation form and removes the row only after the returned applications page no longer lists the grant.

While Event Horizon shows, `<html>` carries `data-mbu-page` with the page's path and query; off, it is removed. `ehPageMark` sets it, beside `ehRelMark`.

String Theory reads it ([its DEVELOP.md](../string_theory/DEVELOP.md#runtime)): a tab loaded on a page a script isn't for never starts that script, so a release reached inside Event Horizon from the home page had no Platform Check, ISRC Scout or Mission Control at all, though all three can read the release from the API. String Theory starts them there. Falcon, which runs on every page, watches it to put its icon on a release, release group or series.

## Shared lookups

Event Horizon shares the release and release-group lookups its page draws from, so scripts inside it need no request of their own. Both are on `unsafeWindow.MBU` (the page's `window.MBU`) and cross userscript sandboxes as JSON text.

| Name                     | Contract                                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `MBU.ehRelease(id)`      | a Promise of the release's ws/2 JSON text, or `null` when Event Horizon hasn't looked it up; the last 4 kept  |
| `MBU.ehReleaseGroup(id)` | the same for a release group                                                                                  |
| `mbu-eh-release` (event) | fired on `document` when a release lookup arrives, a redraw with changes included; `detail` is the release ID |

The release lookup's `inc` is `artist-credits+labels+label-rels+recordings+isrcs+url-rels+recording-level-rels+artist-rels+work-rels+work-level-rels+series-rels+media+genres+tags+release-groups+annotation+aliases`; the release group's is `ratings+release-group-rels+series-rels+url-rels`. A reader checks the share first and falls back to its own request when it is `null` or fails (Event Horizon off, or another entity shown). ISRC Scout, Platform Check, Fuzzy Logic and Mission Control read it; Art Station and Scribe could ([#1064](https://github.com/majkinetor/musicbrainz-userscripts/issues/1064)).

A script needs `@grant unsafeWindow` to see the share: without it, a sandboxed script reads its own `window`.

## Header menu configuration

The Menu settings live in the manager's `view` value: `menuTitles`, `menuResponsive`, `menuOrder` (action IDs), `menuOff` (hidden IDs), and `menuPlaces` (ID to `main` or `more`). Empty collections retain the shipped defaults. `menuKey` unifies Art, Relationships and collection Edit across entity types; page renderers still decide which actions and URLs are available. External launchers use `external:<registration ID>` and default to More.

`actionRow` marks links with `data-menu-key`; `menuLayout` moves the existing nodes between the row and More without recreating handlers or URLs. It hides configured actions, fits Main first, then promotes More items when Responsive is enabled. Both destinations are sorted by the configured order after fitting. Narrow pinned bars put all actions in More. Search, Star, Home and page-specific utility controls stay outside this configuration. Settings changes refit every live header; redraws, launcher updates, fonts and resizing refit again. Dragging and keyboard operation on the row handles persist order without redrawing the page.

## External menu items

Any userscript can add an item to **More (⋯)** in the page header and pinned header. Registration is a hidden, connected `button`, owned by the launching script. Event Horizon projects its title and optional icon into its menus and calls the original button's `.click()` when selected. No function crosses a userscript sandbox and no JavaScript string is evaluated.

| Attribute or property | Contract                                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `data-mbu-menu-item`  | required, nonempty unique ID, namespaced by the registering script; first eligible registration in document order wins |
| `data-mbu-menu-title` | required, nonempty plain text; never HTML or a browser tooltip                                                         |
| `data-mbu-menu-icon`  | optional image URL: HTTP(S), relative URL, or PNG/GIF/JPEG/WebP/SVG image data URL; invalid schemes are ignored        |
| `disabled`            | hides the item until enabled again                                                                                     |
| `hidden`              | keeps the source button out of the page; it does not hide the projected menu item                                      |
| click handler         | the launcher's code, installed by its own userscript; called once per selection, with the menu closed first            |

```js
const launcher = document.createElement('button');
launcher.type = 'button';
launcher.hidden = true;
launcher.dataset.mbuMenuItem = 'my-script:analyse';
launcher.dataset.mbuMenuTitle = 'Analyse this page';
launcher.dataset.mbuMenuIcon = 'https://example.org/my-script.png'; // optional
launcher.addEventListener('click', () => {
    // Your script launches here. Read the current path, not a captured page ID.
    analysePage(location.pathname + location.search);
});
document.documentElement.append(launcher);

// Change the label or availability in place; remove to unregister.
launcher.dataset.mbuMenuTitle = 'Analyse tracks';
launcher.disabled = false;
// launcher.remove();
```

Registration works before or after Event Horizon starts. Attribute changes, disable/enable, removal, redraws and pinned-header moves are observed. Add the source button directly under `<html>` so it survives body swaps. It stays the same element and keeps its listener; do not bind a handler to the projected copy. The launcher receives a synthetic click, so code requiring a trusted browser event must use its own interaction.

Each registration is available in every header with an action row until disabled or removed. The registering script owns page support: observe `data-mbu-page` ([the page shown](#the-page-shown)) and enable, disable or replace its registration when the current page changes. Do not scrape the hidden native body after EH navigation. A menu item runs the launcher only; it does not implicitly toggle EH, reload a page, or appear in the command palette. A native-page tool such as SAED owns its handoff and any restart after a reload. The protocol has no SAED-specific detection.

For temporary keyboard and corner suppression, see [interoperability](../../DEVELOP.md#interoperability).

## The header's tag editor

While the pencil's editor is open, every redraw fires `mbu-tags-edit` on `document` with `{path, box}`: the entity's path and the editor's element. Closing fires it with `box: null`. An `mbu-tags-add` event with `{names}` upvotes those tags through the editor; names sent before its tags load wait, as typed ones do. Fuzzy Logic uses both: a button under the box opens its window, whose votes go through the editor. Anything placed there must sit outside the box, since each redraw replaces the box's contents.

## MusicBrainz's page stays in the document

While Event Horizon shows, MusicBrainz's body is hidden after Event Horizon's, not detached ([#853](https://github.com/majkinetor/musicbrainz-userscripts/issues/853)), so the scripts that read the page (Mission Control's tracklist, Platform Check's catalog numbers, Art Station's links) still find it.

That body is always the page the tab loaded. After moving inside Event Horizon, a read of `h1`, `#sidebar` or the label list returns the loaded release, not the one shown. A script that follows `data-mbu-release` reads nothing off the page (Platform Check's `PC_FOLLOW`). A selector meant for Event Horizon's own page is scoped to `#app`.

## The dock

While Event Horizon shows, `<html>` carries `data-mbu-dock`, and the other scripts' corner launchers fold into String Theory's `#mbu-dock` (`mbuDockItem`, a shared block). An entry's `paths` is a regular expression on the path; on a page it doesn't match, the entry is hidden (`data-mbu-docked=off`). Event Horizon calls `mbRestackCorner('br')` on every `show`, so the dock follows the page shown.

### Actionable entries in the minimized dock

Each script owns its findings and its badge text. `mbuDockItem` returns the entry button: call `item.status(text)` for the badge, `item.busy(on)` for loading, and `item.card(fn)` for its hover card. For a composite count, set `item.toggleAttribute('data-mbu-actionable', hasAction)` **before** `item.status(text)`; the status call restacks the dock. Clear the attribute when no action remains, and call `status` or `mbRestackCorner('br')` to update visibility.

With the dock minimized, `mbuDock` shows an eligible entry as `data-mbu-docked="peek"` when that attribute is present. It also peeks at a badge beginning with a nonzero digit (optionally prefixed by `+`) for existing scripts that do not set the flag. An absent or false flag therefore does not override a positive-leading badge. The dock does not parse composite counts to decide what their parts mean: the script must set the flag when a later part is actionable.

ISRC Scout sets the flag for either new ISRCs or links, so `0,7` peeks. Platform Check sets it for platforms to link or artist and label links, so `0/1` and `0,3/2` peek; withheld platforms alone (`0,3`) do not. A script must update its flag and badge together as its results change. These dock signals do not define Mission Control's findings, which Mission Control handles separately.

A dock entry whose script didn't start on the loaded page isn't there at all. Platform Check now starts everywhere it may be needed and builds its panel in a hidden host (`#mb-pc-eh-host`) until the dock opens it.

## Player

The player puts each site's own embed in an iframe: `youtube-nocookie.com/embed`, `open.spotify.com/embed`, `widget.deezer.com`, `embed.music.apple.com`, `embed.tidal.com`, `music.amazon.<tld>/embed`, `w.soundcloud.com/player` and `bandcamp.com/EmbeddedPlayer`. Bandcamp's embed takes the track's id, not its URL: the track page is fetched once and the id read from its `<meta name="bc-page-properties">`.

After *Open in window* a small MusicBrainz window (`/?eh-player-window=1`) owns the widget, queue and ListenBrainz clock, and shows the queue as a list. The choice is GM `plyWin`, kept apart from the settings so every tab reads it fresh: while it is set, every play starts in the window. *Back to tab* sends a `to-tab` message with the queue and position; the tab named in it takes the player, else a visible tab, else the first background tab that has seen no other claim after a short random wait. Other MusicBrainz tabs exchange commands and state over `BroadcastChannel('mbu-event-horizon-player-v1')`; they never submit listens or create a second widget for that player. A playback claim stops a tab player before another tab or the window starts. String Theory starts only Event Horizon in the player window. Tab playback instead keeps its queue in that tab's `sessionStorage['eh-ply']`, so a native page navigation can restore it without fetching the release again.

*Full page* (`plyFull`, sessionStorage `eh-ply-full`, so per tab) puts `eh-ply-full` on `<html>` and gives the tab the window's layout: `plyWinList` draws the list, and the release head goes into a column of its own (`.ply-wh`), with the 500 px front over the 250 px one. The controls stay in `#eh-ply`, never in the pinned header. Esc leaves it when no menu took the key.

The bottom bar's own layout (`cb` in `plyDraw`: the bar, not full, not the window) puts `ply-c` on the controls and `eh-ply-c` on `<html>`. It has three zones, `.ply-z1` (track), `.ply-z2` (controls and `.ply-sk`, the seek bar between the times) and `.ply-z3` (the rest). Under 600 px, `.ply-z2` is `display:contents` and the seek line moves to the top edge. `plyPlace()` returns `'bar'` under 600 px whatever `S.playerPlace` holds, and a `matchMedia` change redraws. `--eh-ply-h` holds the bar's height: the body's padding, the dock and String Theory's corner launchers (`[data-mb-corner^="b"]`, through `margin-bottom`, because the shared block sets their inline `bottom`) all keep clear of it.

Opening the full page pushes a history entry (`{...history.state, ehPly: 1}`). A capture `popstate` listener on `window` runs before Event Horizon's own page listener: Back with the full page open closes it and stops the event, so the page stays. Closing it any other way calls `history.back()` with `plyPopSkip` set, so that pop is swallowed too. On a phone (`max-width: 799px`), `.ply-ctl` is `display:contents` inside a grid on `#eh-ply`, and `.ply-g` is sticky. A swipe of 40 px up on the bar (touch `pointerdown` to `pointerup`) opens the full page. On the full page, a swipe of 50 px down on the sticky `.ply-g`, more down than sideways, closes it. On `(hover: none)` that row has `touch-action:none`, so the swipe does not scroll the playlist. On `(hover: none)`, a capture click handler cancels the cover links' new tab.

- **Moving on** and **Play/Pause**, per widget:
  - YouTube: subscribed with `postMessage` (`listening`); state 0 is ended, 1 playing, 2 paused. `playVideo` / `pauseVideo`. A command that comes before the embed's API is ready (`unMute`, `setVolume`) can break it: it logs `TypeError: this.api.isExternalMethodAvailable is not a function` and never reports its state. `plyDock` therefore sends `listening` every 500 ms until the frame answers (`ehHeard`), and `plyTell` holds the frame's commands until then.
  - Spotify: posts `ready`, then `playback_update` with `isPaused`, `position` and `duration`; ended is `position` within a second of `duration`. It doesn't autoplay: `{command:'toggle'}` once ready, and for Play/Pause. Its API has no volume, but it plays through an `<audio>` or `<video>` element that it never adds to the page. The script also runs in the widget's frame (its `@match` for `open.spotify.com/embed/*`): it wraps `HTMLMediaElement.prototype.play`, keeps each element it plays, and puts the parent's `{ehPlyCmd:'vol', v}` on them, again after each `volumechange` of the widget's own. The page sends the volume once Spotify is `ready`, before the `toggle`.
  - SoundCloud: posts `ready`; then `addEventListener` for `finish`, `play`, `pause`, `playProgress`, and `play` / `pause`.
  - Bandcamp and Deezer say nothing. The script runs in their widget's frame too (its `@match` for `bandcamp.com/EmbeddedPlayer/*` and `widget.deezer.com/widget/*`), as a bridge: on the parent's `{ehPlyCmd:'play'|'pause'}` it clicks the widget's play button and posts `{ehPly, pos, dur}` from the `<audio>` events. It does nothing until a parent asks, so other sites' embeds are left alone. The parent asks once a second, ten times, after the frame loads.
  - The Internet Archive ([#1086](https://github.com/majkinetor/musicbrainz-userscripts/issues/1086)) has no widget. A release's `archive.org/details/<id>` link gives each track its place in the release (`iaPos`), unless the track has an `archive.org/details/<id>/<file>` link of its own. `plyIaFile` reads `archive.org/metadata/<id>` (open CORS), groups each source file with its derivatives, skips files without a `track` number, and picks the track by number (by order when numbers repeat). It takes the best format in `IA_Q` that `canPlayType` accepts. The file plays in an `<audio>` element inside a blank same-origin frame. `plyAudio` speaks the bridge's messages there and marks them with the frame's `ehIa` token, because they come from this window.
  - Apple Music says nothing either and runs through the same bridge (its `@match` for `embed.music.apple.com/*`). Its play button, `button.play-initial`, is in the open shadow root of `embed-root`. A script click on it starts the track in an `<audio>` element in the page, a 90 s preview when signed out. Once that element exists, the bridge plays, pauses, seeks and sets the volume on it directly. In a hidden Firefox tab, the embed took up to 15 s to draw its button (2 s in a visible tab), so the next track preloads (below) and draws it while the track before it plays. The bridge logs each start step of Apple's widget to the page's log (`ehPlyLog`). An Apple widget that starts writes `mk-player-tsid` to its storage, and every other Apple widget pauses on that `storage` event, so the crossfade's old or new track stopped: the bridge stops that event before the embed sees it.
  - **On a phone** ([#1104](https://github.com/majkinetor/musicbrainz-userscripts/issues/1104)), Firefox gives the system's media card to the session of the frame that plays sound. The script also runs in the YouTube embed (its `@match` for `youtube-nocookie.com/embed/*`). There it tells the embed that the page is visible, so the embed plays on in the background. It also blocks YouTube's own media session, sets the parent's track and actions instead, and lets YouTube read back what YouTube wrote. A hidden page cannot start a new YouTube frame, so the next track loads into the same frame with `loadVideoById`. For the Internet Archive, `plyMedia` sets the session in the blank frame, and the card's playing or paused state follows the `<audio>` element: Android's play key does nothing while the card says it plays. The tests for this are in [`dev/android`](../../dev/android/README.md).
  - Tidal and Amazon Music ([#1125](https://github.com/majkinetor/musicbrainz-userscripts/issues/1125)) say nothing and run through the same bridge (its `@match` for `embed.tidal.com/*` and for `music.amazon.<tld>/embed/*` on the hosts in `PLY_AMAZON`). Signed out, both play a 30 s preview. Tidal's play buttons are `tidal-play-trigger` elements in shadow roots, and its preview plays through MSE in an `<audio>` element on the page. Tidal refuses a script click when the parent page is `about:blank` ("Playback not allowed without an event sender"), but plays on an https page. Amazon's button is `.controlsContainer`, and its `<audio>` never joins the page, so the bridge wraps `HTMLMediaElement.prototype.play` there, as in Spotify's frame. For both, the bridge keeps the element that last played (`cur`) and ignores events from any other.
  - **Album links by place**: a release's `tidal.com/album/<id>` or `music.amazon.<tld>/albums/<asin>` link gives each track its place (`albPos`), unless the recording has a Tidal or Amazon link of its own, as the Internet Archive's `iaPos` does. The embed URL carries the place as `#eh-pos=<n>`, and the bridge clicks the n-th `tidal-play-trigger[product-type=track]` or the n-th `ul[role=list] > li`. If a click starts nothing, the bridge clicks again after 2.5 s, up to 6 times.
  - A widget that doesn't report ends (a bridge that never answered) ends the track when the clock passes its length.
  - **Preload and crossfade** ([#1084](https://github.com/majkinetor/musicbrainz-userscripts/issues/1084)), for every source (`PLY_PRE`). After 3 seconds of play, `plyPreload` puts the next track's embed in a hidden second iframe (`.ply-nx`), paused: YouTube with `autoplay=0`, Deezer with `autoplay=false`, and the bridge's sources armed at volume 0, asked once a second until the bridge answers. A preloaded Spotify widget is ready on its `ready` message and gets its `toggle` at the swap, and its `playback_update` gives the fade its clock (a 30 s preview, not the track's length). Its first message marks it ready. The Internet Archive's next file is found first, then buffers in its own blank frame. SoundCloud's preload starts with `auto_play=false`, and its `ready` goes to the preload, so the swap subscribes to its events and plays it. A SoundCloud widget that starts pauses every other SoundCloud widget, so `plyFadeCheck` skips the fade from one SoundCloud track into another, and the next one starts when the old one ends. `ply.nx` holds it with the queue index it was made for, and `plyGo` uses it only when that index, track and source still match. Otherwise it is removed, so a queue, shuffle or repeat change discards it. Shuffle keeps its next pick in `ply.nxShuf`, so the preload and the real step agree.
  - `plyFadeCheck` starts the fade when the time left is at most `playerFade` seconds and the track lasts at least three times that. The time left comes from the widget's own position (`ply.pos`, from YouTube's `infoDelivery` or the bridge), else from the clock. The old frame becomes `.ply-old`, the new one plays at volume 0, and `plyFadeRun` moves both volumes in 100 ms steps, then removes the old frame. Pause stops the fade. With fade 0, the preloaded frame swaps in when the old one ends. The fade timers can sleep on a locked phone.
  - **The queue** contains playable release tracks and standalone recordings. A track's sources are in the order of the *Sources* setting (`playerSrc`, `playerSrcOff`), through `plyRanked`, not the tracklist's link order. `plyPick` ranks them again at each pick, so a changed order applies to a loaded queue. A source chosen in the player stays preferred for the next tracks. GM `playerQueue` keeps the last queue and current index for the palette's Toggle player command; the tab's session copy also keeps the playback position. Appending to a window player is sent to its owner over BroadcastChannel.
- **Listens**: `POST api.listenbrainz.org/1/submit-listens` with `Authorization: Token …`. `playing_now` goes when a track starts. `single` goes when the track has played half its length or 4 minutes, whichever is shorter. A clock ticking once a second counts the time, and stops while the widget says it's paused. The listen carries `recording_mbid`, `release_mbid`, `duration_ms`, `music_service`, `origin_url` and `submission_client`.
- **The token** is kept in GM storage under `lbToken`, apart from the settings. It is checked with `validate-token` when it changes.
- **Loves and hates**: `lbFeedback` reads all of the user's feedback in one `GET feedback/user/<name>/get-feedback?count=1000` (newest first, both scores; it pages on only past 1000), the first time the player draws, then keeps it in `LB_FB` for ten minutes; nothing waits for it, and until it answers every track counts as unmarked. A love, hate or take-back is `POST feedback/recording-feedback` with score 1, -1 or 0: the marks change at once and go back if ListenBrainz refuses, and a `lbfb` message on the player's channel brings the other tabs and the window along. *Only loved* / *Skip hated* (`playerLoved`, `playerHated`) are read from the saved settings at each step (`plyOkFn`), as shuffle is, so a switch in a tab reaches the window; they filter `plyNextIdx`, `plyStep`, shuffle's picks and a new release queue's first track, never a track the user picks. *Play your loved tracks* (`plyLovedPlay`) rereads the feedback and builds the whole queue at once from `POST metadata/recording/` with `inc: 'artist release'` in the body (a POST ignores `inc` in the query; 500 MBIDs a request: title, artist, length, release group). Those tracks are `lazy`, without links: ws/2 has no bulk lookup of loose recordings with url-rels (only browses of a collection, release or artist), so `plyResolveRun` looks up just the next track's links (`plyResolve`) while one plays, one gated request a song, and `plyGo` looks one up when it is picked. A track with no playable link becomes `dead` and `plyOkFn` passes over it. Signed in, the links come from the recording collection *ListenBrainz Loves* instead (`lbCollSync`): a browse with url-rels gives 100 a request. It is found by name in `collection?editor=<me>&inc=user-collections` (without `inc` a private one is left out, and each run made another), made through the form if missing, and its MBID kept in GM `lbLovesColl`. Adds and removals are `PUT`/`DELETE /ws/2/collection/<gid>/recordings/<mbid;…>`, which take the site's session, no OAuth; the reads after a write go with the cache bypassed, or they answer from before it. Loves that don't land after the add are looked up: a merged recording's new MBID goes in GM `lbCollAlias`, so the comparison doesn't remove it as a love taken back; a removal of half the collection or more is refused as a likely short answer. The test is `test/player-lb-loves-collection.spec.mjs` (sandbox; test's search index lists recordings its database lacks, so it takes a release's).

## Network usage

All scripts share one gate for MusicBrainz, across tabs: about one ws/2 request a second, and everyone holds when MusicBrainz asks for a wait (only searches, when MusicBrainz refuses searches). Event Horizon adds these rules:

| Request                          | Place                                                                |
| -------------------------------- | -------------------------------------------------------------------- |
| The page being opened            | first: its tab leads, and every other background request waits       |
| Other scripts' scans (PC, IS, …) | wait for a lead to end, then first come, first served                |
| Rechecking a kept answer         | after the page, one at a time, no lead                               |
| Pending edits                    | last: joins the queue after a pause, and only in a visible, idle tab |

For example, open a release while Platform Check is scanning. Requests it has booked still go; the rest wait. The release's parts load, and the lead ends. Platform Check carries on, kept answers are rechecked in between, and the pending edits request joins about 2 seconds later. Move to another page and whatever hasn't started is dropped.

What saves requests:

- **Kept answers**: a page seen before draws from IndexedDB, and only answers over a minute old are asked again ([Kept answers](#kept-answers)). A write voids them.
- **Cover images**: the newest 60 are kept, so CAA's two redirects aren't repeated.
- **Pending edits**: an answer is reused for 5 minutes, and the option turns the request off ([Pending edits](#pending-edits)).
- **A hidden tab** takes no lead and sends no pending edits request.
- **Shared lookups**: scripts inside Event Horizon read its release and release-group lookups instead of their own ([Shared lookups](#shared-lookups)).

## Kept answers

A page loader's requests go through `kept` ([#847](https://github.com/majkinetor/musicbrainz-userscripts/issues/847)): `wsk` for ws/2, `mbTabK` for a MusicBrainz table, and the Wikipedia extract and cover art. Each answer is kept in IndexedDB (`eh-kept`, the 800 last used), and a page seen before draws from it without asking. Once all of a page's parts are in, `kpCheck` asks again, one at a time, for each kept answer it drew from that is over a minute old or older than the tab's last return to view. If one changed, the page redraws whole (`show(key, { quiet: true })`), unless a box in it is being typed in.

- **MusicBrainz's JSON comes with its keys in a different order every time.** `kpCanon` sorts them before an answer is kept or compared; without it every answer looks changed.
- **A write voids what is kept**: a rating, a tag vote or an alias edit calls `kpWrote`, which sets `mbLastWrite` in localStorage, and every entry older than it is a miss, in every tab. The key is shared with SAED ([#938](https://github.com/majkinetor/musicbrainz-userscripts/issues/938)), so an edit made with either drops both scripts' kept answers.
- **The release's front cover is kept as an image** (`keptCover`, the 60 newest), keyed by the image's id. CAA's address redirects twice (to archive.org, then to a mirror) and neither redirect carries a cache header, so the browser repeats both on every draw, about a second, even with the image itself in its cache. Keeping the answer listing the images isn't enough.
- **Not kept**: edits, paging, and anything a write reads back. They go through `ws`, uncached.

## Collections

The entity-type label opens the collection menu. `collectionParse` reads `#sidebar h2.collections` and the following lists up to the next h2: MusicBrainz supplies the translated action labels, collection IDs, numeric entity IDs and type-filtered own/private/collaborative collections. It accepts only same-origin collection add/remove links and the creation link with this entity type's query parameter (`release_group`, not `release-group`).

The native body supplies the initial page's list without a request. Navigation inside Event Horizon reads the entity's native page through `mbnFetch`; a cached list paints first and is refreshed after a minute. GM `collections` keeps the last 80 lists, keyed by origin, signed-in editor and entity path. It never reuses the hidden native body's sidebar for another entity.

Changes POST the native collaborator action with its numeric entity ID and a return path to the entity. The redirected page must show the opposite action before success is reported or the cache is changed. Writes are serialized per entity; navigation does not cancel an in-flight write. Refresh remains available after an error. [`902-collections.spec.mjs`](test/902-collections.spec.mjs) creates private collections on the sandbox and reads their actual contents after adding and removing artists, including one reached without reloading.

Import/Export ([#1145](https://github.com/majkinetor/musicbrainz-userscripts/issues/1145)) is a header action of its own (`import-export`, a button, in More by default) that opens `colIo`. `colIoRead` reads every item through ws/2's browse (`<type>?collection=<mbid>`, 100 a request, `inc=artist-credits` for release groups, releases and recordings); a private collection answers 401, and then the collection's own pages are read through `mbTab`, MBID and name only. An empty collection's page names no entity type, so it is asked of ws/2 (`collection/<mbid>`); a private empty one can't be imported into. `colIoParse` takes a JSON array (or `items`) of MBIDs or objects with `mbid`/`id`/`gid`/`url`, or a CSV (comma, semicolon or tab) by its `mbid`/`id`/`gid` column, else each line's first link of the collection's type or bare MBID; links of other types are passed over. The import reads the collection first and adds only what isn't in it, with `PUT /ws/2/collection/<mbid>/<types>/<mbid;…>`, 100 a request, on the site's session. [`collection-import-export.spec.mjs`](test/collection-import-export.spec.mjs) imports into a sandbox collection and checks both exports.

`/collection/create[?<type>=<numeric id>]` is the in-app kind `colnew` (key `colnew/<query>`). `colnewParse` reads MusicBrainz's form for its translated heading, labels, button and the type options, which depend on the entity in the query. The submit POSTs `edit-list.name`, `type_id`, `description` and `public` to the same URL through `mbnFetch` (there is no CSRF token); the URL keeps the query, so MusicBrainz adds the entity too. A redirect to `/collection/<mbid>` is success: the collections cache (memory and GM) is cleared and EH pushes and shows the new collection. Otherwise the returned form's errors are shown. Collaborators are left out (their autocomplete is MusicBrainz's React). [`collection-create.spec.mjs`](test/collection-create.spec.mjs) starts from the collections menu and checks that the tab never reloads.

`/collection/<mbid>/own_collection/edit` is the in-app kind `coledit` (key `coledit/<mbid>`): the same form as `colnew`, with `data.gid` set. `colnewVals` reads the current values from the page's JSON blob (`form.field`), the only place that holds the collaborators, since React draws that field; the inputs are the fallback. The submit POSTs every kept collaborator as `edit-list.collaborators.N.id` and `.name`: MusicBrainz removes one left out, and adds one only with its editor ID. Adding is not offered, as finding an ID needs `/ws/js/editor`, a new MusicBrainz request. [`collection-edit.spec.mjs`](test/collection-edit.spec.mjs) renames a collection, then removes its collaborator, without reloading, and opens the edit page directly.

### Collection markers

The markers ([#1182](https://github.com/majkinetor/musicbrainz-userscripts/issues/1182)) read GM `collIndexCache`, this device's index: `{ cols: { <collection gid>: { name, ent, n, at, ids, rg?, t? } }, at, chk }`. `rg` and `t` map a release collection's releases to their release group and title. The key ends in `Cache`, so String Theory's sync policy leaves it out; `S.collOff` (the collections left out), `S.collMarks` and `S.collRg` are in `view`, which syncs.

`cxRefresh` runs on each page load, at most once a minute (`chk`): one `mbnFetch` of `/user/<you>/collections`, parsed by `collsParse`/`clItems`. A collection is reloaded when its count or type changed or its `at` is a week old, so a build cut short by leaving the page resumes on the next; **Rebuild** reloads them all. `cxLoad` browses ws/2 (`<type>?collection=<gid>&limit=100`, `inc=release-groups` for releases); a private collection answers 401, so it reads the collection's pages through `mbTab`, and its releases' groups through ws/2's search, 25 `reid:` at a time. An empty collections list never wipes the index. Nothing runs with the setting off.

`cxScan` marks plain same-origin entity links (no query, no image inside, not the page's own entity) with a `span.eh-cmw` after the link, rewritten only when its HTML changes; a debounced MutationObserver rescans when links are added or a marker is removed. `collectionChange` calls `cxNote`, so an add or remove made through Event Horizon updates the index at once.

## Leading the gate

While a page loads, its tab leads the shared request gate (`mbnLead`, [#847](https://github.com/majkinetor/musicbrainz-userscripts/issues/847)): every other background ws/2 request, in any script or tab, waits until the lead ends, so the page the reader asked for isn't queued behind Platform Check's or ISRC Scout's scans. The page's own requests pass `{ lead }` to `mbnFetch` and renew it; it ends once all the page's parts are in, or when the page fails. A lead not renewed lapses after 8 seconds (the gate caps one at 10), so a tab closed mid-load holds no one for long. A hidden tab doesn't lead, and `kpCheck`'s requests don't carry the lead.

## Pending edits

ws/2 says nothing about open edits, so *Show pending changes* reads `editsPending` from `/ws/js/release/<id>?inc=rels+recordings` or `/ws/js/entity/<gid>?inc=rels`: one request per page, repeated after `PD_TTL`. An artist, label or release group takes a second: `/ws/js` has no list of its releases, so `pdAsk` reads the `.mp` links off MusicBrainz's own page for it. `pdPaint` repaints the marks on every `render`, since a render rebuilds the page.

The gate has no priority levels, so `pdAsk` gets last place by waiting. It starts once the page's parts are in, waits 2 seconds, for the tab to be in view and for an idle moment, then takes a background slot with `mbnSlot`, which waits out any lead. Leaving the page cancels it. Later requests can pass it during these waits; a booked slot isn't given up.

Credit marks match by person, so someone with two credits, one pending, has both marked.

## Hexagon animation cost

Ambient layers (`ambientApply`: Tron, Stars, Aurora and Rain) keep their canvas, simulation and elapsed time across page navigation and redraws. A key of effect kind, layer size, pixel ratio and reduced-motion mode guards recreation; parameters and theme colours update in place through `_ehPattern.P`. Removing an effect or disabling EH disposes its loop.

Drift, Tide, Ripple and Lantern are radial or linear masks over the stationary SVG lattice (`.hex-drift`, `.hex-drift2` for two-tone); Twinkle, Ripple, Electricity and Neural draw on a canvas from `HEX_FX`, built on the cached `hexLattice` topology, one rAF loop per layer (`layer._ehPattern`). `--eh-hex-opacity` sets the outlines, `--eh-hex-fx` the effect, `--eh-hex-pace` the CSS durations; `HEX_USES` picks which settings rows a motion takes; the rest are dimmed (`.cr.dim`). The Effects tab's select lists `EFFECTS`, where a new effect gets its entry and its rows. Depth moves the layer by `translateY` and calls `_ehPattern.shift`. Wide drift, Soft tension and Micro tilt are retired and saved values migrate to Drift; a missing `hexFx` is derived from `hexOpacity`. Hidden tabs and reduced motion stop drawing; mode changes and disabling EH dispose the loop before the body is detached.


Effect presets are `{ name, v }` with `v` holding the `FX_KEYS` settings: the user's in `S.named.fx`, shipped ones in `FX_PRESETS` (a key a preset leaves out takes its default), a user's shadowing a shipped one of the same name. `fxPublish` writes their names to the shared key `ehFxPresets` for String Theory's settings. String Theory names a theme's preset on `<html data-st-eh-fx>`; `fxTheme` applies it only when the name differs from `S.fxTheme`, so changes made after it stay until the theme changes.

Keep effects out of animated SVG patterns: changing dash offsets and blur filters inside a repeated pattern repaints and rasterizes large areas continuously.

## Independent background effects

Tron, Stars, Aurora and Rain use `ambientDraw`, a canvas renderer independent of the hexagonal lattice. `AMBIENT` declares each effect's rows, supported values and defaults; `AMBIENT_KEYS` joins both view storage and `FX_KEYS`, so saved presets and String Theory theme presets restore all effect parameters. Older presets default to Hexagons. Each effect has its own `<kind>Opacity`, `<kind>Glow`, `<kind>Colour` and `<kind>Colours` (`FX_OWN`, part of `AMBIENT_KEYS`); Hexagons keeps `hexTwo` and `hexGlow`, and `hexColours`. Settings and presets saved when they shared `ambientOpacity`, `hexGlow` and `hexTwo` are filled in from those by `fxMigrate`, at load and in `fxFull` and `fxImport`. Colour 3 is User: the painters cycle through `p.user`, the stored colours filtered by `ucolOk` (`#rrggbb` only, at most 64); an empty list falls back to the accent, and choosing User seeds it with the theme's two accents. In Hexagons' CSS-only motions User looks like Two-tone. `ambientApply` passes the validated values into the renderer. All colours use stable per-object seeds, avoiding frame-by-frame hue changes. Glow is an extra broad, faint stroke or star halo rather than a canvas blur filter. Speed, counts and Tron trails remain specific to each geometry; hexagonal Depth relies on a repeating lattice and is not offered for these backgrounds. `S.hex` remains the overlay's on/off switch for compatibility; `S.effect` selects its geometry.

Tron keeps its simulation on the canvas context: `tronCreate` and `tronStep` choose random turns at junctions and retain a distance-limited trail per rider. `tronHit` sweeps each movement segment against foreign trails (perpendicular, collinear and endpoint crossings), so a fast rider cannot jump over a trail. A collision stops the rider at the first hit, emits a bounded spark burst, fades the dead trail and respawns away from occupied paths. Hidden tabs advance no simulation time; new canvases release the old state. `tronOutlines` is separate from effect opacity. [tron-collisions.spec.mjs](test/tron-collisions.spec.mjs) covers crossings, death, respawning, varied paths and memory bounds.

Aurora adds `auroraStyle` (0: Rays, 1: Velvet curtains, 2: Polar haze, 3: Wide veil) and `auroraDiffuse` (0–100); both join view storage and presets through `AMBIENT`. Missing fields default to Rays and 0%, preserving existing installs and older presets. Diffuse styles use feathered radial volumes; Rays at 0% preserves its unblurred appearance. `auroraLayer` builds two curtain keyframe textures on the live context, capped at 480 × 320 pixels, applying Diffuse only when building them. Each animation frame blends those textures in 24 gently displaced strips and sweeps a brightness mask across them; it does not repaint fog or blur. A change to size, style, palette or geometry rebuilds the textures. The live Aurora canvas uses the same resolution cap and is upscaled by CSS, independently of device pixel ratio. Cached 64 × 64 fog sprites and 8 × 128 ray sprites replace per-frame gradient creation; a maximum of 12 colour/shape entries is kept per context. Aurora paints at most 20 fps while motion time follows the clock; hidden tabs paint nothing. Removing the live canvas releases the cache. Rebuilding hundreds of gradients and blurring/upscaling into a full-resolution canvas every display frame made the page unresponsive, so keep Aurora on the capped surfaces and cached sprites. All styles retain Ribbons, Speed, Height, Folds, Colour and Glow.

Rain (`rainDraw`) keeps its state on the context in `ctx._ehRain`, keyed by size, canvas pixels, theme colours, Colour, the user's colours and Lights; a change rebuilds it, and parameters update in place. `rainLights` paints the scene behind the glass once, a sharp and a fogged blur of soft discs in the theme's tones; Lights (`rainLights`, 0–1) scales their count. `RainGlass` simulates the drops: small beads, and drops that grow, slide once heavy enough, leave trails, merge and wipe the fog. Each drop is the sharp scene drawn flipped and magnified through a circle, under a cached shading sprite (`rainSprite`). The fog is one canvas at the page's pixels: sliding drops erase lines from it and regrowing paints the clean fog faintly over it, so a frame only copies it (a wipe mask composited every frame, or a half-size fog scaled up, cost most of a frame). Still drops live in a cached layer, repainted at most twice a second as they grow; a frame draws only the sliding ones. Beads too small to show the lights skip refraction. `RainFall` draws falling streaks in two depth layers and the lightning. Rain renders at a pixel ratio of at most 1.5 and caps drops at 500 and streaks at 2500; a full-HD frame takes about 2 ms with the GPU (about 11 ms in headless software rendering, down from 28). Rain hides the Glow row; its rows carry their own option labels (`AMBIENT` rows take an optional labels array and tip).

`ambientApply` owns one canvas and one animation loop, cleans up on switching or disabling, and pauses while hidden. Reduced motion draws once (the existing reduced-motion CSS hides the canvas). Theme changes and viewport resizing rebuild it with resolved accent colours and a pixel ratio capped at two. The comparison sampler in [dev/mockups/event_horizon/effects](../../dev/mockups/event_horizon/effects/) embeds the same renderer; update it with renderer changes.

## Declarations setOn can reach

`setOn` runs while the script starts, before the rest of the file has run, so whatever it calls must exist by then. A `let`, `const` or arrow function declared below the call is in its temporal dead zone and throws. Declare such things with `var` and a `function` declaration (as `ehRel` and `ehRelMark` are).

## Keeping the page still

The filter redraws the page on every letter, and every redraw is a chance to move it:

- While typing, the page keeps its tallest height, so a shrinking list doesn't scroll it. Leaving the filter box lets the height go.
- A redraw leaves a shown pinned bar shown, so it doesn't slide out and back in.
- A shown pinned bar takes the new action row at once after a redraw. Left to its observer, the row left the header a frame later, and the page moved 14px on every letter.
- `html{scrollbar-gutter:stable}`: a scrollbar that comes and goes (a section hidden from the contents) would shift the whole page sideways.

## Tests

- The harness's `inject` runs a script the way a userscript manager does, without waiting for the promise its body returns. Platform Check's body is an `async` function that waits for `data-mbu-release` on a page with no sidebar; awaiting it would hang the test.
- A spec that lifts a function out of a script with `functionSource` must define every name the function uses. Platform Check's `pcPageLabels` reads `PC_FOLLOW`.
- [`st-dock.spec.mjs`](test/st-dock.spec.mjs) covers the dock and Platform Check following the release shown: from a release's History to its Overview, and from one release to another through its artist and a release group.
