// #1225: the Barcode field's none box, ticked on a selected release, ticks it on every selected
// release; unticked, it empties only those marked none, never a barcode typed in. An unselected
// row switches alone. Read only: the queue is seeded through the test hook, nothing is started.
import { readFile } from 'node:fs/promises';
import { test, check, sourceOf, idle, frames } from '../../../dev/test/harness.mjs';

test.use({ gm: false });

test('#1225: the none box switches every selected release', { tag: ['@sandbox'] }, async ({ context, page }) => {
  const code = await readFile(sourceOf('falcon'), 'utf8');
  await context.addInitScript(() => {
    const store = new Map();
    window.GM_getValue = (k, d) => store.has(k) ? store.get(k) : d;
    window.GM_setValue = (k, v) => store.set(k, v);
    window.GM_deleteValue = k => store.delete(k);
    window.GM_info = { script: { name: 'Falcon', version: 't' } };
  });
  await page.setViewportSize({ width: 1100, height: 900 });
  await page.goto('https://test.musicbrainz.org/', { waitUntil: 'load' });
  await idle(page);
  await page.addScriptTag({ content: code });
  await page.waitForFunction(() => !!window.__falconTest, { timeout: 10000 });
  const base = { entityType: 'release', urls: [], note: '', disambiguation: '', rename: '', isrcs: [], video: false, aliases: [], cover: [], coverExistingCount: null, urlResults: null, status: 'queued', error: '', barcode: '' };
  await page.evaluate(base => {
    document.getElementById('falcon-launcher')?.click();
    const T = window.__falconTest;
    T.setQueue([
      { ...base, id: 'a', mbid: '00000000-0000-0000-0000-0000000000a1', name: 'A' },
      { ...base, id: 'b', mbid: '00000000-0000-0000-0000-0000000000b1', name: 'B', barcode: '5099902940729' },
      { ...base, id: 'c', mbid: '00000000-0000-0000-0000-0000000000c1', name: 'C' },
      { ...base, id: 'd', mbid: '00000000-0000-0000-0000-0000000000d1', name: 'D' },
    ]);
    ['a', 'b', 'c'].forEach(i => T.getSelectedIds().add(i));
    ['a', 'd'].forEach(i => T.getExpandedIds().add(i));
    T.setQueue(T.getQueue());
  }, base);
  await frames(page);
  const bcs = () => page.evaluate(() => window.__falconTest.getQueue().map(i => i.barcode).join(','));
  await page.locator('.falcon-nobc-input[data-id="a"]').check(); await frames(page);
  let v = await bcs();
  check(v === 'none,none,none,', `ticked on a selected row: every selected release (${v})`);
  await page.evaluate(() => { const q = window.__falconTest.getQueue(); q[1].barcode = '5099902940729'; window.__falconTest.setQueue(q); });
  await frames(page);
  await page.locator('.falcon-nobc-input[data-id="a"]').uncheck(); await frames(page);
  v = await bcs();
  check(v === ',5099902940729,,', `unticked: those marked none are emptied, a typed barcode kept (${v})`);
  await page.locator('.falcon-nobc-input[data-id="d"]').check(); await frames(page);
  v = await bcs();
  check(v === ',5099902940729,,none', `an unselected row switches alone (${v})`);
});

test('#1225: a collapsed row says "no barcode"', { tag: ['@sandbox'] }, async ({ context, page }) => {
  const code = await readFile(sourceOf('falcon'), 'utf8');
  await context.addInitScript(() => {
    const store = new Map();
    window.GM_getValue = (k, d) => store.has(k) ? store.get(k) : d;
    window.GM_setValue = (k, v) => store.set(k, v);
    window.GM_deleteValue = k => store.delete(k);
    window.GM_info = { script: { name: 'Falcon', version: 't' } };
  });
  await page.goto('https://test.musicbrainz.org/', { waitUntil: 'load' });
  await idle(page);
  await page.addScriptTag({ content: code });
  await page.waitForFunction(() => !!window.__falconTest, { timeout: 10000 });
  await page.evaluate(() => {
    document.getElementById('falcon-launcher')?.click();
    const base = { entityType: 'release', urls: [], note: '', disambiguation: '', rename: '', isrcs: [], video: false, aliases: [], cover: [], coverExistingCount: null, urlResults: null, status: 'queued', error: '' };
    window.__falconTest.setQueue([
      { ...base, id: 'a', mbid: '00000000-0000-0000-0000-0000000000a1', name: 'A', barcode: 'none' },
      { ...base, id: 'b', mbid: '00000000-0000-0000-0000-0000000000b1', name: 'B', barcode: '5099902940729' },
    ]);
  });
  await frames(page);
  const sum = id => page.locator(`.falcon-row-head[data-id="${id}"]`).innerText();
  const a = await sum('a'), b = await sum('b');
  check(/no barcode/.test(a), `a row marked none says so (${JSON.stringify(a)})`);
  check(/\bbarcode\b/.test(b) && !/no barcode/.test(b), `a row with a barcode says barcode (${JSON.stringify(b)})`);
});
