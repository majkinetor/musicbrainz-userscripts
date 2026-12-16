import { test, check, until, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon' } });

// #1214: a recording's releases show the track each release has it as, and its length, read from MusicBrainz's own table
test('recording releases show the track title and length', { tag: '@prod' }, async ({ page, inject }, testInfo) => {
  await page.goto('https://musicbrainz.org/recording/e4300f05-12d2-460f-b242-41436ee5cb18');
  await inject('event_horizon');
  const heads = await until(() => page.evaluate(() => [...document.querySelectorAll('#s-ed thead th, .ed-t thead th')].map(t => t.textContent.trim())), h => h.some(x => /^Track/.test(x)), 30000);
  check(heads.some(x => /^Track/.test(x)) && heads.some(x => /^Length/.test(x)), 'Track and Length columns: ' + heads.join(' | '));
  const cells = await page.evaluate(() => { const t = document.querySelector('.ed-t'); const hs = [...t.querySelectorAll('thead th')]; const i = hs.findIndex(h => /^Track/.test(h.textContent.trim())); return [...t.querySelectorAll('tbody tr.ed-r')].slice(0, 12).map(r => r.cells[i] && r.cells[i].textContent.trim()); });
  check(cells.some(c => /2026 mix/.test(c || '')), 'a track title says (2026 mix): ' + JSON.stringify(cells));
  await attachShot(testInfo, page, 'recording');
  console.log(JSON.stringify(cells));
});

// past MusicBrainz's 100 on the page, a loaded release has its track from the recording's next page
test('releases past the first 100 get their track too', { tag: '@prod' }, async ({ page, inject }) => {
  await page.goto('https://musicbrainz.org/recording/b1a9c0e9-d987-4042-ae91-78d6a3267d69');
  await inject('event_horizon');
  const col = () => page.evaluate(() => { const t = document.querySelector('.ed-t'); if (!t) return { n: 0, filled: 0 }; const i = [...t.querySelectorAll('thead th')].findIndex(h => /^Track/.test(h.textContent.trim())); const rs = [...t.querySelectorAll('tbody tr.ed-r')]; return { n: rs.length, filled: rs.filter(r => r.cells[i] && r.cells[i].textContent.trim()).length }; });
  await until(col, v => v.n >= 100, 30000);
  await page.locator('#s-ed button[data-lmgo]').first().click();
  const v = await until(col, v => v.n > 100 && v.filled === v.n, 45000);
  check(v.n > 100 && v.filled === v.n, 'every loaded release has its track: ' + JSON.stringify(v));
});
