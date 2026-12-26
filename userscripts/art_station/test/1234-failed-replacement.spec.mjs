// #1234: a failed upload must not cost a cover, nor leave two.
//  · the removal of a cover waits while the upload that replaces it fails, and goes in with it on Repeat;
//  · an add that went in while its answer was lost isn't sent again on Repeat.
// For real on test.musicbrainz.org, on releases made for the run: only the failure is made up.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, check, until, pristine, pristineCover, SANDBOX } from '../../../dev/test/harness.mjs';
import { openArtStation } from './as.mjs';

// a real, decodable PNG to stand in for the archive's original: the sandbox's archive sends no CORS headers
const ICON_PNG = readFileSync(fileURLToPath(new URL('../icon.png', import.meta.url)));

test.use({ gm: { name: 'Art Station', values: {} } });

const rows = page => page.evaluate(() => [...document.querySelectorAll('#as-commit .as-cm-op')].map(r => ({
  label: r.querySelector('.as-cm-lb').textContent, st: r.querySelector('.as-cm-st').textContent, msg: r.querySelector('.as-cm-payload').textContent })));
const ended = page => until(() => rows(page), rs => rs.length && rs.every(r => '✅❌⛔⏸'.includes(r.st)), { timeout: 180000 });
const covers = async (page, release) => {
  await page.goto(`${SANDBOX}/release/${release}/cover-art`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  return page.evaluate(() => document.querySelectorAll('.artwork-cont').length);
};

// a release with one applied cover, Art Station on it, and that cover rotated: an add, a removal
async function rotated(page, inject) {
  const { mbid: release } = await pristine(page, 'release');
  await pristineCover(page, release);
  await page.goto(`${SANDBOX}/release/${release}/open_edits`, { waitUntil: 'load' });
  for (const href of await page.$$eval('a[href*="/test/accept-edit/"]', as => as.map(a => a.href))) await page.goto(href, { waitUntil: 'load' });
  await page.route(u => /coverartarchive\.org$/.test(u.hostname) && /\.(jpg|jpeg|png|gif)(\?|$)/i.test(u.pathname),
    r => r.fulfill({ status: 200, contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, body: ICON_PNG }));
  await openArtStation(page, inject, { release });
  await page.click('.as-card:not(.new) .as-thumb');
  await page.click('.as-lb-rot[data-deg="90"]');
  await until(() => page.evaluate(() => document.querySelectorAll('.as-card.new').length === 1 && document.querySelectorAll('.as-card.del').length === 1), Boolean, { timeout: 30000 });
  await page.click('.as-lb-x');
  await until(() => page.evaluate(() => !document.querySelector('.as-commit')?.disabled), Boolean);
  return release;
}
async function submit(page) {
  await page.click('.as-commit');
  await page.click('#as-commit .as-cm-go');
  return ended(page);
}
async function repeat(page) {
  await page.click('#as-commit .as-cm-go.as-cm-repeat');
  await until(() => rows(page), rs => rs.some(r => '⏳⏫○'.includes(r.st)), { timeout: 5000, every: 20 });
  return ended(page);
}

test('#1234: a cover is not removed while its replacement fails to upload', { tag: ['@sandbox', '@login', '@web'] }, async ({ page, inject }) => {
  test.setTimeout(300000);
  const release = await rotated(page, inject);
  const edits = [];
  page.on('request', r => { const m = r.method() === 'POST' && new URL(r.url()).pathname.match(/\/(add|remove|reorder)-cover-art/); if (m) edits.push(m[1]); });
  let down = true;
  await page.route(() => true, r => (down && r.request().method() === 'POST' && /^multipart\/form-data/.test(r.request().headers()['content-type'] || '')) ? r.fulfill({ status: 503, headers: { 'access-control-allow-origin': '*' }, body: '' }) : r.fallback());

  const first = await submit(page);
  console.log(JSON.stringify(first));
  check(first.find(r => /^Add/.test(r.label))?.st === '❌', 'the upload failed');
  const rm = first.find(r => /^Remove/.test(r.label));
  check(rm?.st === '⏸' && /waits for its replacement/.test(rm.msg), `the removal waits (${JSON.stringify(rm)})`);
  check(!edits.length, `no edit was sent (${edits.join(', ')})`);

  down = false;
  const again = await repeat(page);
  console.log(JSON.stringify(again));
  check(again.every(r => r.st === '✅'), `on Repeat all of it went in (${again.map(r => r.label + ' ' + r.st + ' ' + r.msg).join(' | ')})`);
  check(edits.indexOf('add') >= 0 && edits.indexOf('remove') > edits.indexOf('add'), `the add first, then the removal (${edits.join(', ')})`);
});

test('#1234: an add whose answer was lost is not sent twice', { tag: ['@sandbox', '@login', '@web'] }, async ({ page, inject }) => {
  test.setTimeout(300000);
  const release = await rotated(page, inject);
  let adds = 0;
  await page.route(u => u.pathname === `/release/${release}/add-cover-art`, async r => {
    if (r.request().method() !== 'POST') return r.fallback();
    adds++;
    if (adds > 1) return r.fallback();
    await r.fetch({ maxRedirects: 0 });   // MusicBrainz enters it…
    return r.abort();                     // …and the page never hears
  });
  const first = await submit(page);
  console.log(JSON.stringify(first));
  check(first.find(r => /^Add/.test(r.label))?.st === '❌', 'the add counts as failed');
  check(first.find(r => /^Remove/.test(r.label))?.st === '⏸', 'and the removal waits');

  const again = await repeat(page);
  console.log(JSON.stringify(again));
  check(again.find(r => /^Add/.test(r.label))?.msg === 'already on the release', 'Repeat finds it on the release');
  check(again.every(r => r.st === '✅'), `and the rest went in (${again.map(r => r.label + ' ' + r.st + ' ' + r.msg).join(' | ')})`);
  check(adds === 1, `one add was sent (${adds})`);
  const n = await covers(page, release);
  check(n === 2, `the release has the old cover (its removal open) and one copy, not two (${n} covers)`);
});
