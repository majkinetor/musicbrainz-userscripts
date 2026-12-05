import { readFileSync } from 'node:fs';
import { test, expect, SANDBOX } from '../../../dev/test/harness.mjs';
const members = readFileSync(new URL('../members.txt', import.meta.url), 'utf8').split(/\r?\n/).map(x => x.replace(/#.*/, '').trim()).filter(Boolean);
test.use({ gm: { name: 'String Theory', values: { 'string_theory.off': members } } });

// The Storage tab lists MusicBrainz's localStorage by script; a script's cache clears on a second click; other scripts' entries and all entries delete the same way
test('storage tab shows each script\'s share and clears a cache', { tag: '@sandbox' }, async ({ page, inject }, info) => {
  await page.goto(SANDBOX + '/search/edits', { waitUntil: 'load' });
  await page.evaluate(() => {
    Object.keys(localStorage).filter(k => k.startsWith('pc:')).forEach(k => localStorage.removeItem(k));   // the profile's earlier runs
    localStorage.setItem('pc:cache:v2:apple:00000000-0000-0000-0000-000000000001', JSON.stringify({ url: 'x'.repeat(200000), _t: Date.now() }));
    localStorage.setItem('pc:interface', 'compact');
    localStorage.setItem('zz-other-extension', 'y'.repeat(300000));
  });
  await inject('string_theory');
  await page.evaluate(() => document.dispatchEvent(new Event('mbu-st-settings')));
  await page.locator('#st-tab-a').click();
  await page.locator('#st-store-open').click();
  const pc = page.locator('#st-store-owners .st-store-row', { hasText: 'Platform Check' });
  await expect(pc).toContainText('2 entries');
  await expect(page.locator('#st-store-owners .st-store-row', { hasText: 'Other scripts' })).toBeVisible();
  await expect(page.locator('#st-store-keys .st-store-row').first()).toContainText('zz-other-extension');
  await page.screenshot({ path: 'dev/_storage-tab.png' });
  await info.attach('Storage tab', { path: 'dev/_storage-tab.png', contentType: 'image/png' });
  await page.locator('#st-store-copy').click();
  await expect(page.locator('#mbu-toast')).toContainText('Storage copied as Markdown');
  const clear = pc.locator('button[data-st-clear]');
  await clear.click();
  await expect(clear).toHaveText('Clear it?');
  await clear.click();
  await expect(pc).toContainText('1 entry');
  expect(await page.evaluate(() => [localStorage.getItem('pc:cache:v2:apple:00000000-0000-0000-0000-000000000001'), localStorage.getItem('pc:interface')])).toEqual([null, 'compact']);
  // another script's entries go with Delete on its row
  const other = page.locator('#st-store-owners .st-store-row', { hasText: 'Other scripts' }).locator('button[data-st-group]');
  await other.click();
  await expect(other).toHaveText('Delete them?');
  await other.click();
  expect(await page.evaluate(() => localStorage.getItem('zz-other-extension'))).toBeNull();
  // Delete all empties the storage
  const all = page.locator('.st-store-head button[data-st-all]');
  await all.click();
  await expect(all).toHaveText('Delete all?');
  await all.click();
  await expect(page.locator('#st-store-sum')).toContainText(' in 0 entries');
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});
