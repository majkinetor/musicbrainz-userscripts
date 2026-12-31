import { test, expect, attachShot, requireLogin } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon', persist: true } });

// A recording's Fingerprints is in its More menu and opens in the tab, its AcoustIDs read from AcoustID (answered here)
test('a recording\'s Fingerprints opens from More, in the tab and loaded', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  const mb = 'https://test.musicbrainz.org', on = '11111111-1111-4111-8111-111111111111', off = '00000000-0000-4000-8000-000000000000';
  await page.route('https://api.acoustid.org/**', r => r.fulfill({ json: { status: 'ok', tracks: [{ id: off, disabled: true }, { id: on }] }, headers: { 'access-control-allow-origin': '*' } }));
  await page.goto(`${mb}/release/fdb4fbd8-fcc9-4469-b3a4-a91c1975dde5`);
  await requireLogin(page);
  const id = (await page.locator('#content table.tbl a[href^="/recording/"]:not([href*="create"])').first().getAttribute('href')).match(/[0-9a-f-]{36}/)[0];
  await page.goto(`${mb}/recording/${id}`);
  await inject('event_horizon');
  await page.evaluate(() => { window.__ehStay = 1; });
  await page.locator('#app .eh-more > summary').first().click();
  const item = page.locator(`#app .eh-more a[href$="/recording/${id}/fingerprints"]`).first();
  await expect(item).toBeVisible();
  await attachShot(testInfo, page, 'menu');
  await item.click();
  await expect(page).toHaveURL(new RegExp('/fingerprints$'));
  const rows = page.locator('.eh-details table.tbl tbody tr');
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0)).toContainText(on);
  await expect(rows.nth(0)).toContainText('Unlink');
  await expect(rows.nth(1).locator('a.disabled-acoustid')).toHaveText(off);
  expect(await page.evaluate(() => window.__ehStay)).toBe(1);
  await page.waitForTimeout(500);
  await attachShot(testInfo, page, 'tab');
  await page.goto(`${mb}/recording/${id}/fingerprints`);
  await inject('event_horizon');
  await expect(page.locator('#eh-relhd .kicker')).toContainText('Fingerprints');
  await expect(rows).toHaveCount(2);
  await attachShot(testInfo, page, 'loaded');
});
