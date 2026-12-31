import { test, expect, requireLogin } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon' } });

const RG = 'ed64def7-4a2f-4ff7-9ae3-fbdfac9f8e0e';

// Opened by a click, Set cover art is fetched into the tab, where MusicBrainz's own script doesn't run: picking still works
test('Set cover art opened in the tab picks a cover', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await page.goto(`https://test.musicbrainz.org/release-group/${RG}`, { waitUntil: 'domcontentloaded' });
  await requireLogin(page);
  await inject('event_horizon');
  await page.locator(`#app a[href$="/release-group/${RG}/set-cover-art"]`).first().dispatchEvent('click');
  const covers = page.locator('#eh-upg .editimage[data-selectable="true"]');
  await expect(covers.first()).toBeVisible({ timeout: 30000 });
  // as if another release were the current one, so that the first cover is there to pick
  await page.evaluate(() => { document.querySelectorAll('#eh-upg .editimage').forEach(e => e.classList.remove('selected')); document.querySelector('#set-cover-art input[name$="release"]').value = ''; });
  await covers.first().locator('.release-description p').filter({ hasText: 'Format' }).click({ position: { x: 2, y: 2 } });
  await expect(covers.first()).toHaveClass(/selected/);
  await expect(page.locator('#set-cover-art input[name$="release"]')).toHaveValue(await covers.first().getAttribute('data-gid'));
});
