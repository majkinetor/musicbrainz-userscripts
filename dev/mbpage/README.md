# MusicBrainz page reading

Reads MusicBrainz's own pages in any interface language, shared by Art Station, Falcon and Credit Hoarder. The rule behind it is in [DEVELOP → Finding things on MusicBrainz's pages](../../DEVELOP.md#finding-things-on-musicbrainzs-pages).

Edit [`mb-page.mjs`](mb-page.mjs), never the generated blocks, then run (the pre-commit hook does it too):

```powershell
node dev/mbpage/sync-mbpage.mjs
```

It fills the `// <ST-MBPAGE>` … `// </ST-MBPAGE>` block of every script that has those two marker lines, so a new script joins by adding them. Credit Hoarder imports the module directly; its build bundles it.

## Functions

| Name                       |                                                                           |
| -------------------------- | ------------------------------------------------------------------------- |
| `mbpCoverTypeId(name)`     | the id of a cover-art type from its English name, or `null`               |
| `mbpReleaseLinks(doc)`     | the release's external links, without the release group's; `[]` when none |
| `mbpReleaseJsonLinks(doc)` | the same from the data in the page only, `null` when it has none          |
| `mbpReleaseLinkList(doc)`  | the release's own list in the sidebar, or `null`                          |

## Test

```powershell
pnpm test --project=mbpage
```
