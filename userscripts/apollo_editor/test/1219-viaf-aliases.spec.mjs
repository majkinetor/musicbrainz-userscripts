import fs from 'node:fs';
import { test, check, SANDBOX, pristine, requireLogin, answerGm, attachShot } from '../../../dev/test/harness.mjs';
import { apolloGm } from './ap.mjs';

test.use({ gm: apolloGm(null, { xhr: 'node' }) });

const VIAF = fs.readFileSync(new URL('./fixtures/viaf-27357364.json', import.meta.url), 'utf8');

// #1219 VIAF's name forms come in as aliases: "Surname, Given" turned round with the heading as its sort name,
// DNB's real name a legal name, an initial-only name a search hint, Wikipedia's forms left out; a name another
// source already brought gets VIAF's icon instead of a second row. The link is the artist's real one, a cluster VIAF
// abandoned when it merged it into 27357364
test('VIAF name forms are imported as aliases', { tag: ['@sandbox', '@login'] }, async ({ page, inject, context }, testInfo) => {
  const { mbid } = await pristine(page, 'artist');
  await page.goto(`${SANDBOX}/artist/${mbid}/aliases`);
  await requireLogin(page);
  await page.evaluate(() => {
    const ul = document.createElement('ul'); ul.className = 'external_links';
    ul.innerHTML = '<li><a href="https://www.wikidata.org/wiki/Q330029">Wikidata</a></li><li><a href="https://viaf.org/viaf/78597033">VIAF</a></li>';
    document.querySelector('#sidebar').append(ul);
  });
  let calls = 0;
  await answerGm(context, ({ url }) => {
    if (url.startsWith('https://viaf.org/viaf/78597033')) { calls++; return { status: 200, body: JSON.stringify({ 'ns0:abandoned_viaf_record': { 'ns0:redirect': { 'ns1:viafID': 78597033, 'ns0:directto': 27357364 } } }) }; }
    if (url.startsWith('https://viaf.org/viaf/27357364')) { calls++; return { status: 200, body: VIAF }; }
    if (url.startsWith('https://www.wikidata.org/w/api.php')) return { status: 200, body: JSON.stringify({ entities: { Q330029: { id: 'Q330029', labels: { ja: { language: 'ja', value: 'Dominic Salole' } } } } }) };
    return null;
  });
  await inject('apollo_editor');
  const wd = page.getByRole('button', { name: 'Wikidata', exact: true }), viaf = page.getByRole('button', { name: 'VIAF', exact: true });
  await viaf.waitFor();
  check(calls === 0, 'no VIAF request before a click');
  await viaf.click();
  await page.locator('.tc-al-msg').filter({ hasText: 'aliases added for review' }).waitFor();
  const rows = () => page.locator('.tc-al-row').evaluateAll(rs => rs.map(r => ({ n: r.querySelector('.tc-al-n').value, s: r.querySelector('.tc-al-s').value, t: r.querySelector('.tc-al-t').value, src: [...r.querySelectorAll('.tc-al-source')].map(a => a.dataset.src) })).filter(x => x.n));
  let got = await rows();
  console.log(JSON.stringify(got));
  const row = n => got.find(x => x.n === n);
  check(row('Dominic Salole') && row('Dominic Salole').s === 'Salole, Dominic', 'turned round, heading as sort name: ' + JSON.stringify(got));
  check(row('Dominic Giancarlo Salole') && /legal/i.test(row('Dominic Giancarlo Salole').t), 'the real name is a legal name');
  check(row('D. Salole') && /hint/i.test(row('D. Salole').t), 'an initial-only name is a search hint');
  check(!got.some(x => /musicien|モッキー|Canad/.test(x.n)), 'no Wikipedia forms');
  check(got.filter(x => x.n === 'Dominic Salole').length === 1, 'one row per name');
  await wd.click();
  await page.locator('.tc-al-msg').filter({ hasText: 'No new aliases found' }).waitFor();
  got = await rows();
  check(got.filter(x => x.n === 'Dominic Salole').length === 1 && row('Dominic Salole').src.join() === 'VIAF,Wikidata', 'a repeated name gets the second source\'s icon, not a row: ' + JSON.stringify(row('Dominic Salole')));
  await attachShot(testInfo, page.locator('#tc-alias'), 'viaf-alias-review');
});
