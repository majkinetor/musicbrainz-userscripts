import { test, expect, until } from '../../../dev/test/harness.mjs';

test.use({ profile: 'fresh', gm: { name: 'Event Horizon', persist: true, values: { view: { on: true, player: true } } } });

test('dragging a row or a release heading reorders the playlist', { tag: '@sandbox' }, async ({ page, context, inject }) => {
  await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
  await page.goto('https://test.musicbrainz.org/');
  await inject('event_horizon', { waitFor: '__ehPlayerTest' });
  const src = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
  const release = (id, title) => ({ id, title, ac: [{ name: 'Artist' }], media: [{ tracks: [1, 2].map(n => ({ n, title: title + n, rid: id + n, lenMs: 100000, links: src })) }] });
  await page.evaluate(r => window.__ehPlayerTest.startRelease(r), release('one', 'First'));
  await page.evaluate(r => window.__ehPlayerTest.addRelease(r), release('two', 'Second'));
  const state = () => page.evaluate(() => window.__ehPlayerTest.state());
  await page.locator('.ply-ctl [data-ply="list"]').click();
  // a box read while the menu still lays out (its covers load, a grid opens) aims the drop at the wrong place:
  // read both until two reads agree
  const boxes = (from, to) => Promise.all([page.locator(from).boundingBox(), page.locator(to).boundingBox()]);
  const steady = async (from, to) => { let last = await boxes(from, to); for (let n = 0; n < 50; n++) { await page.waitForTimeout(50); const now = await boxes(from, to); if (JSON.stringify(now) === JSON.stringify(last)) return now; last = now; } return last; };
  const drag = async (from, to, low, right) => {
    const [a, b] = await steady(from, to);
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await page.mouse.down();
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2 + 10, { steps: 3 });
    await page.mouse.move(right ? b.x + b.width - 3 : b.x + b.width / 2, b.y + (right ? b.height / 2 : low ? b.height - 3 : 3), { steps: 5 });
    await page.mouse.up();
  };
  // a track below another: the playing one stays playing at its new place
  await drag('#eh-ply-menu .qi[data-k="q0"]', '#eh-ply-menu .qi[data-k="q1"]', true);
  // the queue is read once the reorder has landed, not right after the pointer is let go
  let s = await until(state, s => s.q.map(t => t.title).join() === 'First2,First1,Second1,Second2');
  expect(s.q.map(t => t.title)).toEqual(['First2', 'First1', 'Second1', 'Second2']);
  expect(s.i).toBe(1);
  await expect(page.locator('#eh-ply-menu')).toBeVisible();
  // a release heading moves all its tracks, before the release under the pointer
  await drag('#eh-ply-menu .ply-group[data-grel="two"]', '#eh-ply-menu .qi[data-k="q0"]', false);
  s = await until(state, s => s.q.map(t => t.title).join() === 'Second1,Second2,First2,First1');
  expect(s.q.map(t => t.title)).toEqual(['Second1', 'Second2', 'First2', 'First1']);
  expect(s.i).toBe(3);
  await expect(page.locator('#eh-ply-menu .qi[aria-current]')).toContainText('First1');
  // a cover in the head's grid moves all its release's tracks, after the release under the pointer
  await page.locator('#eh-ply-menu .ply-cb[data-pc="rel"]').click();
  await drag('#eh-ply-menu .ply-grid .ply-sc[data-grel="two"]', '#eh-ply-menu .ply-grid .ply-sc[data-grel="one"]', false, true);
  s = await until(state, s => s.q.map(t => t.title).join() === 'First2,First1,Second1,Second2');
  expect(s.q.map(t => t.title)).toEqual(['First2', 'First1', 'Second1', 'Second2']);
  expect(s.i).toBe(1);
  await expect(page.locator('#eh-ply-menu .ply-grid')).toBeVisible();
});
