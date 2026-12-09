// Shared setup for Platform Check's specs.
import { replayWs, answerGm, onSandbox, sandboxAs, SANDBOX } from '../../../dev/test/harness.mjs';

// Opens Platform Check on a release page on test.musicbrainz.org.
//   release   the PRODUCTION mbid (its sandbox copy when there is one)
//   replay    a fixture file: MusicBrainz's answers and every provider's (Spotify, Discogs,
//             Bandcamp, the search engines…) come from it, recorded once from the live
//             sites (RECORD_WS=1), so a spec sees the same candidates every run
//   links     { drop: RegExp, add: [url…] }: the release's links as the spec needs them,
//             taken off (or put on) the page and the web-service reply alike
//   storage   localStorage entries to seed (Platform Check's cache and queue live there);
//             every other pc:* entry is cleared first, so no earlier run's cache answers
//   settle    wait until every scan has finished (default true)
//             (the Artists & labels count is off: a spec that wants it sets pc:links-count)
// Returns the replay (or null), for done().
export async function openPc(page, inject, { release, replay = null, links = null, storage = {}, settle = true, before = null } = {}) {
  const ws = replay ? await replayWs(page, replay, { as: sandboxAs(release), web: true, trim }) : null;
  // Apple's token (#627) is cached in localStorage across runs: without one, every run asks for
  // it the same way, so a recording made here replays anywhere (a fresh CI profile too)
  if (replay) await page.context().addInitScript(() => { try { localStorage.removeItem('mbtools:apple-token'); } catch (e) {} });
  // Amazon's store is searched by barcode (a physical release only), and a release's own Amazon link is read:
  // never the live store, which answers a robot with a captcha page, and no fixture records it. An empty page
  // is what it finds here.
  if (replay) answerGm(page.context(), ({ url }) => /^https:\/\/www\.amazon\.[a-z.]+\//.test(url) ? { status: 200, body: '<!doctype html><html><body><div class="s-main-slot"></div></body></html>' } : null);
  // Juno's search (#1173) came after the fixtures were recorded, and it answers a robot with
  // Cloudflare's check: an empty results page here, as for Amazon
  if (replay) answerGm(page.context(), ({ url }) => /^https:\/\/www\.juno\.co\.uk\/search\//.test(url) ? { status: 200, body: '<!doctype html><html><body></body></html>' } : null);
  if (links) editLinks(page.context(), ws, links);
  if (before) await before();   // after the replay: an answerGm registered here is asked first
  for (let a = 1; ; a++) {
    try { await page.goto(`${SANDBOX}/release/${onSandbox(release)}`, { waitUntil: 'domcontentloaded', timeout: 60000 }); break; }
    catch (e) { if (a >= 3) throw e; await page.waitForTimeout(4000); }
  }
  await page.waitForSelector('#sidebar', { timeout: 30000 });
  // links are edited once MusicBrainz has hydrated the page: a node taken out before
  // that is a hydration error (React #418); a link is dropped by losing its href
  if (links) await page.waitForLoadState('load');
  await page.evaluate(({ storage, links }) => {
    Object.keys(localStorage).filter(k => k.startsWith('pc:')).forEach(k => localStorage.removeItem(k));
    for (const [k, v] of Object.entries(storage)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
    if (!links) return;
    if (links.drop) { const re = new RegExp(links.drop.source, links.drop.flags); document.querySelectorAll('a[href]').forEach(a => { if (re.test(a.href)) a.removeAttribute('href'); }); }
    for (const href of links.add || []) {
      const a = document.createElement('a'); a.href = href; a.textContent = new URL(href).hostname;
      document.querySelector('#sidebar ul.external_links, #sidebar')?.appendChild(a);
    }
  }, { storage, links: links && { drop: links.drop && { source: links.drop.source, flags: links.drop.flags }, add: links.add } });
  // #671's count of artist and label links asks MusicBrainz once the scans finish, after a
  // spec has read what it came for: off unless the spec sets it, so no run ends mid-request
  await page.evaluate(() => { if (GM_getValue('pc:links-count') === undefined) GM_setValue('pc:links-count', false); });
  await inject('platform_check');   // no @run-at: document-end, as a manager runs it
  await page.waitForSelector('#mb-pc-panel', { state: 'attached', timeout: 30000 });
  if (settle) await scansDone(page);
  return ws;
}

const YTM_DROP = new Set(['responseContext', 'trackingParams', 'clickTrackingParams', 'loggingContext', 'frameworkUpdates', 'thumbnail', 'thumbnails', 'thumbnailRenderer', 'thumbnailOverlay', 'straplineThumbnail', 'background', 'menu', 'overlay', 'buttons', 'multiSelectCheckbox', 'accessibility', 'accessibilityData']);

// What a recording keeps of a reply: of SoundCloud's 3 MB web-player script, only the
// public client_id Platform Check reads from it.
function trim(key, body) {
  // Apple's token (#627): the page names the web player's script, and the script carries the token.
  // Kept: that name, and a stand-in token of the same shape (the amp-api replies are keyed by URL).
  // (the one the script picks: -legacy first, as appleToken() looks for it)
  if (/^https:\/\/music\.apple\.com\/us\/browse/.test(key)) return (body.match(/\/assets\/index-legacy~[a-z0-9]+\.js/i) || body.match(/\/assets\/index~[a-z0-9]+\.js/i) || [''])[0];
  if (/^https:\/\/music\.apple\.com\/assets\/index/.test(key)) return 'eyJrecorded' + 'x'.repeat(100);
  if (/^https:\/\/a-v2\.sndcdn\.com\/assets\//.test(key)) return (body.match(/client_id\s*[:=]\s*"[a-zA-Z0-9]{20,40}"/) || [''])[0];
  // YouTube Music (#639): an album page is ~160 KB, most of it thumbnails, menus and tracking
  // data the script never reads. Kept: the text, the ids and links, the header and tracklist.
  // Amazon Music (#644): a search answer is ~1 MB (podcasts, audiobooks, images, menus). Kept: the
  // guest session's fields, and of a page its header and each shelf's rows (text and links).
  if (/^POST https:\/\/music\.amazon\.com\/config\.json/.test(key)) {
    try { const j = JSON.parse(body); return JSON.stringify({ accessToken: '', deviceId: j.deviceId, sessionId: j.sessionId, version: j.version, marketplaceId: j.marketplaceId, csrf: j.csrf }); } catch (e) { return body; }
  }
  if (/^POST https:\/\/na\.mesk\.skill\.music\.a2z\.com\//.test(key)) {
    try {
      const j = JSON.parse(body), t = j.methods.find(m => m.template).template;
      const link = l => (l && l.deeplink ? { deeplink: l.deeplink } : undefined);
      const keep = { interface: t.interface, headerText: t.headerText, headerPrimaryText: t.headerPrimaryText, headerTertiaryText: t.headerTertiaryText, headerLabel: t.headerLabel, footer: t.footer,
        widgets: (t.widgets || []).filter(w => (w.items || []).some(it => /^\/(albums|tracks)\//.test((it.primaryLink && it.primaryLink.deeplink) || ''))).map(w => ({ interface: w.interface, header: w.header,
          items: w.items.map(it => ({ primaryText: it.primaryText, secondaryText: it.secondaryText, secondaryText2: it.secondaryText2, secondaryText3: it.secondaryText3, tertiaryText: it.tertiaryText, primaryLink: link(it.primaryLink), primaryTextLink: link(it.primaryTextLink) })) })) };
      return JSON.stringify({ methods: [{ interface: j.methods[0].interface, template: keep }] });
    } catch (e) { return body; }
  }
  if (/^POST https:\/\/music\.youtube\.com\/youtubei\//.test(key)) {
    try { return JSON.stringify(JSON.parse(body), (k, v) => (YTM_DROP.has(k) ? undefined : v)); } catch (e) { return body; }
  }
  return body;
}

// Waits until the ↻ button stops spinning: every scan has reported.
export const scansDone = (page, timeout = 120000) =>
  page.waitForFunction(() => { const b = document.getElementById('mb-refresh-btn'); return b && !b.classList.contains('pc-scanning') && /All scans completed/.test(window.__pcLog ? window.__pcLog.messages().join(' ') : ''); }, null, { timeout });

// One provider row, as the panel shows it.
export const row = (page, p) => page.evaluate(p => {
  const r = document.getElementById('row-' + p), ico = document.getElementById('ico-' + p);
  return {
    exists: !!r, cls: r ? r.className : '', icon: ico ? ico.textContent.trim() : null,
    url: document.getElementById('mb-online-' + p)?.href || null,
    value: document.getElementById('val-' + p)?.textContent.trim() || '', valueTitle: document.getElementById('val-' + p)?.dataset.tip || '',
    master: document.getElementById('master-' + p)?.dataset.tip || '',
    blocked: !!r?.classList.contains('pc-blocked'), clickable: !!(ico && ico.onclick),
  };
}, p);

// The diagnostic log's text (the shared log, through its test hook).
export const logText = page => page.evaluate(() => window.__pcLog ? window.__pcLog.lines().join('\n') : '');

// A cache entry Platform Check wrote for this page's release.
export const cached = (page, p) => page.evaluate(p => {
  const id = location.pathname.split('/')[2];
  try { return JSON.parse(localStorage.getItem(`pc:cache:v2:${p}:${id}`) || 'null'); } catch (e) { return null; }
}, p);

// Keeps the release's web-service reply in step with the page's links.
function editLinks(context, ws, { drop, add = [] }) {
  answerGm(context, async ({ url, method }) => {
    if (method !== 'GET' || !/\/ws\/2\/release\/[0-9a-f-]{36}\?/.test(url)) return null;
    const a = ws ? await ws.answer(url) : await fetch(url, { headers: { Accept: 'application/json', 'User-Agent': 'mb-userscripts-tests/1.0' } }).then(async r => ({ status: r.status, body: await r.text() }));
    try {
      const j = JSON.parse(a.body);
      j.relations = (j.relations || []).filter(x => !(drop && x.url && drop.test(x.url.resource)));
      add.forEach(resource => j.relations.push({ 'target-type': 'url', url: { resource } }));
      return { status: a.status, body: JSON.stringify(j) };
    } catch (e) { return a; }
  });
}
