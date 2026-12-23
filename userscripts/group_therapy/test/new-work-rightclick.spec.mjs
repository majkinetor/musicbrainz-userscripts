// Right-click on a track's "Add related work" adds a new work named after the recording, linked to
// that track only. Runs on test.musicbrainz.org; nothing is submitted.
import { test, check, until } from '../../../dev/test/harness.mjs';
import { openRelEditor, blockEdits } from './gt.mjs';

test.use({ gm: { name: 'Group Therapy' } });

test('right-click on Add related work adds a new work to that track', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  const posts = await blockEdits(page);
  await openRelEditor(page, inject);
  const works = () => page.evaluate(() => [...document.querySelectorAll('tr.track')].map(tr => {
    const gt = window.__groupTherapy;
    return { title: gt.recordingEntity(tr).name, works: gt.recordingRels(tr).filter(r => !r.removed && r.other.entityType === 'work').map(r => ({ id: r.other.id, name: r.other.name, isNew: !!r.other._fromBatchCreateWorksDialog })) };
  }));
  const before = await works();
  check(before.length > 1, 'the release has several tracks');
  const i = 1;
  const btn = page.locator('tr.track').nth(i).locator('td.works button.add-item', { hasText: 'Add related work' });
  check(await btn.count() === 1, 'the track has one "Add related work"');
  await btn.click({ button: 'right' });
  const after = await until(works, w => w[i].works.length > before[i].works.length);
  const added = after[i].works.filter(w => !before[i].works.some(b => b.id === w.id));
  check(added.length === 1 && added[0].isNew && added[0].name === before[i].title, 'one new work, named after the recording: ' + JSON.stringify(added));
  check(after.every((t, k) => k === i || t.works.length === before[k].works.length), 'no other track changed');
  check(!(await page.$('[role="dialog"], .relationship-dialog')), 'no dialog opened');

  await btn.click({ button: 'right' });
  await until(() => page.evaluate(() => (document.getElementById('mbu-toast') || document.body).textContent), t => /already has the new work/.test(t));
  check((await works())[i].works.length === after[i].works.length, 'a second right-click does not link it twice');
  check(posts.length === 0, 'nothing was submitted');
});
