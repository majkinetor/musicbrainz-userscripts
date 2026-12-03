// #1157: Juchify. The album object comes from the page's React payload (self.__next_f): on a Korean page Korean titles
// and artists, a digital release (#1158: Digital Media, Worldwide, no date, the original in the annotation), the page as a
// stream-for-free link, no barcode.
//
// Fixture, trimmed to the payload chunk with the album (no network needed):
//   1157-juchify-29.html  보천보전자악단 & 김광숙, 제27집 공훈배우 김광숙독창곡집 3 (album/29): 14 tracks, CD, 1991-01-27
import { test, check, sourceOf } from '../../../dev/test/harness.mjs';
import { readFile } from 'node:fs/promises';

test.use({ gm: { name: 'First Contact' } });
const text = c => c.map(a => a.name + a.join).join('');
const fixture = name => readFile(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');

test("Juchify: an album from the page payload, in the page's language", { tag: ['@unit'] }, async ({ page }) => {
  await page.goto('about:blank');
  await page.evaluate(c => (0, eval)(c), await readFile(sourceOf('first_contact'), 'utf8'));
  const html = await fixture('1157-juchify-29.html');
  const r = await page.evaluate(h => { const d = new DOMParser().parseFromString(h, 'text/html'); d.documentElement.lang = 'ko'; return window.__fcTest.providers.find(p => p.id === 'juchify').fetchRelease('29', null, d); }, html);

  check(r.title === '제27집 공훈배우 김광숙독창곡집 3', `the Korean title: ${r.title}`);
  check(text(r.credit) === '보천보전자악단 & 김광숙' && r.credit[1].url === 'https://juchify.com/en/artist/82', `both artists in Korean, linked: ${text(r.credit)} ${r.credit[1].url}`);
  const tracks = r.mediums[0].tracks;
  check(r.mediums.length === 1 && r.mediums[0].format === 'Digital Media' && tracks.length === 14, `one digital medium of 14 tracks: ${r.mediums[0].format} ${tracks.length}`);
  check(tracks[0].title === '희망' && tracks[0].lengthMs === 146000 && tracks[0].url === 'https://juchify.com/en/song/369', `the first track: ${JSON.stringify(tracks[0])}`);
  check(r.urls.length === 1 && r.urls[0].url === 'https://juchify.com/en/album/29' && r.urls[0].linkType === 85, `the album page, stream for free: ${JSON.stringify(r.urls)}`);
  check(r.date.year === null && r.date.month === null && r.date.day === null && r.country === 'XW', `no date, Worldwide (#1158): ${JSON.stringify(r.date)} ${r.country}`);
  check(r.annotation === 'Original release: 1991-01-27, North Korea, CD', `the original in the annotation: ${r.annotation}`);
  check(r.barcode === null && r.labels.length === 0 && r.types.length === 0, `no barcode, label or type: ${JSON.stringify([r.barcode, r.urls, r.labels, r.types])}`);

  const ids = await page.evaluate(() => {
    const j = window.__fcTest.providers.find(p => p.id === 'juchify');
    return ['/en/album/29', '/ko/album/29', '/album/7', '/en/artist/1', '/en/song/369'].map(pathname => j.albumId({ pathname }));
  });
  check(JSON.stringify(ids) === JSON.stringify(['29', '29', '7', null, null]), `album pages only: ${JSON.stringify(ids)}`);

  // an English page gives the English names; the link stays the same
  const en = await page.evaluate(h => { const d = new DOMParser().parseFromString(h, 'text/html'); d.documentElement.lang = 'en'; return window.__fcTest.providers.find(p => p.id === 'juchify').fetchRelease('29', null, d); }, html);
  check(en.title === "Vol. 27 - Merited Artiste Kim Gwang Suk's Solos 3" && text(en.credit) === 'Pochonbo Electronic Ensemble & Kim Kwang Suk', `English page, English names: ${en.title} — ${text(en.credit)}`);
  check(en.mediums[0].tracks[0].title === 'Hope' && en.urls[0].url === 'https://juchify.com/en/album/29', `English track title, same link: ${en.mediums[0].tracks[0].title} ${en.urls[0].url}`);
});
