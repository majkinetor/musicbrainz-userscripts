// (majkinetor): a click on a row's head line opens or closes it, as its ▸ does;
// a right-click there opens every row, or closes them all when all are open.
import { readFile } from 'node:fs/promises';
import { test, check, requireLogin, sourceOf, idle, mbNoise } from '../../../dev/test/harness.mjs';

test.use({ gm: false });

test('row click expands, right-click expands all', { tag: ['@sandbox', '@login'] }, async ({ context, page }) => {
  const code = await readFile(sourceOf('falcon'), 'utf8');
  await context.addInitScript(() => {
    const store = new Map();
    window.GM_getValue = (k, d) => store.has(k) ? store.get(k) : d;
    window.GM_setValue = (k, v) => store.set(k, v);
    window.GM_deleteValue = k => store.delete(k);
    window.GM_info = { script: { name: 'Falcon', version: 't' } };
  });
  const errs = []; page.on('pageerror', e => { if (!mbNoise(e.message)) errs.push(e.message); });
  await page.goto('https://test.musicbrainz.org/', { waitUntil: 'load' });
  await requireLogin(page);
  await idle(page);
  await page.addScriptTag({ content: code });
  await page.waitForFunction(() => !!window.__falconTest, { timeout: 5000 });
  await page.click('#falcon-launcher');
  await page.waitForSelector('#falcon-panel', { timeout: 5000 });
  await page.evaluate(() => window.__falconTest.setQueue(['a', 'b', 'c'].map((id, n) => (
    { id, entityType: 'artist', mbid: 'd31f76d2-1d8e-4271-8027-148f375979d7', urls: [{ url: 'https://myspace.com/rc' + n, linkTypeId: null }], name: null, urlResults: null, status: 'queued', error: '' }))));
  const open = () => page.evaluate(() => [...window.__falconTest.getExpandedIds()].sort().join(''));

  await page.click('.falcon-row-head[data-id="b"] .falcon-row-status');
  check(await open() === 'b', `a click on the row opens it (got "${await open()}")`);
  await page.click('.falcon-row-head[data-id="b"] .falcon-row-status');
  check(await open() === '', `a second click closes it (got "${await open()}")`);

  await page.click('.falcon-row-head[data-id="a"] .falcon-row-check');
  check(await open() === '', `the checkbox does not open the row (got "${await open()}")`);

  await page.click('.falcon-row-head[data-id="c"] .falcon-row-status', { button: 'right' });
  check(await open() === 'abc', `a right-click opens every row (got "${await open()}")`);
  await page.click('.falcon-row-head[data-id="c"] .falcon-row-status', { button: 'right' });
  check(await open() === '', `a second right-click closes them all (got "${await open()}")`);

  check(errs.length === 0, `no page errors (${errs.join(' | ')})`);
});
