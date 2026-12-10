import { test, expect, requireLogin, attachShot } from '../../../dev/test/harness.mjs';

// #1182: on the full page, the collect icon of every playlist row whose recording the collection markers' index holds stays lit with its count
const col = '11111111-2222-3333-4444-555555555555', r2 = 'aaaaaaaa-0000-0000-0000-000000000002';
// an index checked in the future, so the page doesn't read the collections again and drop the made-up one
const far = Date.now() + 1e10;
test.use({ gm: { name: 'Event Horizon', values: {
  view: { on: true, player: true, playerPlace: 'chip' },
  collIndexCache: { cols: { [col]: { name: 'Marked recordings', ent: 'recording', n: 1, at: far, ids: [r2] } }, full: far, at: far, chk: far, end: far },
} } });

test('playlist rows in a collection keep a lit collect icon', { tag: ['@sandbox', '@login'] }, async ({ page, context, inject }, testInfo) => {
  const mb = 'https://test.musicbrainz.org';
  await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
  await page.goto(mb); await requireLogin(page);
  await inject('event_horizon', { waitFor: '__ehPlayerTest' });
  const links = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
  await page.evaluate(({ links, r2 }) => window.__ehPlayerTest.startRelease({ id: 'bbbbbbbb-0000-0000-0000-000000000001', title: 'Rel', ac: [{ name: 'Artist' }], media: [{ tracks: [1, 2, 3].map(n => ({ n, title: 'T' + n, rid: n === 2 ? r2 : 'aaaaaaaa-0000-0000-0000-00000000000' + n, lenMs: 100000, links })) }] }), { links, r2 });
  await page.locator('.ply-ctl [data-ply="list"]').click();
  await page.locator('#eh-ply-menu .ply-full').click();
  const qc = i => page.locator(`#eh-ply .ply-wl .qi[data-i="${i}"] .qc[data-qc="rec"]`);
  await expect(qc(1)).toHaveClass(/\bin\b/);
  await expect(qc(1).locator('.coll-n')).toHaveText('1');
  await expect(qc(1)).toHaveAttribute('data-tip', /Marked recordings/);
  await expect(qc(1)).toHaveCSS('opacity', '1');
  await expect(qc(2)).not.toHaveClass(/\bin\b/);
  await expect(qc(2)).toHaveCSS('opacity', '0');
  await attachShot(testInfo, page, 'rows');
});
