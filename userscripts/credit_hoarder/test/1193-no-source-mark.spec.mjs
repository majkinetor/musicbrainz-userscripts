// #1193 (majkinetor): "CH can get better visual feedback by showing counter of recognized sources or
// nothing, so you know it did something on the page". A release with nothing to import got no toolbar,
// which looked the same as Credit Hoarder not running. It now gets the ant, dimmed, with a 0, and a
// tip saying why.
//
// test.musicbrainz.org, read-only.
import { test, check, requireLogin, SANDBOX, idle } from '../../../dev/test/harness.mjs';

const GM_INFO = "window.GM_info = window.GM_info || { script: { name: 'CH (test)', version: 'test' }, scriptHandler: 'Playwright', version: 'test' };\n";
const NO_LINKS = `${SANDBOX}/release/3a37a35f-1e06-457f-9b2a-46155c5c03ce/edit-relationships`;   // no url relationships
test.use({ gm: false });

test('a release with nothing to import shows the ant with a 0 and says why', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  for (let a = 1; ; a++) {
    try { await page.goto(NO_LINKS, { waitUntil: 'domcontentloaded', timeout: 60000 }); break; }
    catch (e) { if (a >= 3) throw e; await page.waitForTimeout(4000); }
  }
  await requireLogin(page);
  await idle(page);
  await inject('credit_hoarder', { transform: code => GM_INFO + code });
  const shown = await page.waitForSelector('#content > .ch-none', { timeout: 40000 }).then(() => true).catch(() => false);
  check(shown, 'the no-source mark shows under the tabs');
  check(await page.locator('.discogs-bar').count() === 0, 'no toolbar');
  check((await page.locator('.ch-none .ch-none-n').textContent()) === '0', 'it counts 0 sources');
  const tip = await page.locator('.ch-none').getAttribute('data-tip');
  check(/^Credit Hoarder: no source to import credits from\n/.test(tip), `the tip leads with why (${JSON.stringify(tip)})`);
  check(tip.includes('The release has no links') && tip.includes('Discogs'), 'the tip says what the release links to and what Credit Hoarder reads');
  await page.locator('#content > .ch-none').screenshot({ path: test.info().outputPath('mark.png') }).catch(() => {});
});
