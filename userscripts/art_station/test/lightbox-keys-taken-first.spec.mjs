// The full view's keys reached Event Horizon's player first: its Left/Right seek 5 s
// unless a listener before it took the key, and its listener could run before Art
// Station's. Now the full view takes its keys in the capture phase.
//
// test.musicbrainz.org, read-only: a document listener registered before Art Station
// stands in for Event Horizon's and must see Left, Right and P already taken.
import { test, check, frames } from '../../../dev/test/harness.mjs';
import { openArtStation } from './as.mjs';

test.use({ gm: { name: 'Art Station' } });

test("the full view takes its keys before another script's listener", { tag: ['@sandbox', '@web'] }, async ({ page, inject }) => {
  await openArtStation(page, inject, {
    before: () => page.evaluate(() => {
      window.__seen = [];
      document.addEventListener('keydown', e => { window.__seen.push(e.key + ':' + e.defaultPrevented); });
    }),
  });
  const opened = await page.evaluate(() => { const th = document.querySelector('.as-thumb'); if (!th) return false; th.click(); return !!document.getElementById('as-lb'); });
  check(opened, 'the full view opens from a cover');
  await frames(page);
  for (const k of ['ArrowRight', 'ArrowLeft', 'p', 'p']) await page.keyboard.press(k);
  const seen = await page.evaluate(() => window.__seen);
  check(seen.length >= 4, `the early listener heard the keys (${seen.join(', ')})`);
  for (const s of seen) check(s.endsWith(':true'), `${s.split(':')[0]} was taken before the early listener ran`);
  await page.keyboard.press('Escape');
  await frames(page);
  check(await page.evaluate(() => { const o = document.getElementById('as-lb'); return !o || o.style.display === 'none'; }), 'Esc still closes the full view');
  await page.evaluate(() => { window.__seen = []; });
  await page.keyboard.press('ArrowRight');
  const after = await page.evaluate(() => window.__seen);
  check(after.length === 1, 'the listener hears a key after the full view closes');
});
