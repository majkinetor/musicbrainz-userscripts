import { test, check, until, attachShot, idle } from '../../../dev/test/harness.mjs';
import { RELEASE } from '../../art_station/test/as.mjs';

test.use({ gm: { name: 'Event Horizon' } });

// a release's History: its edits grouped into bursts, a group opening to its edits, the group switch regrouping them
test('the history page groups a release\'s edits', { tag: '@sandbox' }, async ({ page, inject }, testInfo) => {
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}/edits`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await idle(page);
  await inject('event_horizon');
  check(await until(() => page.locator('.hist .hgrp').count(), n => n > 0) > 0, 'the edits show as groups');
  check(await until(() => page.locator('.arthd h1 a:not(.rg-l)').count(), n => n === 1) === 1, 'the title links back to the release');
  check(await page.locator('.arthd .ab.on[href$="/edits"]').count() === 1, 'History is the open tab');
  check(await page.locator('.hday').count() > 0, 'bursts sit under day headers');
  await page.locator('.hgrp .hgh').first().click();
  check(await until(() => page.locator('.hgrp.open .hed, .hgrp.open .hrun').count(), n => n > 0) > 0, 'a group opens to its edits');
  await page.locator('[data-hgrp="type"]').click();
  check(await until(() => page.locator('.hday').count(), n => n === 0) === 0, 'grouped by type, no day headers');
  check(await page.locator('.hist .hgrp').count() > 0, 'grouped by type, the groups show');
  await page.locator('[data-hgrp="entity"]').click();
  check(await until(() => page.locator('.hist .hgrp .hgh a[href*="/release/"]').count(), n => n > 0) > 0, 'grouped by entity, a group names the release');
  await page.locator('[data-hgrp="day"]').click();
  await page.locator('.hgrp .hgh').first().click();
  check(await until(() => page.locator('.hgrp.open .hwho').count(), n => n > 0) > 0, 'grouped by day, each edit names its editor');
  check(await page.locator('.hed .hnc').count() > 0, 'an edit with notes shows their count');
  const noted = page.locator('.hgrp.open .hed:has(.hnc) > summary:visible').first();
  if (await noted.count()) { await noted.click(); check(await until(() => page.locator('.hed[open] .hnote').count(), n => n > 0) > 0, 'an opened edit shows its notes'); }
  check(await page.locator('.hdt span.artwork-image:not(:has(img))').count() === 0, 'every cover in the details has its thumbnail');
  await page.locator('.hgrp .hgh').nth(1).click({ button: 'right' });
  check(await until(() => page.locator('.hgrp:not(.open)').count(), n => n === 0) === 0, 'a right-click on a closed group opens every group');
  const row = page.locator('.hgrp.open .hgb > details > summary:visible').first();
  const n = await page.locator('.hgrp.open').first().locator('.hgb > details').count();
  await row.click({ button: 'right' });
  check(await page.locator('.hgrp.open').first().locator('.hgb > details[open]').count() === n, 'a right-click on a row opens its siblings');
  await page.locator('[data-hgrp="notes"]').click();
  const notes = await until(() => page.locator('.hist .hnli').count(), n => n > 0);
  check(notes > 0, 'grouped by notes, the notes show');
  const keys = await page.locator('.hist .hnli > .hnote').evaluateAll(ns => ns.map(n => (n.querySelector('.hnh a') || {}).textContent + '|' + (n.querySelector('.hnt') || n).textContent));
  check(new Set(keys).size === keys.length, 'grouped by notes, each note shows once');
  check(await page.locator('.hist .hnli .hnon a[href*="/edit/"]').count() >= notes, 'grouped by notes, each note links its edits');
  await page.locator('.hist .hnli > .hnote > summary').first().click({ button: 'right' });
  check(await until(() => page.locator('.hist .hnli > .hnote[open]').count(), n => n === 0) === 0, 'grouped by notes, a right-click on a note folds every note');
  check(await page.locator('.hist .hnli .hnon a').first().isVisible() === false, 'grouped by notes, a folded note hides its edits');
  check(/\d+ edits?/.test(await page.locator('.hist .hnli .hne').first().innerText()), 'grouped by notes, a folded note says how many edits');
  await page.locator('.hist .hnli > .hnote > summary').first().click({ button: 'right' });
  await attachShot(testInfo, page, 'history');
  if (process.env.EH_SHOT) await page.screenshot({ path: process.env.EH_SHOT, fullPage: true });
});

// MusicBrainz's other edit lists open in the same viewer: open edits, under their own title
test('open edits show in the history viewer', { tag: '@sandbox' }, async ({ page, inject }, testInfo) => {
  await page.goto('https://test.musicbrainz.org/edit/open', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await idle(page);
  await inject('event_horizon');
  check(await until(() => page.locator('.arthd h1').textContent(), t => /Open edits/.test(t || '')), 'the title names the list');
  check(await until(() => page.locator('.hist .hgrp, .hist .hmore').count(), n => n > 0) > 0, 'the edits or their count show');
  await attachShot(testInfo, page, 'open-edits');
  if (process.env.EH_SHOT) await page.screenshot({ path: process.env.EH_SHOT.replace(/\.png$/, '-open.png'), fullPage: true });
});

// a single edit opens in the same viewer: the release it touches above, the edit open with its changes
test('a single edit shows in the history viewer', { tag: '@sandbox' }, async ({ page, inject }, testInfo) => {
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}/edits`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await idle(page);
  const id = await page.locator('.edit-list .edit-header h2 a').first().getAttribute('href');
  await page.goto('https://test.musicbrainz.org' + id, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await idle(page);
  await inject('event_horizon');
  check(await until(() => page.locator('.hist .hed.one[open] .hdt table.details').count(), n => n === 1) === 1, 'the edit shows open with its changes');
  check(await page.locator('.hist .hbar').count() === 0, 'no group bar for one edit');
  check(await until(() => page.locator('.arthd h1 a:not(.rg-l)').count(), n => n === 1) === 1, 'the release it touches heads the page');
  await attachShot(testInfo, page, 'edit');
  if (process.env.EH_SHOT) await page.screenshot({ path: process.env.EH_SHOT, fullPage: true });
});

test('an open edit takes your vote and a note in place, and your votes open as a history', { tag: ['@sandbox', '@login', '@env'] }, async ({ page, inject }, testInfo) => {
  await page.goto('https://test.musicbrainz.org/edit/open');
  await inject('event_horizon');
  await page.getByText(/^1 edit · /).first().click();
  const first = page.locator('details.hed', { has: page.locator('.hvote') }).first();
  check(await until(() => first.count(), n => n > 0) > 0, 'an open edit shows the vote buttons');
  const id = (await first.locator('summary a.d').getAttribute('href')).split('/').pop();
  // that edit by its id: a later page can bring a newer edit into its burst, and the first one is then another edit
  const ed = page.locator('details.hed', { has: page.locator(`summary a.d[href$="/edit/${id}"]`) });
  if (!(await ed.evaluate(x => x.open))) await ed.locator('summary .hty').click();
  const pick = (await ed.locator('.hvote button.v-1').getAttribute('aria-checked')) === 'true' ? 'v-2' : 'v-1';
  await ed.locator('.hvote button.' + pick).click();
  check(await until(() => ed.locator('.hvote button.' + pick).getAttribute('aria-checked'), v => v === 'true') === 'true', 'the vote button lights');
  const note = 'EH test note ' + Date.now();
  // the note icon beside the date opens the form. It shows only under the mouse, and the vote can mount the row
  // again a moment later, with the form shut: the new row is not hovered until the mouse moves, so hover, open,
  // fill and send again until the send goes out (a click that fails sends nothing)
  await until(async () => {
    const ok = p => p.then(() => true, () => false);
    await ed.locator('summary .hty').hover();
    if (!await ed.locator('.hnadd textarea').isVisible() && !await ok(ed.locator('summary .hnico').click({ timeout: 2000 }))) return false;
    return await ok(ed.locator('.hnadd textarea').fill(note, { timeout: 2000 })) && ok(ed.locator('.hnadd > button[type="submit"]').click({ timeout: 2000 }));
  }, Boolean);
  check(await until(() => ed.locator('.hnote', { hasText: note }).count(), n => n > 0) > 0, 'the note shows under the edit');
  await page.goto('https://test.musicbrainz.org/edit/' + id);
  const mine = await until(() => page.evaluate(() => (document.querySelector('.voteopts input:checked') || {}).value), v => v != null);
  check(mine === (pick === 'v-1' ? '-1' : '-2'), 'MusicBrainz keeps the vote: ' + mine);
  check(await page.getByText(note).count() > 0, 'MusicBrainz keeps the note, and the vote with it');
  await page.goto('https://test.musicbrainz.org/user/majkinetor/votes');
  await inject('event_horizon');
  check(await until(() => page.locator('h1').first().textContent(), x => x === 'Votes') === 'Votes', 'your votes open as a history');
  await attachShot(testInfo, page, 'votes');
});

// the notes left on your edits open in the same viewer, each edit with its notes
test('notes received show in the history viewer', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  await page.goto('https://test.musicbrainz.org/edit/notes-received', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await idle(page);
  await inject('event_horizon');
  check(await until(() => page.locator('.arthd h1').textContent(), t => /Notes received/.test(t || '')), 'the title names the list');
  check(await until(() => page.locator('.hist .hgrp, .hist .hmore').count(), n => n > 0) > 0, 'the edits show');
  await page.locator('.hgrp .hgh').first().click();
  check(await until(() => page.locator('.hist .hnote').count(), n => n > 0) > 0, 'an edit carries its notes');
  await attachShot(testInfo, page, 'notes-received');
});
