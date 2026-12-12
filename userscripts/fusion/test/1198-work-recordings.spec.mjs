// #1198: a work page's add menu offers the work's recordings, as a release's does, and they land on the
// recording board. The sandbox work below has one recording.
import { test, check, until } from '../../../dev/test/harness.mjs';

const WORK = '37604b5c-9f95-4718-8258-4632357a577f';
test.use({ gm: { name: 'Fusion' } });

test('a work page adds its recordings to the pool', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await page.goto('https://test.musicbrainz.org/work/' + WORK);
  await inject('fusion', { waitFor: '__fusion' });
  await page.click('#fs-launch', { modifiers: ['Control'] });
  const labels = await page.locator('#fs-addmenu label span').allTextContents();
  check(labels.join('|') === 'This work|Its recordings', 'the menu offers the work and its recordings: ' + labels.join('|'));
  await page.locator('#fs-addmenu label', { hasText: 'Its recordings' }).locator('input').check();
  await page.locator('#fs-addmenu label', { hasText: 'This work' }).locator('input').uncheck();
  await page.click('#fs-addmenu [data-a="add"]');
  const ctr = page.locator('#fs-launch-ctrs .fs-ctr[data-type="recording"]');
  await until(() => ctr.count(), n => n === 1, { timeout: 60000 });
  check(await ctr.count() === 1, 'the recording counter shows');
  const log = (await page.evaluate(() => window.__fusion.getLogLines())).join('\n');
  check(/Work seed: 1 recording/.test(log), 'the work\'s recording was browsed');
  check(/Startup on https:\/\/test\.musicbrainz\.org\/work\//.test(log), 'the startup line carries the full URL');
});
