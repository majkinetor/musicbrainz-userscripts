// #1225: a release item can say it has no barcode: the row's "none" box (or `none` typed, or
// "barcode": "none" in JSON), and Falcon ticks "This release does not have a barcode". A REAL run
// on test.musicbrainz: a pristine release (barcode unknown) is marked as having none, the edit is
// accepted, and the release is read back (ws/2 barcode ""). Run again, it is unchanged: no edit.
// Sandbox only: it refuses to run against any host but test.musicbrainz.org.
import { readFile } from 'node:fs/promises';
import { test, check, requireLogin, sourceOf, idle, frames, mbNoise, pristine } from '../../../dev/test/harness.mjs';

test.use({ gm: false });

const HOST = 'https://test.musicbrainz.org';

test('#1225: Falcon marks a release as having no barcode', { tag: ['@sandbox', '@login', '@env'] }, async ({ context, page }) => {
  test.setTimeout(600_000);
  if (!/test\.musicbrainz\.org$/.test(new URL(HOST).hostname)) throw new Error('sandbox only');
  const code = await readFile(sourceOf('falcon'), 'utf8');
  const { mbid: RELEASE } = await pristine(page, 'release');
  const goto = async (p, url) => { for (let a = 1; ; a++) { try { await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); return; } catch (e) { if (a >= 3) throw e; await p.waitForTimeout(5000); } } };
  const barcode = () => page.evaluate(async r => {
    for (let a = 0; ; a++) {
      const j = await fetch(`/ws/2/release/${r}?fmt=json`, { cache: 'no-store' }).then(x => x.json()).catch(() => ({}));
      if (j.id === r) return j.barcode;
      if (a >= 10) throw new Error('the web service gave no release: ' + JSON.stringify(j).slice(0, 200));
      await new Promise(res => setTimeout(res, 2000));
    }
  }, RELEASE);
  const acceptOpen = async (expect = false) => {
    let hrefs = [];
    for (let a = 0; a < (expect ? 12 : 1); a++) {
      if (a) await page.waitForTimeout(5000);
      await goto(page, `${HOST}/release/${RELEASE}/open_edits`);
      hrefs = await page.locator('a[href*="/accept-edit/"]').evaluateAll(as => [...new Set(as.map(a => a.href))]);
      if (hrefs.length) break;
    }
    for (const h of hrefs) await goto(page, h);
    return hrefs.length;
  };

  await goto(page, `${HOST}/release/${RELEASE}`);
  await requireLogin(page);
  await acceptOpen();
  const start = await barcode();
  console.log('barcode before Falcon: ' + JSON.stringify(start));
  check(start == null, `the release starts with no barcode known (${JSON.stringify(start)})`);

  const run = async (note, viaBox) => {
    const p = await context.newPage();
    await p.addInitScript(() => {
      const s = new Map();
      window.GM_getValue = (k, d) => s.has(k) ? s.get(k) : d;
      window.GM_setValue = (k, v) => s.set(k, v);
      window.GM_deleteValue = k => s.delete(k);
      window.GM_info = { script: { name: 'Falcon', version: 't' } };
    });
    const errs = []; p.on('pageerror', e => { if (!mbNoise(e.message)) errs.push(e.message); });
    await goto(p, `${HOST}/release/${RELEASE}`);
    await idle(p);
    await p.addScriptTag({ content: code });
    await idle(p);
    await p.click('#falcon-launcher');
    await p.waitForSelector('#falcon-panel', { timeout: 15000 });
    await frames(p);
    await p.evaluate(([mbid, note]) => {
      window.__falconTest.setQueue([{ id: 'n0', entityType: 'release', mbid, urls: [], note, disambiguation: '', rename: '', barcode: '',
        isrcs: [], cover: [], coverExistingCount: null, name: null, urlResults: null, status: 'queued', error: '' }]);
      window.__falconTest.getExpandedIds().add('n0');
      window.__falconTest.setQueue(window.__falconTest.getQueue());
    }, [RELEASE, note]);
    await frames(p);
    if (viaBox) {
      // the row's none box: the field empties and is disabled
      await p.locator('.falcon-nobc-input[data-id="n0"]').check();
      await frames(p);
      const ui = await p.evaluate(() => ({ it: window.__falconTest.getQueue()[0].barcode, dis: document.querySelector('.falcon-barcode-input[data-id="n0"]').disabled, ph: document.querySelector('.falcon-barcode-input[data-id="n0"]').placeholder }));
      check(ui.it === 'none' && ui.dis && ui.ph === 'no barcode', `the none box marks the row (${JSON.stringify(ui)})`);
      await p.locator('.falcon-form:has([data-id="n0"])').first().screenshot({ path: 'test-results/falcon-1225-no-barcode.png' });
    } else {
      // `none` typed in the field does the same
      const inp = p.locator('.falcon-barcode-input[data-id="n0"]');
      await inp.fill('None'); await inp.press('Tab'); await frames(p);
      const it = await p.evaluate(() => window.__falconTest.getQueue()[0].barcode);
      check(it === 'none', `typing none marks the row (${it})`);
    }
    await p.evaluate(() => window.__falconTest.start());
    await p.waitForFunction(() => window.__falconTest.getQueue().every(i => i.status !== 'queued' && i.status !== 'active'), null, { timeout: 240000 }).catch(() => {});
    const out = await p.evaluate(() => window.__falconTest.getQueue().map(i => ({ s: i.status, e: i.error })));
    const log = (await p.evaluate(() => window.__falconTest.getLog().map(String))).filter(l => /barcode|submit|commit|NOT/i.test(l));
    await p.close();
    return { out, log, errs };
  };

  const first = await run('Falcon #1225 proof: no barcode', true);
  console.log(JSON.stringify(first.out)); first.log.slice(-8).forEach(l => console.log('  ' + l));
  check(first.out[0].s === 'done', `Falcon reports the item done (${JSON.stringify(first.out[0])})`);
  const accepted = await acceptOpen(true);
  const after = await barcode();
  console.log(`accepted ${accepted} edit(s); barcode after Falcon: ${JSON.stringify(after)}`);
  check(after === '', `the release is marked as having no barcode (${JSON.stringify(after)})`);
  check(first.errs.length === 0, 'no page errors (' + first.errs.join(' | ') + ')');

  const second = await run('Falcon #1225 proof: must not submit', false);
  console.log(JSON.stringify(second.out)); second.log.slice(-4).forEach(l => console.log('  ' + l));
  check(second.out[0].s !== 'failed', `a release marked already is no failure (${JSON.stringify(second.out[0])})`);
  await page.waitForTimeout(10000);
  await goto(page, `${HOST}/release/${RELEASE}/open_edits`);
  check(!(await page.locator('a[href*="/accept-edit/"]').count()), 'and no edit was made');
});
