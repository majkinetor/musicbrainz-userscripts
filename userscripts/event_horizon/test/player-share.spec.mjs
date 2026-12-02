import { test, expect } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon', persist: true, values: { view: { on: true, player: true } } } });

// a share link in a collection's description or an annotation opens inside Event Horizon's page, not with a page load
test('a playlist share link clicked in the page plays the playlist', { tag: '@sandbox' }, async ({ page, context, inject }) => {
  const mb = 'https://test.musicbrainz.org';
  const id = '448248a6-817e-448a-af9f-cbddd0ed85e2';
  await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
  const yt = [{ 'target-type': 'url', type: 'streaming', url: { resource: 'https://www.youtube.com/watch?v=abcdefghijk' } }];
  await page.route(`**/ws/2/recording/${id}*`, route => route.fulfill({ json: { id, title: 'Shared', 'artist-credit': [], releases: [], relations: yt } }));
  await page.route(`**/ws/2/recording?*`, route => route.fulfill({ json: { 'recording-count': 1, 'recording-offset': 0, recordings: [{ id, title: 'Shared', 'artist-credit': [], releases: [], relations: yt }] } }));
  await page.goto(mb);
  await inject('event_horizon', { waitFor: '__ehPlayerTest' });
  await expect(page.locator('#app')).toBeAttached();
  await page.evaluate(href => { const a = document.createElement('a'); a.id = 'share-fixture'; a.href = href; a.textContent = 'Event Horizon playlist'; document.querySelector('#app').prepend(a); }, `${mb}/?eh-list=r${id}`);
  await page.locator('#share-fixture').click();
  await expect.poll(async () => (await page.evaluate(() => window.__ehPlayerTest.state())).q.map(t => t.rid)).toEqual([id]);
  await expect(page.locator('.eh-share-msg')).toHaveCount(0);
});
