# String Theory <img src="./icon.svg" align="left" width="46" height="46">

**String Theory** bundles most of this repo's MusicBrainz userscripts into **one userscript**. Each keeps its own settings and behaviour.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/string_theory/string_theory.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/string_theory/string_theory.user.js)
- **[Unified documentation](./DOCS.md)** ([PDF](https://github.com/majkinetor/musicbrainz-userscripts/releases/latest/download/String_Theory.pdf), attached to each release)
- [Changelog](./CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=edit_note_content&conditions.0.operator=includes&conditions.0.args.0=by+majkinetor&conditions.1.field=edit_note_author&conditions.1.operator=%21%3D&conditions.1.name=majkinetor&conditions.1.args.0=1601832&field=Please+choose+a+condition)

> [!IMPORTANT]
> Install String Theory **instead of** the scripts it contains. With both on, one copy runs per page, the higher version; an older copy that starts first keeps that page until the next load. The copies don't share settings.

## Features

- **[What's included](#whats-included)**: the scripts in the bundle.
- **[Dock](#dock)**: one icon for all the launchers.
- **[Theme](#theme)**: light or dark, for MusicBrainz and every script.
- **[Idle appearance](#idle-appearance)**: a theme and effect while the page is idle.
- **[What's new](#whats-new)**: String Theory's icon turns golden when there is news.
- **[Network log](#network-log)**: every request the scripts send, to MusicBrainz and other hosts, to tell its load from ours.
- **[Command palette](#command-palette)**: Ctrl+K lists every command, filtered as you type.
- **[Sync and backup](#sync-and-backup)**: sync devices with Dropbox, Google Drive or your own WebDAV server, save backups there, or export a file.
- **[Storage](#storage)**: what each script keeps in MusicBrainz's browser storage, and a way to clear it.
- **[Automated mode](#automated-mode)**: scripts follow the requested task in worker pages.

## What's included

| Script                                | What it does                                                                |
| ------------------------------------- | --------------------------------------------------------------------------- |
| [Apollo Editor](../apollo_editor)     | A faster release editor that matches artists and recordings                 |
| [Art Station](../art_station)         | Edit cover art and find it online with parallel edits, retried on errors    |
| [Credit Hoarder](../credit_hoarder)   | Import credits from several providers with a review phase                   |
| [Event Horizon](../event_horizon)     | A redesigned, modern MusicBrainz interface with light and dark themes       |
| [Falcon](../falcon)                   | Batch import entity fields from Harmony or by hand                          |
| [First Contact](../first_contact)     | Import a release from a platform's album page                               |
| [Fusion](../fusion)                   | Find and merge duplicate recordings from one window                         |
| [Fuzzy Logic](../fuzzy_logic)         | Vote on genres collected from linked pages, all in one batch                |
| [Group Therapy](../group_therapy)     | Batch operations and various helpers for editing relationships              |
| [ISRC Scout](../isrc_scout)           | Fill in a release's missing ISRCs and streaming links                       |
| [Mammoth](../mammoth)                 | Reusable edit notes on every edit form, and remembered field values         |
| [Mission Control](../mission_control) | One dashboard to find and fix all a release lacks, and consolidate new ones |
| [Platform Check](../platform_check)   | Find and verify a release's links on the online platforms                   |

In edit notes, a script running inside the bundle (not standalone) is marked with `*` (e.g. `Apollo Editor*`).

## Dock

On MusicBrainz, String Theory's icon sits in the corner, and the round buttons of Mission Control, Fusion, Falcon and the rest fold behind it. Click it to unfold them; they stay unfolded until you click it again. Folded, the dock shows only actionable items (the script needs background fetch on for this).

## Theme

String Theory themes MusicBrainz and every bundled script, light or dark, with no other userscript or browser extension.

In String Theory's settings, on the **General** tab, **Mode** picks one of:

- **Light** (default) or **Dark**
- **System**: follows your system's setting
- **Sun**: dark between sunset and sunrise where you are. The browser asks for your location once; if you refuse, your system setting is used.
- **Time**: dark between the hours you enter in **Dark from** and **to**

**Light theme** and **Dark theme** pick which theme each one uses. To add or tweak a theme, see [themes](themes/README.md).

With Event Horizon on and an effect preset saved in its settings, **Light effect** and **Dark effect** pick the preset each theme brings, by name; **No effect** turns the effects off, and **No preset** leaves yours as it is. It is applied each time that theme comes on; what you change in Event Horizon after that stays until the theme changes again. The [theme chooser](#command-palette) picks it too, as you try the themes.

## Idle appearance

Idle is on by default, with a random theme and effect after 5 minutes. In **General → Idle**, turn **Idle** on or off and set **After (minutes)**. **Idle theme** and **Idle effect** choose what appears after that much inactivity, on every MusicBrainz page including the homepage. **Current theme** or **Current effect** keeps that part unchanged; **No effect** hides effects. Effects use Event Horizon's presets and need that script enabled.

The idle theme fades in slowly. Moving the pointer, typing, touching or scrolling fades your normal appearance back quickly. With reduced motion turned on in your system, changes are instant. Idle choices leave your normal settings unchanged.

Idle themes always follow **Mode**: the chosen theme's light or dark version appears as appropriate. **Random** picks a theme or effect each time idle begins; a random theme also follows light/dark changes while idle.

**Show theme info** puts a small see-through pill at the bottom of the page while idle, naming the theme and effect on show in the theme's own colours. **Continuous** picks a new random theme and effect after each further **After (minutes)** of inactivity, never the one on show; only the parts set to **Random** change, so it is greyed out when neither is. Both are on by default.

## What's new

String Theory checks the project's [announcements](https://github.com/majkinetor/musicbrainz-userscripts/discussions/categories/announcements) every hour. While some are unread, its icon is golden, and clicking it opens **What's new** instead of the dock.

The window lists the latest 20 posts and loads older ones as you scroll to the end, each with its script's name and icon. A post shows **stable** when its change is released and **latest** when it isn't yet.

Every announcement is also on the [project site](https://milic.info/musicbrainz-userscripts/news.html), where you can show one script's posts. **All announcements** in the window's footer opens that page.

## Network log

The scripts send their MusicBrainz requests through one shared queue, the gate. It spaces them out across all tabs, and when MusicBrainz answers 503 or 429, every script waits. If a request is asked again while the first one is still on its way, both share one answer (**join** in the log). If two waiting requests differ only in what extra data they ask for, the gate sends one request for both (**merge** in the log). Open **Network log** from the [command palette](#command-palette) to see what goes through it.

The window works like the Activity log. You move it by its title bar, minimize it to that bar, and resize it by its corner. A double-click on the title bar makes it full screen. It stays open, in its place and size, when you reload the page or open another one.

The top line shows the gate now. It says **Idle** when nothing holds it, or **Hold** with the wait after a 503. After it, a chip shows only what is not idle: how many 503s came in a row (**Hot**), how far ahead each queue is booked, and which page holds the lead. Your tab's name is at the right.

The next lines count the requests of the last span, with how often one went out and a small curve of them over time. A bar splits them by result: ok, retried, failed, on the way, and other (shared, cached or cancelled). After the bar come the count of each result, the counts by site and tab, and the count of the whole log.

Under it, the last 60 seconds show as one lane per tab, with the scripts of that tab and this tab first. Each try is a bar: gray while it waits in the gate, then green, yellow (busy, tried again) or red. A red band across all lanes is a hold that MusicBrainz asked for. The **T** button in the title bar writes each request's reason and, under it, its name below its script's icon, in the window and the HUD. Under a group of requests, it lists the first three of their reasons and names, each once. String Theory remembers your choice.

The button after **T** in the title bar puts the log's icon with the launchers. Its count is this tab's latest burst of requests, those that started within 4 seconds of one another, and it stays until the next burst. While requests are on their way the count fades. The mouse on the icon shows the HUD beside it until the mouse leaves both, a click opens the window, and a right click keeps the HUD open.

The mouse wheel on the time line zooms in and out around the pointer, and Shift with the wheel moves it to the left or right. When the time line is zoomed in, you can also drag it to the left or right with the mouse. The button with the left and right arrow swaps the two, and String Theory remembers your choice. The button with the diagonal arrow, in the window and the HUD, or a right click on the time line, shows the whole span again.

The button with the left and right arrow above the table fits each column to its widest cell, and the Request column takes the rest. A right click on it fits the Request column too, and the table then scrolls sideways.

The table lists the requests of every tab, newest first: the script, the request, one square per try, the result, the wait and the rate limit. A click on a row shows its own time line and its steps, and a right click shows or hides the steps of all rows. The lanes stop moving while the mouse is over them, so you can read a tip. The rate limit shows when MusicBrainz sends its headers: `search-shed` means that MusicBrainz refuses searches for every user, not only for you. Then only searches wait, and other requests go on. **Failed** and **Retried** show only those requests, and a second click shows all again. **This tab only** hides the other tabs, **Copy** copies it all as Markdown for an issue, and **Clear** deletes it. Each tab keeps its last 400 events.

## Command palette

Press **Ctrl+K** on any page String Theory runs on and type to filter the commands:

| Category                      | Commands                                                          |
| ----------------------------- | ----------------------------------------------------------------- |
| Settings                      | String Theory's tabs and every script's settings                  |
| Theme                         | the mode, and each light and dark theme                           |
| Open                          | the window of each launcher on the page                           |
| Log                           | the log window of each script on the page, with its errors        |
| Fusion                        | its boards, adding from this page, the open window's buttons      |
| This release, This artist     | the open entity's pages: edit, relationships, cover art and more  |
| Go to                         | linked entities, your pages, the edit queues, the website         |
| Add                           | a new release, artist, label, work and the rest                   |
| Starred, Recent               | Event Horizon's starred entities and the pages you visited last   |
| Dock                          | fold, side, orientation                                           |
| Mission Control               | Barcode Consolidation: consolidate a new release from its barcode |
| ISRC Scout                    | Open ISRC Scout: its window on any page, empty with no release    |
| Search                        | a MusicBrainz search for what you type, see below                 |
| New issue, New issue with log | a new issue about String Theory or one script, see below          |
| String Theory                 | copy versions, docs, reload, What's new, Network log              |

- **Your last input comes back** selected when you open the palette again: type to replace it.
- **Theme commands show as you move over them** with the arrows; **Enter** keeps one, **Esc** goes back to yours.
- **Theme chooser** opens a slim bar at the bottom of the page instead: **←** **→** show each light and dark theme on the whole page, **All** switches to **Light** or **Dark** only, and with Event Horizon's effect presets the dropdown beside (or **↑** **↓**) shows the effect the theme brings and changes it (**Current effect** keeps yours, **No effect** shows none; it opens on the preset on show when that has no unsaved changes, else on **Current effect**, so opening changes nothing); stepping to another theme keeps the effect on show, and the pencil beside it opens Event Horizon's Effects tab on that effect, with the chooser still open. The theme's name and each count (**3/40**) step too: a click to the next, a right-click to the previous. **Keep** (**Enter**) saves both, **✕** (**Esc**) goes back to yours.
- **Ctrl+Alt+T** opens the theme chooser and **Ctrl+Alt+N** the Network log without the palette. Both work while the palette hotkey is on, and the palette shows them beside those two commands.
- **Pin** a command with **Alt+P** or its ☆: pinned commands come first, then the ones you used last.
- **Reorder pins** by dragging one up or down, or with **Alt+↑** / **Alt+↓** on the selected pin.
- **Your own hotkey** for a command: click the keyboard beside its ☆, then press the keys, with Ctrl, Alt or Meta. It then runs that command on any page that has it, without the palette, and shows beside it in the list. A right-click on the keyboard removes it, **Esc** while you set it keeps it as it was. A key another command has asks first, and pressing it again moves it. Event Horizon's commands show its own keys, and setting one there changes it in Event Horizon, where a single key works too. Event Horizon's **Ctrl+/** sets the palette's hotkey and yours as well. Commands made from the page or your history (linked entities, starred and recent pages, searches, logs) take none.
- **Search**: `search work blue` or `work blue` is _Search Work: blue_; `search` alone lists the types.
- **New issue** puts the script's name in the title and the versions in the report; _with log_ adds that script's log of this page, or one of its last 10 kept logs.
- The words you type can be in any order and abbreviated: `rel cov` finds _This release: Cover art_.

## Sync and backup

Open String Theory's settings → **Sync**, choose **Provider**, and connect. Use the same provider and account on each device. Switching providers keeps their connections and sync history separate.

**Dropbox** and **Google Drive** open their sign-in in a new tab, return to MusicBrainz and finish the connection automatically. Both support the sync actions and automatic sync, and stay connected until you disconnect or revoke access.

**WebDAV** works with Nextcloud, ownCloud, a NAS or any WebDAV server. Enter the folder's address, your user name and password, then **Connect**; a missing folder is created. The address must start with `https://`. On Nextcloud and ownCloud, use an app password: the folder address is shown under _Files_ → _Settings_ → _WebDAV_, with a folder name added at the end. **Reconnect** shows the form again to change them. The password is saved in the userscript manager and, like other credentials, included in sync and backups.

| Action   | What it does                                             |
| -------- | -------------------------------------------------------- |
| Sync now | Merges this device with the provider                     |
| Push     | Replaces the provider's portable data with this device's |
| Pull     | Replaces this device's portable data from the provider   |

Independent changes are combined; when both devices change the same value, **On conflict** chooses which one wins. Star additions and removals are merged separately.

On the first sync with existing data, stars from both sides are combined and conflicting settings use **On conflict**. An absent star only counts as a removal after a previous sync.

Credentials, stars, saved notes, remembered field values, named filters and normal preferences are included. Caches, logs, recent activity, temporary work, local paths and device layout stay local, including page width, columns, window state and location coordinates.

**Save backup** saves a separate, dated snapshot at the selected provider. **Browse** lists them, newest first, with dates and sizes. Select a backup, then use **Apply** in the header. Point at a backup to show its **Download** and **Delete** buttons. **Download** saves the backup as a JSON file that **Import** reads. **Apply** merges it into your settings, keeping a recovery copy, just like **Import**. Pages show the new settings when you reload them. Backup values win shared settings; stars are combined.

**Disconnect** stops automatic sync and removes this device's selected connection; remote data remains. Google Drive saves files in a **String Theory** folder, including sync history. WebDAV saves `string-theory.json` in the folder you entered and backups in its `backups` folder.

## Storage

The browser gives MusicBrainz about 10 MB of storage, shared by every script, MusicBrainz itself and other extensions. When it is full, scripts cannot save. Platform Check, for example, cannot keep a scan or add its links.

Open String Theory's settings → **About** → **Storage** to see how full it is. **Back** returns to About. **By script** shows each script's share, with **Clear cache** where the script keeps a cache: it fills again when the script needs it. Entries of other scripts show under their author when String Theory knows it, under _MusicBrainz_ for the site's own, and else under _Other scripts_. These rows have **Delete**, which removes all their entries. A userscript manager does not remove a script's entries when you uninstall the script, so they can stay after the script is gone. **Largest entries** lists the biggest single entries, with **Delete**. **Delete all** removes every entry, the settings that scripts keep there included. Each of these buttons asks for a second click. **Copy as Markdown** copies the totals and every entry, with its size but not its value, to paste into an issue.

## Settings

Right-click String Theory's icon to open its settings, or any dock icon for that script's own. About shows each script's installed, latest and stable version.

| Setting          | Default           | What it does                                                                                                                              |
| ---------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Idle             | On                | Enables the idle appearance                                                                                                               |
| After (minutes)  | 5                 | Inactivity before the idle appearance, from 1 minute to 1 day                                                                             |
| Idle theme       | Random            | Theme shown while idle                                                                                                                    |
| Idle effect      | Random            | Event Horizon effect shown while idle                                                                                                     |
| Show theme info  | On                | Names the idle theme and effect at the bottom of the page                                                                                 |
| Continuous       | On                | Picks a new random theme and effect after each further idle period                                                                        |
| Side             | Right             | The launchers' side of the page                                                                                                           |
| Orientation      | Column            | A column, or a row along the bottom edge                                                                                                  |
| Size             | 100 %             | The launchers' size, 60 to 160 %                                                                                                          |
| Hover            | None              | While the pointer is over the dock, None, or Shelf: a frosted shelf behind its icons                                                      |
| Counter          | Pill              | How an icon shows its count: Pill, Segmented (to do, held and already there in their own cells) or Bare: the pill's text without the pill |
| Position         | On icon           | The count on the icon's corner, or Beside it: left of a right-side column, right of a left one, above a row                               |
| Launcher order   | Each script's own | Drag the icons to reorder the launchers; the first sits nearest the corner                                                                |
| Palette          | On                | The command palette's hotkey works                                                                                                        |
| Hotkey           | Ctrl+K            | The key that opens the command palette: click it, then press the new one                                                                  |
| Provider         | Dropbox           | Where sync and remote backups are stored                                                                                                  |
| Automatic sync   | Off               | Syncs with the selected provider while MusicBrainz is open                                                                                |
| every            | 30 minutes        | Time between automatic syncs, from 5 minutes to 1 day                                                                                     |
| On conflict      | Use remote value  | Which value wins when both devices change the same setting                                                                                |
| Scripts          | All on            | Turns each bundled script on or off, from the next page load                                                                              |
| Copy as Markdown |                   | Copies versions, scripts and environment, to paste into an issue                                                                          |

- **Right-click a script's icon** in the settings, in the launcher order or in About, to open that script's settings, on any page and even when the script is off. String Theory's settings stay open behind them.
- **A script that is off** doesn't run.
- Every script follows the launcher settings, standalone ones too.
- About checks for updates each time you open it.


## Automated mode

When a script fills a page for you without showing it, as Falcon does in its workers, the suite's scripts do only what they are asked: nothing that would run on its own when the page opens. Apollo skips its auto-match, language and script detection, default Guess case and Search and Replace, duplicate scores and archiving; Mammoth fills in no defaults. Your settings stay as they are.

A page is automated when:

- it is a Falcon worker, or
- its address carries `mbu-auto=0`, in the query or after `#` (`#mbu-auto=0`) where MusicBrainz rejects an unknown parameter. Any other script that opens a page to fill it can add this.

Each script notes it in its log.

## Notes

- **Each MusicBrainz server keeps its own launcher settings**: musicbrainz.org, beta and test are set apart.
- **Launchers without String Theory**: in the browser console (F12) on a MusicBrainz page, run `localStorage.setItem('mbu.cornerFlow', '"row"')` for a row or `localStorage.removeItem('mbu.cornerFlow')` for the column, `localStorage.setItem('mbu.cornerSide', '"left"')` for the left side or `localStorage.removeItem('mbu.cornerSide')` for the right, then reload.
- How the bundle is built is in [DEVELOP.md](DEVELOP.md).
- Provider setup and storage rules are in [DEVELOP → External storage](DEVELOP.md#external-storage).
