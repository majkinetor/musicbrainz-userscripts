// A tracklist with no medium (none yet, or every one removed) still offers Add medium:
//   it sits on its own row under the toolbar, and goes back to the last medium's row
//   once a medium exists again.
import { test, check, until } from '../../../dev/test/harness.mjs';
import { openApollo, apolloGm } from './ap.mjs';

test.use({ gm: apolloGm() });

test('Add medium shows with no medium', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { seed: 'seed-saigon', tab: 'tracklist' });
  check(await until(() => page.evaluate(() => !!document.querySelector('.tc-medsec #tc-addmed'))), 'with a medium, Add medium sits in its row');
  await page.evaluate(() => { const ed = window.MB.releaseEditor; ed.rootField.release().mediums().slice().reverse().forEach(m => ed.removeMedium(m)); });
  check(await until(() => page.evaluate(() => !document.querySelector('.tc-medsec') && !!document.querySelector('#tc-mirror-wrap .tc-addmed-empty #tc-addmed'))), 'with no medium, Add medium sits under the toolbar');
  await page.screenshot({ path: test.info().outputPath('empty.png') });
  await page.click('#tc-addmed');
  check(await until(() => page.evaluate(() => { const d = document.getElementById('add-medium-dialog'); return !!d && d.offsetParent !== null; })), 'it opens MB\'s Add medium dialog');
});
