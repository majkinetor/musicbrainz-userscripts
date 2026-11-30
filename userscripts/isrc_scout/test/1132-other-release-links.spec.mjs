// Find links on a pasted release's tracks (#1132): the album platforms (Spotify here) resolve by the
// pasted release's own album link, matched by position on that release, not the page's.
//
// Random Access Memories (links a Spotify album) is pasted into Scout on a sandbox release; its read
// comes from production's data (fixtures/ws-458.json.gz), with its recordings' Spotify track links
// taken out. Spotify is live. Nothing is submitted.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { test, check, until, answerGm } from '../../../dev/test/harness.mjs';
import { openScout } from './is.mjs';

const RAM = '5000a285-b67e-4cfc-b54b-2b98f1810d2e';
const stored = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/ws-458.json.gz', import.meta.url))).toString('utf8'));
const reply = (() => {
  const v = Object.values(stored)[0], j = JSON.parse(v.body);
  (j.media || []).forEach(md => (md.tracks || []).forEach(tk => { const rec = tk.recording; if (rec && rec.relations) rec.relations = rec.relations.filter(x => !/open\.spotify\.com\/(?:intl-[a-z-]+\/)?track\//i.test(x.url?.resource || '')); }));
  return JSON.stringify(j);
})();

test.use({ gm: { name: 'ISRC Scout' } });

test('#1132: a pasted release\'s tracks get links from its own album', { tag: ['@sandbox', '@web'] }, async ({ page, inject, context }) => {
  test.setTimeout(180000);
  answerGm(context, ({ url }) => (url.includes('/ws/2/release/' + RAM) ? { status: 200, body: reply } : null));
  await openScout(page, inject);
  const ownN = await page.locator('#ii-tbody tr[data-idx]').count();
  await page.locator('#ii-modal .ii-zen').click();
  await page.evaluate(id => {
    const dt = new DataTransfer(); dt.setData('text/plain', `https://test.musicbrainz.org/release/${id}`);
    document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, RAM);
  const n = await until(() => page.locator('#ii-tbody tr[data-idx]').count(), c => c > ownN, { timeout: 60000 });
  check(n > ownN, `the pasted release adds its tracks (${n - ownN})`);
  const cand = await until(() => page.evaluate(own => [...document.querySelectorAll('#ii-tbody tr[data-idx]')].filter(r => +r.dataset.idx >= own && r.querySelector('.ii-tl.cand[data-code="sp"]')).length, ownN), c => c > 0, { timeout: 20000 });
  check(cand > 0, `its tracks offer Spotify, by the pasted release's album link (${cand})`);
  await page.click('#ii-links-btn');
  const r = await until(() => page.evaluate(own => {
    const rows = [...document.querySelectorAll('#ii-tbody tr[data-idx]')].filter(r => +r.dataset.idx >= own);
    const a = rows.map(r => r.querySelector('.ii-tl.new[data-code="sp"]')).filter(Boolean);
    return { n: a.length, href: (a[0] || {}).href || '' };
  }, ownN), r => r.n >= 5, { timeout: 90000 });
  check(r.n >= 5, `its tracks resolve Spotify track links (${r.n})`);
  check(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?track\//.test(r.href), `a track URL ("${r.href}")`);
  // added: the links move to the linked column of their rows, as on the page's own release
  let posted = 0;
  await page.route('**/ws/js/edit/create', route => { posted++; route.fulfill({ status: 200, contentType: 'application/json', body: '{"edits":[]}' }); });
  await page.click('#ii-submit');
  const after = await until(() => page.evaluate(own => {
    const rows = [...document.querySelectorAll('#ii-tbody tr[data-idx]')].filter(r => +r.dataset.idx >= own);
    return rows.filter(r => r.querySelector('.ii-tl-linked .ii-tl.linked[data-code="sp"]')).length;
  }, ownN), n => n >= 1, { timeout: 20000 });
  check(posted >= 1 && after >= 1, `the added link shows as linked (${after}, ${posted} post)`);
});
