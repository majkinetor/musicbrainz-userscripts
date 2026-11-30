// The Scribe tool: the release as Scribe's Markdown. Apply sets the fields the text names and, unlike
// Scribe, changes the tracklist's shape: lines added or removed add or remove tracks and mediums.
import { test, check, until } from '../../../dev/test/harness.mjs';
import { openApollo, apolloGm } from './ap.mjs';

test.use({ gm: apolloGm({ autoMatch: false }) });
const REL = '51bdb849-5dfc-40c0-9fcb-f49fe7395cc7';
const PF = '83d91898-7763-47d7-b03b-b92132375c47';

const state = page => page.evaluate(() => { const r = window.MB.releaseEditor.rootField.release();
  return { title: r.name(), mediums: r.mediums().map(m => ({ name: m.name(), tracks: m.tracks().map(t => ({ title: t.name(), len: t.formattedLength(),
    names: (t.artistCredit().names || []).map(n => ({ name: n.name, gid: (n.artist && n.artist.gid) || null })) })) })) }; });
const setText = (page, fn, arg) => page.evaluate(([src, a]) => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta');
  ta.value = new Function('t', 'a', src)(ta.value, a); ta.dispatchEvent(new Event('input')); }, [fn, arg]);

test('Scribe tool: the text round-trips, and Apply sets the ticked fields and adds and removes tracks and mediums', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  const before = await state(page);
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-row, #tc-sbpop .tc-sb-none');
  const md = await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value);
  check(/^## Release information$/m.test(md) && /^### Medium 1\b/m.test(md) && /^\[.+\]: https?:\/\/\S+\/artist\/[0-9a-f-]{36}/m.test(md), `the box holds the release in Scribe's format (${JSON.stringify(md.slice(0, 200))})`);
  check((await page.locator('#tc-sbpop .tc-sb-none').count()) === 1, 'the text as seeded makes no changes');

  // a release pasted beside the one in the box: only the first is read, so no stray events, labels or mediums
  await setText(page, 'return t + "\\n" + t;');
  await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /second release/.test(t));
  check((await page.locator('#tc-sbpop .tc-sb-none').count()) === 1, 'a second release in the text adds nothing');
  await setText(page, 'return a;', md);
  await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => !/second release/.test(t));

  // the title, one track removed from the end of medium 1, one new track, and a new medium with a linked artist
  await setText(page, `
    const L = t.split('\\n');
    const ti = L.findIndex(l => l.startsWith('- **Title**: ')); L[ti] = '- **Title**: Scribe Test';
    const tr = L.map((l, i) => /^\\d+\\. /.test(l) ? i : -1).filter(i => i >= 0);
    L.splice(tr.at(-1), 1);   // the last track goes
    const ref = L.indexOf('<!-- references -->');
    L.splice(ref, 0, '### Medium 2 — CD — Bonus', '', '1. Floyd Song — [The Floyd] (2:34)', '2. Brand New Track — [Nobody Here] (1:23)', '');
    return L.join('\\n') + '\\n[The Floyd]: https://musicbrainz.org/artist/' + a + ' (Pink Floyd)';`, PF);
  await until(() => page.textContent('#tc-sbpop .tc-sb-n'), t => /^[1-9]\d*$/.test(t));
  const list = await page.textContent('#tc-sbpop .tc-sb-list');
  check(/medium 2 \(add\)/.test(list) && /medium 1 tracklist.*1 removed/.test(list) && /release title/.test(list), `the preview lists the changes (${list.slice(0, 400)})`);
  // untick the title: Apply leaves it as it was
  const n0 = +(await page.textContent('#tc-sbpop .tc-sb-n'));
  await page.locator('#tc-sbpop .tc-sb-row', { hasText: 'release title' }).locator('input').uncheck();
  await until(async () => (await page.textContent('#tc-sbpop .tc-sb-n')) + '|' + (await page.textContent('#tc-sbpop .tc-lp-cnt')), t => t.startsWith(`${n0 - 1}|`) && /1 unticked/.test(t));
  await page.click('#tc-sbpop .tc-lp-ok');
  await until(() => page.locator('#tc-sbpop').count(), n => n === 0, { timeout: 15000 });
  await page.waitForTimeout(2500);
  const after = await state(page);
  const m1 = after.mediums[0], b1 = before.mediums[0];
  check(after.title === before.title, `the unticked title is left as it was (${after.title})`);
  check(m1.tracks.length === b1.tracks.length - 1, `medium 1 lost its last track (${m1.tracks.length} of ${b1.tracks.length})`);
  for (let i = 0; i < b1.tracks.length - 1; i++) check(JSON.stringify(m1.tracks[i]) === JSON.stringify(b1.tracks[i]), `track ${i + 1} is unchanged`);
  const m2 = after.mediums[1];
  check(after.mediums.length === before.mediums.length + 1 && m2 && m2.name === 'Bonus' && m2.tracks.length === 2 && m2.tracks[0].title === 'Floyd Song' && m2.tracks[0].len === '2:34' && m2.tracks[0].names[0].gid === PF && m2.tracks[0].names[0].name === 'The Floyd' && m2.tracks[1].names[0].name === 'Nobody Here' && !m2.tracks[1].names[0].gid,
    `medium 2 is added with its linked artist (${JSON.stringify(m2)})`);
  const note = await page.inputValue('#edit-note-text');
  check(/Edited via Markdown \(Apollo Scribe\) — set \d+ fields/.test(note), `the edit note says what was set (${JSON.stringify(note)})`);
});
