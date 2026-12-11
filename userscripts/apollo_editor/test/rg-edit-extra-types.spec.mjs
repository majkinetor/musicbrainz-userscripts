import { test, check, requireLogin, idle, until } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Apollo Editor' } });

// a release group's edit page: the rare secondary types open in a row under the bar, not under the row's label
test('the rare secondary types open under the secondary type bar', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await page.goto('https://test.musicbrainz.org/release-group/5668a267-dda2-4181-a095-80b5d10eb75f/edit');
  await requireLogin(page); await idle(page);
  await inject('apollo_editor');
  const more = page.locator('#id-edit-release-group\\.secondary_type_ids + .tc-rg-seg > button.tc-rg-more');
  await more.click();
  const dx = await until(() => page.evaluate(() => {
    const bar = document.querySelector('#id-edit-release-group\\.secondary_type_ids + .tc-rg-seg'), ex = bar && bar.nextElementSibling;
    return ex && ex.classList.contains('tc-rg-extra') ? Math.round(ex.getBoundingClientRect().left - bar.getBoundingClientRect().left) : null;
  }), v => v !== null);
  check(dx === 0, `the extra row starts where the bar does (off by ${dx}px)`);
  await page.screenshot({ path: 'dev/_rg-extra.png', clip: { x: 0, y: 0, width: 1280, height: 700 } });
});
