import { test, check, functionSource, answerGm } from '../../../dev/test/harness.mjs';
import { openScout } from './is.mjs';

test.use({ gm: { name: 'ISRC Scout' } });

test('background findings reach an already open editor', { tag: '@sandbox' }, async ({ page, context, inject }) => {
  // the providers find nothing: only the cached findings fill slots (a live Find links filled them all, racing the checks)
  answerGm(context, ({ url }) => /musicbrainz\.org/.test(url) ? null : { status: 404, body: '' });
  await openScout(page, inject, { edit: j => {
    for (const m of j.media || []) for (const t of m.tracks || []) t.recording.relations = [];
  } });
  await page.evaluate(() => {
    const store = window.__isrcScoutTestStore.store;
    const rec = document.querySelector('#ii-tbody .ii-tl-add').dataset.rec;
    const release = location.pathname.split('/')[2];
    store.set('bg_links_cache', { [release]: { at: Date.now(), isrcs: {}, isrcsDone: true,
      done: window.__isrcScoutTest466.PROV.map(p => p.code),
      links: [{ rec, code: 'dz', url: 'https://www.deezer.com/track/123456' },
        { rec, code: 'dz', url: 'https://www.deezer.com/track/654321' },
        { rec, code: 'sp', url: 'https://open.spotify.com/track/stale' }],
    } });
    store.set('platform_spotify', false);
    store.set('links_auto', 'background');
    // The dock observes the page button, as it does when background progress changes it.
    document.querySelector('#ii-btn-status').textContent += ' ';
  });
  await page.waitForSelector('#ii-tbody .ii-tl-add .ii-tl.new');
  await page.waitForFunction(() => document.querySelector('#ii-dock')?.dataset.mbCornerStatus === '0,1');
  check(await page.locator('#ii-tbody .ii-tl-add .ii-tl.new').count() === 1, 'late findings populate one provider slot');
  await page.waitForFunction(() => /1 to add/.test(document.querySelector('#ii-summary-links')?.textContent || ''), null, { timeout: 5000 }).catch(() => {});   // the footer recounts once per burst
  check(/1 to add/.test(await page.locator('#ii-summary-links').textContent()), 'footer counts the finding');
  check(/1|…/.test(await page.locator('#ii-btn-links').textContent()), 'launcher counts the finding or shows that Match is still running');
  check(await page.locator('#ii-dock').getAttribute('data-mb-corner-status') === '0,1', 'dock separates new ISRCs and links');
  check(await page.locator('#ii-dock').evaluate(el => el.hasAttribute('data-mbu-actionable')), 'links alone keep the dock actionable');
});

test('launcher counts only cached links the editor can offer', { tag: '@unit' }, async () => {
  const src = await functionSource('isrc_scout', ['bgLinksToAdd', 'providersFor', 'kindOk', 'linkedUrl', 'albSrc', 'albHas', 'albOn']);
  const PROV = [
    { code: 'sp', album: true, urlKey: 'spotifyId', test: u => u.startsWith('spotify:') },
    { code: 'qz', album: true, urlKey: 'qobuzId', test: u => u.startsWith('qobuz:') },
    { code: 'yt', test: u => u.startsWith('youtube:') },
    { code: 'dz', test: u => u.startsWith('deezer:') },
  ];
  const RELEASE = { tracks: [{ recId: 'r', recUrls: ['qobuz:linked'] }], qobuzId: 'album' };
  const links = [
    { rec: 'r', code: 'sp', url: 'spotify:stale-album' },
    { rec: 'r', code: 'qz', url: 'qobuz:another-id' },
    { rec: 'r', code: 'dz', url: 'deezer:disabled' },
    { rec: 'r', code: 'unknown', url: 'unknown:removed' },
    { rec: 'gone', code: 'yt', url: 'youtube:gone' },
    { rec: 'r', code: 'yt', url: 'youtube:first' },
    { rec: 'r', code: 'yt', url: 'youtube:second' },
  ];
  const run = new Function('RELEASE', 'PROV', 'codeOn', 'bgCache', src + '\nconst BG = { prov: c => PROV.find(p => p.code === c) }; const TrackLinks = { providersFor }; return bgLinksToAdd;')(RELEASE, PROV, c => c !== 'dz', () => ({ links }));
  check(JSON.stringify(run()) === JSON.stringify([links[5]]), 'one addable slot, matching the editor; stale, linked and disabled findings excluded');
  RELEASE.spotifyId = 'album';
  check(run().length === 2, 'an album provider becomes eligible with its album link');
  RELEASE.tracks[0].recUrls.push('youtube:first');
  check(run().length === 1, 'adding a link removes that platform from the pending count');
});
