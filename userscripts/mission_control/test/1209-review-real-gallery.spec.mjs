// #1209, both scripts for real: the review lists exactly what Art Station's gallery will enter (the card's
// "Execute:" line under the gallery, which is the gallery's own plan), with the best cover in, and again with its
// source row unselected on the card. Read-only: the review is cancelled, nothing is applied.
import { test, check, until } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Mission Control', values: { 'mc.settings': JSON.stringify({ v: 2, reloadAfter: false }) } }, pageErrors: ['MB is not defined'] });

const RELEASE = '1c0d1707-e032-48a4-acd8-dbaac77be17f';   // as 784-embedded-gallery: Discogs front and back to take in

test('#1209: the review lists the real gallery\'s operations', { tag: ['@sandbox', '@web'] }, async ({ page, inject }) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#content table.medium');
  await inject('mission_control', { waitFor: '__mcTest' });
  await inject('art_station');
  page.on('frameattached', async f => {
    await f.waitForLoadState('domcontentloaded').catch(() => {});
    if (/mc_frame=/.test(f.url())) await inject('art_station', { target: f }).catch(e => console.log('frame inject: ' + e.message));
  });
  await page.waitForFunction(() => window.__mcTest.found().as);
  await page.click('#mc-launch');
  await page.waitForSelector('#mc-root');
  await page.click('#mc-root [data-act="probe"]');
  await page.locator('#mc-root #mc-as-slot').waitFor({ timeout: 200_000 });
  const planLine = () => page.evaluate(() => { const e = document.querySelector('#mc-root .mc-ax-plan'); return e ? e.textContent.replace(/^Execute:\s*/, '').split(' · ') : []; });
  const review = async () => {
    await page.click('#mc-root [data-act="exec"]');
    await page.locator('[data-rv="go"]').waitFor();
    const lines = await page.evaluate(() => { const p = document.querySelector('[data-rv="go"]').closest('.mbu-ov-body'); const as = [...p.querySelectorAll('.mc-rv-i')].map(l => l.textContent.trim()); return as; });
    await page.click('[data-rv="cancel"]');
    return lines;
  };
  const plan1 = await until(planLine, v => v.length > 0, 60_000);
  console.log('plan with the best cover: ' + JSON.stringify(plan1));
  const r1 = await review();
  console.log('review: ' + JSON.stringify(r1));
  check(plan1.length && plan1.every(l => r1.includes(l)) && r1.length === plan1.length, `the review is the gallery's plan (${JSON.stringify({ plan1, r1 })})`);
  check(plan1.some(l => / from .*, \d+×\d+/.test(l)), `an upload names its store and size (${JSON.stringify(plan1)})`);

  // the best cover's source row unselected: the gallery takes it out, the review follows
  await page.locator('#mc-root [data-card="as"] .mc-pick .mc-tick').first().click();
  const plan2 = await until(planLine, v => JSON.stringify(v) !== JSON.stringify(plan1), 30_000);
  console.log('plan without it: ' + JSON.stringify(plan2));
  const ex = await page.locator('#mc-root [data-act="exec"]').isDisabled();
  if (plan2.length) {
    const r2 = await review();
    check(plan2.every(l => r2.includes(l)) && r2.length === plan2.length, `unselected: the review is the gallery's plan (${JSON.stringify({ plan2, r2 })})`);
  } else check(ex, 'unselected with nothing left: Execute is off');
  await page.screenshot({ path: 'test-results/mc-1209-real.png' });
});
