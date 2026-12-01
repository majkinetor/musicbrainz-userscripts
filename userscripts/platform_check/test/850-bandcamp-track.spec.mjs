import { test, check, functionSource } from '../../../dev/test/harness.mjs';

test('Bandcamp standalone tracks are releases; album tracks and unreadable tracks are not', { tag: '@unit' }, async () => {
  const source = await functionSource('platform_check', ['fetchBandcampMeta']);
  const html = albumId => `<script data-tralbum="${JSON.stringify({ current: { type: 'track', title: 'Song', album_id: albumId }, trackinfo: [{ title: 'Song' }] }).replace(/"/g, '&quot;')}"></script><script type="application/ld+json">{"numTracks":1,"byArtist":{"name":"Artist"},"musicReleaseFormat":"DigitalFormat"}</script>`;
  let body = html(null), ua = null;
  const read = new Function('gmGet', 'normBarcode', 'pcCreditsBandcamp', `${source}; return fetchBandcampMeta;`)(async (u, o) => { ua = o?.headers?.['User-Agent']; return { ok: true, responseText: body }; }, x => x, () => []);
  const url = 'https://artist.bandcamp.com/track/song';
  const single = await read(url);
  check(single?.tracks === 1 && single.title === 'Song' && single.format === 'Digital', `standalone track: ${JSON.stringify(single)}`);
  // #1144: the script's own User-Agent gets a label-domain page redirected off bandcamp.com
  check(ua === navigator.userAgent, `the page is read with the browser's User-Agent: ${ua}`);
  body = html(123);
  check(await read(url) === null, 'an album track is rejected');
  body = '<html>no track data</html>';
  check(await read(url) === null, 'unreadable track data is rejected');
});

test('a track search keeps track pages, an album search album pages (#1144)', { tag: '@unit' }, async () => {
  const source = await functionSource('platform_check', ['searchBandcampNative', 'bandcampAddress']);
  const urls = ['https://artist.bandcamp.com/album/record', 'https://artist.bandcamp.com/track/song'];
  const body = urls.map((url, i) => `<a href="${url}?from=search&amp;search_item_id=${i + 1}&amp;search_item_type=x">result</a>`.repeat(3)).join('') + ' '.repeat(5000);
  let requested = '';
  const search = new Function('gmGet', 'appendLog', `${source}; return searchBandcampNative;`)(async url => { requested = url; return { ok: true, status: 200, responseText: body, ms: 1 }; }, () => {});
  const tracks = await search('Artist Song', 'Bandcamp', 't');
  check(tracks.length === 1 && tracks[0] === urls[1] && requested.includes('item_type=t'), `track search: ${JSON.stringify(tracks)} ${requested}`);
  const albums = await search('Artist Record', 'Bandcamp');
  check(albums.length === 1 && albums[0] === urls[0] && requested.includes('item_type=a'), `album search: ${JSON.stringify(albums)} ${requested}`);
});

test('a result on a label domain is read at its bandcamp.com address (#1144)', { tag: '@unit' }, async () => {
  const source = await functionSource('platform_check', ['searchBandcampNative', 'bandcampAddress']);
  const hit = id => `<a href="https://music.label.com/track/song?from=search&amp;search_item_id=${id}&amp;search_item_type=t">result</a>`.repeat(3);
  const body = hit(7) + hit(8) + ' '.repeat(5000);
  const asked = [];
  const gmGet = async url => {
    asked.push(url);
    if (url.includes('/search?')) return { ok: true, status: 200, responseText: body, ms: 1 };
    if (url.endsWith('track=7')) return { ok: true, status: 200, responseText: '{&quot;linkback&quot;:&quot;https://label.bandcamp.com/track/song&quot;}' };
    return { ok: true, status: 200, responseText: '<title>Client Challenge</title>' };
  };
  const search = new Function('gmGet', 'appendLog', `${source}; return searchBandcampNative;`)(gmGet, () => {});
  const found = await search('Artist Song', 'Bandcamp', 't');
  check(found.length === 1 && found[0] === 'https://label.bandcamp.com/track/song', `label domain: ${JSON.stringify(found)}`);
  check(asked.filter(u => u.includes('EmbeddedPlayer')).length === 2, `one embed request per result: ${JSON.stringify(asked)}`);
});
