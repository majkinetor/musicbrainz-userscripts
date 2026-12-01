import { readFile } from 'node:fs/promises';
import { test, expect, check, until, attachShot } from '../../../dev/test/harness.mjs';

// Dunes (Gardens & Villa): track 1, "Domino", has a Bandcamp link to a track without audio, and a YouTube Music link
const REL = 'https://musicbrainz.org/release/c2e3d5f5-cc53-4819-82d8-7239f631f23b';

test.describe('a source that does not play', () => {
  test.use({ profile: 'fresh', gm: { name: 'Event Horizon', persist: true, values: { view: { on: true, player: true } } } });

  // Bandcamp's page shows the track has no file: the player goes on to the track's next source instead of waiting silent
  test('a Bandcamp track without audio plays from the next source', { tag: '@prod' }, async ({ page, inject }, testInfo) => {
    await page.goto(REL);
    await inject('event_horizon');
    const row = page.locator('.tr[data-row]').first();
    await row.waitFor();
    await row.hover();
    await row.locator('button.trp').click();
    const src = () => page.locator('#eh-ply .ply-dock iframe').first().getAttribute('src').catch(() => '');
    check(/youtube/.test(await until(src, v => /youtube/.test(v || ''), 30000) || ''), 'the track plays from YouTube Music, not the silent Bandcamp widget');
    await attachShot(testInfo, page.locator('#eh-ply'), 'player');
  });
});

// the bridge in a preloaded Bandcamp widget tries its track silently: played at volume 0 until its clock moves, then paused
// at the start, and 'probed' goes to the page; a widget whose clock never moves says nothing
test.describe('the silent probe', () => {
  test.use({ profile: 'fresh' });
  const setup = async (page, plays) => {
    await page.route('https://bandcamp.com/EmbeddedPlayer/**', route => route.fulfill({ contentType: 'text/html', body: '<button id="play">Play</button><audio></audio>' }));
    await page.setContent('<iframe src="https://bandcamp.com/EmbeddedPlayer/track=1/"></iframe>');
    await page.frameLocator('iframe').locator('#play').waitFor();
    const widget = page.frames().find(f => f.url().includes('bandcamp.com/EmbeddedPlayer/'));
    await widget.evaluate(plays => {
      const audio = document.querySelector('audio');
      let paused = true, position = 0;
      Object.defineProperties(audio, {
        paused: { get: () => paused }, readyState: { get: () => 4 },
        currentTime: { get: () => position, set: v => { position = v; } },
      });
      audio.pause = () => { paused = true; audio.dispatchEvent(new Event('pause')); };
      document.querySelector('#play').onclick = () => {
        paused = false; window.volAtPlay = -1; audio.dispatchEvent(new Event('play'));
        window.volAtPlay = audio.volume;
        if (plays) setTimeout(() => { position = 0.8; audio.dispatchEvent(new Event('timeupdate')); }, 300);
      };
    }, plays);
    const source = await readFile(process.env.EVENT_HORIZON_SRC || 'userscripts/event_horizon/event_horizon.user.js', 'utf8');
    await widget.evaluate(code => { new Function(code)(); }, source);
    await page.evaluate(() => { window.heard = []; addEventListener('message', ev => { if (ev.data && ev.data.ehPly) window.heard.push(ev.data.ehPly); }); });
    await page.locator('iframe').evaluate(f => f.contentWindow.postMessage({ ehPlyCmd: 'vol' }, '*'));
    await page.locator('iframe').evaluate(f => f.contentWindow.postMessage({ ehPlyCmd: 'probe' }, '*'));
    return widget;
  };

  test('a widget that plays is paused at its start and says probed', { tag: '@unit' }, async ({ page }) => {
    const widget = await setup(page, true);
    await expect.poll(() => page.evaluate(() => window.heard.includes('probed')), { timeout: 4000 }).toBe(true);
    expect(await widget.evaluate(() => ({ paused: document.querySelector('audio').paused, at: document.querySelector('audio').currentTime, vol: window.volAtPlay }))).toEqual({ paused: true, at: 0, vol: 0 });
  });

  test('a widget that never plays says nothing', { tag: '@unit' }, async ({ page }) => {
    await setup(page, false);
    await page.waitForTimeout(1500);
    expect(await page.evaluate(() => window.heard.includes('probed'))).toBe(false);
  });
});
