# Wayback Machine

Saves pages on the Internet Archive's Wayback Machine, shared by First Contact and Apollo Editor.

Edit [`wayback.mjs`](wayback.mjs), never the generated blocks, then run (the pre-commit hook does it too):

```powershell
node dev/archive/sync-archive.mjs
```

It fills the `// <ST-ARCHIVE>` … `// </ST-ARCHIVE>` block of every script that has those two marker lines, so a new script joins by adding them. The script also needs the [request gate](../net/README.md) block: saves go through its `mbnGm`.

## Functions

| Name                                                              |                                                                                         |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `mbaSave(url, log)`                                               | saves a page, with the user's archive.org keys when set, else anonymously; never throws |
| `mbaSavable(url)`                                                 | the address to save for a link: Discogs refuses its pages, so its API address           |
| `mbaCleanUrl(href)`                                               | the URL without its fragment and tracking parameters                                    |
| `mbaTs(date)`, `mbaSnapshot(ts, url)`                             | a Wayback timestamp, and the link to the snapshot nearest to it                         |
| `mbaShort(url)`                                                   | the URL without scheme and `www.`, for edit notes                                       |
| `mbaKeys()`, `mbaKeysStored()`, `mbaSetKeys(key, secret)`         | the archive.org keys                                                                    |
| `mbaKeysHtml(off)`, `mbaKeysWire(root, log)`, `mbaKeysCss(scope)` | their fields in a settings panel                                                        |

The keys are in the script's own storage, under `mbu.archive`. In String Theory the scripts share them. Whether a script archives at all is its own setting.
