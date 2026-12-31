# Apollo Editor <img src="icon.svg" align="left" width="48" height="48">

A faster release editor for MusicBrainz: artists and recordings auto-matched, clean tables for the tracklist and recordings, and tools for everything MusicBrainz's own editor makes slow.

- Install: [stable](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/stable/userscripts/apollo_editor/apollo_editor.user.js) or [latest](https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/refs/heads/main/userscripts/apollo_editor/apollo_editor.user.js)
    - Or via bundle: [String Theory](../string_theory/README.md)
- [Changelog](./CHANGELOG.md)
- [View users](https://musicbrainz.org/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.1.field=edit_note_content&conditions.1.operator=includes&conditions.1.args.0=Apollo+Editor)

<img width="1200" src="./screenshots/tracklist.png" />

## Features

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

## Release information

<img width="1200" src="./screenshots/release.png" />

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

## Release group editor

The release group's edit page gets Release information's layout.

- The **Artist** field is the same artist cell, with the same buttons, and an unlinked name is [matched](#artist-matching) on load.
- **Primary type** and **Secondary types** are bars of buttons, in the release editor's Release tab too. Click a primary type to choose it and again to clear it; click secondary types to turn each on or off.
- **Status** in the release editor is a bar too. Right-click a status, primary type or secondary type to make it the default; a dot marks it. A default fills a new release, and an existing one where that field is empty. Right-click it again to clear it. Several secondary types can be defaults at once.
- **External links** sit in a right column with the dead-link checker, and the release group's cover under them.
- The help bubbles are gone, and a changed artist credit adds Apollo's line to the edit note.

## Entity editors

The edit pages of artists, labels, places, works, recordings and events (and their create pages) get the same layout.

- **External links** sit in a right column with the dead-link checker.
- **Name** and **Sort name** show their look-alike and invisible characters, double spaces and leading or trailing spaces on a line under the field.
- **Autofill**: the button in the details heading unfolds a box there and it closes once you paste; paste a Wikidata, Wikipedia, VIAF or ISNI link and the empty fields fill from Wikidata: name, sort name, type, gender, dates, areas, IPI, ISNI, a place's coordinates, and the links Wikidata knows. A field you already filled stays as it is. It replaces [loujine's](https://github.com/loujine/musicbrainz-scripts/wiki) *Add external link* box, which is hidden while Apollo is on.
- A place's map is a card at the end of whichever column is shorter.
- The help bubbles are gone, and Apollo's bar has ✓ Enter edit and ✕ Cancel.

## Aliases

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

## Dates

Everywhere MusicBrainz splits a date into year, month and day boxes: relationship dialogs, entity edit pages, release events.

- **Paste a whole date** into any of the three boxes and Apollo splits it: `2025-02-25`, `2025.2.25`, `25.2.2025`, `25.02.98`, `2025-02`, `02.2025`, `20250225`, `25 February 2025`, `Feb 25th, 2025`. Text around the date and a time after it are ignored; full-width digits work too.
- Month names are read in English and in the language MusicBrainz is shown in.
- A day comes before the month, never after: `03/04/2025` could be either and fills nothing. A two-digit year above 28 is 19xx, any other 20xx.
- Boxes filled turn green for a moment. A paste that isn't one valid date fills nothing and turns the box red.
- **Typing goes on**: a full year box moves on to the month, a full month box to the day, and `-`, `/` or `.` jumps to the next box.
- **Alt+C** copies the date to the other end of its range, begin to end or end to begin. The **×** after a date's boxes clears it. Clearing the last date of a range unticks *This relationship has ended*.

A modifier key, because a bare letter in a date box would be easy to press while typing. Alt+D was not taken: it selects the browser's address bar.

## Tracklist

<img width="1200" src="./screenshots/tracklist.png" />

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

## Pinned and recent

The artist and label pickers remember what you set, so an artist or label you use often is one click away.

- The list starts with a **Recent** header, collapsed until you click it; it stays open or collapsed as you last left it. It holds your pinned artists (or labels) first, then the last 30 you picked.
- Typing filters Recent, and the search's results follow below it.
- A row's pin icon pins or unpins it without setting it. Pinned ones stay until you unpin them.
- Artists and labels each have one list, shared by every field and release.

## Recordings

<img width="1200" src="./screenshots/recordings.png" />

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

## Matching

**⚡ Match** matches everything still unresolved, or it runs when the page loads (see [Settings](#settings)). The best candidate is applied when it's confident enough; anything uncertain is left for you, as a candidate to confirm.

### Artist matching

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

### Recording matching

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

### Language and script

When the release has no **Language** or **Script**, Apollo fills them in from the release and track titles, and marks the field **auto**. Bracketed parts such as *(Live)* or *[Remastered]* and anything after *feat.* are left out.

- **Script**: the one that more than 70% of the letters are written in. Kana makes it *Japanese* and Hangul *Korean*. When no script reaches 70%, as with parallel titles like *Laula Mulle Laulu = Обійми*, it's *[Multiple scripts]*.
- **Language**: [lande](https://github.com/fabiospampinato/lande), the detector Harmony uses, reads each script's words on their own and needs three titles or more and 80% confidence. When the titles mix Latin with another script, that script's language is used, since the Latin is usually its translation or transliteration. When lande isn't sure, a script that implies its language names one: Japanese, Korean, Greek, Hebrew, Thai, Armenian or Georgian.

Every language and script found is listed at the top of the field's list under **Detected by Apollo**, most likely first, with *[Multiple languages]* or *[Multiple scripts]* to pick them all.

A field that a seed or you already set is never touched. Apollo keeps updating its guess while you type titles, until you change the field yourself. Hover **auto** to see how the guess was made.

## Tools

<img width="1200" src="./screenshots/tools.png" />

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

### Guess case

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

### Search and Replace

<img width="600" src="./screenshots/search.png" />

Replaces text in track titles, and in the [Scribe](#scribe) text. **★** saves patterns under a name; the last five are kept as history. **⛓** puts patterns in a **chain** run in order; **◉** marks one pattern or chain as the default, applied when the tracklist first opens. **Import / Export** is the whole set as JSON.

### Pattern parser

<img src="./screenshots/pattern_parser.png" />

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

[Pépé Kallé]: https://musicbrainz.org/artist/<mbid>
[l'Empire Bakuba]: https://musicbrainz.org/artist/<mbid> (Empire Bakuba)
```

### Length parser

<img width="600" src="./screenshots/len_parser.png" />

Reads every duration (`5:50`, `1′23″`, `1:02:03`) out of text and ignores the rest. The source is typed or pasted text, the clipboard, a page linked on the release (one favicon each), or a link pasted with **Ctrl+V**; a fetched page's URL goes into the edit note.

The lengths line up with the tracks by order: **✕** removes a row, **+** inserts one, click a value to edit it. An invalid time blocks **Apply**; an empty row leaves that track's length alone. On a release with several mediums, pick the medium in the header.

### Merge and split mediums

<img width="900" src="./screenshots/merge_mediums.png" />

- **Merge mediums**: the ticked mediums go into the first of them, in order; the others are removed.
- **Split medium**: the chosen track and the ones after it become a new medium after it, in the same format.

Titles, lengths, credits and recordings are kept and tracks are renumbered. A medium with a disc ID is refused.

> [!NOTE]
> MusicBrainz records this as an *Edit medium* plus a *Remove medium* per merged-away medium, or an *Add medium* for a split. The moved tracks get new track MBIDs. Without auto-edit rights, *Remove medium* waits for votes, so the old mediums show beside the merged one until then.

### Scribe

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

### Other scripts' tools

Apollo lists a button another userscript adds to the page like one of its own, on the bar or in **Tools ▾**. How a script offers its button is in [DEVELOP.md](DEVELOP.md#other-scripts-tools).

## Duplicates

<img width="1200" src="./screenshots/duplicates.png" />

On the Add release *Duplicates* tab, a **Similarity** score for each existing release, from the titles, the artist and the track count. Click a score for a track-by-track comparison. Once artists are matched, the *Seeded* artists there are links, and the unmatched ones are underlined in amber.

Right-click a *Seeded* title or artist to take the existing release's one, with its linked artists. The gestures are the [Recordings](#recordings) tab's: Ctrl for both fields of the row, Alt for that field in every row, Ctrl+Alt for both in every row, a right-drag for every cell it passes over.

## Annotation editor

<img width="1200" src="./screenshots/annotation.png" />

Edits the annotation as Markdown, in the release editor and on every entity's *Edit annotation* page. The toolbar has **Preview** (side by side, live), **Clear**, **Markup** (Markdown or MusicBrainz's own), **Help**, **Maximize** and **History**, which shows earlier versions and loads one back.

- An unnamed MusicBrainz link gets the entity's name.
- Enter continues a list; Tab on a selection makes a list and cycles bullets and numbers; Shift+Tab removes it.
- Links, emphasis, headings, nested lists, code blocks and rules convert both ways.

## Highlighting

With *Enable detailed highlighting* on:

- the differing characters of a title or artist are marked, and a length gap is shaded by its size. A different artist is boxed whole; a *credited as* difference on the same artist marks only its characters;
- confusable characters (`'` `’` `"` `-` `–` `—`) are enlarged, and invisible ones (no-break, zero-width, tab) are drawn, with their Unicode name in the tooltip;
- a join phrase missing a space shows `␣`, and a missing join phrase `␣?␣`.

<img src="./screenshots/tracklist-dark.png" />

Apollo follows a dark MusicBrainz theme, such as kellnerd's [userstyle](https://github.com/kellnerd/userstyles#musicbrainz).

## Archive

At **Enter edit**, Apollo has the Internet Archive's Wayback Machine save every external link of the release, so anyone can later check what the pages showed; the [archive menu](#archive-menu) by each link opens its copies.

- Only the release's own links are saved, not the links an edit note mentions.
- Some sites refuse the Internet Archive; for Discogs, its release data is saved instead.
- Every edit saves them again. A page the Internet Archive saved a moment ago isn't saved twice.
- The edit doesn't wait for the saves.
- Links on MusicBrainz and the Internet Archive aren't saved, nor what [First Contact](../first_contact/README.md#archive) already archives for its import.
- Anonymous saves are limited, so some are refused on a release with many links. With your [archive.org keys](../first_contact/README.md#archiveorg-keys), shared with First Contact, the limit is much higher and each save takes a screenshot.

### Archive menu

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

## Disc IDs from a rip log

On a release's **Disc IDs** tab, each medium gets a drop zone for a rip log. Apollo computes its disc ID and opens MusicBrainz's attach page, edit note signed, for you to **Enter edit**.

| Program          | Reads                             |
| ---------------- | --------------------------------- |
| EAC, XLD, fre:ac | the TOC table (localised EAC too) |
| whipper          | the `TOC:` block                  |
| dBpoweramp       | `Track N: Ripped LBA x to y`      |
| cyanrip          | `Start LSN` / `End LSN`           |

Like Picard, whose parsers these are, it refuses a partial rip, a non-standard track sequence or an unknown file, and drops a trailing data track. A log whose track count doesn't match the medium asks before continuing.

## Clone a release

Right-click a release's **Edit** tab, or the **Edit** button on [Event Horizon](../event_horizon/README.md), to open a copy of the release in a new tab's Add release. The release itself isn't changed.

- The copy has the release's title, artist, release group, status, packaging, language and script, events, labels and catalog numbers, barcode, links with their types, and every medium with its tracks, track artists and recordings. The edit note says which release it was cloned from.
- Shift+right-click opens the browser's own menu.

## Settings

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

## Shortcuts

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

## Notes

- When another script drives the editor, as Falcon does, Apollo runs nothing on its own: see [String Theory → Automated mode](../string_theory/README.md#automated-mode).

### Log history

Alias imports, locale recognition, clearing and submissions are kept in Apollo's latest log, including work done in Event Horizon's alias editor.

The log of a page where you entered edits, or where something went wrong, is kept in this browser, so it can still be read after the page reloads: the log window lists the last 10, by date and page. **Clear history** deletes Apollo's.

### Archiving requests

[DEVELOP.md](DEVELOP.md#archive) lists the requests sent to the Internet Archive, and which links are left out.
