// #650: the YouTube Music provider, from the web player's own API (youtubei/v1, anonymous).
//
// Fixture: Daft Punk, "Random Access Memories": album page MPREb_K8qWMWVqXGi, playlist
// OLAK5uy_kNhM2yaBTOVwrcZJepB1C9P3-n5_Sfy5c. Get Lucky lists Pharrell Williams and Nile Rodgers
// as artists; its title says they are featured.
import { test, check, SANDBOX } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'First Contact' } });

const LIST = 'OLAK5uy_kNhM2yaBTOVwrcZJepB1C9P3-n5_Sfy5c';

test('a YouTube Music album: kind, year, tracks with lengths, artists with their channels', { tag: ['@web', '@critical'] }, async ({ page, inject }) => {
  await page.goto(SANDBOX + '/', { waitUntil: 'domcontentloaded' });
  await inject('first_contact', { waitFor: '__fcTest' });
  const { rel, viaList, ids } = await page.evaluate(async list => {
    const yt = window.__fcTest.providers.find(p => p.id === 'ytmusic');
    const ids = [{ pathname: '/browse/MPREb_K8qWMWVqXGi' }, { pathname: '/playlist', search: '?list=' + list }, { pathname: '/watch', search: '?v=5NV6Rdv1a3I' }, { pathname: '/channel/UCRr1xG_2WIDs18a6cIiCxeA' }].map(l => yt.albumId(l));
    return { rel: await yt.fetchRelease('MPREb_K8qWMWVqXGi'), viaList: await yt.fetchRelease('list:' + list), ids };
  }, LIST);
  const text = c => c.map(a => a.name + a.join).join('');
  check(JSON.stringify(ids) === JSON.stringify(['MPREb_K8qWMWVqXGi', 'list:' + LIST, null, null]), `album pages and album playlists only: ${JSON.stringify(ids)}`);
  check(rel.title === 'Random Access Memories' && text(rel.credit) === 'Daft Punk' && rel.credit[0].url === 'https://music.youtube.com/channel/UCRr1xG_2WIDs18a6cIiCxeA', `title and credit: ${rel.title} — ${text(rel.credit)} ${rel.credit[0].url}`);
  check(rel.types.join() === 'Album' && rel.date.year === 2013 && rel.barcode === null && rel.labels.length === 0, `kind and year, no barcode or label: ${rel.types} ${JSON.stringify(rel.date)}`);
  const tracks = rel.mediums[0].tracks;
  check(tracks.length === 13 && tracks.every(t => t.lengthMs > 0 && /watch\?v=/.test(t.url || '')), `13 tracks with lengths and links (${tracks.length})`);
  const lucky = tracks.find(t => t.title === 'Get Lucky');
  check(lucky && text(lucky.credit) === 'Daft Punk feat. Pharrell Williams & Nile Rodgers', `Get Lucky: "${lucky && lucky.title}" — ${lucky && text(lucky.credit)}`);
  check(lucky && lucky.credit.every(a => /music\.youtube\.com\/channel\/UC/.test(a.url || '')), 'every Get Lucky artist has its channel');
  check(rel.urls[0].url === 'https://music.youtube.com/playlist?list=' + LIST && rel.urls[0].linkType === 85, `link: the album playlist (${JSON.stringify(rel.urls)})`);
  check(viaList.title === rel.title && viaList.mediums[0].tracks.length === 13, `an album playlist page reads the same album (${viaList.title}, ${viaList.mediums[0].tracks.length})`);
});

// #1151: a user's playlist on music.youtube.com. PLIUHMuuuACiMu2_tzmibSwBeUDUzrGyNX is the label's
// upload of Trio Dag's 1974 album: no artist column (the uploader's channel isn't one), every title
// "Trio Dag - <title> - (Audio 1974) HD", the playlist "Trio Dag - Secanja - (Album 1974)".
test('a YouTube Music user playlist: artist and year from uploaded titles, every page of rows', { tag: ['@web'] }, async ({ page, inject }) => {
  await page.goto(SANDBOX + '/', { waitUntil: 'domcontentloaded' });
  await inject('first_contact', { waitFor: '__fcTest' });
  const { id, rel, many } = await page.evaluate(async () => {
    const yt = window.__fcTest.providers.find(p => p.id === 'ytmusic');
    const id = yt.albumId({ hostname: 'music.youtube.com', pathname: '/playlist', search: '?list=PLIUHMuuuACiMu2_tzmibSwBeUDUzrGyNX' });
    const rel = await yt.fetchRelease(id);
    const big = await yt.fetchRelease('pl:PL15B1E77BB5708555');
    return { id, rel, many: { n: big.mediums[0].tracks.length, va: big.credit[0].name } };
  });
  const text = c => c.map(a => a.name + a.join).join('');
  check(id === 'pl:PLIUHMuuuACiMu2_tzmibSwBeUDUzrGyNX', `a PL… playlist on music.youtube.com is read: ${id}`);
  check(rel.title === 'Secanja' && text(rel.credit) === 'Trio Dag' && rel.date.year === 1974, `title, artist, year: ${rel.title} — ${text(rel.credit)} ${rel.date.year}`);
  const tracks = rel.mediums[0].tracks;
  check(tracks.length === 8 && tracks[0].title === 'Cvet starog samuraja' && tracks.every(t => text(t.credit) === 'Trio Dag' && t.lengthMs > 0), `8 clean tracks by Trio Dag: ${tracks.map(t => t.title).join(' | ')}`);
  check(rel.urls[0].url === 'https://music.youtube.com/playlist?list=PLIUHMuuuACiMu2_tzmibSwBeUDUzrGyNX' && rel.types.length === 0, `the playlist link, no type: ${JSON.stringify(rel.urls)} ${rel.types}`);
  check(many.n > 1000 && many.va === 'Various Artists', `a long playlist comes in whole, as Various Artists: ${many.n} ${many.va}`);
});

// YouTube Music enforces Trusted Types: a plain innerHTML is refused ("This document requires
// 'TrustedHTML' assignment"), which kept the button off the page until mbuHtml. It also turns
// away a headless browser's user agent, so the test borrows a desktop one.
test.describe('on the live page', () => {
  test.use({ pageErrors: 'ignore', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
  test('the button shows on an album playlist page, and its panel opens', { tag: ['@web'] }, async ({ page, inject }) => {
    const refused = [];
    page.on('console', m => { if (/TrustedHTML/.test(m.text())) refused.push(m.text().slice(0, 160)); });
    await inject('first_contact', { atStart: true });
    await page.goto('https://music.youtube.com/playlist?list=' + LIST, { waitUntil: 'domcontentloaded' });
    const shown = await page.locator('#fc-root .fc-go').waitFor({ state: 'visible', timeout: 30000 }).then(() => true, () => false);
    check(shown, `the button is on the page${refused.length ? ' — refused: ' + refused.join(' | ') : ''}`);
    if (!shown) return;
    await page.locator('#fc-root .fc-more').click();
    check(await page.locator('#fc-panel .fc-server').isVisible(), 'the settings panel opens');
  });
  // #679: the same album playlist on www.youtube.com, as MusicBrainz often keeps it
  test('the button shows on www.youtube.com for an album playlist, not for a user playlist', { tag: ['@web'] }, async ({ page, inject }) => {
    await inject('first_contact', { atStart: true });
    await page.goto('https://www.youtube.com/playlist?list=' + LIST, { waitUntil: 'domcontentloaded' });
    const shown = await page.locator('#fc-root .fc-go').waitFor({ state: 'visible', timeout: 30000 }).then(() => true, () => false);
    check(shown, 'the button is on the www.youtube.com album playlist');
    const id = await page.evaluate(() => window.__fcTest && window.__fcTest.providers.find(p => p.id === 'ytmusic').albumId({ hostname: 'www.youtube.com', pathname: '/playlist', search: '?list=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI' }));
    check(id == null, `a user playlist (PL…) is not an album: ${id}`);
  });
});
