// #690: a YouTube Music track link must be the album's own track, never its music video.
// Read logged out, YouTube Music's album page swaps in the music video (MUSIC_VIDEO_TYPE_OMV)
// for a track that has one: Gallina's "Uberi ruki" got Moon Records' MV. The album's OLAK5uy_
// playlist, as YouTube's own client (WEB) lists it, holds only the album's tracks; the album
// page is the fallback, and there only official audio (ATV) counts. Following rinsuki: a link
// to the album's other playlist (music videos in) goes to the album's own, a long playlist is
// read page by page, and a song a free listener can't play (Premium only, or not available) is left out.
//
// test.musicbrainz.org, read-only. YouTube's answers are faked: the release's first track
// has a music video on the album page, every track its own audio in the playlist.
import { test, check, answerGm } from '../../../dev/test/harness.mjs';
import { openScout, logText } from './is.mjs';

test.use({ gm: { name: 'ISRC Scout' } });

const LIST = 'OLAK5uy_fake690fake690fake690fake690fake6';
const MVLIST = 'OLAK5uy_fakeMVfakeMVfakeMVfakeMVfakeMVfak';   // the album's playlist with its music videos in
const ALBUM = 'MPREb_fake690';
const vid = (kind, i) => (kind + String(i).padStart(2, '0')).padEnd(11, 'x');   // aud00xxxxxx, mvv00xxxxxx
const mmss = ms => Math.floor(Math.round(ms / 1000) / 60) + ':' + String(Math.round(ms / 1000) % 60).padStart(2, '0');

// YouTube Music's album page, logged out: track 1 is its music video; a track in `premium` has no video
const albumPage = (tracks, premium = []) => ({
  header: { musicResponsiveHeaderRenderer: { title: { runs: [{ text: 'Fake Album' }] } } },
  microformat: { microformatDataRenderer: { urlCanonical: 'https://music.youtube.com/playlist?list=' + LIST } },
  contents: { musicShelfRenderer: { contents: tracks.map((t, i) => {
    const v = i === 0 ? vid('mvv', i) : vid('aud', i);
    const title = premium.includes(i) ? { runs: [{ text: t.title }] }
      : { runs: [{ text: t.title, navigationEndpoint: { watchEndpoint: { videoId: v,
        watchEndpointMusicSupportedConfigs: { watchEndpointMusicConfig: { musicVideoType: i === 0 ? 'MUSIC_VIDEO_TYPE_OMV' : 'MUSIC_VIDEO_TYPE_ATV' } } } } }] };
    return { musicResponsiveListItemRenderer: {
      ...(premium.includes(i) ? {} : { playlistItemData: { videoId: v } }),
      flexColumns: [
        { musicResponsiveListItemFlexColumnRenderer: { text: title } },
        { musicResponsiveListItemFlexColumnRenderer: { text: { runs: [{ text: 'Some Artist' }] } } },
      ],
      fixedColumns: [{ musicResponsiveListItemFixedColumnRenderer: { text: { runs: [{ text: mmss(t.length) }] } } }],
    } };
  }) } },
});
// the album's playlist as YouTube's WEB client lists it: the album's own tracks only, or, for
// MVLIST, track 1's music video. `from`/`to` cut a page; a cut short page ends in the next one's token.
// #1151: an uploader's title, "Trio Dag - Cvet starog samuraja - (Audio 1974) HD"
let UPLOAD = false;
const row = (t, i, kind = 'aud', playable = true) => ({ playlistVideoRenderer: {
  videoId: vid(kind, i), title: { runs: [{ text: UPLOAD ? 'Some Artist - ' + t.title + ' - (Audio 1974) HD' : t.title }] }, shortBylineText: { runs: [{ text: kind === 'aud' ? 'Some Artist - Topic' : 'Some Label' }] },
  lengthSeconds: String(Math.round(t.length / 1000)), isPlayable: playable,
} });
const more = n => ({ continuationItemRenderer: { continuationEndpoint: { commandExecutorCommand: { commands: [{ continuationCommand: { token: 'page' + n, request: 'CONTINUATION_REQUEST_TYPE_BROWSE' } }] } } } });
const rows = (tracks, { list = LIST, from = 0, to = tracks.length, unplayable = [] } = {}) => [
  ...tracks.slice(from, to).map((t, k) => row(t, from + k, list === MVLIST && from + k === 0 ? 'mvv' : 'aud', !unplayable.includes(from + k))),
  ...(to < tracks.length ? [more(to)] : []),
];
const playlist = (tracks, opt) => ({
  metadata: { playlistMetadataRenderer: { title: 'Album - Fake Album' } },
  contents: { playlistVideoListRenderer: { contents: rows(tracks, opt) } },
});
const nextPage = (tracks, opt) => ({ onResponseReceivedActions: [{ appendContinuationItemsAction: { continuationItems: rows(tracks, opt) } }] });

// pageSize: songs per playlist page; premium: tracks a free listener can't play (no video on the album
// page, playable in the playlist); unplayable: tracks the playlist flags unplayable
async function run(page, context, inject, { link, web = 200, pageSize = 0, premium = [], unplayable = [], upload = false }) {
  UPLOAD = upload;
  const tracks = [];
  const calls = { web: [], remix: [] };
  const cut = from => ({ from, to: pageSize ? Math.min(from + pageSize, tracks.length) : tracks.length, unplayable });
  answerGm(context, ({ url, data }) => {
    if (/^https:\/\/www\.youtube\.com\/youtubei\/v1\/browse/.test(url)) {
      const b = JSON.parse(data || '{}');
      calls.web.push(b.browseId || b.continuation);
      if (web !== 200) return { status: web, body: '' };
      if (b.continuation) return { status: 200, body: JSON.stringify(nextPage(tracks, cut(+b.continuation.slice(4)))) };
      return { status: 200, body: JSON.stringify(playlist(tracks, { list: b.browseId.slice(2), ...cut(0) })) };
    }
    if (/^https:\/\/music\.youtube\.com\/youtubei\/v1\/browse/.test(url)) {
      const id = JSON.parse(data || '{}').browseId;
      calls.remix.push(id);
      // either playlist leads to the album
      if (id === 'VL' + LIST || id === 'VL' + MVLIST) return { status: 200, body: JSON.stringify({ x: { browseId: ALBUM } }) };
      if (id === ALBUM) return { status: 200, body: JSON.stringify(albumPage(tracks, premium)) };
    }
    return null;
  });
  await openScout(page, inject, {
    edit: j => {
      tracks.length = 0;   // the release is read more than once
      (j.media || []).forEach(md => (md.tracks || []).forEach(tk => tracks.push({ title: tk.title, length: tk.length || tk.recording?.length })));
      (j.relations = j.relations || []).push({ type: 'free streaming', url: { resource: link } });
    },
  });
  await page.waitForFunction(() => !!window.__isrcScoutTest466, null, { timeout: 5000 });
  // the release's own tracks, as Find links passes them: a provider finds a track's place on the album from it
  const urls = await page.evaluate(async () => {
    const h = window.__isrcScoutTest466, yt = h.PROV.find(p => p.code === 'yt');
    const ts = h.release().tracks.filter(t => !t.other).slice(0, 3), out = [];
    for (let i = 0; i < ts.length; i++) out.push(await yt.resolve(null, ts[i], i));
    return out;
  });
  const log = (await logText(page)).split('\n').filter(l => /YouTube/.test(l));
  console.log(JSON.stringify({ urls, calls, log }, null, 1));
  return { urls, calls, log };
}

test('#690: the album\'s tracks come from its playlist, not the music video on the album page', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  const { urls, calls, log } = await run(page, context, inject, { link: 'https://music.youtube.com/playlist?list=' + LIST });
  check(urls[0] === 'https://music.youtube.com/watch?v=' + vid('aud', 0), `track 1 is the album's own track, not the music video (${urls[0]})`);
  check(urls.every((u, i) => u === 'https://music.youtube.com/watch?v=' + vid('aud', i)), `every track resolves from the playlist (${urls.join(', ')})`);
  check(calls.web.join() === 'VL' + LIST, `the playlist is read once (${calls.web.join(', ')})`);
  check(calls.remix.join() === 'VL' + LIST + ',' + ALBUM, `YouTube Music names the album, once (${calls.remix.join(', ')})`);
  check(log.some(l => /YouTube Music album "Fake Album" \(OLAK5uy_fake690/.test(l)), 'the log names the album and its playlist');
});

test('#690: a link to the album page only — the page names the playlist, which gives the tracks', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  const { urls, calls } = await run(page, context, inject, { link: 'https://music.youtube.com/browse/' + ALBUM });
  check(urls[0] === 'https://music.youtube.com/watch?v=' + vid('aud', 0), `track 1 is the album's own track (${urls[0]})`);
  check(calls.remix.join() === ALBUM && calls.web.join() === 'VL' + LIST, `the album page once, for its playlist, then the playlist (${calls.remix.join(', ')}; web ${calls.web.join(', ')})`);
});

test('#690: without the playlist, the album page\'s music video is skipped', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  const { urls, log } = await run(page, context, inject, { link: 'https://music.youtube.com/playlist?list=' + LIST, web: 500 });
  check(urls[0] === null, `track 1, a music video on the album page, gets no link (${urls[0]})`);
  check(urls[1] === 'https://music.youtube.com/watch?v=' + vid('aud', 1) && urls[2] === 'https://music.youtube.com/watch?v=' + vid('aud', 2), `the other tracks still resolve (${urls.slice(1).join(', ')})`);
  check(log.some(l => /not official audio \(OMV\)/.test(l)), 'the log says why track 1 was skipped');
});

test('#690: a link to the album\'s playlist with its music videos in reads the album\'s own', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  const { urls, calls, log } = await run(page, context, inject, { link: 'https://www.youtube.com/playlist?list=' + MVLIST });
  check(urls.every((u, i) => u === 'https://music.youtube.com/watch?v=' + vid('aud', i)), `every track is the album's own, track 1 not its music video (${urls.join(', ')})`);
  check(calls.web.join() === 'VL' + LIST, `only the album's own playlist is read (${calls.web.join(', ')})`);
  check(log.some(l => l.includes('the release links the playlist ' + MVLIST + ', the album\'s own is ' + LIST)), 'the log says the playlist was swapped');
});

test('#690: a long playlist is read page by page', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  const { urls, calls } = await run(page, context, inject, { link: 'https://music.youtube.com/playlist?list=' + LIST, pageSize: 1 });
  check(urls.every((u, i) => u === 'https://music.youtube.com/watch?v=' + vid('aud', i)), `tracks past the first page resolve (${urls.join(', ')})`);
  check(calls.web[0] === 'VL' + LIST && calls.web.slice(1, 3).join() === 'page1,page2', `the next pages follow the first (${calls.web.join(', ')})`);
});

test('#690: a song a free listener can\'t play gets no link', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  const { urls, log } = await run(page, context, inject, { link: 'https://music.youtube.com/playlist?list=' + LIST, premium: [1], unplayable: [2] });
  check(urls[0] === 'https://music.youtube.com/watch?v=' + vid('aud', 0), `track 1 still resolves (${urls[0]})`);
  check(urls[1] === null, `track 2, without a video on the album page, gets no link (${urls[1]})`);
  check(urls[2] === null, `track 3, unplayable in the playlist, gets no link (${urls[2]})`);
  check(log.some(l => /not playable for a free listener \(Premium only, or not available\) — left out/.test(l)), 'the log names the song a free listener can\'t play');
});

// #1151: a playlist that isn't an album's (a label's upload of the album, PL…): its songs by
// position, title and length, the uploader's "Artist - " and "(Audio 1974) HD" left out of the title
test('#1151: a release linking a user playlist of uploads gets its tracks from it', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  const PL = 'PLfake1151fake1151fake1151fake1151';
  const { urls, calls, log } = await run(page, context, inject, { link: 'https://music.youtube.com/playlist?list=' + PL, upload: true });
  check(urls.every((u, i) => u === 'https://music.youtube.com/watch?v=' + vid('aud', i)), `every track resolves from the playlist (${urls.join(', ')})`);
  check(calls.web.join() === 'VL' + PL && calls.remix.length === 0, `only the playlist is read, no album page looked for (web ${calls.web.join(', ')}; remix ${calls.remix.join(', ')})`);
  check(log.some(l => l.includes('every title in the playlist starts with "Some Artist - "')), 'the log says the artist was taken off the titles');
});
