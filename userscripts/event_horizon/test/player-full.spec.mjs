import { test, expect } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon', values: { view: { on: true, player: true, playerPlace: 'chip' } } } });

test('the playlist turns the player into a full page and Esc brings the bar back', { tag: '@sandbox' }, async ({ page, context, inject }) => {
  await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
  await page.goto('https://test.musicbrainz.org/');
  await inject('event_horizon', { waitFor: '__ehPlayerTest' });
  const src = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
  const release = (id, title) => ({ id, title, ac: [{ name: 'Artist' }], media: [{ tracks: [1, 2, 3].map(n => ({ n, title: title + n, rid: id + n, lenMs: 100000, links: src })) }] });
  await page.evaluate(r => window.__ehPlayerTest.startRelease(r), release('one', 'First'));
  await page.locator('.ply-ctl [data-ply="list"]').click();
  await page.locator('#eh-ply-menu .ply-full').click();
  await expect(page.locator('#eh-ply-menu')).toHaveCount(0);
  await expect(page.locator('html.eh-ply-full #eh-ply .ply-wl .qi')).toHaveCount(3);
  await expect(page.locator('#eh-ply .ply-wh .ply-rh')).toBeVisible();
  await page.locator('#eh-ply .ply-wl .qi[data-i="2"]').click();
  await expect.poll(() => page.evaluate(() => window.__ehPlayerTest.state().i)).toBe(2);
  await page.keyboard.press('Escape');
  await expect(page.locator('html.eh-ply-full')).toHaveCount(0);
  await expect(page.locator('#eh-ply .ply-wl, #eh-ply .ply-wh')).toHaveCount(0);
  // the full page's own button goes back too
  await page.locator('.ply-ctl [data-ply="list"]').click();
  await page.locator('#eh-ply-menu .ply-full').click();
  await page.locator('#eh-ply .ply-ctl [data-ply="unfull"]').click();
  await expect(page.locator('html.eh-ply-full')).toHaveCount(0);
  await expect(page.locator('.ply-ctl [data-ply="unfull"]')).toHaveCount(0);
});
