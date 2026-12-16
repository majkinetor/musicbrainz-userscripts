// #680 Mission Control ↔ Art Station. Art Station also loads on the release page,
// where it has no UI and only answers Mission Control. The sandbox copy of Mocky's
// "Music Will Explain" links several platforms Art Station can source from; the card
// lists them, with the Cover Art Archive's state as its summary.
// Covers are sourced headless: a hidden frame of the cover-art page, where Art Station
// runs with mc_frame and posts the best cover back. The import itself asks the stores
// (#717: Art Station's image maximizer, through GM_xmlhttpRequest); here every store
// answers 404, so the frame finds no cover, quickly, and the card says so; the plumbing
// (frame, messages) is what's checked, and Execute has nothing to enter.
import { test, check, answerGm } from '../../../dev/test/harness.mjs';

// MusicBrainz's own scripts in a frame removed mid-load (Execute sources again) throw this
// a successful Execute would reload the page under the test (on by default since settings v2)
test.use({ gm: { name: 'Mission Control', values: { 'mc.settings': JSON.stringify({ v: 2, reloadAfter: false }) } }, pageErrors: ['MB is not defined'] });

const RELEASE = '54b7bca2-7ed6-4484-bdd3-fe35a3f33dda';

test('#680: Probe asks Art Station; covers are sourced in a hidden frame', { tag: ['@sandbox'] }, async ({ page, context, inject }) => {
  answerGm(context, ({ url }) => /^https:\/\/([^/]+\.)?musicbrainz\.org\//.test(url) || /coverartarchive\.org/.test(url) ? null : { status: 404, headers: 'content-type: text/plain', body: 'not here' });
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#content table.medium');
  await inject('mission_control', { waitFor: '__mcTest' });
  await inject('art_station');
  // a manager runs Art Station in the hidden frame too; here the test puts it there
  page.on('frameattached', async f => {
    await f.waitForLoadState('domcontentloaded').catch(() => {});
    if (/mc_frame=/.test(f.url())) await inject('art_station', { target: f }).catch(e => console.log('frame inject: ' + e.message));
  });
  await page.waitForFunction(() => window.__mcTest.found().as);
  check(await page.locator('#as-root').count() === 0, 'no Art Station gallery on the release page');

  await page.click('#mc-launch');
  await page.waitForSelector('#mc-root');
  await page.click('#mc-root [data-act="probe"]');
  await page.waitForSelector('#mc-root [data-card="as"] .mc-summary', { timeout: 120_000 });
  const summary = await page.locator('#mc-root [data-card="as"] .mc-summary').textContent();
  check(/Cover art/i.test(summary), `card summary: the cover art state (${summary})`);
  const rows = await page.locator('#mc-root [data-card="as"] .mc-line').count();
  check(rows > 0, `a row per linked platform AS can source from (${rows})`);
  check(await page.locator('#mc-root [data-card="as"] .mc-line svg').count() === rows, 'each with its platform icon');

  // #1209: the stores' rows have nothing to select, and with no cover found there is nothing for Execute to enter
  check(!(await page.locator('#mc-root [data-card="as"] .mc-pick').count()), 'the stores\' rows have nothing to select');
  await page.evaluate(() => { window.__mcTest.execute(true); });   // Dry run: the test hook only (#680)
  await page.getByText('Dry run done').waitFor();
  check(!(await page.locator('#mc-root [data-card="as"] .mc-applied').count()), 'Execute leaves Art Station out');
  await page.screenshot({ path: 'test-results/mc-680-as.png' });
});
