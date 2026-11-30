// #1140: one barcode, two releases. A match found on the release's barcode whose album title shares no word
// with the release's, by another artist, is another release: PC holds it back, says why, and its Mission
// Control finding is a mismatch (MC leaves it out). The same barcode with the release's title, or the
// release's artist on another title, is still a match.
import { test, check } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Platform Check' } });

const RELEASE = 'e91b84a9-6b98-4d64-b4fc-753a9c674c4c';   // sandbox copy of "Bad Boys!" (dev/test/sandbox-copies.json)

test('#1140: another release on the same barcode is held back', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#content table.medium');
  await inject('platform_check', { waitFor: '__pcTest680' });
  await page.evaluate(() => window.__pcTest680.pcScan());
  // the fakes below go into PC's cache, in the profile every spec shares: put it back afterwards
  const snap = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => /^pc:/.test(k)).map(k => [k, localStorage.getItem(k)])));
  const restore = () => page.evaluate(snap => { Object.keys(localStorage).filter(k => /^pc:/.test(k)).forEach(k => localStorage.removeItem(k)); Object.entries(snap).forEach(([k, v]) => localStorage.setItem(k, v)); }, snap);
  try {
    const r = await page.evaluate(mbid => {
      const t = window.__pcTest680, row = window.__pcTest627.updateRow, d = t.mbDataGet(mbid);
      const n = parseInt(d.mbTracks, 10), bc = d.barcode || '5059594519875';
      const put = (title, artist) => {
        const e = { url: 'https://tidal.com/album/160925332', tracks: n, source: 'barcode', barcode: bc, title, artist };
        t.cacheSet(mbid, 'tidal', e);
        row('tidal', { url: e.url, mbTracks: n, remoteTracks: n, source: 'barcode', barcode: bc });
        return { f: t.pcMcFinding('tidal'), tip: document.getElementById('ico-tidal')?.dataset.tip || '' };
      };
      return { album: d.album, artist: d.artist, other: put('Sarbe Bhabantu Sukhina', 'Karunakar'), noArtist: put('Sarbe Bhabantu Sukhina', null),
        same: put(d.album, 'Karunakar'), own: put('Sarbe Bhabantu Sukhina', d.artist) };
    }, RELEASE);
    console.log(JSON.stringify(r, null, 1));
    const why = 'another release on the same barcode, "Sarbe Bhabantu Sukhina"';
    check(r.other.f.state === 'withheld' && (r.other.f.mismatch || []).includes(why + ' by Karunakar'), `another title by another artist is another release (${r.other.f.why})`);
    check(/Withheld: another release on the same barcode/.test(r.other.tip), `the icon says why it is held back (${r.other.tip.split('\n')[1]})`);
    check((r.noArtist.f.mismatch || []).includes(why), `another title with no artist known is another release too (${r.noArtist.f.why})`);
    check(!(r.same.f.mismatch || []).some(w => /same barcode/.test(w)), `the release's title is no collision (${r.same.f.why || r.same.f.state})`);
    check(!(r.own.f.mismatch || []).some(w => /same barcode/.test(w)), `the release's artist on another title is no collision (${r.own.f.why || r.own.f.state})`);
  } finally { await restore(); }
});
