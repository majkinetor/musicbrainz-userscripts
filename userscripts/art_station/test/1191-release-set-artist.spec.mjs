import { test, check, until, idle, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Art Station' } });

// Thom Yorke: about a hundred releases, most with art
const ARTIST = '8ed2e0b3-aa4c-4e13-bec3-dc7393ed4d6b';
const PASTED = '425d8db9-88a3-31e2-bd23-b1a967626dd5';   // an OK Computer release, not his
// at document-start, as a manager runs it (before <html> exists in Playwright's init script)
const whenHtml = code => `(() => { const go = () => { ${code}
}; if (document.documentElement) go(); else new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); go(); } }).observe(document, { childList: true }); })();`;

// A release set from an artist's page (#1191): Artwork by the name opens every release of the artist in the page,
// read from ws/2, with editing on; a release pasted into the rail joins the set; Copy to… stages the selected
// images on another release of it.
test('an artist\'s releases open as a set; a pasted release joins it, and Copy to… stages images on it', { tag: '@sandbox' }, async ({ page, inject }, testInfo) => {
  test.setTimeout(600000);
  await inject('art_station', { atStart: true, transform: whenHtml });
  await page.goto(`https://test.musicbrainz.org/artist/${ARTIST}`, { waitUntil: 'domcontentloaded' });
  await idle(page);
  const btn = page.locator('#content h1 .as-set-btn');
  await until(() => btn.count(), n => n === 1);
  await btn.click();
  check(await page.evaluate(() => location.hash) === '#as-artwork', 'the set keeps its place in the address');
  check(await page.locator('#content').isHidden(), 'the set takes the page\'s place');
  await until(() => page.evaluate(() => window.__asTest.grp && window.__asTest.grp.set()), k => k === `artist:${ARTIST}`, { timeout: 300000 });
  const rail = page.locator('#as-set .as-gv-rail');
  const rows = await until(() => rail.locator('.as-rr').count(), n => n > 50, { timeout: 60000 });
  check(rows > 50, `editing starts on its own, every release of the artist on the rail (${rows})`);
  check(await page.evaluate(() => window.__asTest.grp.links()) >= rows, 'the releases\' links came with the set');
  check(/·/.test(await rail.locator('.as-rr b').first().textContent()), `a row names its release (${await rail.locator('.as-rr b').first().textContent()})`);
  await attachShot(testInfo, page.locator('#as-set'), 'artist');
  const note = await page.evaluate(() => window.__asTest.grp.note());
  check(note.includes('Art Station release set') && note.includes(`/artist/${ARTIST}`), `the edit note names the set (${note.replace(/\n/g, ' / ')})`);
  // paste a release of another artist into the rail
  await rail.locator('[data-grpadd="open"]').click();
  await rail.locator('.as-rr-addt').fill(`see https://test.musicbrainz.org/release/${PASTED} please`);
  await rail.locator('[data-grpadd="go"]').click();
  await until(() => page.evaluate(() => window.__asTest.grp.rels()), r => r.includes(PASTED), { timeout: 60000 });
  check(await until(() => rail.locator('.as-rr').count(), n => n === rows + 1) === rows + 1, 'the pasted release joins the rail');
  // Copy to…: the first release with art, its first image, onto the pasted release
  await page.locator('#as-set [data-gvview="one"]').click();
  const withArt = await rail.locator('.as-rr').evaluateAll(rs => (rs.find(r => !r.querySelector('.as-rr-no')) || {}).dataset?.grprel);
  await rail.locator(`.as-rr[data-grprel="${withArt}"]`).click();
  const card = page.locator('#as-root .as-card').first();
  await until(() => card.count(), n => n > 0, { timeout: 60000 });
  await page.click('.as-selall');
  const nsel = await until(() => page.locator('#as-root .as-card.sel').count(), n => n > 0);
  await page.locator('#as-root .as-bk-copy').click();
  const pop = page.locator('.as-copy-pop');
  await pop.locator('.as-cp-f').fill('OK Computer');
  await pop.locator(`input[value="${PASTED}"]`).check();
  check(/to 1 release/.test(await pop.locator('.as-pop-apply').textContent()), 'the window counts the releases picked');
  await pop.locator('.as-pop-apply').click();
  const plan = await until(() => page.evaluate(() => window.__asTest.grp.plan()), p => p && p.filter(o => o.kind === 'add' && o.rid === '425d8db9-88a3-31e2-bd23-b1a967626dd5').length >= nsel, { timeout: 120000 });
  check(plan.filter(o => o.kind === 'add' && o.rid === PASTED).length === nsel, `each selected image is an upload to the pasted release (${nsel})`);
  await rail.locator('[data-grprf="staged"]').click();
  await attachShot(testInfo, page.locator('#as-set'), 'copied');
  // back: the page again
  page.once('dialog', d => d.accept());
  await page.locator('.as-set-back').click();
  check(await until(() => page.locator('#as-set').count(), n => n === 0) === 0 && await page.locator('#content').isVisible(), 'Back gives the page again');
});
