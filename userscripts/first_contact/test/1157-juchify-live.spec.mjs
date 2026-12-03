// #1157: Juchify, live. The button shows on an album page, and an album read from inside the page
// fetches the page again (same origin) and finds the album in its payload.
import { test, check } from '../../../dev/test/harness.mjs';

test.use({ profile: 'fresh', gm: { name: 'First Contact', values: { 'fc.settings': { mbCheck: 'off' } } }, pageErrors: 'ignore' });

test('Juchify: the button on an album page, the album read live', { tag: ['@env'] }, async ({ page, inject }) => {
  await page.goto('https://juchify.com/en/album/29');
  await inject('first_contact', { waitFor: '__fcTest' });
  await page.locator('#fc-root .fc-go').waitFor({ timeout: 15000 });
  const rel = await page.evaluate(() => window.__fcTest.providers.find(p => p.id === 'juchify').fetchRelease('29'));
  check(rel.title === "Vol. 27 - Merited Artiste Kim Gwang Suk's Solos 3" && rel.mediums[0].tracks.length === 14, `album 29 read: ${rel.title}, ${rel.mediums[0].tracks.length} tracks`);
});
