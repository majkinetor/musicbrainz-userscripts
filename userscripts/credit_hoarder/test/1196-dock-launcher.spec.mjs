// #1196 (from #1193, majkinetor): "CH can get better visual feedback by showing counter of recognized sources or
// nothing, so you know it did something on the page". Credit Hoarder has a launcher in the corner dock
// that counts the sources it can import from, 0 included, with a card naming them. A release with
// nothing to import used to show nothing at all, which looked the same as Credit Hoarder not running.
//
// The launcher folds into String Theory's dock, which shows when String Theory marks the page (data-mbu-st). With the HUD
// (the default) it is in the dock only where Event Horizon hosts it (data-mbu-dock, #1200); the test marks both as they would.
// test.musicbrainz.org, read-only.
import { test, check, requireLogin, SANDBOX, idle, until } from '../../../dev/test/harness.mjs';

const GM_INFO = "window.GM_info = window.GM_info || { script: { name: 'CH (test)', version: 'test' }, scriptHandler: 'Playwright', version: 'test' };\n";
const NO_LINKS = `${SANDBOX}/release/3a37a35f-1e06-457f-9b2a-46155c5c03ce/edit-relationships`;       // no url relationships
const NIGHT_ILLUSION = `${SANDBOX}/release/fdb4fbd8-fcc9-4469-b3a4-a91c1975dde5/edit-relationships`; // one Discogs link
test.use({ gm: false });

async function open(page, inject, url) {
  for (let a = 1; ; a++) {
    try { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); break; }
    catch (e) { if (a >= 3) throw e; await page.waitForTimeout(4000); }
  }
  await requireLogin(page);
  await idle(page);
  await page.evaluate(() => { document.documentElement.setAttribute('data-mbu-st', 'test'); document.documentElement.setAttribute('data-mbu-dock', ''); });
  await inject('credit_hoarder', { transform: code => GM_INFO + code });
}
const dock = page => page.evaluate(() => { const d = document.getElementById('ch-dock'); return d && { status: d.dataset.mbCornerStatus || '', label: d.dataset.mbCornerLabel }; });
const card = async page => {
  if (!await page.evaluate(() => document.documentElement.hasAttribute('data-mbu-dock-open'))) await page.locator('#mbu-dock').click();   // unroll the dock
  await page.locator('#ch-dock').hover();
  return until(() => page.locator('#mbu-tip').textContent().catch(() => ''), t => /Credit Hoarder/.test(t), { timeout: 5000 });
};

test('a release with nothing to import: the launcher counts 0 and its card says why', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await open(page, inject, NO_LINKS);
  const d = await until(() => dock(page), x => !!x, { timeout: 40000 });
  check(d && d.label === 'Credit Hoarder', 'the launcher is in the dock');
  check(d && d.status === '0', `it counts 0 sources (${JSON.stringify(d)})`);
  check(await page.locator('.discogs-bar').count() === 0, 'no toolbar');
  const t = await card(page);
  check(/nothing to import/.test(t) && /The release has no links/.test(t) && /Discogs/.test(t), `the card says why (${JSON.stringify(t)})`);
  check(await page.locator('#mbu-tip .mbu-tip-mouse').count() >= 1, 'the click is a mouse row, not text');
  await page.locator('#ch-dock').screenshot({ path: test.info().outputPath('dock-0.png') }).catch(() => {});
});

test('a release with a source: the launcher counts it, a click brings the toolbar into view', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await open(page, inject, NIGHT_ILLUSION);
  check(await page.waitForSelector('.discogs-bar', { timeout: 40000 }).then(() => true).catch(() => false), 'the toolbar mounts');
  const d = await until(() => dock(page), x => x && +x.status >= 1, { timeout: 10000 });
  const icons = await page.locator('.discogs-src-icons .discogs-src-ico:not(.discogs-src-all)').count();
  check(d && +d.status === icons, `the count is the toolbar's sources (${d && d.status} = ${icons})`);
  const t = await card(page);
  check(await page.locator('#mbu-tip .mbu-tip-mouse').count() >= 1, 'the click is a mouse row, not text');
  check(/Discogs/.test(t) && /to import from/.test(t), `the card names them (${JSON.stringify(t)})`);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.locator('#ch-dock').click();
  const inView = await until(() => page.locator('.discogs-bar').evaluate(b => { const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }), v => v, { timeout: 3000 });
  check(inView, 'the click scrolls the toolbar into view');
});
