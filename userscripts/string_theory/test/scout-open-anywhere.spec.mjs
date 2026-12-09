// Open ISRC Scout, from the palette on a page with no release: Scout's window opens empty, and a release
// pasted into it adds its tracks, as on a release page
import { test, check, until, SANDBOX } from '../../../dev/test/harness.mjs';

const RELEASE = 'ec116461-5b0d-4c98-bb44-a4de5de63076';

// Ctrl+K, again until the palette shows: a press before the bundle's members have all started is lost
// (the nightly of 2026-12-05 and 2026-12-09)
async function openPalette(page) {
  for (let i = 0; i < 6 && !(await page.locator('#st-pal-q').isVisible()); i++) {
    await page.locator('body').click({ position: { x: 5, y: 5 } });
    await page.keyboard.press('Control+k');
    await page.locator('#st-pal-q').waitFor({ timeout: 2500 }).catch(() => {});
  }
  await page.waitForSelector('#st-pal-q', { timeout: 1000 });
}

test.use({ gm: { name: 'String Theory', values: { 'string_theory.off': ['event_horizon'] } } });

test('Open ISRC Scout opens an empty window on a page with no release, and takes a pasted release', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  test.setTimeout(120000);
  await page.goto(`${SANDBOX}/search/edits`, { waitUntil: 'load', timeout: 60000 });
  await inject('string_theory');
  check(!(await page.$('#ii-modal')), 'Scout does not run on a page with no release');
  await openPalette(page);
  await page.keyboard.type('Open ISRC Scout');
  const first = await until(() => page.$$eval('#st-pal-list .st-pal-i .st-pal-l', ls => ls.map(l => l.textContent)), l => l[0] === 'Open ISRC Scout', { timeout: 5000 });
  check(first[0] === 'Open ISRC Scout', `the palette has the command (${first.slice(0, 3)})`);
  await page.keyboard.press('Enter');
  const head = await until(() => page.evaluate(() => {
    const m = document.getElementById('ii-modal');
    return m && m.classList.contains('open') ? { t: m.querySelector('#ii-rel-title').textContent, rows: m.querySelectorAll('#ii-tbody tr[data-idx]').length, cfg: m.classList.contains('ii-cfgonly') } : null;
  }), h => h && h.t === 'No release', { timeout: 15000 });
  check(head && head.t === 'No release' && head.rows === 0 && !head.cfg, `the window opens, empty, not its settings (${JSON.stringify(head)})`);
  // no click into the window first: Ctrl+V goes in where the focus is, and the window has it
  check(await page.evaluate(() => document.getElementById('ii-modal').contains(document.activeElement)), 'the window has the focus');
  await page.evaluate(id => {
    const dt = new DataTransfer(); dt.setData('text/plain', `https://test.musicbrainz.org/release/${id}`);
    document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, RELEASE);
  const n = await until(() => page.locator('#ii-tbody tr[data-idx]').count(), c => c > 0, { timeout: 60000 });
  check(n > 0, `a pasted release adds its tracks (${n})`);
  // the settings' close closes the settings, not the window
  await page.click('#ii-setup-toggle');
  await page.waitForSelector('#ii-setup-pane.open', { timeout: 5000 });
  await page.click('#ii-setup-pane .mbu-cfg-x');
  await page.waitForTimeout(300);
  const st = await page.evaluate(() => ({ pane: document.querySelector('#ii-setup-pane').classList.contains('open'), win: document.querySelector('#ii-modal').classList.contains('open') }));
  check(!st.pane && st.win, `the settings close, the window stays (${JSON.stringify(st)})`);
  // the palette again: the running copy opens its window, no second one starts
  await page.keyboard.press('Escape');
  await openPalette(page);
  await page.keyboard.type('Open ISRC Scout');
  await page.keyboard.press('Enter');
  const again = await until(() => page.evaluate(() => ({ open: !!document.querySelector('#ii-modal.open'), n: document.querySelectorAll('#ii-modal').length })), a => a.open, { timeout: 10000 });
  check(again.open && again.n === 1, `the second time, the same window opens (${JSON.stringify(again)})`);
});
