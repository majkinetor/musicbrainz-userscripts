// #1132: Bulk takes ISRCs for recordings of other releases (`<recording MBID>=ISRC`, or the exported
// JSON): each becomes a row of the table, below the release's own tracks and under its release, and
// the editor's Submit sends it with the release's own.
//
// test.musicbrainz.org: the recordings are the sandbox's own (read through ws/2's search); the
// submit is answered here so nothing is written.
import { test, check, answerGm, until } from '../../../dev/test/harness.mjs';
import { openScout } from './is.mjs';

const SITE = '@test.musicbrainz.org';
test.use({ gm: { name: 'ISRC Scout', values: { ['oauth_refresh_token' + SITE]: 'r', ['oauth_access_token' + SITE]: 'a', ['oauth_access_expiry' + SITE]: Date.now() + 864e5 } } });

const HAS = 'c04d833c-898e-481f-b239-59baddcad45b';      // "Yesterday", already has FXR022503542
const GOOD = 'dadbf3a7-4062-443e-b3e0-52c25a165f87';     // "Yesterday", 2:24
const WRONG = '3458aedf-0a0d-4882-b698-f7bba6dc63a4';    // "Yesterday"

const otherRows = page => page.evaluate(() => {
  const own = [...document.querySelectorAll('#ii-tbody tr[data-idx]')];
  return {
    heads: [...document.querySelectorAll('#ii-tbody .ii-medrow')].map(r => r.textContent),
    rows: own.filter(r => {
      let p = r.previousElementSibling; while (p && !p.classList.contains('ii-medrow')) p = p.previousElementSibling;
      return p && !!p.querySelector('.ii-med-x');
    }).map(r => ({ rid: r.querySelector('.ii-track-title a').href.split('/').pop(), title: r.querySelector('.ii-track-title').textContent, isrc: r.querySelector('.ii-input').value, cls: r.querySelector('.ii-input').className })),
  };
});

test('recordings of other releases become rows of the table and are submitted with the release', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  test.setTimeout(180000);
  let posted = null;
  answerGm(context, ({ url, method, data }) => {
    if (method === 'POST' && /\/ws\/2\/recording\/\?client=/.test(url)) { posted = String(data); return { status: 200, body: '<metadata/>', headers: 'content-type: application/xml' }; }
    return null;
  });
  await openScout(page, inject);
  const ownN = await page.locator('#ii-tbody tr[data-idx]').count();
  await page.evaluate(() => document.getElementById('ii-bulk-toggle').click());
  await page.fill('#ii-bulk-text', [
    `${HAS}=FXR022503542`,
    `https://test.musicbrainz.org/recording/${GOOD} GBAYE6500360`,
    `GBAYE6500999 | ${WRONG}`,
    '99=USABC1234567',
  ].join('\n'));
  await page.click('#ii-bulk-apply');
  const got = await until(() => otherRows(page), g => g.rows.length === 3, { timeout: 60000 });
  check(got.rows.length === 3, `three rows for the other releases' recordings (${JSON.stringify(got)})`);
  check(await page.locator('#ii-tbody tr[data-idx]').count() === ownN + 3, 'below the release\'s own tracks');
  check(got.heads.filter(h => /^Release:/.test(h)).length >= 2, `grouped under their release, and this release's own header names it too (${got.heads.join(' | ')})`);
  const by = rid => got.rows.find(r => r.rid === rid) || {};
  check(/Yesterday/.test(by(GOOD).title) && by(GOOD).isrc === 'GBAYE6500360', `the recording's title from MusicBrainz, the ISRC in its input (${JSON.stringify(by(GOOD))})`);
  const btn = () => page.locator('#ii-submit').textContent();
  check(/\(2 ISRCs\)/.test(await btn()), `Submit counts the two new ones, not the one the recording has (${await btn()})`);
  await page.click('#ii-submit');
  await until(() => posted, p => !!p, { timeout: 30000 });
  check(posted.includes(`<recording id="${GOOD}"><isrc-list><isrc id="GBAYE6500360"/></isrc-list>`), `the ISRC is sent for its recording (${posted})`);
  check(posted.includes(`<recording id="${WRONG}"><isrc-list><isrc id="GBAYE6500999"/>`), 'and the other');
  check(!posted.includes(HAS), 'nothing for the one already present');
  check(/recordings of other releases/.test(posted), 'the edit note says so');
});

test('an ISRC goes on one recording only', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  test.setTimeout(180000);
  await openScout(page, inject);
  const onTrack = await page.evaluate(() => document.querySelector('#ii-tbody tr[data-idx="0"] .ii-existing samp').textContent.replace(/[\s-]/g, ''));
  await page.evaluate(() => document.getElementById('ii-bulk-toggle').click());
  await page.fill('#ii-bulk-text', [`${GOOD}=USAAA2600001`, `${WRONG}=USAAA2600001`, `${HAS}=${onTrack}`, `${HAS}=USAAA2600002`].join('\n'));
  await page.click('#ii-bulk-apply');
  const got = await until(() => otherRows(page), g => g.rows.length === 4, { timeout: 60000 });
  const twice = got.rows.filter(r => r.isrc === 'USAAA2600001');
  check(twice.length === 2 && twice.every(r => /dupother/.test(r.cls)), `one ISRC pasted for two recordings: both marked duplicate (${JSON.stringify(twice)})`);
  const track = got.rows.find(r => r.isrc === onTrack) || {};
  check(/dupother/.test(track.cls), `an ISRC a track of the release has: marked duplicate (${JSON.stringify(track)})`);
  const btn = await page.locator('#ii-submit').textContent();
  check(/\(1 ISRC\)/.test(btn), `Submit counts only the free one (${btn})`);
});

test('releases and bare MBIDs pasted in Bulk or into the window add their tracks to the table', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  test.setTimeout(180000);
  await openScout(page, inject);
  // another release of the sandbox's: the first release of GOOD's that isn't this one
  const { rel, why } = await page.evaluate(async ([rid]) => {
    let d = {}, why = '';
    for (let i = 0; i < 8 && !d.releases; i++) {   // ws/2 answers a burst with 503
      if (i) await new Promise(r => setTimeout(r, 2500));
      try { const r = await fetch(`/ws/2/recording/${rid}?inc=releases&fmt=json`); const t = await r.text(); why = r.status + ' ' + t.slice(0, 80); d = JSON.parse(t); } catch { d = {}; }
    }
    return { rel: (d.releases || []).map(r => r.id).find(id => !location.pathname.includes(id)) || '', why };
  }, [GOOD]);
  check(!!rel, `the sandbox has another release to add (${why})`);
  const ownN = await page.locator('#ii-tbody tr[data-idx]').count();
  await page.evaluate(() => document.getElementById('ii-bulk-toggle').click());
  // a bare release MBID (found out on MusicBrainz) and a bare recording MBID without an ISRC
  await page.fill('#ii-bulk-text', [rel, WRONG].join('\n'));
  await page.click('#ii-bulk-apply');
  const busy = await until(() => page.evaluate(() => { const b = document.getElementById('ii-submit'); return { t: b.textContent, d: b.disabled }; }), b => /Loading/.test(b.t), { timeout: 15000 });
  check(/^Loading (release|\d+ recording)/.test(busy.t) && busy.d, `while they load, Submit says so and can't be clicked (${JSON.stringify(busy)})`);
  const got = await until(() => otherRows(page), g => g.rows.some(r => r.rid === WRONG) && g.heads.length >= 3, { timeout: 90000 });   // the recording comes first: a bare MBID is tried as a recording, then as a release
  check(got.rows.some(r => r.rid === WRONG && r.isrc === ''), `the bare recording is a row with an empty input (${JSON.stringify(got.rows.filter(r => r.rid === WRONG))})`);
  const relRows = await page.evaluate(id => document.querySelector(`#ii-tbody .ii-medrow a[href$="/release/${id}"]`)?.closest('tr').textContent || '', rel);
  check(/^Release:/.test(relRows), `the bare release MBID loads the release as a group (${relRows})`);
  const n1 = await page.locator('#ii-tbody tr[data-idx]').count();
  check(n1 > ownN + 1, `with its tracks (${n1 - ownN} rows added)`);
  // the same release again, pasted as a link into the window: skipped, nothing doubles
  await page.locator('#ii-modal .ii-zen').click();
  await page.evaluate(id => {
    const dt = new DataTransfer(); dt.setData('text/plain', `https://test.musicbrainz.org/release/${id}`);
    document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, rel);
  await page.waitForTimeout(3000);
  check(await page.locator('#ii-tbody tr[data-idx]').count() === n1, 'a release already in the table is not added twice');
  check(/^Submit/.test(await page.locator('#ii-submit').textContent()), 'and Submit is back once they are in');
  // a release's header collapses it; right-click collapses all, and again expands all
  const shown = () => page.locator('#ii-tbody tr[data-idx]:visible').count();
  const head = page.locator(`#ii-tbody tr.ii-relhead:has(a[href$="/release/${rel}"])`);
  await head.click({ position: { x: 5, y: 5 } });
  const after1 = await shown();
  check(after1 < n1 && after1 >= ownN, `clicking a release's header hides its rows (${after1} of ${n1} shown)`);
  await head.click({ button: 'right', position: { x: 5, y: 5 } });
  check(await shown() === 0, `right-click collapses every release, this one too (${await shown()} shown)`);
  await head.click({ button: 'right', position: { x: 5, y: 5 } });
  check(await shown() === n1, `right-click again expands them all (${await shown()} of ${n1})`);
});
