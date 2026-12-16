// #1209: once Art Station's gallery has said what it holds (mc:plan with best), the review lists its operations, one
// line each, and Execute runs Art Station only when there is one. The three reported cases:
//   1. the best cover taken out of the gallery, another store's taken in, the old front still marked for removal
//   2. the old front kept (keep), the new ones removed: nothing to enter, so Art Station isn't run
//   3. the best cover's row unselected on the card, the gallery still holding it: its lines still listed, and run
// A stand-in AS answers the probe and the apply and sends the plans, as the gallery does.
import { test, check, until } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Mission Control' } });

const RELEASE = 'e91b84a9-6b98-4d64-b4fc-753a9c674c4c';   // any sandbox release: the findings are the stand-in's

test('#1209: the review and Execute follow the gallery\'s operations', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  await page.setViewportSize({ width: 2400, height: 1000 });
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#content table.medium');
  await inject('mission_control', { waitFor: '__mcTest' });
  await page.evaluate(() => {
    const send = (t, d) => document.dispatchEvent(new CustomEvent(t, { detail: JSON.stringify(d) }));
    window.__applied = [];
    document.addEventListener('mc:probe', e => {
      const d = JSON.parse(e.detail);
      setTimeout(() => send('mc:findings', { id: 'as', run: d.run, findings: [{ key: 'Apple Music', name: 'Apple Music', url: 'https://music.apple.com/album/1', state: 'new', role: 'best' }],
        best: { provider: 'Apple Music', w: 3000, h: 3000, bytes: 2300000, of: 2, larger: true, replace: true, current: null } }), 50);
    });
    document.addEventListener('mc:apply', e => {
      const d = JSON.parse(e.detail);
      if (d.id !== 'as') return;
      window.__applied.push(d);
      setTimeout(() => send('mc:applied', { id: 'as', run: d.run, ok: true, sent: 1, note: 'entered' }), 30);
    });
    window.__plan = o => send('mc:plan', Object.assign({ id: 'as' }, o));
    send('mc:provider', { id: 'as', name: 'Art Station', version: 1, capabilities: ['probe', 'apply'] });
  });
  await page.click('#mc-launch');
  await page.waitForSelector('#mc-root');
  await page.click('#mc-root [data-act="probe"]');
  await page.locator('#mc-root [data-card="as"] #mc-as-slot').waitFor();
  const exec = () => page.locator('#mc-root [data-act="exec"]').textContent();
  const review = async () => {
    await page.click('#mc-root [data-act="exec"]');
    const p = page.locator('[data-rv="go"]').locator('xpath=ancestor::*[contains(@class,"mbu-ov-panel") or contains(@class,"mbu-ov")][1]');
    await page.locator('[data-rv="go"]').waitFor();
    const r = await p.evaluate(el => ({ head: el.querySelector('.mc-sec').textContent, lines: [...el.querySelectorAll('.mc-rv-i')].map(l => l.textContent.trim()) }));
    return r;
  };

  // 1. Tidal in, Apple Music out, the old front still marked for removal
  await page.evaluate(() => window.__plan({ ops: [{ kind: 'add', label: 'Add Front from Tidal, 3000×3000' }, { kind: 'remove', label: 'Remove Front, 1400×1400, the current front' }], more: 2, best: false, replace: true }));
  check(await until(() => exec(), v => v === 'Execute (2)') === 'Execute (2)', `case 1: two changes counted (${await exec()})`);
  let r = await review();
  check(JSON.stringify(r.lines) === JSON.stringify(['Add Front from Tidal, 3000×3000', 'Remove Front, 1400×1400, the current front']), `case 1: the review lists the gallery's operations (${JSON.stringify(r)})`);
  check(/Execute 2 changes/.test(r.head), `case 1: the review counts them (${r.head})`);
  await page.click('[data-rv="cancel"]');   // Execute is case 3's: a run that sends asks to reload the page after

  // 2. keep the old front, remove the new ones: nothing to enter, Art Station isn't run
  await page.evaluate(() => window.__plan({ ops: [], more: 0, best: false, replace: false }));
  await until(() => exec(), v => !/\(\d/.test(v));
  const before = await page.evaluate(() => window.__applied.length);
  check(await page.locator('#mc-root [data-act="exec"]').isDisabled(), `case 2: nothing to Execute (${await exec()})`);
  const cardTxt = await page.locator('#mc-root [data-card="as"]').textContent();
  check(/Not in the gallery/.test(cardTxt) && !/Execute enters it as/.test(cardTxt), 'case 2: the card says the best cover is left out: ' + cardTxt.slice(0, 300));

  // 3. the best cover's row unselected, the gallery still holding it and the removal
  await page.evaluate(() => window.__plan({ ops: [{ kind: 'add', label: 'Add Front from Apple Music, 3000×3000, the best cover' }, { kind: 'remove', label: 'Remove Front, 1400×1400, the current front' }], more: 1, best: true, replace: true }));
  const tick = page.locator('#mc-root [data-card="as"] .mc-pick .mc-tick').first();
  if (await tick.count()) await tick.click();
  r = await review();
  check(r.lines.length === 2 && /Apple Music/.test(r.lines[0]) && /current front/.test(r.lines[1]), `case 3: the review lists what the gallery holds (${JSON.stringify(r)})`);
  await page.click('[data-rv="go"]');
  check(await until(() => page.evaluate(() => window.__applied.length), n => n === before + 1) === before + 1, 'case 3: Execute runs Art Station');
  await page.screenshot({ path: 'test-results/mc-1209.png' });
});
