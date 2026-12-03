// The right-click menus say so: each control with one shows our tip with a "Right-click:" line and
// the context-menu pointer, and the toolbar's "Right-click ▾" lists them all. Runs on
// test.musicbrainz.org; nothing is submitted.
import { test, check, until, requireLogin, SANDBOX, settled } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Group Therapy' } });

test('right-click menus are named in tips and in the toolbar list', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await page.goto(`${SANDBOX}/release/3a37a35f-1e06-457f-9b2a-46155c5c03ce/edit-relationships`, { waitUntil: 'domcontentloaded' });
  await requireLogin(page);
  await settled(page);
  await inject('group_therapy', { waitFor: '__groupTherapy' });
  check(await until(() => page.evaluate(() => !!document.querySelector('#content .gt-toolbar')), Boolean), 'the toolbar is on the page');

  for (const [sel, what, lead] of [['button.icon.edit-item', 'pencil', /^Edit this/], ['button.icon.remove-item', '×', /^Remove this/], ['tr.track input.recording', 'recording checkbox', /^Tick this/]]) {
    const c = page.locator('#content ' + sel).first();
    await c.scrollIntoViewIfNeeded();
    check(await c.evaluate(e => getComputedStyle(e).cursor) === 'context-menu', `the ${what} shows the menu pointer`);
    await page.mouse.move(0, 0);
    await c.hover();
    const tip = await until(() => page.evaluate(() => { const t = document.getElementById('mbu-tip'); return t && t.classList.contains('mbu-tip-on') ? t.textContent : ''; }), t => lead.test(t || ''));
    console.log(what, '→', tip);
    check(/Right-click/.test(tip || ''), `the ${what}'s tip names its right-click menu`);
    check(!(await c.getAttribute('title')), `the ${what} has no browser title beside it`);
  }

  await page.locator('.gt-toolbar button', { hasText: 'Right-click' }).click();
  const rows = await until(() => page.evaluate(() => document.querySelectorAll('.gt-rc-pop .gt-rc-tbl tr').length), n => n > 5);
  check(rows >= 8, 'the toolbar list shows every right-click (' + rows + ' rows)');
  await page.screenshot({ path: test.info().outputPath('rightclick-list.png') });
  await page.keyboard.press('Escape');
  check(await until(() => page.evaluate(() => !document.querySelector('.gt-rc-pop')), Boolean), 'Esc closes the list');
});
