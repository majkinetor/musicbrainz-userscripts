import { test, check, until, idle, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Art Station' } });

const ARTIST = '8ed2e0b3-aa4c-4e13-bec3-dc7393ed4d6b';   // Thom Yorke
const PASTED = '425d8db9-88a3-31e2-bd23-b1a967626dd5';   // an OK Computer release
// at document-start, as a manager runs it (before <html> exists in Playwright's init script)
const whenHtml = code => `(() => { const go = () => { ${code}
}; if (document.documentElement) go(); else new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); go(); } }).observe(document, { childList: true }); })();`;

// All has the whole toolbar, working on the release in view (#1191): scrolling moves it, Add puts the drop zone in
// that release's section, a line parts the releases, and an empty one is tall enough to be the one in view
test('a release set\'s All has the toolbar, for the release in view', { tag: '@sandbox' }, async ({ page, inject }, testInfo) => {
  test.setTimeout(400000);
  await inject('art_station', { atStart: true, transform: whenHtml });
  await page.goto(`https://test.musicbrainz.org/artist/${ARTIST}`, { waitUntil: 'domcontentloaded' });
  await idle(page);
  await until(() => page.locator('#content h1 .as-set-btn').count(), n => n === 1);
  await page.locator('#content h1 .as-set-btn').click();
  await until(() => page.evaluate(() => window.__asTest.grp && window.__asTest.grp.set()), k => k === `artist:${ARTIST}`, { timeout: 300000 });
  const rail = page.locator('#as-set .as-gv-rail');
  await until(() => rail.locator('.as-rr').count(), n => n > 50, { timeout: 60000 });
  // editing starts with the list, while the art is read; Pause holds the reading
  const pause = page.locator('#as-set [data-gvpause]');
  if (await pause.count()) {
    await pause.click();
    await until(() => pause.textContent(), t => /Resume/.test(t));
    const read = async () => +((await page.locator('#as-set').textContent()).match(/Reading (\d+) of/) || [0, -1])[1];
    const a = await read(); await page.waitForTimeout(2500);
    check(a >= 0 && await read() === a, `Pause holds the reading (${a})`);
    await pause.click();
    await until(() => read(), n => n === -1 || n > a, { timeout: 60000 });
  } else console.log('the art was read before editing showed; Pause not tried');
  await until(() => page.locator('#as-set [data-gvpause]').count(), n => n === 0, { timeout: 300000 });
  await page.locator('#as-set [data-gvview="all"]').click();
  for (const b of ['.as-add', '.as-src', '.as-mh']) check(await page.locator(`#as-root ${b}`).isVisible(), `All shows ${b}`);
  check(await page.locator('#as-root .as-grp-hr:visible').count() > 10, 'a line parts the releases');
  const empty = page.locator('#as-root .as-grp-empty').first();
  if (await empty.count()) check((await empty.boundingBox()).height >= 140, 'an empty release is tall');
  // scroll to the 20th release: it is the one the toolbar works on
  const rid = await page.locator('#as-root .as-sec[data-grprel]').nth(20).getAttribute('data-grprel');
  await rail.locator(`.as-rr[data-grprel="${rid}"]`).click();
  await until(() => rail.locator('.as-rr.on').getAttribute('data-grprel'), r => r === rid);
  await page.mouse.wheel(0, 40); await page.waitForTimeout(400);
  const on = await rail.locator('.as-rr.on').getAttribute('data-grprel');
  check(await page.locator('#as-root .as-sec.as-cur').getAttribute('data-grprel') === on && await page.locator('#as-root .as-cur').count() === 2, 'the release in view is marked in the gallery');
  await page.locator('#as-root .as-add').click();
  const dz = page.locator('#as-root .as-dropzone');
  check(await dz.count() === 1 && await dz.getAttribute('data-grprel') === on, `Add opens the drop zone in the release in view (${on})`);
  await attachShot(testInfo, page.locator('#as-set'), 'all');
  // right-drag down 5 rows selects them; right-drag again over them unselects
  const box = async i => { const bb = await rail.locator('.as-rr').nth(i).boundingBox(); return [bb.x + 60, bb.y + bb.height / 2]; };
  const drag = async (i, j) => { await page.mouse.move(...await box(i)); await page.mouse.down({ button: 'right' }); await page.mouse.move(...await box(j), { steps: 3 }); await page.mouse.up({ button: 'right' }); };
  await rail.locator('.as-rr').nth(1).scrollIntoViewIfNeeded();
  await drag(1, 5);
  check(await until(() => rail.locator('.as-rr.pk').count(), n => n === 5) === 5, 'a right-drag over 5 rows selects them');
  check(/5/.test(await rail.locator('.as-rr-pk').textContent()), 'the rail counts them');
  await drag(2, 3);
  check(await until(() => rail.locator('.as-rr.pk').count(), n => n === 3) === 3, 'a right-drag over selected rows unselects them');
});

// the palette's release set on a page with none of its own: empty, + Releases fills it
test('the palette opens a release set anywhere, filled with + Releases', { tag: '@sandbox' }, async ({ page, inject }, testInfo) => {
  test.setTimeout(300000);
  await inject('art_station', { atStart: true, transform: whenHtml });
  await page.goto('https://test.musicbrainz.org/search?query=radiohead&type=artist', { waitUntil: 'domcontentloaded' });
  await idle(page);
  const cmds = await until(() => page.evaluate(() => window.__mbuPalette && window.__mbuPalette['Art Station'] && window.__mbuPalette['Art Station']().map(c => c.label)), c => c && c.length === 1);
  check(/Release set/.test(cmds[0]), `the palette offers a release set (${cmds[0]})`);
  await page.evaluate(() => window.__mbuPalette['Art Station']()[0].run());
  check(await until(() => page.locator('#as-set').count(), n => n === 1) === 1, 'the set opens');
  await until(() => page.evaluate(() => window.__asTest.grp && window.__asTest.grp.set()), k => k === 'own:set', { timeout: 60000 });
  const rail = page.locator('#as-set .as-gv-rail');
  await rail.locator('[data-grpadd="open"]').click();
  await rail.locator('.as-rr-addt').fill(`https://test.musicbrainz.org/release/${PASTED}`);
  await rail.locator('[data-grpadd="go"]').click();
  await until(() => page.evaluate(() => window.__asTest.grp.rels()), r => r.includes(PASTED), { timeout: 60000 });
  check(await until(() => rail.locator('.as-rr').count(), n => n === 1) === 1, 'the pasted release is on the rail');
  await attachShot(testInfo, page.locator('#as-set'), 'own');
});

// with Event Horizon, Artwork is an item in the header's row, as on a release group, not a button by the name
test.describe('with Event Horizon', () => {
  test.use({ gm: { name: 'String Theory' } });
  test('Artwork is in the header\'s row and opens the set', { tag: '@sandbox' }, async ({ page, inject }) => {
    test.setTimeout(300000);
    await inject('string_theory', { atStart: true, transform: whenHtml });
    await page.goto('https://test.musicbrainz.org/label/14221f01-8939-4ea0-b8f1-b5a21beae80a', { waitUntil: 'domcontentloaded' });
    await idle(page);
    const item = page.locator('#app .kicker .acts > [data-eh-menu-item="art-station:artwork"]');
    check(await until(() => item.count(), n => n === 1, { timeout: 30000 }) === 1, 'Artwork is in the row, not in More');
    check(await page.locator('.as-set-btn').count() === 0, 'no button by the name');
    await item.click();
    check(await until(() => page.locator('#as-set').count(), n => n === 1) === 1, 'the item opens the set');
  });
  // a release group series: Artwork in the row, the set every release of its release groups
  test('a release group series\' Artwork has the releases of its release groups', { tag: '@sandbox' }, async ({ page, inject }, testInfo) => {
    test.setTimeout(300000);
    const SER = '3048a8dc-49df-4b06-93cf-a090033018b7';   // Hittiparaati
    await inject('string_theory', { atStart: true, transform: whenHtml });
    await page.goto(`https://test.musicbrainz.org/series/${SER}`, { waitUntil: 'domcontentloaded' });
    await idle(page);
    const item = page.locator('#app .kicker .acts > [data-eh-menu-item="art-station:artwork"]');
    check(await until(() => item.count(), n => n === 1, { timeout: 30000 }) === 1, 'Artwork is in the series\' row');
    await item.click();
    await until(() => page.evaluate(() => window.__asTest.grp && window.__asTest.grp.set()), k => k === `series:${SER}`, { timeout: 300000 });
    const n = await until(() => page.locator('#as-set .as-gv-rail .as-rr').count(), c => c > 3, { timeout: 120000 });
    check(n > 3, `the rail lists the release groups' releases (${n})`);
    await attachShot(testInfo, page.locator('#as-set'), 'rg-series');
  });
});
