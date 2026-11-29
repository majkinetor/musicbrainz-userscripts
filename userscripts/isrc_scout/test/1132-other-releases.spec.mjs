// #1132: Bulk takes ISRCs for recordings of other releases (`<recording MBID>=ISRC`, or the exported
// JSON), lists them under the paste box with what MusicBrainz has for each, checks them on Deezer,
// and the editor's Submit sends the selected ones with the release's own.
//
// test.musicbrainz.org: the recordings are the sandbox's own (read through ws/2's search); Deezer is
// faked, Tidal answers nothing, and the submit is answered here so nothing is written.
import { test, check, answerGm, until } from '../../../dev/test/harness.mjs';
import { openScout } from './is.mjs';

const SITE = '@test.musicbrainz.org';
test.use({ gm: { name: 'ISRC Scout', values: { ['oauth_refresh_token' + SITE]: 'r', ['oauth_access_token' + SITE]: 'a', ['oauth_access_expiry' + SITE]: Date.now() + 864e5 } } });

const HAS = 'c04d833c-898e-481f-b239-59baddcad45b';      // "Yesterday", already has FXR022503542
const GOOD = 'dadbf3a7-4062-443e-b3e0-52c25a165f87';     // "Yesterday", 2:24
const WRONG = '3458aedf-0a0d-4882-b698-f7bba6dc63a4';    // "Yesterday", Deezer's song for the ISRC is another
const DEEZER = {
  GBAYE6500360: { title: 'Yesterday', artist: { name: 'The Beatles' }, duration: 145 },
  GBAYE6500999: { title: 'Help!', artist: { name: 'Somebody Else' }, duration: 139 },
};

test('recordings of other releases are pasted, checked and submitted with the release', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  test.setTimeout(180000);
  let posted = null;
  answerGm(context, ({ url, method, data }) => {
    const dz = url.match(/api\.deezer\.com\/track\/isrc:(\w+)/);
    if (dz) { const t = DEEZER[dz[1]]; return { status: 200, body: JSON.stringify(t ? { ...t, isrc: dz[1] } : { error: { code: 800 } }) }; }
    if (/tidal\.com/.test(url)) return { status: 404, body: '{}' };
    if (method === 'POST' && /\/ws\/2\/recording\/\?client=/.test(url)) { posted = String(data); return { status: 200, body: '<metadata/>', headers: 'content-type: application/xml' }; }
    return null;
  });
  await openScout(page, inject);
  await page.evaluate(() => document.getElementById('ii-bulk-toggle').click());
  await page.fill('#ii-bulk-text', [
    `${HAS}=FXR022503542`,
    `https://test.musicbrainz.org/recording/${GOOD} GBAYE6500360`,
    `GBAYE6500999 | ${WRONG}`,
    `${GOOD}=XX123`,
    '99=USABC1234567',
  ].join('\n'));
  await page.click('#ii-bulk-apply');
  const rows = await until(() => page.evaluate(() => [...document.querySelectorAll('#ii-recs .ii-rec')].map(r => ({
    isrc: r.querySelector('.ii-rec-isrc').textContent, on: r.querySelector('input').checked, off: r.querySelector('input').disabled,
    meta: r.querySelector('.ii-rec-meta').textContent, chk: r.querySelector('.ii-rec-chk').textContent,
  }))), rs => rs.length === 4 && rs.every(r => !/reading|⏳/.test(r.chk)), { timeout: 60000 });
  const by = isrc => rows.find(r => r.isrc === isrc) || {};
  check(rows.length === 4, `four recordings listed (${JSON.stringify(rows)})`);
  check(/Yesterday/.test(by('GBAYE6500360').meta), `the recording's title from MusicBrainz (${by('GBAYE6500360').meta})`);
  check(/already on the recording/.test(by('FXR022503542').chk) && by('FXR022503542').off, `an ISRC the recording has can't be selected (${JSON.stringify(by('FXR022503542'))})`);
  check(by('GBAYE6500360').on && /✓ Deezer/.test(by('GBAYE6500360').chk), `Deezer agrees: selected (${JSON.stringify(by('GBAYE6500360'))})`);
  check(!by('GBAYE6500999').on && /⚠ Deezer/.test(by('GBAYE6500999').chk), `Deezer's song is another: left out (${JSON.stringify(by('GBAYE6500999'))})`);
  check(/invalid/.test(by('XX123').chk) && by('XX123').off, `an invalid ISRC can't be selected (${JSON.stringify(by('XX123'))})`);
  const btn = () => page.locator('#ii-submit').textContent();
  check(/\(1 ISRC\)/.test(await btn()), `Submit counts the selected one (${await btn()})`);
  await page.locator('#ii-recs .ii-rec', { hasText: 'GBAYE6500999' }).locator('input').check();
  check(/\(2 ISRCs\)/.test(await btn()), `selecting the other adds it (${await btn()})`);
  await page.click('#ii-submit');
  await until(() => posted, p => !!p, { timeout: 30000 });
  check(posted.includes(`<recording id="${GOOD}"><isrc-list><isrc id="GBAYE6500360"/></isrc-list>`), `the agreed ISRC is sent for its recording (${posted})`);
  check(posted.includes(`<recording id="${WRONG}"><isrc-list><isrc id="GBAYE6500999"/>`), 'the one selected by hand too');
  check(!posted.includes(HAS) && !posted.includes('XX123'), 'nothing for the present and the invalid ones');
  check(/recordings of other releases/.test(posted), 'the edit note says so');
});

test('an ISRC goes on one recording only', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  test.setTimeout(180000);
  answerGm(context, ({ url }) => (/api\.deezer\.com|tidal\.com/.test(url) ? { status: 404, body: '{}' } : null));
  await openScout(page, inject);
  const onTrack = await page.evaluate(() => document.querySelector('#ii-tbody tr[data-idx="0"] .ii-existing samp').textContent.replace(/[\s-]/g, ''));
  await page.evaluate(() => document.getElementById('ii-bulk-toggle').click());
  await page.fill('#ii-bulk-text', [`${GOOD}=USAAA2600001`, `${WRONG}=USAAA2600001`, `${HAS}=${onTrack}`, `${HAS}=USAAA2600002`].join('\n'));
  await page.click('#ii-bulk-apply');
  const rows = await until(() => page.evaluate(() => [...document.querySelectorAll('#ii-recs .ii-rec')].map(r => ({
    isrc: r.querySelector('.ii-rec-isrc').textContent, rid: r.querySelector('.ii-rec-meta a').href.split('/').pop(), on: r.querySelector('input').checked, off: r.querySelector('input').disabled, chk: r.querySelector('.ii-rec-chk').textContent,
  }))), rs => rs.length === 4 && rs.every(r => !/reading/.test(r.chk)), { timeout: 60000 });
  const twice = rows.filter(r => r.isrc === 'USAAA2600001');
  check(twice.length === 2 && twice.every(r => r.off && !r.on && /also pasted for another recording/.test(r.chk)), `one ISRC pasted for two recordings: neither can be selected (${JSON.stringify(twice)})`);
  const track = rows.find(r => r.isrc === onTrack) || {};
  check(track.off && !track.on && /on track 1 of this release/.test(track.chk), `an ISRC a track of the release has: can't be selected (${JSON.stringify(track)})`);
  const free = rows.find(r => r.isrc === 'USAAA2600002') || {};
  check(free.on && !free.off, `the recording's other ISRC is still selected (${JSON.stringify(free)})`);
  const btn = await page.locator('#ii-submit').textContent();
  check(/\(1 ISRC\)/.test(btn), `Submit counts only that one (${btn})`);
});
