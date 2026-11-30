// The Scribe tool: its preview renders the text, and Apply sets the annotation, which Apollo's
// Markdown annotation editor then shows.
import { test, check, until } from '../../../dev/test/harness.mjs';
import { openApollo, apolloGm } from './ap.mjs';

test.use({ gm: apolloGm({ autoMatch: false }) });
const REL = '51bdb849-5dfc-40c0-9fcb-f49fe7395cc7';

test('Scribe tool: the preview renders the text, and Apply sets the annotation', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');

  // the preview: headings, and the references as links
  await page.click('#tc-sbpop .tc-sb-prevbtn');
  const pv = await page.evaluate(() => { const d = document.querySelector('#tc-sbpop .tc-sb-md');
    return { shown: d.offsetParent !== null, h: [...d.querySelectorAll('h2,h3')].map(h => h.textContent), links: d.querySelectorAll('a[href*="/artist/"]').length, text: d.textContent }; });
  check(pv.shown && pv.h.includes('Release information') && pv.h.includes('Tracklist'), `the preview shows the headings (${JSON.stringify(pv.h)})`);
  check(pv.links > 0 && !/<!--|\]: http/.test(pv.text), `the preview links the artists and hides comments and references (${pv.links} links)`);
  if (process.env.SB_SHOT) await page.locator('#tc-sbpop').screenshot({ path: process.env.SB_SHOT });
  await page.click('#tc-sbpop .tc-sb-prevbtn');
  check(await page.locator('#tc-sbpop .tc-sb-ta').isVisible(), 'Edit brings the text back');

  // the delimiters: Alt+- and the → button put them at the cursor, one space each side
  const v0 = await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value);
  await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'); ta.focus(); ta.setSelectionRange(0, 0); });
  await page.keyboard.type('X');
  await page.keyboard.press('Alt+Minus');
  await page.keyboard.type('Y');
  await page.click('#tc-sbpop .tc-sb-delims');
  await page.click('.tc-sb-dmenu .tc-mi[data-ins="→"]');
  const v1 = await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value);
  check(v1.startsWith('X — Y → ') && v1.slice('X — Y → '.length) === v0, `the delimiters go in at the cursor (${JSON.stringify(v1.slice(0, 20))})`);
  await page.evaluate(v => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'); ta.value = v; ta.dispatchEvent(new Event('input')); }, v0);

  // the text's annotation is Markdown; Apply writes MusicBrainz's markup
  const stamp = Date.now(), md = `Scribe annotation ${stamp}\n\nSecond [paragraph](https://example.org) with **bold**.`;
  const anno = `Scribe annotation ${stamp}\n\nSecond [https://example.org|paragraph] with '''bold'''.`;
  await page.evaluate(a => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta');
    ta.value = ta.value.replace(/(### Annotation\n\n)[\s\S]*?(<!-- \/end -->)/, `$1${a}\n$2`); ta.dispatchEvent(new Event('input')); }, md);
  const list = await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /annotation/.test(t));
  check(/annotation/.test(list), `the changes list the annotation (${list.slice(0, 200)})`);
  await page.click('#tc-sbpop .tc-lp-ok');
  await until(() => page.locator('#tc-sbpop').count(), n => n === 0, { timeout: 15000 });
  const st = await until(() => page.evaluate(() => ({ obs: window.MB.releaseEditor.rootField.release().annotation(),
    field: document.getElementById('annotation')?.value, md: document.querySelector('#tc-anno-wrap textarea:not(#annotation)')?.value })), s => s.obs === s.field);
  check(st.obs === anno, `the release's annotation is set (${JSON.stringify(st)})`);
  check(st.field === anno, `the annotation field holds it (${JSON.stringify(st.field)})`);
  check(!st.md || /^Scribe annotation \d+\n\nSecond \[paragraph\]\(https:\/\/example\.org\) with \*\*bold\*\*\.$/.test(st.md.trim()), `Apollo's Markdown editor shows it (${JSON.stringify(st.md)})`);

  // opened again, the annotation is Markdown, and nothing reads as changed
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const again = await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value);
  check(again.includes(md), `the text holds the annotation as Markdown (${JSON.stringify((again.match(/### Annotation\n\n[\s\S]*?<!-- \/end -->/) || [''])[0])})`);
});

test('Scribe tool: search highlights the matches, Replace replaces them, Ctrl+Z takes it back', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const v0 = await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value);
  await page.fill('#tc-sbpop .tc-sro-text .tc-sr-find', 'Release information');
  await page.fill('#tc-sbpop .tc-sro-text .tc-sr-rep', 'Release info X');
  check(await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value) === v0, 'typing in the box changes nothing');
  check(await page.locator('#tc-sbpop .tc-sb-ta mark').count() === 1, 'the match is highlighted');
  check(/1 match\b/.test(await page.textContent('#tc-sbpop .tc-sb-srn')), 'the count of matches shows beside the box');
  await page.click('#tc-sbpop .tc-sro-text .tc-sr-go');
  check(await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value) === v0.split('Release information').join('Release info X'), 'Replace replaces the match');
  check(/1 replaced/.test(await page.textContent('#tc-sbpop .tc-sb-srn')), 'the count of replaced shows');
  await page.focus('#tc-sbpop .tc-sb-ta'); await page.keyboard.press('Control+z');
  check(await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value) === v0, 'Ctrl+Z gives the text back');
  const tb = await page.evaluate(() => { const f = document.querySelector('.tc-sro:not(.tc-sro-text) .tc-sr-find'); return f ? f.value : ''; });
  check(tb === '', `the tracklist's S&R box is left alone (${JSON.stringify(tb)})`);
  if (process.env.SB_SHOT) await page.locator('#tc-sbpop').screenshot({ path: process.env.SB_SHOT });
});

test('Scribe tool: a change on the right is undone on its own', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const v0 = await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value);
  await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'); let n = 0;
    ta.value = ta.value.replace(/^(\d+\. )(.*?)( — )/gm, (m, a, t, d) => ++n <= 2 ? a + 'Undo' + n + ' ' + t + d : m); ta.dispatchEvent(new Event('input')); });
  await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /Undo1/.test(t) && /Undo2/.test(t));
  await page.locator('#tc-sbpop .tc-sb-row', { hasText: 'Undo1' }).locator('.tc-sb-undo').click();
  const list = await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => !/Undo1/.test(t));
  check(/Undo2/.test(list), `the other change stays (${list.slice(0, 200)})`);
  const v1 = await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value);
  check(!/Undo1/.test(v1) && /Undo2/.test(v1), 'the text has only the other change');
  await page.focus('#tc-sbpop .tc-sb-ta'); await page.keyboard.press('Control+z');
  check(/Undo1/.test(await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value)), 'Ctrl+Z brings the change back');
  await page.click('#tc-sbpop .tc-sb-reset');
  check(await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value) === v0, 'Reset gives the release text');
  await page.focus('#tc-sbpop .tc-sb-ta'); await page.keyboard.press('Control+z');
  check(/Undo2/.test(await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value)), 'Ctrl+Z after Reset brings the edits back');
});

test('Scribe tool: a release artist the text leaves unlinked is matched by Apollo', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta');
    ta.value = ta.value.replace(/^- \*\*Artist\*\*: .*$/m, '- **Artist**: Wolfgang Amadeus Mozart'); ta.dispatchEvent(new Event('input')); });
  await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /release artist/.test(t));
  await page.click('#tc-sbpop .tc-lp-ok');
  const names = await until(() => page.evaluate(() => (window.MB.releaseEditor.rootField.release().artistCredit().names || [])
    .map(n => ({ name: n.name, gid: (n.artist && n.artist.gid) || null }))), ns => ns.length === 1 && !!ns[0].gid, { timeout: 30000 });
  check(names.length === 1 && names[0].gid === 'b972f589-fb0e-474e-b64a-803b0364fa75', `the release artist is matched to Mozart (${JSON.stringify(names)})`);
});

test('Scribe tool: a linked artist that is not on this server stays unlinked', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta');
    ta.value = ta.value.replace(/^(1\. .*? — ).*?( \(\d+:\d\d\))/m, '$1[Ghost Artist]$2') + '\n[Ghost Artist]: https://musicbrainz.org/artist/00000000-0000-4000-8000-0000000000a1';
    ta.dispatchEvent(new Event('input')); });
  const list = await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /Ghost Artist is not on this server/.test(t), { timeout: 20000 });
  check(/not on this server/.test(list), `the preview says the artist does not load (${list.slice(0, 300)})`);
  await page.click('#tc-sbpop .tc-lp-ok');
  await until(() => page.locator('#tc-sbpop').count(), n => n === 0, { timeout: 15000 });
  await page.waitForTimeout(2500);
  const n = await page.evaluate(() => { const c = window.MB.releaseEditor.rootField.release().mediums()[0].tracks()[0].artistCredit().names[0];
    return { name: c.name, gid: (c.artist && c.artist.gid) || null, id: (c.artist && c.artist.id) || null }; });
  check(n.name === 'Ghost Artist' && !n.gid, `the track's artist is the name alone, no link with no id (${JSON.stringify(n)})`);
});

test('Scribe tool: -- and -> read as the delimiters', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const n = await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'); let n = 0;
    ta.value = ta.value.replace(/^(\d+\. .*)$/gm, l => { n++; return l.replace(/ — /g, ' -- ').replace(/ → /g, ' -> '); }); ta.dispatchEvent(new Event('input')); return n; });
  await page.waitForTimeout(1500);
  check(n > 0 && await page.locator('#tc-sbpop .tc-sb-none').count() === 1, `${n} track lines with -- and -> give no changes (${(await page.textContent('#tc-sbpop .tc-sb-list')).slice(0, 200)})`);
  const x = await page.evaluate(() => { const r = e => e.getBoundingClientRect().x; const p = document.querySelector('#tc-sbpop');
    return { prev: r(p.querySelector('.tc-sb-prevbtn')), ins: r(p.querySelector('.tc-sb-delims')) }; });
  check(x.prev < x.ins - 40, `Preview sits on the left (${JSON.stringify(x)})`);
});

test('Scribe tool: the cursor stays where it was after Apply', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const want = await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'), lines = ta.value.split('\n');
    const ln = lines.findIndex(l => /^2\. /.test(l)); lines[ln] = lines[ln].replace(/^2\. /, '2. Moved ');
    ta.value = lines.join('\n'); ta.dispatchEvent(new Event('input'));
    const at = lines.slice(0, ln).reduce((a, l) => a + l.length + 1, 0) + 5; ta.focus(); ta.setSelectionRange(at, at); return { ln, col: 5 }; });
  await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /title/.test(t));
  await page.click('#tc-sbpop .tc-lp-ok');
  await until(() => page.locator('#tc-sbpop').count(), n => n === 0, { timeout: 15000 });
  await page.waitForTimeout(2500);
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-ta');
  const got = await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'), b = ta.value.slice(0, ta.selectionStart).split('\n');
    return { ln: b.length - 1, col: b[b.length - 1].length, focus: ta.contains(document.activeElement) }; });
  check(got.ln === want.ln && got.col === want.col && got.focus, `the cursor is back on line ${want.ln}, column ${want.col} (${JSON.stringify(got)})`);
});

test('Scribe tool: a recording link sets the track recording', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  const REC = 'e6e02d44-dcad-4bc3-899e-925e8f838b88';
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const before = await page.evaluate(() => window.MB.releaseEditor.rootField.release().mediums()[0].tracks().length);
  // the last track: its line names another recording
  await page.evaluate(rec => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'), lines = ta.value.split('\n');
    let last = -1; lines.forEach((l, i) => { if (/^\d+\. /.test(l)) last = i; });
    lines[last] = lines[last].replace(/ ?→ \[.*\]\s*$/, '') + ' -> [Dies irae]';
    ta.value = lines.join('\n') + `\n[Dies irae]: https://test.musicbrainz.org/recording/${rec}`; ta.dispatchEvent(new Event('input')); }, REC);
  const list = await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /recording/.test(t) && /Dies irae/.test(t), { timeout: 20000 });
  check(/1 new/.test(list) && /1 removed/.test(list), `the line with another recording gets a new track, the old one goes (${list.slice(0, 300)})`);
  await page.click('#tc-sbpop .tc-lp-ok');
  await until(() => page.locator('#tc-sbpop').count(), n => n === 0, { timeout: 15000 });
  await page.waitForTimeout(3000);
  const st = await page.evaluate(() => { const ts = window.MB.releaseEditor.rootField.release().mediums()[0].tracks(), t = ts[ts.length - 1], r = t.recording();
    return { n: ts.length, gid: r && r.gid, name: r && r.name }; });
  check(st.n === before && st.gid === REC, `the last track has the recording (${JSON.stringify(st)})`);
});

test('Scribe tool: the external links are in the text, and a new one is added', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  const URL1 = 'https://www.discogs.com/release/249504';
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const st = await page.evaluate(() => { const v = document.querySelector('#tc-sbpop .tc-sb-ta').value, sec = (v.match(/### External links\n\n([\s\S]*?)\n\n## Tracklist/) || [])[1];
    return { has: /### External links/.test(v), lines: sec ? sec.split('\n').filter(l => /^- \[.*\]\(https?:/.test(l)).length : 0, rows: window.__apolloEditor.linkRows().length }; });
  check(st.has && st.lines === st.rows, `the text lists the release's ${st.rows} link(s) (${JSON.stringify(st)})`);
  await page.evaluate(u => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta');
    ta.value = ta.value.replace(/(### External links\n\n)/, `$1${u}\n`); ta.dispatchEvent(new Event('input')); }, URL1);
  const list = await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /link 1 \(add\)/.test(t));
  check(list.includes(URL1), `the changes list the new link (${list.slice(0, 200)})`);
  await page.click('#tc-sbpop .tc-lp-ok');
  await until(() => page.locator('#tc-sbpop').count(), n => n === 0, { timeout: 15000 });
  const has = await until(() => page.evaluate(u => [...document.querySelectorAll('#external-links-editor input[type=url], #external-links-editor a.url')].some(e => (e.value || e.href || '').includes('discogs.com/release/249504')), URL1), x => x, { timeout: 15000 });
  check(has, 'the link is in the editor');
  // opened again: the added link is in the text, and it is no change
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-ta');
  await page.waitForTimeout(1500);
  const again = await page.evaluate(() => ({ text: document.querySelector('#tc-sbpop .tc-sb-ta').value.includes('discogs.com/release/249504'), none: !!document.querySelector('#tc-sbpop .tc-sb-none'), list: document.querySelector('#tc-sbpop .tc-sb-list').textContent.slice(0, 200) }));
  check(again.text && again.none, `opened again, Scribe has the link and no changes (${JSON.stringify(again)})`);
});

test('Scribe tool: the release group is in the text, and a new link sets it', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  const RG = '879a86ff-9795-3ebe-9ec0-50dc31650e62';
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const line = await page.evaluate(() => (document.querySelector('#tc-sbpop .tc-sb-ta').value.match(/^- \*\*Release group\*\*: \[.+\]$/m) || [])[0]);
  check(!!line, `the text names the release group (${line})`);
  await page.evaluate(rg => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta');
    ta.value = ta.value.replace(/^- \*\*Release group\*\*: .*$/m, '- **Release group**: [Requiem RG]') + `\n[Requiem RG]: https://test.musicbrainz.org/release-group/${rg}`; ta.dispatchEvent(new Event('input')); }, RG);
  const list = await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /release group/.test(t) && /Requiem/.test(t), { timeout: 20000 });
  check(/release group/.test(list), `the changes list the release group (${list.slice(0, 200)})`);
  await page.click('#tc-sbpop .tc-lp-ok');
  await until(() => page.locator('#tc-sbpop').count(), n => n === 0, { timeout: 15000 });
  const g = await until(() => page.evaluate(() => { const r = window.MB.releaseEditor.rootField.release().releaseGroup(); return r && r.gid; }), x => x === RG, { timeout: 10000 });
  check(g === RG, `the release group is set (${g})`);
});

test('Scribe tool: an event country is in the text', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta');
    ta.value = ta.value.replace(/(### Release events\n\n)(?:- .*\n)*/, '$1- 2020-01-02, Germany\n'); ta.dispatchEvent(new Event('input')); });
  await until(() => page.textContent('#tc-sbpop .tc-sb-list'), t => /event/.test(t));
  await page.click('#tc-sbpop .tc-lp-ok');
  await until(() => page.locator('#tc-sbpop').count(), n => n === 0, { timeout: 15000 });
  await page.waitForTimeout(1000);
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-ta');
  await page.waitForTimeout(1000);
  const st = await page.evaluate(() => ({ ev: (document.querySelector('#tc-sbpop .tc-sb-ta').value.match(/### Release events\n\n(- .*)/) || [])[1], none: !!document.querySelector('#tc-sbpop .tc-sb-none') }));
  check(st.ev === '- 2020-01-02, Germany' && st.none, `the event line has its country, and opened again it is no change (${JSON.stringify(st)})`);
});

test('Scribe tool: an annotation with no end line reads to the next heading', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const p = await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta');
    const v = ta.value.replace(/(### Annotation\n\n)[\s\S]*?<!-- \/end -->\n/, '$1First paragraph\n\nSecond paragraph\n');
    const m = window.__apolloEditor.sbParse(v), base = window.__apolloEditor.sbParse(ta.value);
    return { anno: m.annotation, links: m.sections.has('External links'), tracks: m.media.map(x => x.tracks.length).join(), base: base.media.map(x => x.tracks.length).join() }; });
  check(p.anno === 'First paragraph\n\nSecond paragraph', `the annotation is both paragraphs (${JSON.stringify(p.anno)})`);
  check(p.links && p.tracks === p.base, `the sections after it are still read (${JSON.stringify(p)})`);
});

test('Scribe tool: the lines changed against the release are marked', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const r = await page.evaluate(async () => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'); const n0 = document.querySelectorAll('#tc-sbpop .tc-sb-mk').length;
    const ls = ta.value.split('\n'); const i = ls.findIndex(l => l.startsWith('- **Title**')); ls[i] += ' X'; ls.splice(i + 2, 0, 'new line');
    ta.value = ls.join('\n'); ta.dispatchEvent(new Event('input')); await new Promise(r => setTimeout(r, 300));
    const tops = [...document.querySelectorAll('#tc-sbpop .tc-sb-mk')].map(m => parseFloat(m.style.top));
    return { n0, tops, i }; });
  check(r.n0 === 0, 'the release as it is has no marks');
  check(r.tops.length === 2 && r.tops[0] === 6 + r.i * 16 && r.tops[1] === 6 + (r.i + 2) * 16, `the changed and the new line are marked (${JSON.stringify(r)})`);
});

test('Scribe tool: the signature, then the release line, end the text; neither is read, and the preview colours the changed lines', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const [sig, last] = await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value.trim().split('\n').filter(Boolean).slice(-2));
  check(/^<!-- release \S+ · format v1/.test(last), `the last line is the release line (${last})`);
  check(/^<sub>\*Written with \[Apollo Editor\]\(https:\/\/milic\.info\/musicbrainz-userscripts\)\*<\/sub>$/.test(sig), `the signature comes before it (${sig})`);
  await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'); ta.value = ta.value.replace(/^(- \*\*Title\*\*: .*)$/m, '$1 X'); ta.dispatchEvent(new Event('input')); });
  await page.click('#tc-sbpop .tc-sb-prevbtn');
  const pv = await page.evaluate(() => { const md = document.querySelector('#tc-sbpop .tc-sb-md');
    return { chg: [...md.querySelectorAll('.tc-sb-chg')].map(e => e.textContent.slice(0, 60)), sig: (md.querySelector('.tc-sb-sig') || {}).textContent || '', raw: md.textContent.includes('<sub>') || md.textContent.includes('') }; });
  check(pv.chg.length === 1 && /Title/.test(pv.chg[0]), `the changed line is coloured (${JSON.stringify(pv.chg)})`);
  check(pv.sig === 'Written with Apollo Editor' && !pv.raw, `the signature shows small, not as markup (${JSON.stringify(pv)})`);
  await page.click('#tc-sbpop .tc-sb-prevbtn');
  await page.waitForTimeout(700);
  check(await page.textContent('#tc-sbpop .tc-sb-n') === '1', 'only the title changes: the signature is not read');
});

test('Scribe tool: spaces at the end of an event line are not read as a country', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const ev = await page.evaluate(() => window.__apolloEditor.sbParse(['### Release events', '', '- 2021-12-30   ', '- 2020 ,  Germany  '].join(String.fromCharCode(10))).events);
  check(ev[0].date === '2021-12-30' && ev[0].country === '' && ev[1].date === '2020' && ev[1].country === 'Germany', `the events read clean (${JSON.stringify(ev)})`);
});

test('Scribe tool: the heading links the artists and the release', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'release' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const h1 = await page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value.split('\n')[0]);
  check(h1.startsWith('# [Mozart]') && /\]\(https:\/\/test\.musicbrainz\.org\/release\/[0-9a-f-]{36}\)$/.test(h1), `the heading has the credit and the release link (${h1})`);
  await page.click('#tc-sbpop .tc-sb-prevbtn');
  const hrefs = await page.evaluate(() => [...document.querySelectorAll('#tc-sbpop .tc-sb-md h1 a')].map(a => a.getAttribute('href')));
  check(hrefs.some(h => /\/artist\//.test(h)) && /\/release\/[0-9a-f-]{36}$/.test(hrefs[hrefs.length - 1]), `the preview heading links them (${JSON.stringify(hrefs)})`);
});

test('Scribe tool: headings fold, and the text stays whole', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  await page.evaluate(() => window.__apolloEditor.openScribe());
  await page.waitForSelector('#tc-sbpop .tc-sb-none');
  const val = () => page.evaluate(() => document.querySelector('#tc-sbpop .tc-sb-ta').value);
  const v0 = await val();
  const i = v0.split('\n').indexOf('## Tracklist');
  await page.click(`#tc-sbpop .tc-ed-tg[data-i="${i}"]`);
  check(await page.locator('#tc-sbpop .tc-ed-fold').count() === 1, 'the Tracklist section folds');
  check(await page.locator('#tc-sbpop .tc-ed-l', { hasText: /^1\. / }).count() === 0, 'its tracks are hidden');
  check(await val() === v0, 'folding leaves the text as it is');
  await page.evaluate(() => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'); ta.focus(); ta.setSelectionRange(0, 0); });
  await page.keyboard.type('Z');
  await page.keyboard.press('Enter');
  check(await val() === 'Z\n' + v0, 'typing goes into the text');
  check(await page.locator('#tc-sbpop .tc-ed-fold').count() === 1, 'the fold stays while you type above it');
  await page.keyboard.press('Control+z');
  check(await val() === v0, 'Ctrl+Z takes the typing back');
  await page.click('#tc-sbpop .tc-ed-fold');
  check(await page.locator('#tc-sbpop .tc-ed-fold').count() === 0, 'a click on the fold opens it');
  const at = v0.indexOf('### Labels') + 4;
  await page.evaluate(a => { const ta = document.querySelector('#tc-sbpop .tc-sb-ta'); ta.focus(); ta.setSelectionRange(a, a); }, at);
  await page.keyboard.press('Control+Shift+BracketLeft');
  check(await page.locator('#tc-sbpop .tc-ed-fold').count() === 1, 'Ctrl+Shift+[ folds the section at the cursor');
  if (process.env.SB_SHOT) await page.locator('#tc-sbpop').screenshot({ path: process.env.SB_SHOT });
  await page.keyboard.press('Control+Shift+BracketRight');
  check(await page.locator('#tc-sbpop .tc-ed-fold').count() === 0, 'Ctrl+Shift+] opens it');
  const h2 = v0.split('\n').filter(l => /^## /.test(l)).length;
  await page.click(`#tc-sbpop .tc-ed-tg[data-i="${i}"]`, { button: 'right' });
  const n = await page.locator('#tc-sbpop .tc-ed-fold').count();
  check(n > 1 && n <= h2, `a right-click folds the sections beside it too (${n} of ${h2} level-2 headings)`);
  check(await val() === v0, 'and the text stays as it is');
  await page.click(`#tc-sbpop .tc-ed-tg[data-i="${i}"]`, { button: 'right' });
  check(await page.locator('#tc-sbpop .tc-ed-fold').count() === 0, 'a second right-click opens them all');
});
