// #1193: "If MusicBrainz takes a while, the widget might not show up". The toolbar waited for the
// relationship editor (#release-rels) for 20 s and then gave up without a word. It now shows with the
// page's tabs; the tools that need the editor carry a warning sign while it is 20 s late, gone when
// it comes, and the ones that don't (Text parser, Consolidate RG) work as usual.
//
// test.musicbrainz.org: nothing is submitted. The slow editor is MusicBrainz's own edit-relationships
// bundle never arriving (one route, for that file only).
import { test, expect, until, settled, idle, SANDBOX, requireLogin } from '../../../dev/test/harness.mjs';
import { RELEASE, openRelEditor } from './gt.mjs';

test.use({ gm: { name: 'Group Therapy' } });

const NEEDS_EDITOR = ['⧉ Copy from release…', '◎ Match works…', '↑', '↓'];
const bar = page => page.evaluate(() => [...document.querySelectorAll('#content > .gt-toolbar button')].map(b => ({
  text: b.textContent.trim(), warn: !!b.querySelector('.gt-ed-warn'), tip: b.dataset.tip || '',
})));

test.describe(() => {
  test.use({ pageErrors: 'ignore' });   // the page's own scripts fail without their bundle
  test('the toolbar shows without the relationship editor, its editor tools warn when it is late', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
    test.setTimeout(90_000);
    await page.route('**/edit-relationships-*.js*', r => r.abort());
    await page.goto(`${SANDBOX}/release/${RELEASE}/edit-relationships`, { waitUntil: 'domcontentloaded' });
    await requireLogin(page);
    await settled(page);
    await inject('group_therapy', { waitFor: '__groupTherapy' });

    expect(await page.locator('#release-rels').count(), 'the editor is held back').toBe(0);
    expect(await until(() => page.locator('#content > .gt-toolbar').count(), n => n === 1, { timeout: 5_000 }), 'the toolbar shows').toBe(1);
    expect((await bar(page)).filter(b => b.warn), 'no warning before 20 s').toEqual([]);

    const late = await until(() => bar(page), bs => bs.some(b => b.warn), { timeout: 30_000 });
    const warned = late.filter(b => b.warn).map(b => b.text);
    for (const t of NEEDS_EDITOR) expect(warned.some(w => w.includes(t.replace(/…$/, ''))), `${t} warns`).toBe(true);
    for (const b of late.filter(b => b.warn)) expect(b.tip).toContain("relationship editor hasn't loaded");
    const parser = late.find(b => b.text.includes('Text parser'));
    expect(parser && parser.warn, 'the Text parser needs no editor').toBe(false);
  });
});

test('on a normal load the toolbar shows with no warning', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openRelEditor(page, inject);
  expect(await until(() => page.locator('#content > .gt-toolbar').count(), n => n === 1, { timeout: 10_000 })).toBe(1);
  await idle(page);
  expect((await bar(page)).filter(b => b.warn)).toEqual([]);
});
