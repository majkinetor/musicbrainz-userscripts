# MusicBrainz request gate

One queue for the MusicBrainz requests of every script and tab. MusicBrainz limits requests per IP, so scripts pacing themselves separately throttle each other.

Edit [`mb-gate.mjs`](mb-gate.mjs), never the generated blocks, then run (the pre-commit hook does it too):

```powershell
node dev/net/sync-gate.mjs
```

It fills the `// <ST-NET>` … `// </ST-NET>` block of every script that has those two marker lines, so a new script joins by adding them. Credit Hoarder imports the module directly; its build bundles it.

## Functions

| Name                                         |                                                                                                                        |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `mbnFetch(url, init, o)`                     | `fetch` through the gate: paces ws/2, retries a 429 or 503, and passes MusicBrainz's browser check on the website side |
| `mbnSlot(o)`, `mbnAnswer(status, header, o)` | the same pacing around a request sent another way; report every answer                                                 |
| `mbnLead(token, ms)`                         | lets a page being drawn go ahead of background requests                                                                |
| `mbnHot()`                                   | how throttled MusicBrainz is now, `0` for not at all                                                                   |
| `mbnLog`, `mbnGm`, `mbnXhr`                  | requests to other sites: not paced, but shown in String Theory's network log                                           |

Use `mbnFetch` for every request to MusicBrainz, `/ws/js` included. Pass `background: false` only for something the user just clicked: it doesn't wait behind background work. The other options are described above each function in [`mb-gate.mjs`](mb-gate.mjs).

What the scripts share in the browser, for scripts outside this repo too, is in [DEVELOP → Shared request-gate protocol](../../DEVELOP.md#shared-request-gate-protocol), and the log's format in [Request trace](../../DEVELOP.md#request-trace).

## Test

No request reaches MusicBrainz.

```powershell
pnpm test --project=net
```
