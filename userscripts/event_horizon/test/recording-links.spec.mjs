import { test, check, until, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon' } });

// production only: the sandbox's copies of these recordings have no links
const ARTIST = '67fb65b5-6589-47f0-9371-8a40eb268dfb';   // Tommy Guerrero, about 300 recordings
const WORK = 'f8ec7e37-d000-46d0-8d07-c82bb13aa95a';     // Intro Lectric Chile Goat, one recording with links

test('an artist\'s Recordings page lists each recording\'s links', { tag: '@prod' }, async ({ page, inject }, testInfo) => {
  await page.goto(`https://musicbrainz.org/artist/${ARTIST}/recordings`);
  await inject('event_horizon');
  check(await until(() => page.locator('#s-rarecording thead th[data-collk]').count(), n => n === 1) === 1, 'the list has a Links column');
  const filled = await until(() => page.locator('#s-rarecording span[data-collk] a').count(), n => n > 0, { timeout: 30_000 });
  check(filled > 0, 'the rows show their links: ' + filled);
  await attachShot(testInfo, page.locator('#s-rarecording'), 'artist-recording-links');
});

test('a work\'s recordings list their links', { tag: '@prod' }, async ({ page, inject }, testInfo) => {
  await page.goto(`https://musicbrainz.org/work/${WORK}`);
  await inject('event_horizon');
  check(await until(() => page.locator('#s-rc thead th').last().textContent().catch(() => ''), t => t === 'Links') === 'Links', 'the list has a Links column');
  check(await page.locator('#s-rc tbody .lk a').count() > 0, 'the recording shows its links');
  await attachShot(testInfo, page.locator('#s-rc'), 'work-recording-links');
});

test('a click on a recording row opens the recording', { tag: '@prod' }, async ({ page, inject }) => {
  await page.goto(`https://musicbrainz.org/artist/${ARTIST}/recordings`);
  await inject('event_horizon');
  const row = page.locator('#s-rarecording tbody tr').filter({ has: page.locator('a[href*="/recording/"]') }).first();
  await row.waitFor();
  const href = await row.locator('a[href*="/recording/"]').first().getAttribute('href');
  await row.locator('td').nth(2).click();
  check(await until(() => page.url(), u => u.includes(href.replace(/^.*\/recording\//, '/recording/'))) !== '', 'the page moves to ' + href);
  check(page.url().includes(href.replace(/^.*\/recording\//, '/recording/')), 'now on the recording: ' + page.url());
});
