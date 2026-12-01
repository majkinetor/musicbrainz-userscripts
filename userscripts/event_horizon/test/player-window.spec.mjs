import { test, expect } from '../../../dev/test/harness.mjs';

// the window's playing iframe: since #1084 (2026-11-20) the next track preloads beside it (.ply-nx), and a crossfade keeps the old one a moment (.ply-old)
const PLAYING = '#eh-ply iframe:not(.ply-nx):not(.ply-old)';

test.use({ gm: { name: 'Event Horizon', persist: 'tabs', values: { playerStallOff: true, view: { on: true, player: true }, plyWin: true } } });

test('appending from a tab updates the window without restarting playback', { tag: '@sandbox' }, async ({ page, context, inject }) => {
  await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
  await page.goto('https://test.musicbrainz.org/');
  await inject('event_horizon', { waitFor: '__ehPlayerTest' });
  const src = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
  const opened = context.waitForEvent('page');
  await page.evaluate(src => window.__ehPlayerTest.start([{ key: '1-1', n: 1, title: 'First', rid: 'a', artist: 'Artist', len: 100000, srcs: src }]), src);
  const popup = await opened;
  await popup.waitForURL('**/?eh-player-window=1');
  await inject('event_horizon', { target: popup, waitFor: '__ehPlayerTest' });
  await expect.poll(() => page.evaluate(() => window.__ehPlayerTest.remote())).toBe(true);
  const gen = await popup.evaluate(() => window.__ehPlayerTest.state().gen);
  await page.evaluate(src => window.__ehPlayerTest.recording({ id: 'b', title: 'Second', ac: [], links: src }, [], true), src);
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().q.length)).toBe(2);
  expect(await popup.evaluate(() => window.__ehPlayerTest.state().gen)).toBe(gen);
  await expect(popup.locator('.ply-wl .qi')).toHaveCount(2);
  await popup.close();
});

test('separate player survives its opening tab and another tab controls it', { tag: '@sandbox' }, async ({ page, context, inject }) => {
  test.setTimeout(120000);
  await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
  await page.goto('https://test.musicbrainz.org/');
  await inject('event_horizon', { waitFor: '__ehPlayerTest' });
  const next = context.waitForEvent('page');
  await page.evaluate(() => window.__ehPlayerTest.start(['First', 'Second'].map((title, i) => ({ key: '1-' + (i + 1), n: i + 1, title, rid: 'rec', artist: 'Artist', len: 100000, rel: 'rel', relTitle: 'Album', srcs: [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }] }))));
  const popup = await next;
  await popup.waitForURL('**/?eh-player-window=1');
  await inject('string_theory', { target: popup, waitFor: '__ehPlayerTest' });
  await expect(popup.locator(PLAYING)).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => window.__ehPlayerTest.remote())).toBe(true);
  await page.close();
  await expect(popup.locator(PLAYING)).toHaveCount(1);
  const other = await context.newPage();
  await other.goto('https://test.musicbrainz.org/');
  await inject('event_horizon', { target: other, waitFor: '__ehPlayerTest' });
  await expect.poll(() => other.evaluate(() => window.__ehPlayerTest.remote())).toBe(true);
  await other.locator('.ply-ctl [data-ply="pause"]').click();
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().paused)).toBe(true);
  await other.locator('.ply-ctl [data-ply="play"]').click();
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().paused)).toBe(false);
  await other.locator('.ply-ctl [data-ply="next"]').click();
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().i)).toBe(1);
  await expect(other.locator('.ply-ctl .ply-t b')).toHaveText('Second');
  await other.locator('.ply-ctl .ply-vg button').hover();
  await other.locator('.ply-ctl .ply-vol').fill('45');
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().vol)).toBe(45);
  await other.locator('.ply-ctl [data-ply="pause"]').click({ button: 'right' });
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().repeat)).toBe('all');
  await expect.poll(() => other.locator('.ply-ctl [data-ply="pause"]').getAttribute('data-tip')).toContain('Repeat all');
  await other.locator('.ply-ctl [data-ply="pause"]').click({ button: 'right' });
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().repeat)).toBe('one');
  const gen = await popup.evaluate(() => window.__ehPlayerTest.state().gen);
  // loaded is enough: with video off the player keeps its iframe at 1px and no opacity, so its text never shows
  await popup.frameLocator(PLAYING).locator('p').waitFor({ state: 'attached' });
  await popup.frames().find(f => f.url().includes('youtube-nocookie.com/embed/')).evaluate(() => parent.postMessage(JSON.stringify({ event: 'onStateChange', info: 0 }), '*'));
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().gen)).toBeGreaterThan(gen);
  expect(await popup.evaluate(() => window.__ehPlayerTest.state().i)).toBe(1);
  await other.locator('.ply-ctl [data-ply="pause"]').click({ button: 'right' });
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().repeat)).toBe('off');
  await other.locator('.ply-ctl [data-ply="pause"]').click({ button: 'right' });
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().repeat)).toBe('all');
  // loaded is enough: with video off the player keeps its iframe at 1px and no opacity, so its text never shows
  await popup.frameLocator(PLAYING).locator('p').waitFor({ state: 'attached' });
  await popup.frames().find(f => f.url().includes('youtube-nocookie.com/embed/')).evaluate(() => parent.postMessage(JSON.stringify({ event: 'onStateChange', info: 0 }), '*'));
  await expect.poll(() => popup.evaluate(() => window.__ehPlayerTest.state().i)).toBe(0);
  await other.evaluate(() => { window.__openedPlatform = null; window.open = (url, target) => { window.__openedPlatform = { url, target }; return null; }; });
  await other.locator('.ply-ctl [data-ply="lb"]').click();
  await other.locator('#eh-ply-menu .ply-ss [data-k="youtube"]').click({ button: 'right' });
  expect(await other.evaluate(() => window.__openedPlatform)).toEqual({ url: 'https://www.youtube.com/watch?v=abcdefghijk', target: '_blank' });
  for (const sub of ['cover-art', 'edit-relationships', 'details', 'discids', 'edit_annotation']) {
    await other.goto(`https://test.musicbrainz.org/release/54b7bca2-7ed6-4484-bdd3-fe35a3f33dda/${sub}`, { waitUntil: 'domcontentloaded' });
    await inject('event_horizon', { target: other, waitFor: '__ehPlayerTest' });
    await expect.poll(() => other.evaluate(() => window.__ehPlayerTest.remote())).toBe(true);
    await expect(other.locator('#eh-ply iframe')).toHaveCount(0);
    await expect(popup.locator(PLAYING)).toHaveCount(1);
  }
  await expect(popup.locator('#eh-ply .ply-wl .qi')).toHaveCount(2);
  await expect(popup.locator('#eh-ply .ply-wl .qi[aria-current]')).toHaveText(/First/);
  await other.locator('.ply-ctl [data-ply="lb"]').click();
  await other.locator('#eh-ply-menu [data-m="tab"]').click();
  await expect.poll(() => popup.isClosed()).toBe(true);
  await expect(other.locator('#eh-ply iframe')).toHaveCount(1);
  await expect.poll(() => other.evaluate(() => window.__ehPlayerTest.remote())).toBe(false);
  expect(await other.evaluate(() => window.__ehPlayerTest.inWindow())).toBe(false);
});

test.describe('tab player, Keep sound in its tab', () => {
  test.use({ gm: { name: 'Event Horizon', persist: 'tabs', values: { playerStallOff: true, view: { on: true, player: true }, plyWin: false } } });
  test('a play in a second tab starts in the tab already playing', { tag: '@sandbox' }, async ({ page, context, inject }) => {
    await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
    await page.goto('https://test.musicbrainz.org/');
    await inject('event_horizon', { waitFor: '__ehPlayerTest' });
    const other = await context.newPage();
    await other.goto('https://test.musicbrainz.org/');
    await inject('event_horizon', { target: other, waitFor: '__ehPlayerTest' });
    const rel = (id, title) => ({ id, title, ac: [{ name: 'Artist' }], media: [{ tracks: [{ n: 1, title, rid: 'rec-' + id, lenMs: 100000, links: [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }] }] }] });
    await page.evaluate(r => window.__ehPlayerTest.startRelease(r), rel('rel1', 'First'));
    await expect(page.locator('#eh-ply iframe')).toHaveCount(1);
    await expect.poll(() => other.evaluate(() => window.__ehPlayerTest.remote())).toBe(true);
    await other.evaluate(r => window.__ehPlayerTest.startRelease(r), rel('rel2', 'Second'));
    await expect.poll(() => page.evaluate(() => window.__ehPlayerTest.state().q[0]?.title)).toBe('Second');
    await expect(page.locator('#eh-ply iframe')).toHaveCount(1);
    await expect(other.locator('#eh-ply iframe')).toHaveCount(0);
    expect(await page.evaluate(() => window.__ehPlayerTest.remote())).toBe(false);
    await expect.poll(() => other.evaluate(() => window.__ehPlayerTest.remote())).toBe(true);
    await expect.poll(() => other.evaluate(() => window.__ehPlayerTest.state().q[0]?.title)).toBe('Second');
  });
});

test.describe('tab player', () => {
  test.use({ gm: { name: 'Event Horizon', persist: 'tabs', values: { playerStallOff: true, view: { on: true, player: true, playerKeepTab: false }, plyWin: false } } });
  test('starting playback in a second tab stops the first', { tag: '@sandbox' }, async ({ page, context, inject }) => {
    await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
    await page.goto('https://test.musicbrainz.org/');
    await inject('event_horizon', { waitFor: '__ehPlayerTest' });
    const other = await context.newPage();
    await other.goto('https://test.musicbrainz.org/');
    await inject('event_horizon', { target: other, waitFor: '__ehPlayerTest' });
    const release = { id: 'rel', title: 'Album', ac: [{ name: 'Artist' }], media: [{ tracks: [{ n: 1, title: 'Track', rid: 'rec', lenMs: 100000, links: [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }] }] }] };
    await page.evaluate(r => window.__ehPlayerTest.startRelease(r), release);
    await expect(page.locator('#eh-ply iframe')).toHaveCount(1);
    await other.evaluate(r => window.__ehPlayerTest.startRelease(r), release);
    await expect(other.locator('#eh-ply iframe')).toHaveCount(1);
    await expect(page.locator('#eh-ply iframe')).toHaveCount(0);
    const opened = context.waitForEvent('page');
    await other.locator('.ply-ctl [data-ply="lb"]').click();
    await other.locator('#eh-ply-menu [data-m="win"]').click();
    const popup = await opened;
    await popup.waitForURL('**/?eh-player-window=1');
    await inject('event_horizon', { target: popup, waitFor: '__ehPlayerTest' });
    await expect(popup.locator(PLAYING)).toHaveCount(1);
    await expect(other.locator('#eh-ply iframe')).toHaveCount(0);
    expect(await page.evaluate(() => window.__ehPlayerTest.inWindow())).toBe(true);
    await page.evaluate(r => window.__ehPlayerTest.startRelease(r), release);
    await expect(page.locator('#eh-ply iframe')).toHaveCount(0);
    await expect(popup.locator(PLAYING)).toHaveCount(1);
  });
});

test('the window is the full page player: two columns when wide, the phone layout when narrow', { tag: '@sandbox' }, async ({ page, context, inject }) => {
  await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
  await page.goto('https://test.musicbrainz.org/');
  await inject('event_horizon', { waitFor: '__ehPlayerTest' });
  const opened = context.waitForEvent('page');
  await page.evaluate(() => window.__ehPlayerTest.start(['First', 'Second'].map((title, i) => ({ key: '1-' + (i + 1), n: i + 1, title, rid: 'rec', artist: 'Artist', len: 100000, rel: 'rel', relTitle: 'Album', srcs: [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }] }))));
  const popup = await opened;
  await popup.waitForURL('**/?eh-player-window=1');
  await inject('event_horizon', { target: popup, waitFor: '__ehPlayerTest' });
  await popup.setViewportSize({ width: 1200, height: 800 });
  await expect(popup.locator('html.eh-ply-full .ply-ctl.ply-f')).toHaveCount(1);
  await expect(popup.locator('#eh-ply > .ply-wh')).toHaveCount(1);
  await expect(popup.locator('[data-ply="unfull"]')).toHaveCount(0);
  await expect(popup).toHaveTitle('First · Artist — Event Horizon');
  // signed in, the window has the collect buttons, as the tab's full page does
  await expect(popup.locator('.ply-wh [data-pa="rel"]')).toHaveCount(1);
  await expect(popup.locator('.ply-wl .qc[data-qc="rec"]').first()).toBeAttached();
  // the suite's colours for its tooltips and cards, and no page-wide collection marker inside the player
  expect(await popup.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--mbu-bg').trim())).not.toBe('');
  await expect(popup.locator('#eh-ply .eh-cmw')).toHaveCount(0);
  // wide: the release head's column sits left of the playlist
  const wide = await popup.evaluate(() => [document.querySelector('#eh-ply > .ply-wh').getBoundingClientRect().right, document.querySelector('#eh-ply > .ply-wl').getBoundingClientRect().left]);
  expect(wide[0]).toBeLessThanOrEqual(wide[1]);
  // narrow: one column, the playlist under the head
  await popup.setViewportSize({ width: 500, height: 700 });
  await expect.poll(() => popup.evaluate(() => document.querySelector('#eh-ply > .ply-wl').getBoundingClientRect().top >= document.querySelector('#eh-ply > .ply-wh').getBoundingClientRect().bottom)).toBe(true);
  // the seek bar stays at the top with the controls while the playlist scrolls
  expect(await popup.evaluate(() => getComputedStyle(document.querySelector('.ply-f>.ply-sk')).position)).toBe('sticky');
  await popup.close();
});
