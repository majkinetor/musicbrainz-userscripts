// A release's own credit (liner notes, ©, lacquer cut at, …): right-clicking its pencil opens a
// menu, as the tooltip says, and its role can be replaced. It used to open nothing.
//
// test.musicbrainz.org: staged in the relationship editor, never submitted.
import { test, check, until } from '../../../dev/test/harness.mjs';
import { blockEdits, openRelEditor, installRelReader } from './gt.mjs';

test.use({ gm: { name: 'Group Therapy' } });

test('right-click a release credit’s pencil opens its menu', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  const posts = await blockEdits(page);
  await openRelEditor(page, inject);
  await installRelReader(page);

  const found = await page.evaluate(() => {
    const it = [...document.querySelectorAll('.relationship-item')].find(i => {
      if (i.closest('tr.track')) return false;
      const r = window.__rel(i); return r && [r.entity0, r.entity1].some(e => e && e.entityType === 'release');
    });
    if (!it) return null;
    it.setAttribute('data-gt-test', '1');
    return { lt: window.__rel(it).linkTypeID, roles: window.__groupTherapy.replacementRoles(window.__rel(it)).length };
  });
  check(found, 'the release has a credit of its own');
  const pencil = page.locator('[data-gt-test="1"] button.icon.edit-item');
  await pencil.click({ button: 'right' });
  const menu = page.locator('.gt-menu');
  await until(() => menu.count(), n => n > 0);
  const text = await menu.innerText();
  check(/Credited as/.test(text), 'the menu offers Set “Credited as”…');
  check(/Replace role/.test(text), 'the menu offers Replace role');
  check(!/Copy to/.test(text), 'no copy to tracks');

  // replace its role with another release role: the old one goes, a new one is staged
  const res = await page.evaluate(() => {
    const GT = window.__groupTherapy, it = document.querySelector('[data-gt-test="1"]'), rel = window.__rel(it);
    const nl = GT.replacementRoles(rel)[0]; if (!nl) return null;
    return { n: GT.replaceRole([it], nl, () => 'test replace'), to: nl.id };
  });
  check(res && res.n === 1, 'the release credit’s role is replaced');
  const staged = await until(() => page.evaluate(to => [...document.querySelectorAll('.relationship-item')].map(window.__rel)
    .some(r => r && r.linkTypeID === to && r._status === 1 && [r.entity0, r.entity1].some(e => e && e.entityType === 'release')), res ? res.to : 0), x => x);
  check(staged, 'a release credit in the new role is staged');
  check(posts.length === 0, `nothing was submitted (${posts.length})`);
});
