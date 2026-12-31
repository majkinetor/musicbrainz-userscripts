import { test, expect, check, until, attachShot, requireLogin } from '../../../dev/test/harness.mjs';

const RELEASE = 'fdb4fbd8-fcc9-4469-b3a4-a91c1975dde5';   // one Discogs link, so Credit Hoarder has a source
test.use({ gm: { name: 'String Theory', values: { 'ch.interface': 'dock', 'gt-interface': 'dock' } } });

// The editor's frame hands its launchers to the page's dock: a panel opened from one stands beside the button that was
// clicked (the dock is drawn over the frame), not by the hidden launcher in the frame, and stays there as the page scrolls
test('a launcher\'s panel in the relationship frame opens beside its button in the page', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  const whenHtml = code => `(() => { const go = () => { ${code}
}; if (document.documentElement) go(); else new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); go(); } }).observe(document, { childList: true }); })();`;
  await inject('string_theory', { atStart: true, transform: whenHtml });
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}`, { waitUntil: 'domcontentloaded', timeout: 25000 });
  await requireLogin(page);
  await page.waitForSelector('#app .hero', { timeout: 25000 });
  await page.locator(`#app a[href$="/release/${RELEASE}/edit-relationships"]`).first().dispatchEvent('click');
  const fr = page.frameLocator('#eh-relframe');
  // Chromium doesn't always run an init script in this frame's document, so it is given the script here if it has none
  const frame = await (await page.locator('#eh-relframe').elementHandle()).contentFrame();
  await fr.locator('#tracklist').waitFor({ timeout: 25000 });
  const has = await frame.evaluate(() => document.documentElement.hasAttribute('data-eh-embed'));
  if (!has) await inject('string_theory', { target: frame });
  await expect(page.locator('#mbu-stand-ch-dock')).toBeAttached({ timeout: 25000 });
  await expect(page.locator('#mbu-stand-gt-dock')).toBeAttached({ timeout: 25000 });
  if (!await page.evaluate(() => document.documentElement.hasAttribute('data-mbu-dock-open'))) await page.locator('#mbu-dock').click();
  for (const [stand, sel] of [['#mbu-stand-ch-dock', '.ch-dock-pop'], ['#mbu-stand-gt-dock', '.gt-toolbar.gt-dock-open']]) {
    const gap = async () => { const p = await fr.locator(sel).boundingBox(), b = await page.locator(stand).boundingBox(); return p && b ? [Math.round(b.x - p.x - p.width), Math.round(b.y + b.height - p.y - p.height)] : null; };
    const by = v => !!v && v[0] >= 0 && v[0] <= 16 && Math.abs(v[1]) <= 3;
    await page.locator(stand).click();
    await expect(fr.locator(sel)).toBeVisible();
    await attachShot(testInfo, page, stand.slice(11));
    let g = await until(gap, by, 5000);
    check(by(g), `${sel} is right beside its button (gaps ${g})`);
    await page.evaluate(() => scrollTo(0, 150));
    g = await until(gap, by, 5000);
    check(by(g), `and still after the page scrolls (gaps ${g})`);
    await page.evaluate(() => scrollTo(0, 0));
    await page.locator(stand).click();
    await expect(fr.locator(sel)).toHaveCount(0);
  }
});
