// #1226: Paste MBIDs: a type is picked, MBIDs pasted one per line, and each becomes an empty row of
// that type. A MusicBrainz link on a line brings its own type; a line without an MBID is left out,
// and a repeat is added once. The box starts with the clipboard's MBIDs. The page is a fixture routed
// on test.musicbrainz.org; nothing is submitted.
import { test, check, until } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Falcon' }, profile: 'fresh' });

test('#1226: add entities by pasting their MBIDs', { tag: '@sandbox' }, async ({ context, page, inject }) => {
  await context.route(/^https:\/\/test\.musicbrainz\.org\/falcon-paste-mbids-fixture$/, r => r.fulfill({
    status: 200, contentType: 'text/html; charset=utf-8',
    body: '<!doctype html><html><head><meta charset="utf-8"><title>Fixture</title></head><body><div id="page"></div></body></html>',
  }));
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'https://test.musicbrainz.org' });
  await page.setViewportSize({ width: 1100, height: 800 });
  await page.goto('https://test.musicbrainz.org/falcon-paste-mbids-fixture');
  await inject('falcon');
  await page.keyboard.press('Control+Alt+F');
  await until(() => page.evaluate(() => getComputedStyle(document.getElementById('falcon-panel') || document.body).display), v => v === 'flex');

  const A = '11111111-1111-4111-8111-111111111111', B = '22222222-2222-4222-8222-222222222222', C = '33333333-3333-4333-8333-333333333333';
  await page.evaluate(t => navigator.clipboard.writeText(t), `${A}\nnot an id\n${B}`);
  await page.click('#falcon-paste-mbids');
  const ta = page.locator('.falcon-pastemenu .falcon-paste-ta');
  await until(() => ta.inputValue(), v => v === `${A}\n${B}`);
  check(true, 'the box starts with the clipboard\'s MBIDs, the other line left out');
  await page.locator('.falcon-pastemenu input[value="recording"]').check();
  await ta.fill(`${A}\n${B}\n${A}\nhello\nhttps://test.musicbrainz.org/artist/${C}`);
  await page.locator('.falcon-pastemenu').screenshot({ path: 'test-results/falcon-1226-paste-mbids.png' });
  await page.click('.falcon-pastemenu [data-a="ok"]');
  const q = await page.evaluate(() => window.__falconTest.getQueue().map(i => i.entityType + ':' + i.mbid));
  console.log(JSON.stringify(q));
  check(q.join() === [`recording:${A}`, `recording:${B}`, `artist:${C}`].join(), `rows of the picked type, a link's own type, a repeat once (${q})`);
  check(!(await page.locator('.falcon-pastemenu').count()), 'the menu closes');
  const kept = await page.evaluate(() => GM_getValue('falcon:pasteMbidType'));
  check(kept === 'recording', `the type is remembered (${kept})`);
});
