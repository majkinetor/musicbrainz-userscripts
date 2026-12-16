import { test, check, SANDBOX, pristine, requireLogin, answerGm, attachShot } from '../../../dev/test/harness.mjs';
import { apolloGm } from './ap.mjs';

test.use({ gm: apolloGm(null, { xhr: 'node' }) });

// #1216 Wikidata's labels come in as localized aliases: the label for all languages once, without a
// locale, and no language whose label repeats it, its base language's, or the entity's own name
test('Wikidata labels are imported as localized aliases', { tag: ['@sandbox', '@login'] }, async ({ page, inject, context }, testInfo) => {
  const { mbid, name: canonical } = await pristine(page, 'artist');
  await page.goto(`${SANDBOX}/artist/${mbid}/aliases`);
  await requireLogin(page);
  await page.evaluate(() => {
    const ul = document.createElement('ul'); ul.className = 'external_links';
    ul.innerHTML = '<li><a href="https://www.discogs.com/artist/3993694">Discogs</a></li><li><a href="https://www.wikidata.org/wiki/Q2306">Wikidata</a></li>';
    document.querySelector('#sidebar').append(ul);
  });
  let calls = 0;
  const L = (language, value) => ({ language, value });
  await answerGm(context, ({ url }) => {
    if (!url.startsWith('https://www.wikidata.org/w/api.php')) return null;
    calls++;
    return { status: 200, body: JSON.stringify({ entities: { Q2306: { id: 'Q2306', labels: {
      mul: L('mul', 'Wiki Name'), en: L('en', 'Wiki Name'), 'en-gb': L('en-gb', 'Wiki Name'), de: L('de', canonical),
      ru: L('ru', 'Вики Нейм'), uk: L('uk', 'Вики Нейм'), sr: L('sr', 'Вики Срб'), 'sr-ec': L('sr-ec', 'Вики Срб'), 'sr-el': L('sr-el', 'Viki Srb'),
      ja: L('ja', 'ウィキ・ネーム'), 'zz-nope': L('zz-nope', 'Nowhere'),
    } } } }) };
  });
  await inject('apollo_editor');
  const button = page.getByRole('button', { name: 'Wikidata', exact: true });
  await button.waitFor();
  check(await page.getByRole('button', { name: 'All', exact: true }).isVisible(), 'All is offered with two sources');
  check(calls === 0, 'no Wikidata request before a click');
  await button.click();
  await page.locator('.tc-al-msg').filter({ hasText: 'aliases added for review' }).waitFor();
  const got = await page.locator('.tc-al-row').evaluateAll(rs => rs.map(r => [r.querySelector('.tc-al-n').value, r.querySelector('.tc-al-l').dataset.v || '']).filter(x => x[0]));
  console.log(JSON.stringify(got));
  const has = (n, l) => got.some(([a, b]) => a === n && (typeof l === 'function' ? l(b) : b === l));
  check(has('Wiki Name', '') && got.filter(x => x[0] === 'Wiki Name').length === 1, 'the label for all languages once, without a locale: ' + JSON.stringify(got));
  check(has('Вики Нейм', 'ru') && has('Вики Нейм', 'uk'), 'the same name in two languages is two aliases');
  check(got.filter(x => x[0] === 'Вики Срб').length === 1 && has('Вики Срб', 'sr'), 'a variant repeating its base language adds nothing');
  check(has('Viki Srb', l => /^sr/.test(l)), 'Serbian Latin maps to a Serbian locale');
  check(has('ウィキ・ネーム', 'ja'), 'Japanese maps to ja');
  check(!got.some(x => x[0] === canonical || x[0] === 'Nowhere'), 'neither the own name nor a label without a locale');
  check((await page.locator('.tc-al-source').evaluateAll(es => es.map(e => e.href))).every(u => u === 'https://www.wikidata.org/wiki/Q2306'), 'each row links its Wikidata source');
  check((await page.locator('.tc-al-note').inputValue()).includes('https://www.wikidata.org/wiki/Q2306'), 'the edit note names the source');
  await button.click();
  await page.locator('.tc-al-msg').filter({ hasText: 'No new aliases found' }).waitFor();
  await attachShot(testInfo, page.locator('#tc-alias'), 'wikidata-alias-review');
});
