# Event Horizon <img src="icon.svg" align="left" width="48">

A clean, modern redesign of MusicBrainz's pages, with themes, automatic light and dark, and a place for the other String Theory scripts.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/event_horizon/event_horizon.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/event_horizon/event_horizon.user.js)
  - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](./CHANGELOG.md)

## Features

- **[The viewer](#the-viewer)** replaces a MusicBrainz page and moves between pages without reloading.
- **[Header menu](#header-menu)**: which actions show, in what order, and which go under More.
- **[Background effects](#background-effects)**: Hexagons, Tron, Stars, Aurora and Rain over the cover, a glow, generated artwork or any picture.
- **Sections**: a page's data in cards you fold, hide and reorder.
- **Starred entities** keeps favourites on the homepage.
- **Collections**: in-place interface to add an entity to your collections or remove it. Right-click a collection in its menu to make it the default for that kind of entity, marked DEFAULT, and a right-click on the collections button adds the entity to it or removes it. The command palette's _Add to or remove from the default collection_ does the same, and takes a key if you give it one. These defaults are apart from the player's.
- **Recently opened** lists the pages you opened last on the homepage.
- **[Tracklist](#tracklist)**: each track's credits and streaming links.
- **[Player](#player)** plays recordings, releases and collections from their streaming links, and can send your listens to ListenBrainz.
- **[Releases and discography](#releases-and-discography)** as a grid or a table, with columns, filters and saved views, and a release group's artwork from all its releases.
- **[Edit search](#edit-search)**: every MusicBrainz condition in compact rows, with saved searches.
- **[URL search](#url-search)** finds links by address and by what they link to.
- **[Tags](#tags)** shows an editor's, an entity's or MusicBrainz's most used tags as bars, a cloud, chips, A–Z or a table.
- **[Edit history](#edit-history)** groups edits and votes on a group at once.
- **[Pending changes](#pending-changes)** marks what has edits open.
- **[Collection markers](#collection-markers)** mark what is in your collections, everywhere on MusicBrainz.
- **[Keyboard shortcuts](#keyboard-shortcuts)** open an entity's pages and drive the player.
- **[Other scripts](#other-scripts)** put their launchers in the header and reuse what Event Horizon already loaded.

## The viewer

On a page Event Horizon can show, its dock button replaces MusicBrainz's page. Links to other such pages open in place. A page you visited before shows at once and updates in the background while the corner icon spins.

- **Pictures**: an artist's or label's from its linked sites; click it for the next, or its source icon for a gallery. **Retry image** asks again when none was found. An area shows its map and flag, a place its Commons image, an event its Event Art Archive front.
- **Covers**: click a cover to view them all full screen in Art Station's gallery. The cover-art and event-art pages hold the same gallery.
- **History** groups edits into bursts; a single edit opens under the release it touches.
- **Account pages** keep MusicBrainz's controls under your profile header. Revoke an application in its row.
- **Relate**, the relationship editor, takes Event Horizon's look, with folding cards.
- **Search**: a type's letter and a space search that type, e.g. `w yesterday` searches works.
- **Logged out**: the corner logo turns grey with an amber dot; click it to log in and come back.
- **Collections**: a public release group, release or recording collection lists each item's links, up to its first 1000 items.
- **Subscribe**: the bell in the header of an artist, label, series or editor subscribes you to it. A filled bell means that you are subscribed. Click it again to unsubscribe. Right-click it to list the subscribers in a menu. A collection keeps its Subscribe link under its name, and a right-click on that link shows the same menu.
- **Recording links**: a work's recordings list each recording's links. So does an artist's Recordings page, for an artist with up to 1000 recordings. MusicBrainz cannot list an area's, an instrument's, a place's or an event's recordings with their links.
- **Collection import and export**: _Import/Export_ in a collection's More menu saves every item to a CSV or JSON file: MBID, name, and the artist, type, date and disambiguation where there are some (a private collection gives MBID and name only). Importing a CSV or JSON file adds what it names: its `mbid` column or field, else each line's MBID or MusicBrainz link. It first says how many are already in the collection, and **Add** adds the rest.
- **Copy menu**: click the entity icon in the header to copy its MBID or "Artist - Title - Year". It also copies, one per line, the MBIDs of what the page has loaded: a release's recordings, or the releases of a release group, artist, label, series or collection, and a collection's recordings. On a label or a release group it copies only the releases the filter shows.
- **Link menu**: right-click a link icon in the header for **Copy link**. With [Apollo Editor](../apollo_editor/README.md#archive-menu)'s _Archive menu on external links_ on, the menu also lists the link's copies on the Wayback Machine. A site with several links lists each one. The links under **+N ended** have the same menu.
- **Pinned header**: once the header scrolls away, a bar keeps the cover, title, artist and actions in reach.

## Header menu

In **Settings → Menu**, drag items to reorder them, show or hide them with the eye, and place each in **Main** or **More**. Turn off an item's **Title** to show only its icon. **Responsive** brings items from More into the main menu while they fit. Other scripts' items are in the same table.

## Background effects

In **Settings → Effects**, add a **Background** and any number of **Effects** over it. Select a badge for its settings; its × removes it. Every effect has **Opacity**, **Glow** and **Colour** (**One tone**, **Two-tone**, **All**, or **User** with your own swatches).

| Background | Settings                                                  |
| ---------- | --------------------------------------------------------- |
| Cover aura | Opacity, Blur, Saturation, Height                         |
| Glow       | Strength, Size, Place                                     |
| Artwork    | Scene (Chillwave, Nebula, Low poly, Bokeh), Shuffle       |
| Image      | a picture's address; Blur, Tone, Fit, Vignette and others |

| Effect   | Settings                                                 |
| -------- | -------------------------------------------------------- |
| Hexagons | Motion, Outlines, Effect, Pace, Trail, How often, Depth  |
| Tron     | Outlines, Grid size, Riders, Speed, Trail length         |
| Stars    | Density, Drift, Depth, Twinkle                           |
| Aurora   | Style, Diffuse, Ribbons, Speed, Height, Folds            |
| Rain     | Amount, Drop size, Sliding, Trails, Fog, Lights and more |

**Preset** saves the whole set by name: **Save** updates it, **+** saves a copy. Built-in presets stay as shipped. **Copy as JSON** and **Import from JSON** share one. With [String Theory](../string_theory/README.md#theme), each theme can bring its own preset.

While you tune, the settings window fades when the mouse leaves it, so you see the page.

> [!NOTE]
> Motion pauses in a hidden tab and respects reduced motion.

## Tracklist

Open a track for its recording and work credits. The icons after a title copy its MBID; Ctrl-click opens it. Streaming platforms show as icons, your favourites first and the rest behind **+N**; a dotted icon has several links, right-click it for the list. When every track of a disc links to a platform, the disc's header shows it, in the tracks' order and gray like them. The icon opens the release's link, else the release group's, else the disc's first track; its tooltip says which.

The header's **Show** menu picks the columns: **Artist** shows by itself on a Various Artists release, **Tags** adds each recording's genres and tags.

## Player

The player is on unless **Enable player** is turned off in the settings. The play button on a track number plays that recording; **Play** in the tracklist's header plays the release; right-click either to add to the queue. On a recording or release collection, **Play** queues the collection.

It plays from the sources in [Player sources](#player-sources). When a track has links to several of them, **Sources** in the settings decides which one plays: drag a source to move it, click it to turn it off. The tracklist's link order does not matter. The next track loads ahead, and **Crossfade** blends the two tracks, except from one SoundCloud track into another.

A source that doesn't play a track is skipped: a Bandcamp track without audio, a video that is blocked in your country or taken down, a widget that stays silent for 20 seconds (40 in a background tab). The track then plays from its next source, or the player goes on to the next track. The next track is tried silently while it loads ahead, so a source that doesn't play it is passed over before its turn; Spotify and SoundCloud are checked only when they play. A skipped source stays skipped until you reload the page.

Click the track name for the queue. Drag a track to move it, or a release heading to move all its tracks. Its head counts the releases and loose recordings: the releases count shows their covers as a grid in place of the tracks, and a cover jumps to its release, drag moves its tracks, right-click removes them; the recordings count jumps to them. Next to the counts it shows the total length and how much of it is left to play. While a collection loads, the head shows how many of its entries are loaded. Right-click Play to cycle repeat; **Shuffle** plays each track once in random order; the wheel winds five seconds.

The bottom bar has the playing track on the left, the controls with the seek bar and the times in the middle, and the volume and the menus on the right. Other scripts' corner buttons move up above it. A phone always has the bottom bar, whatever **Player place** says. There it keeps the cover, the title, the heart, play and next, and the seek line runs along its top edge.

**Full page** makes the player fill the tab: the playing release with a large cover on the left, and the playlist beside it, grouped by release. The playlist keeps the head it has in the menu, with the counts, the lengths, the filter and the share link. Each release heading shows the release's artist and year. Point at a track to see its collect button left of its length, and at a heading for the release's. With [collection markers](#collection-markers) on, the button of every track and release in your collections stays lit, with the number of collections. These buttons work like the collect buttons of the playing track: a click adds the track or release to your default collection, and a right-click lists your collections. To open it, do one of these:

- Click the corner arrows at the right of the bar, or in the playlist's head.
- Click the cover or the title in the bar, or right-click the title where a click opens the playlist.
- On a phone, swipe the bar up.

On a phone, the full page has a top row with the down arrow on the left, and the collect buttons and the source button on the right. Below it come the cover or the video, the title, the seek bar, and the controls: the heart, previous, play, next and shuffle. The playlist follows. The phone has no volume button there, because the phone sets the volume with its own keys. The seek bar and the controls stay at the top while the playlist scrolls. To leave the full page, press **Esc**, click the inward arrows or the down arrow, right-click the title, the seek bar or an empty spot in the top row, swipe down on the controls, or go Back. Back closes only the full page, not the MusicBrainz page. The tab keeps the full page until the tab closes.

On a phone, a tap on a cover never opens it in a new tab, because that happened by accident too often.

With several MusicBrainz tabs open, one plays and the others control it. A play in another tab starts its queue in the tab that plays, so one tab can stay your player. Turn off **Keep sound in its tab** to have the tab you play in take over instead.

The source menu also has:

- **Open in window**: the player moves to a pop-up, so playback survives reloading or closing a tab. **Back to tab** returns it. The window is always the full page: the wide layout when it is wide, the phone layout when it is narrow. Its title names the playing track, so it is easy to find among the browser's windows.
- **Load collection** and **Save playlist as collection**.
- **Recent playlists…**: the last five queues. Each is named after its first release as "artist - title", or its first recording when it has no release. "+N" counts the other releases and recordings in it.

**Send listens to ListenBrainz** scrobbles what plays, after half a track or four minutes. **Get token** opens ListenBrainz's settings for the token.

With the token, each track in the queue shows its ListenBrainz heart: red when you love it, grey when you hate it. Click the heart to love a track, right-click to hate it; on a loved or hated track the same click takes it back. The heart beside the playing release does the same. The source menu's **ListenBrainz…** submenu adds:

- **Play your loved tracks**: a new queue of your loved tracks, the newest love first. Signed in to MusicBrainz, your loves are also kept in a recording collection, _ListenBrainz Loves_ (made the first time), and the whole list plays at once from it. Each time you play your loved tracks, loves made or taken back elsewhere are brought over; a love from the player goes there right away. The collection's page shows a cover with a heart and a **Sync with ListenBrainz** link, which brings the loves over without playing them. Signed out, each track's links are looked up when it is next. A track with nothing to play is passed over.
- **Only loved tracks** and **Skip hated tracks**: next, previous and shuffle pass over the other tracks. A track you pick still plays, and a track you hate while it plays is skipped.

The hearts and the two options come from one ListenBrainz request, and play never waits for it.

### Player sources

The player uses a recording's link to each source. For Tidal, Amazon Music and the Internet Archive, a link on the release also plays each track by its place in the release, when the recording has no link of its own. A preview is a short part of the track, which the site plays when you are not signed in to it.

| Source           | Links                       | Plays                                                              | Crossfade           |
| ---------------- | --------------------------- | ------------------------------------------------------------------ | ------------------- |
| Bandcamp         | track                       | the full track, as the track page plays it                         | yes                 |
| YouTube Music    | video                       | the full track                                                     | yes                 |
| Spotify          | track, album                | the full track when signed in, else a 30 s preview                 | yes                 |
| YouTube          | video                       | the full track                                                     | yes                 |
| Apple Music      | song                        | the full track when signed in, else a 90 s preview                 | yes                 |
| Tidal            | track; album on the release | a 30 s preview when signed out                                     | yes                 |
| Deezer           | track, album                | the full track when signed in, else a 30 s preview                 | yes                 |
| Amazon Music     | track; album on the release | a 30 s preview                                                     | yes                 |
| SoundCloud       | track                       | the full track                                                     | not into SoundCloud |
| Internet Archive | file; item on the release   | the file, in the best quality that your browser plays (FLAC first) | yes                 |

The table lists the sources in the default order of **Sources**. 7digital is not a source, because it has no embedded player.

Firefox keeps Spotify's sign-in away from its player on MusicBrainz, so Spotify plays previews though you are signed in. To fix it, choose **Spotify sign-in** in the player menu, sign in or click anything in the window that opens, and close it. The track then starts again in full. Firefox remembers this for about a month.

## Releases and discography

A release group's releases, and an artist's or label's discography, are grouped by type, as a grid or a sortable table. A label's are grouped by release group; **Releases** lists each release instead.

**Columns** picks, orders and names sets of columns. Drag a heading's edge to resize; double-click it to fit.

The funnel filters by title, or by column with `column:value`:

| Filter                         |                                      |
| ------------------------------ | ------------------------------------ |
| `-live`, `-label:x`            | exclude                              |
| `year:2022-2024`, `year:2022-` | a range                              |
| `label:x OR label:y`           | either; terms side by side all match |
| `(a OR b) AND year:2022-`      | group with brackets                  |

The arrow at the end of the box saves a filter by name.

A release group's **Artwork** tab, in its header, reads the cover art of all its releases. With [Art Station](../art_station/README.md#release-sets) it is a gallery of the whole group; without it, a card where each release's booklet has its own row and look-alike images count once. In the table, **Art** shows each release's image count, and the **Has booklet** and **Has PDF** switches filter the releases.

## Edit search

**Search for edits** sits beside **Advanced search** on the homepage. Every MusicBrainz condition is a compact row; type in a choice list to filter it. Name a search and **Save** it; the name field lists saved ones, and **⋯** has **New search**, **Save a copy** and **Delete**.

## URL search

**Search for URLs**, the link icon beside it, finds links by **URL** (`*` for any text: `*bandcamp.com*`), **Linked entity type**, **Relationship type** or **Linked entity MBID**. ↗ opens the site itself.

## Tags

An editor's tags, an entity's tags and MusicBrainz's most used tags show as **Bars**, **Cloud**, **Chips**, **A–Z** or **Table**, with a filter and the **Genres** and **Other** toggles. **Tags**, the tag icon in the homepage search bar, opens the most used ones.

## Edit history

Group edits by **Bursts**, **Day**, **Editor**, **Type**, **Entity**, **Status** or **Notes**. **Entity** puts together the edits on one release, artist, recording and so on, newest first; a release group's edits join its release when the list holds edits on only one of its releases, as an import's do. **Notes** lists every edit note once, newest first, with links to the edits it is on: a note copied over many edits shows one time. A group's **Yes**, **No**, **Abstain** and **None** vote on all its loaded edits you can vote on; more than 20 asks first.

## Pending changes

With **Show pending changes** on, titles, tracks, credits and links with open edits are greyed, as on MusicBrainz.

## Collection markers

A link to something in your collections gets the collection icon with the number of collections; point at it for their names. A cover in a grid, the release's Editions included, gets the same icon in its top right corner. When another release of the same release group is in a collection, the count gets a ring around it, or the icon gets an empty ring when only that other release is collected. The page's header shows the ring on its collections button. The ring's tip names those releases and their collections, under their own heading. Click the ring's icon to open the release, or to choose one when there are several; Ctrl+click opens them all in new tabs.

On your collections page, **Markers** opens a popup: turn the markers on or off, choose which collections are marked (**All collections** selects or unselects every one), see how many items are marked, and **Rebuild** to read every collection again. While the collections are read, the button shows how far along it is. A marked collection carries the icon beside its name in every view.

> [!NOTE]
> Event Horizon keeps a copy of your collections on each device and checks their item counts on each page load, so a change made elsewhere shows within a minute. Every collection is read again once a week (**Read again** in the settings: daily, weekly, monthly or never), a collection whose item count changed at once, and a read cut short by leaving the page picks up on the next one. Which collections are marked syncs with your other settings.

## Keyboard shortcuts

Single keys work on an entity's page, in the viewer or on MusicBrainz's. **Ctrl+/** lists them; click a key there to change it, right-click it to remove it. With [String Theory](../string_theory/README.md), they are also String Theory's _Command palette_ commands, which show and change the same keys, and Ctrl+/ lists the palette's keys in a section of their own, where the palette's hotkey and your own command keys change the same way; the theme chooser's and Network log's keys only show.

| Key             | Does                                                                                                                         |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| O               | the entity's page                                                                                                            |
| E               | Edit                                                                                                                         |
| R               | Edit relationships                                                                                                           |
| C               | Cover art                                                                                                                    |
| H               | Editing history                                                                                                              |
| T               | Tags; in the viewer, edits them in place: Enter adds what you typed, ↓ or Tab takes a suggestion, Enter on an empty box ends |
| D               | Details                                                                                                                      |
| A               | Aliases; in the viewer, edits them in a window                                                                               |
| V               | toggles Event Horizon                                                                                                        |
| Ctrl+H / Ctrl+L | back / forward                                                                                                               |
| S               | search                                                                                                                       |
| P               | play the release, recording or collection                                                                                    |
| Space           | play or pause                                                                                                                |
| ← / →           | 5 seconds back or forward                                                                                                    |
| Ctrl+← / Ctrl+→ | previous or next track                                                                                                       |
| M               | mute or unmute the player                                                                                                    |
| Ctrl+↑ / Ctrl+↓ | louder or quieter, 5 a step                                                                                                  |
| Ctrl+P          | toggle the player                                                                                                            |
| Ctrl+Space      | the playlist: arrows pick, Enter plays                                                                                       |
| Alt+1 / Alt+2   | the playing release / recording in or out of its default collection                                                          |
| Alt+3           | love the playing track on ListenBrainz, or take the love back                                                                |
| U               | your profile                                                                                                                 |
| .               | MusicBrainz's homepage                                                                                                       |
| ,               | settings                                                                                                                     |
| Ctrl+/          | this list                                                                                                                    |

## Other scripts

Compatible scripts show under **More (⋯)** in the header. Inside Event Horizon, ISRC Scout, Platform Check, Fuzzy Logic and Mission Control read the release from what Event Horizon already loaded, so they open sooner.

> [!NOTE]
> Authors: the [menu-item protocol](DEVELOP.md#external-menu-items), the [shared lookups](DEVELOP.md#shared-lookups) and the [coexistence conventions](../../DEVELOP.md#interoperability).

## Settings

Right-click the corner icon.

| Setting                               | Default                                                     |                                                                      |
| ------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------- |
| Release → Info                        | released, labels, barcode, length, links                    | facts beside the cover                                               |
| Release → Under the cover             | Other covers, Rating, Genres                                | what shows under the cover                                           |
| Tracklist → Tracks                    | Alternating colors, Disc platforms, Artist column by itself | shading; platforms in a disc's header; the Artist column per release |
| Platforms → Show                      | off                                                         | **Names** beside icons; **Gray icons**                               |
| Platforms → Icon size                 | 22px                                                        | platform icon size                                                   |
| Platforms → Platforms                 | Spotify, Apple Music, Tidal, Qobuz, Deezer, YouTube Music   | which show, in what order                                            |
| Artist → Artist images                | all sources                                                 | which sources, in what order                                         |
| Annotation → Show annotation on hover | on                                                          | preview a folded annotation                                          |
| General → Page width                  | Wide                                                        | how wide the page grows                                              |
| General → Show pending changes        | off                                                         | [mark open edits](#pending-changes)                                  |
| General → Collection markers          | on                                                          | [mark what you collect](#collection-markers)                         |
| General → Other releases of the group | on                                                          | mark a release group when another of its releases is collected       |
| General → Read again                  | Weekly                                                      | how often every collection is read in full                           |
| General → Keyboard shortcuts          | on                                                          | [the keys](#keyboard-shortcuts)                                      |
| Effects                               | Cover aura                                                  | [background and effects](#background-effects)                        |
| Menu → Show menu titles               | off                                                         | text beside main menu icons                                          |
| Menu → Responsive                     | off                                                         | items from More move up when they fit                                |
| Player → Enable player                | on                                                          | the [player](#player)                                                |
| Player → Player place                 | Bottom bar                                                  | **Bottom bar** or **Top bar**. A phone always has the bottom bar     |
| Player → Show cover                   | on                                                          | the playing track's cover, in the top bar                            |
| Player → Show track number            | off                                                         | the playing track's number on its release                            |
| Player → Left click                   | Replace queue                                               | replace the queue or add to it                                       |
| Player → Keep sound in its tab        | on                                                          | a play in another tab starts in the tab that plays                   |
| Player → Crossfade                    | 5 s                                                         | **Off** for none                                                     |
| Player → Sources                      | as in [Player sources](#player-sources)                     | which plays first; a click turns one off                             |
| Player → Collection playlist limit    | 1000                                                        | most tracks taken from a collection                                  |
| Player → Show ListenBrainz menu       | on                                                          | the ListenBrainz item in the player menu                             |
| Player → Send listens to ListenBrainz | off                                                         | with the **LB token** beside it                                      |

## Shortcuts

| Key         | Where                                               |                      |
| ----------- | --------------------------------------------------- | -------------------- |
| Right-click | corner icon                                         | settings             |
| Right-click | home icon                                           | your profile         |
| Right-click | alias or tag pencil                                 | open its page        |
| Right-click | a card, group or row                                | fold its siblings    |
| Right-click | a platform icon with a dot                          | its links            |
| Right-click | a release or recording icon                         | send it to Picard    |
| Right-click | a play button                                       | add to the queue     |
| Right-click | player Play or Pause                                | cycle repeat         |
| Right-click | the player's title                                  | full page            |
| Right-click | the full page's title, seek bar or top row          | back to the bar      |
| Right-click | the player's source icon, or a platform in its menu | open the track there |
| Right-click | a source icon in the queue                          | open the track there |
| Drag        | a track, release heading or cover in the queue      | move it              |
| Wheel       | player; on the full page, its seek bar              | wind the track       |
| Click       | the entity icon in the header                       | copy menu            |

## Notes

- The log of a page where you voted, added a note or hit an error is kept in this browser; the log window lists the last 10.
- How the player works and what it sends to ListenBrainz: [Player](DEVELOP.md#player). How Event Horizon uses the network: [Network usage](DEVELOP.md#network-usage).
