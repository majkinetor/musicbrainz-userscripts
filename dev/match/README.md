# Artist matching

Decides which MusicBrainz artist or label a name means, shared by Apollo Editor, Group Therapy and Credit Hoarder.

Edit [`artist-match.mjs`](artist-match.mjs), never the generated blocks, then run (the pre-commit hook does it too):

```powershell
node dev/match/sync-match.mjs
```

It fills the `// <ST-MATCH>` … `// </ST-MATCH>` block of every script that has those two marker lines, so a new script joins by adding them. Credit Hoarder imports the module directly; its build bundles it.

## The rule

MusicBrainz's search doesn't put exact name holders first: `kim` matches every artist containing it. One exact holder among the results is safe to match only when the results are complete, so `mbmExactIdentity` compares the search's `count` with what was fetched.

| Status       |                                     |
| ------------ | ----------------------------------- |
| `unique`     | one holder, safe to match           |
| `ambiguous`  | several hold the name               |
| `incomplete` | more matches than were fetched      |
| `none`       | nobody holds it                     |
| `failed`     | no answer; never cache it as `none` |

## Functions

| Name                                                                            |                                                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `mbmFold(s)`, `mbmSameName(a, b)`                                               | names compared without case, accents and dash variants             |
| `mbmHolds(entity, name)`                                                        | whether it has the name as its `'name'` or an `'alias'`            |
| `mbmIdentityQuery(name, field)`                                                 | the search query for exact holders of a name                       |
| `mbmExactIdentity(json, name, opts)`                                            | the decision above, from the search's answer                       |
| `mbmRelatedArtists(artistJson)`, `mbmContextHolders(related, name, candidates)` | the release artist's related artists, and those that hold the name |
| `mbmCoCreditHits(recordingsJson, ctxGid, name)`                                 | artists credited by that name beside the release artist            |
| `mbmRankCandidates(name, cands, ctx)`                                           | the candidates ranked by the release's evidence, with reasons      |
| `MBM_SPECIAL_PURPOSE`                                                           | artists never to match, such as Various Artists and [unknown]      |

## Test

```powershell
node dev/match/test-artist-match.mjs
```
