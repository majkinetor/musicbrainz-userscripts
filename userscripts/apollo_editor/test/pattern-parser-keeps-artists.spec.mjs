// The pattern parser keeps linked artists: Apply splits the artist text on the names the release
// already links, so a known name keeps its artist (MBID) and a new name stays plain text.
import { test, check, until } from '../../../dev/test/harness.mjs';
import { openApollo, apolloGm } from './ap.mjs';

test.use({ gm: apolloGm({ autoMatch: false }) });
const REL = '51bdb849-5dfc-40c0-9fcb-f49fe7395cc7';

const credits = page => page.evaluate(() => window.MB.releaseEditor.rootField.release().mediums()[0].tracks().map(t =>
  (t.artistCredit().names || []).map(n => ({ name: n.name, join: n.joinPhrase || '', gid: (n.artist && n.artist.gid) || null }))));

test('Apply keeps linked artists, and a new name next to one stays plain text', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  const before = await credits(page);
  check(before.length > 0 && before[0].some(n => n.gid), `the release's first track has a linked artist (${JSON.stringify(before[0])})`);

  await page.evaluate(() => window.__apolloEditor.openTrackPatternParser(0));
  await page.waitForSelector('#tc-tpppop .tc-tpp-tbl tbody tr');
  const linked = await page.locator('#tc-tpppop .tc-tpp-al').count();
  check(linked >= before.length, `the preview marks the linked artists (${linked} for ${before.length} tracks)`);

  // the first line gets a new artist after its own: "<artist> & Nobody Here"
  await page.evaluate(() => {
    const ta = document.querySelector('#tc-tpppop .tc-tpp-ta'), lines = ta.value.split('\n');
    lines[0] = lines[0].replace(/ \(([^()]*)\)$/, ' & Nobody Here ($1)');
    ta.value = lines.join('\n'); ta.dispatchEvent(new Event('input'));
  });
  await page.click('#tc-tpppop .tc-tpp-ok');
  await until(() => page.locator('#tc-tpppop').count(), n => n === 0);

  const after = await credits(page);
  const first = after[0];
  check(first.length === before[0].length + 1 && first.at(-1).name === 'Nobody Here' && !first.at(-1).gid && first.at(-2).join === ' & ',
    `track 1: the new name is plain text after " & " (${JSON.stringify(first)})`);
  check(before[0].every((n, k) => first[k].gid === n.gid), `track 1 keeps its linked artists (${JSON.stringify(before[0])} → ${JSON.stringify(first)})`);
  for (let i = 1; i < before.length; i++)
    check(JSON.stringify(after[i]) === JSON.stringify(before[i]), `track ${i + 1} is unchanged (${JSON.stringify(before[i])} → ${JSON.stringify(after[i])})`);
});

test('Markdown links: the toggle seeds them, and Apply reads them, loading an artist not on the release', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  const before = await credits(page);
  await page.evaluate(() => window.__apolloEditor.openTrackPatternParser(0));
  await page.waitForSelector('#tc-tpppop .tc-tpp-tbl tbody tr');
  if ((await page.textContent('#tc-tpppop .tc-tpp-md')).includes('on')) await page.click('#tc-tpppop .tc-tpp-md');   // start from off
  const plain = await page.inputValue('#tc-tpppop .tc-tpp-ta');
  await page.click('#tc-tpppop .tc-tpp-md');
  const md = await page.inputValue('#tc-tpppop .tc-tpp-ta');
  check(md !== plain && /^\[.+\]: https?:\/\/[^ ]+\/artist\/[0-9a-f-]{36}/m.test(md) && /^1\. .* - \[/m.test(md), `the box holds Markdown links (${JSON.stringify(md.slice(0, 300))})`);
  const rowsShown = await page.locator('#tc-tpppop .tc-tpp-tbl tbody td.tc-tpp-raw:not(:empty)').count();
  check(rowsShown === before.length, `link lines are no rows (${rowsShown} filled rows for ${before.length} tracks)`);

  // line 1: its own artists plus Pink Floyd, linked by a new link line
  const PF = '83d91898-7763-47d7-b03b-b92132375c47';
  await page.evaluate(pf => {
    const ta = document.querySelector('#tc-tpppop .tc-tpp-ta'), lines = ta.value.split('\n');
    const t1 = lines.findIndex(l => /^1\. /.test(l));   // the medium heading comes first
    lines[t1] = lines[t1].replace(/ \(([^()]*)\)$/, ' & [The Floyd] ($1)');
    ta.value = lines.join('\n') + `\n[The Floyd]: https://musicbrainz.org/artist/${pf} (Pink Floyd)`; ta.dispatchEvent(new Event('input'));
  }, PF);
  await page.click('#tc-tpppop .tc-tpp-ok');
  await until(() => page.locator('#tc-tpppop').count(), n => n === 0, { timeout: 15000 });
  const after = await credits(page);
  const last = after[0].at(-1);
  check(last.name === 'The Floyd' && last.gid === PF, `track 1 ends with Pink Floyd credited as The Floyd (${JSON.stringify(after[0])})`);
  check(before[0].every((n, k) => after[0][k].gid === n.gid), 'track 1 keeps its own linked artists');
  for (let i = 1; i < before.length; i++)
    check(JSON.stringify(after[i]) === JSON.stringify(before[i]), `track ${i + 1} is unchanged (${JSON.stringify(before[i])} → ${JSON.stringify(after[i])})`);
});

test('Markdown links: the medium heading sets the format and the title, like Scribe', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openApollo(page, inject, { release: REL, tab: 'tracklist' });
  const before = await credits(page);
  await page.evaluate(() => window.__apolloEditor.openTrackPatternParser(0));
  await page.waitForSelector('#tc-tpppop .tc-tpp-tbl tbody tr');
  if ((await page.textContent('#tc-tpppop .tc-tpp-md')).includes('off')) await page.click('#tc-tpppop .tc-tpp-md');
  const md = await page.inputValue('#tc-tpppop .tc-tpp-ta');
  check(/^### Medium 1\b/.test(md), `the box opens with the medium heading (${JSON.stringify(md.split('\n')[0])})`);
  await page.evaluate(() => {
    const ta = document.querySelector('#tc-tpppop .tc-tpp-ta'), lines = ta.value.split('\n');
    lines[0] = '### Medium 1 — Vinyl — Side A'; ta.value = lines.join('\n'); ta.dispatchEvent(new Event('input'));
  });
  const foot = await page.textContent('#tc-tpppop .tc-tpp-cnt');
  check(/medium: Vinyl “Side A”/.test(foot), `the footer names what the heading sets (${foot})`);
  const rowsShown = await page.locator('#tc-tpppop .tc-tpp-tbl tbody td.tc-tpp-raw:not(:empty)').count();
  check(rowsShown === before.length, `the heading is no row (${rowsShown} filled rows for ${before.length} tracks)`);
  await page.click('#tc-tpppop .tc-tpp-ok');
  await until(() => page.locator('#tc-tpppop').count(), n => n === 0, { timeout: 15000 });
  const med = await page.evaluate(() => { const m = window.MB.releaseEditor.rootField.release().mediums()[0];
    const sel = [...document.querySelectorAll('select')].find(x => (x.getAttribute('data-bind') || '').includes('value: formatID'));
    const o = sel && [...sel.options].find(x => String(x.value) === String(m.formatID()));
    return { format: o ? o.textContent.trim() : String(m.formatID()), title: m.name() }; });
  check(med.format === 'Vinyl' && med.title === 'Side A', `the medium is Vinyl, titled Side A (${JSON.stringify(med)})`);
  const after = await credits(page);
  check(JSON.stringify(after) === JSON.stringify(before), 'the artists are unchanged');
});
