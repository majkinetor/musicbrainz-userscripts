import { test, check, until, idle, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Art Station' } });

// OK Computer: 38 releases, 29 with art, so some have none
const RG = 'b1392450-e666-3926-a536-22c65f834433';

// A release set (#1191): editing a release group's artwork lists every release on a rail, the empty ones too;
// One shows a release's gallery with adding on, All every release in one scroll; a file dropped on a rail row is
// staged on that release and goes into the plan as its upload.
test('a release group\'s rail lists every release and stages a drop on its release', { tag: '@sandbox' }, async ({ page, inject }, testInfo) => {
  test.setTimeout(600000);
  await page.goto(`https://test.musicbrainz.org/release-group/${RG}`, { waitUntil: 'domcontentloaded' });
  await idle(page);
  await inject('event_horizon');
  await page.locator(`#app a[href$="/release-group/${RG}/artwork"]`).first().click();
  await until(() => page.evaluate(() => location.pathname), p => p.endsWith('/artwork'));
  await inject('art_station');
  const gv = page.locator('#app #as-gslot .as-gv');
  await until(() => gv.locator('[data-gvchip="merge"]').count(), n => n > 0, { timeout: 60000 });
  await gv.locator('[data-gvchip="merge"]').click();   // no look-alikes to wait for
  await until(() => gv.locator('[data-gvedmode]:not([disabled])').count(), n => n > 0, { timeout: 300000 });
  const total = await page.evaluate(() => document.querySelectorAll('#app #as-gslot .as-gv-sec').length);
  await gv.locator('[data-gvedmode]').click();
  const rail = gv.locator('.as-gv-rail');
  const rows = await until(() => rail.locator('.as-rr').count(), n => n > 0);
  check(rows > total, `the rail lists every release, the empty ones too (${rows} rows, ${total} with art)`);
  // the rail is wide by default and its edge drags it wider (kept in the settings)
  const rw = () => rail.evaluate(e => e.getBoundingClientRect().width);
  const w0 = await rw();
  check(w0 >= 340, `the rail is wide by default (${Math.round(w0)} px)`);
  const gb = await rail.locator('.as-rr-grip').boundingBox();
  await page.mouse.move(gb.x + gb.width / 2, gb.y + 40); await page.mouse.down(); await page.mouse.move(gb.x + gb.width / 2 + 80, gb.y + 40, { steps: 4 }); await page.mouse.up();
  const w1 = await until(rw, w => w > w0 + 50);
  check(w1 > w0 + 50, `dragging its edge widens it (${Math.round(w0)} → ${Math.round(w1)} px)`);
  await rail.locator('.as-rr-grip').dblclick();
  check(Math.abs(await until(rw, w => Math.abs(w - w0) < 2) - w0) < 2, 'a double-click on the edge gives the default back');
  const empty = await page.locator('#as-root .as-grp-empty').count();
  check(empty === rows - total, `All has a drop place for each empty release (${empty})`);
  check(await until(() => page.evaluate(() => window.__asTest.grp.links()), n => n >= rows) >= rows, 'the releases\' links were read with the set');
  await attachShot(testInfo, gv, 'all');
  // No front: the empty releases at least
  const nf = await rail.locator('[data-grprf="nofront"] b').textContent();
  check(+nf >= empty, `No front counts the releases without one (${nf})`);
  // One: a single release, its sources on
  await gv.locator('[data-gvview="one"]').click();
  check(await page.locator('#as-root .as-sec[data-grprel]').count() === 1, 'One shows a single release');
  check(await page.locator('#as-root .as-src').isVisible(), 'One has the sources button');
  const c0 = await page.evaluate(() => window.__asTest.grp.cur());
  await page.locator('body').click({ position: { x: 5, y: 5 } }).catch(() => {});
  await page.keyboard.press('j');
  const c1 = await until(() => page.evaluate(() => window.__asTest.grp.cur()), c => c !== c0);
  check(c1 !== c0 && await page.evaluate(() => window.__asTest.grp.mbid()) === c1, `j moves to the next release and adding goes to it (${c0} → ${c1})`);
  // a drop on an empty release's row stages the file there, without switching to it
  const tgt = await rail.locator('.as-rr').evaluateAll(rs => (rs.find(r => r.querySelector('.as-rr-no')) || {}).dataset?.grprel);
  check(!!tgt, `an empty release on the rail (${tgt})`);
  await page.evaluate(async rid => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 600; const x = cv.getContext('2d'); x.fillStyle = '#c33'; x.fillRect(0, 0, 600, 600);
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    const dt = new DataTransfer(); dt.items.add(new File([blob], 'front.png', { type: 'image/png' }));
    const row = document.querySelector(`.as-gv-rail .as-rr[data-grprel="${rid}"]`);
    row.dispatchEvent(new DragEvent('dragover', { dataTransfer: dt, bubbles: true, cancelable: true }));
    row.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, tgt);
  const plan = await until(() => page.evaluate(() => window.__asTest.grp.plan()), p => p && p.some(o => o.kind === 'add'));
  check(plan.some(o => o.kind === 'add' && o.rid === tgt), `the drop is an upload to that release (${JSON.stringify(plan)})`);
  check(await page.evaluate(() => window.__asTest.grp.cur()) === c1, 'the gallery stays on its release');
  check(await rail.locator(`.as-rr[data-grprel="${tgt}"] .as-rr-st`).count() === 1, 'the row says a change is staged');
  await rail.locator('[data-grprf="staged"]').click();
  check(await rail.locator('.as-rr').count() === 1, 'Staged lists that release alone');
  await attachShot(testInfo, gv, 'staged');
  // Enter edit names the upload with its release
  await page.locator('#as-root .as-commit').click();
  const op = page.locator('#as-commit .as-cm-op').first();
  check(/Add/.test(await op.textContent()), `the commit window has the upload (${(await op.textContent()).trim().slice(0, 80)})`);
  await page.locator('#as-commit .as-cm-cancel').click();
  // All's Fronts: a tile per release the rail lists (Staged: the one), the staged front marked; a click previews it, a right-click drops it
  await gv.locator('[data-gvview="all"]').click();
  check(await page.locator('#as-root .as-sec[data-grprel]').count() === 1, "All's Sections show the releases the rail lists, Staged's one");
  await gv.locator('[data-gvsheet="fronts"]').click();
  const fr = page.locator('#as-root .as-fronts .as-fr');
  check(await until(() => fr.count(), n => n > 0) === 1, 'Fronts has a tile for each release on the rail');
  check(await fr.first().evaluate(e => e.classList.contains('st')), 'the staged front is marked');
  await attachShot(testInfo, gv, 'fronts');
  await fr.first().locator('.as-fr-im').click();
  check(await until(() => page.locator('#as-lb').isVisible(), v => v) && (await page.evaluate(() => window.__asTest.grp.plan())).some(o => o.kind === 'add'), 'a click previews it and keeps it');
  await page.keyboard.press('Escape');
  await until(() => page.locator('#as-lb').isVisible(), v => !v);
  await fr.first().locator('.as-fr-im').click({ button: 'right' });
  check(!(await until(() => page.evaluate(() => window.__asTest.grp.plan()), p => !p.some(o => o.kind === 'add'))).some(o => o.kind === 'add'), 'a right-click drops it');
  await rail.locator('[data-grprf="all"]').click();
  check(await until(() => fr.count(), n => n === rows) === rows, `All's rail gives every release a tile (${rows})`);
  await gv.locator('[data-gvsheet="sections"]').click();
  // Exclude: ⊘ on a row folds it away, leaves every count and the commit; it is kept for the set; ⊘ again brings it back
  const x1 = await rail.locator('.as-rr').first().getAttribute('data-grprel');
  await rail.locator('.as-rr').first().hover();
  await rail.locator('.as-rr').first().locator('[data-grpx]').click();
  check((await until(() => page.evaluate(() => window.__asTest.grp.excl()), e => e.length === 1))[0] === x1, `⊘ excludes the release (${x1})`);
  check(await rail.locator('[data-grprf="all"] b').textContent() === String(rows - 1), 'an excluded release leaves the counts');
  check(await page.locator(`#as-root .as-sec[data-grprel="${x1}"]`).count() === 0, 'All leaves it out');
  await rail.locator('[data-grprf="excluded"]').click();
  check(await rail.locator('.as-rr').count() === 1, 'Excluded lists it');
  await rail.locator('.as-rr').first().hover();
  await rail.locator('.as-rr').first().locator('[data-grpx]').click();
  check((await until(() => page.evaluate(() => window.__asTest.grp.excl()), e => !e.length)).length === 0, '⊘ again brings it back');
  await rail.locator('[data-grprf="all"]').click();
  // shift-click selects a range; Best front on the selection gives each row a result and ends on Staged and Fronts
  const r2 = rail.locator('.as-rr');
  await r2.nth(1).click(); await r2.nth(2).click({ modifiers: ['Shift'] });
  check(await rail.locator('.as-rr.pk').count() === 2, 'shift-click selects a range of releases');
  await rail.locator('[data-grpbf="menu"]').click();
  await rail.locator('input[name="as-bf-sc"][value="sel"]').check();
  check(/Find 2 fronts/.test(await rail.locator('[data-grpbf="run"]').textContent()), 'the menu counts the selection');
  const picked = await rail.locator('.as-rr.pk').evaluateAll(rs => rs.map(r => r.dataset.grprel));
  await rail.locator('[data-grpbf="run"]').click();
  await until(() => page.evaluate(() => window.__asTest.grp.runs()), v => !v, { timeout: 300000 });
  const bf = await page.evaluate(() => window.__asTest.grp.bf());
  check(picked.every(r => bf[r] && ['found', 'none', 'nolink', 'smaller', 'ok'].includes(bf[r].st)), `each selected release has its result (${JSON.stringify(bf)})`);
  check(await gv.locator('[data-gvsheet="fronts"].on').count() === 1 && await rail.locator('[data-grprf="staged"].on, [data-grprf="notfound"].on').count() === 1, 'the run ends on Fronts, with its results on the rail');
  await attachShot(testInfo, gv, 'best-front');
});
