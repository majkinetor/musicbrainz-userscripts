// Scribe's window opens again where it was closed, at the size it was resized to.
import { test, check } from '../../../dev/test/harness.mjs';
import { openApollo, apolloGm } from './ap.mjs';

test.use({ gm: apolloGm({ autoMatch: false }) });
const REL = '51bdb849-5dfc-40c0-9fcb-f49fe7395cc7';

const box = page => page.evaluate(() => { const r = document.getElementById('tc-sbpop').getBoundingClientRect();
  return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; });
const open = async page => { await page.evaluate(() => window.__apolloEditor.openScribe()); await page.waitForSelector('#tc-sbpop .tc-sb-row, #tc-sbpop .tc-sb-none'); };

test('Scribe tool: the window keeps its size and place after a close', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await page.setViewportSize({ width: 1400, height: 900 });
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  await open(page);
  if (await page.evaluate(() => document.getElementById('tc-sbpop').classList.contains('tc-sb-full'))) await page.click('#tc-sbpop .tc-sb-fs');
  // a resize (the CSS handle sets the inline size) and a drag
  await page.evaluate(() => { const p = document.getElementById('tc-sbpop'); p.style.width = '1100px'; p.style.height = '560px'; p.style.left = '120px'; p.style.top = '90px'; });
  const want = await box(page);
  await page.click('#tc-sbpop .tc-lp-x');
  await open(page);
  const got = await box(page);
  check(JSON.stringify(got) === JSON.stringify(want), `the window opens as it was closed (${JSON.stringify(got)} vs ${JSON.stringify(want)})`);
  // maximized and closed: the restored size is still the one kept
  await page.click('#tc-sbpop .tc-sb-fs');
  await page.click('#tc-sbpop .tc-lp-x');
  await open(page);
  await page.click('#tc-sbpop .tc-sb-fs');
  const back = await box(page);
  check(JSON.stringify(back) === JSON.stringify(want), `restored from maximized, the window has the kept size (${JSON.stringify(back)})`);
  await page.click('#tc-sbpop .tc-lp-x');
});
