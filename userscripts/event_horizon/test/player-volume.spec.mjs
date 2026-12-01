import { test, expect, pristine, requireLogin } from '../../../dev/test/harness.mjs';

// the volume's slider shows over the open playlist, on the bottom bar and the top one, and the speaker's tooltip names the volume keys, which work
for (const place of ['bar', 'chip']) test.describe(place, () => {
test.use({ gm: { name: 'Event Horizon', persist: true, values: { playerStallOff: true, view: { on: true, player: true, playerPlace: place } } } });
test(`volume slider over the playlist, keys in its tooltip (${place})`, { tag: ['@sandbox', '@login'] }, async ({ page, context, inject }) => {
  const mb = 'https://test.musicbrainz.org';
  await context.route('https://www.youtube-nocookie.com/embed/**', route => route.fulfill({ contentType: 'text/html', body: '<p>player fixture</p>' }));
  await page.goto(mb);
  await requireLogin(page);
  const rec = await pristine(page, 'standalone-recording');
  await page.goto(`${mb}/recording/${rec.mbid}`);
  await inject('event_horizon', { waitFor: '__ehPlayerTest' });
  const links = [{ key: 'youtube', name: 'YouTube', urls: [{ url: 'https://www.youtube.com/watch?v=abcdefghijk' }] }];
  await page.evaluate(({ rec, links }) => window.__ehPlayerTest.recording({ id: rec.mbid, title: 'First', ac: [], links }, []), { rec, links });
  const mute = page.locator('.ply-ctl [data-ply="mute"]').filter({ visible: true }).first();
  await expect(mute).toBeVisible({ timeout: 20000 });
  const tip = await mute.getAttribute('data-tip');
  expect(tip).toContain('Volume 100%');
  expect(tip).toContain('Click / M: mute');
  expect(tip).toContain('Ctrl+↑ / Ctrl+↓: louder or quieter');
  // the tooltip opens beside the speaker, clear of the slider that opens under or over it
  await mute.hover();
  await expect(page.locator('#mbu-tip.mbu-tip-on')).toBeVisible();
  await page.screenshot({ path: `test-results/player-volume-tip-${place}.png` });
  const clear = await page.evaluate(() => {
    const a = document.getElementById('mbu-tip').getBoundingClientRect(), b = [...document.querySelectorAll('.ply-vp')].find(x => x.getClientRects().length).getBoundingClientRect();
    return a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
  });
  expect(clear).toBe(true);
  await page.mouse.move(5, 500);
  // the playlist open, then the speaker hovered: the slider is the top element where it shows
  await page.keyboard.press('Control+Space');
  await expect(page.locator('#eh-ply-menu:has(.ply-list-head)')).toBeVisible();
  // the slider opens as a hover would; in a small window the chip's playlist can cover the speaker itself
  await mute.evaluate(b => b.closest('.ply-vg').classList.add('vo'));
  const vol = mute.locator('xpath=..').locator('.ply-vol');
  await expect(vol).toBeVisible();
  await page.screenshot({ path: `test-results/player-volume-${place}.png` });
  const top = await vol.evaluate(el => { const r = el.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && !!e.closest('.ply-vp'); });
  expect(top).toBe(true);
  // the keys: quieter, louder, mute, unmute
  await mute.evaluate(b => b.closest('.ply-vg').classList.remove('vo'));
  await page.keyboard.press('Escape');
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('Control+ArrowDown');
  await expect.poll(() => mute.getAttribute('data-tip')).toContain('Volume 95%');
  await page.keyboard.press('Control+ArrowUp');
  await expect.poll(() => mute.getAttribute('data-tip')).toContain('Volume 100%');
  await page.keyboard.press('m');
  await expect.poll(() => mute.getAttribute('data-tip')).toContain('Click / M: unmute');
  await page.keyboard.press('m');
  await expect.poll(() => mute.getAttribute('data-tip')).toContain('Volume 100%');
});
});
