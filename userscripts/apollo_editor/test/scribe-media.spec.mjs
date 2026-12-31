// The Scribe tool pairs the text's mediums with the release's by their tracks and number, not by their
// place in the text: a medium added into a gap leaves the others alone.
import { test, check, until } from '../../../dev/test/harness.mjs';
import { openApollo, apolloGm } from './ap.mjs';

test.use({ gm: apolloGm({ autoMatch: false }) });
const REL = '51bdb849-5dfc-40c0-9fcb-f49fe7395cc7';

const media = page => page.evaluate(() => window.MB.releaseEditor.rootField.release().mediums()
  .map(m => ({ pos: +m.position(), name: m.name(), tracks: m.tracks().map(t => t.name()) })));
const open = async page => { await page.evaluate(() => window.__apolloEditor.openScribe()); await page.waitForSelector('#tc-sbpop .tc-sb-row, #tc-sbpop .tc-sb-none'); };
const text = (page, fn) => page.evaluate(src => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'); ta.value = new Function('t', src)(ta.value); ta.dispatchEvent(new Event('input')); }, fn);
const rows = page => page.evaluate(() => [...document.querySelectorAll('#tc-sbpop .tc-sb-row')].map(r => r.textContent.trim()));
const apply = async page => { await page.click('#tc-sbpop .tc-lp-ok'); await until(() => page.locator('#tc-sbpop').count(), n => n === 0, { timeout: 15000 }); await page.waitForTimeout(2500); };
const block = (n, name) => `'### Medium ${n} — CD — ${name}\\n\\n1. ${name} one — [Nobody Here] (1:23)\\n2. ${name} two — [Nobody Here] (2:34)\\n\\n'`;

test('Scribe tool: a medium goes to the number in its heading and the others keep theirs', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  const first = (await media(page))[0];

  // two mediums after a gap
  await open(page);
  await text(page, `return t.replace('<!-- references -->', () => ${block(4, 'Four')} + ${block(6, 'Six')} + '<!-- references -->');`);
  await until(() => rows(page), r => r.some(x => /medium 6 \(add\)/.test(x)));
  await apply(page);
  let m = await media(page);
  check(JSON.stringify(m.map(x => [x.pos, x.name])) === JSON.stringify([[1, first.name], [4, 'Four'], [6, 'Six']]), `the new mediums have their numbers (${JSON.stringify(m)})`);

  // one into the gap: the only change
  await open(page);
  await text(page, `return t.replace('### Medium 4', () => ${block(3, 'Three')} + '### Medium 4');`);
  await until(() => rows(page), r => r.some(x => /medium 3 \(add\)/.test(x)));
  const list = (await rows(page)).filter(x => /medium|track/.test(x));
  check(list.length === 1, `the added medium is the only change (${JSON.stringify(list)})`);
  await apply(page);
  const m2 = await media(page);
  check(m2.map(x => x.pos).join() === '1,3,4,6' && m2[1].name === 'Three' && JSON.stringify([m2[0], m2[2], m2[3]]) === JSON.stringify(m), `medium 3 is added in its place, the others are untouched (${JSON.stringify(m2)})`);

  // a number changed moves the medium; one taken out goes, and the rest keep their numbers
  await open(page);
  await text(page, `return t.replace('### Medium 6', '### Medium 2').replace(/### Medium 3[^]*?(?=### Medium 4)/, '');`);
  await until(() => rows(page), r => r.some(x => /medium 2 position/.test(x)) && r.some(x => /medium 3 \(remove\)/.test(x)));
  await apply(page);
  m = await media(page);
  check(JSON.stringify(m.map(x => [x.pos, x.name, x.tracks.length])) === JSON.stringify([[1, first.name, first.tracks.length], [2, 'Six', 2], [4, 'Four', 2]]), `6 moved to 2, 3 is gone, 4 stays (${JSON.stringify(m)})`);

  // a number used twice: the medium that has it keeps it
  await open(page);
  await text(page, `return t.replace('<!-- references -->', () => ${block(1, 'Again')} + '<!-- references -->');`);
  await until(() => rows(page), r => r.some(x => /medium 3 \(add\)/.test(x)));
  check(/medium 1.*in the text twice/.test(await page.textContent('#tc-sbpop .tc-sb-list')), 'a number used twice is reported');
});
