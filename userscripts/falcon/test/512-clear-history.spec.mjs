// #512 follow-up (majkinetor): "Lets add an option in the log view to clear
// all historic logs (next to the combo)." A new button beside
// #falcon-log-history deletes every OTHER persisted session — the live one
// keeps its own pre-existing "Clear" button, untouched here.
import { readFile } from 'node:fs/promises';
import { test, check, requireLogin, sourceOf, frames, mbNoise } from '../../../dev/test/harness.mjs';

// the script brings its own GM stand-ins, as it did before the harness
test.use({ gm: false });

test("#512: clear history", { tag: ['@sandbox', '@login'] }, async ({ context, page }) => {
  const code = await readFile(sourceOf('falcon'), 'utf8');

  const ck = check;

  await context.addInitScript(() => {
    const store = new Map();
    window.GM_getValue = (k, d) => store.has(k) ? store.get(k) : d;
    window.GM_setValue = (k, v) => store.set(k, v);
    window.GM_deleteValue = k => store.delete(k);
    window.GM_info = { script: { name: 'Falcon', version: 't' } };
  });
  const errs = []; 
  page.on('pageerror', e => { if (!mbNoise(e.message)) errs.push(e.message); });
  await page.goto('https://test.musicbrainz.org/', { waitUntil: 'load' });
  await page.evaluate(async () => { localStorage.clear(); await new Promise(r => { const q = indexedDB.deleteDatabase('mbu-log'); q.onsuccess = q.onerror = q.onblocked = r; }); });
  await page.addScriptTag({ content: code });
  await page.waitForFunction(() => !!window.__falconTest, { timeout: 5000 });
  await page.click('#falcon-launcher');
  await page.waitForSelector('#falcon-panel', { timeout: 5000 });

  // seed a live session plus a couple of historic ones directly in storage.
  await page.evaluate(() => {
    const sid = window.__falconTest.getSessionId();
    window.__falconTest.Log.store.set('falcon:session:' + sid, JSON.stringify(['[10:00:00] INFO  === session ' + sid + ' started (live) ===', '[10:00:05] INFO  starting 1 worker(s) for 1 queued item(s)']));
    window.__falconTest.Log.store.set('falcon:session:20260101100000-1', JSON.stringify(['[10:00:00] INFO  === session 20260101100000-1 started ===', '[10:00:05] INFO  starting 2 worker(s) for 3 queued item(s)']));
    window.__falconTest.Log.store.set('falcon:session:20260102110000-1', JSON.stringify(['[11:00:00] INFO  === session 20260102110000-1 started ===', '[11:00:05] INFO  starting 4 worker(s) for 5 queued item(s)']));
  });

  // open the Log tab, which refreshes the viewer's session list
  await page.click('#falcon-tab-log');
  await frames(page);

  // #705: the shared log viewer's session list and Clear history
  const SEL = '#falcon-body-log .mbu-log-ses', HCLEAR = '#falcon-body-log .mbu-logpop-hclear';
  const before = await page.evaluate(([s, h]) => ({
    options: [...document.querySelector(s).options].map(o => o.value),
    btnDisabled: document.querySelector(h).disabled,
  }), [SEL, HCLEAR]);
  console.log('before clear:', JSON.stringify(before));
  ck(before.options.filter(Boolean).length === 2, `both historic sessions show up in the combo (got ${JSON.stringify(before.options)})`);
  ck(before.btnDisabled === false, 'the clear-history button is enabled when there IS history');

  // view one of the historic sessions first, to confirm clearing snaps back to "live".
  await page.selectOption(SEL, '20260101100000-1');
  await page.click(HCLEAR);
  await frames(page);

  const after = await page.evaluate(([sid, s, h]) => ({
    options: [...document.querySelector(s).options].map(o => o.value),
    btnDisabled: document.querySelector(h).disabled,
    viewing: document.querySelector(s).value || null,
    liveStillThere: window.__falconTest.Log.store.get('falcon:session:' + sid) !== null,
    histA: window.__falconTest.Log.store.get('falcon:session:20260101100000-1'),
    histB: window.__falconTest.Log.store.get('falcon:session:20260102110000-1'),
  }), [await page.evaluate(() => window.__falconTest.getSessionId()), SEL, HCLEAR]);
  console.log('after clear:', JSON.stringify(after));
  ck(after.options.length === 1 && after.options[0] === '', `only "Current session" remains in the combo (got ${JSON.stringify(after.options)})`);
  ck(after.btnDisabled === true, 'the button disables itself once there is nothing left to clear');
  ck(after.viewing === null, 'viewing snaps back to the live session, not a now-deleted one');
  ck(after.liveStillThere, 'the LIVE session survives — this only clears history');
  ck(after.histA === null && after.histB === null, 'both historic sessions were deleted');

  ck(errs.length === 0, 'no page errors: ' + JSON.stringify(errs.slice(0, 3)));
});
