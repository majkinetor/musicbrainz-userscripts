// #1157: Juchify song links. A release's Juchify album link (any language) is read as the album, and the
// album page's React payload (self.__next_f) gives its songs in track order, each with its song page and
// both titles, for Find links to match by position and title.
//
// Fixture, trimmed to the payload chunk with the album (First Contact's copy, no network needed):
//   1157-juchify-29.html  album/29: 14 songs, the first "Hope" / 희망 (song 369, 146 s)
import { test, check, loadFunctions } from '../../../dev/test/harness.mjs';
import { readFile } from 'node:fs/promises';

test('Juchify: the album link, and its songs in order from the page payload', { tag: ['@unit'] }, async () => {
  const { matchProviderLink, jfParse } = await loadFunctions('isrc_scout', ['matchProviderLink', 'jfObjectAt', 'jfParse']);

  const links = ['https://juchify.com/ko/album/29', 'https://juchify.com/en/album/29?x=1', 'https://juchify.com/album/7', 'https://juchify.com/en/song/369', 'https://juchify.com/en/artist/82']
    .map(u => matchProviderLink(u));
  check(JSON.stringify(links.slice(0, 3)) === JSON.stringify([
    { k: 'jfUrl', v: 'https://juchify.com/en/album/29' }, { k: 'jfUrl', v: 'https://juchify.com/en/album/29' }, { k: 'jfUrl', v: 'https://juchify.com/en/album/7' }]),
    `an album link in any language is the album, in English: ${JSON.stringify(links.slice(0, 3))}`);
  check(links.slice(3).every(x => !x || x.k !== 'jfUrl'), `a song or artist page is no album: ${JSON.stringify(links.slice(3))}`);

  const html = await readFile(new URL('./fixtures/1157-juchify-29.html', import.meta.url), 'utf8');
  const songs = jfParse(html, '29');
  check(songs.length === 14, `14 songs: ${songs.length}`);
  check(songs[0].url === 'https://juchify.com/en/song/369' && songs[0].len === 146000, `the first song's page and length: ${JSON.stringify(songs[0])}`);
  check(songs[0].titles.includes('Hope') && songs[0].titles.includes('희망'), `both titles, to match a track in either language: ${songs[0].titles}`);
  check(songs.every(s => /^https:\/\/juchify\.com\/en\/song\/\d+$/.test(s.url)) && new Set(songs.map(s => s.url)).size === 14, 'each song its own page');
  check(jfParse(html, '30').length === 0, 'another album id finds nothing');
});
