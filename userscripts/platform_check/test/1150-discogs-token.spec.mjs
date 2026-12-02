// #1150: Discogs' API answers nothing without a token since 2026-12. Authentication's Discogs card
// keeps a personal token only when Discogs accepts it, shares it with every script as the shared
// setting discogsToken, and Remove goes back to the built-in token (mbuDiscogsHeaders).
//
// test.musicbrainz.org, and api.discogs.com live (the save checks the token against /oauth/identity).
import { test, check, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Platform Check' } });

test('Discogs token: a rejected one is not kept, an accepted one is shared, Remove clears it', { tag: ['@sandbox', '@web'] }, async ({ page, inject }, testInfo) => {
  await page.goto('https://test.musicbrainz.org/release/ec116461-5b0d-4c98-bb44-a4de5de63076', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => localStorage.removeItem('mbu.discogsToken'));
  await inject('platform_check');
  await page.click('#mb-token-setup-btn');
  await page.click('#mb-view-auth');
  const status = () => page.textContent('#mb-dg-status');
  const settled = () => page.waitForFunction(() => !/checking/.test(document.getElementById('mb-dg-status').textContent), null, { timeout: 20000 });
  const stored = () => page.evaluate(() => localStorage.getItem('mbu.discogsToken'));

  check(await page.isVisible('#mb-dg-form') && await status() === 'built-in token', `without one, the built-in token (${await status()})`);
  check(/ of 3 ›$/.test(await page.textContent('#mb-auth-badge')), 'Logins counts three accounts');

  await page.fill('#mb-dg-token', 'not-a-token');
  await page.click('#mb-dg-save');
  await settled();
  check(await stored() === null && await page.isVisible('#mb-dg-form'), `a token Discogs rejects is not kept (${await status()})`);

  // the suite's built-in token stands in for a personal one: Discogs accepts it
  const tok = await page.evaluate(() => MBU_DISCOGS_TOKEN).catch(() => 'gYAnSAmIoXiHezHBmHoqcBCuJRyQLJBYSjurbGTZ');
  await page.fill('#mb-dg-token', tok);
  await page.click('#mb-dg-save');
  await settled();
  check(await stored() === JSON.stringify(tok) && /^saved/.test(await status()) && await page.isVisible('#mb-dg-remove'), `an accepted token is kept for every script (${await status()})`);
  await attachShot(testInfo, page.locator('#mb-provider-modal-card'), 'discogs-saved');

  await page.click('#mb-dg-remove');
  check(await stored() === null && await page.isVisible('#mb-dg-form'), `Remove clears it (${await status()})`);
});
