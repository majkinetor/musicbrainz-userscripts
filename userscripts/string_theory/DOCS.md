# String Theory — Unified Documentation

*Built 2027-01-01 13:34 · [String Theory README ↗](https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/string_theory/README.md)*

## Table of contents

1. [Apollo Editor](#apollo-editor)
2. [Art Station](#art-station)
3. [Credit Hoarder](#credit-hoarder)
4. [Event Horizon](#event-horizon)
5. [Falcon](#falcon)
6. [First Contact](#first-contact)
7. [Fusion](#fusion)
8. [Group Therapy](#group-therapy)
9. [ISRC Scout](#isrc-scout)
10. [Mammoth](#mammoth)
11. [Mission Control](#mission-control)
12. [Fuzzy Logic](#fuzzy-logic)
13. [Platform Check](#platform-check)

---

## Apollo Editor

A faster release editor for MusicBrainz: artists and recordings auto-matched, clean tables for the tracklist and recordings, and tools for everything MusicBrainz's own editor makes slow.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/apollo_editor/apollo_editor.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/apollo_editor/apollo_editor.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../apollo_editor/CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.1.field=edit_note_content&conditions.1.operator=includes&conditions.1.args.0=Apollo+Editor)

<img width="1200" src="../apollo_editor/screenshots/tracklist.png" />

### Features

- **[Release information](#release-information)**: external links in a right column with a dead-link checker, a cover thumbnail, no help bubbles.
- **[Release group editor](#release-group-editor)**: the release group's edit page laid out like Release information.
- **[Entity editors](#entity-editors)**: the edit pages of artists, labels, places, series, works, recordings and events laid out the same way.
- **[Aliases](#aliases)**: every alias of an entity in one table, added, changed and removed together.
- **[Dates](#dates)**: a whole date pasted into a date box, typed straight through, copied from begin to end.
- **[Tracklist](#tracklist)**: an artist table with confidence colours, splitting, reordering and keyboard navigation.
- **[Pinned and recent](#pinned-and-recent)** artists and labels at the top of their pickers.
- **[Recordings](#recordings)**: track and recording side by side, with the differing characters highlighted.
- **[Matching](#matching)**: artists, recordings, the release label, artist and release group matched automatically, and a missing language and script detected.
- **[Tools](#tools)**: a configurable toolbar with the native tools and Apollo's own.
- **[Duplicates](#duplicates)**: a similarity score for each existing release, with a track-by-track comparison.
- **[Annotation editor](#annotation-editor)**: Markdown with a live preview.
- **[Highlighting](#highlighting)**: confusable punctuation, invisible characters and missing spaces made visible.
- **[Archive](#archive)**: the release's links saved on the Internet Archive, and a menu by each external link to its copies there.
- **[Disc IDs from a rip log](#disc-ids-from-a-rip-log)**, computed in the browser.
- **[Clone a release](#clone-a-release)**: a copy of a release in a new Add release.

Each part is optional, and Apollo's corner icon switches to MusicBrainz's own editor and back.

### Release information

<img width="1200" src="../apollo_editor/screenshots/release.png" />

- **External links** sit in a right column, checked for dead links. Right-click a favicon or type to edit it. A link that can be a video has a camera glyph to mark it as one.
- **+** takes several links at once and pulls URLs out of anything pasted, HTML included, dropping duplicates and setting each link's type.
- A **front-cover thumbnail** under the links opens the cover-art page.
- Right-click a date's or label's ✕ to remove all of them.
- **↑** / **↓** move to the field above or below, **←** / **→** to the next one in the row (in a text box, from its start or end). They leave an open suggestion list alone.
- The help bubbles are gone; the badges say what is linked.
- Long drop-downs (**Language**, **Script**, a medium's **Format**, …) open a list filtered as you type: click one, or type on it, then pick with the arrows and Enter. Esc closes it.
- The release **Artist** field is the Tracklist's artist cell, in place of MusicBrainz's box and its Edit popup. One line per artist, with its credited-as name, search, join phrase and match badge. **↵** adds an artist, **⋔** splits a combined name, **⠿** reorders, **✕** removes, and **＋** / **🔗** / **⚠** offer to create the artist or add its link.
- The release **Artist** is [matched](#artist-matching) on load like a track artist, and a confident match is linked. Click an uncertain **LOW** badge to link its candidate.
- The release **Label** is linked on load by its Discogs or platform link when exactly one label has it, else when exactly one label has its name or alias, else when the similar releases on the **Duplicates** tab credit exactly one label of that name. A badge by the field says how (**set**: already on the release, **user**: picked by you); click it to open the label.
- The **Release group** of a new release is selected from MusicBrainz's suggestions under the field when exactly one of them has the release's title (punctuation, spaces and case aside) and artist, and marked **auto**. Pick **Add a new release group** to undo it.
- The **Label** field searches with Apollo's picker, as the artist does: each label shows its aliases, disambiguation, type, label code and years, and an icon that opens it. A pasted MBID or label URL is set at once. **＋** in place of the search icon creates the typed label, with its Discogs or platform link when no label has it yet, and sets it once saved; right-click to create it in a background tab.

### Release group editor

The release group's edit page gets Release information's layout.

- The **Artist** field is the same artist cell, with the same buttons, and an unlinked name is [matched](#artist-matching) on load.
- **Primary type** and **Secondary types** are bars of buttons, in the release editor's Release tab too. Click a primary type to choose it and again to clear it; click secondary types to turn each on or off.
- **Status** in the release editor is a bar too. Right-click a status, primary type or secondary type to make it the default; a dot marks it. A default fills a new release, and an existing one where that field is empty. Right-click it again to clear it. Several secondary types can be defaults at once.
- **External links** sit in a right column with the dead-link checker, and the release group's cover under them.
- The help bubbles are gone, and a changed artist credit adds Apollo's line to the edit note.

### Entity editors

The edit pages of artists, labels, places, works, recordings and events (and their create pages) get the same layout.

- **External links** sit in a right column with the dead-link checker.
- **Name** and **Sort name** show their look-alike and invisible characters, double spaces and leading or trailing spaces on a line under the field.
- **Autofill**: the button in the details heading unfolds a box there and it closes once you paste; paste a Wikidata, Wikipedia, VIAF or ISNI link and the empty fields fill from Wikidata: name, sort name, type, gender, dates, areas, IPI, ISNI, a place's coordinates, and the links Wikidata knows. A field you already filled stays as it is. It replaces [loujine's](https://github.com/loujine/musicbrainz-scripts/wiki) *Add external link* box, which is hidden while Apollo is on.
- A place's map is a card at the end of whichever column is shorter.
- The help bubbles are gone, and Apollo's bar has ✓ Enter edit and ✕ Cancel.

### Aliases

An entity's **Add alias** page becomes a table of all its aliases, so several are added, changed and removed at once.

Long aliases and sort names wrap within their columns as you edit.

An empty Locale shows the alias's recognized language in grey. Press the **文** button beside it to take it, or right-click the button to fill every empty locale. Existing locale choices are kept; short or uncertain names show nothing.

**×** beside a set locale clears it and its primary mark.

- Each line is one alias, in the order they were added, in columns: name, sort name, the locale and the type (both filter as you type), and begin and end dates. Once a locale is picked, a **☆** at the right of its field makes the alias the primary one for that locale (not once the alias has ended). A date is a year, year-month or full date; dots or slashes work too, and a day-first date like 31.12.2020 becomes 2020-12-31. Date fields take only digits and separators. A date that isn't whole when you leave the field, or an end before the begin, is marked in red, with the reason under the table, and nothing is submitted while it is. A search hint has only a name, as on MusicBrainz's form: its other fields are emptied and greyed out, and come back when you pick another type.
- The last line is empty: type a name there to add an alias, and a new empty line follows.
- **Import from:** under the table offers each source the entity links, and **All** for every one of them. The imported names come in as new rows, each with its source's icon, which opens the source; a name already in the table is not added again, and its row gets the icon of each source that has it. Review the rows before **Enter edit**; the edit note includes the source links.
  - **Discogs**, on an artist with a Discogs link: its name variations and aliases, without Discogs' trailing numbers such as `(3)`. Discogs aliases can represent separate MusicBrainz artists, so remove any that do not belong here.
  - **Wikidata**, on an entity with a Wikidata link: its label in each language, with that language as the locale. The label for all languages is added once, without a locale, and a language whose label is that one, or the same as its base language's (British English's as English's), adds nothing.
  - **VIAF**, on an artist with a VIAF or Wikidata link: the name forms of the national libraries (Wikipedia's are left out, Wikidata brings them). *Salole, Dominic* comes in as **Dominic Salole** with *Salole, Dominic* as its sort name; a real name is a legal name, a name with only an initial a search hint. A form whose dates aren't the artist's is skipped.
  - No source adds the entity's own name.
- A new alias's sort name follows its name, the way MusicBrainz guesses it (an artist's alias gets a person's, *Presley, Elvis*), until you type one yourself; **Aa** guesses it again.
- A new row is green, a changed one yellow, and a removed one red; **↺** brings a removed alias back.
- **Enter edit** appears once something has changed and enters one edit per green, yellow or red row. A row that fails turns red underneath, and hovering it shows MusicBrainz's reason.
- The Aliases heading pulses while edits are being submitted.
- New aliases are entered in parallel. Retrying sends only rows that failed.
- **↺** on a changed alias puts it back as it was; on a removed one it keeps the alias.

Elsewhere:

- An entity's **Aliases** tab shows how many aliases it has, and opens the same editor in place of MusicBrainz's list.

### Dates

Everywhere MusicBrainz splits a date into year, month and day boxes: relationship dialogs, entity edit pages, release events.

- **Paste a whole date** into any of the three boxes and Apollo splits it: `2025-02-25`, `2025.2.25`, `25.2.2025`, `25.02.98`, `2025-02`, `02.2025`, `20250225`, `25 February 2025`, `Feb 25th, 2025`. Text around the date and a time after it are ignored; full-width digits work too.
- Month names are read in English and in the language MusicBrainz is shown in.
- A day comes before the month, never after: `03/04/2025` could be either and fills nothing. A two-digit year above 28 is 19xx, any other 20xx.
- Boxes filled turn green for a moment. A paste that isn't one valid date fills nothing and turns the box red.
- **Typing goes on**: a full year box moves on to the month, a full month box to the day, and `-`, `/` or `.` jumps to the next box.
- **Alt+C** copies the date to the other end of its range, begin to end or end to begin. The **×** after a date's boxes clears it. Clearing the last date of a range unticks *This relationship has ended*.

A modifier key, because a bare letter in a date box would be easy to press while typing. Alt+D was not taken: it selects the browser's address bar.

### Tracklist

<img width="1200" src="../apollo_editor/screenshots/tracklist.png" />

**Artists**

- The picker colours each artist by [match confidence](#artist-matching), and shows aliases, disambiguation and a type icon linking to the artist.
- **Change** in the toolbar sets whether an edit applies to one track or to every track with the same credit.
- Ctrl-click a search result to set it on every unresolved track. Paste an MBID or artist URL to resolve it directly.
- **＋** creates an unresolved artist in the background, with sort name, type and its Discogs or platform link filled in.
- On hover: **split** an artist (with a join-phrase picker), remove a split artist, or reorder artists within a credit.
- A credited-as name's hover **×** clears it; right-click to clear every credited-as on the tracklist.
- The **N unresolved** badge jumps to the first unresolved artist.

**Tracks**

- On hover: **Split** and **Aa** (Guess case); left-click for one track, right-click for all.
- **⠿** drags a track within its medium. **⤓** moves a track and everything below it into the data section; **⤒** moves it back. A medium with a disc ID can't have data tracks.
- On hover, the last column has the track's **↺** (revert, when it has changed) and **✕** (remove).
- Changed tracks get a coloured left border; pending changes, splittable tracks and tracks Guess case would change are highlighted.
- Left-click a collapsed medium to expand it, right-click to expand all.
- Pregap and data tracks and disc IDs are supported.

### Pinned and recent

The artist and label pickers remember what you set, so an artist or label you use often is one click away.

- The list starts with a **Recent** header, collapsed until you click it; it stays open or collapsed as you last left it. It holds your pinned artists (or labels) first, then the last 30 you picked.
- Typing filters Recent, and the search's results follow below it.
- A row's pin icon pins or unpins it without setting it. Pinned ones stay until you unpin them.
- Artists and labels each have one list, shared by every field and release.

### Recordings

<img width="1200" src="../apollo_editor/screenshots/recordings.png" />

- Each row shows the track and its recording, a [confidence](#recording-matching) circle, and the characters that differ.
- The picker offers MusicBrainz's suggestions, a search, and the releases each candidate appears on. Paste a recording MBID or URL, or an ISRC: one match is linked at once, several are listed.
- **＋** on hover unlinks a recording, so the track gets a new one; **↺** restores the link the page loaded with.
- Videos have a camera marker before their name.
- Right-click a title or artist cell to copy it to the other side:

| Gesture                  | Copies                                               |
| ------------------------ | ---------------------------------------------------- |
| Right-click              | that cell                                            |
| Ctrl + right-click       | both fields of the row                               |
| Alt + right-click        | that field in every row                              |
| Ctrl + Alt + right-click | both fields in every row                             |
| Right-drag               | every cell it passes over, on the side it started on |

A copy to the recording applies on submit, shown as `→ New` beside the old value struck through; a copy to the track applies at once.

### Matching

**⚡ Match** matches everything still unresolved, or it runs when the page loads (see [Settings](#settings)). The best candidate is applied when it's confident enough; anything uncertain is left for you, as a candidate to confirm.

#### Artist matching

Stages, most confident first:

1. **Discogs or platform link.** Each credited artist, featured ones too, is matched by the release's Discogs link on the MusicBrainz artist (**DISC**), or, imported with [First Contact](../first_contact/README.md), by its page on the platform (**DZ** for Deezer…). A [consolidated](../mission_control/README.md#consolidate-a-new-release) release tries the other platforms' pages in turn.
2. **Release group.** The same track on other releases in the group, with its credited artists. This settles most tracks, compilations included. Badge: **RG**.
3. **Same position on other editions.** The track at the same position on the release group's other editions and on the [duplicates](#duplicates), when that track passes the [recording](#recording-matching) test (similar title and length within tolerance, or a title in another script on a medium that lines up). Its artist is taken if the name matches loosely (spaces, punctuation, quotes, a leading *The* ignored, or 85% similar): *Juan Formel* → *Juan Formell*, *Cedric Im Brooks* → *Cedric “Im” Brooks*. When the editions agree the artist is linked, keeping the seeded credited name. Badge: **POS**. When they disagree nothing is linked, and they head the picker under **On other editions at this position**.
4. **Exact name or alias.** Linked only when exactly one artist has the credited name as its name or an alias, among all of MusicBrainz's matches, not only the first page. Badge: **NAME** or **ALIAS**.
5. **Co-credit.** For a shared name, an artist credited with that name next to an artist already on this release. Exactly one such artist is linked; a tie is offered to pick from. Badge: **CRED**.

Green means matched confidently; a white search box means unresolved, counted by **N unresolved**.

**Match card.** Hover a badge for a card that shows:
- the stage, and whether Apollo linked the artist or you picked it;
- the linked artist, with its disambiguation, type, area and dates;
- the evidence: the Discogs artist or platform page, the release-group track, each other edition and whom it credits (✓ / ✗; one from the duplicate search may be this very release), the alias, the co-credit counts;
- the other candidates;
- when it matched.

| Badge                     | Meaning                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------- |
| **DISC**                  | the Discogs artist credited on the release is linked from this MusicBrainz artist     |
| **DZ**, **SP**, **TD**, … | its page on the platform the release came from is linked from this MusicBrainz artist |
| **RG**                    | another release in the release group credits this artist on the same track            |
| **POS**                   | other editions credit this artist on the track at this position                       |
| **NAME**                  | the only MusicBrainz artist with this name (aliases checked too)                      |
| **ALIAS**                 | the only MusicBrainz artist with this credit as an alias                              |
| **CRED**                  | credited beside an artist already on this release, more often than any namesake       |
| **USER**                  | picked by you                                                                         |
| **SET**                   | linked before Apollo matched: by the release, the seed or the page                    |
| **LOW**                   | uncertain; the card lists what each stage found                                       |

The platform badges: **DZ** Deezer, **SP** Spotify, **TD** Tidal, **AM** Apple Music, **YTM** YouTube Music, **BC** Bandcamp, **BP** Beatport, **QZ** Qobuz, **SC** SoundCloud, **AMZ** Amazon Music, **VO** Volumo, **HD** HDtracks, **AMK** Audiomack, **7D** 7digital, **OTO** Ototoy, **PM** Presto Music.

**Discogs links.** When the Discogs link is known, the type icon offers what's missing: **🔗** creates the artist with the link, or adds the link to the matched artist. **⚠** warns that the link belongs to a different artist, or that the artist links a different Discogs page (often a wrong match). **🔗 N links** in the toolbar counts them and steps through them.

**Platform links.** A release imported with First Contact gets the same offers for each artist's platform page.

> [!NOTE]
> If a badge is ever lost when Apollo rebuilds its table (the artist stays linked, shown as *set*), a toast offers **Copy log** for a bug report.

#### Recording matching

**ISRC first.** On a release imported with [First Contact](../first_contact/README.md) from a platform that gives ISRCs (Deezer, Apple Music, Tidal, Beatport, …), the release's ISRCs are looked up first. A recording that is the only one with that ISRC, and agrees with the track on title and artist, is linked ahead of every other candidate. When several recordings share the ISRC, or the one that has it differs from the track, they are only offered: the picker lists them on top with an **ISRC** badge.

Then the release group's recordings are matched by title, artist and length, and the other tracks looked up one by one. When a title is worded differently (*Part 1* / *Pt. 1*), the same position on other editions, and then on releases of the same title and artist in other groups, is used if the title is similar and the length agrees. A title in another script (*Kalimba Night* for *カリンバナイト*) can't be compared, so its position is used when that edition's whole medium lines up: as many tracks, and every length within the tolerance.

A track still unset at the end gets the picker's own search (title, artist and length). Its result is linked when it is the only hit, by the track's artist, and clears the cutoff.

| Colour | Confidence |                                               |
| :----: | ---------- | --------------------------------------------- |
|   🔵    | Exact      | every field the same                          |
|   🟢    | Tolerance  | within the [tolerances](#settings)            |
|   🟡    | Near       | one field differs, or lengths 3–15 s apart    |
|   🟠    | Low        | two fields differ, or lengths over 15 s apart |
|   🔴    | Very low   | all three differ, lengths over 10 s apart     |

**Cutoff** in the toolbar sets the lowest confidence that's linked. *Credited as* doesn't affect matching.

**Only a shared artist links.** A recording is linked only when it shares an artist with the track: the same artist, or one name inside the other (*Glenn Miller* and *Glenn Miller and His Orchestra*). A same-titled song by someone else stays unset, whatever the cutoff, and the status line counts it as *different artist, left for you*. In the picker it's marked 🔴.

#### Language and script

When the release has no **Language** or **Script**, Apollo fills them in from the release and track titles, and marks the field **auto**. Bracketed parts such as *(Live)* or *[Remastered]* and anything after *feat.* are left out.

- **Script**: the one that more than 70% of the letters are written in. Kana makes it *Japanese* and Hangul *Korean*. When no script reaches 70%, as with parallel titles like *Laula Mulle Laulu = Обійми*, it's *[Multiple scripts]*.
- **Language**: [lande](https://github.com/fabiospampinato/lande), the detector Harmony uses, reads each script's words on their own and needs three titles or more and 80% confidence. When the titles mix Latin with another script, that script's language is used, since the Latin is usually its translation or transliteration. When lande isn't sure, a script that implies its language names one: Japanese, Korean, Greek, Hebrew, Thai, Armenian or Georgian.

Every language and script found is listed at the top of the field's list under **Detected by Apollo**, most likely first, with *[Multiple languages]* or *[Multiple scripts]* to pick them all.

A field that a seed or you already set is never touched. Apollo keeps updating its guess while you type titles, until you change the field yourself. Hover **auto** to see how the guess was made.

### Tools

<img width="1200" src="../apollo_editor/screenshots/tools.png" />

The toolbar holds the tools you choose; the rest are in **Tools ▾**, with **Customize…** to pick, reorder and show each tool as icon, text or both. Right-click a tool's name to fold its settings into a hover flyout.

| Tool                                                    |                                                                                                                                   |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Track parser, Swap, Reset #, Guess feat.                | MusicBrainz's own                                                                                                                 |
| [Guess case](#guess-case)                               | MusicBrainz's capitalisation, with more languages                                                                                 |
| [Search and Replace](#search-and-replace)               | replace text in titles, with saved patterns                                                                                       |
| [Pattern parser](#pattern-parser)                       | a tracklist from text, by a pattern                                                                                               |
| [Length parser](#length-parser)                         | track lengths from any text or page                                                                                               |
| [Scribe](#scribe)                                       | the whole release as one Markdown text, edited and applied                                                                        |
| [Merge mediums, Split medium](#merge-and-split-mediums) | restructure the mediums, keeping the recordings                                                                                   |
| Resize columns                                          | Fit, Centered or Default widths                                                                                                   |
| Guess punctuation                                       | kellnerd's [guess-unicode-punctuation](https://github.com/kellnerd/musicbrainz-scripts#guess-unicode-punctuation), when installed |
| **↺ Revert all**, **✕ Clear all** (under ▾)             | back to the loaded page, or empty                                                                                                 |

#### Guess case

MusicBrainz's capitalisation, with more languages and rules. MusicBrainz's own guess-case buttons give the same guess.

- **Guess case** in the toolbar does every track.
- A track's **Aa** on hover shows its guess; a click applies it, a right-click does every track.
- The options sit beside **Guess case**, or open with a right-click on the release title's **Aa**.

The mode list has three groups. **○** by a Guess or Language mode makes it the **default** (**◉**): it runs on every track when the tracklist first opens, before the default [Search and Replace](#search-and-replace).

| Guess    | Capitals                                                                      |
| -------- | ----------------------------------------------------------------------------- |
| Auto     | the release language's mode; English with no language, Sentence for any other |
| Sentence | only the first word                                                           |

Auto also looks at each title:

- A title mostly in Cyrillic, Greek or Armenian gets Sentence.
- A title of three words or more gets its own language's mode when Apollo is sure of it, so a French title on an English release gets French. A shorter one keeps the release's mode: one or two words are too few to tell a language by.
- A title split by the **Separator** has its parts guessed apart: *love story / история любви* → *Love Story / История любви*.

| Language                     | Capitals                                                                      |
| ---------------------------- | ----------------------------------------------------------------------------- |
| English                      | every word but small ones: *The Sound of Silence*; keys as *in C-sharp minor* |
| Turkish                      | as English, with Turkish small words and *İ*/*ı*                              |
| French                       | Sentence, with French spacing: *Où es-tu ?*                                   |
| Spanish, Italian, Portuguese | Sentence                                                                      |
| Dutch                        | Sentence, *IJ* as one capital: *IJsland*                                      |

| Casing    | Capitals     |
| --------- | ------------ |
| lowercase | none         |
| UPPERCASE | every letter |

A casing changes the letters without guessing, takes none of the options, and can't be the default.

| Option    | Default | What it does                                                         |
| --------- | ------- | -------------------------------------------------------------------- |
| ABC       | on      | keeps capitals: *ABBA*, *KoRn*                                       |
| IV        | off     | *part ii* → *Part II*                                                |
| Separator | `/`     | in Auto, splits a title into parts guessed apart; empty never splits |

Every Guess and Language mode also lowercases version words in brackets: *official music video*, *slowed + reverb*, *sped up*, *bootleg*, *mashup*.

#### Search and Replace

<img width="600" src="../apollo_editor/screenshots/search.png" />

Replaces text in track titles, and in the [Scribe](#scribe) text. **★** saves patterns under a name; the last five are kept as history. **⛓** puts patterns in a **chain** run in order; **◉** marks one pattern or chain as the default, applied when the tracklist first opens. **Import / Export** is the whole set as JSON.

#### Pattern parser

<img src="../apollo_editor/screenshots/pattern_parser.png" />

Fills a medium from pasted text, by a pattern. It opens with the current tracklist, so it also bulk-edits. On a new release with an empty tracklist it opens by itself on the Tracklist tab, in place of MusicBrainz's track parser.

| Token |              | Token |                               |
| ----- | ------------ | ----- | ----------------------------- |
| `#`   | track number | `M`   | medium                        |
| `T`   | title        | `-`   | separator: any of `- – — / :` |
| `A`   | artist       | `_`   | skip the rest                 |
| `L`   | length       |       |                               |

Anything else is literal and whitespace is elastic. A capital is a token only standing alone; `$T` forces one. Fields split at the first separator; **split: last** splits at the last. Examples: `#. T`, `# A - T (L)`, `# A - T (_`.

For fixed-width text a token takes a range: `T[6-]`, `T[6-20]`, `T[-5]`, `T[~3-]` (last 3), or `[from:to]` up to a character, such as `#[1:.]` or `L[(:)]`. `~` before a character means its last occurrence: `L[~(:)]`.

Each line's dot shows whether it matched (amber: by its own pattern). Edit a row's raw text in place, give it its own pattern, or bind a selected part of it to a field. **🔒 Freeze matched** keeps the current pattern on the rows it matches, so you can change it for the rest. **Apply** writes the pattern's fields and sizes the medium to the non-empty lines; its ▾ applies one field and keeps the track count.

Linked artists are kept. The artist text is split on the names the release already links: a known name keeps its artist and the text between names is the join phrase, so `Pépé Kallé & Empire Bakuba` keeps both links after you change `et` to `&`. A new name stays plain text. In the preview, a linked name shows the person icon and green.

**links: on** writes the artists as Markdown links, like [Scribe](../scribe/RELEASE_MD_SPEC.md): `[Name]` in the line and its link at the foot. A link line is no track, and it is read whatever the toggle says, so you can paste a tracklist with links. A `[Name]` with no link line is a new artist, as plain text. An artist that is not on the release is loaded when you apply.

The box then opens with the medium's heading, also as in Scribe: `### Medium 1 — Vinyl — Side A` is the format, then the title. The format is a name from MusicBrainz's format list. If the first part is not a format, all of it is the title. **Apply** sets the medium's format and title from the heading. A heading is no track.

```
### Medium 1 — Vinyl
1. Article 15 beta libanga - [Pépé Kallé] et [l'Empire Bakuba] (10:00)



```

#### Length parser

<img width="600" src="../apollo_editor/screenshots/len_parser.png" />

Reads every duration (`5:50`, `1′23″`, `1:02:03`) out of text and ignores the rest. The source is typed or pasted text, the clipboard, a page linked on the release (one favicon each), or a link pasted with **Ctrl+V**; a fetched page's URL goes into the edit note.

The lengths line up with the tracks by order: **✕** removes a row, **+** inserts one, click a value to edit it. An invalid time blocks **Apply**; an empty row leaves that track's length alone. On a release with several mediums, pick the medium in the header.

#### Merge and split mediums

<img width="900" src="../apollo_editor/screenshots/merge_mediums.png" />

- **Merge mediums**: the ticked mediums go into the first of them, in order; the others are removed.
- **Split medium**: the chosen track and the ones after it become a new medium after it, in the same format.

Titles, lengths, credits and recordings are kept and tracks are renumbered. A medium with a disc ID is refused.

> [!NOTE]
> MusicBrainz records this as an *Edit medium* plus a *Remove medium* per merged-away medium, or an *Add medium* for a split. The moved tracks get new track MBIDs. Without auto-edit rights, *Remove medium* waits for votes, so the old mediums show beside the merged one until then.

#### Scribe

Opens the whole release as one Markdown text, in [Scribe's format](../scribe/RELEASE_MD_SPEC.md): release information, events, labels, the annotation, external links and the tracklist, with each artist, label and recording linked. Edit it, or paste a whole release in its place, and **Apply** sets what changed. The annotation is Markdown, as in the [annotation editor](#annotation-editor), and goes back as MusicBrainz's markup.

- The changes are listed beside the text, each with a tick box; an unticked one is left as it is. A value MusicBrainz doesn't know is listed as left as it is.
- The undo arrow on a change takes it back in the text, and only that change.
- A track line more or less adds or removes a track, and a medium more or less adds or removes it. A line moved with its `→ [Recording]` link moves its track. A medium with a disc ID keeps its tracks.
- The number in a medium's heading is its place on the release: paste `### Medium 13` to add medium 13, change the number to move a medium. Gaps are kept. A number used twice: the added medium gets the next free one.
- A link the text adds is added; one it leaves out stays.
- **Preview** shows the text rendered, the changed lines marked. **Delimiters ▾** inserts ` — ` (before the artists) or ` → ` (before the recording) at the cursor; `--` and `->` read the same.
- The search box in the header is [Search and Replace](#search-and-replace) over the text, with the same saved patterns, chains and history. It highlights the matches as you type, and **Replace** (or Enter) replaces them all.
- **Copy** copies the text; **Reset** reads the release again in place of your edits.
- Ctrl+Z in the text takes back a Replace, an undo or a Reset.
- A heading folds its section: the arrow beside it, or Ctrl+Shift+[ at the cursor (Ctrl+Shift+] opens it). A click on the folded lines opens them too. Right-click the arrow to fold or unfold the sections beside it along with it.

Apply adds a line to the edit note saying which fields Scribe set.

#### Other scripts' tools

Apollo lists a button another userscript adds to the page like one of its own, on the bar or in **Tools ▾**. How a script offers its button is in [DEVELOP.md](../apollo_editor/DEVELOP.md#other-scripts-tools).

### Duplicates

<img width="1200" src="../apollo_editor/screenshots/duplicates.png" />

On the Add release *Duplicates* tab, a **Similarity** score for each existing release, from the titles, the artist and the track count. Click a score for a track-by-track comparison. Once artists are matched, the *Seeded* artists there are links, and the unmatched ones are underlined in amber.

Right-click a *Seeded* title or artist to take the existing release's one, with its linked artists. The gestures are the [Recordings](#recordings) tab's: Ctrl for both fields of the row, Alt for that field in every row, Ctrl+Alt for both in every row, a right-drag for every cell it passes over.

### Annotation editor

<img width="1200" src="../apollo_editor/screenshots/annotation.png" />

Edits the annotation as Markdown, in the release editor and on every entity's *Edit annotation* page. The toolbar has **Preview** (side by side, live), **Clear**, **Markup** (Markdown or MusicBrainz's own), **Help**, **Maximize** and **History**, which shows earlier versions and loads one back.

- An unnamed MusicBrainz link gets the entity's name.
- Enter continues a list; Tab on a selection makes a list and cycles bullets and numbers; Shift+Tab removes it.
- Links, emphasis, headings, nested lists, code blocks and rules convert both ways.

### Highlighting

With *Enable detailed highlighting* on:

- the differing characters of a title or artist are marked, and a length gap is shaded by its size. A different artist is boxed whole; a *credited as* difference on the same artist marks only its characters;
- confusable characters (`'` `’` `"` `-` `–` `—`) are enlarged, and invisible ones (no-break, zero-width, tab) are drawn, with their Unicode name in the tooltip;
- a join phrase missing a space shows `␣`, and a missing join phrase `␣?␣`.

<img src="../apollo_editor/screenshots/tracklist-dark.png" />

Apollo follows a dark MusicBrainz theme, such as kellnerd's [userstyle](https://github.com/kellnerd/userstyles#musicbrainz).

### Archive

At **Enter edit**, Apollo has the Internet Archive's Wayback Machine save every external link of the release, so anyone can later check what the pages showed; the [archive menu](#archive-menu) by each link opens its copies.

- Only the release's own links are saved, not the links an edit note mentions.
- Some sites refuse the Internet Archive; for Discogs, its release data is saved instead.
- Every edit saves them again. A page the Internet Archive saved a moment ago isn't saved twice.
- The edit doesn't wait for the saves.
- Links on MusicBrainz and the Internet Archive aren't saved, nor what [First Contact](../first_contact/README.md#archive) already archives for its import.
- Anonymous saves are limited, so some are refused on a release with many links. With your [archive.org keys](../first_contact/README.md#archiveorg-keys), shared with First Contact, the limit is much higher and each save takes a screenshot.

#### Archive menu

On release, release group, artist and label pages, a clock after each sidebar link lists its copies on the Wayback Machine:

| Menu item                  |                                                |
| -------------------------- | ---------------------------------------------- |
| Open the latest snapshot   | the page as last saved                         |
| Open the latest screenshot | its screenshot, when one was taken             |
| All snapshots (calendar)   | every saved copy, by date                      |
| Save it now                | saves the page now, in Save Page Now's own tab |

A Discogs link offers its saved release data. Nothing is sent to archive.org until you pick an item. In [Event Horizon](../event_horizon/README.md#the-viewer), right-click a link icon in the header for the same items.

> [!NOTE]
> Archiving sends the address of every link on the releases you edit to archive.org, and with keys, under your account. Turn **Archive links on the Internet Archive** off in [Settings](#settings) if you don't want that.

### Disc IDs from a rip log

On a release's **Disc IDs** tab, each medium gets a drop zone for a rip log. Apollo computes its disc ID and opens MusicBrainz's attach page, edit note signed, for you to **Enter edit**.

| Program          | Reads                             |
| ---------------- | --------------------------------- |
| EAC, XLD, fre:ac | the TOC table (localised EAC too) |
| whipper          | the `TOC:` block                  |
| dBpoweramp       | `Track N: Ripped LBA x to y`      |
| cyanrip          | `Start LSN` / `End LSN`           |

Like Picard, whose parsers these are, it refuses a partial rip, a non-standard track sequence or an unknown file, and drops a trailing data track. A log whose track count doesn't match the medium asks before continuing.

### Clone a release

Right-click a release's **Edit** tab, or the **Edit** button on [Event Horizon](../event_horizon/README.md), to open a copy of the release in a new tab's Add release. The release itself isn't changed.

- The copy has the release's title, artist, release group, status, packaging, language and script, events, labels and catalog numbers, barcode, links with their types, and every medium with its tracks, track artists and recordings. The edit note says which release it was cloned from.
- Shift+right-click opens the browser's own menu.

### Settings

Right-click Apollo's corner icon.

| Setting                                                       | Default |                                                                                         |
| ------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------- |
| Modify Release information, Tracklist, Recordings, Duplicates | on      | replace that part of the editor                                                         |
| Modify annotations with Markdown                              | on      | the [annotation editor](#annotation-editor)                                             |
| Modify header and footer                                      | on      | a compact step switcher instead of the tabs and footer                                  |
| Zen editing                                                   | on      | hide the site header, title and footer; the title moves into Apollo's bar               |
| Auto confirm release submissions                              | on      | skip the confirmation page when a site seeds a release                                  |
| Whole-date paste in date fields                               | on      | [dates](#dates): paste, type-through, Alt+C and the ×                                   |
| Archive links on the Internet Archive                         | on      | save the release's links at **Enter edit**; see [Archive](#archive)                     |
| Archive menu on external links                                | on      | the [archive menu](#archive-menu) by each link on entity pages                          |
| archive.org keys                                              | none    | your access key and secret, shared with First Contact: higher limits, plus a screenshot |
| Auto-match on start: Tracklist, Recordings                    | on      | match on load                                                                           |
| Auto-match on start: Label, Artist, Release group             | on      | match the release [artist, label and release group](#release-information) on load       |
| Discogs artist link matching                                  | on      | match by [Discogs link](#artist-matching) and offer missing links                       |
| Detect language and script                                    | on      | fill in a missing [language and script](#language-and-script)                           |
| Length tolerance                                              | 5 s     | `0` for exact                                                                           |
| Title tolerance                                               | 1       | differing characters allowed                                                            |
| Ignore casing                                                 | on      | case, accents and spacing don't count                                                   |
| Ignore punctuation                                            | on      | `&`/*and*, brackets, quotes, dashes and dots don't count                                |
| Enable detailed highlighting                                  | on      | see [Highlighting](#highlighting)                                                       |
| Row layout                                                    | normal  | compact, normal or cozy                                                                 |
| Alternate row colors                                          | off     | every other track tinted                                                                |
| Show grid                                                     | rows    | lines between rows and/or columns                                                       |
| Enlarge punctuation by                                        | 3 px    | `0` stops the enlarging; the markers stay                                               |
| Keep caret position on row navigation                         | on      | off: a cell is selected whole on arrival                                                |
| Highlight all instances of an artist on hover                 | off     | hovering an artist highlights it on every track                                         |

### Shortcuts

| Where         | Key                                    |                                                                                      |
| ------------- | -------------------------------------- | ------------------------------------------------------------------------------------ |
| Tracklist     | ↓, Enter                               | next row                                                                             |
| Tracklist     | ↑, Shift+Enter                         | previous row                                                                         |
| Tracklist     | Tab, Shift+Tab                         | next, previous column                                                                |
| Join phrase   | typing, ↓ ↑, Enter                     | filter the presets, move, pick                                                       |
| Length parser | Ctrl+V                                 | read the lengths from the link on the clipboard                                      |
| Length parser | Ctrl+Enter                             | apply                                                                                |
| Scribe        | Ctrl+Enter, Esc                        | apply, close                                                                         |
| Scribe        | Alt+-, Alt+.                           | insert ` — `, ` → ` at the cursor                                                    |
| Scribe        | Ctrl+Shift+[, Ctrl+Shift+]             | fold, unfold the section at the cursor                                               |
| Scribe        | ↓ in the search box                    | saved patterns, chains and history                                                   |
| Annotation    | Ctrl+B, Ctrl+I                         | bold, italic                                                                         |
| Annotation    | Ctrl+Enter                             | enter the edit, on its own Edit annotation page                                      |
| Annotation    | Tab, Shift+Tab                         | make or change a list, remove it                                                     |
| Guess case    | right-click a track's **Aa**           | every track                                                                          |
| Guess case    | right-click the release title's **Aa** | the options                                                                          |
| Sort name     | right-click the sort name's guess      | copy the name as it is, on an entity editor                                          |
| Date box      | Alt+C                                  | copy the date to the other end of its range                                          |
| Date box      | `-` `/` `.`                            | next box                                                                             |
| Aliases       | ↓ ↑                                    | the same column in the next, previous row; in names, at the end or start of the text |
| Aliases       | Alt+↓, then ↓ ↑, Enter                 | open the locale or type list, move, pick                                             |
| Release page  | right-click **Edit**                   | [clone the release](#clone-a-release)                                                |

### Notes

- When another script drives the editor, as Falcon does, Apollo runs nothing on its own: see [String Theory → Automated mode](../string_theory/README.md#automated-mode).

#### Log history

Alias imports, locale recognition, clearing and submissions are kept in Apollo's latest log, including work done in Event Horizon's alias editor.

The log of a page where you entered edits, or where something went wrong, is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and page. **Clear history** deletes Apollo's.

#### Archiving requests

[DEVELOP.md](../apollo_editor/DEVELOP.md#archive) lists the requests sent to the Internet Archive, and which links are left out.

---

## Art Station

A cover and event art editor for MusicBrainz: one gallery to view, sort, reorder, retype, comment, remove, download and source a release's art, all staged and applied on **Enter edit**.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/art_station/art_station.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/art_station/art_station.user.js)
  - Or via bundle: [String Theory](../string_theory/README.md)
  - [Picker](../art_station/as_picker/README.md) companion: [install](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/art_station/as_picker/as_picker.user.js)
- [Changelog](../art_station/CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=edit_note_content&conditions.0.operator=includes&conditions.0.args.0=Art+Station)

![](../art_station/screenshots/main-pc.png)

### Features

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

### Gallery

Thumbnail size, a grid or a detailed view, grouping by [type](https://musicbrainz.org/doc/Cover_Art/Types), and sorting by position, type, dimensions or date. Drag one cover, or a whole selection, to reorder; select with right-click or right-drag.

Art Station's corner icon switches to MusicBrainz's own page and back; right-click it for the settings (⚙). In Event Horizon, the settings open from Art Station's entry in the corner dock.

| Grouped by type                    | Detailed view                      |
| ---------------------------------- | ---------------------------------- |
| ![](../art_station/screenshots/screenshot2.png) | ![](../art_station/screenshots/screenshot3.png) |

Each cover shows its size and resolution, and with _Show each cover's file type next to its size_ (⚙) its format: `3.2Mb PNG`.

### Actions

- **Set type**: tick one or more types; right-click a type to set only that one.
- **Set comment**: Enter moves to the next cover's comment. With [Mammoth](../mammoth) installed, the comment field gets its 🦣 memory.
- **Remove**, or the trash can on a cover's hover: the cover moves under the gallery to _Marked for removal_, with a **REMOVE** ribbon, until **Enter edit** removes it. **↺ keep** on one, or **↺ Keep** on a selection, brings it back. A cover whose removal is open for votes stays in the gallery, dashed red, with a **removal open · 6 days** chip that opens the edit, on its card and in the full-screen viewer.
- **✓ only this** on a new cover marks every other new cover for removal; the release's own covers stay.
- **Download** as a zip, [named by type](#file-names--types).
- **Report** in HTML or Markdown: inline, captioned, or a table (position, file, resolution, size) that also serves as the archive's `README.md`.

### Add images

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

The **URL (N)** panel has an import for each source the release links, plus any [registered providers](../art_station/DEVELOP.md#plugin-api). A middle-click imports from all and keeps the best cover: the largest front (each source's first image) by its [real size](#upscaled-images), then the smallest file.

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

With the [Picker](../art_station/as_picker/README.md), clicking a copy in the search results sends it back to the gallery.

### Upscaled images

Stores sometimes offer a bigger file that is only a smaller picture enlarged, such as a 3000 px cover made from a 1500 px one. **Upscaled?** on the toolbar checks every image over 1600 px that has a smaller copy of the same picture in the gallery, and shows an enlarged one's real size next to the file's: `3000 × 3000 → ≈1500 × 1500`. The full-screen viewer also names the copy it was compared with.

- The check is slow, a few seconds an image, so it runs only when clicked. The card being checked shows its progress, and the button shows how far the check has got; clicking it again stops the check.
- An image checked once isn't checked again, so a second click is quick.
- Picking the best cover goes by the real size once a check has found it, and a genuine image wins a near tie. Nothing is hidden or removed.

> [!NOTE]
> The check can be fooled: an image enlarged by AI looks genuine, and a very plain cover, or one heavily compressed, can be misjudged.

### Full-screen viewer

Its keys are in [Shortcuts](#shortcuts-1). A zoomed image follows the mouse, or drags with that off in ⚙.

**↶ ↷** by **Download** turn the cover 90°. A new cover rotates in place; an existing one is staged as a rotated new copy with its type, comment and position, and the original is marked for removal. PNGs rotate losslessly, JPEGs are re-saved at high quality.

**✂ Trim** crops the plain border around a cover, such as the white table around a photographed CD. A little JPEG noise or dust does not stop it. It stages the result as rotate does, and says so when there is no plain border.

### Release sets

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

### File names ⇄ types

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

### AI scan

**✦** on a cover sends it to an AI chat to read its printed credits: ChatGPT, Claude, Gemini, Perplexity, Grok or Copilot. The chat opens with the instructions, the release and its tracklist, and the image is on the clipboard: press **Ctrl+V**, then **Enter**. Right-click **✦** for the last AI used; **Copy prompt** copies only the instructions, for any other AI.

The answer is the credits as printed, each line with its [pattern](../group_therapy/README.md#patterns): paste it into [Group Therapy's Text parser](../group_therapy/README.md#text-parser) on the release's relationship editor and compare it with the cover there.

> [!NOTE]
> Gemini takes no instructions in its address, so they go on the clipboard with the image. Event art and PDFs have no **✦**.

### Applying changes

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

### Error queue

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

### Shortcuts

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

### Notes

Another userscript can add its own image source, shown as **Import from &lt;name&gt;** in the URL panel; how is in [DEVELOP.md](../art_station/DEVELOP.md#plugin-api).

Discogs' full-size images, Amazon, Juno and 7digital check for bots: when an import asks, open the store page once in the same browser and import again. VGMdb checks every request. If you add a VGMdb link by hand, Art Station opens the album in a background tab, reads the scans there and closes the tab. If the tab shows a check, solve it there. The bulk imports and Mission Control skip VGMdb, because they cannot open a tab. How each store is read is in [DEVELOP.md](../art_station/DEVELOP.md#sourcing-art-from-a-store).

---

## Credit Hoarder

Imports track and release credits from streaming services and databases into MusicBrainz relationships, with a review step so only entities that really exist in MusicBrainz are linked.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/credit_hoarder/dist/credit_hoarder.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/credit_hoarder/dist/credit_hoarder.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../credit_hoarder/CHANGELOG.md)

<img width="600" src="../credit_hoarder/screenshots/review_table.png" />

It appears on a release's **Edit relationships** page when there's something to import: a linked [provider](#providers) (or one [Platform Check](../platform_check/README.md) found), or track titles that name a remixer. See [Style / Relationships](https://musicbrainz.org/doc/Style/Relationships) for the guidelines.

> [!TIP]
> [Group Therapy](../group_therapy/README.md) adds batch helpers for the same page: group delete, highlight, copy and move credits.

### Features

- **[Import bar](#import-bar)**: pick a [source](#providers) and the import options.
- **[Review table](#review-table)**: confirm each credited name's MusicBrainz match, with automatic matching, a [confidence cutoff](#match-cutoff), search and entity creation.
- **[Consolidated import](#consolidated-import)** of every source at once, de-duplicated.
- **[Instant Fill](#instant-fill)** writes the confirmed relationships into the editor in one pass.
- **[Settings and log](#settings-and-log)**: the version, help, the log of every step, and each source's data to copy into an issue.

Credit Hoarder lists every credited artist, label and place, with clear matches selected. You resolve the rest or leave them out; Instant Fill adds the relationships, and you submit as usual.

### Import bar

<img width="600" src="../credit_hoarder/screenshots/bar.png" />

- **Import credits:** one icon per source available on this release. Click to import; right-click opens the source's page. Several sources can run in one session; their edits stack.
- **⚛ All** (with more than one source) runs a [consolidated import](#consolidated-import).

| Option            |                                                                                         |
| ----------------- | --------------------------------------------------------------------------------------- |
| Per-track credits | import track credits as well as release credits                                         |
| Use works         | existing ones (*create none*), also those writer credits need (*create needed*), or off |

### Review table

One row per credited entity:

| Row |                                                    |
| --- | -------------------------------------------------- |
| ⚪   | matched automatically                              |
| 🟢   | picked by you                                      |
| 🟡   | matched by URL, but the names differ; worth a look |
| 🔴   | unresolved, or matched below the cutoff            |

For sources that give an artist URL (Discogs, Tidal, Metal Archives), a chip shows it: ✓ already linked in MusicBrainz, 🔗 add it (opens the edit page prefilled), ⚠ linked to a different entity.

**Automatic matching**, in this order:

1. **Source URL**: the artist is linked to that URL in MusicBrainz. When it also carries the credited name, as its name or an alias, the row says `name+url` or `alias+url`; otherwise just `url`, and **+ alias** is offered.
2. **Release context**: one of the release artist's related artists (band members, collaborators) carries the name or alias: *George Harrison* on a Beatles release.
3. **Exact name or alias**, when exactly one MusicBrainz artist carries it (*Don Abi* → *Abiodun*). A common name like *Kim* can't be proven unique and is left for you, with the reason on the row.
4. **Co-credit**: a recording that credits the name alongside the release artist.

When name and URL disagree, the row is left for you. Matches are remembered, a bare name's for this release only. **🔄 Refresh from MB** re-matches rows remembered before a change in MusicBrainz; 🔄 forgets them all and matches again.

#### Match cutoff

Each automatic match has a dot saying how sure it is:

| Dot | Confidence  | Match                                                       |
| :-: | ----------- | ----------------------------------------------------------- |
|  🔵  | Exact       | `name+url`, `alias+url`                                     |
|  🟢  | Strong      | `url`, `context`                                            |
|  🟡  | Unique name | `name`, `alias`; a label or place by its exact name         |
|  🟠  | Weak        | `co-credit`, `similar name` ([⚛ All](#consolidated-import)) |

**Cutoff** in the table's header (default *Strong*) is the lowest confidence selected for you. A match below it waits on its row, marked *below cutoff*, for ✓. A change applies at once to every row but your own picks, which have a grey dot.

On a row:

- The roles under the name are the relationships it gets, with their task where there is one: *Coordinator [Album]* is *misc: album coordinator*. Hover them for the credit each came from.
- **Search** by name, or paste an MBID or a MusicBrainz URL.
- **+** opens MusicBrainz's create page prefilled (name, sort name, type, source URL) and selects the new entity once saved; a right-click creates it in the background. Where the source has a profile (Discogs), **▾** adds a disambiguation from the role or the profile, and the real name; its **Create ↗** takes a right-click too.
- **+ alias** adds a credited name the artist lacks as an alias, so the next import matches it: a click opens the prefilled form, a right-click adds it in the background. A one-off spelling is better left to *Credited as*.
- **Credited as** sets the credited name on every relationship for that entity. **[MB]** and **[source]** fill in either name.
- **⋔ Split** turns a combined name (`&`, `and`, `feat.`, `vs.`, `with`, `×`, `,`, `;`) into one row per artist, expanding a shared surname: *George & Ira Gershwin* → *George Gershwin*, *Ira Gershwin*.
- **MB roles** shows the artist's existing relationship types (producer, mix, instrument…), to sanity-check the source's role.

### Consolidated import

**⚛ All** harvests every source, merges the credits into one review table, and fills once, so the same person credited by Tidal and Qobuz is resolved once.

<img width="1000" src="../credit_hoarder/screenshots/multi.png" />

- Identical credits merge before matching; rows that resolve to the same entity merge after.
- An unresolved name a close typo or a middle initial away from a resolved one (*Mark Barott* → *Mark Barrott*) gets it as a [Weak](#match-cutoff) `similar name` match. Short names and ambiguous typos don't.
- The **source** column shows each provider that credited the row: coloured when it gave an artist URL (click to open it), grey when only a name.
- 🔗 adds every provider's URL at once, and a new artist is created with all of them.
- The edit note names the sources: `Source: Import all (Tidal, Qobuz, Deezer)`.

### Instant Fill

Adds the confirmed relationships to the editor without dialogs: release-level (labels, places, companies, artists), per track (instruments, vocals, engineers…) and per work (composer, lyricist, writer). A relationship that already exists, or was added earlier in the session, is skipped, and so is the same role with only other attributes (*guitar* where *guitar (solo)* is there); a different instrument or voice is still added.

Writer is left out for an artist who is composer, lyricist, librettist or scriptwriter on the same work, as MusicBrainz prefers the [more specific role](https://musicbrainz.org/relationship/a255bca1-b157-4518-9108-7b147dc3fc68). An existing writer for that artist is removed when the import brings writing credits for that work, unless it has a credited-as name or attributes (then the log flags it). The edit note gives the counts (writers removed, writer credits not added) and the guideline link; the log names them, one line per track. Translator, arranger and the like don't count.

The edit note carries the statistics per source, with how the entities were matched: *Matched: 9 exact, 4 strong, 1 user (cutoff: strong)*. What an earlier source added counts as *already added this session*, not *already in MB*.

### Providers

| Source         | Credits                                                                                  | Artist identity                            | Login    |
| -------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------ | -------- |
| Discogs        | the fullest: performers, instruments, engineering, production, artwork, mastering        | Discogs artist ID                          |          |
| Tidal          | producer, engineers, writers and publisher per track; performers and artwork per release | Tidal artist ID, on nearly all credits     |          |
| Metal Archives | the lineup with instruments, work credits, other staff                                   | Metal Archives artist ID                   |          |
| Qobuz          | composer, lyricist, producer, publisher, performers                                      | names, except the composer and main artist | optional |
| Apple Music    | composer, writer, lyricist, producer, engineers, arranger, vocals, guest performers      | names                                      |          |
| AllMusic       | performers, instruments, composer                                                        | AllMusic artist ID                         |          |
| YouTube Music  | writer, producer                                                                         | names                                      |          |
| Deezer         | composers only                                                                           | names                                      |          |
| mora           | composer, lyricist, arranger, producer                                                   | names                                      |          |
| Melon          | composer, lyricist, arranger                                                             | names                                      |          |
| Titles         | remixers named in the release's own track titles                                         | names                                      |          |

A source with an artist ID resolves to the exact MusicBrainz artist; a name-only credit goes through matching and your review.

- **Tidal** and **Metal Archives** open briefly in a background tab. Tidal's album-wide credits (the Info tab) are read too.
- **Qobuz**: signed in under [Platform Check](../platform_check/README.md), the credits are more reliable and carry the composer's artist ID; otherwise they are names only.
- **YouTube Music**, for a release linked to an album there, reads each song's *Credits*: *Written by* (a writer, on the work) and *Produced by*. *Performed by* and the label aren't imported; some labels send no credits. Songs are placed on the mediums by their track counts; when those don't add up, the log says so.
- **mora**, for a release linked to a mora.jp package, reads each track's composer, lyricist, arranger and producer. Several names in one credit are split on `、` and commas.
- **Melon**, for a release linked to a melon.com album, reads each song page's 작사, 작곡 and 편곡 (lyricist, composer, arranger), a few pages at a time.
- **AllMusic**, for a release linked to an AllMusic release page, reads each track's performers and composers from TiVo's music API. A first call can take 20 seconds; when the API is down, only AllMusic fails.
- **Metal Archives**: guitars and bass default to electric; guests get the *guest* attribute; on a split release, each band's credits stay on its own tracks.
- **Titles** reads named remixes: *Song (Artist Remix)*, *Track (KiNK Dub)*, *Tune (Tom Moulton Mix)*, *Cut (Remixed by Someone)* each give that recording a remixer. *(Extended Mix)*, *(Radio Edit)*, a bare *(Remix)* and *(Mixed by …)* don't. Check what it finds.

| Streaming role                                | MusicBrainz relationship                                                      |
| --------------------------------------------- | ----------------------------------------------------------------------------- |
| Composer, Lyricist, Writer, Orchestrator      | on the work (created if *Use works* allows)                                   |
| Producer, Mixing / Recording / Sound Engineer | on the recording (*mix*, *recording*, *sound*); an assistant gets *assistant* |
| Instruments, Vocals, Conductor                | on the recording                                                              |
| Artwork                                       | on the release                                                                |
| Music Publisher                               | a label, *publishing* the work (`Copyright Control` is dropped)               |
| Distributor                                   | a label, *distributed* the release                                            |

Not imported, but listed as skipped: main and featured artists and the record label (set elsewhere), mastering engineer (belongs on the release), sound editor, studio personnel.

### Settings and log

**⚙** at the right end of the import bar, or a right-click on the launcher, opens the settings window, with the version, **Help** and **Log**. Under *Source data*, **Copy** puts a fetched source's raw and parsed data on the clipboard, for an issue.

| Setting   | Default | What it does                                                                                                                                                      |
| --------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Interface | HUD     | the import bar above the relationship editor, or *Dock icon*: the launcher in the bottom-right corner, whose click offers the sources and options; the bar shows only for an import and its result |

The log window records every step of an import; the ⚠ and ⛔ counts on the bar open it too. Its **Debug** switch adds each request and each source's full data. The log of a page where something was imported, or where something went wrong, is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and page. **Clear history** deletes Credit Hoarder's.

### Notes

How each source is read is in [DEVELOP.md](../credit_hoarder/DEVELOP.md).

---

## Event Horizon

A clean, modern redesign of MusicBrainz's pages, with themes, automatic light and dark, and a place for the other String Theory scripts.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/event_horizon/event_horizon.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/event_horizon/event_horizon.user.js)
  - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../event_horizon/CHANGELOG.md)

### Features

- **[The viewer](#the-viewer)** replaces a MusicBrainz page and moves between pages without reloading.
- **[Header menu](#header-menu)**: which actions show, in what order, and which go under More.
- **[Background effects](#background-effects)**: Hexagons, Tron, Stars, Aurora and Rain over the cover, a glow, generated artwork or any picture.
- **Sections**: a page's data in cards you fold, hide and reorder.
- **Starred entities** keeps favourites on the homepage.
- **Collections**: in-place interface to add an entity to your collections or remove it. Right-click a collection in its menu to make it the default for that kind of entity, marked DEFAULT, and a right-click on the collections button adds the entity to it or removes it. The command palette's _Add to or remove from the default collection_ does the same, and takes a key if you give it one. These defaults are apart from the player's.
- **Recently opened** lists the pages you opened last on the homepage.
- **[Tracklist](#tracklist-1)**: each track's credits and streaming links.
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

### The viewer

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
- **Fingerprints**, in a recording's More menu, lists its AcoustIDs, the unlinked ones struck out. **Unlink** and **Link** open AcoustID's own page for it.
- **Collection import and export**: _Import/Export_ in a collection's More menu saves every item to a CSV or JSON file: MBID, name, and the artist, type, date and disambiguation where there are some (a private collection gives MBID and name only). Importing a CSV or JSON file adds what it names: its `mbid` column or field, else each line's MBID or MusicBrainz link. It first says how many are already in the collection, and **Add** adds the rest.
- **Copy menu**: click the entity icon in the header to copy its MBID or "Artist - Title - Year". It also copies, one per line, the MBIDs of what the page has loaded: a release's recordings, or the releases of a release group, artist, label, series or collection, and a collection's recordings. On a label or a release group it copies only the releases the filter shows.
- **Link menu**: right-click a link icon in the header for **Copy link**. With [Apollo Editor](../apollo_editor/README.md#archive-menu)'s _Archive menu on external links_ on, the menu also lists the link's copies on the Wayback Machine. A site with several links lists each one. The links under **+N ended** have the same menu.
- **Pinned header**: once the header scrolls away, a bar keeps the cover, title, artist and actions in reach.

### Header menu

In **Settings → Menu**, drag items to reorder them, show or hide them with the eye, and place each in **Main** or **More**. Turn off an item's **Title** to show only its icon. **Responsive** brings items from More into the main menu while they fit. Other scripts' items are in the same table.

### Background effects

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

### Tracklist

Open a track for its recording and work credits. The icons after a title copy its MBID; Ctrl-click opens it. Streaming platforms show as icons, your favourites first and the rest behind **+N**; a dotted icon has several links, right-click it for the list. When every track of a disc links to a platform, the disc's header shows it, in the tracks' order and gray like them. The icon opens the release's link, else the release group's, else the disc's first track; its tooltip says which.

The header's **Show** menu picks the columns: **Artist** shows by itself on a Various Artists release, **Tags** adds each recording's genres and tags.

### Player

The player is on unless **Enable player** is turned off in the settings. The play button on a track number plays that recording; **Play** in the tracklist's header plays the release; right-click either to add to the queue. On a recording or release collection, **Play** queues the collection.

It plays from the sources in [Player sources](#player-sources). When a track has links to several of them, **Sources** in the settings decides which one plays: drag a source to move it, click it to turn it off. The tracklist's link order does not matter. The next track loads ahead, and **Crossfade** blends the two tracks, except from one SoundCloud track into another.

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

#### Player sources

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

### Releases and discography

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

### Edit search

**Search for edits** sits beside **Advanced search** on the homepage. Every MusicBrainz condition is a compact row; type in a choice list to filter it. Name a search and **Save** it; the name field lists saved ones, and **⋯** has **New search**, **Save a copy** and **Delete**.

### URL search

**Search for URLs**, the link icon beside it, finds links by **URL** (`*` for any text: `*bandcamp.com*`), **Linked entity type**, **Relationship type** or **Linked entity MBID**. ↗ opens the site itself.

### Tags

An editor's tags, an entity's tags and MusicBrainz's most used tags show as **Bars**, **Cloud**, **Chips**, **A–Z** or **Table**, with a filter and the **Genres** and **Other** toggles. **Tags**, the tag icon in the homepage search bar, opens the most used ones.

### Edit history

Group edits by **Bursts**, **Day**, **Editor**, **Type**, **Entity**, **Status** or **Notes**. **Entity** puts together the edits on one release, artist, recording and so on, newest first; a release group's edits join its release when the list holds edits on only one of its releases, as an import's do. **Notes** lists every edit note once, newest first, with links to the edits it is on: a note copied over many edits shows one time. A group's **Yes**, **No**, **Abstain** and **None** vote on all its loaded edits you can vote on; more than 20 asks first.

### Pending changes

With **Show pending changes** on, titles, tracks, credits and links with open edits are greyed, as on MusicBrainz.

### Collection markers

A link to something in your collections gets the collection icon with the number of collections; point at it for their names. A cover in a grid, the release's Editions included, gets the same icon in its top right corner. When another release of the same release group is in a collection, the count gets a ring around it, or the icon gets an empty ring when only that other release is collected. The page's header shows the ring on its collections button. The ring's tip names those releases and their collections, under their own heading. Click the ring's icon to open the release, or to choose one when there are several; Ctrl+click opens them all in new tabs.

On your collections page, **Markers** opens a popup: turn the markers on or off, choose which collections are marked (**All collections** selects or unselects every one), see how many items are marked, and **Rebuild** to read every collection again. While the collections are read, the button shows how far along it is. A marked collection carries the icon beside its name in every view.

> [!NOTE]
> Event Horizon keeps a copy of your collections on each device and checks their item counts on each page load, so a change made elsewhere shows within a minute. Every collection is read again once a week (**Read again** in the settings: daily, weekly, monthly or never), a collection whose item count changed at once, and a read cut short by leaving the page picks up on the next one. Which collections are marked syncs with your other settings.

### Keyboard shortcuts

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

### Other scripts

Compatible scripts show under **More (⋯)** in the header. Inside Event Horizon, ISRC Scout, Platform Check, Fuzzy Logic and Mission Control read the release from what Event Horizon already loaded, so they open sooner.

> [!NOTE]
> Authors: the [menu-item protocol](../event_horizon/DEVELOP.md#external-menu-items), the [shared lookups](../event_horizon/DEVELOP.md#shared-lookups) and the [coexistence conventions](../../DEVELOP.md#interoperability).

### Settings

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

### Shortcuts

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

### Notes

- The log of a page where you voted, added a note or hit an error is kept in this browser; the log window lists the last 10.
- How the player works and what it sends to ListenBrainz: [Player](../event_horizon/DEVELOP.md#player). How Event Horizon uses the network: [Network usage](../event_horizon/DEVELOP.md#network-usage).

---

## Falcon

A MusicBrainz batch editor: queue many entities, then let a pool of workers add their links, ISRCs, names, aliases, disambiguations, tags and cover art, through MusicBrainz's own forms or its API.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/falcon/falcon.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/falcon/falcon.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../falcon/CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.1.field=edit_note_content&conditions.1.operator=includes&conditions.1.args.0=Falcon)

<img src="../falcon/screenshots/queue.png" width="600">

An importer like [Harmony](https://harmony.pulsewidth.org.uk) hands you 20–50 artists, recordings and labels that each need links, ISRCs and a cover. MusicBrainz has no write API for most of that, so tools open a tab per entity for you to handle one by one. Falcon does them as one batch.

### Features

- **[Queue from anywhere](#filling-the-queue)**: a [Harmony](#from-harmony) import, [the page you're on](#from-the-current-page), [a series](#from-a-series), [a label](#from-a-label), a [JSON file or pasted JSON](#json-model) or [another script](#from-another-script).
- **[Translate the titles](#translate-the-titles)** of a release with an AI chat, as aliases.
- **[Editing the queue](#editing-the-queue)** as a list of forms or a spreadsheet-like grid.
- **[Failures you can inspect](#the-run)**: MusicBrainz's own error on the row, the worker left where it stopped, retry in place.
- **[Attributes](#attributes)**: links, names, disambiguations, aliases, tags, ISRCs, the video flag, cover art.
- **[Batch edit note](#batch-edit-note)** on every edit of a run.
- **[Hands-free Harmony import](#hands-free-import)**, including retries when MusicBrainz errors, and a hand-off to Picard once the run finishes.
- **[Export and import](#json-model)** a run as JSON, with each item's outcome, so a partial batch can be rerun without repeating what went through.

Untouched rows, and aliases and links the entity already has, are skipped. A link in another locale counts as had (a Qobuz page linked as `gb-en` isn't added as `us-en`), and the row says which.

### Filling the queue

Open Falcon with **Ctrl+Alt+F** on any page, or with its corner icon (right-click: **Options**). The icon shows on release, release group, series and label pages, and on other pages while a run goes.

#### From Harmony

On a Harmony *Release Actions* page ([harmony.pulsewidth.org.uk](https://harmony.pulsewidth.org.uk) or [harmony.mybrainz.dev](https://harmony.mybrainz.dev/)), **Send N to Falcon** (bottom-right; right-click: **Options**) opens MusicBrainz with the batch queued: links for every entity, the recordings' ISRCs, and the front cover.

<img src="../falcon/screenshots/harmony.png" width="400">

- **ISRCs** go by tracklist position: ISRC *N* to track *N* as MusicBrainz has it. If the counts differ, the extras are dropped and logged. (A recording linked to the wrong provider track still gets that track's ISRC; Falcon can't tell.)
- **Cover art**: Falcon takes each candidate's largest version from its store, measures it, and picks the largest, then the smallest file; expand the row to change the pick, type or comment. The edit note names the source, its size and what it was chosen over.

> [!WARNING]
> A release that already has cover art gets none. Turn off *Add covers only when there aren't any* to add one anyway; the row then warns when the release has art. If you upload covers with [Art Station](../art_station) instead, turn on *Ignore cover art* under *Harmony*.

#### From the current page

On a release or release group page, **+ Add from** fills the queue with its entities, with empty fields. Fill in the rows you want and press **Start**. **Export** turns it into a JSON worksheet to fill in later.

<img src="../falcon/screenshots/add-from-release.png" width="520">

Ticking the *Video* camera on a selected recording ticks it on every selected recording, and a selected release's Barcode **none** box does the same for every selected release.

#### From a series

On a series page, **+ Add from series** queues its release groups (optionally every release in them), or its releases (optionally their release groups), in the series' own order. Together with [renaming](#attributes), this is how a series gets its titles conformed.

#### From a label

On a label page, **+ Add from label** queues its releases and their release groups. Choose either or both, then use [renaming](#attributes) to edit their titles together.

#### By MBID

On any page, **# Paste MBIDs** queues entities by their MBIDs, with empty fields. Choose their type, then paste the MBIDs, one per line; the box starts with the ones on the clipboard. A MusicBrainz link on a line keeps its own type.

### Translate the titles

On a release page, **✦ Translate** asks an AI chat for the titles of the release, its release group and its recordings in another language, and queues them as aliases. The titles themselves stay as they are.

1. Press **✦ Translate**, set the language (`en`, `de`, `pt_BR`; remembered) and pick a chat: ChatGPT, Claude, Gemini, Perplexity, Grok or Copilot. It opens with the prompt; when the prompt is too long for a link, or the chat takes none, it is on the clipboard to paste there. **Copy prompt** only copies it, for another AI. Right-click **✦ Translate** to go straight to the last chat used.
2. Copy the chat's answer and press Ctrl+V in Falcon's window. Titles already queued get the alias on their row.
3. Look the rows over and press **Start**.

The chat takes each title from the first source that has it, and the row's edit note says which:

- **Official**: the artist's, label's or a store's own.
- **MusicBrainz**: another release of the group, whose tracklists go along with the prompt, or any other with the same song.
- **Its own translation**, added as a non-primary alias.

A title that has an alias in the language already isn't asked for. Anything in the answer that wasn't asked for is left out, and the log says so.

> [!WARNING]
> A chat can be wrong, and can name a source it didn't open: check the links in the edit notes before you start.

### Editing the queue

**List** / **Grid** switches the view. **Remove selected** drops the selected rows; right-click it to clear the queue. Items in progress stay.

- **List**: click a row to expand it and edit it as a form; right-click a row to expand or collapse them all. Each link shows its types; the mark before it (✓ done, ✗ failed, ↗ not run yet) opens it.
- A closed row shows its aliases by name, as many as fit, then **+N**; hover them for the full list.
- Edit a URL in its box (empty drops it). A type badge picks another type or **✕** drops it; **+** after the types adds one, **+** by *Links* adds a link, the link's **✕** removes it. A link without a type shows *auto*, left for MusicBrainz to guess.
- **Grid**: one line per row, with its name, disambiguation and ISRCs editable in place. **▸** opens the row's links, aliases and tags (and a release's cover art) beneath it, lined up under *Name*; aliases and tags are added and edited only there.

The [keyboard](#shortcuts-3) moves between fields like a spreadsheet; in the list, rows open and close as you go.

### The run

Review the queue, then press **Start**. Right-click a row's type to select every item of that type; the header chips (`art`, `lbl`, `rec`, `rel`, `rg`) exclude a type without removing it.

| Status      |                                                                                |
| ----------- | ------------------------------------------------------------------------------ |
| queued      | not processed yet                                                              |
| in progress | being processed                                                                |
| done        | everything went through                                                        |
| partial     | some of it failed                                                              |
| failed      | nothing went through                                                           |
| manual      | finished by you in a tab                                                       |
| skipped     | nothing to submit, MusicBrainz reported no change, or a special-purpose entity |
| excluded    | its type's chip is off                                                         |

- A special-purpose artist or label, such as *Various Artists*, *[unknown]* or *[no label]*, is skipped without opening its edit page: MusicBrainz lets only a few editors change those.
- A failed row shows MusicBrainz's own error on hover. **FAILED** / **PARTIAL** / **MANUAL** chips at the top filter the queue to those rows.
- A worker that can't commit stays where it stopped, dimmed but live, and a fresh one takes over. Click a red status to jump to it in the **Workers** tab; **⛶** enlarges it.
- **⇗** opens the entity's edit page in a tab, prefilled, for you to finish.
- **Retry failed**, in Start's **▾** menu, reruns the failed and partial rows in place.

<img src="../falcon/screenshots/workers.png">

A link MusicBrainz can't classify on its own (a Bandcamp track: purchase or streaming?) fails with that reason instead of blocking its row; use **⇗** to pick the type.

> [!NOTE]
> Workers are MusicBrainz's own edit pages, filled in and submitted out of sight; how is in [DEVELOP.md](../falcon/DEVELOP.md#workers). *Workers* in [Settings](#settings-2) sets how many run at once.

#### The log

The **Log** tab filters by level or worker (`w1`, `w2`, …) and searches; a worker's first line on an item names everything it adds (links with their types, ISRCs, barcode, …). **⧉ Copy** gives Markdown for an issue, and **debug** records each worker's every step.

The last 10 runs' logs are kept in this browser, so a run whose tab crashed can still be read: pick it beside the filter. **Clear history** deletes Falcon's. A long run keeps its start and end.

### Attributes

|                                            | artist | label | recording | release | release group |
| ------------------------------------------ | :----: | :---: | :-------: | :-----: | :-----------: |
| links, name, aliases, disambiguation, tags |   ✓    |   ✓   |     ✓     |    ✓    |       ✓       |
| ISRCs, video, length                       |        |       |     ✓     |         |               |
| cover art, barcode, event, tracks          |        |       |           |    ✓    |               |

- **Name**: the ✎ box starts with the current name. A rename shows once its edit passes the vote.
- **Aliases**: one row per alias, with its name, its language and **✕**; the **+** by the *Aliases* label adds one, or use [JSON](../falcon/examples/aliases.json) for many. A new alias takes the language last typed; `name@locale` typed in the name box sets the language too. Enter on a filled alias opens the next one, on an empty one moves on to the next row's aliases; Esc drops a new, still empty row.
- **Tags**: comma-separated, voted for as you: a release's recordings each get their own from the release page. A tag is a vote, not an edit, so it takes no edit note; one you already voted for is left as it is.
- **Video** is only ever set, never cleared.
- **Barcode** fills a release that has none and unticks *This release does not have a barcode*. A different barcode is kept, and the row says so. Its **none** box (or `none` typed) ticks that box instead, for a release that has no barcode yet.
- **Event** gives a release that has no release event one: the date (`2014`, `2014-02` or `2014-02-20`), then the country's code, `2014-02-20 XW`. Only `XW` ([Worldwide]) is known so far; another code leaves the country empty. An existing event is kept, and the row says so.
- **Tracks** changes a release's track titles and lengths, each as medium.track, a quoted title, a length, separated by `;`: `1.2 "New title" 5:02; 1.3 6:58`. `+rec` after the title gives the recording that title too. A track that has changed since, or a length on a medium with a disc ID, is kept, and the row says so. In the grid, barcode, event and tracks are in the row's opened part.
- **Length** sets a recording's own length (`m:ss`). MusicBrainz takes it only for a recording without tracks; any other's comes from its tracks, and the row says so.

> [!WARNING]
> MusicBrainz silently drops the locale of a *Search hint* alias; Falcon warns in the log. Use the `<entity> name` type for a localised title.

### Batch edit note

**✎ Note**, left of Start, adds its text to every edit of the run: forms, aliases and covers. It isn't kept across reloads, so an old reason can't slip into a new batch.

### Hands-free import

Two settings, both on by default, carry a finished Harmony import to a finished run:

|                           | Runs on     | Does                     |
| ------------------------- | ----------- | ------------------------ |
| *Auto send*               | Harmony     | presses *Send to Falcon* |
| *Auto start import after* | MusicBrainz | presses *Start*          |

*Auto send* waits for Harmony to finish, counts down on the button (a click cancels, a right-click cancels and opens the options), and stands down when there's nothing to send. *Auto start import after* counts down on **Start** for its seconds (10 by default); a click on Start cancels.

**When Harmony errors**, the page loads short of actions:

- **a MusicBrainz error**: Falcon reloads the page, a few times, waiting longer each time;
- **a provider error**, or retries exhausted: Falcon sends what it has, as *Send 43 to Falcon (partial)*, with the reason as the batch's edit note (reloading can't fix a provider).

A partial run can be topped up later; what went through isn't repeated. *Reload release page after import without errors* shows the result on the release page, the corner icon green; a run with failures isn't reloaded, so its queue survives.

### JSON model

What **Import** reads (or Ctrl+V in Falcon's window, for JSON on the clipboard, alone or in a code block), **Export** writes, and Harmony and other scripts produce: a bare array of items, or `{ "items": [...] }` with an optional root `note` (the [batch edit note](#batch-edit-note)) and `name` (the run's name in the log history, for a queue with no release in it to be named after).

```json
{
  "note": "Links and covers from the label's site",
  "items": [
    { "entityType": "artist", "mbid": "d31f76d2-1d8e-4271-8027-148f375979d7", "urls": [{ "url": "https://myspace.com/x", "linkTypeId": null }], "status": "done" },
    { "entityType": "recording", "mbid": "e42f8e08-3150-4c6c-be5b-4030c29b1bf7", "disambiguation": "live version", "isrcs": ["NLTH62000001"] },
    { "entityType": "release", "mbid": "8ad416ad-f3a1-43bb-9e85-786efefd5173",
      "urls": [{ "url": "https://www.discogs.com/release/1", "linkTypeId": "75" }],
      "cover": [{ "url": "https://e-cdns-images.dzcdn.net/images/cover/x/1000x1000.jpg", "type": "Booklet", "comment": "page 1" }] }
  ]
}
```

| Key                             |                                                                                                                                                                             |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `entityType`                    | `artist`, `label`, `recording`, `release`, `release_group`                                                                                                                  |
| `mbid`                          | the entity                                                                                                                                                                  |
| `urls[]`                        | `{ url, linkTypeId }`; without a type, MusicBrainz classifies the link                                                                                                      |
| `rename`                        | a new name (`name` is the current one, read only)                                                                                                                           |
| `disambiguation`                | the disambiguation comment                                                                                                                                                  |
| `aliases[]`                     | `{ name, locale, type, primary, sortName, begin, end, ended }`, or `"name@locale"`; each is its own edit. `type` as MusicBrainz names it (`Recording name`, `Search hint`…) |
| `tags[]`                        | tags to vote for, `["rock", "live"]`; all five types                                                                                                                        |
| `isrcs[]`                       | recordings                                                                                                                                                                  |
| `video`                         | recordings; only `true` does anything                                                                                                                                       |
| `length`                        | recordings: the length in ms, for a recording without tracks                                                                                                                |
| `cover[]`                       | releases: `{ url, type, comment, candidates }`, type defaulting to Front                                                                                                    |
| `barcode`                       | releases: a barcode for a release that has none, or `none` to mark it as having no barcode                                                                                  |
| `labels[]`                      | releases: `{ mbid, name, catno, add }`: an empty catalog number to fill, or a label to add                                                                                  |
| `event`                         | releases: `{ date: { year, month, day }, country }` for a release without an event                                                                                          |
| `tracks[]`                      | releases: track titles and lengths, `{ medium, position, title, recording, ms, was }` ([below](#track-changes))                                                             |
| `note`                          | that item's own edit note                                                                                                                                                   |
| `status`, `error`, `urlResults` | written by Export: the outcome of the last run                                                                                                                              |

#### Track changes

A release's `tracks[]` changes its tracks, each by `medium` and `position` (from 1): `title` gives the track a new title, and the recording too with `recording: true`; `ms` a new length. `was: { title, ms }` is what the track had when the change was made: a track that holds something else by now is left alone (`ms: null` means a track without a length). Without `was` the change is made whatever the track holds. The older `lengths[]` (`{ medium, position, ms }`) fills tracks without a length.

#### From another script

Another script can hand Falcon a queue in the [JSON model](#json-model), by a `?falcon=` link or by an event on the page; a link never starts the queue. Sending the same batch twice doesn't run it twice. [Mission Control](../mission_control/README.md#execute) and [Platform Check](../platform_check/README.md#artists-and-labels) send their links, barcodes, catalog numbers, release events and track titles and lengths this way. How is in [DEVELOP.md](../falcon/DEVELOP.md#handoff).

### Settings

| Setting                                                  | Default |                                                                                                                          |
| -------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------ |
| Hide Falcon icon                                         | off     | Ctrl+Alt+F still opens it                                                                                                |
| Add covers only when there aren't any                    | on      | a release that already has cover art gets none from the queue                                                            |
| Harmony: Ignore cover art                                | off     | a Harmony import queues no cover art                                                                                     |
| Harmony: Auto send                                       | on      | see [Hands-free import](#hands-free-import)                                                                              |
| Harmony: Auto start import after … seconds               | on, 10  | see [Hands-free import](#hands-free-import)                                                                              |
| Harmony: Reload release page after import without errors | on      | see [Hands-free import](#hands-free-import)                                                                              |
| Harmony: Open in new tab                                 | on      | off navigates the Harmony tab                                                                                            |
| Harmony: Automatically send to Picard                    | off     | hand the release to [Picard](https://picard.musicbrainz.org/) after a run (needs its *Browser integration* on port 8000) |
| Workers                                                  | 5       | entities processed at once                                                                                               |

MusicBrainz's own tagger button points at port 8000 too, whether *Automatically send to Picard* is ticked or not.

> [!TIP]
> To report a problem: turn **debug** on in the **Log** tab, reproduce it, then **⧉ Copy** the log into the issue.

### Shortcuts

| Key              |                                                                              |
| ---------------- | ---------------------------------------------------------------------------- |
| Ctrl+Alt+F       | open or close Falcon                                                         |
| Ctrl+V           | import the queue JSON on the clipboard (outside a text field)                |
| Esc              | hide Falcon (an item popup over it first); a run goes on                     |
| Enter / Down     | the same field on the next row                                               |
| Shift+Enter / Up | the same field on the previous row                                           |
| Tab / Shift+Tab  | the next / previous field, on to the next / previous row                     |
| Right / Left     | the next / previous field, once the cursor is at the end / start of the text |

In an alias box with text in it, Enter adds the alias first; press it again to move on.

---

## First Contact

Import a release into MusicBrainz from the platform's album page with one click: the release editor opens with everything the platform knows filled in.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/first_contact/first_contact.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/first_contact/first_contact.user.js)
  - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../first_contact/CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=edit_note_content&conditions.0.operator=includes&conditions.0.args.0=First+Contact)

> [!IMPORTANT]
> By default every album page you import is sent to the Internet Archive to be saved, so anyone can later check what it showed. See [Archive](#archive-1); turn it off in [Settings](#settings-3).

### Features

- **[Import](#import)** a release from the album page into the MusicBrainz release editor.
- **[Already in MusicBrainz?](#already-in-musicbrainz)**: before the editor opens, the album is looked up in MusicBrainz, so one it has gets its missing parts instead of a second copy.
- **[Consolidate](#consolidate)**: compare the album with the other platforms in Mission Control, and take the best of each.
- **[Send to Harmony](#send-to-harmony)**: look the album up on Harmony instead, with every platform that has its barcode.
- **[Platforms](#platforms)**: what is read from each one.
- **[Artist matching](#artist-matching-1)** is left to Apollo Editor, which gets every artist's platform link.
- **[Archive](#archive-1)**: the album page is saved on the Internet Archive.
- **[Moving the button](#moving-the-button)**: drag it anywhere; each platform remembers its place.

### Import

On a platform's album page, click **Import to MusicBrainz**: once the release is read, the release editor opens in a new tab, filled in:

| Field                | From                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------- |
| Title, artist credit | the album, with any _feat._ artists split off the title into the credit                           |
| Type                 | the platform's album / EP / single / compilation, or a [guess](#release-type) when it doesn't say |
| Status, packaging    | Official, None                                                                                    |
| Release event        | the platform's release date and country; usually Worldwide                                        |
| Label                | the platform's label; _A / B_ becomes two labels, _AC/DC Records_ stays one                       |
| Barcode              | the platform's UPC                                                                                |
| Script               | Latin, when every title is in Latin letters; otherwise left for you                               |
| Tracklist            | one Digital Media medium per disc, with titles, track artists and lengths                         |
| External link        | the album page                                                                                    |
| Annotation           | the platform's [notes](#platforms), with their source; off per platform in [Settings](#settings-3)  |
| Edit note            | the album page, the script and its version                                                        |

A compilation the platform credits to one of its artists becomes Various Artists and a Compilation, when the credited artists are on fewer than half the tracks and the tracks have five or more artists.

DistroKid and its numbered _Records DK_ placeholders are omitted when a label is listed; otherwise they become MusicBrainz's [no label](https://musicbrainz.org/label/157afde4-4bf5-4039-8ad2-5a15acc85176).

#### Release type

When the platform gives no type, or only a plain _album_ while the title says otherwise, it is guessed, the most certain sign first:

| Sign                                                                          | Type   |
| ----------------------------------------------------------------------------- | ------ |
| _EP_ or _E.P._ in the title                                                   | EP     |
| the title ends in _Single_, or says _single_ on up to 8 tracks and 50 minutes | Single |
| every track is one song in other versions (_Remix_, _Instrumental_, _VIP_…)   | Single |
| 7 tracks or more, or over 30 minutes                                          | Album  |
| up to 7 minutes                                                               | Single |
| 2 tracks or more, up to 30 minutes                                            | EP     |

Without every track's length: 1 track is a Single, 3 to 6 an EP, 7 or more an Album, and 2 are left for you. The log says which sign decided.

### Already in MusicBrainz?

Before the release editor opens, First Contact looks the album up in MusicBrainz. A light on **Import to MusicBrainz** says what it found:

| Light         | MusicBrainz has                                                 |
| ------------- | --------------------------------------------------------------- |
| green         | a release with this album's link                                |
| yellow        | a release with its barcode                                      |
| orange        | a release with a similar title, the same artist and track count |
| empty circle  | none of these                                                   |
| dashed circle | the check failed; the import goes on without it                 |

A release counts as this album unless its barcode, format (digital, CD, vinyl…) or track count differs. Other editions are listed too, greyed. Icons under each release say what agrees with the album, marked ✓ (the link, barcode, title, track count, format and date), and what differs, marked ≠ in amber; hover one to compare the two. Each release starts with an icon for its format, and with two releases or more the icons stand in columns, so the releases compare at a glance.

When MusicBrainz may have the album, a panel lists those releases before the editor opens. For each:

- **Update this release** opens it with [Mission Control](../mission_control/README.md), which compares it with the platforms, this album included, and offers what it lacks: the barcode, labels and catalog numbers, release event, track lengths, ISRCs and links.
- **Add link only** opens its edit page with this album's links and an edit note. It shows only when the release lacks a link.

**Import anyway** opens the release editor as usual. Mission Control adds links only for the platforms Platform Check knows: for Presto Music, Ototoy, mora, Melon and Bugs, use **Add link only**.

The _Check MusicBrainz_ [setting](#settings-3) says when the album is looked up:

| Check MusicBrainz |                                                                          |
| ----------------- | ------------------------------------------------------------------------ |
| On import         | when you click **Import to MusicBrainz**                                 |
| On page load      | as the page opens, so the light shows at once; the import uses that read |
| Off               | never                                                                    |

To import without the check once, middle-click **Import to MusicBrainz**.

#### Found releases

With _On page load_, the releases that count as this album show beside the button as the page opens, above or below it, wherever there is room, up to two: each with its light and its title, and +N for the other editions, which opens the panel. While the pointer is on a release, it shows as the panel shows it, with its icons and **Update this release**; a click opens it. While the button shows its text, they are no wider than the button.

Turn off _Found releases beside the button_ in the [settings](#settings-3) to keep only the light on the button.

### Consolidate

The button with [Mission Control](../mission_control/README.md)'s icon opens the release editor with Mission Control over it, which finds the album on the other platforms so you can take the best title, date, label, tracklist and ISRCs of all of them ([Consolidate a new release](../mission_control/README.md#consolidate-a-new-release)).

It needs Mission Control and Platform Check, both in [String Theory](../string_theory/README.md). Presto Music has no Consolidate button: Mission Control doesn't compare it.

First Contact reads the platforms for Mission Control on a release MusicBrainz already has too, when Mission Control [compares it with the platforms](../mission_control/README.md#compare-with-the-platforms).

### Send to Harmony

The button with [Harmony](https://harmony.pulsewidth.org.uk/)'s icon opens the album in Harmony's lookup instead, which finds it by barcode on the platforms ticked in [Harmony's settings](https://harmony.pulsewidth.org.uk/settings); [Falcon](../falcon/README.md) works there as usual. Open those settings once: until then Harmony looks an album link up only on its own platform, and a barcode nowhere.

The _Harmony_ setting picks which Harmony opens: [harmony.pulsewidth.org.uk](https://harmony.pulsewidth.org.uk/) or [harmony.mybrainz.dev](https://harmony.mybrainz.dev/). Each keeps its own settings.

| Platform                                                                                                     | Sent                                |
| ------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| Deezer, Bandcamp, Discogs, Apple Music, Tidal, Qobuz, Beatport, Spotify, Ototoy, mora, Melon, Bugs, AllMusic | the album link, at once             |
| Volumo, HDtracks, SoundCloud, Audiomack, 7digital, Presto Music, Traxsource, Amazon                          | the barcode, once the album is read |
| YouTube Music, Amazon Music, Internet Archive, Juno Records                                                  | nothing; the button is greyed out   |
| RateYourMusic, Album of the Year, VGMdb, Juchify                                                             | nothing; the button is greyed out   |

Harmony can't read the platforms after the first row, so for the second row First Contact sends the barcode; an album without one (a SoundCloud set that isn't a label's) sends nothing. YouTube Music, Amazon Music and Juno Records show no barcode.

### Platforms

| Platform                                |      ISRCs      |  Barcode   | Label                           | Notes                      |
| --------------------------------------- | :-------------: | :--------: | ------------------------------- | -------------------------- |
| [Deezer](#deezer)                       |        ✓        |     ✓      | ✓                               |                            |
| [Bandcamp](#bandcamp)                   |                 |     ✓      | on a label's page               | about, credits             |
| [Discogs](#discogs)                     |                 |     ✓      | ✓ with catalog number           | notes                      |
| [Apple Music](#apple-music)             |        ✓        |     ✓      | ✓                               | review                     |
| [Tidal](#tidal)                         |        ✓        |     ✓      | from the ℗ line                 |                            |
| [Qobuz](#qobuz)                         |                 |     ✓      | ✓                               | review                     |
| [Beatport](#beatport)                   |        ✓        |     ✓      | ✓ with catalog number           | description                |
| [Spotify](#spotify)                     |                 |     ✓      | ✓                               |                            |
| [YouTube Music](#youtube-music)         |                 |            |                                 | description                |
| [Volumo](#volumo)                       |        ✓        |     ✓      | ✓ with catalog number           | description                |
| [HDtracks](#hdtracks)                   |        ✓        |     ✓      | ✓                               | description                |
| [SoundCloud](#soundcloud)               |   label sets    | label sets | ✓                               | description, ℗ and © lines |
| [Amazon Music](#amazon-music)           |                 |            | from the ℗ line                 | ℗ line                     |
| [Amazon](#amazon)                       |                 |    some    | ✓ with catalog number           | description                |
| [Audiomack](#audiomack)                 |        ✓        |     ✓      | from the ℗ line                 | description                |
| [7digital](#7digital)                   |        ✓        |     ✓      | ✓                               | ℗ and © lines              |
| [Ototoy](#ototoy)                       |                 |            | ✓                               | album info                 |
| [mora](#mora)                           |                 |    some    | ✓                               |                            |
| [Traxsource](#traxsource)               |                 |    some    | ✓ with catalog number           | description                |
| [Melon](#melon)                         |                 |            | ✓                               |                            |
| [Bugs](#bugs)                           |                 |            | ✓                               |                            |
| [Internet Archive](#internet-archive)   |                 |            |                                 | description                |
| [AllMusic](#allmusic)                   |        ✓        |     ✓      | ✓ with catalog number           |                            |
| [Presto Music](#presto-music)           | streamed albums |     ✓      | ✓ with catalog number           | about                      |
| [Juno Records](#juno-records)           |                 |            | ✓ with catalog number           | review                     |
| [RateYourMusic](#rateyourmusic)         |                 |            | an issue's, with catalog number |                            |
| [Album of the Year](#album-of-the-year) |                 |            | ✓                               |                            |
| [VGMdb](#vgmdb)                         |                 |     ✓      | ✓ with catalog number           |                            |
| [Juchify](#juchify)                     |                 |            | when it gives one               | the original release       |

#### Deezer

Pages: `deezer.com/…/album/<id>`

Featured artists come from the title's _feat._ clause: Deezer lists them as main artists. A trailing _(Original Mix)_ is dropped from track titles.

#### Bandcamp

Pages: `<name>.bandcamp.com/album/<slug>` or `/track/<slug>`

- A comma list of artists (_Future Funk Squad, Omega Sparx, Stu Brootal, The Crystal Method_) is split into separate artists, except the account's own name.
- A standalone track is imported as a one-track release. A track that belongs to an album is refused; import the album instead.
- On a label's page the label is filled in; on an artist's own page it is left empty.
- A compilation's _Artist - Title_ track titles are split into artist and title.
- The album link gets both _purchase for download_ and, when it streams, _stream for free_.
- A Creative Commons album (_some rights reserved_) gets its licence link as the release's _license_.
- Only the artist the page belongs to has a Bandcamp link to hand off.
- An album that isn't out yet hides its unreleased tracks' lengths; First Contact takes them anyway, with a warning and a line in the edit note, as they can still change.

#### Discogs

Pages: `discogs.com/release/<id>`

- Format per medium (LP is 12" Vinyl), and sides A/B, C/D… become one medium each, numbered A1, B2…; _CD 1 …_ style headings become medium titles.
- A work listed over its movements becomes one track per movement, _Concerto…, RV 531: I. Allegro_, when each movement has its own track number; movements that share one (_3a_, _3b_) stay one track, _Concerto…: I. Allegro / II. Largo_.
- Status _Promotion_ or _Bootleg_ and the _Compilation_ type come from the format's descriptions, packaging from its free text.
- Artists keep their credited name (_DJ Fresh_ for _Fresh_) and lose Discogs's _(2)_ numbering; _Featuring_ track credits go after _feat._
- Digital releases get Worldwide by default; otherwise the country when it is one country (not _UK, Europe & US_).
- A label listed twice with its catalog number written two ways is kept once; _Not On Label_ becomes _[no label]_.
- Every artist and label carries its Discogs link for Apollo.

#### Apple Music

Pages: `music.apple.com/<country>/album/…`

- Read from the page's country store.
- Every track has its ISRC; every artist its Apple link.
- _- Single_ / _- EP_ at the end of the title is the type, not part of the title.
- Music videos are left out.
- The link gets _streaming page_ and, when the iTunes Store sells the album, _purchase for download_.
- An album can list tracks Apple doesn't offer, so 1.8 is followed by 1.10. First Contact names them and asks first; _Import anyway_ adds each as an empty track at its position, for you to title or remove, and the edit note lists them.

#### Tidal

Pages: `tidal.com/album/<id>`, `tidal.com/browse/album/<id>`, `listen.tidal.com/album/<id>`

- Read from the US store, else the British or German one.
- Every track has its ISRC; every artist its Tidal link.
- The _feat._ Tidal puts in a track's version goes into the credit, any other version (_Radio Edit_) stays in the title.
- Tidal has no label field, so the label is read from its copyright line: _℗ 2020 Outpost Recordings_ gives Outpost Recordings, _… under exclusive license to Columbia Records, a Division of …_ gives Columbia Records. A line that doesn't read as one name leaves the label for you.

#### Qobuz

Pages: `qobuz.com/<country-lang>/album/<slug>/<id>`

- Qobuz's per-track artist is unreliable (it can name a band member), so an album by one artist credits its main artists on every track, with the title's _feat._; a Various Artists album takes each track's artist.
- The type isn't given, so it is guessed.
- A page that lists only part of a long album says so in the log.

#### Beatport

Pages: `beatport.com/release/<slug>/<id>`

- Every track has its ISRC and Beatport link; every artist and the label their Beatport link.
- A mix name other than _Original Mix_ goes into the track title: _Leg Pulling (Dub)_.
- Beatport credits every track artist to the release, so more than four of them make it Various Artists.
- Beatport's own type is mostly just _Release_, so the type is usually guessed.
- The link gets _purchase for download_ and, when it streams, _streaming page_.
- When [Mission Control](../mission_control/README.md#consolidate-a-new-release) compares a Beatport album it isn't open on, Beatport's bot check can refuse the page. It is then read through [Platform Check](../platform_check/README.md)'s Beatport login; without one, open any Beatport page in this browser first.

#### Spotify

Pages: `open.spotify.com/album/<id>`

- If the log says nothing was heard from the player, reload the page.
- Every artist and every track has its Spotify link.
- The date is as precise as Spotify has it.

#### YouTube Music

Pages: `music.youtube.com/browse/MPREb_…`, `music.youtube.com/playlist?list=…` (an album's playlist or anyone's)

- Every artist has its YouTube Music channel.
- Featured artists come from the title's _feat._: YouTube Music lists them as main artists.
- The type (Album, EP, Single) is YouTube Music's; the date is the year only.
- The link is the album playlist.
- A playlist that isn't an album's becomes a release of its tracks, with no type. Its artist is the one all the tracks share, else Various Artists.
- In a playlist of uploaded videos, a title like _Trio Dag - Ljubav - (Audio 1974) HD_ gives the artist (Trio Dag) and the track (Ljubav). The year comes from the playlist's title, as in _(Album 1974)_.
- On `www.youtube.com`, only an album's playlist.

#### Volumo

Pages: `volumo.com/album/<barcode>-<slug>`, `volumo.com/album/<id>`

- Every track has its ISRC; every artist its Volumo link.
- A mix name other than _Original Mix_ goes into the track title.
- More than four release artists make it Various Artists.

#### HDtracks

Pages: `hdtracks.com/#/album/<id>`

- HDtracks has no artist pages, so artists have no link to hand off.

#### SoundCloud

Pages: `soundcloud.com/<user>/sets/<slug>`

- A set the label distributed (a _label set_ above) has each track's ISRC and the barcode; the set's type (album, EP, single, compilation) is used.
- The label is the set's; a set without one takes the label its tracks name.
- Only the uploading account has a SoundCloud link to hand off.

#### Amazon

Pages: a CD's, a vinyl's or an MP3 album's product page, `amazon.<country>/…/dp/<id>`, in Amazon's stores (.com, .co.uk, .de, .fr, .it, .es, .ca, .co.jp, .com.au, .com.br, .com.mx, .in, .nl, .se, .pl, .com.be)

- No Amazon account is needed. The button shows only on a music product's page.
- The release artists are the byline's _(Artist)_ names; every track gets them, since the store's tracklist names no track artists.
- The store shows no track lengths for a CD or vinyl, and no ISRCs or type, so the type is guessed. A barcode is filled in only when the product details list one.
- The format is the byline's (_Audio CD_, _Vinyl_, _MP3 Download_); a tracklist split into discs makes one medium per disc.
- The label and catalog number come from the product details (_Label_, _Manufacturer reference_), and the date from _Original Release Date_, which for a reissue can be the original's.
- The link added is MusicBrainz's Amazon ASIN one (`amazon.<country>/gp/product/<id>`); the country is left empty, since a store sells imports too.

#### Amazon Music

Pages: `music.amazon.com/albums/<id>`, and the other countries' `music.amazon.*`

- No Amazon account is needed. The catalogue read is amazon.com's (US).
- The tracklist is one medium: Amazon Music doesn't mark discs, so split them in the editor.
- A track's artists come from its artist line (_A, B & C_), and only the first has an Amazon Music link; an _&_ inside one name (_Simon & Garfunkel_) stays one artist.
- The date is the one the album page shows, which for a reissue can be the original's.
- The label is read from the ℗ line, as for [Tidal](#tidal); the whole line also goes to the annotation (see [Settings](#settings-3)), since it may or may not name the label.

#### Audiomack

Pages: `audiomack.com/<artist>/album/<slug>`, `audiomack.com/<artist>/song/<slug>`

- No Audiomack account is needed.
- A song page is imported as a one-track single.
- A track's artists come from its artist line (_A, B & C_), and the featured ones from its title or Audiomack's _featuring_. Only the uploading account has an Audiomack link to hand off.
- The tracklist is one medium.

#### 7digital

Pages: `<store>.7digital.com/artist/<artist>/release/<slug>`

- No 7digital account is needed. If the page asks you to prove you're human, do it first, then import.
- The barcode, type, date, discs and ISRCs come from 7digital's catalogue, which can't list an album's tracks: each track is searched for, a few at a time.
- A track's artists come from its artist line (_A, B & C_, _A x B_, _A feat. B_). The release artist has a 7digital link to hand off, and so does a track artist who is the whole line.
- When [Mission Control](../mission_control/README.md#consolidate-a-new-release) compares a 7digital album and the page asks to verify you're human, the album is read from 7digital's catalogue search instead: the same data, without the page's ℗ and © lines.

To find the barcode, FC calls `api.7digital.com/1.2/release/search` with the album title, then with `artist + title`, 50 results per page. It tries the store’s country first, then GB, then US. It keeps the result whose `release.id` matches the ID on the page, taken from `.release-info[data-releaseid]` or the number at the end of the URL. FC reads `rel.barcode`

#### Ototoy

Pages: `ototoy.jp/_/default/p/<id>`

- No Ototoy account is needed.
- Ototoy shows no barcode, ISRCs or type, so the type is guessed and the country is Japan.
- The date is the original release date when the page has one.
- A track's artists are all the artists Ototoy links for it, and the featured ones come from its title's _(feat. …)_. On some compilations those links include the arranger or the label, so check the track artists there.
- The hi-res and CD-quality editions are separate pages; the format some titles carry (_Disc2(24bit/44.1kHz)_) is left out of the title.
- The catalog number isn't filled in: Ototoy often shows the CD's or a distributor's code instead.

#### Traxsource

Pages: `traxsource.com/title/<id>`

- No Traxsource account is needed.
- Traxsource shows no ISRCs or type, so the type is guessed. The barcode is filled in only when the description or the catalog number is one.
- A track's mix is added to its title in parentheses; _Original Mix_ is left out.
- More than four release artists make it Various Artists.
- Traxsource is behind a bot check, so [Mission Control](../mission_control/README.md#consolidate-a-new-release) can read a Traxsource album only after you open a Traxsource page in this browser.

#### mora

Pages: `mora.jp/package/<label>/<id>/`

- No mora account is needed.
- mora shows no ISRCs or type, so the type is guessed and the country is Japan. The barcode is filled in only when mora's product code is one; otherwise that code goes in as the catalog number, so check it.
- The tracklist is one medium: mora doesn't mark discs, so split them in the editor.
- Every artist has their mora link.

#### Melon

Pages: `melon.com/album/detail.htm?albumId=<id>`

- No Melon account is needed.
- Melon shows no ISRCs or barcode. The type comes from Melon's album type (정규, 싱글, EP, OST…), and the country is South Korea.
- The label is the album's planning company (기획사), not its distributor.
- Every artist and every track has its Melon link.

#### Bugs

Pages: `music.bugs.co.kr/album/<id>`

- No Bugs account is needed.
- Bugs shows no ISRCs or barcode. The type comes from Bugs' album type (정규, 싱글, EP, OST…), and the country is South Korea.
- The label is the album's planning company (기획사), or its distributor (유통사) when there is none.
- Each track's length is a request to Bugs, so a long album takes a moment.
- Every artist and every track has its Bugs link.

#### Internet Archive

Pages: `archive.org/details/<identifier>`, audio items and Live Music Archive concerts only

- An archive item is an upload, so its data is what the uploader gave: the files' tags (title, artist, album, track number) when they have them, otherwise the item's title (often "Artist - Album") and file names. Check every field.
- The tracks are the uploaded audio files, in track-number order, with their lengths; a song uploaded in two formats counts once, and the archive's own converted copies are left out.
- The date is the item's date, when it has one; the upload date is never used.
- The barcode comes from the item's UPC or barcode field, when it has one (CD rips often do). No label or ISRCs. The release gets the item as its free download and free streaming link.

#### AllMusic

Pages: `www.allmusic.com/album/release/<slug>-mr<id>`

- The data comes from TiVo's music API, which AllMusic is built on. A first call can take 20 seconds, and when the API is down the import stops with an error.
- The type is Compilation or Live when AllMusic flags it so; the country is left empty.
- Every artist has its AllMusic link.

#### RateYourMusic

Pages: `rateyourmusic.com/release/<type>/<artist>/<album>/`

- RYM is behind a browser check, so First Contact reads the page you have open and never fetches it; it stays out of Mission Control.
- An album's main page is all its issues together: it gives the title, artists, type, date and tracklist, but no label. An issue's page also gives its label and catalog number; RYM's "No Label" becomes MusicBrainz's `[no label]`.
- No link is added: MusicBrainz takes these sites only on release groups and artists (the edit note names the page). No barcode, no ISRCs, no country.

#### Album of the Year

Pages: `www.albumoftheyear.org/album/<id>-<slug>.php`

- Like RYM, it's behind a browser check: the open page is read, never fetched, and it stays out of Mission Control.
- Title, artists, date, label and the tracklist (with lengths when AOTY has them); AOTY's "No Label" becomes MusicBrainz's `[no label]`; the type comes from AOTY's format (LP, EP, Single, Compilation, Mixtape, Live, Remix, Soundtrack).
- No link is added: MusicBrainz takes these sites only on release groups and artists (the edit note names the page). No barcode, no catalog number, no ISRCs.

#### VGMdb

Pages: `vgmdb.net/album/<id>`

- VGMdb is behind a browser check, so First Contact reads the open page and never fetches it. It stays out of Mission Control and Harmony.
- Title, date, label with catalog number, barcode, format, and the tracklist with discs and lengths. The artists come from the Performer credit, else the Composer credit. A soundtrack gets the Soundtrack type.
- The VGMdb link is added to the release.

#### Juchify

Pages: `juchify.com/<language>/album/<id>`

- Juchify streams old North Korean albums, copied from their CDs and tapes.
- The title, the artists and the track titles are imported in the page's language: Korean on a `/ko/` page, English on any other. Switch Juchify's language before the import to get the other one.
- The release is Juchify's own digital release: the format is Digital Media and the country is Worldwide. The date stays empty, because the album's date on Juchify is the original's, not Juchify's.
- The annotation names the original release: its date, North Korea, and its format (CD, cassette or vinyl).
- The album page is added to the release as a stream-for-free link.
- No barcode, no catalog number, no ISRCs. It stays out of Mission Control and Harmony.

#### Presto Music

Pages: `prestomusic.com/classical/products/<id>`, `prestomusic.com/jazz/products/<id>`, `streaming.prestomusic.com/album/<id>`

- No Presto account is needed.
- The shop and the streaming app share their product numbers, so an album imports the same from either. ISRCs come from the streaming app, so only an album that streams has them.
- From the streaming app the release is _Digital Media_, with the streaming link and the shop link. Its barcode comes from the booklet, so an album without a booklet has none.
- From the shop, a download also gets the streaming link, when the album streams. A CD, SACD or vinyl doesn't: on MusicBrainz the download is a separate release.
- Presto sells CDs, SACDs, vinyl and downloads, so the medium's format is the one on the page: _CD_, _Hybrid SACD_, _Vinyl_, or _Digital Media_ for a download. A physical one gets the _purchase for mail-order_ link and no packaging; the country is left for you.
- A set of several discs (_5 CDs_) comes as one medium: Presto doesn't say where each disc starts. A message says so; split it at each disc's first track with Apollo Editor's [Split medium](../apollo_editor/README.md#merge-and-split-mediums).
- A classical work's movements are its tracks, titled _Work: Movement_; a work without movements is one track. The composer Presto puts before a title (_Beethoven: …_, _Ida Sand: Salt & Sugar_) is left out.
- Track artists are the names Presto lists for each work without an instrument or role. The musicians listed with one (_Ida Sand (piano)_, _Ola Gustafsson (guitar)_) are left out; when every name has one, as on most classical pages (_Chiaroscuro Quartet (stringquartet)_), all of them are the artists. Artists have no Presto link to hand off.
- Some lengths are missing; those tracks get none.
- When the shop page lists no tracks (a new vinyl, say), the tracklist is taken from another format of the same album, the CD first. A message and the edit note say where it came from: check it, as the vinyl can differ. When no format lists tracks, nothing is imported.

#### Juno Records

Pages: `www.juno.co.uk/products/<slug>/<id>/`

- Juno Records is a UK shop for vinyl, CDs and cassettes. No account is needed.
- First Contact reads the open page: title, artists, date, label with catalog number, format, and the tracklist with lengths.
- Juno writes artist names in capitals. The names come from the artist links, which keep the real case.
- Each record side on the page is a group of tracks. On a 2 x LP, sides 1 and 2 are the first record, and sides 3 and 4 the second. When the sides do not match the discs, each side is a medium, and a message says so.
- A compilation (_VARIOUS_) gets Various Artists, and each track gets its own artist.
- Juno shows no barcode and no ISRCs, and the country is left for you. Some CDs have no track lengths.
- The product page is added as a _purchase for mail-order_ link. Juno's review goes in the annotation.

### Artist matching

First Contact hands every credited artist's platform link, the release's and each track's, to [Apollo Editor](../apollo_editor/README.md#artist-matching), which matches them, the link first: on start with _Auto-match on start: Label, Artist_ (the default), or with its **Match**. Apollo offers to add the link to an artist that lacks it, or to create the artist with it. Other scripts can read the same [handoff](#handoff).

### Archive

On every import, First Contact has the Internet Archive's [Wayback Machine](https://web.archive.org/) save the album page, so anyone can later check what it showed; the snapshot is found by the page's address.

- The import doesn't wait for the save; the [log](#settings-3) says whether the Internet Archive took it.
- Deezer and Apple Music build their pages in the browser, so a saved page shows little. For these, the album data First Contact read is saved too.
- Discogs refuses the Internet Archive, so its release data is saved instead.
- Spotify, Tidal and YouTube Music also build their pages in the browser, and their data can't be saved. For these, add your archive.org keys: the save then also takes a screenshot of the page.

#### archive.org keys

Anonymous saves are limited per connection, so after many imports some are refused. With your own keys:

- the limit is much higher;
- each save also takes a screenshot of the page;
- a page saved in the last 30 days isn't saved again.

To get them, make a free account on [archive.org](https://archive.org), log in, and open [archive.org/account/s3.php](https://archive.org/account/s3.php). Copy the _access key_ and the _secret_ into **⚙︎ → archive.org keys**.

[Apollo Editor](../apollo_editor/README.md#archive) archives a release's links with the same keys, shared in [String Theory](../string_theory/README.md).

> [!NOTE]
> Archiving sends the address of every album you import to archive.org, and with keys, under your account. Turn **Archive the album page on the Internet Archive** off in [Settings](#settings-3) if you don't want that.

### Moving the button

Drag the buttons anywhere; each platform remembers its place, and **⚙︎ → Reset** puts them back. They stay put on the screen, or, with _Moved button scrolls with the page on_ platform, scroll with that platform's page.

### Settings

**⚙︎**, or a right-click on any of the buttons.

#### Import

| Setting                                       | Default                   |                                                                                                                     |
| --------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| MusicBrainz server                            | musicbrainz.org           | where the release editor opens and the album is [looked up](#already-in-musicbrainz): musicbrainz.org, beta or test |
| Check MusicBrainz                             | On page load              | when the album is [looked up](#already-in-musicbrainz) in MusicBrainz                                               |
| Found releases beside the button              | on                        | with _On page load_: the [found releases](#found-releases) beside the button                                        |
| Annotation from _platform_'s notes            | on                        | the album's [notes](#platforms) go into the annotation, with _From <platform>: <album page>_                        |
| Set Country as Worldwide for digital releases | on                        | on Discogs, use Worldwide for digital releases instead of its country                                               |
| Close this page after the import              | off                       | the tab closes once the album is sent on; not on a failure                                                          |
| Consolidate button                            | on                        | the [Consolidate button](#consolidate) beside **Import to MusicBrainz**                                             |
| Send to Harmony button                        | on                        | the [Harmony button](#send-to-harmony) before **⚙︎**                                                                |
| Harmony                                       | harmony.pulsewidth.org.uk | which Harmony the [Harmony button](#send-to-harmony) opens: this one or harmony.mybrainz.dev                        |

A review in the notes is the critic's text (Qobuz's and Apple's are usually AllMusic's): check you may copy it before you submit.

#### Archive

| Setting                                        | Default |                                                                                  |
| ---------------------------------------------- | ------- | -------------------------------------------------------------------------------- |
| Archive the album page on the Internet Archive | on      | each import saves the album page; see [Archive](#archive-1)                        |
| archive.org keys                               | none    | higher limits and a screenshot; shared with Apollo; see [keys](#archiveorg-keys) |

#### Button

| Setting                                          | Default |                                                                                                               |
| ------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------- |
| Icon only                                        | off     | the button shows only its icon; its tooltip and progress stay                                                 |
| Hide settings button, use right click instead    | off     | no **⚙︎**; right-click any of the buttons for the settings                                                    |
| Moved button scrolls with the page on _platform_ | off     | on this platform only, a [moved](#moving-the-button) button stays on its spot on the page and scrolls with it |
| Position: Reset                                  |         | **this one**: back to the bottom-right corner on this platform; **all**: on every platform                    |

### Notes

#### Log history

The log of a page where a release was imported, or where something went wrong, is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and page. **Clear history** deletes First Contact's.

#### Handoff

Other scripts on the release editor page can read what First Contact sent: the release and every track with each artist's name and platform link. [DEVELOP.md](../first_contact/DEVELOP.md#handoff) says how, and how each platform is read.

#### Archiving requests

[DEVELOP.md](../first_contact/DEVELOP.md#archive) lists the requests sent to the Internet Archive, with and without keys.

---

## Fusion

A merge assistant for MusicBrainz recordings: gather candidates, let Match group the duplicates, adjust by hand, and submit every merge from one window.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/fusion/fusion.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/fusion/fusion.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../fusion/CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=edit_note_content&conditions.0.operator=includes&conditions.0.args.0=Fusion)

<img src="../fusion/screenshots/pool-groups.png" />

### Features

- **[Pool and groups](#pool-and-groups)**: candidates on the left, merge groups on the right.
- **[Adding](#adding)** from the page you are on: a release, a release group, a recording, an artist's whole catalogue, or any entity to merge.
- **[Match](#match)** groups likely duplicates by ISRC, AcoustID, title, artist and length.
- **[Merging](#merging)** submits the merges in the background, each with an itemised edit note.
- **[Other entities](#other-entities)**: artists, releases, works and the other types collected and merged the same way.

### Pool and groups

Every candidate starts in the **Pool**. A live recording has a **live** tag; the place a recording was made shows after **@**, the date in its tooltip. Drag a candidate into a group, double-click it for the *current* group (whose header you clicked last), or select it and click a group. The grid icon in the pool's header, **Group all**, puts the selected candidate, or every one the filter shows, in one new group.

**Sort** the pool by **Added**, **Title** (ignoring a bracketed part such as *(remastered)*) or **Artist** then title. A repeated title is tinted, each run in its own colour. Match doesn't depend on the sort.

Type in the pool's filter to show only the candidates that match it.

◀ in the pool's header folds the pool to a thin rail, so the groups get the full width. Hovering the rail opens the pool over the groups until the pointer leaves it; ◀ there, or a click on the rail, keeps it open.

In a group:

- the **target**, the recording that survives, is on top with a gold ★; another row's ☆ makes it the target;
- ▶ on a row shows every release the recording is on; right-click it for every recording in the group;
- ↩ returns a recording to the pool, ✕ drops it altogether;
- 🗑 deletes the group and returns its members to the pool;
- **Clear ▾** in the groups' header clears all of this type, or one part: it empties the pool, returns every group to the pool, or removes the merged groups;
- a shared ISRC or AcoustID is tinted, one colour per value; past three, the unshared rest folds behind *+N more*;
- an AcoustID opens acoustid.org, where a wrong link can be fixed; ↻ then reloads the group's AcoustIDs, keeping its members;
- a length outside the tolerance is flagged amber, with the spread next to the title;
- a warning next to the title says when the members can't be one recording, or may not be: *live + studio*, *N places* (recorded at different places, or at one place on different dates), or *disamb.* (their disambiguations differ);
- a recording without a disambiguation shows its release's, tagged *album*, when another member's release is in the same release group; the *disamb.* warning compares it too.

### Adding

Fusion opens empty. **Ctrl+click** or **middle-click** its corner icon for the add menu, which offers what this page has to merge; the page's own entity starts ticked; select what else you want and **Add**. The pool fills without opening the window:

| Page             | Offers                                                                  |
| ---------------- | ----------------------------------------------------------------------- |
| Release          | the release, its recordings, its release group, its artists             |
| Release group    | the release group, its recordings, its releases, its artists            |
| Recording        | the recording, its artists                                              |
| Work             | the work, its recordings                                                |
| Artist, any tab  | the artist, its recordings, its works, its releases, its release groups |
| Any other entity | that entity                                                             |

Recordings come into the pool as follows:

| Page            | Pool                                                                   |
| --------------- | ---------------------------------------------------------------------- |
| Release         | its recordings; *Load recordings from RG edition* adds another edition |
| Release group   | the recordings of every release in the group                           |
| Recording       | that recording                                                         |
| Work            | every recording of the work (up to 2000)                               |
| Artist, any tab | the artist's entire catalogue, not just the visible page (up to 2000)  |

**+** in the pool's header opens a field across it: paste a recording, release or release-group MBID or URL there to add it.

With the [String Theory](../string_theory/README.md#command-palette) bundle, **Ctrl+K** lists Fusion's commands too: open each type's window, add what this page offers, and the open window's buttons (Match, Group all, Merge all, Clear everything and the rest).

### Match

Match groups the recordings still in the pool, so a group you built by hand is never undone. The **Cutoff** sets how much evidence it needs:

| Cutoff             | Groups two recordings when they share…                                     |
| ------------------ | -------------------------------------------------------------------------- |
| strict *(default)* | an ISRC or an AcoustID                                                     |
| normal             | …or a similar title and artist, with lengths within tolerance (or unknown) |
| loose              | …or a similar title with either the length or the artist                   |

Each level has a colour, shown in the Cutoff's dot and its tooltip: a group card is tinted with the strictest level it still holds at.

Titles tolerate small typos, and a mix or edit written another way (*Song (Radio Edit)* and *Song - Radio Edit*), but not a word on each side that the other lacks: *Dwell I* and *Dwell IV*, or *In Volo - Drift* and *In Volo - Trace*, are different titles. Artists are compared by MBID when both recordings have them, so *Radium* and *DJ Radium* credited to the same artist match.

Match never groups:

- a video with an audio recording (not even with a shared ISRC; manual grouping refuses it too);
- a recording that has an open edit (unless you choose **Include pending edits**);
- a live recording with a studio one, or two recordings made at different places, or at one place on different dates (not even with a shared ISRC or AcoustID);
- lengths further apart than the setting (30 s);
- two recordings with ISRCs from one batch (the same registrant and year) but none in common, such as *QZTRX2699407* and *QZTRX2699409*: those are different tracks;
- two recordings that share only an AcoustID when their titles differ, such as *Feel What You Feel* and *Suspended Space*: AcoustIDs are submitted by users and sometimes land on the wrong recording.

A group's chips show the signals that hold for **every** member; one that holds for some is partial.

The **RG** chip compares the release groups of the releases known for each recording: green when all share one, and dim otherwise. Its tooltip distinguishes different release groups from unknown ones. The automatic edit note includes the result when known.

The **RT** and **RA** chips do the same for the release title and the release artist credit, exactly as MusicBrainz spells them: green when one title, or one artist credit, appears on every recording's releases. The edit note states them too.

#### Include pending edits

**Include pending edits**, in the menu beside Match, uses the selected cutoff but also groups recordings marked as having open edits and allows those groups to merge. Check the edits before merging: the flag can indicate a real pending edit, though MusicBrainz can also show it incorrectly.

#### Match by position

**Match by position**, in the menu beside Match, ignores titles. It groups recordings that sit at the same track number on two different releases, with the same track count where both are known. It is meant for localised or translated titles, such as a Japanese edition beside its English one, where titles can't agree. The artists must still agree and the lengths must be within tolerance. Everything in the list above still holds. It runs only when you choose it, never on its own: on releases with different track lists it would pair the wrong tracks.

> [!NOTE]
> This follows MusicBrainz's [How To Merge Recordings](https://musicbrainz.org/doc/How_To_Merge_Recordings): match the acoustic content, not incidental metadata. The signals are a heuristic, so glance at each group before merging.

### Merging

**Merge ↗** on a group, or **Merge All** for each group in turn, submits without opening MusicBrainz's merge page.

Each merge gets an edit note listing what matched ("Same ISRC …", "Length difference 5s (3:59 – 4:04)"). ✎ in a group's title replaces it with your own text; Fusion's attribution line is always appended.

A merge always goes to a vote, even an auto-editor's, as a [destructive edit](https://musicbrainz.org/doc/Destructive_Edit). A refused merge is marked failed.

With **Auto clear merged** on (the default), a merged group leaves the board a few seconds after it merges, with its recordings.

### Other entities

Artists, releases, release groups, works, labels, places, events, series and collections are merged in a window like the recordings' one, a window per type. Every type with something waiting shows as an icon with its count, beside Fusion's corner icon and in the window's title; click one to open that type. The title shows every type, so an empty one can be opened too. The trash button in the window's header clears every type's pool and groups, recordings included, after asking. Each row shows what MusicBrainz's own merge page does: for a release its artist, format, tracks, country and date, label, catalog number and barcode; for other types their type, area, dates, ISWCs and the like.

Collections show their type, entity type, number of entities, collaborators and privacy. Only their owner can merge them. MusicBrainz applies a collection merge immediately, without an edit or vote.

- Add them with the [add menu](#adding), or paste a MusicBrainz link or MBID into the field under **+** in the pool's header.
- The pool and the groups work as the recordings' do, with the same filter, **Sort** and ◀ fold: select, drag or double-click entries into a group, ★ for the one that's kept, ↩ and ✕, ✎ for the edit note. **Group all** puts the selection, or the pool as filtered, in one group.
- A group's chips show the fields all its members share, and a value shared by some is tinted alike in the rows. A release group of releases needs a merge strategy before it can merge: append mediums or merge them. None is preselected.
- The **RG** chip on a release group card compares the releases' release groups, and the automatic edit note includes the result when known. Older entries may need to be added again to supply it.
- In an artist group, the **Alias** chip says when one member's name is an alias of another: green when it matches exactly, partial when every word of the name is in the alias. The matched alias shows under that name.
- **Merge** submits one group, **Merge All** every group in turn; **Clear ▾** clears all of this type, empties the pool, returns the groups to the pool, or removes the merged ones.

What you collect, recordings included, is kept in your userscript manager and shows in every open tab.

Right-click a type's icon in the window's header or its counter beside Fusion's corner icon to empty that pool. Grouped entries stay.

#### On merge edits

An open merge edit of any type, on its own page or in an edit list, shows Fusion's group card instead of MusicBrainz's Merge and Into tables, read only: the same chips, tinted values and alias lines (for recordings, the recordings window's card with ISRCs, AcoustIDs and lengths), so a voter sees what the merged entries share. A recording's ▶ unfolds every release it is on, as on the board; the header's toggle, or a right-click on a ▶, unfolds them all. Fusion's icon on the card switches to MusicBrainz's own tables, and the **Fusion** button above switches back; the choice is remembered. The button stays while the card shows too: a click switches between the two, the card reading its entries again, and a right-click opens Fusion's log. Each entry is read from MusicBrainz when the edit scrolls into view. This holds in Event Horizon's edit view and lists too, and on an edit reached without a page load. Applied and failed edits keep MusicBrainz's tables.

### Settings

The ⚙ window (or right-click Fusion's corner icon), which also holds the activity **Log**:

| Setting                                           | Default |                                                            |
| ------------------------------------------------- | ------- | ---------------------------------------------------------- |
| Look up AcoustIDs                                 | on      | fetch the pool's AcoustIDs from acoustid.org               |
| Auto clear merged                                 | on      | a merged group leaves the board a few seconds after        |
| Preload group release details                     | off     | fetch every grouped recording's releases in the background |
| Length tolerance                                  | 5 s     | lengths this close count as the same                       |
| Match never groups if lengths differ by more than | 30 s    | whatever else matches; grouping by hand still can          |
| Add Fusion card on merge edit pages               | on      | [the card on merge edits](#on-merge-edits); after a reload |

### Notes

- The log of a page where recordings were merged, or where something went wrong, is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and page. **Clear history** deletes Fusion's.

---

## Group Therapy

Batch operations and helpers for the MusicBrainz *Edit relationships* page.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/group_therapy/group_therapy.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/group_therapy/group_therapy.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../group_therapy/CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=edit_note_content&conditions.0.operator=includes&conditions.0.args.0=Group+Therapy)

> [!TIP]
> [Uncheck checkboxes with Esc](https://github.com/chaban-mb/userscripts/blob/main/docs/USERSCRIPTS.md#musicbrainz-uncheck-checkboxes-with-esc) is a good companion.

### Features

- **[Batch delete](#batch-delete)** by role, by entity, or both.
- **[Copy and move](#copy-and-move)** credits between recordings, works, releases, and a release and its recordings.
- **[Set dates](#set-dates)** on many credits at once.
- **[Release group consolidation](#release-group-consolidation)**: one matrix of release credits across the whole group.
- **[Work matching](#work-matching)** links recordings to existing works, a medley to each of its works.
- **[Text parser](#text-parser)** turns liner notes into relationships.
- **[Replace role](#replace-role)** on many credits at once.
- **[Credited as](#credited-as)** on many credits at once.
- **[Highlight](#highlight)** a role or an entity everywhere, with counts.
- **[Edit note](#edit-note)**: a line per action, under Group Therapy's signature.

Everything works on new relationships too, and, except consolidation, only stages changes for you to save. Most tools open with a right-click: such a control shows a menu pointer and names its menu in the tooltip, and **Right-click ▾** in the toolbar lists them all.

### Batch delete

Right-click a relationship's **×**:

- *Remove this one*
- *Remove "‹role›" — all tracks*
- *Remove "‹target›" — everywhere*
- *Remove "‹role›" + "‹target›"*

Each option shows what it touches (*guitar — all tracks (14) · tracks 1–12*) and keeps to the ticked recordings or works, if any. It works on works too.

<img width="500" src="../group_therapy/screenshots/remove.png" />

### Copy and move

The destinations are the ticked recordings, or every other track when none are ticked.

**From a recording or work**: right-click its checkbox and choose *Copy* or *Move* (copy, then remove from the source). The menu lists the credits, all ticked:

- right-click a credit to keep only its role; Shift + right-click adds a role;
- hover a credit for **[A]**, which ticks every track crediting that artist, and **[R]**, the same artist in the same role.

<img width="650" src="../group_therapy/screenshots/copy.png" />

**From another release** in the group: **⧉ Copy from release…** lists its release credits (artists and labels) to pick from. Roles that don't suit this release's format (vinyl-only on a digital edition) start unticked.

**Between the release and its recordings** (the toolbar's *Vertical* section):

- **⬆ Release → recordings** copies or moves the release credits to the recordings. A work role (lyricist, composer, librettist, translator) goes on the tracks' works, only when every chosen track has one; add works first with **◎ Match works…**. **Move** removes from the release only what it placed. Release-only roles (liner notes, mastering, artwork, ℗, ©…) start unticked.
- **⬇ Recordings → release** collects the recordings' credits onto the release, with the track range each covers.

Both take a [track selector](#track-selector) and map each role to the destination's link type by name; a role with no equivalent is skipped and counted.

#### Set dates

Right-clicking a dated relationship (a *recorded at* with a date) offers **Set dates from…**, listing every datable credit on the selected tracks, by track:

- the begin and end date (`YYYY`, `YYYY-MM` or `YYYY-MM-DD`) are prefilled from that relationship and editable;
- credits whose role is on your remembered **roles** list start ticked (right-click a role to add it, click its chip to drop it);
- **Apply** sets the date on every ticked credit that has none.

> [!NOTE]
> MusicBrainz's editor keeps an existing date when a relationship is updated, so dated credits are shown but left as they are.

### Release group consolidation

**▦ Consolidate RG…** shows every release credit across the group as a role × release matrix: one row per credit, one column per release (A, B, C…, with a format badge), green where the credit exists.

- Click a cell to add that credit to that release, a column letter to add everything addable to it, or **Auto select** for all. A credit that doesn't suit a release's format shows `·`; click to force it.
- **Apply** submits the additions, one batch per release.
- A release whose credits couldn't be read (MusicBrainz throttling) shows `?` and gets nothing until **Retry** reads it.
- With more than 10 releases, you pick which ones to consolidate.

<img width="800" src="../group_therapy/screenshots/consolidation.png" />

### Work matching

**◎ Match works…** links each recording to an existing work, so a compilation of standards reuses the works instead of creating duplicates. Candidates come from ISRCs (a recording sharing an ISRC usually shares the work) and from MusicBrainz's work search, ranked by exact title, then by how many recordings use each work: *Beat It* resolves to Michael Jackson's work, not a same-named cover.

<img width="800" src="../group_therapy/screenshots/match-works.png" />

| Dot |                                                                       |
| --- | --------------------------------------------------------------------- |
| 🔵   | confirmed by a shared ISRC                                            |
| 🟢   | the only work with this title                                         |
| 🟡   | exact title and clearly the most recorded, but others share the title |
| 🔴   | ambiguous; check it                                                   |

**⚡ Match** selects the rows at or above the **Cutoff**. ✎ on a row searches, takes a pasted work MBID or URL, creates a work, or picks a new work already set for another track, so a part II or an edit shares it. **＋ New work for unresolved** creates one for every unmatched recording. **Apply** stages the performance relationships.

**One track**: right-click its **Add related work** to add a new work named after the recording, without the dialog. Tracks with the same title share one new work.

**Medleys**: a title of several works [split by " / "](https://musicbrainz.org/doc/Style/Titles#Extra_title_information_(ETI)), like `Land of Hope and Dreams / People Get Ready`, gets a row per work, and **Apply** links the recording to all of them. `AC/DC`, without spaces, stays whole. **Split on /** (on) turns this off.

### Text parser

**✎ Text parser…** turns credit text (liner notes, a credits block, or the release's annotation via **Load annotation**) into relationships, reading each line with a [pattern](#patterns). It opens under the toolbar, in the page, so the release's tracks and credits stay in reach as you scroll. Its two top rows stay on top:

- the settings, what is left and **Apply**. What is left shows as one pill each (`5 names`, `2 roles`, `2 lines` not parsed), and a click on one takes you to the next: its row is marked, and what is missing in it flashes. `✓ all picked` shows when nothing is. The row you work in is marked too.
- the [pattern](#patterns) (its ▾ has the usual ones), 🔒 Freeze, the pasted text (one line until you click it, then numbered as the rows are), **Cutoff**, **Load annotation** and **Apply & clear annotation**.

<img src="../group_therapy/screenshots/text-parser.png" />

Each name gets one row: the credit on the left, MusicBrainz on the right.

- **Left**: the name as credited, its roles, the tracks a credit names, and under them the line each came from. **+** creates the artist, label or place (right-click: in the background).
  - A role in red has no match; the roles beside it, when there are some, are the closest, and a click picks one. Click the role itself to pick from all of them: the credit's kind (artist, label or place) is in the picker's header, its roles come first and the other kinds' last, each tagged with its kind. The pick applies to every credit with the same role text and the same kind of entity, so *produced at* picked for a studio leaves its line's producer an artist's *producer*, and it is remembered: that role text resolves by itself on the next release.
  - A line's text and its own pattern can be edited there, and **✕** removes the line. A line that gives no credit stays in its place as a *not parsed* row, to fix there.
  - A credit keeps the text's spelling as its credited name when it differs from MusicBrainz's; its tooltip shows both. Right-click the name to use MusicBrainz's instead, in the text too, or tick **Use MB name as credit** for every credit.
- **Right**: the pick, or the [candidates](#matching-1). **✓** picks one for every credit with that name; right-click **✓**: for one credit only. **✕** on a pick brings the candidates back.
  - The box under them searches, or takes a pasted MBID or URL. Where the role allows more than one kind, choose artist, label or place beside it. Picking a role of another kind (a label's *published* for "Publisher: …") does the same.
- Row colours: green is ready, amber needs a pick or a role, red has no candidates.
- **Copyright lines** (©, ℗, *licensed to/from*, *distributed by*, *marketed by*) are recognised without a pattern. One year becomes both the begin and end date, as [MusicBrainz asks](https://musicbrainz.org/relationship/2ed5a497-4f85-4b3f-831e-d341ad28c544). Several holders on one line (`℗ 2012 Shady/Aftermath/Interscope`) become one credit each, and a line with two markers is split in two when pasted.
- Matching runs by itself after each change: it resolves roles and finds each name's candidates. A role is matched by MusicBrainz's own wording, word by word, only among the roles the credit's kind can have: *Lyrics by* → *lyricist*, *All music written by* → *composer*, *Production by* → *production*, *Mastered by* → *mastering*. A role that exists only for labels picks a label; an ambiguous one defaults to a label, or an artist when the name is one of the release's artists.
- Instruments and vocal types resolve to the *instrument* or *vocal* role plus that attribute: *Flute*, *Lead Vocals*, *Backing Vocals* → *background vocals*. A leading *Guest*, *Additional*, *Solo*, *Co-*, *Executive*, *Assistant* or *Associate* is added as an attribute when the role allows it: *Guest Vocals*, *Co-Producer*, *Executive Producer*.
- **Scope** sends the credits to the release (default) or to recordings chosen with a [track selector](#track-selector); the roles offered follow the scope.
- **Works**: a work role going to tracks goes on their works. *create none* (default) skips a track without one; *create needed* creates it, named after the recording, so match existing works first with **◎ Match works…** or it makes duplicates.
- **Apply** stages the credits. After **Load annotation**, **Apply & clear annotation** also clears the release's annotation, with its own edit note.

The text and the picks last until the page reloads.

> [!NOTE]
> Only single-line credits are parsed; grouped multi-line blocks are not.

#### Matching

Each candidate shows its type, life span and area, and why it ranks where it does (`+ on release`, `+ related`, `− born 1990`); its tooltip has the detail (*Already lyricist on this release*, *member of band · Toto*).

| Dot | Confidence  | Why                                                                         |
| :-: | ----------- | --------------------------------------------------------------------------- |
|  🟢  | Strong      | on the release or its group, a member or co-credit of its artist, your pick |
|  🟡  | Unique name | the only artist or label in MusicBrainz with this name or alias             |
|  🔴  | Weak        | the best guess                                                              |
|  ⚪  | You         | picked by you                                                               |

**Cutoff** (default *Unique name*) is the lowest confidence picked for you, and only when the candidate clearly leads the next one. A match below it waits on its row, marked *below cutoff*. Your picks are remembered for the release artist, so the next release of that artist starts from them.

The candidates also rank on the role and the release: a person for an instrument or a vocal, a group for an orchestra or a choir; someone born after the release or gone long before it ranks lower, and one from the release's country higher.

Beyond this release, the parser also looks at who the other releases of its release group credit (three of them, `+ same group`) and, for a name still left open, who recordings credit beside the release artist (`+ co-credit`).

**MB roles**, on a row with several candidates, asks whether each of them has held the row's role before: `+ producer ×3` (its tooltip says on what) ranks one up and can pick it, `− never producer` only says so. It reads up to five candidates' relationships from MusicBrainz, which takes a moment for a prolific one, so it waits for the click.

#### Patterns

A pattern works like [Apollo's track parser](../apollo_editor/README.md#pattern-parser): `R` is the role, `E` the entity (an artist, label or place, decided per row), and everything else is text the line must contain. Case doesn't matter, so `R by E` reads `PRODUCED BY JERRY ROSS`.

| Pattern       | Line                                                                      |
| ------------- | ------------------------------------------------------------------------- |
| `R: E`        | `Mastering: Nick Robbins`                                                 |
| `E - R`       | `Nick Robbins - Mastering`                                                |
| `R by E`      | `Produced by Jerry Ross`                                                  |
| `E[,] - R[,]` | `Cameron Allen - Flute, Tenor Saxophone` → one row per role               |
| `R: E[&]`     | `Graphic Design: Ricardo H Fernandes & Yacine Blaeich` → one row per name |

A bracket after `R` or `E` splits it into rows: `[,]` on commas, `[&]` on " & ", `[and]` on the word "and", `[, and /]` on all three. A word splits only with spaces around it, so `AC/DC` stays whole. A `;` separates several credits on one line.

**Where the pattern comes from**, strongest first:

| Source                               | Applies to         |
| ------------------------------------ | ------------------ |
| a line's own pattern box             | that line          |
| `Nick Robbins - Mastering {{E - R}}` | that line          |
| a line of only `{{E - R[,]}}`        | the lines below it |
| the pattern box at the top           | every other line   |

`{{}}` alone on a line ends a block. `{{…}}` can sit anywhere in a line and is cut out of its text, so credits printed in several shapes go in as one paste, each line kept as printed. Art Station's [AI scan](../art_station/README.md#ai-scan) writes them. **🔒 Freeze matched** pins the top pattern on the lines it matches, like in Apollo, and leaves lines with their own pattern alone.

**Tracks**: with **Tracks named in credits** on (the default), a clause after the role or the name, like `(1)`, `(A1 B2)`, `(tracks 2 6 9)`, `[tracks 1-3]` or `on tracks 2 and 6`, sends that credit to those tracks; every other credit follows Scope. A split never cuts inside brackets, so `Lyricist: Mimmo Epifani (tracks 1-3, 5-11)` read with `R: E[,]` stays one name.

A clause counts only when every number is a track on this release, so `(2003)` stays a year. A line with two track lists is marked **⚠ split line** and stays release-level.

#### Track selector

| You type       | You get                               |
| -------------- | ------------------------------------- |
| `3`, `A1`      | that track, as numbered in the editor |
| `5-7`, `1,3`   | a range, a list                       |
| `2:4`, `2:4-6` | track 4 (4–6) on medium 2             |
| `2:*`          | every track on medium 2               |
| `all`          | every track                           |
| *(empty)*      | the ticked tracks                     |

A number that matches no track position counts as the Nth track, so on a vinyl `1, 2, 4` finds A1, A2, B1.

### Replace role

Right-click a credit's pencil for **Replace role "writer"…** (every credit with that role) or **Replace "writer" for "X"…** (only that artist's), limited to the ticked recordings or works if any. Pick the new role from the types MusicBrainz accepts for that pair. Typical use: turn every *writer* on an instrumental release into *composer*.

> [!NOTE]
> MusicBrainz can't change a relationship's type, so this removes and re-adds it. Attributes belong to the old type and are dropped; the toast counts the credits that had some.

### Credited as

Right-click a credit's pencil for **Set “Credited as”…**, type the name, then pick where it goes: **As ‹role›** (that entity's credits in that role) or **In every role**, limited to the ticked recordings or works if any. Typical use: credit every *Meadowlands Arena* on a live release as *Brendan Byrne Arena*, its name at the time. The entity's own name clears the credited name.

### Highlight

Hover an entity or a role to light up every occurrence, with a count and where it appears: *48× · tracks 1–12*. An entity's tooltip shows its track and release counts, then a row per role it holds with its tracks (* when on every track) and a release icon when the release has it too; the role you hover stands out. So a release credit that repeats a track credit shows at a glance.

<img width="500" src="../group_therapy/screenshots/highlight.png" />

### Edit note

Group Therapy adds its signature and a line per action to the edit note (*Copied 2 credits from track 1 to tracks 2–5*, *Removed guitar (14)*), keeping your text.

### Settings

| Setting                   | Default |                                                                                                           |
| ------------------------- | ------- | --------------------------------------------------------------------------------------------------------- |
| Interface                 | HUD     | the toolbar, or *Dock icon*: the launcher in the bottom-right corner, whose click shows the toolbar there |
| Hide help text            | on      | hide MusicBrainz's help above the relationships                                                           |
| Hide native batch tools   | off     | hide MusicBrainz's own batch-tools table                                                                  |
| Auto-match on start       | off     | open the work matcher and match on page load                                                              |
| Auto-match on open        | on      | match when the work matcher opens                                                                         |
| Uncollapse media on start | on      | expand every medium on load                                                                               |

A right-click on the launcher opens the settings.

### Shortcuts

| Gesture                                      |                                           |
| -------------------------------------------- | ----------------------------------------- |
| right-click a relationship's **×**           | [batch delete](#batch-delete)             |
| right-click a recording's or work's checkbox | [copy / move](#copy-and-move) its credits |
| right-click a track's **Add related work**   | [new work](#work-matching) named after it |
| right-click an entity name                   | open that relationship's edit dialog      |
| right-click a credit's pencil                | replace role, or set dates                |
| right-click a credit in the copy list        | keep only that role (Shift adds it)       |
| hover an entity or role                      | highlight it                              |

### Notes

- The log of a page where relationships were added, or where something went wrong, is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and page. **Clear history** deletes Group Therapy's.

---

## ISRC Scout

Shows a release's ISRCs, fills in the missing ones from several providers, and finds and manages its recordings' streaming and store links.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/isrc_scout/isrc_scout.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/isrc_scout/isrc_scout.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../isrc_scout/CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=type&conditions.0.operator=%3D&conditions.0.args=76&conditions.0.args=78&conditions.1.field=edit_note_content&conditions.1.operator=includes&conditions.1.args.0=ISRC+Scout)

![screenshot](../isrc_scout/screenshots/isrc.png)

### Features

- **[Providers](#providers-1)** found through the release group and [Platform Check](../platform_check/README.md), not just the release's own links.
- **[ISRC badge](#isrc-editor)** by the release title, showing how many tracks lack an ISRC.
- **[ISRC editor](#isrc-editor)**: every track's ISRCs, with validation, provider [imports](#importing-isrcs), [per-track lookups](#per-track-lookup), [bulk paste](#paste-export-delete) (for any release's recordings too), export and deletion.
- **[Links](#links)**: find and add the recordings' streaming and store links, and end or remove existing ones.
- **[Tracklist](#tracklist-2)**: ISRC and Links columns on the release page's own tracklist.

### Providers

| Provider                        | ISRC import | Track links | Resolved by                                                                            |
| ------------------------------- | :---------: | :---------: | -------------------------------------------------------------------------------------- |
| Deezer                          |      ✓      |      ✓      | ISRC, on any release                                                                   |
| Tidal                           |      ✓      |      ✓      | ISRC, on any release                                                                   |
| Beatport                        |      ✓      |      ✓      | the album, matched by ISRC                                                             |
| Volumo                          |      ✓      |      ✓      | the album, matched by ISRC                                                             |
| Qobuz                           |      ✓      |      ✓      | the album; ISRCs by position, links by ISRC                                            |
| Apple Music                     |      ✓      |      ✓      | the album; by position (+ title for links)                                             |
| SoundCloud                      |      ✓      |      ✓      | the set (a track URL counts as a one-track release); by position (+ title for links)   |
| Audiomack                       |      ✓      |      ✓      | the album (a song URL counts as a one-track release); by position (+ title for links)  |
| Spotify                         |      ✓      |      ✓      | ISRCs through [a lookup service](#spotify-1); links from the album, by position + title  |
| Bandcamp                        |             |      ✓      | the album or standalone track page, by position + title                                |
| Internet Archive                |             |      ✓      | the item, by track number + title; each file gets a free streaming and a download link |
| Juchify                         |             |      ✓      | the album, by position + title in English or Korean                                    |
| [YouTube Music](#youtube-music-1) |             |      ✓      | the album or playlist, when linked (by position + title); else ISRC, on any release    |
| [Amazon Music](#amazon-music-1)   |             |      ✓      | the album, when linked (by position + title)                                           |
| HDtracks                        |      ✓      |             | the album                                                                              |
| [Presto Music](#presto-music-1)   |      ✓      |             | the album, shop or streaming link; by position                                         |
| [7digital](#7digital-1)           |      ✓      |             | the album: each track searched by title                                                |
| SoundExchange                   |      ✓      |             | a title and artist search                                                              |

An album-based provider needs the release's album link: already in MusicBrainz, found by Platform Check, or pasted with **(+)**. No login is needed anywhere except Qobuz outside the countries it serves (see [Qobuz](#qobuz-1)).

> [!WARNING]
> Album imports map tracks by position and trust the link: provider titles legitimately differ (*feat.*, *remaster*). A fill whose length is more than 10 s off is kept but marked amber, and counted as *⚠ N implausible*. An album with more tracks than the release is flagged as a likely wrong edition. Check the amber rows before submitting, or [remove them all](#submitting).

### ISRC editor

Click the **ISRC** badge (`✓ 12/12`, or `⚠ 9/12` pulsing when some are missing). Each track shows its ISRCs and an input for a new one: red is invalid, orange a duplicate, green good.

ISRCs show in their parts, `US-AM1-85-74817` (country, registrant, year, number); a copy is the plain code. *Show ISRCs in parts* turns it off.

#### Importing ISRCs

The toolbar shows the providers available for this release:

<img width="800" src="../isrc_scout/screenshots/toolbar.png" />

| Icon     | Comes from                                                                         |
| -------- | ---------------------------------------------------------------------------------- |
| circled  | the release's own links                                                            |
| plain    | [Platform Check](../platform_check/README.md)                                      |
| blue dot | another release in the group (option *Use providers from the whole release group*) |

**(+)** imports from any album URL you paste. **⟳ SoundExchange** searches every track by title and artist, fills the confident matches, and shows the other candidates per row; on a long release, click a *Not searched* row to search the next tracks. Deezer continues the same way.

> [!NOTE]
> A Platform Check link withheld for a barcode or format mismatch isn't used, because the mismatch may mean it's a different release altogether. *Ignore Platform Check link confidence* uses it anyway; a wrong track count always excludes it.

#### Per-track lookup

<img width="1000" src="../isrc_scout/screenshots/isrc-tracks.png" />

- **+1** fills the previous track's ISRC plus one.
- **lookup** looks the row's ISRC up on the selected provider and shows its title, artist and length, mismatches in red. Guests (*feat.*, extra artists) aren't a mismatch, and a word of five letters or more one letter off (*Les Ecrocs*) is marked ⚠ as *spelled differently*. Its menu switches every row to another provider; a right-click runs it on all tracks.
- **All** (top of the menu) checks the row's ISRCs on [every provider](#checking-every-provider) at once.
- **⚙** opens a SoundExchange search you can tune (title, artist, release, exact), with a link to run it on their site.

| Check         | Mismatch when                                                             |
| ------------- | ------------------------------------------------------------------------- |
| Title, artist | the words don't match (a couple of extra words, like a version, are fine) |
| Year          | recorded after the release year (+1)                                      |
| Length        | more than 10 s off; MusicBrainz's length is shown alongside               |

A result passing every check fills an empty field (blue); a length mismatch only warns (yellow). Lookups run when you leave a field you typed into, press the button, or search SoundExchange, whose captcha or rate limit shows in the toolbar to solve.

#### Checking every provider

**All** checks the row's ISRCs on every provider available for the release (not SoundExchange, which serves a captcha on nearly every run): the entered one and every ISRC the recording already has. **All** at the end of the toolbar, or a right-click on a row's **All**, checks every track.

The row shows a verdict: **✓ 4/4** when every provider that knows the ISRC agrees, **⚠ 1/4** when some don't, **– 0/4** when none knows it. Hover the verdict for the comparison; a click pins it. Each line starts with the provider's verdict:

- Deezer and Tidal look the ISRC up: ✓ their song for it is this track, ⚠ it is another song.
- An album provider (Qobuz, Apple, Beatport…) reads the release's album there: ✓ it has this ISRC at the same position as this track (📍), or at another position (↪ track 3: the album orders its tracks differently). When the album hasn't the ISRC at all, ✗ it has **another** ISRC at this track's position, offered with **use**. An ISRC that belongs to another track of the release, or that the row already has, is never offered.

The header lists the row's ISRCs first, then any other ISRC a provider named, each with how many providers have it for this track. Click one to see what the providers say about it. **copy** puts the comparison on the clipboard as a Markdown table.

#### Paste, export, delete

- **Paste** one ISRC per line in track order (an empty line skips a track), or address tracks: `3=USABC1234567`, `USABC1234567 | 1.3`, `1.3 USABC1234567`. Then *Apply to empty fields* or *Apply (overwrite)*. A line no track matches is counted in the message.
- **Paste for any release**: a recording's MBID or link in place of the track number (`<recording MBID>=USABC1234567`), or the exported JSON. A line with only a release or a recording (its link or MBID) adds it without an ISRC, a release with all its tracks; pasting such links anywhere in the window, outside a field, does the same. On a page with no release, *Open ISRC Scout* in [String Theory's command palette](../string_theory/README.md#command-palette) opens the window empty, ready for such a paste. They become rows of the table, below the release's own tracks and grouped under their release (× removes a group; a click on its header collapses or expands it, a right-click all of them), so the usual lookups and checks work on them, and **Submit** sends them with the release's own. An ISRC goes on one recording only: one pasted for two recordings, or one another track has, is marked as a duplicate and not sent.
- **Export** as text or JSON (`{ recordingMBID: "ISRC" }`), to the clipboard.
- Tick existing ISRCs and **🗑 Delete checked**: one *Remove ISRC* edit each, through your logged-in session.

#### Submitting

Submitting ISRCs needs authorizing once: **⚙ Setup → Authorize**, then approve in the tab that opens. musicbrainz.org and beta share it; test.musicbrainz.org needs its own. When MusicBrainz stops accepting it, Setup asks again; *Sign out* forgets it.

Amber fills (see the warning under [Providers](#providers-1)) are counted in the footer's *⚠ N implausible fills — verify*: click it to go to the first one, or **✕ Remove** to empty them all (**Undo** puts them back until the next change). Submitting with amber fills asks first: *Review first*, *Remove them, submit the rest*, or *Submit anyway*.

### Links

The **Links** tab shows, per track, what each recording already links to (**Linked**) and what was found but isn't linked yet (**Add**). Linked shows every site, ones ISRC Scout can't add too, with MusicBrainz's icon (or a globe) where ISRC Scout has none.

<img width="1000" src="../isrc_scout/screenshots/links.png" />

**Find links** resolves every track on every available provider, in parallel. A provider matched by position (Apple Music, Bandcamp, SoundCloud, Audiomack, Spotify, YouTube Music, Amazon Music, Internet Archive, Juchify) must also have the track's title, allowing a typo, a *feat.* or another apostrophe. A pasted release's tracks are matched on that release's own album links; a recording pasted alone gets links by its ISRC only. A Deezer track that no longer plays anywhere isn't offered. **➕ Add links** adds everything found, with no authorizing needed.

Bandcamp and YouTube Music also accept a small spelling difference in a short word when the track counts, position and length agree and the match is unambiguous. The log records these matches.

#### Match

**⚡ Match** does both: it imports ISRCs from the fastest source the release links (Qobuz, Audiomack, Apple Music, Tidal… before Deezer, 7digital and Spotify), moving on when one fails or gives nothing, then runs **Find links**. It skips the release group's links, which need you to look.

| Click               | on an **Add** icon               | on a **Linked** icon                           |
| ------------------- | -------------------------------- | ---------------------------------------------- |
| left                | open the provider's track        | open the provider's track                      |
| right               | add this link                    | toggle *ended* (shown faded)                   |
| Ctrl + right        | add every link on the track      | end every link on the track                    |
| Alt + right         | add this provider on every track | end this provider on every track               |
| middle              |                                  | remove this link                               |
| Ctrl / Alt + middle |                                  | remove on the track / this provider everywhere |

End a link when the release is taken down and it no longer resolves ([MusicBrainz style](https://musicbrainz.org/doc/Style/Relationships/URLs#When_to_remove)). Ending and removing work on any linked provider.

> [!TIP]
> Editions are often split by platform: one carries Deezer, another Spotify. With *Use providers from the whole release group* on, a provider missing here is taken from a sibling release (it shares the recordings) and marked with a purple dot.

### Tracklist

The release page's tracklist gets **ISRC** and **Links** columns. An ISRC opens its MusicBrainz page, an icon the provider's track; a platform with several links shows how many, and opens the first that hasn't ended. An ended link is faded. **ISRC** and **Links** above the tracklist show or hide each column.

### Settings

**⚙** in the editor's header:

<img width="420" src="../isrc_scout/screenshots/options.png" />

| Setting                                    | Default                    |                                                                                                                                                      |
| ------------------------------------------ | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Platforms                                  | all on                     | the platforms ISRC Scout uses ([Platforms](#platforms-1))                                                                                              |
| Authorize                                  |                            | OAuth for submitting ISRCs                                                                                                                           |
| Interface                                  | HUD                        | the button beside the release's title, or *Dock icon*: an icon in the bottom-right corner, in String Theory's dock when it runs, as in Event Horizon |
| Import buttons                             | icons                      | icons, text, or both                                                                                                                                 |
| Add ISRC/Links columns to tracklist        | on                         | columns and their controls on the release page ([Tracklist](#tracklist-2))                                                                             |
| Show ISRCs in parts                        | on                         | `CC-XXX-YY-NNNNN`, here and in [Mission Control](../mission_control/README.md)                                                                       |
| Use providers from the whole release group | off                        | take missing providers from sibling releases (one more lookup)                                                                                       |
| Auto match                                 | off (in the background)    | run [Match](#match-1) on opening or in the background                                                                                                  |
| Cache Match results                        | on, 7 days                 | reuse Match results for the chosen time; off keeps them only on this page                                                                            |
| Include slow platforms                     | on                         | in the background, Tidal too (about 1 s a track)                                                                                                     |
| Ignore Platform Check link confidence      | off                        | use links Platform Check withheld for a barcode or format mismatch                                                                                   |
| Repeat failed submits                      | on, 10 minutes or 10 times | try a submit again when MusicBrainz is busy (503) or the connection drops                                                                            |
| Spotify ISRC source                        | Harmony                    | or molla, or ISRC Hunt                                                                                                                               |

#### Platforms

A platform switched off loses its import button and lookup, Match, Find links and All skip it, and its found links are dropped. Platform Check keeps its own list.

### Shortcuts

| Key   |                                                               |
| ----- | ------------------------------------------------------------- |
| Esc   | close the open panel, else the editor                         |
| Enter | submit the focused URL input, or run the SoundExchange search |

The mouse gestures on links are in the [Links](#links) table.

### Notes

#### Log history

The log of a page where ISRCs or links were submitted, or where something went wrong, is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and page. **Clear history** deletes ISRC Scout's.

#### YouTube Music

YouTube Music shows no ISRCs. With the release's album linked, each track comes from its tracklist by position and title, as official audio. A linked playlist that isn't an album's, such as a label's uploads of the album, is read the same way; an uploader's _Artist - Title - (Audio 1974) HD_ is matched on the title alone. A song a free listener can't play is left out, as the links are *free streaming*. Without the album, the ISRC is searched; a result counts only as official audio with the track's title, within 3 s of its length, from this release's album. The log says what it skipped and why.

#### Amazon Music

Amazon Music shows no ISRCs; its links come from the release's linked album, by position or title, when the title matches and the length is within 3 s. They are added as *streaming page*; no account is needed.

#### 7digital

Each track is searched by its title, keeping the linked album's results; a long album takes some seconds. 7digital tracks have no pages, so there are no links. No login is needed.

#### Presto Music

The ISRCs come from Presto's streaming app, which shares the shop's product numbers, so a shop link works too, on a CD as on a download. An album Presto doesn't stream has none; the log says so. Presto doesn't say where each disc starts, so a set takes this release's discs in order when it has as many tracks.

#### Spotify

Spotify's ISRCs come through a lookup service. Pick it in **⚙ Setup**; switch if one is down or throttled:

- **[Harmony](https://harmony.pulsewidth.org.uk)**, the default, gives them by disc and position, with each track's length.
- **[molla](https://isrc.mollamusicgroup.com)** maps the album's ISRCs by position when its track count matches the release, otherwise by title and artist. Its shared quota often runs out.
- **[ISRC Hunt](https://isrchunt.com)** gives them by disc and position.

#### Beatport

An import reads the Beatport release in a background tab. A Beatport release page you open is read too.

#### Qobuz

Outside the countries Qobuz serves, its ISRCs need a Qobuz login: sign in under [Platform Check](../platform_check/README.md) (*⚙ Setup → Auth → Qobuz account*). The login works from anywhere, and ISRC Scout and Credit Hoarder share it; only its token is kept, never the password.

How each provider is read is in [DEVELOP.md](../isrc_scout/DEVELOP.md).

---

## Mammoth

Reusable edit notes in a panel beside the edit-note field of every edit form, and remembered values for any other field.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/mammoth/mammoth.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/mammoth/mammoth.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../mammoth/CHANGELOG.md)

<img src="../mammoth/screenshots/main.png" width=600 />

### Features

- **[Saved notes](#saved-notes)**: save, pin as buttons, search, sort and reorder edit notes, with a history of the notes you submitted.
- **[Mammoth babies](#mammoth-babies)**: the same for other fields (catalogue number, label, artist…), and **[any field you choose](#custom-fields)**.

### Saved notes

- **＋** saves the current text. In **History**, ★ moves a note to the saved ones.
- History keeps only notes you wrote: a note another script fills in by itself (Falcon's links, Art Station's cover upload, or any other script's) is left out unless you edit it ([how](../mammoth/DEVELOP.md#what-history-records)).
- ★ on a saved note pins it as a **button** under the field.
- Sort **manually** (drag ⠿), by **most used** or by **recent**.
- Click applies a note, replacing or appending ([Shortcuts](#shortcuts-6)); appending skips a line that's already there.

The panel starts minimized to an icon: hover to peek, click to pin, **⤢** restores it, **–** minimizes it.

> [!TIP]
> With *Scope per resource* on, each kind of edit note (release, artist, recording…) keeps its own saved notes and history.

### Mammoth babies

A 🦣 pin in a field recalls the values saved for it, shared across releases. The built-in ones cover catalogue number, label, artist, language, script, country, type and the task fields.

<img src="../mammoth/screenshots/babies.png" width=600 />

In the pin's panel, **＋** saves the current value and **✕** clears the field. On a saved value:

|     |                                                        |
| --- | ------------------------------------------------------ |
| ★   | pin it as a button under the field                     |
| ◉   | make it the default, filled in when the field is empty |
| 🗑   | delete                                                 |
| ⠿   | drag to reorder                                        |

Label and Artist recall the entity itself, by its MBID, not a new search.

<img src="../mammoth/screenshots/big-buttons.png" width=600 />

#### Custom fields

Put a 🦣 on any field of any MusicBrainz page: **⚙ → Babies → ＋ Add field**. The built-in fields are listed there too, so you can edit, disable or restore them (**↺ Defaults**).

<img src="../mammoth/screenshots/custom-fields.png" width=600 />

| Column       |                                                                                        |
| ------------ | -------------------------------------------------------------------------------------- |
| **Selector** | its selector (Inspect → *Copy selector*); commas for several; *matches N* checks it    |
| **Label**    | the panel's title, and the field's identity: fields with the same label share one list |
| **px**       | nudge the pin sideways, clear of the field's own icon                                  |
| **lvl**      | where the bar attaches: `0` floats under the field, `N` goes after its Nth ancestor    |
| **↵**        | submit the field's form after a recall, like pressing Enter (tags, header search)      |

Works on `<input>`, `<select>` and `<textarea>`.

> [!TIP]
> On an entity autocomplete (instrument, artist…), save the value with its MBID appended (`handclaps b8d84cec-…`) and recalling it selects that entity.

**`{ } JSON`** switches the list to editable JSON, which is also the export (copy) and import (paste + **Apply**):

```json
[
  { "selector": "div.instrument div.autocomplete2 input", "label": "Instrument", "deltax": 16 },
  { "selector": "input.tag-input", "label": "Tags", "submit": true },
  { "selector": "#some-field", "label": "Off for now", "enable": false }
]
```

Keys: `selector` (required), `label`, `deltax` (px), `deltav` (lvl), `submit`, `enable`, and `mbid`, which only means something on the built-in Label and Artist fields.

### Settings

**⚙** opens three tabs: **Settings**, **[Babies](#custom-fields)**, and **Import / Export** (paste many notes, or *Export all*, one note per line or separated by empty lines).

<img src="../mammoth/screenshots/options.png" width=350/>

| Setting                        | Default |                                                       |
| ------------------------------ | ------- | ----------------------------------------------------- |
| Scope per resource             | off     | separate notes per edit-note type                     |
| Hide help text                 | off     | hide MusicBrainz's help above the field               |
| Default click action           | replace | or append; right-click does the other                 |
| Insert new line when appending | on      | an appended note starts on a new line                 |
| Show note search               | off     | a search box over the saved notes                     |
| Sort saved notes               | Manual  | or Most used, Recent                                  |
| Button label length            | 24      | characters on pinned buttons (4–80)                   |
| Items shown                    | 6       | rows before the list scrolls                          |
| History size                   | 10      | submitted notes to remember (1–50)                    |
| Show mammoth babies            | on      | the [Mammoth babies](#mammoth-babies) on other fields |

### Shortcuts

In the edit-note field:

| Key          |                                                             |
| ------------ | ----------------------------------------------------------- |
| Ctrl + Enter | submit the edit                                             |
| Ctrl + ↑ / ↓ | cycle through saved notes                                   |
| Ctrl + B / I | bold / italic around the selection or the word at the caret |
| Ctrl + ,     | focus the note search                                       |

On a saved note or a pinned button:

|              |                                       |
| ------------ | ------------------------------------- |
| click        | apply with the default action         |
| right-click  | apply the other way                   |
| Ctrl + click | replace the field and submit the edit |

In a baby field, **Ctrl + ,** opens its panel with the filter focused; ↑ / ↓ and Enter pick a value. (Ctrl is ⌘ on a Mac.)

### Notes

- When another script drives the page, as Falcon does, Mammoth fills in no defaults: see [String Theory → Automated mode](../string_theory/README.md#automated-mode).

Mammoth's panel joins every edit-note field, other userscripts' included. How a script hosts it or adds a baby to its fields is in [DEVELOP.md](../mammoth/DEVELOP.md).

---

## Mission Control

One window on a release page that asks the other scripts what the release is missing, lets you review everything they found in one place, and applies it in one go.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/mission_control/mission_control.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/mission_control/mission_control.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../mission_control/CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=edit_note_content&conditions.0.operator=includes&conditions.0.args.0=Via+Mission+Control)

<img src="../mission_control/screenshots/main.png" />

> [!IMPORTANT]
> Mission Control finds and applies nothing on its own: each step is done by another script, which has to be installed. [String Theory](../string_theory/README.md) has them all.

### Features

- **[Probe](#probe)**: one click asks every script what is missing, and each card fills in as its answer comes.
- **[Tracks](#tracks)**: a row per track with its ISRCs, recording links, duplicate recordings and credits.
- **[Release and entity links](#release-and-entity-links)**: the platform pages found for the release, its artists and its labels.
- **[Compare with the platforms](#compare-with-the-platforms)**: read the release on its platforms and add what it lacks: a barcode, labels and catalog numbers, a release event, track lengths.
- **[Cover art](#cover-art)**: the best cover found, beside the current front, and Art Station's gallery, to add, order and type the other images Discogs and Amazon have.
- **[Release credits](#release-credits)**: what the credit sources have, with a way into Credit Hoarder.
- **[Genres](#genres)**: the genres the release's linked pages give, voted on Execute.
- **[Inspector](#inspector)**: everything found for one track.
- **[Execute](#execute)**: applies what you selected, script by script, in a fixed order.
- **[Consolidate a new release](#consolidate-a-new-release)**: compare an album across the platforms and take the best of each into the release editor, or into the release MusicBrainz already has. Start from the album's page, or [from its barcode](#from-a-barcode).

Open Mission Control with its corner icon on a release page. On a phone it fills the screen in one column.

### Probe

**↻** in the header asks every script at once. The header and the **Execution order** on the left show each step as it works: what it is doing, and how long since it last reported. A step that stays silent turns amber, and a script that never answered is asked again once; after that, click the amber status under its name to ask again. While First Contact waits for Platform Check, that click asks Platform Check again.

| Step                     | Script                                        | Finds                                                  |
| ------------------------ | --------------------------------------------- | ------------------------------------------------------ |
| Release and entity links | [Platform Check](../platform_check/README.md) | platform pages for the release, its artists and labels |
| Platforms                | [First Contact](../first_contact/README.md)   | what the release lacks, from the platforms' own pages  |
| ISRCs & recording links  | [ISRC Scout](../isrc_scout/README.md)         | ISRCs and track links                                  |
| Cover art                | [Art Station](../art_station/README.md)       | a better front cover, and the stores' other images     |
| Merge suggestions        | [Fusion](../fusion/README.md)                 | duplicate recordings in the release group              |
| Credits                  | [Credit Hoarder](../credit_hoarder/README.md) | per-track credits                                      |
| Genres                   | [Fuzzy Logic](../fuzzy_logic/README.md)       | genres from the release's linked pages                 |

Platforms, Fusion, Credit Hoarder and Fuzzy Logic are slow, so each has a switch under its step: **Auto** fetches during the probe, **Ask** waits for its button (**Compare**, **Fetch RG** and **Fetch credits** in the Tracks header, **Fetch genres** in the Genres card), **Off** leaves it out. Platforms and Fuzzy Logic start on Auto, the others on Ask.

Click a step in the header to switch it off for this page, right-click to switch it off for good; click it again to switch it back on. The format icon left of the release title shows or hides the Execution order. The release title and artist link their pages; when the steps need the room, they fold into the format icon, and hovering it shows them.

The album links you select in the Release and entity links card are passed on to ISRC Scout before they are added, so the tracks get their links from those albums too.

### Tracks

One row per track, a column per script: the ISRCs and recording links ISRC Scout found, what the platforms give for the track ([Compare with the platforms](#compare-with-the-platforms)), the duplicates Fusion grouped with the recording, and how many credits Credit Hoarder has. ISRCs are shown in parts, `US-AM1-85-74817`, unless ISRC Scout's *Show ISRCs in parts* is off.

The Tracks header counts the changes taken in and on how many tracks; each track with one has a bar on its left.

Click a finding to take it in or leave it out; new findings start taken in. An ISRC marked ⚠ starts left out, unless the release's ISRCs, or a medium's, count up by one track after track (`…67001`, `…67002`, `…67003`): such a run is taken in whole. A click elsewhere in a row shows the track in the [Inspector](#inspector).

To take in or leave out many at once, hold a key while you click: the others follow the one you click.

| Click with | Takes                                                    |
| ---------- | -------------------------------------------------------- |
| Ctrl       | the whole track                                          |
| Alt        | the whole column; on a found link, that platform's links |
| Ctrl+Alt   | everything in the table                                  |

Found links take the same keys with a right-click. Press on an ISRC or a duplicate and drag up or down the column to do the same to every one you pass.

Fusion's count opens its group card under the row, as on Fusion's board: the star picks the recording the others merge into, ✎ writes the edit note, and Fusion's icon opens the group in Fusion. **Execute** merges the groups taken in. **Expand all** / **Collapse all** in the header open or fold every track's comparison and [platform versions](#compare-with-the-platforms).

### Release and entity links

The platform pages Platform Check found, grouped by the barcode each platform gives: the release's own barcode first, in green, then the others, then the platforms that gave none.

| Mark     | Means                                                                                                          |
| -------- | -------------------------------------------------------------------------------------------------------------- |
| new      | found and not on the release; taken in                                                                         |
| linked   | the release already has it                                                                                     |
| withheld | held back by [link confidence](../platform_check/README.md#link-confidence); take it in by hand if it is right |
| unsure   | may be another artist or label; take it in by hand if it is right                                              |

A link whose track count or format is not the release's is most likely another release: its icon gets an amber dot, and its row says what differs in amber (*10 tracks, the release has 13*). **take all in** leaves those links out; click one to take it in anyway.

A new link found without the release's barcode matched on its track count alone, so it starts left out and [First Contact](../first_contact/README.md) reads it on every probe. It is then taken in, unless fewer than half its track lengths match (*another tracklist*, even with the same titles) or, without lengths, no title does. A link with the release's barcode is kept whatever its tracklist, unless no title and no length match: then it is *another release on the same barcode*. A platform First Contact can't read (Spotify) stays left out.

A release without a barcode gets a **Barcode** row for each barcode the platforms report. The one Platform Check is sure of starts taken in: one you pasted, one a consolidation brings ([Update this release](#update-this-release)), or one from a link the release already has, with its track count and medium. Taking another in leaves the first out.

Catalog numbers the platforms give, for a label the release has without one, sit beside their group's barcode: one per label in a group with a barcode, maybe several in the group without. Only the one in the release's own group, from a platform with its track count and medium, starts taken in; **take all in** never takes one, and a label takes one at a time.

**Artists** and **Labels** list the pages the matched albums name for them. A page MusicBrainz has on another artist or label is withheld, its row naming both with their disambiguations, so you can tell a wrong one from a duplicate. A heading's ✓ count lists the links it already has. A heading's **take all in** works as a barcode group's: it takes in every sure link of the section, never an unsure or withheld one, and once they are all in (**✓ all taken in**), a click leaves them all out, handy for a compilation's long list of artists.

After [Compare with the platforms](#compare-with-the-platforms), *Release* also has a row for the **Release event** and one for the **Track lengths**, when the release lacks them.

Execute adds the links through [Falcon](../falcon/README.md), listing each with its status; **Open Falcon** shows why one failed, to retry.

### Compare with the platforms

**Compare**, in the Platforms column of Tracks, reads the release on its platforms with [First Contact](../first_contact/README.md#consolidate), on every probe while its step is **Auto**.

1. It reads the release's links, and the ones found with its barcode or, without one, with as many tracks. Another barcode, track count, format or [tracklist](#release-and-entity-links) is another release, left out. Spotify's data isn't compared.
2. For each field, the value most platforms give wins, as in a consolidation.
3. What the release lacks is offered where it is added, taken in:

| What                | Offered when                                                 | Shown in                                    |
| ------------------- | ------------------------------------------------------------ | ------------------------------------------- |
| Barcode             | the release has none                                         | Release and entity links                    |
| Label, cat. no.     | as in [Update this release](#update-this-release)            | Release and entity links                    |
| Platform links      | the release hasn't them, even ones Platform Check holds back | Release and entity links                    |
| Release event       | the release has none: the date and country most give         | Release and entity links                    |
| Track lengths       | a track has none                                             | Release and entity links, and the track row |
| ISRCs               | a track has none                                             | ISRCs                                       |
| Track title, length | you take a platform's, or type your own                      | the row under the track                     |
| Title               | the platforms give another                                   | shown only, never changed                   |

Nothing the release has changes unless you take it. Tracks are compared only when the platforms have as many as the release. The Platforms column shows a length to add (*+ 4:01*) *≠ title* when the platforms call the track something else, *≠ case* when only its capitals differ, *≠ sym* when only its punctuation does (*Eyes, You* for *Eyes You*, *[Vocal]* for *(Vocal)*), *≠ sym,case* when both do (*✓* when they agree), and *≠ +5s* beside it when their length is off the track's by 3 seconds or more; either opens its versions under the row, the differing part marked. Click a title or length to take it, or type your own on the track's line (Enter keeps it, Esc reverts). **Aa** takes the title as [Guess case](../apollo_editor/README.md#guess-case) writes it; *the recording too* renames the recording as well; **↺** reverts the track. The column then shows what the track gets (*→ Title · → 5:02*).

Execute adds the release event, the track lengths and the titles and lengths you took with the barcode, labels and links, in one edit of the release, through [Falcon](../falcon/README.md). A track that changed on MusicBrainz since you compared keeps what it has.

### Cover art

Art Station looks for the largest cover on the release's platforms, the album links taken in included, and looks again when those change. The best cover shows beside the current front, each with its size, and what Execute will do with it underneath.

Each platform searched shows its cover's size (click to open it) or *no cover*. A release without a front starts with the cover taken in.

#### Gallery

Under the front is [Art Station's gallery](../art_station/README.md#gallery) for the release, doing all it does there.

Discogs and Amazon have every image of a release. The gallery ends with **More images**, a row per store, larger images first; stores with one image each share a row. **＋ take in** on an image, or **＋ take all in** on a row, adds them after the covers, untyped. An image the release already has says *in archive*, and one equal to the best front or a larger image says which (*= Amazon 1*); such duplicates can't be taken in.

Taking the best front's platform in or out puts the best cover, and the removal of the front it replaces, in the gallery or out; your own changes there win. **Execute:** under the gallery lists what Execute will do there.

Execute enters what the gallery holds; an image MusicBrainz refused shows its error, with **Retry**.

An upload that fails is repeated as Art Station's [auto-repeat](../art_station/README.md#applying-changes) setting says, and the card shows each attempt.

### Release credits

Credit Hoarder's count of credits for each track, from every credit source the release links (Discogs, Qobuz, Deezer, Apple Music). Mission Control only shows them: **Import credits** opens Credit Hoarder in a new tab, on the release's relationship editor with that source, or with all of them, to review and add them there.

### Genres

Fuzzy Logic collects the genres from the pages the release links, as its own window does, and lists each MusicBrainz genre with the sources that gave it. The ones you haven't voted for yet start selected; the ones you have are counted at the top of the card. Execute upvotes the selected genres, also on the release group and every recording when that box is ticked in Fuzzy Logic's window. Your favourites that the links gave are listed too, unselected. Other tags, and mapping, stay in Fuzzy Logic.

### Inspector

Click a track to see, on the right, everything found for it: its ISRCs and where they came from, its recording links (and which are already in MusicBrainz), Fusion's matches, its credits, and its versions on the platforms, with what differs from its title highlighted.

### Execute

**Execute** applies what is taken in, in the Execution order (steps on one line together), counting it on the button. A failed step doesn't stop the next.

First it lists what it will send, under each step. ISRC Scout's changes are a grid: a row per track, in the tracklist's order, and a column for the ISRCs and one per platform. **All tracks** selects or unselects the whole grid, a track's box its row, a column's platform icon that platform on every track (dimmed when off); each cell shows the ISRC, a link its whole address on hover. A track's caret opens a row under it with its links' whole addresses, each with its own box; a right-click on a caret, or the caret by **All tracks**, opens every track. Art Station lists the gallery's changes, one per line. Unselect a line to leave it out, then **Execute**, or **Cancel**. **Copy as Markdown** copies the selected changes, grouped the same way. A right-click on **Execute** skips the list, and so does the Execute that runs itself [after a consolidation](#consolidate-a-new-release). *Review the changes before Execute* in the settings turns the list off. The list fills the screen.

Every edit note ends with *Via Mission Control v&lt;version&gt;* and the release.

A failed step that can be tried again shows **Retry** beside its error; what got through before shows as done.

Click a card's icon or title to switch it off: Execute leaves it out, and your selection waits for it.

The log of a page with an Execute in it is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and release. **Clear history** deletes Mission Control's.

### Consolidate a new release

For an album MusicBrainz doesn't have yet. On its page on a platform, **Consolidate** in [First Contact](../first_contact/README.md#consolidate) reads it and opens Mission Control over MusicBrainz's empty release editor:

1. [Platform Check](../platform_check/README.md) finds the album on the other platforms. **Sources** groups them by barcode: the album's own lane first and taken in, with those without a barcode that have as many tracks; another lane is another release, left out until you select it. The album you started from can be unselected too: it still found the others, but gives the release nothing, and the first platform taken in takes its place. If MusicBrainz already has the album (same barcode, format and track count), a banner lists it, compared with this album: date, format, tracks and barcode in columns, with the platforms linked to it. Its title opens it in a new tab; [Update](#update-this-release) updates it. **Other editions** under it, closed until clicked, highlight what sets each apart.
2. First Contact reads each platform taken in. One without a barcode whose track lengths mostly differ is unselected as *another tracklist*, unless you selected it. Spotify's link is added but its data isn't compared.
3. **Release** shows each field's values with the platforms giving them; the most given is taken (a tie goes by Platform Check's order). Click another to take it. Where another value differs from the one taken, the differing part is highlighted.
4. **Tracks** lines the tracklists up. A track whose platforms differ in title, artists (their order too), ISRC or length (by over a second) says how many versions it has; click it to see them and take one. The version most platforms give wins, artists included. Right-click a platform's icon in the table to take its version, artists included, on every track. **N differ** opens or closes them all. A track only one platform has is left out; click it to take it in, at the end.
5. **Add release** opens the release editor in this tab with what is taken: the fields, the tracklist and ISRCs, every taken platform's link, and each artist's pages for [Apollo Editor](../apollo_editor/README.md#artist-matching) to match by.

<img src="../mission_control/screenshots/consolidate.png" />

Once saved, Mission Control opens on the release and probes for what the editor can't take: the ISRCs and recording links (ISRC Scout), the best cover (Art Station), and the artist and label links (Platform Check). **After saving** chooses which start taken in. With *…and Execute once the probe has finished*, Execute runs itself after a countdown on the button, 10 seconds unless set otherwise; a click stops it.

A click on a section's heading opens or closes it; a right-click opens every section when one is closed, and closes them all otherwise.

A track's versions show on the right too. **▾ → Copy as Markdown** beside **Add release** copies the comparison as tables. **✕** shows the editor under it; the corner icon brings Mission Control back.

#### From a barcode

If you have only the album's barcode, start the consolidation from String Theory's [command palette](../string_theory/README.md#command-palette) on any MusicBrainz page:

1. Press Ctrl+K and choose **Mission Control: Barcode Consolidation**.
2. Type or paste the barcode (UPC or EAN, 8, 12, 13 or 14 digits). If the last digit does not match the others, a warning shows, but you can go on.
3. Press Enter, or click **Consolidate**.

MusicBrainz's empty release editor opens. Platform Check looks the barcode up on Deezer, Apple Music, Tidal and 7digital, and First Contact reads the first album it finds. That album then takes the place of the album that **Consolidate** hands over, and the consolidation goes on as above. If no platform has the barcode, Mission Control tells you so.

#### Update this release

**Update**, in the banner, opens that release here; Mission Control probes and [compares it with the platforms](#compare-with-the-platforms) at once, offering what it lacks as after saving a new release, but Execute never runs by itself. What you picked by hand isn't carried over.

[First Contact](../first_contact/README.md#already-in-musicbrainz) offers it too, when MusicBrainz already has the album you are about to import: the release opens in a new tab, compared with the platforms and with that album, though the release has neither its link nor its barcode.

A label with another catalog number keeps it. A new label is added with its catalog number when Mission Control can tell which MusicBrainz label it is: by its page on the platform, or, marked unsure, by a name only one label has. The edit note names the platforms read.

### Settings

| Setting                                                         | Default |                                                                                 |
| --------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------- |
| Probe as soon as Mission Control opens                          | on      | no need to click ↻                                                              |
| Review the changes before Execute                               | on      | lists what Execute will send first; a right-click on Execute skips it           |
| Reload the release page after an Execute without errors         | on      | shows the result at once; waits until every added link is through               |
| After saving a consolidated release, open Mission Control on it | on      | [probes the new release](#consolidate-a-new-release) for what it lacks          |
| …and Execute once the probe has finished                        | off     | then applies what is taken in, after a countdown (10 s by default) you can stop |
| Show track differences by default                               | off     | a consolidation opens every track that differs into its versions                |

### Shortcuts

| Key         | Where               |                                                        |
| ----------- | ------------------- | ------------------------------------------------------ |
| right-click | a link in a row     | take it in or leave it out, instead of opening it      |
| Ctrl / Alt  | a click in Tracks   | the whole track / the whole column ([Tracks](#tracks)) |
| drag        | ISRCs or duplicates | take in or leave out every one you pass                |
| ← →         | a cover full screen | the other cover                                        |
| right-click | Execute             | execute without the review                             |
| right-click | the corner icon     | settings                                               |

---

## Fuzzy Logic

Everyone has an opinion on genre: collect them from linked pages and cast yours in one batch.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/fuzzy_logic/fuzzy_logic.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/fuzzy_logic/fuzzy_logic.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../fuzzy_logic/CHANGELOG.md)

### Features

- **[Collecting](#collecting)** genres and tags from the pages linked to a release, release group, artist, label or recording.
- **[Voting](#voting)** on everything you selected at once, optionally on the release group and every recording too.
- **[Mapping](#mapping)** turns a source's names into MusicBrainz genres.
- **[Ignore and favourites](#ignore-and-favourites)** hide the noise and keep your usual tags on offer.

### Collecting

Open **Fuzzy Logic** from String Theory's dock. It reads the entity's links, up to 20 per source, and lists what it finds with the original names and the sources that gave each tag.

Sources: Bandcamp, Discogs, Deezer, Apple Music, AllMusic, Beatport, Juno, Wikidata, SoundCloud, VocaDB, Last.fm, YouTube, RateYourMusic and Album of the Year.

YouTube gives a video's tags, which its uploader picks. Tags that name the video's artists, title or channel are left out, unless they are genres.

RateYourMusic and Album of the Year block automated reads, so their genres are read from a release or artist page you open in your browser, and kept for the next collect. Any visit counts, with or without Fuzzy Logic open. A link not read yet shows "not read yet, click to read it" in the source list: click the source and Fuzzy Logic opens its pages in your browser. The tab closes once its genres are read; if the site shows its browser check first, pass it in that tab. A RateYourMusic page opens through the site's home page, since RYM often refuses a page opened directly.

The row of source buttons shows what each one gave. Click a source to leave its tags out, click again to bring them back.

**Genres** shows only MusicBrainz genres and your favourites. **All** shows every collected tag.

With [Collect tags when a page opens](#settings-9) on, the launcher's badge counts the new genres before you open the window.

On a release, [Mission Control](../mission_control/README.md#genres) lists the genres in its Genres card and votes the ones selected there.

Event Horizon's tag editor gets a small Fuzzy Logic button beside its close button, showing the count. Votes made from there go through Event Horizon.

### Voting

Genres you haven't voted for yet start out selected. Click a row to select or unselect it, or use **Select all**. Tags you already voted for are marked.

**Vote N** upvotes the selected tags and **Withdraw** takes your votes back. Both need you to be logged in. Reload the page to see the result. With Event Horizon, a vote shows right away, but after **Withdraw** you still need to reload.

On a release, the checkbox next to the switch votes on its release group and every recording too.

A tag with a comma can't be selected, because MusicBrainz splits it: map it first.

### Mapping

Right-click a row, or use its menu, for **Map *tag* to…**. Separate several targets with `;`. The same menu has **Ignore**, **Favourite** and **Open on *source***.

**Mapping suggestions** at the end of the list offer rules for tags that look like a known genre. **Add** saves the rule.

Rules live in the **Mapping** tab of the settings, where **+ Rule**, **Import**, **Export** and **Defaults** manage them. The first match wins. `/regex/` works on the left and `$1` on the right.

| Collected              | Becomes              |
| ---------------------- | -------------------- |
| Folk, World, & Country | folk; world; country |
| Funk / Soul            | funk; soul           |
| Stage & Screen         | soundtrack           |
| Brass & Military       | brass band; military |
| Children's             | children's music     |

### Ignore and favourites

The **Lists** tab of the settings holds both.

**Ignore** tags are never shown. `/regex/` works. The defaults are `seen live`, `favorites`, `non-music` and any tag made only of digits.

**Favourites** are always offered, collected or not.

### Settings

The ⚙ in the window, a right-click on the launcher, or the menu command **Fuzzy Logic settings**.

| Setting                        | Default | What it does                                                             |
| ------------------------------ | ------- | ------------------------------------------------------------------------ |
| Collect tags when a page opens | off     | Collects in the background. Off, collecting starts when the window opens |
| Sources                        | all on  | Which sources are read                                                   |

### Shortcuts

| Gesture     | Where    | What it does       |
| ----------- | -------- | ------------------ |
| Click       | tag row  | Select or unselect |
| Right-click | tag row  | Tag menu           |
| Right-click | launcher | Settings           |

---

## Platform Check

Finds a MusicBrainz release on the streaming and store platforms, checks each match against the release's barcode, format and track count, and adds the good ones to the release.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/platform_check/platform_check.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/platform_check/platform_check.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](../platform_check/CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=edit_note_content&conditions.0.operator=includes&conditions.0.args.0=Platform+Check)

<img width="200" src="../platform_check/screenshots/dashboard-2-rows.png" /><img width="200" src="../platform_check/screenshots/dashboard-1-row-no-names.png" /><img width="200" src="../platform_check/screenshots/dashboard-1-row-compact.png" />

### Features

- **[Dashboard](#dashboard)** on every release page: each [platform](#platforms-2), with its track count, year, label and format beside MusicBrainz's.
- **[Link confidence](#link-confidence)**: a match with a different barcode or format is a different release, and is not added.
- **[Adding links](#adding-links)** to the release, one or all, in the foreground or in the background, or opening all the pages found.
- **[Pasting a barcode](#pasting-a-barcode)**, or picking one the platforms report, for a release without one.
- **[Catalog numbers](#catalog-numbers)** the platforms give, for a label the release has without one.
- **[Artists and labels](#artists-and-labels)**: the artist and label pages the matched albums name, added to the release's MusicBrainz artists and labels through [Falcon](../falcon/README.md).

### Dashboard

A platform the release already links is used as is; the others are searched by barcode, then the platform's own search, Wikidata and a web search. Results are kept until **↻**, which also stops a search.

| Icon and name |                                                                                     |
| ------------- | ----------------------------------------------------------------------------------- |
| coloured      | found                                                                               |
| grey          | found, but the details don't match                                                  |
| faded         | not found                                                                           |
| marked        | already linked in MusicBrainz: a ring, or another mark from *Settings › Appearance* |
| amber bar     | found, with a different barcode                                                     |
| violet bar    | found, in a format this release isn't                                               |

| Track count |                                        |
| ----------- | -------------------------------------- |
| green       | matches MusicBrainz, fetched this scan |
| blue        | matches MusicBrainz, from the cache    |
| amber       | differs from MusicBrainz               |
| ?           | link found, track count unreadable     |
| red —       | not found                              |

A release's format is a four-quadrant circle: vinyl, cassette, CD, digital (DVD, SACD and Blu-ray count as CD).

> [!TIP]
> *Compact › Unmatched* shrinks a platform that found nothing (yet) to a dimmed icon at the bottom; *Compact › Low-confidence* does the same, with an amber ring, for a match that isn't clean. Discogs and Bandcamp always keep their rows.

### Link confidence

MusicBrainz treats a different barcode or a different format as a different release, so such a link [belongs elsewhere](https://musicbrainz.org/doc/Style/Relationships/URLs#Which_entity_to_link_to). Both checks can run *if they exist* (withhold a link only when its barcode or format is known and differs) or *strictly* (also withhold a link that can't be checked). A withheld link is greyed out and left out of adding and *Open all*.

- **Barcodes** are looked up with every zero-padding (UPC-A, EAN-13, 14 digits).
- **One barcode, two releases**: platforms sometimes give the same barcode to unrelated releases. A barcode match whose album title shares no word with the release's, by another artist (or an unknown one), is withheld as *another release on the same barcode*, whatever the settings. Its artists and labels are left out of [Artists & labels](#artists-and-labels) too. Titles in two scripts aren't compared.
- **Formats**: only Bandcamp and Discogs report one; the others are digital. The medium is compared (DVD and Blu-ray count as CD), so vinyl on a CD release is withheld, but an edition that includes this release's medium ("Digital, CD" on a CD release) passes.
- **Discogs by barcode** takes only an edition that carries the barcode itself (not one sharing a label code or matrix number), in this release's medium; when the barcode finds only other media, Discogs is searched by title in this release's format instead.
- The **Discogs master** is exempt from both: it goes on the release group, which spans every edition.

### Adding links

| Click                                      | on the name                                            | on the icon                                                                                |
| ------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| left                                       | open the page (or the platform's search, if not found) | open the release editor with the link added, for you to review                             |
| right                                      | open the platform's search                             | add the link in the background                                                             |
| middle, or Alt+left                        |                                                        | add the link even when [link confidence](#link-confidence) withholds it, in the foreground |
| Ctrl+middle, or Ctrl+Alt+left (⌘ on a Mac) |                                                        | the same, in the background                                                                |

An override is marked in the edit note with its reason: *(added by hand over link confidence: barcode not confirmed)*.

The footer's **+** adds every confirmed link (middle-click or Alt+click: the withheld ones too; with Ctrl, in the background), the Discogs master onto the release group; **↗** opens them all. A background add submits from an inactive tab that closes itself. The master's own ✓ adds just the master: click for the editor, right-click in the background.

> [!NOTE]
> Firefox slows background tabs down. *Keep background tabs awake* plays an inaudible tone, which exempts the tab. It needs **Allow Audio** for musicbrainz.org (padlock → *Autoplay*); without it, the log reports the tone as blocked.

### Pasting a barcode

On a release without a barcode, copy one and press **Ctrl+V** outside a text field: the platforms are scanned again as if the release had it, and [link confidence](#link-confidence) checks against it.

- The barcode shows on the line under the title; click it to remove it and scan without it.
- A link added from the panel puts the barcode on the release too, in the same edit.
- It stays with the release, across reloads, until it's removed or the release has a barcode of its own.
- Accepted: 8, 12, 13 or 14 digits, spaces and dashes allowed. A wrong check digit is used anyway, with a warning; MusicBrainz then asks you to confirm it in the editor.

On a release without one, a dashed barcode button under the title counts the barcodes the platforms report. Its list gives each with the platforms reporting it, this release's medium first; one from another format, with a wrong check digit, or already on another MusicBrainz release (linked) is marked ⚠. A click uses it as if pasted, restarting a running search; a right-click adds it alone, in the background, after asking for a ⚠ one; Ctrl+click copies it. [Mission Control](../mission_control/README.md#release-and-entity-links) offers the same barcodes.

### Catalog numbers

Beatport and Discogs give the album's catalog number, shown after the platform's label (*Artoffact AOF 146*; *+1* when there are more, all in the tooltip). The MusicBrainz row shows the release's own the same way. When a release's label has none, a dashed tag button beside the barcode's counts the ones the platforms give.

- Click it for the list: each catalog number with its label and the platforms that give it. ✓ marks one from a link like this release (with the release's barcode, or one it already has, and the same track count and medium); ⚠ one from another barcode, another format, or platforms that give no barcode.
- The platform's label name is matched to the release's loosely (*Artoffact* is *Artoffact Records*), and the same number written differently (*AOF146*) is one.
- Click one to use it: a link added from the panel fills it in, in the same edit; its chip removes it. Right-click one, or the chip, to add it in the background on its own, with no links; a link that goes on the release group, like a Discogs master, adds it that way too. Ctrl+click copies it.
- A label with a catalog number of its own keeps it.

[Mission Control](../mission_control/README.md#release-and-entity-links) offers the same catalog numbers.

### Artists and labels

A matched album usually names its artists' pages, sometimes its label's. **Artists & labels** in the footer lists them against this release's artists and labels, a row each and a column per platform; its purple badge counts the links to add.

| Mark |                                                                                                                       |
| ---- | --------------------------------------------------------------------------------------------------------------------- |
| ✓    | already linked in MusicBrainz                                                                                         |
| +    | found, not linked yet: will be added                                                                                  |
| ⚠    | on another MusicBrainz artist or label: not added; hover shows which, click opens it                                  |
| +?   | may be the artist or the label (Bandcamp, SoundCloud, Audiomack), or a label of another name: left out until taken in |
| ·    | no page, or the platform didn't find the release                                                                      |

Click a mark to open its page; right-click to take it in or leave it out. **Run N in Falcon** queues the new links in Falcon and starts it; **▾ › Send only** queues them for you to start. Where Falcon doesn't run, it opens in a new tab, not started. Without Falcon, a row's **✎** opens the edit page with its new links filled in.

- **Which artists**: the release's artist credit (not Various Artists) and each track's, which a compilation needs. Tracks are paired by position, so a platform with another track count gives no track artists.
- **Matching**: by name, ignoring case, accents and *&* / *and*; else by position, when both credits have as many artists and the platform's name isn't several in one (*Samrai & SCAPA & Vindya*). A mark paired by position shows the platform's name on hover. When that name shares no word with the MusicBrainz name and both use the same script, the mark shows **+?** and waits for you to take it in: it is often another artist, such as a game's studio on its composer's soundtrack.
- **Labels**: by name, also ignoring company forms such as *Inc.*, *Ltd*, *Records* or *Productions* (*Arts & Crafts Productions Inc.* is *Arts & Crafts*). A label of another name is paired by position only when each side has as many labels, and shows **+?**: it is often another label (an imprint where MusicBrainz has the distributor), so it waits for you to take it in.
- **Which platforms**: Discogs, Deezer, Apple Music, Qobuz, Beatport (signed in), YouTube Music, Bandcamp, SoundCloud and Audiomack. Track artists come from Discogs, Deezer, Apple Music, Qobuz and YouTube Music; Beatport and the accounts give only the release's. Label pages come from Discogs, Qobuz, Beatport and the accounts.
- **Link types**: MusicBrainz types most links itself. Where it offers several and picks none, the link is sent typed: Qobuz as *purchase for download*, Apple Music as *streaming page* (and *purchase for download* when the iTunes Store sells it), Audiomack as *stream for free*.
- **Other locales**: a Qobuz or Apple Music page linked in another locale (`gb-en`, `/gb/`…) shows ✓; Falcon catches the rest.
- Every matched platform counts (a ✓), including one that [link confidence](#link-confidence) withholds for its barcode or format: another edition still has the same artists and labels.

> [!NOTE]
> The pages come from the albums the scan already read, so they cost no extra platform requests. With *Count the links to add* off, MusicBrainz is asked which links it already has only when you open the table.

### Platforms

| Platform      | Barcode                                                                    | Login    |
| ------------- | -------------------------------------------------------------------------- | -------- |
| Discogs       | read                                                                       |          |
| Bandcamp      | read                                                                       |          |
| Spotify       | looked up (through [Wallstream](https://tools.wallstream.com/isrc-lookup)) |          |
| Apple Music   | looked up and read                                                         |          |
| Deezer        | looked up                                                                  |          |
| Tidal         | looked up and read                                                         |          |
| YouTube Music | looked up                                                                  |          |
| Amazon Music  |                                                                            |          |
| Amazon        | barcode, name                                                              |          |
| Juno          | catalog number, name                                                       |          |
| Qobuz         | looked up and read                                                         | optional |
| Beatport      |                                                                            | optional |
| Volumo        | looked up and read                                                         |          |
| AllMusic      | looked up and read                                                         |          |
| HDtracks      | looked up and read                                                         |          |
| 7digital      | looked up and read                                                         |          |
| SoundCloud    | read from the linked set                                                   |          |
| Audiomack     | read                                                                       |          |

*Looked up*: the barcode finds the album. *Read*: the found album's barcode is checked against the release's. Each platform's API, credentials and search order are in [Provider details](../platform_check/DEVELOP.md#provider-details).

- **Qobuz**: signed in, matches are verified (track count and barcode); otherwise its store page is read, slower and throttled. ISRC Scout and Credit Hoarder share the login; only its token is kept.
- **Beatport** is behind Cloudflare: without a login, a match found by web search can't be verified, shows `?`, and isn't added. Signed in, it is verified, and ISRC Scout can import its ISRCs.
- **Bandcamp**: standalone tracks count as one-track releases; tracks belonging to an album are not offered as releases. Bonus tracks that are download-only are counted and marked ⁿ. A Bandcamp barcode that is really a physical package's is ignored.
- **Apple Music** needs no login. The track count leaves out music videos. A release is looked for in several countries' stores, and the link keeps the one it was found in.
- **Discogs**: on a CD release, a CD edition is searched first. The release group's Discogs master is checked too.
- **YouTube Music** needs no login. It finds most albums by barcode, the rest by artist and title, but shows no barcode and may return another edition: every hit must match on track count and title, and strict barcode mode withholds it. The *other versions* it lists are named in the tooltip, for you to check. The label comes from a song's credits, when the label sends them. Links are added as *stream for free*.
- **Amazon Music** needs no account. It is searched by artist and title only, taken when title and track count match (of two editions, the release's year wins), and strict barcode mode withholds it. Its catalogue is amazon.com's, so an album sold only elsewhere may be missed. The label comes from the ℗ line.
- **Amazon** (its store, CDs and vinyl): the row reads the release's Amazon link, or else searches amazon.com for the release's barcode and takes a product that shows that barcode or the album's title, with the same track count. A release with no barcode is searched by artist and title, and a product is taken only when its title, artist and track count all match. The store often answers a script's search with a bot check; then the row stays a link to that search, and opening amazon.com in the browser once usually lets later scans through.
- **Juno** (Juno Records, a UK shop for vinyl, CDs and cassettes) shows no barcode. It is searched by the release's catalog number, then by artist and title. A product is taken only when its title, artist, track count and format all match. A product with the release's catalog number can have another title, because Juno names some albums its own way. Links are added as *purchase for mail-order*, and a digital release never gets one.
- **SoundCloud** can't be searched by barcode; it's read from the linked set, and trusted only when the whole set agrees on it.
- **Audiomack** needs no login. It is searched by artist and title, and fans re-upload albums, so every hit's barcode is read: the release's barcode wins, else a hit with a barcode and the track count. A song link is a one-track release. The label comes from the ℗ line; links are *stream for free*.
- **7digital** needs no login. It is searched by barcode in the UK store, then the US one, then by artist and title; the link is to the store it was found in.
- **Volumo** and **HDtracks** are added as *purchase for download*, since MusicBrainz has no type of their own.

### Settings

<img width="400" src="../platform_check/screenshots/config.png" />

| Setting | Default |  |
| --- | --- | --- |
| Platforms | all | order them, or leave some out |
| Logins | none | Beatport and Qobuz; see [Platforms](#platforms-2) |
| Use barcodes | on, strictly | [link confidence](#link-confidence); *if they exist* withholds only a known mismatch |
| Use formats | on, strictly | the same, for the format |
| Open the editor in a new tab | on | off navigates this tab |
| Keep background tabs awake | off | see [Adding links](#adding-links) |
| Count the links to add | on | the badge on [Artists & labels](#artists-and-labels) |
| Close Falcon after a successful import | on | see [Artists and labels](#artists-and-labels) |
| Interface | HUD | the dashboard in the sidebar, or *Dock icon*: behind an icon in the bottom-right corner, in String Theory's dock when it runs, as in Event Horizon. There the title line's pin opens the Position menu: *Pin* keeps the panel open on every release page, where you drag it by the title and set its width by a side edge, and it holds whichever of its edges is nearer the screen's and grows the other way (in Event Horizon it fades out on any other page and back on the next release); under it, *Transparent* makes the pinned panel see-through until you hover it, and *Keep the height constant* holds it at the height it has, set by dragging its top or bottom edge, while the mouse wheel or a swipe scrolls what doesn't fit; *Dock hover* opens the panel while the mouse is on the dock icon, in place of its tooltip, keeps it open while the mouse is on or near the panel, and fades it out 3 seconds after the mouse leaves. The panel steps aside while another script's window, such as Mission Control, is open |
| Icon, Name | icon only | what each row shows, and its size |
| Compact: Unmatched, Low-confidence | on, off | see [Dashboard](#dashboard) |
| In MusicBrainz | Ring | how a platform already linked is marked |
| Format | Circle | the release's format as a circle or as text |
| Layout | 1 row | or 2 rows per platform |
| Spacing | 5 px | between rows, and between columns in the 1-row layout |

### Shortcuts

| Key                                            |                                                                                                    |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Esc                                            | close the open dialog                                                                              |
| Ctrl+V                                         | on a release without a barcode, [use the pasted barcode](#pasting-a-barcode)                       |
| Alt+click                                      | as a middle click: add a link [link confidence](#link-confidence) withholds; on **+**, all of them |
| Ctrl+middle-click, Ctrl+Alt+click (⌘ on a Mac) | the same, in the background                                                                        |
| right-click                                    | in the [platforms' barcodes](#pasting-a-barcode), add the barcode alone, in the background         |
| Ctrl+click                                     | in the platforms' barcodes, copy the barcode                                                       |

### Notes

The **Log** keeps every lookup, with a filter per platform. The log of a page where links were added is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and release. **Clear history** deletes Platform Check's.


---

*[String Theory](https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/string_theory/README.md) — by majkinetor*
