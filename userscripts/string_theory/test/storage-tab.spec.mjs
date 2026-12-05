import { readFileSync } from 'node:fs';
import { test, expect, SANDBOX } from '../../../dev/test/harness.mjs';
const members = readFileSync(new URL('../members.txt', import.meta.url), 'utf8').split(/\r?\n/).map(x => x.replace(/#.*/, '').trim()).filter(Boolean);
test.use({ gm: { name: 'String Theory', values: { 'string_theory.off': members } } });

// The Storage tab lists MusicBrainz's localStorage by script; a script's cache clears on a second click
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
  await page.evaluate(() => localStorage.removeItem('zz-other-extension'));
});
