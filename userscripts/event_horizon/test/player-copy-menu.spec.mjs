import { test, expect } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon', values: { view: { on: true, player: true, playerPlace: 'chip' } } } });

test('a release heading in the full playlist has its format mark and the copy menu', { tag: '@sandbox' }, async ({ page, context, inject }) => {
  await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
  await context.route('http://127.0.0.1:8000/**', route => route.fulfill({ body: 'ok' }));
  await page.goto('https://test.musicbrainz.org/');
  await inject('event_horizon', { waitFor: '__ehPlayerTest' });
  const id = '1165f98d-625e-4fc3-be18-1ad55b788549';
  const src = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
  await page.evaluate(([id, src]) => window.__ehPlayerTest.startRelease({ id, title: 'Vol.1', ac: [{ name: 'The Movers' }], events: [{ date: '2022-05-01' }], media: [{ format: 'Digital Media', tracks: [1, 2, 3].map(n => ({ n, title: 'T' + n, rid: 'r' + n, lenMs: 100000, links: src })) }] }), [id, src]);
  await page.locator('.ply-ctl [data-ply="list"]').click();
  await page.locator('#eh-ply-menu .ply-full').click();
  const mark = page.locator('#eh-ply .ply-wl .ply-group.cv .qfm');
  await expect(mark).toHaveCount(1);
  await expect(mark).toHaveAttribute('data-tip', /^Digital\n/);
  await mark.click();
  const menu = page.locator('#eh-ply-kmk');
  await expect(menu.locator('.it')).toHaveCount(4);
  await expect(menu).toContainText(id);
  await expect(menu).toContainText('The Movers - Vol.1 - 2022');
  await expect(menu).toContainText('Copy the 3 recording MBIDs');
  if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT });
  // the click opened no tab: the heading's link stays where it is
  expect(context.pages()).toHaveLength(1);
  await menu.locator('[data-pcg]').click();
  await expect(menu).toHaveCount(0);
  // a right-click sends to Picard and leaves the tracks in the playlist
  await mark.click({ button: 'right' });
  await expect(page.locator('#eh-ply .ply-wl .qi')).toHaveCount(3);
});
