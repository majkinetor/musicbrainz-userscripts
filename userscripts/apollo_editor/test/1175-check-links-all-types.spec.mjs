// #1175 (hasezoey): "Check links" marked only one of a dead link's relationship types
// as ended — on an Apple Music link with "purchase for download" and "streaming page",
// the first stayed open and only "streaming page" was ended. The ended box was ticked
// after fixed waits; the first dialog after a page load came up later than that.
//
// A new release's editor (never submitted) seeded with one dead Apple Music link under
// both types; the check goes out from Node, as a manager's would.
import { test, check } from '../../../dev/test/harness.mjs';
import { openApollo, apolloGm } from './ap.mjs';

test.use({ gm: apolloGm(null, { xhr: 'node' }) });
const DEAD = 'https://music.apple.com/us/album/x/1175000000001';

test('every type of a dead link is marked ended', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { seed: {
    name: 'Check links 1175', 'artist_credit.names.0.name': 'Various Artists', 'mediums.0.format': 'Digital Media', 'mediums.0.track.0.name': 'One',
    'urls.0.url': DEAD, 'urls.0.link_type': '74', 'urls.1.url': DEAD, 'urls.1.link_type': '980',
  } });
  await page.waitForFunction(() => document.querySelectorAll('#external-links-editor tr.relationship-item').length >= 2, null, { timeout: 30000 });
  await page.evaluate(() => { const b = document.getElementById('tc-ri-toolbar'); if (b) b.style.display = ''; });
  // a slow machine: the dialogs come up later than the old fixed waits, as the first one after a page load did
  await (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 6 });
  await page.locator('#tc-ri-check').click();
  await page.waitForFunction(() => /dead link|all \d+ OK|no links/.test((document.getElementById('tc-ri-check-status') || {}).textContent || ''), null, { timeout: 60000 });
  const rels = await page.evaluate(() => [...document.querySelectorAll('#external-links-editor tr.relationship-item')].map(r => r.textContent.replace(/\s+/g, ' ').trim()));
  const ended = rels.filter(t => t.includes('( – ????)'));   // MB writes an ended relationship with no dates as "( – ????)"
  check(rels.length === 2, `the link has its two types (${JSON.stringify(rels)})`);
  check(ended.length === 2, `both are marked ended, not only one (${JSON.stringify(rels)})`);
});
