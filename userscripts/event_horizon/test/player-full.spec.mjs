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
  // the playlist already shows, so the title opens no playlist menu over it
  await page.locator('#eh-ply .ply-ctl .ply-t').click();
  await expect(page.locator('#eh-ply-menu')).toHaveCount(0);
  await page.locator('#eh-ply .ply-wl .qi[data-i="2"]').click();
  await expect.poll(() => page.evaluate(() => window.__ehPlayerTest.state().i)).toBe(2);
  await page.keyboard.press('Escape');
  await expect(page.locator('html.eh-ply-full')).toHaveCount(0);
  await expect(page.locator('#eh-ply .ply-wl, #eh-ply .ply-wh')).toHaveCount(0);
  // the full page's own button goes back too
  await page.locator('.ply-ctl [data-ply="list"]').click();
  await page.locator('#eh-ply-menu .ply-full').click();
  await page.locator('#eh-ply .ply-ctl [data-ply="unfull"]:not(.ply-down)').click();
  await expect(page.locator('html.eh-ply-full')).toHaveCount(0);
  await expect(page.locator('.ply-ctl [data-ply="unfull"]')).toHaveCount(0);
});

test.describe('the bottom bar', () => {
  test.use({ gm: { name: 'Event Horizon', values: { view: { on: true, player: true, playerPlace: 'bar' } } } });
  test('its corner arrows open the full page and Back closes it', { tag: '@sandbox' }, async ({ page, context, inject }) => {
    await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
    await page.goto('https://test.musicbrainz.org/');
    await inject('event_horizon', { waitFor: '__ehPlayerTest' });
    const src = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
    await page.evaluate(s => window.__ehPlayerTest.startRelease({ id: 'one', title: 'First', ac: [{ name: 'Artist' }], media: [{ tracks: [1, 2].map(n => ({ n, title: 'T' + n, rid: 'r' + n, lenMs: 100000, links: s })) }] }), src);
    await expect(page.locator('html.eh-ply-c #eh-ply .ply-ctl.ply-c .ply-sk [data-tm="len"]')).toHaveText('1:40');
    const url = page.url();
    await page.locator('.ply-c .ply-z3 [data-ply="full"]').click();
    await expect(page.locator('html.eh-ply-full #eh-ply .ply-wl .qi')).toHaveCount(2);
    // the full page has the playlist menu's head
    await expect(page.locator('.ply-wl > .ply-top .hd .ply-share')).toBeVisible();
    await page.goBack();
    await expect(page.locator('html.eh-ply-full')).toHaveCount(0);
    await expect(page.locator('html.eh-ply-c')).toHaveCount(1);
    expect(page.url()).toBe(url);
    // the title opens it too, and the button back leaves no history entry behind
    await page.locator('.ply-c .ply-t').click();
    await expect(page.locator('html.eh-ply-full')).toHaveCount(1);
    await page.locator('.ply-f [data-ply="unfull"]:not(.ply-down)').click();
    await expect(page.locator('html.eh-ply-full')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => !!(history.state && history.state.ehPly))).toBe(false);
  });
});

test.describe('a phone', () => {
  test.use({ viewport: { width: 400, height: 800 } });
  test('has the bottom bar though the top bar is set', { tag: '@sandbox' }, async ({ page, context, inject }) => {
    await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
    await page.goto('https://test.musicbrainz.org/');
    await inject('event_horizon', { waitFor: '__ehPlayerTest' });
    const src = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
    await page.evaluate(s => window.__ehPlayerTest.startRelease({ id: 'one', title: 'First', ac: [{ name: 'Artist' }], media: [{ tracks: [1, 2].map(n => ({ n, title: 'T' + n, rid: 'r' + n, lenMs: 100000, links: s })) }] }), src);
    await expect(page.locator('html.eh-ply-c #eh-ply .ply-ctl.ply-c')).toHaveCount(1);
    // wider than a phone, the top bar comes back
    await page.setViewportSize({ width: 1200, height: 800 });
    await expect(page.locator('html.eh-ply-c')).toHaveCount(0);
  });
  test('pins the release head above the controls and keeps the playlist head under them', { tag: '@sandbox' }, async ({ page, context, inject }) => {
    await page.setViewportSize({ width: 520, height: 700 });
    await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
    await page.goto('https://test.musicbrainz.org/');
    await inject('event_horizon', { waitFor: '__ehPlayerTest' });
    const src = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
    await page.evaluate(s => window.__ehPlayerTest.startRelease({ id: 'one', title: 'Long One', date: '2013', ac: [{ name: 'Artist' }], media: [{ tracks: Array.from({ length: 60 }, (_, n) => ({ n: n + 1, title: 'T' + (n + 1), rid: 'r' + n, lenMs: 100000, links: s })) }] }), src);
    await page.locator('.ply-c .ply-t').click();
    await expect(page.locator('html.eh-ply-full #eh-ply .ply-wl .qi')).toHaveCount(60);
    const head = page.locator('#eh-ply>.ply-ph');
    await expect(head).not.toHaveClass(/\bon\b/);
    await expect(head).toContainText('60 tracks');
    await page.evaluate(() => { document.querySelector('#eh-ply').scrollTop = 600; });
    await expect(head).toHaveClass(/\bon\b/);
    // the playlist's own head sticks right under the controls, never over them
    const top = await page.evaluate(() => { const g = document.querySelector('.ply-f>.ply-g').getBoundingClientRect(); return document.elementFromPoint(g.left + g.width / 2, g.top + 4)?.closest('.ply-g, .ply-top')?.className; });
    expect(top).toContain('ply-g');
    await expect.poll(() => page.evaluate(() => Math.round(document.querySelector('.ply-wl>.ply-top').getBoundingClientRect().top - document.querySelector('.ply-f>.ply-g').getBoundingClientRect().bottom))).toBe(0);
    // the collection buttons and the source logo stay beside the pinned head
    const ic = await page.evaluate(() => { const h = document.querySelector('#eh-ply>.ply-ph>a').getBoundingClientRect(); return ['.ply-rt', '.ply-lb'].map(s => { const r = document.querySelector('.ply-f>' + s).getBoundingClientRect(); return r.top >= h.top && r.bottom <= h.bottom && r.left >= h.right - parseFloat(getComputedStyle(document.querySelector('#eh-ply>.ply-ph>a')).paddingRight) - 1; }); });
    expect(ic).toEqual([true, true]);
  });
  test('pins the playing recording as its own head when it plays from the Recordings group', { tag: '@sandbox' }, async ({ page, context, inject }) => {
    await page.setViewportSize({ width: 520, height: 700 });
    await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
    await page.goto('https://test.musicbrainz.org/');
    await inject('event_horizon', { waitFor: '__ehPlayerTest' });
    await page.evaluate(() => {
      const links = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
      for (let n = 0; n < 40; n++) window.__ehPlayerTest.recording({ id: 'rec' + n, title: 'Song ' + n, ac: [{ name: 'Singer' }], links }, [{ id: '', title: '' }], n > 0);
    });
    await page.locator('.ply-c .ply-t').click();
    await expect(page.locator('html.eh-ply-full #eh-ply .ply-wl .qi')).toHaveCount(40);
    const head = page.locator('#eh-ply>.ply-ph');
    await expect(head).toContainText('Song 0');
    await expect(head.locator('a')).toHaveAttribute('href', /\/recording\/rec0$/);
    await page.evaluate(() => { document.querySelector('#eh-ply').scrollTop = 600; });
    await expect(head).toHaveClass(/\bon\b/);
  });
});

test.describe('a narrow phone', () => {
  test.use({ viewport: { width: 248, height: 600 } });
  test('fits the full page controls and playlist head in the screen', { tag: '@sandbox' }, async ({ page, context, inject }) => {
    await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
    await page.goto('https://test.musicbrainz.org/');
    await inject('event_horizon', { waitFor: '__ehPlayerTest' });
    const src = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
    await page.evaluate(s => window.__ehPlayerTest.startRelease({ id: 'one', title: 'First', ac: [{ name: 'Artist' }], media: [{ tracks: [1, 2].map(n => ({ n, title: 'T' + n, rid: 'r' + n, lenMs: 100000, links: s })) }] }), src);
    await page.locator('.ply-c .ply-t').click();
    await expect(page.locator('html.eh-ply-full #eh-ply .ply-wl .qi')).toHaveCount(2);
    const out = await page.evaluate(() => [...document.querySelectorAll('#eh-ply .ply-f>.ply-g .ply-b, #eh-ply .ply-wl>.ply-top .hd>*')]
      .filter(e => e.getClientRects().length && e.getBoundingClientRect().right > innerWidth + 0.5).map(e => e.className + ' ' + (e.dataset.ply || '')));
    expect(out).toEqual([]);
  });
});
