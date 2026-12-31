// ==UserScript==
// @name         Fuzzy Logic
// @namespace    https://github.com/majkinetor/musicbrainz-userscripts
// @version      2026.12.31.163349
// @description  Collects genres and tags from an entity's linked pages (Bandcamp, Discogs, Deezer, Apple Music, AllMusic, Beatport, Juno, Wikidata, SoundCloud, VocaDB, Last.fm, YouTube, RateYourMusic and Album of the Year, read when you open their pages), maps them to MusicBrainz genres and votes the ones you pick in one batch, optionally on the release group and recordings too. Replaces Taggregator.
// @author       majkinetor
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImNmbDAiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMxMmQ0ZjciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0OWI2ZjgiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0idmZsMCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzc2NjVmYSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VjNDFjOSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhZmwwIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZkNTZiIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmY4MzIwIi8+PC9saW5lYXJHcmFkaWVudD48ZmlsdGVyIGlkPSJnZmwwIiB4PSItMzAlIiB5PSItMzAlIiB3aWR0aD0iMTYwJSIgaGVpZ2h0PSIxNjAlIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIzIi8+PC9maWx0ZXI+PC9kZWZzPjxnIGZpbGwtb3BhY2l0eT0iLjI4Ij48Y2lyY2xlIGN4PSIxMjgiIGN5PSI4NCIgcj0iNTQiIGZpbGw9IiMxNmNjZjgiLz48Y2lyY2xlIGN4PSI4OSIgY3k9IjE1MCIgcj0iNTQiIGZpbGw9IiNiYTU2ZTkiLz48Y2lyY2xlIGN4PSIxNjciIGN5PSIxNTAiIHI9IjU0IiBmaWxsPSIjZmZhZTM4Ii8+PC9nPjxnIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iNyIgb3BhY2l0eT0iLjI4IiBmaWx0ZXI9InVybCgjZ2ZsMCkiPjxjaXJjbGUgY3g9IjEyOCIgY3k9Ijg0IiByPSI1NCIgc3Ryb2tlPSIjMTZjY2Y4Ii8+PGNpcmNsZSBjeD0iODkiIGN5PSIxNTAiIHI9IjU0IiBzdHJva2U9IiNiYTU2ZTkiLz48Y2lyY2xlIGN4PSIxNjciIGN5PSIxNTAiIHI9IjU0IiBzdHJva2U9IiNmZmFlMzgiLz48L2c+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSI2LjUiPjxjaXJjbGUgY3g9IjEyOCIgY3k9Ijg0IiByPSI1NCIgc3Ryb2tlPSJ1cmwoI2NmbDApIi8+PGNpcmNsZSBjeD0iODkiIGN5PSIxNTAiIHI9IjU0IiBzdHJva2U9InVybCgjdmZsMCkiLz48Y2lyY2xlIGN4PSIxNjciIGN5PSIxNTAiIHI9IjU0IiBzdHJva2U9InVybCgjYWZsMCkiLz48L2c+PC9zdmc+
// @match        *://*.musicbrainz.org/release/*
// @match        *://*.musicbrainz.org/release-group/*
// @match        *://*.musicbrainz.org/artist/*
// @match        *://*.musicbrainz.org/label/*
// @match        *://*.musicbrainz.org/recording/*
// @match        *://rateyourmusic.com/release/*
// @match        *://www.albumoftheyear.org/album/*
// @match        *://rateyourmusic.com/artist/*
// @match        *://www.albumoftheyear.org/artist/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_openInTab
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// @grant        unsafeWindow
// @connect      bandcamp.com
// @connect      api.discogs.com
// @connect      api.deezer.com
// @connect      itunes.apple.com
// @connect      www.allmusic.com
// @connect      www.beatport.com
// @connect      www.juno.co.uk
// @connect      query.wikidata.org
// @connect      soundcloud.com
// @connect      vocadb.net
// @connect      www.last.fm
// @connect      www.youtube.com
// @connect      *
// @run-at       document-end
// @noframes
// ==/UserScript==

(function () {
  'use strict';
  // RateYourMusic and Album of the Year sit behind a browser check, so they are never fetched: the genres are read
  // here, on the page you opened, and kept for the MusicBrainz entity that links it (#973)
  // decoded, so an escaped link and the page's own address meet; AOTY by its number alone, since a link to
  // album/55007 lands on album/55007-<title>.php
  const EXT_KEY = u => {
    let s = String(u); try { s = decodeURI(s); } catch (e) { /* keep as is */ }
    s = s.replace(/^https?:\/\/(www\.)?/i, '').replace(/[?#].*$/, '').replace(/\/+$/, '').toLowerCase();
    const m = s.match(/^albumoftheyear\.org\/(album|artist)\/(\d+)/);
    return 'fuzzy_logic:ext:' + (m ? 'albumoftheyear.org/' + m[1] + '/' + m[2] : s);
  };
  if (!/musicbrainz\.org$/.test(location.hostname)) {
    const read = () => {
      const txt = el => el.textContent.replace(/\s+/g, ' ').trim();
      let tags = [];
      if (/rateyourmusic/.test(location.hostname)) {
        tags = [...document.querySelectorAll('.release_pri_genres a.genre, .release_sec_genres a.genre, .artist_info a.genre, .info_content a.genre')].map(txt);
      } else {
        tags = [...document.querySelectorAll('a[href^="/genre/"], a[href*="albumoftheyear.org/genre/"]')]
          .filter(a => a.closest('.detailRow, .albumTopBox, .artistTopBox, .artistHeadline, [itemprop="genre"]')).map(txt);
        if (!tags.length) tags = [...document.querySelectorAll('meta[itemprop="genre"]')].map(m => m.content.trim());
      }
      tags = [...new Set(tags.filter(Boolean))];
      if (!tags.length && (!last || /error|not found|\b5\d\d\b|\b404\b|unavailable/i.test(document.title))) return false;
      // RYM can answer a link at another address (a renamed slug), so the genres also go under the link that opened
      // the tab (#fl-ext=…) and the page's canonical address
      const keys = new Set([EXT_KEY(location.href)]);
      const asked = (location.hash.match(/[#&]fl-ext=([^&]+)/) || [])[1];
      if (asked) try { keys.add(decodeURIComponent(asked)); } catch (e) { /* bad hash */ }
      const canon = document.querySelector('link[rel="canonical"], meta[property="og:url"]');
      const cu = canon && (canon.href || canon.content);
      if (cu) keys.add(EXT_KEY(cu));
      const val = JSON.stringify({ tags, at: Date.now() });
      keys.forEach(k => GM_setValue(k, val));
      return true;
    };
    // the page may fill in late: stop at the first read that finds genres, or say "none" after 8 s on a real page
    // (never on the browser check's page, which keeps the tab open until it is passed and the page reloads)
    const isCheck = () => /just a moment|attention required|verify/i.test(document.title) || !!document.querySelector('#challenge-form, #cf-challenge-running, .cf-turnstile');
    let n = 0, last = false;
    const t = setInterval(() => { if (isCheck()) return; last = ++n >= 8; if (read() || last) clearInterval(t); }, 1000);
    if (!isCheck() && read()) clearInterval(t);
    return;
  }
  const SETTINGS_ONLY = typeof MBU_SETTINGS_ONLY !== 'undefined' && !!MBU_SETTINGS_ONLY;   // #851: String Theory started this copy only to open its settings
  if (!SETTINGS_ONLY && !mbuClaim('fuzzy_logic', 'Fuzzy Logic')) return;

  const NAME = 'Fuzzy Logic';
  const VER = (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '0';
  // its own gradient ids each time, so two copies on a page don't share them
  let flIc = 0;
  const flSvg = (px) => { const id = "fl" + (++flIc); return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\"><defs><linearGradient id=\"c" + id + "\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#12d4f7\"/><stop offset=\"1\" stop-color=\"#49b6f8\"/></linearGradient><linearGradient id=\"v" + id + "\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7665fa\"/><stop offset=\"1\" stop-color=\"#ec41c9\"/></linearGradient><linearGradient id=\"a" + id + "\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffd56b\"/><stop offset=\"1\" stop-color=\"#ff8320\"/></linearGradient><filter id=\"g" + id + "\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><g fill-opacity=\".28\"><circle cx=\"128\" cy=\"84\" r=\"54\" fill=\"#16ccf8\"/><circle cx=\"89\" cy=\"150\" r=\"54\" fill=\"#ba56e9\"/><circle cx=\"167\" cy=\"150\" r=\"54\" fill=\"#ffae38\"/></g><g fill=\"none\" stroke-width=\"7\" opacity=\".28\" filter=\"url(#g" + id + ")\"><circle cx=\"128\" cy=\"84\" r=\"54\" stroke=\"#16ccf8\"/><circle cx=\"89\" cy=\"150\" r=\"54\" stroke=\"#ba56e9\"/><circle cx=\"167\" cy=\"150\" r=\"54\" stroke=\"#ffae38\"/></g><g fill=\"none\" stroke-width=\"6.5\"><circle cx=\"128\" cy=\"84\" r=\"54\" stroke=\"url(#c" + id + ")\"/><circle cx=\"89\" cy=\"150\" r=\"54\" stroke=\"url(#v" + id + ")\"/><circle cx=\"167\" cy=\"150\" r=\"54\" stroke=\"url(#a" + id + ")\"/></g></svg>".replace('<svg ', '<svg width="' + px + '" height="' + px + '" aria-hidden="true" '); };
  const ICON = flSvg(20), ICON_SM = flSvg(16);
  const ICON_URI = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImNmbDAiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMxMmQ0ZjciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0OWI2ZjgiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0idmZsMCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzc2NjVmYSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VjNDFjOSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhZmwwIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZkNTZiIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmY4MzIwIi8+PC9saW5lYXJHcmFkaWVudD48ZmlsdGVyIGlkPSJnZmwwIiB4PSItMzAlIiB5PSItMzAlIiB3aWR0aD0iMTYwJSIgaGVpZ2h0PSIxNjAlIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIzIi8+PC9maWx0ZXI+PC9kZWZzPjxnIGZpbGwtb3BhY2l0eT0iLjI4Ij48Y2lyY2xlIGN4PSIxMjgiIGN5PSI4NCIgcj0iNTQiIGZpbGw9IiMxNmNjZjgiLz48Y2lyY2xlIGN4PSI4OSIgY3k9IjE1MCIgcj0iNTQiIGZpbGw9IiNiYTU2ZTkiLz48Y2lyY2xlIGN4PSIxNjciIGN5PSIxNTAiIHI9IjU0IiBmaWxsPSIjZmZhZTM4Ii8+PC9nPjxnIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iNyIgb3BhY2l0eT0iLjI4IiBmaWx0ZXI9InVybCgjZ2ZsMCkiPjxjaXJjbGUgY3g9IjEyOCIgY3k9Ijg0IiByPSI1NCIgc3Ryb2tlPSIjMTZjY2Y4Ii8+PGNpcmNsZSBjeD0iODkiIGN5PSIxNTAiIHI9IjU0IiBzdHJva2U9IiNiYTU2ZTkiLz48Y2lyY2xlIGN4PSIxNjciIGN5PSIxNTAiIHI9IjU0IiBzdHJva2U9IiNmZmFlMzgiLz48L2c+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSI2LjUiPjxjaXJjbGUgY3g9IjEyOCIgY3k9Ijg0IiByPSI1NCIgc3Ryb2tlPSJ1cmwoI2NmbDApIi8+PGNpcmNsZSBjeD0iODkiIGN5PSIxNTAiIHI9IjU0IiBzdHJva2U9InVybCgjdmZsMCkiLz48Y2lyY2xlIGN4PSIxNjciIGN5PSIxNTAiIHI9IjU0IiBzdHJva2U9InVybCgjYWZsMCkiLz48L2c+PC9zdmc+';
  const BUSY_URI = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImNmbDAiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMxMmQ0ZjciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0OWI2ZjgiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0idmZsMCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzc2NjVmYSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VjNDFjOSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhZmwwIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZkNTZiIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmY4MzIwIi8+PC9saW5lYXJHcmFkaWVudD48ZmlsdGVyIGlkPSJnZmwwIiB4PSItMzAlIiB5PSItMzAlIiB3aWR0aD0iMTYwJSIgaGVpZ2h0PSIxNjAlIj48ZmVHYXVzc2lhbkJsdXIgc3RkRGV2aWF0aW9uPSIzIi8+PC9maWx0ZXI+PC9kZWZzPjxzdHlsZT5jaXJjbGV7YW5pbWF0aW9uOmMwIDEuNnMgY3ViaWMtYmV6aWVyKC40LDAsLjIsMSkgaW5maW5pdGV9LnIxe2FuaW1hdGlvbi1uYW1lOmMxfS5yMnthbmltYXRpb24tbmFtZTpjMn1Aa2V5ZnJhbWVzIGMwezUwJXt0cmFuc2Zvcm06dHJhbnNsYXRlKDAsMjQuMnB4KX19QGtleWZyYW1lcyBjMXs1MCV7dHJhbnNmb3JtOnRyYW5zbGF0ZSgyMS41cHgsLTEyLjFweCl9fUBrZXlmcmFtZXMgYzJ7NTAle3RyYW5zZm9ybTp0cmFuc2xhdGUoLTIxLjVweCwtMTIuMXB4KX19QG1lZGlhIChwcmVmZXJzLXJlZHVjZWQtbW90aW9uOnJlZHVjZSl7Y2lyY2xle2FuaW1hdGlvbi1kdXJhdGlvbjo0c319PC9zdHlsZT48ZyBmaWxsLW9wYWNpdHk9Ii4yOCI+PGNpcmNsZSBjbGFzcz0icjAiIGN4PSIxMjgiIGN5PSI4NCIgcj0iNTQiIGZpbGw9IiMxNmNjZjgiLz48Y2lyY2xlIGNsYXNzPSJyMSIgY3g9Ijg5IiBjeT0iMTUwIiByPSI1NCIgZmlsbD0iI2JhNTZlOSIvPjxjaXJjbGUgY2xhc3M9InIyIiBjeD0iMTY3IiBjeT0iMTUwIiByPSI1NCIgZmlsbD0iI2ZmYWUzOCIvPjwvZz48ZyBmaWxsPSJub25lIiBzdHJva2Utd2lkdGg9IjciIG9wYWNpdHk9Ii4yOCIgZmlsdGVyPSJ1cmwoI2dmbDApIj48Y2lyY2xlIGNsYXNzPSJyMCIgY3g9IjEyOCIgY3k9Ijg0IiByPSI1NCIgc3Ryb2tlPSIjMTZjY2Y4Ii8+PGNpcmNsZSBjbGFzcz0icjEiIGN4PSI4OSIgY3k9IjE1MCIgcj0iNTQiIHN0cm9rZT0iI2JhNTZlOSIvPjxjaXJjbGUgY2xhc3M9InIyIiBjeD0iMTY3IiBjeT0iMTUwIiByPSI1NCIgc3Ryb2tlPSIjZmZhZTM4Ii8+PC9nPjxnIGZpbGw9Im5vbmUiIHN0cm9rZS13aWR0aD0iNi41Ij48Y2lyY2xlIGNsYXNzPSJyMCIgY3g9IjEyOCIgY3k9Ijg0IiByPSI1NCIgc3Ryb2tlPSJ1cmwoI2NmbDApIi8+PGNpcmNsZSBjbGFzcz0icjEiIGN4PSI4OSIgY3k9IjE1MCIgcj0iNTQiIHN0cm9rZT0idXJsKCN2ZmwwKSIvPjxjaXJjbGUgY2xhc3M9InIyIiBjeD0iMTY3IiBjeT0iMTUwIiByPSI1NCIgc3Ryb2tlPSJ1cmwoI2FmbDApIi8+PC9nPjwvc3ZnPg==';   // the dock's icon while it works: the rings slide together and part

  // <ST-NET> — generated by dev/net/sync-gate.mjs from dev/net/mb-gate.mjs — DO NOT EDIT
  const MBN_GAP = 125;
  const MBN_JITTER = 500;
  const MBN_BURST = 4;
  const MBN_KEY = "mbu:mb-gate";
  const MBN_VERSION = 1;
  const MBN_LOCK = "mbu-mb-gate";
  const MBN_LOCK_HOLD = 30;
  const MBN_MAX_HOLD = 60000;
  const MBN_MAX_LEAD = 10000;
  const MBN_TRACE_MAX = 400;
  const MBN_TRACE_DB = "mbu-gate-trace";
  const MBN_MERGE_WAIT = 100;
  const MBN_CACHE_TTL = 300000;
  const MBN_CACHE_MAX = 150;
  const MBN_INC_ALONE = new Set(["recordings","recording-level-rels","work-level-rels","release-group-level-rels","discids","isrcs"]);
  function mbnGated(url) {
      const s = String(url || '');
      return /^\/ws\/2\//.test(s) || /^(https?:)?\/\/([a-z0-9-]+\.)*musicbrainz\.org\/ws\/2\//i.test(s);
  }
  async function mbnState(fn) {
      const rw = () => {
          let s = null, stored = true;
          try { s = JSON.parse(localStorage.getItem(MBN_KEY) || 'null'); } catch (e) { stored = false; }
          const g = globalThis.__mbnGate || (globalThis.__mbnGate = { tat: 0, cool: 0, hot: 0 });
          if (!stored) s = g;                                                        // no storage: this page's copy only
          else if (!s || typeof s !== 'object') s = { tat: 0, cool: 0, hot: 0 };   // none yet (or cleared): a fresh schedule
          if (s.version != null && s.version !== MBN_VERSION) throw new Error('Unsupported MusicBrainz gate version: ' + s.version);
          s.version = MBN_VERSION;
          // #938: no writer sets a hold past MBN_MAX_HOLD or a lead past MBN_MAX_LEAD, so a value
          // beyond them is broken (a bug, a clock that jumped): bring it back, for every tab after us
          const now = Date.now();
          if ((s.cool || 0) > now + MBN_MAX_HOLD) s.cool = now + MBN_MAX_HOLD;
          if ((s.scool || 0) > now + MBN_MAX_HOLD) s.scool = now + MBN_MAX_HOLD;
          if ((s.leadUntil || 0) > now + MBN_MAX_LEAD) s.leadUntil = now + MBN_MAX_LEAD;
          // nor a queue longer than a minute: slots that waits left behind (a closed tab) are dropped
          if ((s.tat || 0) > Math.max(now, s.cool || 0) + 60 * MBN_GAP) s.tat = Math.max(now, s.cool || 0) + 60 * MBN_GAP;
          if ((s.itat || 0) > Math.max(now, s.cool || 0) + 60 * MBN_GAP) s.itat = Math.max(now, s.cool || 0) + 60 * MBN_GAP;
          for (const k of ['last', 'ilast']) if ((s[k] || 0) > Math.max(now, s.cool || 0) + 60 * MBN_GAP) s[k] = Math.max(now, s.cool || 0) + 59 * MBN_GAP;
          const out = fn(s);
          Object.assign(g, s);
          try { localStorage.setItem(MBN_KEY, JSON.stringify({ ...s, tat: s.tat || 0, cool: s.cool || 0, hot: s.hot || 0, lead: s.lead || '', leadUntil: s.leadUntil || 0 })); } catch (e) {}
          return out;
      };
      // The lock is held for rw()'s synchronous moment and MBN_LOCK_HOLD after, so a wait of seconds
      // means it is stuck (a frozen or sandboxed holder): give up on it and go unlocked rather than
      // hang every request behind it.
      // The hold: Chromium hands a localStorage write to another tab's process a moment later, so a
      // tab taking the lock right after us could read the schedule before our booking and book the
      // same slot (two tabs at once sent four in a burst of three). Our caller has its answer at
      // once; only the next holder waits the hold out.
      let expired = false, settled = false;
      try {
          if (typeof navigator !== 'undefined' && navigator.locks && navigator.locks.request) {
              const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
              const timeout = mbnSleep(3000, () => settled).then(() => {
                  if (settled) return new Promise(() => {});   // the lock answered first
                  expired = true;
                  try { if (ctrl) ctrl.abort(); } catch (e) {}
                  throw new Error('MusicBrainz gate lock timed out');
              });
              // Some userscript bridges never settle the request on abort. The timer
              // must release our wait itself; a late grant must not book twice.
              let done;
              const answered = new Promise((res, rej) => { done = { res, rej }; });
              navigator.locks.request(MBN_LOCK, ctrl ? { signal: ctrl.signal } : {}, async () => {
                  if (expired) return;
                  try { done.res(rw()); } catch (e) { done.rej(e); return; }
                  await mbnSleep(MBN_LOCK_HOLD);
              }).catch(e => done.rej(e));
              return await Promise.race([answered, timeout]);
          }
      } catch (e) { /* no Web Locks here (an insecure or sandboxed context), or stuck: unlocked, like a lone script */ } finally { settled = true; }
      return rw();
  }
  function mbnSleep(ms, cancelled) {
      const end = Date.now() + Math.max(0, +ms || 0);
      const w = globalThis.__mbnWake1 || (globalThis.__mbnWake1 = { all: new Set(), due: new Map(), raf: 0, mo: null, worker: null, stall: null });
      const note = () => {   // a timer overdue by 2s: note it once a minute, for the log
          const now = Date.now();
          if (w.stall && now - w.stall.at < 60000) return;
          for (const d of w.due.values()) {
              if (now - d <= 2000) continue;
              let state = '', hidden = false;
              try { state = document.readyState; hidden = !!document.hidden; } catch (e) {}
              w.stall = { ms: now - d, at: now, state, hidden, told: false };
              return;
          }
      };
      const wake = () => { note(); for (const f of Array.from(w.all)) f(); };
      return new Promise(resolve => {
          let done = false;
          const tok = {};
          const me = () => {
              if (done) return;
              let stop = false;
              try { stop = !!(cancelled && cancelled()); } catch (e) {}
              const now = Date.now();
              if (!stop && now < end) return;
              done = true;
              w.due.delete(tok);   // a sleep another waker ended is not a late timer: its own timer may still be throttled minutes behind
              w.all.delete(me);
              if (!w.all.size) {   // the last sleeper: the wakers rest
                  try { if (w.raf) cancelAnimationFrame(w.raf); } catch (e) {}
                  w.raf = 0;
                  try { if (w.mo) w.mo.disconnect(); } catch (e) {}
                  w.mo = null;
                  try { if (w.worker && w.ticking) w.worker.postMessage(0); } catch (e) {}
                  w.ticking = false;
              }
              resolve(Math.max(0, now - end));
          };
          // the plain timer, left to fire after another waker ended the sleep: when it fires late, it says so
          // with a cancel check it runs in 250ms slices, so a cancel lands where nothing else wakes it (no page)
          const tick = () => {
              if (Date.now() - (w.due.get(tok) || Infinity) > 2000) note();
              w.due.delete(tok);
              me();
              if (!done) arm();
          };
          const arm = () => {
              const d = Math.max(1, Math.min(cancelled ? 250 : 2147483647, end - Date.now()));
              if (w.due.size < 500) w.due.set(tok, Date.now() + d);
              setTimeout(tick, d);
          };
          me();
          if (done) return;
          w.all.add(me);
          arm();
          try {   // a worker's timers run apart from the page's; a page that forbids blob workers falls back to frames
              if (w.worker === null && typeof Worker === 'function' && typeof Blob === 'function' && typeof URL !== 'undefined' && URL.createObjectURL) {
                  w.worker = false;
                  const wk = new Worker(URL.createObjectURL(new Blob(['let t=0;onmessage=e=>{clearInterval(t);t=0;if(e.data>0)t=setInterval(()=>postMessage(1),e.data)}'], { type: 'text/javascript' })));
                  wk.onmessage = () => { const x = globalThis.__mbnWake1; if (x) { x.wake && x.wake(); } };
                  wk.onerror = () => { w.worker = false; };
                  w.worker = wk;
              }
              w.wake = wake;
              if (w.worker && !w.ticking) { w.ticking = true; w.worker.postMessage(100); }
          } catch (e) { w.worker = false; }
          // no DOM watch: on a busy page (Mission Control's) every change ran the wake, and the lag was felt
          try {   // frames only without a worker: a frame loop runs the wake 60 times a second
              if (!w.worker && !w.raf && typeof requestAnimationFrame === 'function') {
                  const frame = () => { w.raf = 0; wake(); if (w.all.size && !w.worker) w.raf = requestAnimationFrame(frame); };
                  w.raf = requestAnimationFrame(frame);
              }
          } catch (e) {}
      });
  }
  function mbnRid() { return Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 6); }
  function mbnTabId() { return Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 5); }
  function mbnTabCheck(g) {
      try {
          if (window.top !== window || typeof BroadcastChannel === 'undefined') return;
          const root = document.documentElement, at = 'data-mbn-doc';
          const doc = root.getAttribute(at) || (root.setAttribute(at, mbnTabId()), root.getAttribute(at));
          const asked = g.tab, bc = new BroadcastChannel(MBN_KEY + '-tab');
          bc.onmessage = m => {
              const d = m.data || {};
              if (d.doc === doc) return;
              let now = '';
              try { now = sessionStorage.getItem(MBN_KEY + '-tab') || ''; } catch (e) {}
              if (d.q) { if (d.tab === (now || g.tab)) bc.postMessage({ tab: d.tab, doc }); return; }   // the id this page has now
              if (d.tab !== asked || g.tab !== asked) return;   // not our question, or this copy has already moved on
              if (!now || now === asked) { now = mbnTabId(); try { sessionStorage.setItem(MBN_KEY + '-tab', now); } catch (e) {} }
              g.tab = now;   // another copy in this page may have renamed it already: then take its new id
          };
          bc.postMessage({ q: 1, tab: asked, doc });
      } catch (e) { /* no channel: the id stays shared */ }
  }
  function mbnTraceDb() {
      const g = globalThis.__mbnTrace;
      if (!g.db) g.db = new Promise((ok, no) => {
          const q = indexedDB.open(MBN_TRACE_DB, 1);
          q.onupgradeneeded = () => { if (!q.result.objectStoreNames.contains('t')) q.result.createObjectStore('t', { keyPath: 'tab' }); };
          q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); q.onblocked = () => no(new Error('blocked'));
      });
      return g.db;
  }
  function mbnTraceKeep(add) {
      try {
          const g = globalThis.__mbnTrace;
          if (!add.length) return;
          const key = MBN_KEY + '-trace:' + g.tab;
          let list = [];
          try { list = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}
          if (!Array.isArray(list)) list = [];
          list = list.concat(add);
          localStorage.setItem(key, JSON.stringify(list.slice(-MBN_TRACE_MAX)));
      } catch (e) { /* no storage: no trace */ }
  }
  function mbnTrace(ev) {
      try {
          const g = globalThis.__mbnTrace || (globalThis.__mbnTrace = { tab: '', swept: 0 });
          if (!g.tab) {
              try { g.tab = sessionStorage.getItem(MBN_KEY + '-tab') || ''; } catch (e) {}
              if (!g.tab) { g.tab = mbnTabId(); try { sessionStorage.setItem(MBN_KEY + '-tab', g.tab); } catch (e) {} }
              mbnTabCheck(g);
          }
          if (!g.buf) g.buf = [];
          if (!g.flush) {
              g.flush = () => {
                  clearTimeout(g.timer); g.timer = 0;
                  // the tab's id as it is now: a renamed duplicate (mbnTabCheck) renames every copy of the gate in it,
                  // and the frames it holds, which share its sessionStorage
                  try { g.tab = sessionStorage.getItem(MBN_KEY + '-tab') || g.tab; } catch (e) {}
                  const pre = MBN_KEY + '-trace:', tab = g.tab, now = Date.now(), sweep = now - g.swept > 60000;
                  let add = g.buf; g.buf = [];
                  // the rows this tab's last page wrote to localStorage as it closed join the store now
                  if (!g.own) { g.own = 1; try { const l = JSON.parse(localStorage.getItem(pre + tab) || '[]'); localStorage.removeItem(pre + tab); if (Array.isArray(l)) add = l.concat(add); } catch (e) {} }
                  if (sweep) {   // once a minute: drop what tabs gone quiet for 10 minutes left in localStorage
                      g.swept = now;
                      try {
                          // one pass over the names: in Firefox each localStorage.key(i) walks the store from its start
                          for (const k of Object.keys(localStorage)) {
                              if (k.indexOf(MBN_KEY + '-title:') === 0) { localStorage.removeItem(k); continue; }   // before #1167
                              if (k.indexOf(pre) !== 0 || k === pre + tab) continue;
                              let last = 0;
                              try { const l = JSON.parse(localStorage.getItem(k) || '[]'); last = (l[l.length - 1] || {}).t || 0; } catch (e) {}
                              if (now - last > 600000) localStorage.removeItem(k);
                          }
                      } catch (e) {}
                  }
                  if (!add.length && !sweep) return Promise.resolve();
                  // the tab's page title, for the network log's tooltip; a worker frame keeps its tab's
                  let title = '';
                  try { if (window === window.top && document.title) title = String(document.title).slice(0, 200); } catch (e) {}
                  return mbnTraceDb().then(db => new Promise(done => {
                      const tx = db.transaction('t', 'readwrite'), st = tx.objectStore('t');
                      tx.oncomplete = tx.onerror = tx.onabort = () => done();
                      if (add.length) st.get(tab).onsuccess = ev => {
                          const r = ev.target.result || { tab, list: [] };
                          let list = (Array.isArray(r.list) ? r.list : []).concat(add);
                          if (list.length > MBN_TRACE_MAX) list = list.slice(-MBN_TRACE_MAX);
                          r.list = list; r.t = (list[list.length - 1] || {}).t || now;
                          if (title) r.title = title;
                          st.put(r);
                      };
                      // the records of tabs gone quiet for 10 minutes
                      if (sweep) st.openCursor().onsuccess = ev => {
                          const c = ev.target.result;
                          if (!c) return;
                          if (c.key !== tab && now - (c.value.t || 0) > 600000) c.delete();
                          c.continue();
                      };
                  })).catch(() => mbnTraceKeep(add));   // no IndexedDB: localStorage, as before #1167
              };
              try {   // leaving the page, or hiding it (a phone may never come back): write what waits
                  // the top page notes that it left, so the network log ends its open requests as "page left"
                  // and not as "no answer"; a worker frame closes while its page stays, so it notes nothing
                  // #1167: the page may close before an IndexedDB write ends, so what waits goes to localStorage, which
                  // writes at once; this tab's next page moves it to IndexedDB
                  // hiding does the same: a closing page hides as well, before or after pagehide, and a flush there
                  // would take the rows back out of localStorage into a write the closing page never ends
                  const keep = () => { clearTimeout(g.timer); g.timer = 0; const add = g.buf; g.buf = []; g.own = 0; mbnTraceKeep(add); };
                  addEventListener('pagehide', () => {
                      try { if (window === window.top) g.buf.push({ t: Date.now(), s: '', e: 'left' }); } catch (e) {}
                      keep();
                  });
                  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') keep(); });
              } catch (e) {}
          }
          // the name is read per call, never kept in the shared object: in String Theory's bundle every
          // member runs its own copy of the gate with its own GM_info, but globalThis is the bundle's one
          let script = '';
          try { script = String(GM_info.script.name || ''); } catch (e) {}
          const row = Object.assign({ t: Date.now(), s: script }, ev);
          if (row.l) row.l = mbnHideUrl(row.l);
          if (row.u) row.u = mbnHideUrl(row.u);
          g.buf.push(row);
          if (g.buf.length > MBN_TRACE_MAX) g.buf = g.buf.slice(-MBN_TRACE_MAX);
          if (!g.timer) g.timer = setTimeout(g.flush, 1000);
      } catch (e) { /* no storage: no trace */ }
  }
  function mbnHideUrl(s) {
      return String(s).replace(/([?&;])([^=&#\s]*)=([^&#\s]*)/g, (m, sep, k, v) => {
          let n = k;
          try { n = decodeURIComponent(k.replace(/\+/g, ' ')); } catch (e) {}
          const secret = /(^|[_.-])(token|secret|pass|passwd|password|auth|session|sid|csrf|code|key|apikey|sig|signature)$/i.test(n) || /[a-z](Token|Secret|Key|Password)$/.test(n);
          return v && secret ? sep + k + '=•••' : m;
      });
  }
  async function mbnSlot(o) {
      o = o || {};
      const t0 = Date.now(), background = o.background !== false;
      const tr = (e, x) => mbnTrace(Object.assign({ e, r: o.reason || undefined, en: o.entity || undefined, l: o.label || '', b: background ? 1 : 0, id: o.id || undefined, m: o.m, u: o.u }, x));
      // someone else's lead: a background request books its slot only once it ends or lapses
      // #938: a cap counted from each new `now` moves with it and never caps; count it from when
      // this wait first saw the value, so a broken one holds at most the longest real one
      const seen = (v, cap) => { if (v !== seen[cap + 'v']) { seen[cap + 'v'] = v; seen[cap + 't'] = Date.now(); } return Math.min(v, seen[cap + 't'] + cap); };
      for (let told = false; background;) {
          let s = null;
          try { s = JSON.parse(localStorage.getItem(MBN_KEY) || 'null'); } catch (e) { s = globalThis.__mbnGate; }
          const left = s && s.lead && s.lead !== o.lead ? seen(s.leadUntil || 0, MBN_MAX_LEAD) - Date.now() : 0;
          if (left <= 0) break;
          if (o.cancelled && o.cancelled()) { tr('cancel', { w: Date.now() - t0 }); return { ok: false, waited: Date.now() - t0 }; }
          if (!told) tr('lead', { w: left, by: String(s.lead).slice(0, 12) });
          if (!told && o.log) { told = true; o.log('info', 'MusicBrainz gate: ' + (o.label || 'request') + ' waits for a page being drawn'); }
          told = true;
          await mbnSleep(Math.min(left, 250), o.cancelled);
      }
      // a hidden tab's background request books only once the background queue is free: queued
      // ahead, it would hold up the visible tab's requests booked after it. It waits at most
      // MBN_MAX_LEAD for each queue end it sees, so a broken value doesn't hold it for good
      // a retry is not new work: it keeps its place at the head (below), hidden tab or not
      for (let told = false; background && !o.retry && typeof document !== 'undefined' && document.hidden;) {
          let s = null;
          try { s = JSON.parse(localStorage.getItem(MBN_KEY) || 'null'); } catch (e) { s = globalThis.__mbnGate; }
          // #log: the visible tab kept booking, so the queue end kept moving and a hidden wait ran 46s;
          // it waits MBN_MAX_LEAD in all, then books like any other
          const left = s && s.tat ? Math.min(seen(s.tat, MBN_MAX_LEAD), t0 + MBN_MAX_LEAD) - Date.now() : 0;
          if (left <= 0) break;
          if (o.cancelled && o.cancelled()) { tr('cancel', { w: Date.now() - t0 }); return { ok: false, waited: Date.now() - t0 }; }
          // #1095: the queue end seen now is not the wait: the visible tab keeps booking, so say the cap too
          if (!told) tr('hidden', { w: left, cap: t0 + MBN_MAX_LEAD - Date.now() });
          told = true;
          await mbnSleep(Math.min(left, 250), o.cancelled);
      }
      // a hold that appears while we queue ends for every waiter at once: each waiter then books
      // again, so they leave one a second instead of all together into a fresh 503
      let booked = null, rebooked = false;
      const book = head => mbnState(s => {
          // a search also waits out the search-shed hold: booked with it, the log names the real wait
          const now = Date.now(), cool = Math.max(s.cool || 0, o.search ? s.scool || 0 : 0), tat = s.tat || 0;
          // an interactive request (the page's own) never queues behind the background budget: it
          // has its own line (itat), a burst then one a second, so a page's handful of lookups don't
          // all leave at once into a 503 (and while MusicBrainz is throttling, no burst at all)
          let at;
          if (!background) {
              const itat = s.itat || 0, hot = s.hot && now <= cool + 30000;
              // the background lane already spends the burst while its queue reaches past now: the two
              // lanes bursting together sent five or six in one moment, and they all got a 503. Every booking
              // moves tat, the page's own too, so tat only past itat holds background bookings: tat > now
              // alone took the burst from the page's second request on, even with no background work at all
              const busy = tat > Math.max(now, itat);
              at = Math.max(now, rebooked || busy ? itat : itat - (hot ? 0 : (MBN_BURST - 1) * MBN_GAP), cool);
              // log: the burst reaches back from itat, so once a 200 cooled `hot` while a queue still
              // waited out a hold, a new request took the slot a queued one held and both got a 503;
              // the burst is for an idle line, never ahead of (or on) a slot still to come
              if ((s.ilast || 0) > now) at = Math.max(at, s.ilast + MBN_GAP);
              s.itat = Math.max(itat, at) + MBN_GAP;
              s.ilast = Math.max(s.ilast || 0, at);
          } else if (o.retry || head) {
              // log: a search's retry after its 503 booked at the end of a 13-request queue, three times
              // 8-12 s, and gave up while requests booked after it got through. A retry leaves first once
              // the hold ends (retries one a second among themselves, `rhead`), and every background slot
              // still to come moves one second later to make room (`bslip`, which each waiter adds to its own).
              // log: a search waiting out a search-shed hold is at the head too: it booked again at the end
              // each time, behind the lookups that went on meanwhile, ten holds in a row, 36 s for one search
              at = Math.max(now, cool, s.rhead || 0);
              s.rhead = at + MBN_GAP;
              if (tat > at) {
                  s.bslip = (s.bslip || 0) + MBN_GAP;
                  s.tat = tat + MBN_GAP;
                  if ((s.last || 0) > now) s.last += MBN_GAP;
                  s.last = Math.max(s.last || 0, at);
                  if (at > now) tr('book', { w: at - now, why: cool > now && cool >= at ? 'hold' : 'pace', re: 1, head: 1 });
                  return { at, why: cool > now && cool >= at ? 'MusicBrainz asked everyone to wait' : 'pacing, eight requests a second', slip: s.slip || 0, bslip: s.bslip };
              }
              s.last = Math.max(s.last || 0, at);
          } else {
              // #1096: while MusicBrainz throttles, no burst: the queue a hold built up leaves one
              // a second when it ends, not all in one millisecond into the next 503
              const hot = s.hot && now <= cool + 30000;
              at = Math.max(rebooked || hot ? Math.max(now, tat) : Math.max(now, tat - (MBN_BURST - 1) * MBN_GAP), cool);
              if ((s.last || 0) > now) at = Math.max(at, s.last + MBN_GAP);   // as above
              s.last = Math.max(s.last || 0, at);
          }
          s.tat = Math.max(tat, at) + MBN_GAP;
          const held = cool > now && cool >= at;
          const why = held ? 'MusicBrainz asked everyone to wait' : 'pacing, eight requests a second';
          // #1112: no queue length here: the slots ahead were 125 ms each plus every hold, so "13 queued"
          // meant 1.6 s, not 13 requests. The network log counts the requests waiting from the events
          if (at > now) tr('book', { w: at - now, why: held ? 'hold' : 'pace', re: rebooked ? 1 : 0 });
          return { at, why, slip: s.slip || 0, bslip: s.bslip || 0 };
      });
      booked = await book();
      // a cancelled wait hands its slot back when it is still the last one booked, so a page that
      // drops a queue of lookups (a Stop, a new page) does not leave every later request behind it
      const giveBack = force => mbnState(s => {
          if (!force && booked.at <= Date.now()) return;
          if (s.tat === booked.at + MBN_GAP) s.tat -= MBN_GAP;
          if (!background && s.itat === booked.at + MBN_GAP) s.itat -= MBN_GAP;
          if (background ? s.last === booked.at : s.ilast === booked.at) s[background ? 'last' : 'ilast'] = booked.at - MBN_GAP;
      });
      // #999: the wait logs again whenever its end moves later (a hold another tab or script set
      // while we queued) and every 10s it goes on, so a long wait is never silent
      let toldUntil = 0, toldAt = 0;
      for (;;) {
          if (o.cancelled && o.cancelled()) { await giveBack(); tr('cancel', { w: Date.now() - t0 }); return { ok: false, waited: Date.now() - t0 }; }
          let cool = 0, scool = 0, slip = 0, bslip = 0;
          try { const g = JSON.parse(localStorage.getItem(MBN_KEY) || 'null') || {}; cool = g.cool || 0; scool = g.scool || 0; slip = g.slip || 0; bslip = g.bslip || 0; } catch (e) { const g = globalThis.__mbnGate || {}; cool = g.cool || 0; scool = g.scool || 0; slip = g.slip || 0; bslip = g.bslip || 0; }
          // a hold set since we booked moved our slot later with the rest of the queue
          // #1112: and the network log says so: a request booked to wait 1.3 s started after 5.8 s, with no event between
          if (slip > booked.slip) { tr('moved', { w: slip - booked.slip, to: Math.max(0, booked.at + slip - booked.slip - Date.now()) }); booked.at += slip - booked.slip; booked.slip = slip; booked.why = 'MusicBrainz asked everyone to wait'; }
          // a retry took the head of the background queue: our slot moved a second later with the rest
          if (background && bslip > booked.bslip) { booked.at += bslip - booked.bslip; booked.bslip = bslip; }
          // a search also waits out the hold MusicBrainz set for searches
          const shed = !!o.search && scool > cool;
          if (o.search) cool = Math.max(cool, scool);
          const now = Date.now();
          cool = seen(cool, MBN_MAX_HOLD);   // a hold is never longer than the longest one the gate sets
          const until = Math.max(booked.at, cool), left = until - now;   // a hold that appeared while we queued
          if (left <= 0) {
              // every hold that ends past the slot books again, a second or third one included:
              // booking only once let the waiters of a later hold all leave in the same millisecond
              if (cool > booked.at) { rebooked = true; booked = await book(shed && background); continue; }
              break;
          }
          if (o.log && until - t0 > 1000 && (!toldAt || until > toldUntil + 1000 || now - toldAt >= 10000)) {
              const why = cool > booked.at ? (shed ? 'MusicBrainz asked searches to wait' : 'MusicBrainz asked everyone to wait') : booked.why;
              o.log('info', 'MusicBrainz gate: ' + (o.label || 'request') + (toldAt ? ' still waits, ' + Math.round(left / 100) / 10 + 's to go' : ' waits ' + Math.round((until - t0) / 100) / 10 + 's') + ' (' + why + ')');
              toldUntil = until; toldAt = now;
          }
          await mbnSleep(Math.min(left, 250), o.cancelled);   // in slices, so a cancel lands promptly
          const st = globalThis.__mbnWake1 && globalThis.__mbnWake1.stall;
          if (st && !st.told && o.log) {
              st.told = true;
              o.log('info', 'MusicBrainz gate: this page\'s timer fired ' + Math.round(st.ms / 100) / 10 + 's late (page ' + (st.state || '?') + (st.hidden ? ', hidden' : '') + '); waits wake on page activity too');
          }
      }
      // log: a request that waited out a lead or a hold sent anyway, and only after its 503 found the
      // answer a twin had brought back meanwhile; it looks once more just before it leaves
      const twin = o.twin && Date.now() - t0 >= MBN_MERGE_WAIT ? await o.twin() : null;   // one that didn't wait looked a moment ago
      if (twin) { await giveBack(true); return { ok: false, waited: Date.now() - t0, twin }; }
      tr('start', { w: Date.now() - t0, bs: o.bs, bt: o.bt });
      return { ok: true, waited: Date.now() - t0 };
  }
  async function mbnLead(token, ms) {
      return mbnState(s => {
          if (ms > 0) {
              // a lead that lapsed unrenewed ends in the log too, so every lead+ has its lead-
              const now = Date.now(), lapsed = s.lead && (s.leadUntil || 0) < now;
              if (lapsed) mbnTrace({ e: 'lead-', by: String(s.lead).slice(0, 12), why: 'lapsed', d: s.leadAt ? s.leadUntil - s.leadAt : undefined });
              if (s.lead !== token || lapsed) { mbnTrace({ e: 'lead+', by: String(token).slice(0, 12), w: Math.min(ms, MBN_MAX_LEAD) }); s.leadAt = now; }
              s.lead = token; s.leadUntil = now + Math.min(ms, MBN_MAX_LEAD);
          } else if (s.lead === token) {
              const now = Date.now(), late = (s.leadUntil || 0) < now, d = s.leadAt ? (late ? s.leadUntil : now) - s.leadAt : undefined;
              s.lead = ''; s.leadUntil = 0; s.leadAt = 0;
              mbnTrace({ e: 'lead-', by: String(token).slice(0, 12), why: late ? 'lapsed' : undefined, d });
          }
      });
  }
  async function mbnAnswer(status, header, o) {
      o = o || {};
      // for the Gate log: MusicBrainz's own rate-limit headers, which say whose budget ran out
      const rl = {};
      for (const [k, n] of [['lim', 'X-RateLimit-Limit'], ['rem', 'X-RateLimit-Remaining'], ['rst', 'X-RateLimit-Reset'], ['who', 'X-RateLimit-Who']]) {
          try { const v = header ? header(n) : null; if (v != null && v !== '') rl[k] = String(v).slice(0, 40); } catch (e) {}
      }
      rl.rs = mbnLength(header);
      const tr = (x, s) => mbnTrace(Object.assign({ e: 'answer', st: status, r: o.reason || undefined, en: o.entity || undefined, l: o.label || '', b: o.background === false ? 0 : 1, id: o.id || undefined, m: o.m, u: o.u, hot: s ? s.hot || 0 : undefined }, rl, x));
      if (status === 429 || status === 503) {
          const raw = header ? header('Retry-After') : null;
          const secs = Number(raw), date = raw ? Date.parse(raw) : NaN;
          const ra = Number.isFinite(secs) ? secs * 1000 : Number.isFinite(date) ? Math.max(0, date - Date.now()) : 0;
          // MusicBrainz shed searches, not this client: only searches wait, and the shared hot is untouched
          if (status === 503 && /^search-shed$/i.test(String(rl.who || '').trim())) {
              const hold = await mbnState(s => {
                  const now = Date.now();
                  if (now > (s.scool || 0) + 30000) s.shot = 0;
                  if (now >= (s.scool || 0)) s.shot = Math.min((s.shot || 0) + 1, 6);
                  // #1095: a shed clears within a second or so; growing holds only stalled the searches
                  const ms = Math.min(Math.max(1000, ra) + Math.round(Math.random() * MBN_JITTER), MBN_MAX_HOLD);
                  s.scool = Math.max(s.scool || 0, now + ms);
                  tr({ ra: raw == null ? undefined : String(raw).slice(0, 40), shold: s.scool - now, shot: s.shot }, s);
                  return s.scool - now;
              });
              if (o.log) o.log('warn', 'MusicBrainz gate: HTTP 503 (search-shed) — searches hold ' + Math.round(hold / 100) / 10 + 's');
              return { throttled: true, hold, shed: true };
          }
          const hold = await mbnState(s => {
              const now = Date.now();
              // One throttle, one step: the requests already in flight when it began all answer
              // 503 too, and each must not stretch the hold again. A throttle long gone doesn't
              // count at all: `hot` is shared and persists, and would otherwise slow every later
              // page for good.
              const load = /^global$/i.test(String(rl.who || '').trim());
              if (now > (s.cool || 0) + 30000) s.hot = 0;
              // #1095: nor does it count as a throttle of ours: a run of them (a 130s preflight) raised `hot`
              // to 6, which takes the burst away, and the queue crawled at one a second behind each hold
              if (!load && now >= (s.cool || 0)) s.hot = Math.min((s.hot || 0) + 1, 6);
              // the hold grows with each throttle in a row, a Retry-After included, so a long busy
              // spell gets fewer and fewer requests from us
              // #1095: a 503 that says MusicBrainz as a whole is out of room (X-RateLimit-Who: global) is
              // not about our pace: it came to a single request after a quiet spell, and the next one went
              // through. It holds a flat second (or its Retry-After); growing holds stalled every tab for nothing
              // #1095: a Retry-After is MusicBrainz's own answer for how long: "Retry-After: 5" held 10s at hot 2,
              // where Credit Hoarder alone waited the 5. Only a 503 without one grows
              const ms = Math.min(Math.max(1000, ra) * (load || raw != null ? 1 : Math.max(1, s.hot)) + Math.round(Math.random() * MBN_JITTER), MBN_MAX_HOLD);   // #1112 jitter
              // log: every waiter whose slot a hold passed booked again at the end of the queue, behind
              // requests booked after it, and a hidden tab's (whose timer wakes late) went last again on
              // each hold: one waited 40s. The hold now moves the whole queue later by its length, the
              // slots still to come and every waiter's (`slip`, which each adds to its own), so the
              // queue keeps its order and its one a second
              const from = Math.max(now, s.cool || 0);
              s.cool = Math.max(s.cool || 0, Date.now() + ms);
              const d = s.cool - from;
              if (d > 0) {
                  s.slip = (s.slip || 0) + d;
                  for (const k of ['tat', 'itat', 'last', 'ilast', 'rhead']) if ((s[k] || 0) > now) s[k] += d;
              }
              tr({ ra: raw == null ? undefined : String(raw).slice(0, 40), hold: s.cool - Date.now() }, s);
              return s.cool - Date.now();
          });
          if (o.log) o.log('warn', 'MusicBrainz gate: HTTP ' + status + (raw != null ? ' (Retry-After: ' + raw + ')' : '') + (rl.who ? ' [' + String(rl.who).slice(0, 20) + ']' : '') + ' — every script holds ' + Math.round(hold / 100) / 10 + 's');
          return { throttled: true, hold };
      }
      if (status >= 200 && status < 500) await mbnState(s => {
          if (s.hot) s.hot = Date.now() > (s.cool || 0) + 30000 ? 0 : s.hot - 1;
          if (o.search && s.shot) s.shot = Date.now() > (s.scool || 0) + 30000 ? 0 : s.shot - 1;
          tr({}, s);
      });
      else tr({});
      return { throttled: false, hold: 0 };
  }
  function mbnBodySize(init) {
      const b = init && init.body;
      if (b == null) return undefined;
      try {
          if (typeof b === 'string') return new TextEncoder().encode(b).length;
          if (b instanceof URLSearchParams) return new TextEncoder().encode(b.toString()).length;
          if (typeof Blob !== 'undefined' && b instanceof Blob) return b.size;
          if (b.byteLength != null) return b.byteLength;
      } catch (e) {}
      return undefined;
  }
  function mbnBodyText(init) {
      const MBN_SECRET = /secret|token|pass|auth|session|csrf|code|key|sig/i;
      const b = init && init.body;
      let s = null;
      try { s = typeof b === 'string' ? b : typeof URLSearchParams !== 'undefined' && b instanceof URLSearchParams ? b.toString() : null; } catch (e) {}
      if (s == null || s.length > 300) return undefined;
      const t = s.trim();
      if (/^[{[]/.test(t)) {
          try {
              const hide = v => Array.isArray(v) ? v.map(hide) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, MBN_SECRET.test(k) ? '•••' : hide(x)])) : v;
              return JSON.stringify(hide(JSON.parse(t)));
          } catch (e) { return undefined; }
      }
      if (/^[^=&\s]+=\S*$/.test(t)) {   // a form: key=value&…
          return t.split('&').map(kv => {
              const i = kv.indexOf('=');
              let k = i < 0 ? kv : kv.slice(0, i);
              try { k = decodeURIComponent(k.replace(/\+/g, ' ')); } catch (e) {}
              return i > 0 && MBN_SECRET.test(k) ? kv.slice(0, i + 1) + '•••' : kv;
          }).join('&');
      }
      return MBN_SECRET.test(t) ? undefined : t;   // other text: kept only when nothing in it looks like a secret
  }
  function mbnLength(header) {
      try { const v = header ? header('Content-Length') : null; return v != null && /^\d+$/.test(String(v).trim()) ? +v : undefined; } catch (e) { return undefined; }
  }
  function mbnGmSize(x) {
      try {
          const h = /^content-length:\s*(\d+)\s*$/im.exec(String(x.responseHeaders || ''));
          if (h) return +h[1];
          const r = x.response;
          if (r && r.byteLength != null) return r.byteLength;
          if (typeof Blob !== 'undefined' && r instanceof Blob) return r.size;
          return typeof x.responseText === 'string' ? x.responseText.length : undefined;
      } catch (e) { return undefined; }
  }
  function mbnReasons(fn) { mbnReasons.fn = fn; }
  function mbnReasonOf(url, method) {
      try { return (mbnReasons.fn && mbnReasons.fn(String(url), String(method || 'GET').toUpperCase())) || undefined; } catch (e) { return undefined; }
  }
  async function mbnLog(url, init, o) {
      o = o || {};
      let h = '', p = String(url);
      // a blob: or data: URL stays on this computer: not a network request, not logged
      if (/^(blob|data):/i.test(p)) return (o.send || fetch)(url, init);
      // a host that isn't MusicBrainz is external, the page's own one too (Beatport's pages)
      try { const x = new URL(p, location.href); p = x.pathname + x.search; if (!/(^|\.)musicbrainz\.(org|eu)$/.test(x.hostname)) h = x.host; } catch (e) {}
      const ev = { r: o.reason || mbnReasonOf(url, (init && init.method) || o.method), en: o.entity || undefined, l: o.label || p.slice(0, 120), u: o.u || (o.label ? p.slice(0, 300) : undefined), b: o.background === false ? 0 : 1,
          id: o.id || mbnRid(), m: o.m || String((init && init.method) || o.method || 'GET').toUpperCase(), h: h || undefined, x: 1 };
      mbnTrace(Object.assign({ e: 'start', bs: mbnBodySize(init), bt: mbnBodyText(init) }, ev));
      try {
          const r = await (o.send || fetch)(url, init);
          mbnTrace(Object.assign({ e: 'answer', st: r.status, rs: r.rs != null ? r.rs : mbnLength(n => r.headers && r.headers.get(n)) }, ev));
          return r;
      } catch (e) {
          mbnTrace(Object.assign({ e: 'error', err: String((e && (e.name === 'AbortError' ? 'aborted' : e.message)) || e).slice(0, 80) }, ev));
          throw e;
      }
  }
  function mbnGm(opts, fn) {
      fn = fn || (typeof GM_xmlhttpRequest !== 'undefined' ? GM_xmlhttpRequest : null);
      let fin = null;
      mbnLog(opts.url, { method: opts.method || 'GET', body: opts.data }, { send: () => new Promise((ok, no) => { fin = { ok, no }; }) }).catch(() => {});
      const end = (x, msg) => {
          if (!fin) return;
          const g = fin; fin = null;
          if (!msg) { g.ok({ status: (x && x.status) || 0, rs: x ? mbnGmSize(x) : undefined }); return; }
          const e = new Error(msg); if (msg === 'aborted') e.name = 'AbortError'; g.no(e);
      };
      const wrap = (name, msg) => { const f = opts[name]; return (...a) => { end(a[0], msg); if (f) return f(...a); }; };
      return fn(Object.assign({}, opts, { onload: wrap('onload'), onerror: wrap('onerror', 'network error'), ontimeout: wrap('ontimeout', 'timeout'), onabort: wrap('onabort', 'aborted') }));
  }
  function mbnGmFn(fn) { return fn ? o => mbnGm(o, fn) : null; }
  function mbnXhr(xhr, url, method, body, o) {
      mbnLog(url, { method: method || 'GET', body }, { ...o, send: () => new Promise((ok, no) => {
          xhr.addEventListener('load', () => ok({ status: xhr.status, rs: mbnGmSize({ responseHeaders: xhr.getAllResponseHeaders(), response: xhr.responseType && xhr.responseType !== 'text' ? xhr.response : null, responseText: !xhr.responseType || xhr.responseType === 'text' ? xhr.responseText : null }) }));
          xhr.addEventListener('error', () => no(new Error('network error')));
          xhr.addEventListener('timeout', () => no(new Error('timeout')));
          xhr.addEventListener('abort', () => { const e = new Error('aborted'); e.name = 'AbortError'; no(e); });
      }) }).catch(() => {});
      return xhr;
  }
  async function mbnFetch(url, init, o) {
      o = o || {};
      if (!o.reason) { const r = mbnReasonOf(url, init && init.method); if (r) o = Object.assign({}, o, { reason: r }); }
      // #1098: a write (an edit, an ISRC submit) makes every cached answer old. Marked when it goes out and
      // again when it is answered: a read sent while the write runs gets the answer from before the write,
      // and without the second mark it was cached as new (ISRC Scout's links count stayed after a submit)
      if (!o.wrote && !/^(GET|HEAD)$/i.test(String((init && init.method) || 'GET'))) {
          mbnEdited();
          try { return await mbnFetch(url, init, Object.assign({}, o, { wrote: true })); } finally { mbnEdited(); }
      }
      {   // the Gate log names a request by what it asks for, or by the caller's name with its path kept in u
          let p = String(url);
          try { const u = new URL(p, location.href); p = u.pathname.replace(/^\/ws\/2\//, '') + u.search.replace(/[?&]fmt=json\b/, '').replace(/^&/, '?'); } catch (e) {}
          o = Object.assign({}, o, o.label ? { u: p.slice(0, 300) } : { label: p.slice(0, 120) }, { m: String((init && init.method) || 'GET').toUpperCase(), bs: mbnBodySize(init), bt: mbnBodyText(init) });
      }
      if (!mbnGated(url)) {
          return mbnLog(url, init, Object.assign({}, o, { send: async (u, i) => {
              const r = await fetch(u, i);
              if (!mbnWebsite(u) || !(await mbnIsCheck(r))) return r;
              // #733: MusicBrainz's browser check answered instead: nothing was done (a POST is safe
              // to repeat), so pass the check and ask again
              return (await mbnReverify(u, i, o)) ? fetch(u, i) : r;
          } }));
      }
      const t0 = Date.now(), give = attempt => o.tries ? attempt >= o.tries : o.background === false ? Date.now() - t0 > 45000 : attempt >= 4;
      if (o.search === undefined) {   // a search (?query=) waits out a search-shed hold, nothing else does
          let q = false;
          try { q = new URL(String(url), location.href).searchParams.has('query'); } catch (e) {}
          o = Object.assign({}, o, { search: q });
      }
      // one id for the request and its retries, so the Gate log keeps it apart from a twin
      if (!o.id) o = Object.assign({}, o, { id: mbnRid() });
      // `at` gives the URL at the moment the request leaves: a queued read's inc list can still grow
      // set below for a read: (inc, self) => a twin's answer that came back while this one waited, or
      // null; asked just before it leaves and before a retry
      let peek = null;
      const go = async (at, inc, self) => {
          const twin = peek ? () => peek(inc ? inc() : want, self) : null;
          for (let attempt = 1; ; attempt++) {
              const slot = await mbnSlot(Object.assign({}, o, twin ? { twin } : {}, attempt > 1 ? { retry: true } : {}));
              if (slot.twin) return slot.twin;
              if (!slot.ok) return null;
              let r;
              try {
                  // #log: an o.send that never settles (no timeout of its own) left the request open in
                  // the Gate log for good; mbnWsFetch gives up at 35s, so any send does at 40s
                  let quit = false;
                  const sent = (o.send || mbnWsFetch)(at ? at() : url, init);
                  r = await Promise.race([sent, mbnSleep(40000, () => quit).then(() => { if (!quit) throw new TypeError('no answer in 40s'); return new Promise(() => {}); })]);
                  quit = true;
              }
              catch (e) { mbnTrace({ e: 'error', r: o.reason || undefined, en: o.entity || undefined, l: o.label, b: o.background === false ? 0 : 1, id: o.id, m: o.m, err: String((e && (e.name === 'AbortError' ? 'aborted' : e.message)) || e).slice(0, 80) }); throw e; }
              const a = await mbnAnswer(r.status, n => r.headers.get(n), o);
              if (!a.throttled) return r;
              // a background search MusicBrainz sheds twice is given up: searches are what it drops when busy
              const shed = a.shed && o.background !== false && attempt >= 2;
              if (give(attempt) || shed) { mbnTrace({ e: 'giveup', r: o.reason || undefined, en: o.entity || undefined, l: o.label, b: o.background === false ? 0 : 1, id: o.id, m: o.m, st: r.status, n: attempt }); return r; }
              // log: a twin sent apart from this one got its 200 while this one waited: no retry
              const hit = twin && await twin();
              if (hit) return hit;
          }
      };
      // Reads of the same thing share one fetch, and each caller gets its own clone of the answer.
      // Two members of String Theory's bundle, or one page drawn twice, otherwise send it twice.
      //   join   a read whose inc list the running or queued one already covers waits for its answer
      //   merge  a read that differs only in inc joins one still queued: that one then leaves
      //          asking for both inc lists (one page's scripts all ask for its entity at load)
      // A write (POST, a body) always goes on its own. MBN_INC_ALONE incs change what an answer
      // costs or needs (a login, a smaller page), so they are never added to a read that lacks them.
      const m = String((init && init.method) || 'GET').toUpperCase();
      let key = '', want = null, base = null;
      if ((m === 'GET' || m === 'HEAD') && !(init && init.body)) {
          try {
              base = new URL(String(url), location.href);
              // with fmt=json, an Accept: application/json header changes nothing: one script sends it, another doesn't
              const h = init && init.headers, json = base.searchParams.get('fmt') === 'json';
              const he = h ? (typeof h.entries === 'function' ? Array.from(h.entries()) : Array.isArray(h) ? h : Object.entries(h)).filter(([k, v]) => !(json && /^accept$/i.test(k) && /^application\/json$/i.test(String(v).trim()))) : [];
              const hs = he.length ? JSON.stringify(he) : '';
              want = new Set((base.searchParams.get('inc') || '').split(/[\s+]+/).filter(Boolean));
              const rest = Array.from(base.searchParams.entries()).filter(([k]) => k !== 'inc').sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : 1);
              key = m + ' ' + base.origin + base.pathname + '?' + new URLSearchParams(rest) + ' ' + hs;
          } catch (e) { key = ''; }
      }
      if (!key) return go();
      const live = globalThis.__mbnLive || (globalThis.__mbnLive = new Map());
      const sig = init && init.signal;
      const mine = () => !(o.cancelled && o.cancelled()) && !(sig && sig.aborted);
      const covers = (run, inc = want) => { for (const i of inc) if (!run.inc.has(i)) return false; return true; };
      // a background read may share a page's read; a page's read shares a background one only once it is sent
      const bg = o.background !== false, ahead = run => run.sent || !run.bg || bg;
      // merge: the two have the same MBN_INC_ALONE incs
      const fits = (run, inc = want) => { for (const i of MBN_INC_ALONE) if (run.inc.has(i) !== inc.has(i)) return false; return true; };
      // join or cache: a lookup's answer with more incs answers this one too
      const lookup = /^\/ws\/2\/[a-z-]+\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(base.pathname);
      const answers = run => lookup || fits(run);
      // #1098: a recent answer for the same thing, when no edit went out since
      const cacheable = !o.fresh && !(init && init.credentials && init.credentials !== 'omit') && !base.searchParams.has('query') && (lookup || fits({ inc: new Set() }));
      let looked = !cacheable;
      // answers that came from a twin or the cache: not put in the cache again (that would make them new)
      const kept = new WeakSet();
      // the twin check before a request leaves: a run sent in the meantime that answers it (joined,
      // as below), else the cache. A run that is itself waiting on a twin is never joined, so two
      // runs retrying apart can't wait on each other
      peek = async (inc, self) => {
          const tb = o.background === false ? 0 : 1;
          const x = (live.get(key) || []).find(x => x !== self && x.sent && !x.twin && covers(x, inc) && (lookup || fits(x, inc)));
          if (x) {
              if (self) self.twin = x;
              mbnTrace({ e: 'join', r: o.reason || undefined, en: o.entity || undefined, l: o.label, b: tb, id: o.id, m: o.m, with: x.label });
              let r = null;
              try { r = await x.p; } catch (e) { r = null; }
              if (self) self.twin = null;
              if (r && r.ok) { r = r.clone(); kept.add(r); return r; }
          }
          const hit = cacheable && await mbnCacheGet(key, inc);
          if (!hit) return null;
          mbnTrace({ e: 'cache', r: o.reason || undefined, en: o.entity || undefined, l: o.label, b: tb, id: o.id, m: o.m, w: Math.round((Date.now() - hit.at) / 1000) });
          kept.add(hit.r);
          return hit.r;
      };
      for (;;) {
          const runs = live.get(key) || [];
          let run = runs.find(x => covers(x) && answers(x) && ahead(x)), how = 'join';
          if (!run) { run = runs.find(x => !x.sent && fits(x) && ahead(x)); how = 'merge'; }
          if (!run && !looked) {
              looked = true;
              const hit = await mbnCacheGet(key, want);
              if (hit) { mbnTrace({ e: 'cache', r: o.reason || undefined, en: o.entity || undefined, l: o.label, b: bg ? 1 : 0, id: o.id, m: o.m, w: Math.round((Date.now() - hit.at) / 1000) }); return hit.r; }
              // the cache is read asynchronously: the same read asked in that moment is in `live` by now
              continue;
          }
          if (!run) break;
          const add = how === 'merge' ? Array.from(want).filter(i => !run.inc.has(i)) : [];
          for (const i of add) run.inc.add(i);
          mbnTrace({ e: how, r: o.reason || undefined, en: o.entity || undefined, l: o.label, b: o.background === false ? 0 : 1, id: o.id, m: o.m, with: run.label, add: add.join(' ') || undefined });
          const p = run.p;
          // this caller's own Stop or abort still ends its wait, whatever the first caller does
          const stop = new Promise(res => {
              if (sig) sig.addEventListener('abort', () => res('stop'), { once: true });
              if (o.cancelled) { const t = setInterval(() => { if (o.cancelled()) { clearInterval(t); res('stop'); } }, 250); p.then(() => clearInterval(t), () => clearInterval(t)); }
          });
          let r;
          try { r = await Promise.race([p, stop]); } catch (e) { if (!mine()) throw e; r = null; }
          if (r === 'stop') {
              if (sig && sig.aborted) throw (sig.reason instanceof Error ? sig.reason : new DOMException('The operation was aborted.', 'AbortError'));
              return null;
          }
          // a wider read MusicBrainz refused (a 400 for an inc it won't take here) might not refuse
          // this one's own: it asks alone
          if (r && !r.ok && r.status !== 404 && run.inc.size !== want.size) return go();
          if (r) return r.clone();
          if (!mine()) return null;
          // the first caller was cancelled or aborted, this one wasn't: it asks for itself
      }
      // epoch: the edits known before the read goes out. A read sent before a write and answered after it
      // is kept under the old epoch, so the cache drops it instead of serving the answer from before the write
      const run = { inc: new Set(want), sent: false, bg, label: o.label, p: null, twin: null, epoch: mbnEditEpoch() };
      // #1097: a new read waits MBN_MERGE_WAIT before it books, so the reads a page's scripts send
      // at load in the same moment merge into it instead of all leaving on their own
      // #1097: only background reads wait for others; the lead and interactive reads go at once
      run.p = mbnSleep(bg && !o.lead ? MBN_MERGE_WAIT : 0).then(() => mine() ? go(() => {
          run.sent = true;
          if (run.inc.size === want.size) return url;   // nothing merged: as asked
          const u = new URL(base.href);
          u.searchParams.set('inc', Array.from(run.inc).join(' '));
          return u.href;
      }, () => run.inc, run) : null);
      const runs = live.get(key) || [];
      runs.push(run);
      live.set(key, runs);
      try {
          const r = await run.p;
          if (r && !r.ok && r.status !== 404 && run.inc.size !== want.size) return go();   // as for a joiner, above
          if (r && r.ok && cacheable && !kept.has(r) && (lookup || fits(run))) await mbnCachePut(key, run.inc, r.clone(), run.epoch);
          return r ? r.clone() : r;
      } finally {
          const l = live.get(key) || [], i = l.indexOf(run);
          if (i >= 0) l.splice(i, 1);
          if (!l.length) live.delete(key);
      }
  }
  function mbnEdited() {
      try { localStorage.setItem(MBN_KEY + '-edit', String(Date.now())); } catch (e) {}
  }
  function mbnEditEpoch() {
      const g = globalThis.__mbnCacheG || (globalThis.__mbnCacheG = { watch: false });
      if (!g.watch && typeof document !== 'undefined') {
          g.watch = true;
          try { document.addEventListener('submit', e => { const f = e.target; if (f && /^post$/i.test(f.method || '')) mbnEdited(); }, true); } catch (e) {}
      }
      // mbLastWrite: the suite's shared time of the last write to MusicBrainz (Event Horizon's kept answers use it too),
      // so an edit made where the gate saw no submit (the release editor's own save, another script) is one all the same
      try { return (localStorage.getItem(MBN_KEY + '-edit') || '0') + '|' + (localStorage.getItem('mbLastWrite') || '0'); } catch (e) { return '0'; }
  }
  function mbnCacheUrl(key, inc) {
      return 'https://mbn-cache.invalid/?k=' + encodeURIComponent(key) + '&inc=' + encodeURIComponent(Array.from(inc).sort().join(' '));
  }
  async function mbnCacheGet(key, want) {
      try {
          if (typeof caches === 'undefined') return null;
          const epoch = mbnEditEpoch(), c = await caches.open(MBN_KEY + '-cache'), pre = mbnCacheUrl(key, []).replace(/&inc=.*$/, '&inc=');
          for (const q of await c.keys()) {
              if (q.url.indexOf(pre) !== 0) continue;
              const inc = decodeURIComponent(q.url.slice(pre.length)).split(' ').filter(Boolean);
              let ok = true;
              for (const i of want) if (inc.indexOf(i) < 0) { ok = false; break; }
              if (!ok) continue;
              const r = await c.match(q);
              if (!r) continue;
              const at = +r.headers.get('x-mbn-at') || 0;
              if (r.headers.get('x-mbn-epoch') !== epoch || Date.now() - at > MBN_CACHE_TTL) { await c.delete(q); continue; }
              return { r, at };
          }
      } catch (e) {}
      return null;
  }
  async function mbnCachePut(key, inc, r, epoch = mbnEditEpoch()) {
      try {
          if (typeof caches === 'undefined') return;
          const body = await r.text(), h = new Headers();
          h.set('content-type', r.headers.get('content-type') || 'application/json');
          h.set('x-mbn-at', String(Date.now()));
          h.set('x-mbn-epoch', epoch);
          const c = await caches.open(MBN_KEY + '-cache');
          await c.put(mbnCacheUrl(key, inc), new Response(body, { status: r.status, headers: h }));
          const all = await c.keys();
          for (let i = 0; i < all.length - MBN_CACHE_MAX; i++) await c.delete(all[i]);   // oldest first
      } catch (e) {}
  }
  function mbnHot() {
      let s;
      try { s = JSON.parse(localStorage.getItem(MBN_KEY) || 'null') || {}; } catch (e) { s = globalThis.__mbnGate || {}; }
      return Date.now() > (s.cool || 0) + 30000 ? 0 : (s.hot || 0);   // a throttle long gone is over
  }
  function mbnUA() {
      let n = 'mb-userscripts', v = '';
      try { const i = GM_info.script; n = String(i.name || n).replace(/\s+/g, ''); v = i.version || ''; } catch (e) {}
      return n + (v ? '/' + v : '') + ' ( https://github.com/majkinetor/musicbrainz-userscripts )';
  }
  function mbnWsFetch(url, init) {
      init = init || {};
      const gm = typeof GM_xmlhttpRequest === 'function' ? GM_xmlhttpRequest
          : (typeof GM !== 'undefined' && GM && typeof GM.xmlHttpRequest === 'function' ? GM.xmlHttpRequest : null);
      const abs = new URL(String(url), typeof location !== 'undefined' ? location.href : 'https://musicbrainz.org/').href;
      // #997: a request that asks for the login (credentials 'include' / 'same-origin') on this
      // page's own origin goes through the page's fetch(): a manager's GM request carries the
      // cookie only if the browser lets the extension send it (Safari's tracking prevention does
      // not), and MusicBrainz then answers 401. The User-Agent is the browser's then.
      const own = typeof location !== 'undefined' && (() => { try { return new URL(abs).origin === location.origin; } catch (e) { return false; } })();
      if (!gm || (own && (init.credentials === 'include' || init.credentials === 'same-origin'))) return fetch(url, init);
      const headers = {};
      try { new Headers(init.headers || {}).forEach((v, k) => { headers[k] = v; }); } catch (e) {}
      headers['User-Agent'] = mbnUA();
      return new Promise((resolve, reject) => {
          const sig = init.signal;
          if (sig && sig.aborted) { reject(new DOMException('Aborted', 'AbortError')); return; }
          let req = null, done = false;
          const onAbort = () => { if (done) return; done = true; try { req && req.abort && req.abort(); } catch (e) {} reject(new DOMException('Aborted', 'AbortError')); };
          const fail = m => () => { if (done) return; done = true; if (sig) sig.removeEventListener('abort', onAbort); reject(new TypeError(m)); };
          // A request the manager never answers, not even with its own timeout (seen in
          // Violentmonkey on Firefox): give up on it here, or whoever awaits it, a matching
          // pass that was told to stop included, waits forever. MusicBrainz answers a search in
          // seconds even on a slow day; one that took a minute held every lane behind it while
          // the shared throttle allowed a single one, so the gate stops waiting after half that.
          // #999 mbnSleep, not a plain timer: with this page's timers held back, a stuck request was never given up on
          mbnSleep(35000, () => done).then(() => { if (done) return; fail('no answer in 35s')(); try { req && req.abort && req.abort(); } catch (e) {} });
          if (sig) sig.addEventListener('abort', onAbort);
          const res = gm({
              method: String(init.method || 'GET').toUpperCase(), url: abs, headers, data: init.body,
              timeout: 30000,
              onload: x => {
                  if (done) return; done = true; if (sig) sig.removeEventListener('abort', onAbort);
                  const h = new Headers();
                  for (const line of String(x.responseHeaders || '').split(/\r?\n/)) { const i = line.indexOf(':'); if (i > 0) try { h.append(line.slice(0, i).trim(), line.slice(i + 1).trim()); } catch (e) {} }
                  const st = x.status || 0;
                  if (st < 200 || st > 599) { reject(new TypeError('network error (status ' + st + ')')); return; }
                  const r = new Response(st === 204 || st === 304 ? null : (x.responseText != null ? x.responseText : ''), { status: st, statusText: x.statusText || '', headers: h });
                  try { Object.defineProperty(r, 'url', { value: x.finalUrl || abs }); } catch (e) {}
                  resolve(r);
              },
              onerror: fail('network error'), ontimeout: fail('timed out'), onabort: fail('aborted'),
          });
          req = res && typeof res.then === 'function' ? null : res;   // GM.xmlHttpRequest returns a promise in some managers
      });
  }
  function mbnRawHeader(raw, name) {
      const want = String(name).toLowerCase();
      for (const line of String(raw || '').split(/\r?\n/)) {
          const i = line.indexOf(':');
          if (i > 0 && line.slice(0, i).trim().toLowerCase() === want) return line.slice(i + 1).trim();
      }
      return null;
  }
  function mbnWebsite(url) {
      const s = String(url || '');
      if (mbnGated(s)) return false;
      if (/^(https?:)?\/\/([a-z0-9-]+\.)*musicbrainz\.org(\/|$)/i.test(s)) return true;
      return /^\/(?!\/)/.test(s) && typeof location !== 'undefined' && /(^|\.)musicbrainz\.org$/i.test(location.hostname);
  }
  async function mbnIsCheck(r) {
      try {
          if (!r || !/text\/html/i.test((r.headers && r.headers.get('content-type')) || '')) return false;
          const head = (await r.clone().text()).slice(0, 3000);
          return /<title>\s*Verifying your browser\s*<\/title>|JavaScript is required to access this page/i.test(head);
      } catch (e) { return false; }
  }
  function mbnReverify(url, init, o) {
      o = o || {};
      const log = (lvl, m) => { try { if (o.log) o.log(lvl, m); else (lvl === 'warn' ? console.warn : console.info)('[MusicBrainz gate] ' + m); } catch (e) {} };
      const g = globalThis.__mbnCheck || (globalThis.__mbnCheck = { busy: null, failedAt: 0 });
      if (g.busy) return g.busy;
      let target;
      try { target = new URL(String(url), location.href); } catch (e) { return Promise.resolve(false); }
      if (target.host !== location.host || typeof document === 'undefined') { log('warn', 'MusicBrainz asked to verify the browser — open any MusicBrainz page, then retry'); return Promise.resolve(false); }
      if (Date.now() - g.failedAt < 60000) return Promise.resolve(false);   // just failed: don't loop
      // a POST's URL can't be loaded: the check is per browser, so any light GET passes it
      const method = String((init && init.method) || 'GET').toUpperCase();
      const src = method === 'GET' ? target.href : location.origin + '/ws/js/entity/89ad4ac3-39f7-470e-963a-56509c546377';
      const t0 = Date.now();
      log('warn', 'MusicBrainz asked to verify the browser again ("Verifying your browser") — passing it in a hidden frame');
      g.busy = new Promise(resolve => {
          const fr = document.createElement('iframe');   // fresh each time, never re-navigated
          fr.setAttribute('aria-hidden', 'true'); fr.setAttribute('data-mbn-check', ''); fr.tabIndex = -1;
          fr.style.cssText = 'position:fixed;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none';
          let loads = 0, done = false;
          const finish = ok => {
              if (done) return; done = true; fr.remove(); g.busy = null;
              mbnTrace({ e: 'check', ok: ok ? 1 : 0, w: Date.now() - t0 });
              if (ok) log('info', 'browser check passed in ' + (Date.now() - t0) + ' ms — retrying');
              else {
                  g.failedAt = Date.now();
                  const m = 'MusicBrainz wants to verify your browser — open any MusicBrainz page in another tab, then retry';
                  log('warn', m + ' (the hidden frame did not clear it in 20 s)');
                  try { if (o.notify) o.notify(m); } catch (e) {}
              }
              resolve(ok);
          };
          // the first load is the check; it posts its answer and is redirected to the real URL
          fr.onload = () => {
              loads++;
              let still;
              try { const d = fr.contentDocument; still = !d || /<title>\s*Verifying your browser\s*<\/title>|JavaScript is required to access this page/i.test(d.documentElement ? d.documentElement.outerHTML.slice(0, 3000) : ''); }
              catch (e) { still = loads < 2; }
              if (!still) finish(true);
          };
          mbnSleep(20000, () => done).then(() => finish(false));   // #999 wakes even with this page's timers held back
          fr.src = src;
          (document.body || document.documentElement).appendChild(fr);
      });
      return g.busy;
  }
  // </ST-NET>
  // the Reason column of String Theory's network log: what each request is for
  mbnReasons((u, m) => /\/ws\/2\/genre\/all/.test(u) ? 'genre list'
      : /\/ws\/2\/tag/.test(u) && m === 'POST' ? 'vote'
      : /user-tags/.test(u) ? 'my tags'
      : /\/ws\/(2|js)\//.test(u) ? 'tags'
      // every other host is a genre source: an API (Discogs, Deezer, …) or a scraped page (Bandcamp, Beatport, …)
      : /^https?:\/\/(?![^/]*musicbrainz\.)/.test(u) ? 'source genres' : undefined);

  // <ST-TOKENS> — generated by dev/tokens/sync-tokens.mjs from dev/tokens/design-tokens.mjs — DO NOT EDIT
  const MBU_TOKENS = ':root{--mbu-bg:var(--background, #fff);--mbu-bg-raised:#faf9fe;--mbu-bg-raised:color-mix(in srgb, var(--mbu-bg) 96%, var(--mbu-accent));--mbu-bg-sunken:#f4f2f9;--mbu-bg-sunken:color-mix(in srgb, var(--mbu-bg) 94%, var(--mbu-text));--mbu-bg-hover:#f3eefe;--mbu-bg-hover:color-mix(in srgb, var(--mbu-bg) 91%, var(--mbu-accent));--mbu-text:var(--text, #222);--mbu-text-dim:#555;--mbu-text-dim:color-mix(in srgb, var(--mbu-text) 78%, var(--mbu-bg));--mbu-text-weak:#999;--mbu-text-weak:color-mix(in srgb, var(--mbu-text) 52%, var(--mbu-bg));--mbu-text-on-accent:#fff;--mbu-border:var(--border, #cfc6e6);--mbu-border-soft:#e2dcef;--mbu-border-soft:color-mix(in srgb, var(--mbu-border) 60%, var(--mbu-bg));--mbu-border-strong:#9a8ccb;--mbu-border-strong:color-mix(in srgb, var(--mbu-border) 70%, var(--mbu-text));--mbu-divider:#eee;--mbu-divider:color-mix(in srgb, var(--mbu-bg) 92%, var(--mbu-text));--mbu-accent:#5f3ec0;--mbu-accent-hover:#4e329f;--mbu-accent-deep:#3b2c70;--mbu-accent-soft:#ece4ff;--mbu-accent-soft:color-mix(in srgb, var(--mbu-bg) 86%, var(--mbu-accent));--mbu-row-mark:#ece4ff;--mbu-row-mark:var(--row-mark, color-mix(in srgb, var(--mbu-bg) 86%, var(--mbu-accent)));--mbu-accent-fg:#fff;--mbu-accent-text:#5f3ec0;--mbu-accent-deep-text:#3b2c70;--mbu-ok:#1f9d6b;--mbu-ok:color-mix(in srgb, #1f9d6b 78%, var(--mbu-text));--mbu-ok-bg:#eef7f1;--mbu-ok-bg:color-mix(in srgb, var(--mbu-bg) 88%, var(--mbu-ok));--mbu-ok-border:#9bd3b6;--mbu-warn:#a05a00;--mbu-warn:color-mix(in srgb, #b4791f 78%, var(--mbu-text));--mbu-warn-bg:#fff7e6;--mbu-warn-bg:color-mix(in srgb, var(--mbu-bg) 88%, var(--mbu-warn));--mbu-warn-border:#f0c877;--mbu-error:#c0392b;--mbu-error:color-mix(in srgb, #d0473a 78%, var(--mbu-text));--mbu-error-bg:#fdecec;--mbu-error-bg:color-mix(in srgb, var(--mbu-bg) 90%, var(--mbu-error));--mbu-error-border:#e2a1a1;--mbu-info:#2f7fbf;--mbu-info:color-mix(in srgb, #3f8fd0 78%, var(--mbu-text));--mbu-info-bg:#eef4fb;--mbu-info-bg:color-mix(in srgb, var(--mbu-bg) 90%, var(--mbu-info));--mbu-info-border:#a9c8e6;--mbu-font:-apple-system,Segoe UI,Roboto,Arial,sans-serif;--mbu-font-mono:ui-monospace,SFMono-Regular,Consolas,Menlo,monospace;--mbu-fs:14px;--mbu-fs-sm:12px;--mbu-fs-xs:11px;--mbu-radius:6px;--mbu-radius-lg:10px;--mbu-shadow:0 1px 5px rgba(60,40,110,.07);--mbu-shadow-lg:0 8px 30px rgba(40,20,80,.3);--mbu-z-panel:30;--mbu-z-pop:99998;--mbu-z-modal:2147483000;--mbu-z-modal-panel:2147483001;--mbu-z-tip:2147483647}:root[data-mbu-theme="dark"]{--mbu-bg:#1e1b24;--mbu-text:#e9e5f2;--mbu-border:#3b3548;--mbu-accent-text:#b9a7f0;--mbu-accent-deep-text:#a493e0}:root[data-mbu-theme="dark"][data-mbu-seed="theme"]{--mbu-bg:var(--background, #1e1b24);--mbu-text:var(--text, #e9e5f2);--mbu-border:var(--border, #3b3548)}';
  // </ST-TOKENS>

  // <ST-UI> — generated by dev/ui/sync-ui.mjs from dev/ui/ui-components.mjs — DO NOT EDIT
  const MBU_UI_CSS = '.mbu-help{display:inline-grid;place-items:center;width:26px;height:26px;padding:0;border:0;border-radius:50%;background:none;color:var(--mbu-text-weak);text-decoration:none;line-height:1}.mbu-help svg{width:18px;height:18px;display:block}.mbu-help:hover{color:var(--mbu-accent-text,var(--mbu-accent));background:none;text-decoration:none}h4>.mbu-help,.mbu-cfg-h>.mbu-help{margin-left:8px;flex:0 0 auto;font-weight:normal}#mbu-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:var(--mbu-z-tip);background:var(--mbu-accent-deep);color:var(--mbu-text-on-accent);padding:10px 16px;border-radius:9px;font:13px/1.35 var(--mbu-font);box-shadow:var(--mbu-shadow-lg);opacity:0;transition:opacity .2s;pointer-events:none;max-width:80vw;text-align:center;white-space:pre-wrap}#mbu-toast.mbu-toast-on{opacity:1;pointer-events:auto;cursor:pointer;animation:mbu-toast-life var(--mbu-toast-ms,3s) linear forwards}@keyframes mbu-toast-life{0%,94%{opacity:1;visibility:visible}100%{opacity:0;visibility:hidden}}#mbu-toast .mbu-toast-btn{width:auto;margin-left:10px;padding:2px 9px;border:1px solid currentColor;border-radius:5px;background:transparent;color:inherit;font:inherit;cursor:pointer}#mbu-toast .mbu-toast-btn:hover{background:rgba(255,255,255,.18)}#mbu-toast.mbu-toast-ok{background:var(--mbu-ok)}#mbu-toast.mbu-toast-warn{background:var(--mbu-warn)}#mbu-toast.mbu-toast-error{background:var(--mbu-error)}.mbu-cfg-drag .mbu-cfg-h{cursor:move;user-select:none}.mbu-cfg-h{display:flex;align-items:center;gap:8px;margin:0 0 10px;padding:0 0 9px;border-bottom:1px solid var(--mbu-border-soft);font:600 15px/1.3 var(--mbu-font);color:var(--mbu-text)}.mbu-cfg-ic{flex:0 0 auto;display:inline-flex;align-items:center;width:22px;height:22px}.mbu-cfg-ic img,.mbu-cfg-ic svg{width:22px;height:22px;object-fit:contain;display:block}.mbu-cfg-name{flex:0 0 auto;font-weight:700;color:var(--mbu-accent-text)}.mbu-cfg-ver{flex:0 0 auto;font:400 11px var(--mbu-font);color:var(--mbu-text-weak);white-space:nowrap}.mbu-cfg-sp{flex:1 1 auto;min-width:8px}.mbu-cfg-h>.mbu-cfg-x{margin-left:2px;padding:0}.mbu-cfg-x svg{width:18px;height:18px;display:block}.mbu-cfg-log{flex:0 0 auto;width:auto;font:400 12px var(--mbu-font);color:var(--mbu-accent-text);cursor:pointer;background:none;border:1px solid transparent;border-radius:var(--mbu-radius);padding:1px 8px;line-height:1.6}.mbu-cfg-log:hover{background:var(--mbu-bg-hover);border-color:var(--mbu-border)}#mbu-logpop{position:fixed;top:74px;left:50%;transform:translateX(-50%);z-index:var(--mbu-z-modal);display:flex;flex-direction:column;width:min(860px,94vw);max-height:72vh;background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:11px;box-shadow:var(--mbu-shadow-lg);font:13px var(--mbu-font);color:var(--mbu-text);overflow:hidden}.mbu-logpop-h{display:flex;align-items:center;gap:8px;padding:10px 13px;border-bottom:1px solid var(--mbu-border-soft);color:var(--mbu-accent-text);cursor:move;user-select:none}.mbu-logpop-sp{margin-left:auto}.mbu-logpop-hclear,.mbu-logpop-clear,.mbu-logpop-copy,.mbu-logpop-x,.mbu-logpop-min,.mbu-logpop-full{width:auto;font-size:12px;color:var(--mbu-accent-text);background:var(--mbu-bg-hover);border:1px solid var(--mbu-border);border-radius:5px;padding:2px 9px;cursor:pointer;font-family:inherit}.mbu-logpop-hclear:hover,.mbu-logpop-clear:hover,.mbu-logpop-copy:hover,.mbu-logpop-x:hover,.mbu-logpop-min:hover,.mbu-logpop-full:hover{background:var(--mbu-accent-soft)}#mbu-logpop.min .mbu-log-list,#mbu-logpop.min .mbu-log-f,#mbu-logpop.min .mbu-logpop-clear,#mbu-logpop.min .mbu-logpop-copy,#mbu-logpop.min .mbu-logpop-x,#mbu-logpop.min .mbu-logpop-full{display:none}#mbu-logpop.min{max-height:none;width:auto!important;height:auto!important}#mbu-logpop.sized{max-height:none}.mbu-logpop-grip{position:absolute;right:0;bottom:0;width:16px;height:16px;cursor:nwse-resize;opacity:.6;background:linear-gradient(135deg,transparent 55%,var(--mbu-border-strong) 55%,var(--mbu-border-strong) 62%,transparent 62%,transparent 75%,var(--mbu-border-strong) 75%,var(--mbu-border-strong) 82%,transparent 82%)}.mbu-logpop-grip:hover{opacity:1}#mbu-logpop.min .mbu-logpop-grip,#mbu-logpop.full .mbu-logpop-grip{display:none}#mbu-logpop.full{top:var(--mbu-full-t,0)!important;left:var(--mbu-full-l,0)!important;right:var(--mbu-full-r,0)!important;bottom:var(--mbu-full-b,0)!important;border-radius:0;border:0;width:auto!important;height:auto!important;max-height:none;transform:none!important}#mbu-logpop.full .mbu-logpop-h{cursor:default}#mbu-logpop.min .mbu-logpop-sp{display:none}.mbu-log-badge{color:var(--mbu-border-strong);font-size:11px}.mbu-logemb{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--mbu-bg);font:13px var(--mbu-font);color:var(--mbu-text)}.mbu-logemb .mbu-logpop-h{cursor:default;padding:7px 10px}.mbu-logemb .mbu-logpop-h>.mbu-log-q{flex-basis:160px;margin-left:0}.mbu-logemb .mbu-logpop-h>.mbu-log-ses{flex-basis:240px}.mbu-logpop-h{flex-wrap:nowrap}.mbu-logpop-h>*{flex-shrink:0;white-space:nowrap}.mbu-logpop-h>.mbu-log-q{flex-shrink:1;min-width:60px}.mbu-logpop-h>.mbu-log-ses{flex-shrink:1;min-width:90px}.mbu-logpop-h>.mbu-logpop-sp{flex:1 1 0;min-width:0}.mbu-logpop .mbu-log-ses{flex:0 1 260px;min-width:120px;max-width:100%}.mbu-logpop-hclear:disabled{opacity:.5;cursor:default}.mbu-log-dbg{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--mbu-text);cursor:pointer;white-space:nowrap}.mbu-log-dbg input{margin:0}#mbu-logpop.min .mbu-log-dbg{display:none}.mbu-log-past .mbu-logpop-clear{display:none}#mbu-logpop.min .mbu-log-ses,#mbu-logpop.min .mbu-logpop-hclear{display:none}@media (max-width:600px){#mbu-logpop,#mbu-logpop.full{top:0!important;left:0!important;right:0!important;bottom:0!important;width:auto!important;height:auto!important;max-height:none;transform:none!important;border-radius:0;border:0}#mbu-logpop .mbu-logpop-full,#mbu-logpop .mbu-logpop-min,#mbu-logpop .mbu-logpop-grip,.mbu-logpop-h>.mbu-logpop-sp{display:none}.mbu-logpop-h{flex-wrap:wrap;gap:8px;cursor:default}#mbu-logpop .mbu-logpop-h{position:relative;padding-right:52px}.mbu-logpop-h>.mbu-log-q,.mbu-logpop-h>.mbu-log-ses{order:5;flex:1 1 120px;margin-left:0;min-height:30px;box-sizing:border-box}.mbu-logpop-h>button{min-height:30px}#mbu-logpop .mbu-logpop-x{position:absolute;top:8px;right:10px;min-width:34px;min-height:30px;font-size:15px}}.mbu-logpop .mbu-log-q{flex:0 1 200px;min-width:80px;margin-left:6px;font:12px var(--mbu-font);padding:2px 8px;border:1px solid var(--mbu-border);border-radius:5px;cursor:text}#mbu-logpop.min .mbu-log-q{display:none}.mbu-logpop .mbu-log-li.mbu-log-nq{display:none}.mbu-log-list{flex:1 1 auto;overflow:auto;overscroll-behavior:contain;padding:9px 13px;display:flex;flex-direction:column;gap:3px}.mbu-log-li{display:flex;gap:9px;white-space:pre-wrap;word-break:break-word}.mbu-log-pre .mbu-log-m{white-space:pre;font:12px/1.35 ui-monospace,Consolas,monospace;word-break:normal}.mbu-log-t{color:var(--mbu-text-weak);flex:0 0 auto;font-variant-numeric:tabular-nums}.mbu-log-c{color:var(--mbu-text-weak);flex:0 0 auto}.mbu-log-list:not(.mbu-log-cats) .mbu-log-c{display:none}.mbu-log-list.mbu-log-cats{display:grid;grid-template-columns:auto auto minmax(0,1fr);gap:3px 9px;align-content:start}.mbu-log-cats .mbu-log-li{display:contents}.mbu-log-cats .mbu-log-empty{grid-column:1/-1}.mbu-log-f{display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px;padding:5px 13px;border-bottom:1px solid var(--mbu-border-soft);font-size:11px}.mbu-log-f[hidden]{display:none}.mbu-log-fg{display:contents}.mbu-log-fs{width:1px;height:12px;background:var(--mbu-border);margin:0 6px}@media (max-width:600px){.mbu-log-f{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}.mbu-log-f .mbu-log-fb,.mbu-log-fs{flex-shrink:0;white-space:nowrap}.mbu-log-list.mbu-log-cats{grid-template-columns:auto minmax(0,1fr);row-gap:0}.mbu-log-cats .mbu-log-m{grid-column:1/-1;margin-bottom:5px}.mbu-log-list:not(.mbu-log-cats) .mbu-log-li{flex-wrap:wrap;gap:0 9px}.mbu-log-list:not(.mbu-log-cats) .mbu-log-m{flex-basis:100%}}.mbu-logpop .mbu-log-fb{width:auto;font:inherit;color:var(--mbu-text-weak);background:none;border:1px solid transparent;border-radius:5px;padding:0 6px;line-height:1.6;cursor:pointer}.mbu-logpop .mbu-log-fb:hover{color:var(--mbu-text);border-color:var(--mbu-border)}.mbu-logpop .mbu-log-fb.on{color:var(--mbu-accent-text);background:var(--mbu-accent-soft);border-color:var(--mbu-border)}.mbu-logpop .mbu-log-fb[data-sev=error]{color:var(--mbu-error)}.mbu-logpop .mbu-log-fb[data-sev=warn]{color:var(--mbu-warn)}.mbu-logpop .mbu-log-fb[data-sev=info]{color:var(--mbu-text-dim)}.mbu-logpop .mbu-log-fb[data-sev].on{background:var(--mbu-bg-hover);border-color:currentColor;font-weight:600}.mbu-logpop .mbu-log-fb[data-cat]{border-color:var(--mbu-border-soft);background:var(--mbu-bg-raised);border-radius:999px;padding:0 8px}.mbu-logpop .mbu-log-fb[data-cat].on{color:var(--mbu-accent-text);background:var(--mbu-accent-soft);border-color:var(--mbu-accent)}.mbu-log-m{flex:1 1 auto;color:var(--mbu-text-dim)}.mbu-logpop .mbu-log-m a{color:var(--mbu-accent-text)}.mbu-log-ok .mbu-log-m{color:var(--mbu-ok)}.mbu-log-warn .mbu-log-m{color:var(--mbu-warn)}.mbu-log-error .mbu-log-m{color:var(--mbu-error)}.mbu-log-debug>*{opacity:.85}.mbu-log-debug .mbu-log-m{color:var(--mbu-text-weak)}.mbu-log-empty{color:var(--mbu-text-weak)}.mbu-ov{position:fixed;inset:0;z-index:var(--mbu-z-modal);background:rgba(15,12,28,.45);display:flex;align-items:center;justify-content:center;padding:24px}.mbu-ov-panel{background:var(--mbu-bg);color:var(--mbu-text);border-radius:var(--mbu-radius-lg);box-shadow:var(--mbu-shadow-lg);max-width:94vw;max-height:88vh;display:flex;flex-direction:column;overflow:hidden}.mbu-ov-h{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--mbu-border-soft);font-weight:700}.mbu-ov-h .mbu-ov-title{flex:1 1 auto;min-width:0}.mbu-ov-x{flex:0 0 auto;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;font-size:15px;line-height:1;cursor:pointer;color:var(--mbu-text-dim);background:none;border:none;border-radius:var(--mbu-radius)}.mbu-ov-x:hover{background:var(--mbu-bg-hover);color:var(--mbu-text)}.mbu-ov-body{flex:1 1 auto;overflow:auto;scrollbar-gutter:stable;padding:14px 16px}@layer mbu-scroll{.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu,.mbu-ov *,.mbu-ui *,#mbu-logpop *,.mbu-logemb *,.discogs-bar *,.discogs-review-panel-li *,#as-root *,#as-setup *,.as-pop *,#as-switch-wrap *,#ii-btn *,.fs-launch *,#tc-bar *,#tc-nav-bar *,#tc-settings *,#tc-anno-wrap *,.tc-panel *,.tc-toolcfg *,.tc-acpop *,.tc-recpop *,.tc-lppop *,.tc-tpppop *,.tc-tpp-mpop *,.tc-anno-help-pop *,.tc-mirror *,.tc-addrow *,.tc-medopts *,.tc-tools *,#tc-recwrap *,#tc-ri-toolbar *,.tc-fmt-flat *,.gt-toolbar *,.gt-cons *,.gt-menu *,.gt-pop *,.gt-cfg-pop *,.gt-wm-pop *,#ii-modal *,#ii-sxpanel *,#mb-pc-panel *,#mb-provider-modal-card *,.fs-cons *,#fs-settings *,.fs-overlay *,.mmth-pop *,.mmth-cfg *,.mmth-side *,.mmth-pinbar *,.mmthf-pop *,.mmthf-bar *,#falcon-panel *,#falcon-launcher *,#falcon-item-popup *,#falcon-add-page *,.falcon-bar *,.falcon-addmenu *{scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) ::placeholder{color:var(--mbu-text-weak);opacity:1;font-style:italic}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu){color:var(--mbu-text)}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) :is(table,td,th,div,span,label)[style*=background]{color:var(--mbu-text)}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) input:not(:where([type=checkbox],[type=radio],[type=range],[type=color],[type=file])),:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) textarea,:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) select{background:var(--mbu-bg-sunken);color:var(--mbu-text);border-color:var(--mbu-border)}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) input:focus-visible,:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) textarea:focus-visible,:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) select:focus-visible{outline:2px solid var(--mbu-accent);outline-offset:1px}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) :where(input[type=checkbox],input[type=radio],input[type=range]){accent-color:var(--mbu-accent)}:root[data-mbu-theme=dark] :where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu){color-scheme:dark;--invert-value:none;--invert:none}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) button{background-color:var(--mbu-bg-raised);color:var(--mbu-text);border-color:var(--mbu-border)}.mbu-compact .mbu-bt{display:none}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input){-webkit-appearance:none;-moz-appearance:none;appearance:none;width:18px;height:18px;margin:0;border:none;border-radius:3px;cursor:pointer;background:transparent url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%20fill=%27%23888%27%3E%3Crect%20x=%271%27%20y=%273.5%27%20width=%2710%27%20height=%279%27%20rx=%271.5%27/%3E%3Cpath%20d=%27M11.5%207L15%204.8v6.4L11.5%209z%27/%3E%3C/svg%3E") center/13px no-repeat;opacity:.45;box-shadow:none;flex:0 0 auto;vertical-align:middle}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input):hover{opacity:1}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input):checked{opacity:1;background-color:var(--mbu-accent);background-image:url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%20fill=%27%23fff%27%3E%3Crect%20x=%271%27%20y=%273.5%27%20width=%2710%27%20height=%279%27%20rx=%271.5%27/%3E%3Cpath%20d=%27M11.5%207L15%204.8v6.4L11.5%209z%27/%3E%3C/svg%3E")}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input):focus-visible{outline:1px solid var(--mbu-accent);outline-offset:1px}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input):disabled{cursor:default;opacity:.3}select.mbu-select:not(#mbu-0):not(#mbu-1){filter:none!important;-webkit-appearance:none;-moz-appearance:none;appearance:none;box-sizing:border-box;height:22px;max-width:100%;margin:0 2px;padding:0 26px 0 12px;border:1px solid var(--mbu-border);border-radius:20px;outline-offset:1px;background-color:transparent;background-image:linear-gradient(45deg,transparent 50%,var(--mbu-text-weak) 50%),linear-gradient(135deg,var(--mbu-text-weak) 50%,transparent 50%);background-position:calc(100% - 13px) 50%,calc(100% - 8px) 50%;background-size:5px 5px;background-repeat:no-repeat;color:var(--mbu-text);font:600 12px var(--mbu-font);line-height:20px;cursor:pointer;vertical-align:middle}select.mbu-select:not(#mbu-0):not(#mbu-1):hover{border-color:var(--mbu-accent)}select.mbu-select:not(#mbu-0):not(#mbu-1):disabled{opacity:.45;cursor:default;border-color:var(--mbu-border)}select.mbu-select:not(#mbu-0):not(#mbu-1) option{background:var(--mbu-bg);color:var(--mbu-text);font-weight:400}.mbu-step:not(#mbu-0):not(#mbu-1){display:inline-flex;align-items:center;box-sizing:border-box;height:22px;margin:0 2px;padding:0;border:1px solid var(--mbu-border);border-radius:20px;background:transparent;vertical-align:middle;white-space:nowrap;flex:0 0 auto}.mbu-step:not(#mbu-0):not(#mbu-1):hover,.mbu-step:not(#mbu-0):not(#mbu-1):focus-within{border-color:var(--mbu-accent)}.mbu-step:not(#mbu-0):not(#mbu-1)>button{all:unset;box-sizing:border-box;width:20px;height:20px;text-align:center;font:600 13px/20px var(--mbu-font);color:var(--mbu-text-weak);cursor:pointer;user-select:none}.mbu-step:not(#mbu-0):not(#mbu-1)>button:hover{color:var(--mbu-accent)}.mbu-step:not(#mbu-0):not(#mbu-1)>input{all:unset;box-sizing:content-box;min-width:2ch;height:20px;padding:0 1px;font:600 12px/20px var(--mbu-font);color:var(--mbu-text);text-align:center;-moz-appearance:textfield;appearance:textfield;cursor:text}.mbu-step:not(#mbu-0):not(#mbu-1)>input::-webkit-inner-spin-button,.mbu-step:not(#mbu-0):not(#mbu-1)>input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.mbu-step:not(#mbu-0):not(#mbu-1):has(>input:disabled){opacity:.45;border-color:var(--mbu-border)}.mbu-step:not(#mbu-0):not(#mbu-1):has(>input:disabled)>button{cursor:default;color:var(--mbu-text-weak)}';
  // The shared sheet (MBU_UI_CSS), added to the page once however many scripts and windows want it (#1229).
  // Every script used to paste it into each of its own <style>s: six copies on one page, each one more set
  // of rules to match on every restyle. Returns '' so it drops in where MBU_UI_CSS was concatenated:
  // `s.textContent = MBU_TOKENS + mbuUiCss() + MY_CSS`. Call it before adding your own <style>, so your
  // rules come after the shared ones and win a tie, as they did in one sheet.
  // A script that starts with the document adds it before MusicBrainz's own stylesheets have loaded,
  // and the first script to ask now places it for all of them. Some shared rules tie with MusicBrainz's
  // (`input` against our scoped `input`), and a tie goes to the later sheet, so once the page is parsed
  // the sheet moves to just after the page's last stylesheet when it sits ahead of one.
  function mbuUiCss() {
      if (!document.getElementById('mbu-ui-css-99h2hp')) {
          var s = document.createElement('style');
          s.id = 'mbu-ui-css-99h2hp';
          s.textContent = MBU_UI_CSS;
          // a script that starts with the document can run before it has a root element: add it once there is one
          var put = function () { var r = document.head || document.documentElement; if (r) r.appendChild(s); return !!r; };
          if (!put()) new MutationObserver(function (_, mo) { if (put()) mo.disconnect(); }).observe(document, { childList: true, subtree: true });
          if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () {
              var links = document.querySelectorAll('link[rel~="stylesheet"]'), last = links[links.length - 1];
              if (last && s.isConnected && (s.compareDocumentPosition(last) & 4)) last.after(s);   // 4: last follows s
          }, { once: true });
      }
      return '';
  }

  // Help link markup. Every script's help link is this, pointing at its own README.
  // `name` is the userscript folder, e.g. mbuHelpHref('art_station').
  function mbuHelpHref(name) {
      return 'https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/' + name + '/README.md';
  }
  var MBU_HELP_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.5 9.2a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1.9-1.1 1.6v.6"/><path d="M12 17h.01"/></svg>';
  // the sort-name guess, A over Z with a down arrow, for every button that guesses a sort name
  var MBU_SORT_ICON = '<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3v18M1 17l4 4 4-4"/><path d="M13 11l3-8 3 8M14.1 8h3.8M13 14h6l-6 7h6"/></svg>';
  // the edit pencil, for every button that opens an editor (#849)
  // one icon per entity type, for every script: the inside of a 24×24 stroked <svg>, keyed by MB's entity name
  var MBU_ENT_ICONS = {
      'release': '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
      'release-group': '<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
      'artist': '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
      'label': '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
      'recording': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/>',
      'work': '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
      'area': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.5 3 14.5 0 18"/><path d="M12 3c-3 3.5-3 14.5 0 18"/>',
      'instrument': '<path d="M9 3v7a3 3 0 0 0 6 0V3"/><path d="M12 13v8"/><path d="M5 6l-1.5-1M5 9H3M19 6l1.5-1M19 9h2"/>',
      'place': '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
      'series': '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
      'event': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
      'url': '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
      'collection': '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"/>',
  };
  var MBU_EDIT_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  function mbuHelpHtml(name, label) {
      return '<a class="mbu-help" href="' + mbuHelpHref(name) + '" target="_blank" rel="noopener" aria-label="Help"'
          + ' data-tip="Help: open the README in a new tab">' + (label || MBU_HELP_ICON) + '</a>';
  }
  function mbuHelpEl(name, label) {
      var a = document.createElement('a');
      a.className = 'mbu-help';
      a.href = mbuHelpHref(name);
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', 'Help');
      a.dataset.tip = 'Help: open the README in a new tab';
      if (label) a.textContent = label; else a.innerHTML = MBU_HELP_ICON;
      return a;
  }

  // The config (settings) icon every script's settings button shows: the gear in text
  // presentation (U+FE0E), so it takes the button's colour instead of an emoji's. #650
  var MBU_CFG_ICON = '\u2699\uFE0E';

  // HTML for an innerHTML on a page that enforces Trusted Types (YouTube Music, #650): there a
  // plain string is refused ("This document requires 'TrustedHTML' assignment"). The policy
  // passes the string through; the markup is the script's own. Elsewhere it is the string.
  var _mbuTT;
  function mbuHtml(s) {
      if (_mbuTT === undefined) {
          _mbuTT = null;
          try {
              var tt = (typeof window !== 'undefined' && window.trustedTypes) || null;
              if (tt && tt.createPolicy) _mbuTT = tt.createPolicy('mbu-' + Math.random().toString(36).slice(2, 8), { createHTML: function (x) { return x; } });
          } catch (e) { /* the page allows no new policy: plain strings, as before */ }
      }
      return _mbuTT ? _mbuTT.createHTML(String(s)) : String(s);
  }

  // The first line of every script's log: the script, its version, and what runs it, so a
  // pasted log says which manager and browser it came from (#282 started it in Art Station):
  //   Log.info(mbuStartupInfo('Fusion'));
  //   -> Fusion v2026.10.1 · Violentmonkey 2.31.0 · firefox 143.0 (win)
  // Inside String Theory GM_info describes the bundle, so the line names it:
  //   -> Fusion (String Theory v2026.10.1) · Tampermonkey 5.3.3 · chrome 140.0 (win)
  // On MusicBrainz it ends with the interface language, which changes what a script reads
  // off the page: "· MusicBrainz in de".
  function mbuStartupInfo(name) {
      var g = null;
      try { g = (typeof GM_info !== 'undefined' && GM_info) || null; } catch (e) { /* no GM_info */ }
      var s = (g && g.script) || {}, p = (g && g.platform) || {};
      var host = String(s.name || '').replace(/\*$/, ''), ver = s.version || '?';
      var line = !name ? (host || 'Script') + ' v' + ver
          : (host && host !== name) ? name + ' (' + host + ' v' + ver + ')'
          : name + ' v' + ver;
      if (g) line += ' · ' + (g.scriptHandler || 'unknown manager') + (g.version ? ' ' + g.version : '');
      if (p.browserName) line += ' · ' + p.browserName + (p.browserVersion ? ' ' + p.browserVersion : '') + (p.os ? ' (' + p.os + ')' : '');
      else { try { line += ' · ' + navigator.userAgent; } catch (e) { /* no navigator */ } }
      try {
          if (/(^|\.)musicbrainz\.(org|eu)$/i.test(location.hostname)) {
              // <html lang>, or MB's lang cookie when the page isn't parsed yet (document-start)
              var lang = (document.documentElement && document.documentElement.lang) || ((document.cookie.match(/(?:^|;\s*)lang=([^;]+)/) || [])[1]) || 'en';
              line += ' · MusicBrainz in ' + lang;
          }
      } catch (e) { /* no document */ }
      return line;
  }

  // Automated mode (#936): true when another script drives this page and nobody watches it,
  // so a script does only what it is asked: no auto-match, no detection, no defaults, no
  // searches whose result nobody sees, no archiving. Two signals:
  //   - a Falcon worker: a same-origin iframe with the class falcon-worker;
  //   - any other orchestrator: mbu-auto=0 in the query or the hash (#mbu-auto=0 where
  //     MusicBrainz rejects an unknown parameter).
  //   if (mbuAutomated()) { ...skip what runs on its own... }
  function mbuAutomated() {
      if (mbuAutomated._v !== undefined) return mbuAutomated._v;
      var v = false;
      try { var fe = window.frameElement; v = !!(fe && fe.classList && fe.classList.contains('falcon-worker')); } catch (e) { /* cross-origin parent */ }
      try { if (!v) v = /(?:[?&#])mbu-auto=0(?:[&#]|$)/.test(location.search + location.hash); } catch (e) { /* no location */ }
      return (mbuAutomated._v = v);
  }

  // One copy per page (#653). With String Theory and a standalone install of the same script
  // both on, two copies build the same element ids and fight over them: each settings window
  // fills in the other's checkboxes, rows flip between two rule sets. So one copy runs, the
  // one with the higher version, and the other stays off without a word; only the running
  // copy notes it in its log (majkinetor: "disable copy that has lower version without any
  // info (except in log of active copy)"):
  //   if (!mbuClaim('platform_check', 'Platform Check')) return;   // first line of the script
  // The claim is a data- attribute on <html>, which every copy sees whatever its sandbox.
  // It is decided at once, so no script starts late. The copy that starts first takes the
  // page. When it is the older one, the newer copy stays off for this page and leaves a note
  // in localStorage, and from the next page load the older copy finds the note and steps
  // aside. A note whose copy has gone (uninstalled) is cleared by the older copy after the
  // page loads, so it runs again from the load after.
  function mbuClaimVer(v) {
      return String(v || '').split('.').map(function (n) { return parseInt(n, 10) || 0; });
  }
  function mbuClaimCmp(a, b) {
      var x = mbuClaimVer(a), y = mbuClaimVer(b);
      for (var i = 0; i < Math.max(x.length, y.length); i++) { var d = (x[i] || 0) - (y[i] || 0); if (d) return d < 0 ? -1 : 1; }
      return 0;
  }
  function mbuClaim(key, label) {
      var info = (typeof GM_info !== 'undefined' && GM_info && GM_info.script) || {};
      var name = String(info.name || label || key), ver = String(info.version || '0');
      var mine = (name.slice(-1) === '*' ? 'String Theory' : 'standalone') + ' v' + ver;
      var root = document.documentElement, attr = 'data-mbu-run-' + key, ev = 'mbu-claim-' + key, noteKey = 'mbu-newer-' + key;
      var log = function (msg) { try { if (typeof mbuLog !== 'undefined' && mbuLog.active) mbuLog.active.info(msg); else if (typeof mbuToast !== 'undefined' && typeof mbuToast.log === 'function') mbuToast.log('info', msg); else console.info('[' + (label || key) + '] ' + msg); } catch (e) { /* no log */ } };
      var note = null;
      try { note = JSON.parse(localStorage.getItem(noteKey) || 'null'); } catch (e) { /* storage blocked */ }
      // A note older than this copy is spent. This copy's own note stays: it is what keeps the
      // older copy aside on every later load, not only the next one (#671).
      var noteCmp = note ? mbuClaimCmp(note.ver, ver) : 1;
      if (noteCmp < 0) { try { localStorage.removeItem(noteKey); } catch (e) { /* storage blocked */ } }
      if (noteCmp <= 0) note = null;
      var held = root && root.getAttribute(attr);
      var off = function (why) {
          // tell the running copy (any sandbox hears a DOM event), or the copy that runs after
          // this one (it reads the attribute), and stay quiet
          try { if (root) root.setAttribute(attr + '-off', JSON.stringify({ mine: mine, why: why })); } catch (e) { /* no attribute */ }
          try { document.dispatchEvent(new CustomEvent(ev, { detail: JSON.stringify({ mine: mine, ver: ver, why: why }) })); } catch (e) { /* no event */ }
          return false;
      };
      if (held) {
          var heldVer = (root.getAttribute(attr + '-ver') || '0');
          if (mbuClaimCmp(ver, heldVer) > 0) {
              try { localStorage.setItem(noteKey, JSON.stringify({ ver: ver, mine: mine, at: Date.now() })); } catch (e) { /* storage blocked */ }
              return off('newer, from the next page load');
          }
          return off('older or the same');
      }
      if (note) {
          // a newer copy said it is installed: leave the page to it, unless it never shows up
          var watch = function () {
              setTimeout(function () {
                  if (root.getAttribute(attr)) return;
                  try { localStorage.removeItem(noteKey); } catch (e) { /* storage blocked */ }
                  try { console.info('[' + (label || key) + '] the newer copy (' + note.mine + ') did not start: this copy runs again from the next page load'); } catch (e) { /* no console */ }
              }, 3000);
          };
          if (document.readyState === 'complete') watch(); else window.addEventListener('load', watch, { once: true });
          return off('older: a newer copy runs');
      }
      if (root) { root.setAttribute(attr, mine); root.setAttribute(attr + '-ver', ver); }
      var told = function (o) {
          log((label || key) + ' is installed twice: ' + mine + ' runs, ' + (o.mine || 'another copy') + ' is switched off'
              + (o.why === 'newer, from the next page load' ? ' for this page (it is newer and runs from the next page load)' : '') + '.');
      };
      document.addEventListener(ev, function (e) { var o = {}; try { o = JSON.parse(e.detail); } catch (x) { /* not ours */ } told(o); });
      // a copy that stepped aside before this one started (it found a note): log it once the script's log is up
      var before = root && root.getAttribute(attr + '-off');
      if (before) setTimeout(function () { var o = {}; try { o = JSON.parse(before); } catch (x) { /* not ours */ } told(o); }, 0);
      return true;
  }

  // Toast. mbuToast(msg) or mbuToast(msg, { ms, kind, at:{x,y}, action:{ label, onClick } }).
  //
  // An action adds one button to the toast (e.g. "Copy log"): the toast is then clickable,
  // stays up longer (12 s unless ms says otherwise), and closes when the button is used.
  //
  // Severity is inferred from a leading warning/tick glyph when not given — Art
  // Station already did that and it is why its toasts reached its log with the
  // right level. Set mbuToast.log = function (level, message) {...} once at
  // startup and every toast mirrors into that script's own log; leave it unset
  // and the toast still shows.
  var _mbuToastT = null;
  function mbuToast(msg, opts) {
      opts = opts || {};
      var s = String(msg);
      var kind = opts.kind || (/^\s*[⚠✗×]/.test(s) ? 'warn' : /[✓✅]/.test(s) ? 'ok' : 'info');
      try {
          if (typeof mbuToast.log === 'function') mbuToast.log(kind, s.replace(/^\s*[⚠✗×✓✅]\s*/, ''));
      } catch (e) { /* a broken log sink must never swallow the toast */ }
      var el = document.getElementById('mbu-toast');
      if (!el) {
          el = document.createElement('div');
          el.id = 'mbu-toast';
          (document.body || document.documentElement).appendChild(el);
      }
      var ms = opts.ms || (opts.action ? 12000 : 2600);
      el.className = '';
      void el.offsetWidth;   // restart the life animation for a toast that replaces a showing one
      el.style.setProperty('--mbu-toast-ms', (ms + 200) + 'ms');
      el.className = 'mbu-toast-on' + (kind !== 'info' ? ' mbu-toast-' + kind : '') + (opts.action ? ' mbu-toast-act' : '');
      el.onclick = function (e) { if (e.target === el) { clearTimeout(_mbuToastT); el.className = ''; } };
      el.textContent = s;
      if (opts.action) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'mbu-toast-btn'; b.textContent = opts.action.label || 'OK';
          b.onclick = function () {
              try { if (opts.action.onClick) opts.action.onClick(b); } catch (e) { /* the toast still closes */ }
              clearTimeout(_mbuToastT); _mbuToastT = setTimeout(function () { el.className = ''; }, 900);
          };
          el.appendChild(b);
      }
      // Anchor above a click point when asked, clamped into the viewport; otherwise
      // fall back to the centred default by clearing the inline placement.
      if (opts.at) {
          var w = el.offsetWidth, h = el.offsetHeight;
          el.style.left = Math.max(6, Math.min(window.innerWidth - w - 6, opts.at.x - w / 2)) + 'px';
          el.style.top = Math.max(6, Math.min(window.innerHeight - h - 6, opts.at.y - h - 10)) + 'px';
          el.style.bottom = 'auto';
          el.style.transform = 'none';
      } else {
          el.style.left = ''; el.style.top = ''; el.style.bottom = ''; el.style.transform = '';
      }
      clearTimeout(_mbuToastT);
      _mbuToastT = setTimeout(function () { el.className = ''; }, ms);
      return el;
  }

  // Config-window title bar.
  //
  //   mbuCfgHeader({ script:'art_station', name:'Art Station', version:'2026.9.2',
  //                  icon:'<svg…>' | '<img…>', log:true, logClass:'as-setup-logbtn' })
  //
  // Returns the markup for the whole bar. 'log' adds the Log button; a script with
  // no log window leaves it out rather than shipping a dead control. logClass /
  // logId are carried through IN ADDITION to the shared class so a script's
  // existing click handler keeps working — adopting the component must not mean
  // rewiring every listener at the same time.
  // A settings window moves by its .mbu-cfg-h header (#847). Wherever the window
  // sits (fixed, absolute in a script's modal, or static in an overlay's flex), the
  // first drag pins it where it is, then follows the pointer, kept on screen.
  //   mbuCfgDrag(panel)
  function mbuCfgDrag(el) {
      el.classList.add('mbu-cfg-drag');
      mbuCfgPhoneFit(el);
      el.addEventListener('pointerdown', function (e) {
          var h = e.target.closest('.mbu-cfg-h');
          if (el.classList.contains('mbu-cfg-phone')) return;
          if (e.button || !h || !el.contains(h) || e.target.closest('button,a,input,select,label')) return;
          var b = el.getBoundingClientRect();
          if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
          el.style.transform = 'none'; el.style.right = 'auto'; el.style.bottom = 'auto';
          var cs = getComputedStyle(el), a = el.getBoundingClientRect();
          var l0 = (parseFloat(cs.left) || 0) + b.left - a.left, t0 = (parseFloat(cs.top) || 0) + b.top - a.top;
          el.style.left = l0 + 'px'; el.style.top = t0 + 'px';
          var x0 = e.clientX, y0 = e.clientY;
          var mv = function (ev) {
              var dx = Math.max(-b.left, Math.min(window.innerWidth - 80 - b.left, ev.clientX - x0));
              var dy = Math.max(-b.top, Math.min(window.innerHeight - 40 - b.top, ev.clientY - y0));
              el.style.left = (l0 + dx) + 'px'; el.style.top = (t0 + dy) + 'px';
          };
          var up = function () { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); };
          window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); e.preventDefault();
      });
  }

  // On a phone a settings window fills the screen: MusicBrainz's page is wider than the phone, so
  // vw and 50% measure the page; the visual viewport is what the person sees.
  function mbuCfgPhoneFit(el) {
      var fit = function () {
          var vv = window.visualViewport;
          if (!vv || vv.width >= 700 || !el.isConnected) return;
          el.classList.add('mbu-cfg-phone');
          Object.assign(el.style, { position: 'fixed', left: vv.offsetLeft + 'px', top: vv.offsetTop + 'px', right: 'auto', bottom: 'auto',
              transform: 'none', margin: '0', width: vv.width + 'px', height: vv.height + 'px', minWidth: '0', maxWidth: 'none', maxHeight: 'none',
              borderRadius: '0', boxSizing: 'border-box', textSizeAdjust: '100%', webkitTextSizeAdjust: '100%' });
          if (getComputedStyle(el).overflowY !== 'hidden') el.style.overflowY = 'auto';
      };
      requestAnimationFrame(fit); setTimeout(fit, 120);
  }

  function mbuCfgHeader(o) {
      o = o || {};
      var esc = function (s) {
          return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
              return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
          });
      };
      var html = '<div class="mbu-cfg-h">';
      if (o.icon) html += '<span class="mbu-cfg-ic">' + o.icon + '</span>';
      html += '<span class="mbu-cfg-name">' + esc(o.name) + '</span>';
      if (o.version) html += '<span class="mbu-cfg-ver" data-tip="The installed version">v' + esc(o.version) + '</span>';
      html += '<span class="mbu-cfg-sp"></span>';
      if (o.log) {
          html += '<button type="button" class="mbu-cfg-log' + (o.logClass ? ' ' + esc(o.logClass) : '') + '"'
              + (o.logId ? ' id="' + esc(o.logId) + '"' : '')
              + ' data-tip="Open the activity log">Log</button>';
      }
      html += mbuHelpHtml(o.script);
      // every settings window closes from its title bar; close:false leaves the button out
      if (o.close !== false) {
          html += '<button type="button" class="mbu-ov-x mbu-cfg-x" aria-label="Close" data-tip="Close">'
              + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>';
          mbuCfgCloseWire();
      }
      return html + '</div>';
  }
  // The title bar's close, for every script at once: it presses Escape on the window, which each
  // settings window already closes on; a script with its own close sets the button's onclick.
  // Captured, since some windows stop clicks inside them from bubbling.
  // If the window is still showing after that, it is hidden (or its overlay removed).
  function mbuCfgCloseWire() {
      if (document.__mbuCfgX) return;
      document.__mbuCfgX = true;
      document.addEventListener('click', function (e) {
          var x = e.target.closest && e.target.closest('.mbu-cfg-x');
          if (!x || x.onclick) return;
          var h = x.closest('.mbu-cfg-h');
          var win = h.closest('[role=dialog],.mbu-ov-panel') || h.parentElement;
          x.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true }));
          setTimeout(function () {
              if (!h.isConnected || !h.getClientRects().length) return;
              var ov = win.closest('.mbu-ov');
              if (ov) ov.remove(); else win.style.display = 'none';
          }, 60);
      }, true);
  }

  // Settings controls: in root, every <select> becomes the pill drop-down and every number field the
  // − n + stepper. The field stays the script's own (its value, min, max, step and listeners): − and +
  // step it within them and fire input and change, as typing would. Call it once a window's markup is in;
  // again after a re-render does no harm. Returns root.
  function mbuControls(root) {
      if (!root || !root.querySelectorAll) return root;
      Array.prototype.forEach.call(root.querySelectorAll('select'), function (s) { s.classList.add('mbu-select'); });
      Array.prototype.forEach.call(root.querySelectorAll('input[type=number]'), function (inp) {
          var p = inp.parentNode;
          if (!p || (p.classList && p.classList.contains('mbu-step'))) return;
          var wrap = document.createElement('span');
          wrap.className = 'mbu-step';
          p.insertBefore(wrap, inp);
          var btn = function (down) {
              var b = document.createElement('button');
              b.type = 'button';
              b.tabIndex = -1;
              b.textContent = down ? '−' : '+';
              b.setAttribute('aria-label', down ? 'Less' : 'More');
              b.addEventListener('click', function (e) {
                  e.preventDefault();
                  if (inp.disabled || inp.readOnly) return;
                  var was = inp.value;
                  try { if (down) inp.stepDown(); else inp.stepUp(); } catch (x) { return; }
                  if (inp.value === was) return;
                  inp.dispatchEvent(new Event('input', { bubbles: true }));
                  inp.dispatchEvent(new Event('change', { bubbles: true }));
              });
              return b;
          };
          wrap.appendChild(btn(true));
          wrap.appendChild(inp);
          wrap.appendChild(btn(false));
          // as wide as its longest value; a width the script set for the old field would cut it
          inp.style.width = Math.max(2, String(inp.max || inp.value || '').length) + 0.5 + 'ch';
      });
      return root;
  }

  // Test hooks. A script puts its test hook on window only when the test harness has
  // marked the page (dev/test/harness.mjs sets window.__mbuTest before any script runs):
  //   if (mbuTestHooks()) window.__fooTest = { … };
  // On a user's page the hooks are never built. (#623)
  function mbuTestHooks() {
      try { return typeof window !== 'undefined' && window.__mbuTest === true; } catch (e) { return false; }
  }

  // Shared settings: the few that belong to all the scripts at once, not to one (the corner
  // launchers' layout). GM storage is private to each script, so these live in the page's
  // localStorage on MusicBrainz's origin, as JSON under 'mbu.<key>'; every script, bundled or
  // standalone, reads the same value. One argument reads (undefined when unset or blocked), two
  // write, and null removes. Per-origin: musicbrainz.org, beta and test each keep their own.
  // Every key is listed in DEVELOP.md → Shared storage.
  function mbuShared(key, value) {
      var k = 'mbu.' + key;
      try {
          if (arguments.length < 2) { var v = localStorage.getItem(k); return v == null ? undefined : JSON.parse(v); }
          if (value == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(value));
      } catch (e) { /* storage blocked */ }
      return value;
  }

  // Discogs' API answers 401 to every request without credentials since 2026-12 (#1150). The user's
  // personal token, set in Platform Check's Authentication, is the shared setting discogsToken; without
  // one, the suite's own app (registered on Discogs by majkinetor) signs with its consumer key and secret.
  // Spread this into the headers of every api.discogs.com request: a header, not ?token=, so no log shows it.
  var MBU_DISCOGS_APP = 'Discogs key=mvCSothVYundbLaFVJFF, secret=XVkvbRqRafJkuGEUSZblNOFZFOmxmYPl';
  function mbuDiscogsHeaders() {
      var t = mbuShared('discogsToken');
      return { Authorization: t ? 'Discogs token=' + t : MBU_DISCOGS_APP };
  }

  // Corner slots (#468). Every floating launcher (Apollo Editor, Art Station, Falcon,
  // Fusion, Scribe) tags its element with data-mb-corner (which screen corner: 'br',
  // 'bl', 'tr', 'tl') and data-mb-corner-order (lower sits closer to the corner), and
  // calls mbRestackCorner(corner) right after it shows, hides, creates or removes it.
  // That recomputes every element in the corner, whichever script owns it and
  // whatever order they loaded in, so two launchers never land on the same pixel.
  // The restack runs once per frame for the whole page, in the next animation frame,
  // before it is painted: every script's copy asks through one attribute on <html>,
  // so ten asks in one task cost one restack, and a hidden frame (Mission Control's)
  // pays nothing. Code that reads a launcher's place right after a change calls
  // mbRestackCornerNow(corner), which restacks at once.
  // Orders in use, all bottom-right: Apollo and Art Station 10 (never on the same page), Scribe 15
  // (above Apollo on the edit page), Falcon 20, Fusion 30, Mission Control 40. Scribe is not on the shared block and keeps a copy of this.
  // The stack is a column; the shared setting cornerFlow = 'row' (mbuShared, set in String
  // Theory's settings) lines it up along the bottom/top edge instead, the lowest order still nearest the corner.
  // The shared setting cornerSide = 'left' (also from there) mirrors every corner across the screen: a
  // launcher tagged 'br' sits bottom-left. Its other side is set to auto, so a CSS left/right can't stretch it.
  // On a phone MusicBrainz's page is wider than the screen, so the browser widens the layout
  // viewport, which position:fixed measures from, to the page: the corner was off screen, a scroll
  // right and down away. Each edge is offset by the gap between it and the visual viewport (what is
  // on screen), kept up as that scrolls and resizes; on a desktop the gap is 0.
  //
  // The dock (#847): while the page sets data-mbu-dock on <html> (Event Horizon, while it shows),
  // the bottom-right launchers fold behind one String Theory button. A click unrolls them, each
  // with its name (data-mb-corner-label) beside it. data-mb-corner-dock="no" keeps a launcher out
  // of the dock (Event Horizon's own switch); "hide" hides it while docked (Art Station and Apollo,
  // whose pages Event Horizon replaces). data-mb-corner-paths, a regular expression, names the paths a
  // launcher belongs on: Event Horizon moves to another page without loading it, and the dock hides
  // a launcher that came along to a page its script doesn't run on.
  //
  // String Theory (#851) marks the page with data-mbu-st (its version) on MusicBrainz, and the dock is
  // on there too, the same with Event Horizon or without: folded until a click unrolls it (dockOpen).
  // Outside Event Horizon "hide" launchers stay in it: their pages are MusicBrainz's own. A right-click
  // on the dock's button opens String Theory's settings (the mbu-st-settings event on document).
  // The shared cornerSize (0.6–1.6) scales every launcher in a corner. The bottom-right launchers are
  // keyed by their name (data-mb-corner-label): the dock records each one it sees in dockKnown
  // ({name: icon HTML}, for String Theory's settings to list), and dockOrder, a list of names from
  // String Theory's settings, orders them, the first nearest the corner; a name not in it follows,
  // by data-mb-corner-order. Scribe keeps its own copy of the restack and knows neither.
  var MBU_DOCK_ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"> <path d="M64 10 L66.4 10.2 L68.7 10.6 L70.9 11.4 L73.1 12.4 L75.2 13.7 L77.1 15.2 L78.8 17 L80.4 18.9 L81.8 21 L83.1 23.1 L84.1 25.4 L85 27.6 L85.7 29.9 L86.3 32.1 L86.8 34.3 L87.1 36.4 L87.4 38.4 L87.7 40.3 L87.9 42.1 L88.2 43.7 L88.5 45.2 L88.9 46.6 L89.4 47.8 L90 49 L90.7 50.1 L91.6 51.1 L92.6 52.2 L93.7 53.2 L95 54.2 L96.4 55.3 L97.9 56.5 L99.5 57.7 L101.1 59.1 L102.7 60.6 L104.4 62.2 L106 64 L107.5 65.9 L108.9 67.9 L110.2 70.1 L111.3 72.3 L112.1 74.7 L112.8 77.1 L113.1 79.5 L113.2 81.9 L113 84.3 L112.6 86.6 L111.8 88.9 L110.8 91 L109.5 93 L107.9 94.7 L106.1 96.3 L104.1 97.7 L102 98.8 L99.7 99.7 L97.3 100.4 L94.9 100.8 L92.4 101 L89.9 100.9 L87.4 100.7 L85 100.4 L82.7 99.9 L80.4 99.3 L78.3 98.6 L76.3 97.8 L74.4 97.1 L72.7 96.4 L71 95.7 L69.5 95.1 L68 94.6 L66.7 94.3 L65.3 94.1 L64 94 L62.7 94.1 L61.3 94.3 L60 94.6 L58.5 95.1 L57 95.7 L55.3 96.4 L53.6 97.1 L51.7 97.8 L49.7 98.6 L47.6 99.3 L45.3 99.9 L43 100.4 L40.6 100.7 L38.1 100.9 L35.6 101 L33.1 100.8 L30.7 100.4 L28.3 99.7 L26 98.8 L23.9 97.7 L21.9 96.3 L20.1 94.7 L18.5 93 L17.2 91 L16.2 88.9 L15.4 86.6 L15 84.3 L14.8 81.9 L14.9 79.5 L15.2 77.1 L15.9 74.7 L16.7 72.3 L17.8 70.1 L19.1 67.9 L20.5 65.9 L22 64 L23.6 62.2 L25.3 60.6 L26.9 59.1 L28.5 57.7 L30.1 56.5 L31.6 55.3 L33 54.2 L34.3 53.2 L35.4 52.2 L36.4 51.1 L37.3 50.1 L38 49 L38.6 47.8 L39.1 46.6 L39.5 45.2 L39.8 43.7 L40.1 42.1 L40.3 40.3 L40.6 38.4 L40.9 36.4 L41.2 34.3 L41.7 32.1 L42.3 29.9 L43 27.6 L43.9 25.4 L44.9 23.1 L46.2 21 L47.6 18.9 L49.2 17 L50.9 15.2 L52.8 13.7 L54.9 12.4 L57.1 11.4 L59.3 10.6 L61.6 10.2Z" fill="none" stroke="#9c86ea" stroke-width="10" stroke-linejoin="round"/> <path d="M64 34 L65.3 33.9 L66.7 33.7 L68 33.4 L69.5 32.9 L71 32.3 L72.7 31.6 L74.4 30.9 L76.3 30.2 L78.3 29.4 L80.4 28.7 L82.7 28.1 L85 27.6 L87.4 27.3 L89.9 27.1 L92.4 27 L94.9 27.2 L97.3 27.6 L99.7 28.3 L102 29.2 L104.1 30.3 L106.1 31.7 L107.9 33.3 L109.5 35 L110.8 37 L111.8 39.1 L112.6 41.4 L113 43.7 L113.2 46.1 L113.1 48.5 L112.8 50.9 L112.1 53.3 L111.3 55.7 L110.2 57.9 L108.9 60.1 L107.5 62.1 L106 64 L104.4 65.8 L102.7 67.4 L101.1 68.9 L99.5 70.3 L97.9 71.5 L96.4 72.7 L95 73.8 L93.7 74.8 L92.6 75.8 L91.6 76.9 L90.7 77.9 L90 79 L89.4 80.2 L88.9 81.4 L88.5 82.8 L88.2 84.3 L87.9 85.9 L87.7 87.7 L87.4 89.6 L87.1 91.6 L86.8 93.7 L86.3 95.9 L85.7 98.1 L85 100.4 L84.1 102.6 L83.1 104.9 L81.8 107 L80.4 109.1 L78.8 111 L77.1 112.8 L75.2 114.3 L73.1 115.6 L70.9 116.6 L68.7 117.4 L66.4 117.8 L64 118 L61.6 117.8 L59.3 117.4 L57.1 116.6 L54.9 115.6 L52.8 114.3 L50.9 112.8 L49.2 111 L47.6 109.1 L46.2 107 L44.9 104.9 L43.9 102.6 L43 100.4 L42.3 98.1 L41.7 95.9 L41.2 93.7 L40.9 91.6 L40.6 89.6 L40.3 87.7 L40.1 85.9 L39.8 84.3 L39.5 82.8 L39.1 81.4 L38.6 80.2 L38 79 L37.3 77.9 L36.4 76.9 L35.4 75.8 L34.3 74.8 L33 73.8 L31.6 72.7 L30.1 71.5 L28.5 70.3 L26.9 68.9 L25.3 67.4 L23.6 65.8 L22 64 L20.5 62.1 L19.1 60.1 L17.8 57.9 L16.7 55.7 L15.9 53.3 L15.2 50.9 L14.9 48.5 L14.8 46.1 L15 43.7 L15.4 41.4 L16.2 39.1 L17.2 37 L18.5 35 L20.1 33.3 L21.9 31.7 L23.9 30.3 L26 29.2 L28.3 28.3 L30.7 27.6 L33.1 27.2 L35.6 27 L38.1 27.1 L40.6 27.3 L43 27.6 L45.3 28.1 L47.6 28.7 L49.7 29.4 L51.7 30.2 L53.6 30.9 L55.3 31.6 L57 32.3 L58.5 32.9 L60 33.4 L61.3 33.7 L62.7 33.9Z" fill="none" stroke="#ffffff" stroke-width="20" stroke-linejoin="round"/> <path d="M64 34 L65.3 33.9 L66.7 33.7 L68 33.4 L69.5 32.9 L71 32.3 L72.7 31.6 L74.4 30.9 L76.3 30.2 L78.3 29.4 L80.4 28.7 L82.7 28.1 L85 27.6 L87.4 27.3 L89.9 27.1 L92.4 27 L94.9 27.2 L97.3 27.6 L99.7 28.3 L102 29.2 L104.1 30.3 L106.1 31.7 L107.9 33.3 L109.5 35 L110.8 37 L111.8 39.1 L112.6 41.4 L113 43.7 L113.2 46.1 L113.1 48.5 L112.8 50.9 L112.1 53.3 L111.3 55.7 L110.2 57.9 L108.9 60.1 L107.5 62.1 L106 64 L104.4 65.8 L102.7 67.4 L101.1 68.9 L99.5 70.3 L97.9 71.5 L96.4 72.7 L95 73.8 L93.7 74.8 L92.6 75.8 L91.6 76.9 L90.7 77.9 L90 79 L89.4 80.2 L88.9 81.4 L88.5 82.8 L88.2 84.3 L87.9 85.9 L87.7 87.7 L87.4 89.6 L87.1 91.6 L86.8 93.7 L86.3 95.9 L85.7 98.1 L85 100.4 L84.1 102.6 L83.1 104.9 L81.8 107 L80.4 109.1 L78.8 111 L77.1 112.8 L75.2 114.3 L73.1 115.6 L70.9 116.6 L68.7 117.4 L66.4 117.8 L64 118 L61.6 117.8 L59.3 117.4 L57.1 116.6 L54.9 115.6 L52.8 114.3 L50.9 112.8 L49.2 111 L47.6 109.1 L46.2 107 L44.9 104.9 L43.9 102.6 L43 100.4 L42.3 98.1 L41.7 95.9 L41.2 93.7 L40.9 91.6 L40.6 89.6 L40.3 87.7 L40.1 85.9 L39.8 84.3 L39.5 82.8 L39.1 81.4 L38.6 80.2 L38 79 L37.3 77.9 L36.4 76.9 L35.4 75.8 L34.3 74.8 L33 73.8 L31.6 72.7 L30.1 71.5 L28.5 70.3 L26.9 68.9 L25.3 67.4 L23.6 65.8 L22 64 L20.5 62.1 L19.1 60.1 L17.8 57.9 L16.7 55.7 L15.9 53.3 L15.2 50.9 L14.9 48.5 L14.8 46.1 L15 43.7 L15.4 41.4 L16.2 39.1 L17.2 37 L18.5 35 L20.1 33.3 L21.9 31.7 L23.9 30.3 L26 29.2 L28.3 28.3 L30.7 27.6 L33.1 27.2 L35.6 27 L38.1 27.1 L40.6 27.3 L43 27.6 L45.3 28.1 L47.6 28.7 L49.7 29.4 L51.7 30.2 L53.6 30.9 L55.3 31.6 L57 32.3 L58.5 32.9 L60 33.4 L61.3 33.7 L62.7 33.9Z" fill="none" stroke="#6c47e0" stroke-width="13" stroke-linejoin="round"/> <path class="mbu-dock-run" pathLength="100" d="M64 34 L65.3 33.9 L66.7 33.7 L68 33.4 L69.5 32.9 L71 32.3 L72.7 31.6 L74.4 30.9 L76.3 30.2 L78.3 29.4 L80.4 28.7 L82.7 28.1 L85 27.6 L87.4 27.3 L89.9 27.1 L92.4 27 L94.9 27.2 L97.3 27.6 L99.7 28.3 L102 29.2 L104.1 30.3 L106.1 31.7 L107.9 33.3 L109.5 35 L110.8 37 L111.8 39.1 L112.6 41.4 L113 43.7 L113.2 46.1 L113.1 48.5 L112.8 50.9 L112.1 53.3 L111.3 55.7 L110.2 57.9 L108.9 60.1 L107.5 62.1 L106 64 L104.4 65.8 L102.7 67.4 L101.1 68.9 L99.5 70.3 L97.9 71.5 L96.4 72.7 L95 73.8 L93.7 74.8 L92.6 75.8 L91.6 76.9 L90.7 77.9 L90 79 L89.4 80.2 L88.9 81.4 L88.5 82.8 L88.2 84.3 L87.9 85.9 L87.7 87.7 L87.4 89.6 L87.1 91.6 L86.8 93.7 L86.3 95.9 L85.7 98.1 L85 100.4 L84.1 102.6 L83.1 104.9 L81.8 107 L80.4 109.1 L78.8 111 L77.1 112.8 L75.2 114.3 L73.1 115.6 L70.9 116.6 L68.7 117.4 L66.4 117.8 L64 118 L61.6 117.8 L59.3 117.4 L57.1 116.6 L54.9 115.6 L52.8 114.3 L50.9 112.8 L49.2 111 L47.6 109.1 L46.2 107 L44.9 104.9 L43.9 102.6 L43 100.4 L42.3 98.1 L41.7 95.9 L41.2 93.7 L40.9 91.6 L40.6 89.6 L40.3 87.7 L40.1 85.9 L39.8 84.3 L39.5 82.8 L39.1 81.4 L38.6 80.2 L38 79 L37.3 77.9 L36.4 76.9 L35.4 75.8 L34.3 74.8 L33 73.8 L31.6 72.7 L30.1 71.5 L28.5 70.3 L26.9 68.9 L25.3 67.4 L23.6 65.8 L22 64 L20.5 62.1 L19.1 60.1 L17.8 57.9 L16.7 55.7 L15.9 53.3 L15.2 50.9 L14.9 48.5 L14.8 46.1 L15 43.7 L15.4 41.4 L16.2 39.1 L17.2 37 L18.5 35 L20.1 33.3 L21.9 31.7 L23.9 30.3 L26 29.2 L28.3 28.3 L30.7 27.6 L33.1 27.2 L35.6 27 L38.1 27.1 L40.6 27.3 L43 27.6 L45.3 28.1 L47.6 28.7 L49.7 29.4 L51.7 30.2 L53.6 30.9 L55.3 31.6 L57 32.3 L58.5 32.9 L60 33.4 L61.3 33.7 L62.7 33.9Z" fill="none" stroke="#ff4f9a" stroke-width="13" stroke-linecap="round"/> </svg>';   // String Theory's icon.svg
  var mbuDockBusyT, mbuDockFadeT;   // the dock's busy-off delay and its fade-out, below
  var mbuPathRe = {};   // data-mb-corner-paths, compiled once each
  // The dock's stylesheet, before anything of the dock is drawn: an entry added before it was
  // drawn unstyled for a frame, its icon at full size at the page's top left
  function mbuDockCss() {
      if (document.getElementById('mbu-dock-css')) return;
      var css = document.createElement('style'); css.id = 'mbu-dock-css';
      css.textContent = '[data-mbu-docked]{z-index:2147482990!important}[data-mbu-docked=hide],[data-mbu-docked=off],:root:not([data-mbu-dock]) [data-mb-corner-dock=only]{display:none!important}'
          // No transform on an entry, ever: its count badge is drawn inside it, and Chrome cut seams through the
          // badge's border under a fractional scale (a peek's .8, a hover's 1.08). The hover grows the icon only, a
          // folded entry is laid out smaller in whole pixels, and a bigger icon (mbuDockItem's scale) is its size
          // (--mbu-di, --mbu-di-p when folded)
          + '.mbu-dock-item{position:fixed;z-index:2147482990;width:40px;height:40px;box-sizing:border-box;border:0;border-radius:50%;padding:3px;background:none;box-shadow:none;cursor:pointer}'
          + '.mbu-dock-item img{width:var(--mbu-di,34px);height:var(--mbu-di,34px);max-width:none;margin:calc((34px - var(--mbu-di,34px))/2);display:block;pointer-events:none;opacity:.85;transition:opacity .12s,transform .12s}.mbu-dock-item:hover img{opacity:1;transform:scale(1.08)}'
          + '.mbu-dock-item[data-mbu-docked=peek]{width:32px;height:32px;padding:2px}.mbu-dock-item[data-mbu-docked=peek] img{width:var(--mbu-di-p,28px);height:var(--mbu-di-p,28px);margin:calc((28px - var(--mbu-di-p,28px))/2)}.mbu-dock-item[data-mbu-docked=peek]:hover img{transform:scale(1.125)}'
          // beside the dock's button, wherever the corner's size (--mbu-cs, set by the restack) puts it
          // under the dock's entries (2147482989-91): the dock, when it shows, is above every floating panel; windows still cover it
          + '.mbu-dock-win{position:fixed;z-index:2147482985;--mbu-dw-x:calc(22px + 40px*var(--mbu-cs,1));--mbu-dw-y:6px;right:var(--mbu-dw-x);bottom:var(--mbu-dw-y);width:max-content;max-width:calc(100vw - 90px);max-height:min(75vh,calc(100vh - 20px));overflow:auto;box-sizing:border-box;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.35)}'
          + '.mbu-dock-win>*{margin:0!important}:root[data-mbu-flow=row] .mbu-dock-win{--mbu-dw-x:6px;--mbu-dw-y:calc(20px + 40px*var(--mbu-cs,1));max-height:min(75vh,calc(100vh - 80px))}:root[data-mbu-side=left] .mbu-dock-win{right:auto;left:var(--mbu-dw-x)}'
          + '#mbu-dock{position:fixed;z-index:2147482991;width:40px;height:40px;border-radius:50%;border:0;padding:0;cursor:pointer;background:none;box-shadow:none}'
          + '#mbu-dock svg{width:34px;height:34px;display:block;margin:auto;pointer-events:none;opacity:.85;transition:opacity .12s,transform .12s}'
          + '#mbu-dock:hover svg{transform:scale(1.08)}:is(#mbu-dock:hover,:root[data-mbu-dock-open] #mbu-dock) svg{opacity:1}'
          + '#mbu-dock:focus-visible{outline:2px solid #ba478f;outline-offset:2px}'
          + '#mbu-dock b{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border:1.5px solid #e05aa5;border-radius:9px;background:#fde6f2;color:#c93d8c;font:700 11px/15px system-ui,sans-serif;text-align:center}'
          // no names, only a short state (a count) as a badge on the entry's top-right corner
          // No background, and no dark userstyle's inverting filter on it (kellnerd's inverts every button)
          + '.mbu-dock-item,#mbu-dock,#mbu-dock-shelf,[data-mbu-docked=show],[data-mbu-docked=peek]{filter:none!important}'
          // The resting fade is on the icon, never the entry: the entry's opacity would fade its badge too, and the page showed through it
          // a launcher's own resting fade (Fusion's .85) is overruled; a peek's fade runs through --mbu-peek-o, which an
          // animation can move under the !important (it can't move opacity itself)
          + '@property --mbu-peek-o{syntax:"<number>";inherits:false;initial-value:1}'
          + '[data-mbu-docked=show],[data-mbu-docked=peek]{opacity:var(--mbu-peek-o,1)!important}'
          + ':is([data-mbu-docked=show],[data-mbu-docked=peek])>:not(.mbu-dock-dots,.mbu-dock-n){opacity:.85;transition:opacity .12s,transform .12s}:is(:root[data-mbu-dock-over] [data-mbu-docked=show],[data-mbu-docked=show]:hover,[data-mbu-docked=peek]:hover)>*{opacity:1}'
          // while the pointer is over the dock, a frosted shelf behind its icons, so they read on any page
          + '#mbu-dock-shelf{position:fixed;z-index:2147482989;box-sizing:border-box;background:transparent;opacity:0;visibility:hidden;transition:opacity .15s,visibility .15s}'   // catches the pointer between icons, so the page behind the dock's gaps doesn't react
          + ':root[data-mbu-dock-frost] #mbu-dock-shelf{background:rgba(255,255,255,.6);box-shadow:0 2px 10px rgba(0,0,0,.18),inset 0 0 0 1px rgba(0,0,0,.1);-webkit-backdrop-filter:blur(12px) saturate(1.6);backdrop-filter:blur(12px) saturate(1.6)}'   // String Theory's Hover: Shelf
          + ':root[data-mbu-dock-frost] #mbu-dock-shelf[data-dark]{background:rgba(40,42,47,.6);box-shadow:0 2px 10px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.12)}'
          + ':root[data-mbu-dock-over] #mbu-dock-shelf{opacity:1;visibility:visible}'
          // folded, an entry with something to do peeks beside the button, smaller
          // (a script's own launcher still shrinks by a transform: its insides are its own; a dock entry is sized above)
          + '[data-mbu-docked=peek]:not(.mbu-dock-item){transform:scale(.8)}[data-mbu-docked=peek]:not(.mbu-dock-item):hover{transform:scale(.9)}[data-mbu-peek-out]{pointer-events:none}'
          + ':is([data-mbu-docked=show],[data-mbu-docked=peek],.mbu-dock-item:not([data-mbu-docked]))[data-mb-corner-status]::after{content:attr(data-mb-corner-status);position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border:1.5px solid #e05aa5;border-radius:9px;background:#fde6f2;color:#c93d8c;font:700 11px/15px system-ui,sans-serif;text-align:center;white-space:nowrap;text-shadow:none;-webkit-font-smoothing:antialiased;pointer-events:none}'
          + '.mbu-dock-item[data-mbu-docked=peek][data-mb-corner-status]::after{top:-3px;right:-3px;min-width:16px;height:16px;padding:0 3px;border-radius:8px;font:700 10px/13px system-ui,sans-serif}'   // a folded entry's, smaller in whole pixels
          + ':is([data-mbu-docked=show],[data-mbu-docked=peek],.mbu-dock-item:not([data-mbu-docked])):hover::after{opacity:1}'
          + ':is([data-mbu-docked=show],[data-mbu-docked=peek],.mbu-dock-item:not([data-mbu-docked]))[data-mb-corner-status^="✓"]::after{content:"";top:0;right:0;min-width:0;width:10px;height:10px;padding:0;border:2px solid #fff;border-radius:50%;background:#4cbf7a}'   // all done: a quiet dot, so a count beside it stands out
          + '.mbu-dock-item[data-mbu-docked=peek][data-mb-corner-status^="✓"]::after{width:8px;height:8px}'
          + ':is([data-mbu-docked=show],[data-mbu-docked=peek],.mbu-dock-item:not([data-mbu-docked]))[data-mb-corner-status^="0,"]:not([data-mb-corner-status*="/"])::after{border:1.5px dashed #999;background:#f0f0f0;color:#888}'   // "0,3": nothing to do, only held back
          + ':is([data-mbu-docked=show],[data-mbu-docked=peek],.mbu-dock-item:not([data-mbu-docked]))[data-mbu-busy]::after{background:#f3eff7;border-color:#d6cde2;color:#9a8fae;letter-spacing:1px;animation:mbu-dock-fade 1.2s ease-in-out infinite}'
          + '@keyframes mbu-dock-fade{50%{opacity:.25}}'
          // nothing counted yet: three small dots lighting in turn, no badge
          + ':is([data-mbu-docked=show],[data-mbu-docked=peek],.mbu-dock-item:not([data-mbu-docked]))[data-mbu-busy][data-mb-corner-status="···"]::after{content:none}'
          + '.mbu-dock-dots{display:none;position:absolute;top:0;right:-6px;gap:3px;pointer-events:none}:is([data-mbu-docked=show],[data-mbu-docked=peek],.mbu-dock-item:not([data-mbu-docked]))[data-mbu-busy][data-mb-corner-status="···"] .mbu-dock-dots{display:flex}'
          + '#mbu-dock .mbu-dock-run{visibility:hidden;opacity:0;stroke-dasharray:40 60;animation:mbu-dock-run 6s linear infinite paused;transition:opacity .8s,visibility 0s .8s}#mbu-dock[data-mbu-busy] .mbu-dock-run{visibility:visible;opacity:1;transition:opacity .8s}#mbu-dock:is([data-mbu-busy],[data-mbu-busy-out]) .mbu-dock-run{animation-play-state:running}@keyframes mbu-dock-run{to{stroke-dashoffset:-100}}'   // while a member works, a faint long dash traces the string slowly, fading in and out; idle it pauses (after the fade-out, data-mbu-busy-out), never display:none, so it resumes where it stopped instead of restarting
          + '.mbu-dock-dots i{width:5px;height:5px;border-radius:50%;background:#e05aa5;animation:mbu-dock-dot 1.2s ease-in-out infinite}.mbu-dock-dots i:nth-child(2){animation-delay:.2s}.mbu-dock-dots i:nth-child(3){animation-delay:.4s}'
          + '@keyframes mbu-dock-dot{0%,80%,100%{opacity:.25}40%{opacity:1}}'
          + '@media (prefers-reduced-motion:reduce){[data-mbu-busy]::after,.mbu-dock-dots i{animation:none!important}#mbu-dock .mbu-dock-run{animation-duration:12s!important}}';
      document.documentElement.appendChild(css);
  }
  function mbuDock() {
      var root = document.documentElement, eh = root.hasAttribute('data-mbu-dock');
      var on = eh || root.hasAttribute('data-mbu-st');
      var btn = document.getElementById('mbu-dock');
      var els = Array.prototype.slice.call(document.querySelectorAll('[data-mb-corner="br"]'))
          .filter(function (el) { return el.id !== 'mbu-dock' && el.dataset.mbCornerDock !== 'no'; });
      mbuDockCss();
      if (!on) {
          els.forEach(function (el) { el.removeAttribute('data-mbu-docked'); });
          if (btn) btn.remove();
          return;
      }
      if (!btn) {
          btn = document.createElement('button'); btn.type = 'button'; btn.id = 'mbu-dock';
          btn.setAttribute('aria-label', 'String Theory');
          btn.dataset.mbCorner = 'br'; btn.dataset.mbCornerOrder = '-1';   // nearest the corner
          btn.onclick = function () {
              // unrolled by hovering: the click keeps it open
              var open = root.hasAttribute('data-mbu-dock-hover') || !root.hasAttribute('data-mbu-dock-open');
              root.removeAttribute('data-mbu-dock-hover');
              root.toggleAttribute('data-mbu-dock-open', open);
              mbuShared('dockOpen', open || null);   // remembered for the next page
              mbRestackCorner('br');
          };
          // with String Theory, a right-click opens its settings (#851)
          btn.addEventListener('contextmenu', function (e) {
              if (!root.hasAttribute('data-mbu-st')) return;
              e.preventDefault();
              document.dispatchEvent(new CustomEvent('mbu-st-settings'));
          });
          // hovering the folded button unrolls the dock until the pointer leaves it, not remembered
          var leaveT = 0, boxC = null, boxT = 0;
          var dockBox = function () {
              var boxes = Array.prototype.slice.call(document.querySelectorAll('#mbu-dock,[data-mbu-docked=show],[data-mbu-docked=peek]'))
                  .map(function (el) { return el.getBoundingClientRect(); }).filter(function (r) { return r.width && r.height; });
              boxT = Date.now();
              boxC = !boxes.length ? null : { left: Math.min.apply(null, boxes.map(function (r) { return r.left; })), right: Math.max.apply(null, boxes.map(function (r) { return r.right; })),
                  top: Math.min.apply(null, boxes.map(function (r) { return r.top; })), bottom: Math.max.apply(null, boxes.map(function (r) { return r.bottom; })) };
              return boxC;
          };
          var inBox = function (e, b, pad) { return !!b && e.clientX >= b.left - pad && e.clientX <= b.right + pad && e.clientY >= b.top - pad && e.clientY <= b.bottom + pad; };
          var inDock = function (e) {
              if (e.target && e.target.closest && e.target.closest('#mbu-dock,[data-mbu-docked=show],.mbu-dock-win,#mbu-tip')) return true;
              return inBox(e, dockBox(), 0);
          };
          // the shelf: shown while the pointer is over the dock, dark on a dark page (a dark userstyle)
          var shelf = document.createElement('div'); shelf.id = 'mbu-dock-shelf'; (document.body || root).appendChild(shelf);
          var pageDark = function () {
              // the dock block can ship without mbuThemeOf, so read the luminance here
              var lum = function (bg) {
                  var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(bg || '');
                  if (!m || (m[4] !== undefined && +m[4] < 0.5)) return null;
                  return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255;
              };
              var l = lum(document.body && getComputedStyle(document.body).backgroundColor);
              if (l === null) l = lum(getComputedStyle(root).backgroundColor);
              return l !== null && l < 0.5;
          };
          var shelfOver = function (e) {
              // far from the dock, a box read a moment ago settles it: no page-wide query and layout on every move (#1095)
              if (!root.hasAttribute('data-mbu-dock-over') && Date.now() - boxT < 300 && !inBox(e, boxC, 80)) return;
              var b = dockBox(), over = inBox(e, b, 6);
              if (over) {
                  if (document.body && shelf.parentNode !== document.body) document.body.appendChild(shelf);
                  var pad = 4, w = b.right - b.left + 2 * pad, h = b.bottom - b.top + 2 * pad;
                  shelf.style.left = (b.left - pad) + 'px'; shelf.style.top = (b.top - pad) + 'px';
                  shelf.style.width = w + 'px'; shelf.style.height = h + 'px';
                  shelf.style.borderRadius = (Math.min(w, h) / 2) + 'px';
                  if (!root.hasAttribute('data-mbu-dock-over')) shelf.toggleAttribute('data-dark', pageDark());
                  // The shelf shares the body's stacking layer with its launchers, while launchers on <html>
                  // remain above it. Only launchers inside another stacking layer need a cutout.
                  var stacks = function (cs) {
                      return (cs.zIndex !== 'auto' && cs.position !== 'static') || cs.isolation === 'isolate' || +cs.opacity < 1
                          || cs.transform !== 'none' || cs.filter !== 'none' || cs.mixBlendMode !== 'normal' || /paint|layout|strict|content/.test(cs.contain || '');
                  };
                  var rr = function (x, y, rw, rh, r) {
                      r = Math.max(0, Math.min(r, rw / 2, rh / 2));
                      var a = function (dx, dy) { return 'a' + r + ' ' + r + ' 0 0 1 ' + dx + ' ' + dy; };
                      return 'M' + (x + r) + ' ' + y + 'h' + (rw - 2 * r) + a(r, r) + 'v' + (rh - 2 * r) + a(-r, r)
                          + 'h' + (2 * r - rw) + a(-r, -r) + 'v' + (2 * r - rh) + a(r, -r) + 'z';
                  };
                  var ox = b.left - pad, oy = b.top - pad, d = rr(0, 0, w, h, Math.min(w, h) / 2);
                  Array.prototype.forEach.call(document.querySelectorAll('[data-mbu-docked=show],[data-mbu-docked=peek]'), function (el) {
                      var under = false;
                      for (var p = el.parentElement; p && p !== document.body && p !== root; p = p.parentElement) if (stacks(getComputedStyle(p))) { under = true; break; }
                      if (!under) return;
                      var r = el.getBoundingClientRect();
                      if (r.width && r.height) d += rr(r.left - ox, r.top - oy, r.width, r.height, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0);
                  });
                  shelf.style.clipPath = 'path(evenodd, "' + d + '")';
              }
              root.toggleAttribute('data-mbu-dock-over', over);
          };
          // a mouse move fires many times a frame and each measure lays the page out: one measure a frame, the last move's
          var shelfE = null, shelfF = 0;
          document.addEventListener('mousemove', function (e) {
              shelfE = e; if (shelfF) return;
              shelfF = requestAnimationFrame(function () { shelfF = 0; var m = shelfE; shelfE = null; if (m) shelfOver(m); });
          }, true);
          root.addEventListener('mouseleave', function () { root.removeAttribute('data-mbu-dock-over'); });
          btn.addEventListener('mouseenter', function () {
              clearTimeout(leaveT);
              if (root.hasAttribute('data-mbu-dock-open')) return;
              root.setAttribute('data-mbu-dock-hover', ''); root.setAttribute('data-mbu-dock-open', '');
              mbRestackCorner('br');
          });
          document.addEventListener('mousemove', function (e) {
              if (!root.hasAttribute('data-mbu-dock-hover')) return;
              clearTimeout(leaveT);
              if (inDock(e)) return;
              leaveT = setTimeout(function () {
                  if (!root.hasAttribute('data-mbu-dock-hover')) return;
                  root.removeAttribute('data-mbu-dock-hover'); root.removeAttribute('data-mbu-dock-open');
                  mbRestackCorner('br');
              }, 400);
          }, true);
          root.appendChild(btn);   // outside the body, which Event Horizon swaps
          root.toggleAttribute('data-mbu-dock-open', !!mbuShared('dockOpen'));
          if (mbuShared('cornerOffset') !== undefined) mbuShared('cornerOffset', null);   // dragging the launchers is gone (#851)
      }
      var open = root.hasAttribute('data-mbu-dock-open'), n = 0, busy = false;
      var rootAt = function (k, v) { if (v === null) root.removeAttribute(k); else if (root.getAttribute(k) !== v) root.setAttribute(k, v); };
      rootAt('data-mbu-flow', mbuShared('cornerFlow') === 'row' ? 'row' : null);
      rootAt('data-mbu-side', mbuShared('cornerSide') === 'left' ? 'left' : null);
      root.toggleAttribute('data-mbu-dock-frost', mbuShared('dockHover') === 'shelf');
      mbuDockCount(root);
      // Each launcher is measured as its script left it, so a hidden one's own hide comes off first. All of
      // them are read in one pass and written in the next: one off and one read per launcher in turn made
      // the browser restyle the page once per launcher, on every restack (#1095). Shown and peeking ones
      // keep their attribute, which only hide and off turn into display:none, and nothing is written
      // unchanged, since a write restyles too and wakes every observer of the page.
      var live = [], set = function (el, v) { if (el.getAttribute('data-mbu-docked') !== v) el.setAttribute('data-mbu-docked', v); };
      els.forEach(function (el) {
          var p = el.dataset.mbCornerPaths;
          if ((eh && el.dataset.mbCornerDock === 'hide') || (p && !(mbuPathRe[p] || (mbuPathRe[p] = new RegExp(p))).test(location.pathname))) { set(el, 'off'); return; }
          live.push({ el: el, was: el.getAttribute('data-mbu-docked') });
      });
      live.forEach(function (x) { if (x.was === 'hide' || x.was === 'off') x.el.removeAttribute('data-mbu-docked'); });
      live.forEach(function (x) { x.shown = getComputedStyle(x.el).display !== 'none'; });
      live.forEach(function (x) {
          var el = x.el, was = x.was, shown = x.shown;
          if (shown) { n++; if (el.hasAttribute('data-mbu-busy')) busy = true; }
          var now = !shown ? 'hide' : open ? 'show' : /^[+]?[1-9]/.test(el.dataset.mbCornerStatus || '') || el.hasAttribute('data-mbu-actionable') ? 'peek' : 'hide';
          var out = el.hasAttribute('data-mbu-peek-out');
          // A peek that ends slides back into the dock button, so it stays drawn until it is there
          // (mbRestackCorner runs the slide, which knows the distance). This runs on every restack,
          // hence the attributes: a CSS animation would replay, and another script's copy can't see a property.
          if (now === 'hide' && shown && (was === 'peek' || out) && el.animate && !mbuStill()) {
              set(el, 'peek');
              if (!out) el.setAttribute('data-mbu-peek-out', '');
              return;
          }
          if (out) { el.removeAttribute('data-mbu-peek-out'); mbuPeekStop(el); }
          set(el, now);
          if (now === 'peek' && (was !== 'peek' || out)) el.setAttribute('data-mbu-peek-in', '');
      });
      mbuDockKnow(els);
      // Busy ends a moment late: members hand work on with short gaps, and each would blink the dash out.
      clearTimeout(mbuDockBusyT);
      if (busy) { clearTimeout(mbuDockFadeT); btn.removeAttribute('data-mbu-busy-out'); if (!btn.hasAttribute('data-mbu-busy')) btn.setAttribute('data-mbu-busy', ''); }
      else if (btn.hasAttribute('data-mbu-busy')) mbuDockBusyT = setTimeout(function () {
          btn.removeAttribute('data-mbu-busy');
          btn.setAttribute('data-mbu-busy-out', '');   // the dash keeps moving while it fades out
          mbuDockFadeT = setTimeout(function () { btn.removeAttribute('data-mbu-busy-out'); }, 800);
      }, 600);
      // The icon is written once and only the count changes: a rewrite restarts the running dash. Read from
      // the DOM, not a property, which scripts in other sandboxes can't see.
      if (!btn.querySelector('svg .mbu-dock-run')) btn.innerHTML = MBU_DOCK_ICON;
      var cnt = btn.querySelector(':scope>b');
      if (!n) { if (cnt) cnt.remove(); }
      else if (!cnt) btn.insertAdjacentHTML('beforeend', '<b>' + n + '</b>');
      else if (cnt.textContent !== String(n)) cnt.textContent = n;
  }
  // String Theory's Counter: dockCount (seg | bare, null the pill) draws a count ("3", "0,8", "2,4/44")
  // as coloured cells or bare digits, pink to do, grey held back, violet after the slash, a zero
  // left out; dockCountPos (side, null on the icon) moves it beside the icon, away from the dock's
  // edge: left of a right column, right of a left one, above a row. Cells are a child span, kept in
  // step with data-mb-corner-status by one observer for every script's copy. Its CSS is its own
  // sheet, so a copy of the block older than this one that injected the dock's CSS first still
  // gets it.
  function mbuDockCount(root) {
      var style = mbuShared('dockCount');
      style = style === 'seg' || style === 'bare' ? style : null;
      if (!style) root.removeAttribute('data-mbu-count'); else if (root.getAttribute('data-mbu-count') !== style) root.setAttribute('data-mbu-count', style);
      root.toggleAttribute('data-mbu-count-side', mbuShared('dockCountPos') === 'side');
      if (!document.getElementById('mbu-dock-count-css')) {
          var S = ':is([data-mbu-docked=show],[data-mbu-docked=peek],.mbu-dock-item:not([data-mbu-docked]))';
          var col = ':root[data-mbu-count-side]:not([data-mbu-flow=row])', row = ':root[data-mbu-count-side][data-mbu-flow=row]';
          var at = function (sel) { return [S + '[data-mb-corner-status]:not([data-mb-corner-status^="✓"])::after', S + '>.mbu-dock-n', '#mbu-dock>b'].map(function (x) { return sel + ' ' + x; }).join(','); };
          var css = document.createElement('style'); css.id = 'mbu-dock-count-css';
          css.textContent = '.mbu-dock-n{display:none}.mbu-dock-n s{text-decoration:none}'
              + ':root[data-mbu-count] ' + S + '[data-mbu-count-cells]::after{content:none}'
              + ':root[data-mbu-count] ' + S + '[data-mbu-count-cells]>.mbu-dock-n{display:flex;position:absolute;top:-4px;right:-4px;font:700 11px/1 system-ui,sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums;text-shadow:none;-webkit-font-smoothing:antialiased;pointer-events:none;opacity:1}'
              + ':root[data-mbu-count] ' + S + '[data-mbu-busy]>.mbu-dock-n,:root[data-mbu-count] #mbu-dock[data-mbu-busy]>b{animation:mbu-dock-fade 1.2s ease-in-out infinite}'
              // Segmented: one pill of solid cells, ringed in the page's colour
              + ':root[data-mbu-count=seg] .mbu-dock-n{height:18px;border-radius:9px;overflow:hidden;box-shadow:0 0 0 1.5px var(--mbu-count-halo,var(--mbu-bg,#fff))}'
              + ':root[data-mbu-count=seg] .mbu-dock-n s{min-width:18px;padding:0 5px;box-sizing:border-box;display:grid;place-items:center}'
              + ':root[data-mbu-count=seg] .mbu-dock-n s+s{box-shadow:inset 1px 0 0 rgba(255,255,255,.55)}'
              + ':root[data-mbu-count=seg] .mbu-dock-n-t{background:#e05aa5;color:#fff}:root[data-mbu-count=seg] .mbu-dock-n-h{background:#e6e3ea;color:#6d6777}:root[data-mbu-count=seg] .mbu-dock-n-a{background:#6f42c1;color:#fff}'
              + ':root[data-mbu-count=seg] #mbu-dock>b{border:0;padding:0 5px;background:#e05aa5;color:#fff;line-height:18px;box-shadow:0 0 0 1.5px var(--mbu-count-halo,var(--mbu-bg,#fff))}'
              // Bare: digits haloed in the page's colour, to do large
              + ':root[data-mbu-count=bare] .mbu-dock-n{top:-7px;right:-8px;align-items:baseline;gap:0}'
              + ':root[data-mbu-count=bare] :is(.mbu-dock-n,#mbu-dock>b){font-size:14px;paint-order:stroke;-webkit-text-stroke:4px var(--mbu-count-halo,var(--mbu-bg,#fff))}'
              + ':root[data-mbu-count=bare] .mbu-dock-n-t{color:#e05aa5}:root[data-mbu-count=bare] .mbu-dock-n-h{color:#8a8494}:root[data-mbu-count=bare] .mbu-dock-n-a{color:#6f42c1}'
              + ':root[data-mbu-count=bare][data-mbu-count-dark] .mbu-dock-n-h{color:#9a94a3}:root[data-mbu-count=bare][data-mbu-count-dark] .mbu-dock-n-a{color:#9d7ae0}'
              + ':root[data-mbu-count=bare] #mbu-dock>b{top:-7px;right:-6px;min-width:0;height:auto;padding:0;border:0;background:none;color:#e05aa5;font-weight:700;line-height:1}'
              // Beside: centred on the icon's side away from the edge, or above it in a row
              + at(col + ':not([data-mbu-side=left])') + '{top:50%;right:calc(100% + 3px);left:auto;bottom:auto;transform:translateY(-50%)}'
              + at(col + '[data-mbu-side=left]') + '{top:50%;left:calc(100% + 3px);right:auto;bottom:auto;transform:translateY(-50%)}'
              + at(row) + '{top:auto;bottom:calc(100% + 3px);right:50%;left:auto;transform:translateX(50%)}';
          root.appendChild(css);
      }
      if (style) mbuDockHalo(root);
      Array.prototype.forEach.call(document.querySelectorAll('[data-mb-corner-status],[data-mbu-count-cells]'), mbuDockCells);
      if (!root.hasAttribute('data-mbu-count-obs') && window.MutationObserver) {
          root.setAttribute('data-mbu-count-obs', '');
          new MutationObserver(function (ms) { ms.forEach(function (r) { mbuDockCells(r.target); }); })
              .observe(root, { subtree: true, attributes: true, attributeFilter: ['data-mb-corner-status'] });
      }
  }
  // The count's halo: the page's own background, a dark userstyle's included. Read again by
  // mbuTheme whenever the page may have changed theme, so switching themes doesn't leave the
  // old background's halo around the digits; written only when it changes, since the root's
  // style attribute is what wakes mbuTheme. A reading that contradicts the page's theme (a
  // white body still loading under a dark theme) is left out: the halo then falls back to the
  // theme's own --mbu-bg, so a reload doesn't ring the digits in white.
  function mbuDockHalo(root) {
      var bg = function (el) { var c = el && getComputedStyle(el).backgroundColor, m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c || ''); return m && !(m[4] !== undefined && +m[4] < 0.5) ? m : null; };
      var m = bg(document.body) || bg(root);
      var dark = !!m && (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255 < 0.5;
      var theme = root.getAttribute('data-mbu-theme');
      if (m && theme && dark !== (theme === 'dark')) { m = null; dark = theme === 'dark'; }
      if (m) { var halo = 'rgb(' + m[1] + ', ' + m[2] + ', ' + m[3] + ')'; if (root.style.getPropertyValue('--mbu-count-halo') !== halo) root.style.setProperty('--mbu-count-halo', halo); }
      else if (root.style.getPropertyValue('--mbu-count-halo')) root.style.removeProperty('--mbu-count-halo');
      if (root.hasAttribute('data-mbu-count-dark') !== dark) root.toggleAttribute('data-mbu-count-dark', dark);
  }
  function mbuDockCells(el) {
      var m = document.documentElement.hasAttribute('data-mbu-count') && /^(\d+)(?:,(\d+))?(?:\/(\d+))?$/.exec(el.getAttribute('data-mb-corner-status') || '');
      var html = '', span = el.querySelector(':scope>.mbu-dock-n');
      if (m && document.documentElement.getAttribute('data-mbu-count') === 'bare') {
          // Bare lists the status as the pill does, zeros and separators included, each part in its colour
          [['t', '', m[1]], ['h', ',', m[2]], ['a', '/', m[3]]].forEach(function (c) {
              if (c[2] != null) html += '<s class="mbu-dock-n-' + (c[0] === 't' && !+c[2] ? 'h' : c[0]) + '">' + c[1] + c[2] + '</s>';
          });
      } else if (m) {
          [['t', m[1]], ['h', m[2]], ['a', m[3]]].forEach(function (c) { if (+c[1]) html += '<s class="mbu-dock-n-' + c[0] + '">' + +c[1] + '</s>'; });
          if (!html) html = '<s class="mbu-dock-n-h">0</s>';
      }
      if (!html) { if (span) span.remove(); el.removeAttribute('data-mbu-count-cells'); return; }
      if (!span) { span = document.createElement('span'); span.className = 'mbu-dock-n'; el.appendChild(span); }
      if (span.innerHTML !== html) span.innerHTML = html;
      if (!el.hasAttribute('data-mbu-count-cells')) el.setAttribute('data-mbu-count-cells', '');
  }
  // Records each named bottom-right launcher's icon in dockKnown, for String Theory's settings to list
  // the ones not on this page too; written only when something changed.
  function mbuDockKnow(els) {
      var known = mbuShared('dockKnown') || {}, changed = false, seen = {};
      els.forEach(function (el) {
          var name = el.dataset.mbCornerLabel, ic = name && !seen[name] && el.querySelector('img,svg');
          if (!ic) return;
          seen[name] = true;   // one icon a name: Art Station has two launchers
          var icon = ic.tagName.toLowerCase() === 'img' ? '<img src="' + String(ic.getAttribute('src') || '').replace(/"/g, '&quot;') + '" alt="">' : ic.outerHTML;
          if (icon.length > 40000 || known[name] === icon) return;
          known[name] = icon; changed = true;
      });
      if (changed) mbuShared('dockKnown', known);
  }
  // A launcher's place in the bottom-right corner: the dock's button first, then dockOrder's names, then
  // the rest by data-mb-corner-order
  function mbuCornerRank(el, order) {
      if (el.id === 'mbu-dock') return -1e6;
      var i = order ? order.indexOf(el.dataset.mbCornerLabel) : -1;
      return i >= 0 ? i - 1e5 : Number(el.dataset.mbCornerOrder) || 0;
  }
  // one restack of the dock's corner once the code running now is done, for any number of asks meanwhile
  var mbuRestackQueued = false;
  function mbuRestackSoon() {
      if (mbuRestackQueued) return;
      mbuRestackQueued = true;
      var go = function () { mbuRestackQueued = false; mbRestackCorner('br'); };
      if (typeof queueMicrotask === 'function') queueMicrotask(go); else Promise.resolve().then(go);
  }
  // A script's entry that lives in the dock only (#847): for a script whose own controls sit in
  // MusicBrainz's page, which Event Horizon replaces. o: id, label, icon (an image URL), order,
  // paths (as data-mb-corner-paths), click. Outside the dock it is never shown, unless the script clears its
  // data-mb-corner-dock (the Interface setting's Dock icon, #851): then it is a launcher of its own. Returns the button,
  // with .status(text) to show a short state (a count) beside it. o.busyIcon: an animated image shown in place of
  // the icon while busy with nothing counted yet, instead of the "···" dots. o.busySpin: seconds a turn, for a busy icon
  // that turns round its centre (a radar sweep): the dock turns the image itself, so when the work ends it eases to rest
  // upright before the icon comes back, where an SVG's own animation can only snap
  function mbuDockItem(o) {
      var b = document.getElementById(o.id);
      if (!b) {
          b = document.createElement('button'); b.type = 'button'; b.id = o.id; b.className = 'mbu-dock-item';
          b.dataset.mbCorner = 'br'; b.dataset.mbCornerOrder = String(o.order || 60); b.dataset.mbCornerDock = 'only';
          if (o.paths) b.dataset.mbCornerPaths = o.paths;
          var img = document.createElement('img'); img.src = o.icon; img.alt = ''; b.appendChild(img);
          var dots = document.createElement('span'); dots.className = 'mbu-dock-dots'; dots.innerHTML = '<i></i><i></i><i></i>'; b.appendChild(dots);   // while nothing is counted yet
          b.onclick = o.click;
          mbuDockCss();
          b.style.right = b.style.bottom = '6px';   // in its corner until the restack places it, not at the page's top left
          document.documentElement.appendChild(b);   // outside the body, which Event Horizon swaps
      }
      if (b.dataset.mbCornerLabel !== o.label) b.dataset.mbCornerLabel = o.label;
      b.mbuIcon = o.icon; b.mbuBusyIcon = o.busyIcon || ''; b.mbuSpin = o.busySpin || 0;
      // .status(t): the count beside it; .busy(on): while it works, a faint "···" where the count goes,
      // or the count so far, fading; .card(fn): a hover card, fn() → its HTML (mbuTipCard)
      // A member sets its count from inside another script's render (Fuzzy Logic's in Event Horizon's), mostly to the
      // count already there. Only a change restacks, and after that render is done: a restack reads every launcher's
      // style, which in the middle of a render costs the whole page's restyle there and then (157ms, #1095).
      var drawn = null;
      var show = function () { var busy = b.hasAttribute('data-mbu-busy'), t = b.mbuSt || (busy && !b.mbuBusyIcon ? '···' : '');
          var im = b.querySelector('img'), src = busy && !b.mbuSt && b.mbuBusyIcon || b.mbuIcon; if (im && src) spin(im, src);
          var key = t + '|' + busy; if (key === drawn) return; drawn = key;
          if (t) { if (b.dataset.mbCornerStatus !== t) b.dataset.mbCornerStatus = t; } else if (b.hasAttribute('data-mb-corner-status')) delete b.dataset.mbCornerStatus;
          var r = document.documentElement; if (r.hasAttribute('data-mbu-dock') && b.isConnected) mbuRestackSoon(); };   // update the dock's loading state and any peek
      // The busy icon turns by its rotate (never transform, which the hover's scale has), and on its way out it finishes
      // the turn decelerating evenly from full speed, a whole extra turn when it is nearly up, so it never stops short
      var spin = function (im, src) {
          var on = src === b.mbuBusyIcon, deg = function () { return (parseFloat(getComputedStyle(im).rotate) || 0) % 360; };
          if (!b.mbuSpin || !im.animate) { if (im.getAttribute('src') !== src) im.src = src; return; }
          if (on) {
              if (b.mbuSpinA) return;
              var a = deg(); if (b.mbuSettleA) { b.mbuSettleA.cancel(); b.mbuSettleA = null; }   // back at work mid-settle: on from there
              if (im.getAttribute('src') !== src) im.src = src;
              b.mbuSpinA = im.animate([{ rotate: a + 'deg' }, { rotate: a + 360 + 'deg' }], { duration: b.mbuSpin * 1000, iterations: Infinity });
              return;
          }
          if (b.mbuSettleA) return;
          if (!b.mbuSpinA) { if (im.getAttribute('src') !== src) im.src = src; return; }
          var from = deg(), left = 360 - from; if (left < 90) left += 360;
          b.mbuSpinA.cancel(); b.mbuSpinA = null;
          // even deceleration from full speed covers the rest in twice the time it would take at that speed
          b.mbuSettleA = im.animate([{ rotate: from + 'deg' }, { rotate: from + left + 'deg' }], { duration: 2 * left / 360 * b.mbuSpin * 1000, easing: 'cubic-bezier(.333,.667,.667,1)' });
          b.mbuSettleA.onfinish = function () { b.mbuSettleA = null; show(); };
      };
      b.status = function (t) { b.mbuSt = t || ''; show(); };
      b.busy = function (on) { if (!on !== !b.hasAttribute('data-mbu-busy')) { if (on) b.dataset.mbuBusy = ''; else delete b.dataset.mbuBusy; } show(); };
      b.card = function (fn) { if (typeof mbuTip === 'function') mbuTip(b, fn || null, { card: true }); };
      // a bigger icon gets its size, even whole pixels, never a transform (the dock's CSS has why), folded too
      if (o.scale) { b.style.setProperty('--mbu-di', Math.round(17 * o.scale) * 2 + 'px'); b.style.setProperty('--mbu-di-p', Math.round(14 * o.scale) * 2 + 'px'); }
      b.status('');
      mbRestackCorner('br');
      return b;
  }
  // The folded dock's peeks move out of its button and back into it: fast at first, slowing to a stop
  // at the end. Reduced motion keeps only a fade in.
  function mbuStill() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function mbuPeekStop(el) {
      if (el.getAnimations) el.getAnimations().forEach(function (a) { if (/^mbu-peek/.test(a.id)) a.cancel(); });
  }
  function mbuPeekMove(el, dx, dy) {
      var away = dx + 'px ' + dy + 'px', ease = 'cubic-bezier(.16,1,.3,1)';
      if (el.hasAttribute('data-mbu-peek-in')) {
          el.removeAttribute('data-mbu-peek-in');
          if (!el.animate) return;
          mbuPeekStop(el);
          var a = mbuStill() ? el.animate([{ '--mbu-peek-o': 0 }, { '--mbu-peek-o': 1 }], { duration: 250, easing: 'ease-out' })
              : el.animate([{ translate: away, '--mbu-peek-o': 0 }, { translate: '0px 0px', '--mbu-peek-o': 1 }], { duration: 450, easing: ease });
          a.id = 'mbu-peek-in';
      }
      if (el.hasAttribute('data-mbu-peek-out') && el.getAnimations && !el.getAnimations().some(function (a) { return a.id === 'mbu-peek-out'; })) {
          mbuPeekStop(el);
          var b = el.animate([{ translate: '0px 0px', '--mbu-peek-o': 1 }, { translate: away, '--mbu-peek-o': 0 }], { duration: 350, easing: ease, fill: 'forwards' });
          b.id = 'mbu-peek-out';
          b.onfinish = function () {
              if (!el.hasAttribute('data-mbu-peek-out')) return;
              el.removeAttribute('data-mbu-peek-out');
              el.setAttribute('data-mbu-docked', 'hide');
              b.cancel();
              mbRestackCorner('br');   // the peeks after it close up
          };
      }
  }
  // A frame shown inside a page with launchers of its own (Event Horizon's relationship editor): the frame's dock
  // launchers join the page's stack. Each gets a stand-in in the page, which shows its icon and count and passes a click,
  // a right-click and the pointer's hover to it. The frame's own stays where it is, unseen, so what it opens is placed
  // beside the stand-in. A launcher the page has itself (Fusion runs in both) is only hidden in the frame.
  var MBU_STAND_ATTRS = ['data-mb-corner', 'data-mb-corner-order', 'data-mb-corner-label', 'data-mb-corner-status', 'data-mb-corner-paths', 'data-mb-corner-dock', 'data-mbu-busy'];
  function mbuCornerHandOff(fe) {
      var pd = fe.ownerDocument, ph = pd.documentElement, pw = pd.defaultView, html = document.documentElement;
      var tok = html.getAttribute('data-mbu-frame-tok');
      if (!tok) {
          tok = Math.random().toString(36).slice(2, 10);
          html.setAttribute('data-mbu-frame-tok', tok);
          var css = document.createElement('style');
          css.textContent = '[data-mbu-framed]{visibility:hidden!important;pointer-events:none!important}';
          html.appendChild(css);
          // the frame goes (a submit, another page): its stand-ins go with it
          window.addEventListener('pagehide', function () {
              try { Array.prototype.forEach.call(pd.querySelectorAll('[data-mbu-stand="' + tok + '"]'), function (n) { n.remove(); }); mbuStandKick(pw); } catch (e) { /* the page is gone too */ }
          });
      }
      var fr = fe.getBoundingClientRect();
      var on = fr.width > 0 && fr.height > 0 && (ph.hasAttribute('data-mbu-dock') || !!pd.querySelector('[data-mb-corner="br"]:not([data-mbu-stand])'));
      var keep = {}, framed = [], changed = false;
      if (on) Array.prototype.forEach.call(document.querySelectorAll('[data-mb-corner="br"]'), function (el) {
          if (!el.id || el.id === 'mbu-dock' || el.hidden || el.style.display === 'none') return;
          var own = pd.getElementById(el.id);
          if (own && !own.hasAttribute('data-mbu-stand')) { framed.push(el); return; }   // the page shows its own
          if (!el.classList.contains('mbu-dock-item')) return;   // a script's own launcher: its look is the frame's CSS, so it stays there
          framed.push(el);
          var sid = 'mbu-stand-' + el.id;
          keep[sid] = true;
          if (!pd.getElementById(sid)) { mbuStandIn(el, pd, sid, tok); changed = true; }
      });
      Array.prototype.forEach.call(document.querySelectorAll('[data-mbu-framed]'), function (el) { if (framed.indexOf(el) < 0) el.removeAttribute('data-mbu-framed'); });
      framed.forEach(function (el) { if (!el.hasAttribute('data-mbu-framed')) el.setAttribute('data-mbu-framed', ''); });
      Array.prototype.forEach.call(pd.querySelectorAll('[data-mbu-stand="' + tok + '"]'), function (n) { if (!keep[n.id]) { n.remove(); changed = true; } });
      if (changed) mbuStandKick(pw);
  }
  // the page's own copy restacks on its window's resize: a stand-in come or gone, or moved in or out of the dock
  function mbuStandKick(pw) {
      if (pw.mbuStandKickT) return;
      pw.mbuStandKickT = pw.requestAnimationFrame(function () { pw.mbuStandKickT = 0; try { pw.dispatchEvent(new pw.Event('resize')); } catch (e) { /* gone */ } });
  }
  function mbuStandIn(el, pd, sid, tok) {
      var s = pd.createElement('button'), pw = pd.defaultView;
      s.type = 'button'; s.id = sid; s.setAttribute('data-mbu-stand', tok);
      var sync = function () {
          if (!el.isConnected) { s.remove(); mbuStandKick(pw); return; }
          var moved = false;
          if (s.className !== el.className) s.className = el.className;
          MBU_STAND_ATTRS.forEach(function (a) {
              var v = el.getAttribute(a);
              if (v === s.getAttribute(a)) return;
              if (v == null) s.removeAttribute(a); else s.setAttribute(a, v);
              if (a !== 'data-mb-corner-status' && a !== 'data-mbu-busy') moved = true;
          });
          ['--mbu-di', '--mbu-di-p'].forEach(function (k) { var v = el.style.getPropertyValue(k); if (s.style.getPropertyValue(k) !== v) s.style.setProperty(k, v); });
          if (s.innerHTML !== el.innerHTML) s.innerHTML = el.innerHTML;
          if (moved) mbuStandKick(pw);
      };
      sync();
      new MutationObserver(sync).observe(el, { attributes: true, childList: true, subtree: true, characterData: true });
      var gone = function () { if (el.isConnected) return false; s.remove(); mbuStandKick(pw); return true; };
      // a press: as on the launcher itself (the tooltip hides its card, what it opened knows the press is its own)
      s.addEventListener('mousedown', function (e) { if (e.button === 0 && el.isConnected) el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true })); });
      s.addEventListener('click', function (e) { e.preventDefault(); if (!gone()) el.click(); });
      s.addEventListener('contextmenu', function (e) { e.preventDefault(); if (!gone()) el.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })); });
      // its card: shown by the frame's tooltip, beside the stand-in
      s.addEventListener('mouseenter', function () { if (!gone()) el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true })); });
      s.addEventListener('mouseleave', function () { if (el.isConnected) el.dispatchEvent(new MouseEvent('mouseout', { bubbles: true })); });
      pd.documentElement.appendChild(s);   // outside the body, as mbuDockItem's
      return s;
  }
  function mbRestackCorner(corner) {
      var html = document.documentElement;
      var q = html.getAttribute('data-mbu-restack');
      if (q !== null) { if (q.indexOf(corner) < 0) html.setAttribute('data-mbu-restack', q + ' ' + corner); return; }   // another copy runs it
      html.setAttribute('data-mbu-restack', corner);
      requestAnimationFrame(function () {
          var all = (html.getAttribute('data-mbu-restack') || '').split(' ');
          html.removeAttribute('data-mbu-restack');
          all.forEach(function (c) { if (c) mbRestackCornerNow(c); });
      });
  }
  function mbRestackCornerNow(corner) {
      if (!document.getElementById('mbu-quiet-css')) {
          var quiet = document.createElement('style'); quiet.id = 'mbu-quiet-css';
          quiet.textContent = ':root[data-mbu-quiet] :is([data-mb-corner],#mbu-dock-shelf){visibility:hidden!important;pointer-events:none!important}';
          document.documentElement.appendChild(quiet);
      }
      if (corner === 'br') mbuDock();
      var bottom = corner[0] === 'b', right = (corner[1] === 'r') !== (mbuShared('cornerSide') === 'left');
      var row = mbuShared('cornerFlow') === 'row';
      var vv = window.visualViewport, gapX = 0, gapY = 0, html = document.documentElement;
      var size = Math.min(1.6, Math.max(0.6, Number(mbuShared('cornerSize')) || 1)), scaled = size !== 1;
      // All reads come first and all writes after them. A write between two reads makes the browser lay the
      // page out again, once per launcher, and a write of the value already there still costs a restyle (#1095).
      var put = function (el, k, v) { if (el.style[k] !== v) el.style[k] = v; };
      var px = function (x) { return Math.round(x * 100) / 100 + 'px'; };
      if (corner === 'br' && html.style.getPropertyValue('--mbu-cs') !== String(size)) html.style.setProperty('--mbu-cs', String(size));
      var peek = function (el) { return el.getAttribute('data-mbu-docked') === 'peek'; };
      // what a fixed element is placed against, measured: clientWidth leaves out a scrollbar but is the screen's width on a phone, where the page is wider (360 of 780), and innerWidth is the reverse
      var probe = null;
      if (vv) { probe = document.createElement('div'); probe.style.cssText = 'position:fixed;left:0;right:0;height:0;visibility:hidden;pointer-events:none'; html.appendChild(probe); }
      var edge = html.hasAttribute('data-mbu-dock') ? 6 : 14;   // docked (Event Horizon), nearer the edge: the page keeps a column clear for them
      var peeks = [], order = corner === 'br' && mbuShared('dockOrder');
      order = Array.isArray(order) ? order : null;
      var byRank = function (a, b) { return mbuCornerRank(a, order) - mbuCornerRank(b, order); };
      var els = Array.prototype.slice.call(document.querySelectorAll('[data-mb-corner="' + corner + '"]'))
          // offsetParent is always null for position:fixed, so it can't tell visibility here
          .filter(function (el) { return !el.hidden && getComputedStyle(el).display !== 'none'; })
          .filter(function (el) { if (el.getAttribute('data-mbu-docked') !== 'peek') return true; peeks.push(el); return false; })
          .sort(byRank);
      // every size in one layout; offsetWidth and offsetHeight leave scale and position out, so they hold through the writes below
      var dim = new Map();
      els.concat(peeks).forEach(function (el) { dim.set(el, { w: el.offsetWidth, h: el.offsetHeight }); });
      var fixedW = probe ? probe.offsetWidth : 0;
      if (probe) probe.remove();
      // a launcher, not a panel: only those scale (First Contact's open card isn't one)
      var small = function (el) { var d = dim.get(el); return d.h <= 64 && d.w <= 240; };
      var grown = function (el) { return scaled && small(el); };
      var origin = (right ? 'right ' : 'left ') + (bottom ? 'bottom' : 'top');   // the order the browser reads it back in
      var fit = function (el) {
          var on = grown(el);
          if (on) { put(el, 'scale', String(size)); if (!el.hasAttribute('data-mb-corner-scaled')) el.setAttribute('data-mb-corner-scaled', ''); }
          else if (el.hasAttribute('data-mb-corner-scaled')) { el.style.scale = ''; el.removeAttribute('data-mb-corner-scaled'); }
          // a launcher's peek scale(.8) shrinks it toward the corner too, so the stack below can centre what is drawn
          put(el, 'transformOrigin', on || peek(el) ? origin : '');
      };
      if (vv) {
          gapX = Math.max(0, right ? fixedW - vv.offsetLeft - vv.width : vv.offsetLeft);
          gapY = Math.max(0, bottom ? window.innerHeight - vv.offsetTop - vv.height : vv.offsetTop);
          if (!html.hasAttribute('data-mb-corner-vv')) {   // one listener for every script's copy
              html.setAttribute('data-mb-corner-vv', '');
              var queued = false;
              var again = function () {
                  if (queued) return;
                  queued = true;
                  requestAnimationFrame(function () { queued = false; ['br', 'bl', 'tr', 'tl'].forEach(function (c) { if (document.querySelector('[data-mb-corner="' + c + '"]')) mbRestackCornerNow(c); }); });
              };
              vv.addEventListener('resize', again);
              vv.addEventListener('scroll', again);
              // the layout viewport can change alone, with no event: a full-screen view pins the page's body
              // (780px → the screen's width); the body's width is what moves then. Its height grows with the
              // page as it loads, which moves no launcher, so a change of height alone restacks nothing (#1095).
              if (window.ResizeObserver && document.body) {
                  var bodyW = -1;
                  new window.ResizeObserver(function (es) { var w = es[0] && es[0].contentRect.width; if (w === bodyW) return; bodyW = w; again(); }).observe(document.body);
                  // MusicBrainz's body keeps its 780px min-width when pinned, so on a phone only the layout viewport
                  // shrinks to the screen (780×1594 → 414×846), with no event and no change of the body's width.
                  // A fixed element over the whole layout viewport has its size, so its resize is that change.
                  var lv = document.createElement('div'), lvSize = '';
                  lv.id = 'mbu-corner-lv';
                  lv.style.cssText = 'position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1';
                  html.appendChild(lv);
                  new window.ResizeObserver(function (es) { var r = es[0] && es[0].contentRect, s = r ? r.width + 'x' + r.height : ''; if (s === lvSize) return; var first = !lvSize; lvSize = s; if (!first) again(); }).observe(lv);
              }
              window.addEventListener('resize', again);
          }
      }
      // In a same-origin frame as tall as its page (Event Horizon's relationship editor, Mission Control), the frame's
      // own corner is below the screen: the launchers go to the corner of the frame's part on screen, and follow the
      // outer page as it scrolls and resizes.
      var fe = null;
      try { fe = window.frameElement; } catch (e) { /* cross-origin parent */ }
      if (fe) {
          var vis = mbuVisibleRect();
          gapY = Math.max(gapY, bottom ? window.innerHeight - vis.top - vis.height : vis.top);
          gapX = Math.max(gapX, right ? html.clientWidth - vis.left - vis.width : vis.left);
          if (!html.hasAttribute('data-mb-corner-pw')) {   // one listener for every script's copy
              html.setAttribute('data-mb-corner-pw', '');
              var follow = function () { ['br', 'bl', 'tr', 'tl'].forEach(function (c) { if (document.querySelector('[data-mb-corner="' + c + '"]')) mbRestackCorner(c); }); };
              try { var pw = fe.ownerDocument.defaultView; pw.addEventListener('scroll', follow, { passive: true }); pw.addEventListener('resize', follow); } catch (e) { /* no parent window */ }
          }
          if (corner === 'br') { try { mbuCornerHandOff(fe); } catch (e) { /* the outer page is out of reach */ } }
      }
      // launchers share one centre line across the flow: a 34px one beside the 40px dock button sat
      // flush to the edge instead, off centre by half the difference, times the corner's size
      // what is drawn across: the corner's size, and a peeking launcher's scale(.8) as well (a dock entry is laid out smaller)
      var across = function (el) { var d = dim.get(el); return (row ? d.h : d.w) * (grown(el) ? size : 1) * (peek(el) && !el.classList.contains('mbu-dock-item') ? 0.8 : 1); };
      els.concat(peeks).forEach(fit);
      var lane = 0;
      els.concat(peeks).forEach(function (el) { if (small(el)) lane = Math.max(lane, across(el)); });
      var inset = function (el) { return small(el) ? Math.round((lane - across(el)) / 2) : 0; };
      var place = function (el, along) {
          put(el, bottom ? 'bottom' : 'top', px(gapY + (row ? edge + inset(el) : along)));
          put(el, right ? 'right' : 'left', px(gapX + (row ? along : edge + inset(el))));
          put(el, right ? 'left' : 'right', 'auto');
      };
      var pos = edge;
      els.forEach(function (el) {
          place(el, pos);
          var d = dim.get(el);
          pos += (row ? d.w : d.h) * (grown(el) ? size : 1) + 8;
      });
      // the folded dock's peeking entries: in a line from its button, along the stack's flow
      var side = edge + 44 * size;
      peeks.sort(byRank).forEach(function (el) {
          place(el, side);
          var d = Math.round(side - edge);   // its way to the dock button, along the flow
          mbuPeekMove(el, row ? (right ? d : -d) : 0, row ? 0 : (bottom ? d : -d));
          side += 36 * size;
      });
  }

  // Activity log: the session's log lines plus the viewers that show them
  // (#283's viewer, shared since X12 of #623). A script makes its log once:
  //
  //   var LOG = mbuLog({ name: 'Fusion', version: VERSION, key: 'fusion.logwin' });
  //   LOG.info('…'); LOG.warn(…); LOG.err(…) (or .error); LOG.ok(…); LOG.debug(…)
  //   LOG.open(); LOG.close(); LOG.reopen()   // reopen: only if it was left open
  //   LOG.markdown(); LOG.copy(btn); LOG.clear(); LOG.lines(); LOG.messages(); LOG.counts()
  //   LOG.cat('Spotify').info(…)        // the same calls, each line tagged with a category
  //   LOG.pre(text)                     // a block kept as written: line breaks, spacing, monospace (#705)
  //   LOG.mount(el, { tools })          // the viewer inside the script's own panel (#705)
  //
  // Categories (#697) are optional. A tagged line shows its category before the
  // message and in the Markdown ("WARN [Spotify] …"). The viewer grows a row of
  // filters only when there is a choice: the levels once two of them have lines
  // (ok counts as info), the categories once there are two (or one beside untagged lines). Click one to see only
  // those lines, click it again to see all; Copy always takes everything.
  //
  // The floating window (open) and a mounted viewer (mount) are the same viewer;
  // mount draws it into an element of the script's, without the title bar's
  // window buttons, and o.tools (an element) sits in its toolbar before Clear.
  // Every viewer has a debug switch: off, LOG.debug() lines are not recorded at all
  // (remembered per script under o.key; LOG.debugOn(), LOG.setDebug(v)).
  //
  // o.name / o.version  the Markdown summary's title (version may be a function)
  // o.subtitle          optional function; its text follows the title (e.g. the release)
  // o.header            the window's title (default 'Activity log')
  // o.key               storage key for the window's open/minimised/position state
  // o.load / o.save     that storage (default GM_getValue / GM_setValue)
  // o.before            called before the window opens (e.g. to inject the script's CSS)
  // o.max               lines kept (default 20000: about 4 MB; 2000 dropped a long session's start)
  // o.history           opt-in history of past sessions (#705), below; history.auto (#890) also keeps a
  //                     session at its first warning or error, and names a kept one after the page
  //
  // A long run keeps only the last o.max lines, and the Markdown says how many went
  // before them; the copies this replaced grew for the whole session. An open
  // viewer appends each new line and drops the oldest row past the cap; the copies
  // rebuilt the whole list with innerHTML on every line, which is quadratic over a
  // long matching run.
  //
  // History (#705, Falcon's run logs of #512 made shared). Off unless o.history is given:
  //
  //   o.history = { prefix: 'falcon:session:', lines: 400, head: 140,
  //                 parse: s => entry, nameOf: entries => name, store }
  //
  // A session starts with the page, or with LOG.session(reason) (Falcon: each run).
  // Only a session the script marks with LOG.keep() is stored, so a page that did
  // nothing worth reading back leaves nothing behind; LOG.name(text) names it (the
  // first name stays). It is stored in the page's localStorage under prefix + id,
  // within 100 ms of each line and at once on LOG.flush(), so a crashed tab keeps
  // its log; a session longer than `lines` keeps its first `head` lines and its
  // end, and says how many went between. The newest 10 sessions are kept, not configurable
  // (#811); each script's prefix is its own, and Clear history clears only that script's.
  // Leaving the page (a script's reload after its operation, #811) flushes at once.
  // prefix + 'current' holds the last kept session's id (LOG.last()), so LOG.resume(id)
  // can carry on a session across a navigation. The viewer gets a session list and Clear history.
  //   LOG.sessionId(); LOG.last(); LOG.isKept(); LOG.refresh(); LOG.sessions(); LOG.load(id); LOG.forget(id); LOG.clearHistory(); LOG.flush()
  // parse reads a stored line that is a string (an older format); nameOf names a
  // session stored without a name; store ({ get, set, del, keys }) replaces the default store.
  //
  // The default store (#1168) keeps a history in IndexedDB (database 'mbu-log', one entry per key), not in
  // MusicBrainz's localStorage: the sessions of every script took about 1.5 MB of the 10 MB the site gets.
  // Its get, set, del and keys stay synchronous: they work on a copy in memory, which loads from IndexedDB
  // as the store starts and writes to it on each change. When the load ends, onload runs (the log prunes
  // and redraws its list). A load also takes in the store's own keys found in localStorage (a session id,
  // its ':name', 'current'), which win over IndexedDB, and moves them there: the entries kept before #1168,
  // and those a closing page wrote. A closing page may end before a write to IndexedDB does, so spill(keys)
  // writes what is on its way, and the keys given (the kept session, for a script that carries it on after
  // a navigation), to localStorage, which writes at once. Other keys under the prefix (Falcon's
  // 'falcon:session:midrun') stay in localStorage. Without IndexedDB, the store works on localStorage.
  // One store per prefix in a page, so a log and String Theory's reader of it share one copy.
  function mbuLogStore(prefix) {
      var all = mbuLogStore.all || (mbuLogStore.all = {});
      if (all[prefix]) { all[prefix].reload(); return all[prefix]; }
      var mem = new Map(), gone = {}, wait = new Map(), ls = false, cbs = [], dbp = null;
      var own = function (k) { if (!k || k.indexOf(prefix) !== 0) return false; var r = k.slice(prefix.length); return r === 'current' || /^[0-9]{14}-[0-9]+(:name)?$/.test(r); };
      // one call for all the keys: a userscript reaches localStorage through Firefox's
      // Xray wrapper, where each call costs, and the page may hold hundreds of keys
      var lsKeys = function () {
          try { var k = Object.keys(localStorage); if (k.length === localStorage.length) return k; } catch (e) { /* the loop below */ }
          var out = []; try { for (var i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch (e) { /* none */ } return out;
      };
      var lsSet = function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* full or blocked: not kept */ } };
      // the store's keys in localStorage, into memory
      var fromLs = function () {
          var out = {};
          lsKeys().forEach(function (k) { if (own(k)) { try { var v = localStorage.getItem(k); if (v != null) { out[k] = v; mem.set(k, v); delete gone[k]; } } catch (e) { /* unreadable */ } } });
          return out;
      };
      var seed = fromLs();
      var db = function () {
          if (!dbp) dbp = new Promise(function (ok, no) {
              var q = indexedDB.open('mbu-log', 1);
              q.onupgradeneeded = function () { if (!q.result.objectStoreNames.contains('s')) q.result.createObjectStore('s'); };
              q.onsuccess = function () { var d = q.result; d.onversionchange = function () { d.close(); dbp = null; }; ok(d); };
              q.onerror = function () { no(q.error); }; q.onblocked = function () { no(new Error('blocked')); };
          });
          return dbp;
      };
      var range = function () { return IDBKeyRange.bound(prefix, prefix + String.fromCharCode(0xffff)); };
      // a change goes to IndexedDB; until its write ends it waits in 'wait', for spill()
      var write = function (k, v) {
          if (ls) { lsSet(k, v); return; }
          wait.set(k, v);
          db().then(function (d) {
              var tx = d.transaction('s', 'readwrite'), st = tx.objectStore('s');
              if (v == null) st.delete(k); else st.put(v, k);
              tx.oncomplete = function () { if (wait.get(k) === v) wait.delete(k); };
              tx.onerror = tx.onabort = function () { if (wait.get(k) === v) { wait.delete(k); lsSet(k, v); } };
          }, function () { ls = true; wait.forEach(function (x, y) { lsSet(y, x); }); wait.clear(); });
      };
      var load = function (got) {
          return db().then(function (d) {
              return new Promise(function (ok) {
                  var tx = d.transaction('s', 'readwrite'), st = tx.objectStore('s'), ks = null, vs = null;
                  var both = function () {
                      if (!ks || !vs) return;
                      // a key gone from IndexedDB went in another page or tab
                      Array.from(mem.keys()).forEach(function (k) { if (ks.indexOf(k) < 0 && !wait.has(k) && !(k in got)) mem.delete(k); });
                      ks.forEach(function (k, i) {
                          if (gone[k]) { st.delete(k); return; }
                          if (!(k in got) && !wait.has(k) && own(k)) mem.set(k, vs[i]);
                      });
                      // the localStorage entries join IndexedDB, then leave localStorage
                      Object.keys(got).forEach(function (k) { if (!gone[k] && mem.get(k) === got[k]) st.put(got[k], k); });
                  };
                  st.getAllKeys(range()).onsuccess = function (e) { ks = e.target.result || []; both(); };
                  st.getAll(range()).onsuccess = function (e) { vs = e.target.result || []; both(); };
                  tx.oncomplete = function () {
                      Object.keys(got).forEach(function (k) { try { if (localStorage.getItem(k) === got[k]) localStorage.removeItem(k); } catch (e) { /* blocked */ } });
                      ok();
                  };
                  tx.onerror = tx.onabort = function () { ok(); };
              });
          }, function () { ls = true; });
      };
      var api = {
          get: function (k) { return mem.has(k) ? mem.get(k) : null; },
          set: function (k, v) { v = String(v); mem.set(k, v); delete gone[k]; write(k, v); },
          del: function (k) { if (!mem.has(k) && !api.loading) return; mem.delete(k); gone[k] = 1; write(k, null); },
          keys: function () { return Array.from(mem.keys()); },
          onload: function (cb) { if (api.loading) cbs.push(cb); },
          // a closing page: what is on its way to IndexedDB, and the keys given, go to localStorage
          spill: function (keys) {
              wait.forEach(function (v, k) { lsSet(k, v); }); wait.clear();
              (keys || []).forEach(function (k) { if (mem.has(k)) lsSet(k, mem.get(k)); });
          },
          // another page or tab may have changed the history: read it again
          reload: function () { return api.loading || ls ? api.ready : (api.ready = load(fromLs())); },
          loading: true,
      };
      var done = function () { api.loading = false; var c = cbs; cbs = []; c.forEach(function (f) { try { f(); } catch (e) { /* the log's own */ } }); };
      api.ready = new Promise(function (r) { cbs.push(r); });   // ends when the store has loaded
      try { load(seed).then(done, done); } catch (e) { ls = true; done(); }   // no IndexedDB at all
      all[prefix] = api;
      return api;
  }
  function mbuLog(o) {
      o = o || {};
      var max = o.max || 20000, buf = [], dropped = 0, warn = 0, error = 0, views = [], bound = {};
      var LEVELS = ['error', 'warn', 'info', 'debug'];
      var group = function (sev) { return sev === 'ok' ? 'info' : sev; };
      var pad = function (n, w) { return String(n).padStart(w || 2, '0'); };
      var ts = function (d) { return d ? pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()) + '.' + pad(d.getMilliseconds(), 3) : '--:--:--.---'; };
      var str = function (v) {
          if (typeof v === 'string') return v;
          if (v instanceof Error) return v.message || String(v);
          if (v && v.nodeType) return '<' + (v.tagName || 'node').toLowerCase() + '>';
          try { return typeof v === 'object' ? JSON.stringify(v) : String(v); } catch (e) { return String(v); }
      };
      var esc = function (s) {
          return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
      };
      // escape, then make http(s) URLs clickable, keeping trailing punctuation out of them
      var linkify = function (s) {
          return esc(s).replace(/(https?:\/\/[^\s<]+)/g, function (m) {
              var t = (m.match(/[.,;:!?)\]]+$/) || [''])[0];
              var url = m.slice(0, m.length - t.length);
              return '<a href="' + url + '" target="_blank" rel="noopener">' + url + '</a>' + t;
          });
      };
      var load = o.load || function (k) { try { return GM_getValue(k, undefined); } catch (e) { return undefined; } };
      var save = o.save || function (k, v) { try { GM_setValue(k, v); } catch (e) { /* no storage: the window just forgets */ } };
      var state = function () { try { return JSON.parse(load(o.key) || '{}') || {}; } catch (e) { return {}; } };
      var remember = function (patch) { try { save(o.key, JSON.stringify(Object.assign(state(), patch))); } catch (e) { /* see save */ } };
      // debug lines are recorded only while the viewer's debug switch is on (default off: majkinetor, #705), per script
      var dbgOn = null;
      var debugOn = function () { if (dbgOn === null) dbgOn = state().debug === true; return dbgOn; };
      var setDebug = function (v) { dbgOn = !!v; remember({ debug: dbgOn }); views.forEach(function (w) { if (w.dbg) w.dbg.checked = dbgOn; }); };
      var tally = function (e, d) { if (e.sev === 'warn') warn += d; else if (e.sev === 'error') error += d; };
      var PRE = { info: '', ok: 'OK   ', warn: 'WARN ', error: 'ERR  ', debug: 'DBG  ' };
      var line = function (e) { return ts(e.t) + '  ' + (PRE[e.sev] || '') + (e.cat ? '[' + e.cat + '] ' : '') + (e.pre ? '\n' : '') + e.msg; };
      var countOf = function (list) {
          var c = { warn: 0, error: 0 };
          list.forEach(function (e) { if (e.sev === 'warn') c.warn++; else if (e.sev === 'error') c.error++; });
          return c;
      };

      // ── history (#705) ──
      var H = o.history || null, hp = H && (H.prefix || ((o.key || 'mbu') + ':session:'));
      var ID_RE = /^\d{14}-\d+$/, sid = '', kept = false, sname = '', snameAuto = false, savedName = '', seq = 0, pTimer = 0, lastSaved = '';
      var store = H && (H.store || mbuLogStore(hp));   // #1168: IndexedDB
      var keepN = function () { return 10; };   // #811: the last 10 sessions, not configurable
      var newId = function () { return new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14) + '-' + (++seq); };
      // the id is the session's start in UTC: YYYYMMDDHHMMSS-n
      var idDate = function (id) {
          var m = /^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)/.exec(id || '');
          return m ? new Date(Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6])) : null;
      };
      function ids() {
          if (!H) return [];
          return store.keys().filter(function (k) { return k && k.indexOf(hp) === 0 && ID_RE.test(k.slice(hp.length)); })
              .map(function (k) { return k.slice(hp.length); }).sort();   // the id's own timestamp sorts as a string
      }
      // a stored line: [time ms | null, sev, cat | 0, msg, pre 1/0]; a string is an older format, read by H.parse
      function fromStored(x, id) {
          if (typeof x === 'string') {
              var p = null;
              try { p = H.parse ? H.parse(x, idDate(id)) : null; } catch (e) { /* unreadable: kept as text */ }
              return p ? { t: p.t || null, sev: p.sev || 'info', cat: p.cat || '', msg: String(p.msg == null ? x : p.msg), pre: !!p.pre } : { t: null, sev: 'info', msg: x };
          }
          if (!Array.isArray(x)) return null;
          var e = { t: x[0] != null ? new Date(x[0]) : null, sev: x[1] || 'info', msg: String(x[3] == null ? '' : x[3]) };
          if (x[2]) e.cat = String(x[2]);
          if (x[4]) e.pre = true;
          return e;
      }
      function loadSession(id) {
          if (!H || !id) return null;
          var raw = store.get(hp + id);
          if (raw == null) return null;
          try { return (JSON.parse(raw) || []).map(function (x) { return fromStored(x, id); }).filter(Boolean); } catch (e) { return null; }
      }
      // a past session's name doesn't change, so it is read (or mined from its lines) once
      var names = {};
      function nameOf(id, entries) {
          if (id in names) return names[id];
          var n = store.get(hp + id + ':name');
          if (!n) { try { n = H.nameOf ? H.nameOf(entries || loadSession(id) || []) || '' : ''; } catch (e) { n = ''; } }
          return (names[id] = n || '');
      }
      // the first `head` lines and the end, and a line saying how many went between
      function storedWindow() {
          var cap = H.lines || 400, head = Math.min(H.head || 140, cap - 2);
          var pack = function (e) { return [e.t ? e.t.getTime() : null, e.sev, e.cat || 0, e.msg, e.pre ? 1 : 0]; };
          if (buf.length <= cap) return buf.map(pack);
          var tail = cap - head - 1, cut = buf.length - head - tail;
          return buf.slice(0, head).map(pack)
              .concat([[null, 'info', 0, '——— ' + cut + ' line(s) from the middle of this session were dropped to fit the stored-log budget; its start and end are kept in full ———', 0]])
              .concat(buf.slice(-tail).map(pack));
      }
      function flush() {
          clearTimeout(pTimer); pTimer = 0;
          if (!H || !sid || !kept) return;
          try {
              var payload = JSON.stringify(storedWindow());
              if (payload === lastSaved) return;
              lastSaved = payload;
              store.set(hp + sid, payload);
              if (snameAuto) { var t = pageName(); if (t) sname = t; }
              if (sname && savedName !== sname) { store.set(hp + sid + ':name', sname); savedName = sname; }
          } catch (e) { /* not stored */ }
      }
      var persist = function () { if (H && kept && !pTimer) pTimer = setTimeout(flush, 100); };
      // the page's name for a session (H.auto): its title, never MusicBrainz's browser check ("Verifying your browser"),
      // which can be the title while the session starts; a name taken from the page follows the title as it changes
      function pageName() {
          try {
              var t = String(document.title || '').split(' - MusicBrainz')[0].trim();
              return /verifying your browser|checking your browser|just a moment/i.test(t) ? '' : t;
          } catch (e) { return ''; }
      }
      function keepNow() {
          if (!H || !sid || kept) return;
          kept = true;
          // H.auto (#890): a kept session the script didn't name is named after the page
          if (H.auto && !sname) { snameAuto = true; sname = pageName(); }
          store.set(hp + 'current', sid); flush(); prune(); views.forEach(function (v) { v.sessions(); });
      }
      function forget(id) { if (H && id) { store.del(hp + id); store.del(hp + id + ':name'); delete names[id]; } }
      function prune() {
          var all = ids().filter(function (id) { return id !== sid; });
          var excess = all.length + (kept ? 1 : 0) - keepN();
          if (excess > 0) all.slice(0, excess).forEach(forget);
      }
      // past sessions, newest first, without the current one
      function sessions() {
          return ids().filter(function (id) { return id !== sid; }).reverse()
              .map(function (id) { return { id: id, date: idDate(id), name: nameOf(id) }; });
      }
      var sessionLabel = function (s) {
          var d = s.date, when = d ? d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()) : s.id;
          return when + (s.name ? ' — ' + s.name : '');
      };
      function startSession() {
          flush();
          sid = newId(); kept = false; sname = ''; snameAuto = false; savedName = ''; lastSaved = '';
          reset();
      }
      function resume(id) {
          var entries = loadSession(id);
          if (!entries) return false;
          flush();
          reset();
          sid = id; kept = true; snameAuto = false; sname = savedName = store.get(hp + id + ':name') || '';
          lastSaved = store.get(hp + id) || '';
          store.set(hp + 'current', sid);
          entries.forEach(function (e) { push(e); });
          return true;
      }

      // ── the live lines ──
      function reset() {
          buf = []; dropped = 0; warn = 0; error = 0;
          views.forEach(function (v) { if (!v.past) v.show(null); v.sessions(); });
      }
      function push(e) {
          buf.push(e); tally(e, 1);
          // trim in chunks, not one shift per line
          if (buf.length > max + Math.ceil(max / 10)) {
              var gone = buf.splice(0, buf.length - max);
              gone.forEach(function (g) { tally(g, -1); });
              dropped += gone.length;
          }
          views = views.filter(function (v) { return v.el.isConnected; });
          views.forEach(function (v) { if (!v.past) v.append(e); });
      }
      function add(sev, args, cat, pre) {
          var msg = Array.prototype.map.call(args, str).join(' ');
          msg = pre ? msg.replace(/\s+$/, '') : msg.replace(/\s+/g, ' ').trim();
          if (!msg) return;
          var e = { t: new Date(), sev: sev === 'err' ? 'error' : sev, msg: msg };
          if (e.sev === 'debug' && !debugOn()) return;
          if (cat) e.cat = String(cat);
          if (pre) e.pre = true;
          push(e);
          persist();
          if (H && H.auto && !kept && (e.sev === 'warn' || e.sev === 'error')) keepNow();   // H.auto: a session with a problem is kept
      }
      function title(bare) {
          var v = typeof o.version === 'function' ? (function () { try { return o.version(); } catch (e) { return ''; } })() : o.version;
          var t = (o.name || 'Log') + (v ? ' v' + v : '');
          try { var s = !bare && o.subtitle && o.subtitle(); if (s) t += ' — ' + s; } catch (e) { /* no subtitle */ }
          return t;
      }
      // past: { id, entries } to copy a stored session instead of this one
      function markdown(past) {
          var list = past ? past.entries : buf, c = past ? countOf(list) : { warn: warn, error: error };
          var body = list.length ? list.map(line).join('\n') : '(no activity logged)';
          if (!past && dropped) body = '(' + dropped + ' earlier line' + (dropped === 1 ? '' : 's') + ' not kept)\n' + body;
          var n = (c.warn || c.error) ? ' (' + c.warn + ' warning' + (c.warn === 1 ? '' : 's') + ', ' + c.error + ' error' + (c.error === 1 ? '' : 's') + ')' : '';
          var what = past ? 'log of ' + sessionLabel({ id: past.id, date: idDate(past.id), name: nameOf(past.id, list) }) : 'session log';
          var fence = String.fromCharCode(96, 96, 96);
          return '<details><summary>' + title(!!past) + ' — ' + what + n + '</summary>\n\n' + fence + 'log\n' + body + '\n' + fence + '\n\n</details>';
      }
      function copy(btn, past) {
          var md = markdown(past);
          var done = function (ok) {
              if (!btn) return;
              var was = btn.dataset.lbl || btn.textContent; btn.dataset.lbl = was;
              btn.textContent = ok ? 'Copied ✓' : 'Copy failed';
              setTimeout(function () { btn.textContent = was; }, 1500);
          };
          var fallback = function () {
              var ok = false;
              try {
                  var ta = document.createElement('textarea'); ta.value = md; ta.style.position = 'fixed'; ta.style.opacity = '0';
                  document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove();
              } catch (x) { /* nothing left to try */ }
              done(ok);
          };
          try { navigator.clipboard.writeText(md).then(function () { done(true); }, fallback); } catch (e) { fallback(); }
      }

      // ── a viewer: the floating window or one mounted in the script's panel ──
      var vseq = 0;
      function view(root, floating, tools) {
          var vid = String(++vseq);
          root.classList.add('mbu-logpop');
          root.dataset.mbuLv = vid;
          root.innerHTML = mbuHtml('<div class="mbu-logpop-h">' + (floating ? '<b>' + esc(o.header || 'Activity log') + '</b> ' : '') + '<span class="mbu-log-badge"></span>'
              + '<input class="mbu-log-q" type="search" placeholder="Filter" data-tip="Show only the lines with this text\nEsc: empty the box" autocomplete="off">'
              + (H ? '<select class="mbu-log-ses mbu-select" data-tip="The session shown\nThis one, or a past one kept in this browser"></select>' : '')
              + '<span class="mbu-logpop-sp"></span>'
              + (H ? '<button class="mbu-logpop-hclear" type="button" data-tip="Delete every past session\nThis one stays">Clear history</button>' : '')
              + '<label class="mbu-log-dbg" data-tip="Record each step in detail\nLeave it on when reporting a problem"><input type="checkbox"> debug</label>'
              + '<button class="mbu-logpop-clear" type="button" data-tip="Clear the log\nThe lines so far are gone">Clear</button>'
              + '<button class="mbu-logpop-copy" type="button" data-tip="Copy the whole log as Markdown\nReady to paste into a GitHub issue">⧉ Copy</button>'
              + (floating ? '<button class="mbu-logpop-full" type="button" data-tip="Full screen\nDouble-click: the title bar does the same">⛶</button>'
                  + '<button class="mbu-logpop-min" type="button" data-tip="Minimize">–</button>'
                  + '<button class="mbu-logpop-x" type="button" data-tip="Close">✕</button>' : '') + '</div>'
              + '<div class="mbu-log-f" hidden></div><style class="mbu-log-fcss"></style>'
              + '<div class="mbu-log-list"></div>' + (floating ? '<div class="mbu-logpop-grip" data-tip="Resize"></div>' : ''));
          if (tools) root.querySelector('.mbu-logpop-clear').before(tools);
          var list = root.querySelector('.mbu-log-list'), badge = root.querySelector('.mbu-log-badge');
          var qEl = root.querySelector('.mbu-log-q'), q = '', sel = root.querySelector('.mbu-log-ses');
          var fRow = root.querySelector('.mbu-log-f'), fCss = root.querySelector('.mbu-log-fcss');
          // what this viewer shows: the live lines, or a past session (read-only)
          var past = null, src = buf, cats = [], catIx = {}, bare = false, sevs = {}, fSev = null, fCat = null;
          var scope = '.mbu-logpop[data-mbu-lv="' + vid + '"] ';
          var miss = function (e) { return !!q && ((e.cat || '') + ' ' + e.msg).toLowerCase().indexOf(q) < 0; };
          // note a line's level and category; true when the filter row must change
          var note = function (e) {
              var grew = false;
              if (!e.cat && !bare) { bare = true; grew = true; }
              if (e.cat && !(e.cat in catIx)) { catIx[e.cat] = cats.length; cats.push(e.cat); grew = true; }
              if (!sevs[group(e.sev)]) { sevs[group(e.sev)] = true; grew = true; }
              return grew;
          };
          var row = function (e) {
              var d = document.createElement('div');
              d._e = e;
              d.className = 'mbu-log-li mbu-log-' + e.sev + (e.pre ? ' mbu-log-pre' : '');
              if (miss(e)) d.classList.add('mbu-log-nq');
              d.dataset.s = group(e.sev);
              if (e.cat) d.dataset.c = catIx[e.cat];
              d.innerHTML = mbuHtml('<span class="mbu-log-t">' + ts(e.t) + '</span>'
                  + '<span class="mbu-log-c">' + esc(e.cat || '') + '</span>'
                  + '<span class="mbu-log-m">' + linkify(e.msg) + '</span>');
              return d;
          };
          // the filter row, redrawn when a level or category first appears; hiding is one
          // rule in the viewer's own <style>, not a walk over the rows
          var filters = function () {
              var lv = LEVELS.filter(function (l) { return sevs[l]; });
              var showL = lv.length > 1, showC = cats.length > 1 || cats.length === 1 && bare;
              if (fSev && !sevs[fSev]) fSev = null;
              if (fCat != null && !(fCat in catIx)) fCat = null;
              var b = function (kind, v, on) {
                  return '<button type="button" class="mbu-log-fb' + (on ? ' on' : '') + '" data-' + kind + '="' + esc(v) + '">' + esc(v) + '</button>';
              };
              fRow.innerHTML = mbuHtml((showL ? '<span class="mbu-log-fg">' + lv.map(function (l) { return b('sev', l, fSev === l); }).join('') + '</span>' : '')
                  + (showL && showC ? '<span class="mbu-log-fs"></span>' : '')
                  + (showC ? '<span class="mbu-log-fg">' + cats.map(function (c) { return b('cat', c, fCat === c); }).join('') + '</span>' : ''));
              fRow.hidden = !showL && !showC;
              list.classList.toggle('mbu-log-cats', cats.length > 0);
              fCss.textContent = (fSev ? scope + '.mbu-log-li:not([data-s="' + fSev + '"]){display:none}' : '')
                  + (fCat != null ? scope + '.mbu-log-li:not([data-c="' + catIx[fCat] + '"]){display:none}' : '');
          };
          var showBadge = function () {
              var c = past ? countOf(src) : { warn: warn, error: error };
              badge.textContent = '(' + src.length + ')' + (c.warn || c.error ? ' · ' + c.warn + '⚠ ' + c.error + '✖' : '');
          };
          var empty = function () { return '<div class="mbu-log-empty">' + (past ? 'Nothing was kept of this session.' : 'No activity yet.') + '</div>'; };
          var queued = false, follow = true;
          var paint = function () { queued = false; showBadge(); if (follow) list.scrollTop = list.scrollHeight; };
          // all rows at once: on opening, and when the session shown changes
          var draw = function () {
              cats = []; catIx = {}; bare = false; sevs = {};
              src.forEach(note);
              var frag = document.createDocumentFragment();
              src.forEach(function (e) { frag.appendChild(row(e)); });
              list.innerHTML = mbuHtml(src.length ? '' : empty());
              if (src.length) list.appendChild(frag);
              filters(); showBadge();
              follow = true; list.scrollTop = list.scrollHeight;
              root.classList.toggle('mbu-log-past', !!past);
          };
          list.addEventListener('scroll', function () { follow = list.scrollHeight - list.scrollTop - list.clientHeight < 40; });
          var qTimer = 0;
          var refilter = function () {
              q = qEl.value.trim().toLowerCase();
              for (var d = list.firstElementChild; d; d = d.nextElementSibling) if (d._e) d.classList.toggle('mbu-log-nq', miss(d._e));
              follow = true; list.scrollTop = list.scrollHeight;
          };
          qEl.addEventListener('input', function () { clearTimeout(qTimer); qTimer = setTimeout(refilter, 120); });
          fRow.addEventListener('click', function (ev) {
              var t = ev.target.closest('.mbu-log-fb'); if (!t) return;
              if (t.dataset.sev) fSev = fSev === t.dataset.sev ? null : t.dataset.sev;
              else fCat = fCat === t.dataset.cat ? null : t.dataset.cat;
              filters();
              follow = true; list.scrollTop = list.scrollHeight;
          });
          var v = {
              el: root, floating: floating, past: null, q: qEl,
              append: function (e) {
                  var em = list.querySelector('.mbu-log-empty'); if (em) em.remove();
                  if (note(e)) filters();
                  list.appendChild(row(e));
                  while (list.childElementCount > buf.length) list.firstElementChild.remove();
                  if (!queued) { queued = true; requestAnimationFrame(paint); }
              },
              // null: the live lines; an id: that past session
              show: function (id) {
                  var entries = id ? loadSession(id) : null;
                  if (id && !entries) entries = [{ t: null, sev: 'warn', msg: 'This session could not be read (it may have been deleted in another tab).' }];
                  past = id && entries ? id : null; v.past = past;
                  src = past ? entries : buf;
                  if (sel && sel.value !== (past || '')) sel.value = past || '';
                  draw();
              },
              // the session list, refreshed when it is opened and when a session starts
              sessions: function () {
                  if (!sel) return;
                  var all = sessions(), sig = all.map(function (x) { return x.id + '=' + x.name; }).join('|');
                  if (sig === v.sig && !(past && !all.some(function (x) { return x.id === past; }))) return;
                  v.sig = sig;
                  if (past && !all.some(function (s) { return s.id === past; })) { past = null; v.past = null; src = buf; draw(); }
                  sel.innerHTML = mbuHtml('<option value="">Current session</option>' + all.map(function (s) {
                      return '<option value="' + esc(s.id) + '">' + esc(sessionLabel(s)) + '</option>';
                  }).join(''));
                  sel.value = past || '';
                  var hc = root.querySelector('.mbu-logpop-hclear'); if (hc) hc.disabled = !all.length;
              },
              filters: filters,
          };
          if (sel) {
              sel.addEventListener('change', function () { v.show(sel.value || null); });
              root.querySelector('.mbu-logpop-hclear').onclick = function () { clearHistory(); };
          }
          root.querySelector('.mbu-logpop-clear').onclick = function () { clear(); };
          v.dbg = root.querySelector('.mbu-log-dbg input');
          v.dbg.checked = debugOn();
          v.dbg.onchange = function () { setDebug(v.dbg.checked); };
          root.querySelector('.mbu-logpop-copy').onclick = function () {
              copy(root.querySelector('.mbu-logpop-copy'), past ? { id: past, entries: src } : null);
          };
          v.sessions();
          draw();
          views.push(v);
          return v;
      }

      var win = null;
      function open() {
          close(true);
          if (typeof o.before === 'function') { try { o.before(); } catch (e) { /* the window still opens */ } }
          remember({ open: true });
          var st = state();
          var pop = document.createElement('div'); pop.id = 'mbu-logpop';
          document.body.appendChild(pop);
          var v = view(pop, true);
          if (st.left != null) { pop.style.left = st.left; pop.style.top = st.top; pop.style.right = 'auto'; pop.style.transform = 'none'; }
          var restore = { left: pop.style.left, top: pop.style.top, right: pop.style.right, bottom: pop.style.bottom, transform: pop.style.transform };
          // Escape in a filled filter empties it; anywhere else it closes the window. Only the log:
          // it listens first (capture, on window) and keeps the key, so the script's own window under
          // it (ISRC Scout's closes on Escape too) stays open
          var onKey = function (e) {
              if (e.key !== 'Escape') return;
              // another window's title-bar close presses Escape on that window: that key is not for the log
              if (!pop.contains(e.target) && e.target.closest && e.target.closest('.mbu-cfg-x')) return;
              e.stopPropagation();
              if (e.target === v.q && v.q.value) { v.q.value = ''; v.q.dispatchEvent(new Event('input')); return; }
              close();
          };
          win = { el: pop, v: v, off: function () { window.removeEventListener('keydown', onKey, true); } };
          var minBtn = pop.querySelector('.mbu-logpop-min');
          var setMin = function (m) {
              minBtn.textContent = m ? '▢' : '–'; minBtn.dataset.tip = m ? 'Restore' : 'Minimize';
              if (m) { pop.style.left = '14px'; pop.style.bottom = '14px'; pop.style.top = 'auto'; pop.style.right = 'auto'; pop.style.transform = 'none'; }   // dock to the bottom
              else Object.assign(pop.style, restore);
          };
          var fullBtn = pop.querySelector('.mbu-logpop-full');
          // in a page-tall frame (Mission Control) the viewport is the whole page, so full screen would
          // fill the page, its list never overflowing nor scrolling: it fills the on-screen part instead
          var fitFull = function () {
              if (!pop.isConnected || !pop.classList.contains('full')) return;
              var vr = mbuVisibleRect();
              pop.style.setProperty('--mbu-full-t', vr.top + 'px'); pop.style.setProperty('--mbu-full-l', vr.left + 'px');
              pop.style.setProperty('--mbu-full-b', Math.max(0, window.innerHeight - vr.top - vr.height) + 'px');
              pop.style.setProperty('--mbu-full-r', Math.max(0, document.documentElement.clientWidth - vr.left - vr.width) + 'px');
          };
          var fitOn = false;
          var setFull = function (f) {
              pop.classList.toggle('full', f);
              var inFrame = false; try { inFrame = !!window.frameElement; } catch (e) { /* cross-origin parent */ }
              if (f && inFrame) {
                  fitFull();
                  if (!fitOn) {
                      fitOn = true;
                      var pw = null; try { pw = window.frameElement.ownerDocument.defaultView; } catch (e) {}
                      [window, pw].forEach(function (w) { if (w) { w.addEventListener('scroll', fitFull, { capture: true, passive: true }); w.addEventListener('resize', fitFull, { passive: true }); } });
                  }
              }
              fullBtn.textContent = f ? '❐' : '⛶'; fullBtn.dataset.tip = (f ? 'Restore the size' : 'Full screen') + '\nDouble-click: the title bar does the same';
          };
          minBtn.onclick = function () {
              var m = pop.classList.toggle('min');
              if (m && pop.classList.contains('full')) { setFull(false); remember({ full: false }); }   // minimising leaves full screen
              setMin(m); remember({ min: m });
          };
          fullBtn.onclick = function () { var f = !pop.classList.contains('full'); setFull(f); remember({ full: f }); };
          pop.querySelector('.mbu-logpop-h').addEventListener('dblclick', function (e) {
              if (!e.target.closest('button, input, select') && !pop.classList.contains('min')) fullBtn.click();
          });
          // a size the user gave it, from the corner grip
          if (st.w && st.h) { pop.style.width = st.w; pop.style.height = st.h; pop.classList.add('sized'); }
          // a phone shows the window full screen: a minimised or moved one from a wider screen would hide it
          var phone = window.matchMedia && window.matchMedia('(max-width:600px)').matches;
          if (st.min && !phone) { pop.classList.add('min'); setMin(true); }
          else if (st.full) setFull(true);
          pop.querySelector('.mbu-logpop-grip').addEventListener('mousedown', function (e) {
              e.preventDefault(); e.stopPropagation();
              var r = pop.getBoundingClientRect();
              // pin the top-left corner, so only the right and bottom edges move
              pop.style.left = r.left + 'px'; pop.style.top = r.top + 'px'; pop.style.right = 'auto'; pop.style.bottom = ''; pop.style.transform = 'none';
              pop.classList.add('sized');
              var x0 = e.clientX, y0 = e.clientY;
              var mv = function (ev) {
                  pop.style.width = Math.max(320, Math.min(window.innerWidth - r.left, r.width + ev.clientX - x0)) + 'px';
                  pop.style.height = Math.max(120, Math.min(window.innerHeight - r.top, r.height + ev.clientY - y0)) + 'px';
              };
              var up = function () {
                  document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up);
                  restore = { left: pop.style.left, top: pop.style.top, right: 'auto', bottom: '', transform: 'none' };
                  remember({ left: pop.style.left, top: pop.style.top, w: pop.style.width, h: pop.style.height });
              };
              document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
          });
          pop.querySelector('.mbu-logpop-x').onclick = function () { close(); };
          // floating and non-modal: dragged by its header
          pop.querySelector('.mbu-logpop-h').addEventListener('mousedown', function (e) {
              if (e.target.closest('button, input, select') || pop.classList.contains('full')) return;
              e.preventDefault();
              var r = pop.getBoundingClientRect();
              pop.style.left = r.left + 'px'; pop.style.top = r.top + 'px'; pop.style.right = 'auto'; pop.style.transform = 'none';
              var ox = e.clientX - r.left, oy = e.clientY - r.top;
              var mv = function (ev) {
                  pop.style.left = Math.max(0, Math.min(window.innerWidth - pop.offsetWidth, ev.clientX - ox)) + 'px';
                  pop.style.top = Math.max(0, Math.min(window.innerHeight - 36, ev.clientY - oy)) + 'px';
              };
              var up = function () {
                  document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up);
                  if (!pop.classList.contains('min')) {
                      restore = { left: pop.style.left, top: pop.style.top, right: 'auto', bottom: '', transform: 'none' };
                      remember({ left: pop.style.left, top: pop.style.top });
                  }
              };
              document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
          });
          window.addEventListener('keydown', onKey, true);
          return pop;
      }
      // the viewer inside an element of the script's; a second mount there replaces the first
      function mount(host, opts) {
          if (!host) return null;
          views = views.filter(function (v) { if (v.el.parentNode === host) { v.el.remove(); return false; } return true; });
          var el = document.createElement('div'); el.className = 'mbu-logemb';
          host.appendChild(el);
          return view(el, false, opts && opts.tools).el;
      }
      // empty the live log: the lines, the counts and the "earlier lines not kept" note
      function clear() {
          buf = []; dropped = 0; warn = 0; error = 0;
          if (H && sid) { store.del(hp + sid); lastSaved = ''; }
          views.forEach(function (v) { if (!v.past) v.show(null); });
      }
      function clearHistory() {
          if (!H) return;
          ids().forEach(function (id) { if (id !== sid) forget(id); });
          views.forEach(function (v) { v.sessions(); });
      }
      // quiet: closing to reopen, so the remembered "open" stays as it is
      function close(quiet) {
          var stray = document.getElementById('mbu-logpop');
          if (win) {
              win.off(); win.el.remove();
              views = views.filter(function (v) { return v !== win.v; });
              win = null; if (!quiet) remember({ open: false });
          }
          if (stray) stray.remove();   // another script's window: one log window at a time
      }
      var api = {
          info: function () { add('info', arguments); },
          warn: function () { add('warn', arguments); },
          err: function () { add('error', arguments); },
          error: function () { add('error', arguments); },
          ok: function () { add('ok', arguments); },
          debug: function () { add('debug', arguments); },
          add: function (sev) { add(sev, Array.prototype.slice.call(arguments, 1)); },
          // the debug switch: are debug lines recorded?
          debugOn: function () { return debugOn(); },
          setDebug: setDebug,
          pre: function () { add('info', arguments, null, true); },
          // a logger whose lines carry this category; the same object for the same name
          cat: function (name) {
              if (!name) return api;
              if (!bound[name]) bound[name] = {
                  info: function () { add('info', arguments, name); },
                  warn: function () { add('warn', arguments, name); },
                  err: function () { add('error', arguments, name); },
                  error: function () { add('error', arguments, name); },
                  ok: function () { add('ok', arguments, name); },
                  debug: function () { add('debug', arguments, name); },
                  add: function (sev) { add(sev, Array.prototype.slice.call(arguments, 1), name); },
                  pre: function () { add('info', arguments, name, true); },
              };
              return bound[name];
          },
          open: open,
          mount: mount,
          close: function () { close(); },
          reopen: function () { if (state().open) open(); },
          isOpen: function () { return !!win; },
          markdown: function () { return markdown(); },
          // a stored session as Markdown, as its Copy gives it ('' when there is none)
          markdownOf: function (id) { var e = loadSession(id); return e && e.length ? markdown({ id: id, entries: e }) : ''; },
          copy: function (btn) { copy(btn); },
          clear: clear,
          lines: function () { return buf.map(line); },
          entries: function () { return buf.slice(); },
          messages: function () { return buf.map(function (e) { return e.msg; }); },
          counts: function () { return { warn: warn, error: error }; },
          // history (#705); harmless without o.history
          session: function () { if (H) startSession(); return sid; },
          resume: function (id) { return H ? resume(id) : false; },
          keep: keepNow,
          name: function (text) { if (H && text && (!sname || snameAuto)) { sname = String(text); snameAuto = false; if (kept) store.set(hp + sid + ':name', sname); } },
          sessionId: function () { return sid; },
          last: function () { return H ? store.get(hp + 'current') : null; },
          isKept: function () { return kept; },
          // the history's store, and a session's stored name (#1168: not in localStorage)
          store: H ? store : null,
          storedName: function (id) { return H ? store.get(hp + id + ':name') : null; },
          sessions: function () { return H ? sessions() : []; },
          load: function (id) { return loadSession(id); },
          forget: function (id) { forget(id); views.forEach(function (v) { v.sessions(); }); },
          clearHistory: clearHistory,
          // redraw the session lists (a script showing its mounted viewer again); only a changed list is redrawn
          refresh: function () { views.forEach(function (v) { v.sessions(); }); },
          flush: flush,
      };
      if (H && !o.reader) {
          sid = newId();
          // #811: a script reloads the page right after its operation; write the kept session
          // now rather than trusting the 100 ms timer to beat the unload
          // #1168: a write to IndexedDB may not end before the page does; spill() puts what waits, and the kept
          // session (so that the next page can resume it at once), in localStorage
          try { window.addEventListener('pagehide', function () { flush(); if (store.spill) store.spill(kept && sid ? [hp + sid, hp + sid + ':name', hp + 'current'] : []); }); } catch (e) { /* no window */ }
          // the stored sessions load after the log starts: prune what keeping one found too many, and list them
          if (store.onload) store.onload(function () { if (kept) prune(); views.forEach(function (v) { v.sessions(); }); });
      }
      // o.reader: only reads a history's stored sessions (mbuLogHistory), so it leaves no trace
      if (o.reader) return api;
      mbuLog.active = api;   // the script's own log, for helpers that note things in it (mbuClaim)
      // For String Theory's New issue with log (#890). Every log on the page, by its script's name, gives this
      // page's session as Markdown; scripts in one userscript (the bundle) share window, a standalone copy
      // fills its own. A log with a history also names its store in the shared 'logHistory' ({ name: prefix }),
      // so its kept sessions can be read on any page, whether or not the script runs there.
      try {
          var me = (typeof GM_info !== 'undefined' && GM_info && GM_info.script && GM_info.script.name) || o.name || o.header || 'script';
          var reg = window.__mbuLogs = window.__mbuLogs || {};
          // open and counts: String Theory's palette opens the window from its Log commands
          reg[me] = { markdown: function () { return buf.length ? markdown() : ''; }, open: function () { open(); }, counts: function () { return { warn: warn, error: error, n: buf.length }; } };
      } catch (e) { /* no window */ }
      if (H && !H.store && o.name) {
          try {
              var known = mbuShared('logHistory') || {};
              if (known[o.name] !== hp) { known[o.name] = hp; mbuShared('logHistory', known); }
          } catch (e) { /* storage blocked */ }
      }
      return api;
  }

  // The kept sessions of every log with a history (#890), from the shared 'logHistory', on any page:
  //   mbuLogHistory() → [{ name, id, date, label, markdown() }], newest first
  // They load from IndexedDB (#1168), so a first call may list few: mbuLogHistoryReady() ends when they have loaded.
  function mbuLogHistoryReady() {
      var known = {};
      try { known = mbuShared('logHistory') || {}; } catch (e) { /* storage blocked */ }
      return Promise.all(Object.keys(known).map(function (n) { return mbuLogStore(known[n]).ready; })).then(function () {}, function () {});
  }
  function mbuLogHistory() {
      var known = {}, out = [];
      try { known = mbuShared('logHistory') || {}; } catch (e) { /* storage blocked */ }
      Object.keys(known).forEach(function (name) {
          var L = mbuLog({ name: name, reader: true, history: { prefix: known[name] } });
          L.sessions().forEach(function (s) {
              var d = s.date, two = function (n) { return String(n).padStart(2, '0'); };
              var when = d ? d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) : s.id;
              out.push({ name: name, id: s.id, date: d, label: when + (s.name ? ' — ' + s.name : ''), markdown: function () { return L.markdownOf(s.id); } });
          });
      });
      return out.sort(function (a, b) { return (b.date || 0) - (a.date || 0); });
  }

  // Dismiss-on-outside-click, with the trailing click SWALLOWED.
  //
  //   var off = mbuDismissOn(popoverEl, close);   // off() to detach early
  //
  // A full-screen modal overlay (position:fixed;inset:0, its window centred) pinned to what the reader sees.
  // In a same-origin frame sized to its page (Mission Control), the frame's viewport is the whole page, so
  // inset:0 centres the window far from the screen. The pin measures the frame against the parent's screen,
  // skips the parent's fixed bars, and follows scroll and resize in both windows until the overlay is removed.
  // It also fixes a theme that makes fixed elements scroll with the page.
  // mbuVisibleRect(): the part of this window the reader sees, { top, left, width, height } in this window's
  // viewport: all of it at the top level, the on-screen part less the parent's fixed bars in such a frame.
  function mbuVisibleRect() {
      var w = document.documentElement.clientWidth, h = window.innerHeight, vt = 0, vl = 0;
      try {
          var fe = window.frameElement;
          if (fe) {
              var fr = fe.getBoundingClientRect(), fw = fe.ownerDocument.defaultView, pd = fe.ownerDocument;
              vt = Math.max(0, -fr.top); vl = Math.max(0, -fr.left);
              h = Math.max(100, Math.min(h - vt, fw.innerHeight - Math.max(0, fr.top)));
              w = Math.max(100, Math.min(w - vl, fw.innerWidth - Math.max(0, fr.left)));
              var x = Math.round((Math.max(0, fr.left) + Math.min(fw.innerWidth, fr.right)) / 2), y0 = Math.max(0, fr.top);
              var cut = 0, hit;
              while (cut < 240 && cut < h - 100) { hit = pd.elementFromPoint(x, y0 + cut); if (!hit || hit === fe) break; cut += 4; }
              vt += cut; h -= cut;
              var cutB = 0;
              while (cutB < 240 && cutB < h - 100) { hit = pd.elementFromPoint(x, y0 + cut + h - 1 - cutB); if (!hit || hit === fe) break; cutB += 4; }
              h -= cutB;
          }
      } catch (e) {}
      return { top: vt, left: vl, width: w, height: h };
  }

  // Where a launcher is drawn, in this window's coordinates. One handed to the page outside (mbuCornerHandOff) shows as its
  // stand-in there, at a height of that dock's own, while the launcher itself sits unseen elsewhere in the frame.
  function mbuLauncherRect(el) {
      try {
          var fe = el.hasAttribute('data-mbu-framed') && window.frameElement, s = fe && fe.ownerDocument.getElementById('mbu-stand-' + el.id);
          if (s) {
              var r = s.getBoundingClientRect(), f = fe.getBoundingClientRect();
              if (r.width) return new window.DOMRect(r.left - f.left - fe.clientLeft, r.top - f.top - fe.clientTop, r.width, r.height);
          }
      } catch (e) { /* the outer page is out of reach */ }
      return el.getBoundingClientRect();
  }
  // Puts a launcher's position:fixed panel above it, right edge on its right edge, within what is on screen; for one shown
  // by the page outside, beside it, as that page's dock is drawn over this frame and would cover the panel. Keeps it there as the window, or the page around this frame, scrolls and resizes. Returns a function that stops that.
  function mbuPlaceByLauncher(panel, launcher) {
      var pw = null, place = function () {
          if (!panel.isConnected) { off(); return; }
          var r = mbuLauncherRect(launcher), v = mbuVisibleRect();
          var W = document.documentElement.clientWidth, H = window.innerHeight;   // right/bottom count from this window's edges, off screen in a page-tall frame
          var beside = launcher.hasAttribute('data-mbu-framed');
          var right = Math.min(Math.max(W - v.left - v.width + 8, beside ? W - r.left + 8 : W - r.right), W - v.left - panel.offsetWidth - 8);
          panel.style.right = Math.round(right) + 'px';
          panel.style.bottom = Math.round(Math.max(H - v.top - v.height + 8, beside ? H - r.bottom : H - r.top + 8)) + 'px';
      };
      var each = function (fn) { [window, pw].forEach(function (w) { if (w) try { w[fn]('scroll', place, { passive: true }); w[fn]('resize', place); } catch (e) { /* the page is gone */ } }); };
      var off = function () { each('removeEventListener'); };
      try { pw = window.frameElement ? window.frameElement.ownerDocument.defaultView : null; } catch (e) { /* cross-origin parent */ }
      place(); each('addEventListener');
      return off;
  }

  function mbuPinOverlay(ov) {
      if (!ov || ov._mbuPin) return;
      var pw = null;
      try { pw = window.frameElement ? window.frameElement.ownerDocument.defaultView : null; } catch (e) { pw = null; }
      var off = function () {
          window.removeEventListener('scroll', pin, true); window.removeEventListener('resize', pin);
          if (pw) { try { pw.removeEventListener('scroll', pin, true); pw.removeEventListener('resize', pin); } catch (e) {} }
      };
      var pin = function () {
          if (!ov.isConnected) { off(); return; }
          try {
              var r = ov.getBoundingClientRect();
              var vr = mbuVisibleRect(), vt = vr.top, vl = vr.left, w = vr.width, h = vr.height;
              if (Math.abs(r.top - vt) <= 1 && Math.abs(r.left - vl) <= 1 && Math.abs(r.height - h) <= 1 && Math.abs(r.width - w) <= 1) return;
              var t0 = parseFloat(ov.style.top) || 0, l0 = parseFloat(ov.style.left) || 0;   // read first: inset resets them
              ov.style.inset = 'auto'; ov.style.top = (t0 - r.top + vt) + 'px'; ov.style.left = (l0 - r.left + vl) + 'px';
              ov.style.width = w + 'px'; ov.style.height = h + 'px';
              // a window capped in vh is capped to the page in a page-tall frame: cap the overlay's children to the pinned height
              for (var i = 0; i < ov.children.length; i++) ov.children[i].style.maxHeight = Math.round(h * 0.9) + 'px';
          } catch (e) {}
      };
      ov._mbuPin = pin;
      pin(); requestAnimationFrame(function () { pin(); setTimeout(pin, 300); });
      window.addEventListener('scroll', pin, { capture: true, passive: true }); window.addEventListener('resize', pin, { passive: true });
      if (pw) { try { pw.addEventListener('scroll', pin, { capture: true, passive: true }); pw.addEventListener('resize', pin, { passive: true }); } catch (e) {} }
      return pin;
  }

  // #305: a popover torn down on mousedown removes what was under the cursor, so
  // the click that follows lands on whatever the page reflowed into that spot and
  // activates it. Tearing down on click instead just moves the problem. So: close
  // on outside mousedown, then eat exactly one click in the capture phase. This is
  // the single most repeated interaction bug in these scripts and it belongs in
  // one place — it is why #563 says interaction is part of the contract.
  //
  // Esc closes too, innermost first: the handler is registered in capture and stops
  // propagation, so a popover inside a modal does not close the modal as well.
  function mbuDismissOn(el, close, opts) {
      opts = opts || {};
      var closed = false;
      var onDown = function (e) {
          if (closed || !el || el.contains(e.target)) return;
          var t = e.target;
          // in the outer page (below): a launcher's stand-in counts as the launcher in this frame it stands for
          var stand = t.closest && t.closest('[data-mbu-stand]');
          if (stand) t = document.getElementById(stand.id.slice(10)) || t;
          if (opts.ignore && t.closest && t.closest(opts.ignore)) return;
          finish();
          // swallow the click this mousedown will produce, once
          var d = e.target.ownerDocument || document;
          var eat = function (ev) { ev.stopPropagation(); ev.preventDefault(); d.removeEventListener('click', eat, true); };
          d.addEventListener('click', eat, true);
          setTimeout(function () { d.removeEventListener('click', eat, true); }, 400);
      };
      // in a same-origin frame shown inside a page (Event Horizon's relationship editor), a click or Esc in the page closes too
      var pd = null;
      try { pd = window.frameElement ? window.frameElement.ownerDocument : null; } catch (e) { pd = null; }
      var onKey = function (e) {
          if (closed || e.key !== 'Escape') return;
          e.stopPropagation();
          finish();
      };
      function finish() {
          if (closed) return;
          closed = true;
          document.removeEventListener('mousedown', onDown, true);
          document.removeEventListener('keydown', onKey, true);
          if (pd) { try { pd.removeEventListener('mousedown', onDown, true); pd.removeEventListener('keydown', onKey, true); } catch (err) { /* the page is gone */ } }
          try { close(); } catch (err) { /* a throwing closer must not leave listeners behind */ }
      }
      document.addEventListener('mousedown', onDown, true);
      document.addEventListener('keydown', onKey, true);
      if (pd) { try { pd.addEventListener('mousedown', onDown, true); pd.addEventListener('keydown', onKey, true); } catch (err) { pd = null; } }
      return finish;
  }

  // Collapse a toolbar to icon-only when its buttons would wrap.
  //
  //   mbuFitToolbar(barEl)            // call on build, and on resize
  //
  // Measured by SUMMING child widths rather than reading scrollWidth or comparing
  // offsetTop: a bar with flex:1 spacers never overflows its own scroll box, so
  // both of those report "fits" right up until it visibly wraps. Art Station
  // learned that the hard way (#234) and it is the only reason this is a helper
  // rather than one CSS rule.
  //
  // opts.gap    inter-item gap in px (default 11)
  // opts.pad    horizontal padding to leave (default 24)
  // opts.spacer selector for flexible spacers, which must not count (default .mbu-sp)
  function mbuFitToolbar(bar, opts) {
      if (!bar) return false;
      opts = opts || {};
      var gap = opts.gap == null ? 11 : opts.gap;
      var pad = opts.pad == null ? 24 : opts.pad;
      var spacer = opts.spacer || '.mbu-sp';
      bar.classList.remove('mbu-compact');            // measure at full labels
      var kids = [].slice.call(bar.children);
      var need = gap * Math.max(0, kids.length - 1);
      for (var i = 0; i < kids.length; i++) {
          if (kids[i].matches && kids[i].matches(spacer)) continue;
          need += kids[i].offsetWidth;
      }
      var compact = need > bar.clientWidth - pad;
      bar.classList.toggle('mbu-compact', compact);
      return compact;
  }

  // Publish the components on a shared namespace. Three reasons, in order:
  //
  //  1. it is the cross-userscript contract #563 is about — another script (or a
  //     future one) gets the standard widgets without copying them, the same way
  //     Mammoth already exposes its field-memory through a documented convention;
  //  2. it makes the components testable from outside, which is the only way to
  //     assert the *behaviour* half of the contract rather than just the markup;
  //  3. it costs nothing when several scripts do it — the definitions are
  //     byte-identical, so first writer wins and the rest are no-ops.
  //
  // Guarded per key, never clobbering: a script that loaded first keeps its copy,
  // and a page that defines an unrelated window.MBU is left alone.
  // Theme recognition. #564: "we don't have to conform to Stylus vars, we could
  // probably use them as a recognition signal to enable our own dark theme."
  //
  // That is the right way round. Reading --background/--text and hoping every
  // derived colour lands somewhere readable is guesswork that fails one token at a
  // time; knowing WHICH theme we are in lets the token set say so outright, and
  // lets us hand the browser the one thing CSS variables cannot express —
  // color-scheme, which is what actually paints a checkbox dark instead of leaving
  // a white (Firefox: black) box on a dark panel.
  //
  // The signal is the rendered page, not a particular userstyle's variable names:
  // whatever painted the body, we measure its luminance. So this works for Stylus,
  // for a browser extension, for MusicBrainz shipping its own dark mode one day,
  // and for a user who just set --background by hand.
  //
  //   · an explicit --mbu-theme (light|dark) always wins — the escape hatch;
  //   · otherwise the page background decides;
  //   · re-checked when stylesheets arrive, because Stylus often lands after us.
  function mbuThemeOf(bg) {
      var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(bg || '');
      if (!m) return null;
      if (m[4] !== undefined && +m[4] < 0.5) return null;      // transparent tells us nothing
      var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      var L = 0.2126 * f(+m[1]) + 0.7152 * f(+m[2]) + 0.0722 * f(+m[3]);
      return L < 0.35 ? 'dark' : 'light';
  }
  // #569 (chaban-mb) — write only when the value actually changes.
  //
  // The DOM does not do this for you. classList.add of a token already present,
  // classList.toggle to the state it is already in, setAttribute with the value it
  // already has: each one re-sets the attribute and dispatches a mutation record.
  // Harmless once; these run from 2Hz heartbeats and from observers that react to
  // each other, and the measured idle cost on the release editor was 66 records a
  // second, of which 93% came from writes that changed nothing (see
  // dev/ui/measure-569-idle-mutations.mjs).
  //
  // Semantically these are exact no-ops: they skip a write ONLY when the value is
  // already the one being written, so nothing that reads the DOM afterwards can
  // tell the difference. That is the whole reason they are safe to sprinkle around
  // a 2Hz loop.
  function mbuCls(el, token, on) {
      if (!el || !el.classList) return;
      if (el.classList.contains(token) !== !!on) el.classList.toggle(token, !!on);
  }
  function mbuAttr(el, name, value) {
      if (!el) return;
      if (value === null || value === undefined || value === false) {
          if (el.hasAttribute(name)) el.removeAttribute(name);
      } else if (el.getAttribute(name) !== String(value)) {
          el.setAttribute(name, String(value));
      }
  }
  // For IDL properties (disabled, title, textContent, style.display …). Reading
  // them is cheap; writing them is not, and textContent in particular replaces
  // every child node.
  //
  // ⚠ textContent is the one to think twice about: its getter concatenates the
  // text of ALL descendants, so on an element with child ELEMENTS the comparison
  // can match while the DOM shape is wrong, and the guard then skips a write that
  // would have flattened it. Only use it where the target holds text and nothing
  // else.
  function mbuProp(obj, prop, value) {
      if (!obj) return;
      if (obj[prop] !== value) obj[prop] = value;
  }

  // #569: the one element mbuTheme resolves --background through. Looked up by id
  // rather than kept in a variable, so the seven scripts of a bundle share ONE
  // probe instead of adding seven, and so it heals itself if anything removes it.
  // It lives in <body>: a permanent stray node under <html>, outside head and
  // body, is the sort of thing another script's document scan trips over.
  function mbuProbe() {
      var p = document.getElementById('mbu-theme-probe');
      if (p) return p;
      if (!document.body) return null;
      p = document.createElement('span');
      p.id = 'mbu-theme-probe';
      p.setAttribute('aria-hidden', 'true');
      p.style.cssText = 'position:absolute;left:-9999px;top:0;width:1px;height:1px;pointer-events:none;background:var(--background)';
      document.body.appendChild(p);
      return p;
  }
  function mbuTheme() {
      var root = document.documentElement;
      try {
          var cs = getComputedStyle(root);
          var forced = (cs.getPropertyValue('--mbu-theme') || '').trim();
          var t = (forced === 'dark' || forced === 'light') ? forced
              : (mbuThemeOf(getComputedStyle(document.body).backgroundColor)
                  || mbuThemeOf(cs.backgroundColor)
                  || mbuThemeOf(cs.getPropertyValue('--mbu-bg'))
                  || 'light');
          if (root.getAttribute('data-mbu-theme') !== t) root.setAttribute('data-mbu-theme', t);
          if (root.hasAttribute('data-mbu-count') && typeof mbuDockHalo === 'function') mbuDockHalo(root);

          // Should we adopt the userstyle's OWN shades, or use our own palette?
          // Only if its --background actually agrees with the theme we detected.
          // A userstyle can paint the page dark with ordinary rules and still leave
          // --background at a light value for its own purposes; taking that on
          // trust hands us a light surface under a correct dark theme, which is
          // indistinguishable from the bug it looks like. Measured, not assumed.
          var seed = null;
          var raw = (cs.getPropertyValue('--background') || '').trim();
          if (raw) {
              // Resolved through a real element, because --background may itself be
              // a var(), a named colour, or anything else CSS accepts.
              //
              // #569 (chaban-mb): this used to CREATE and REMOVE that element on
              // every call, as a direct child of <html>. mbuTheme re-runs whenever
              // the root or body class changes, Mammoth watches the whole document
              // for childList changes and reacts by toggling classes on <html>, and
              // those class changes wake mbuTheme again — a self-feeding loop,
              // measured at 12 root-node mutations a second on an idle page, which
              // is what makes DevTools blink.
              //
              // One element, created once and left in place, breaks it: the value
              // is still resolved LIVE on every call (a cached reading would freeze
              // the theme at whatever it was before Stylus injected, which is the
              // bug this whole function exists to avoid) but nothing is added to or
              // removed from the DOM to read it.
              var probe = mbuProbe();
              var got = null;
              if (probe) {
                  got = mbuThemeOf(getComputedStyle(probe).backgroundColor);
              } else {
                  // No <body> yet — document-start. Fall back to the transient
                  // element for these first one or two calls; the idle loop this
                  // avoids cannot exist before the page has a body anyway.
                  var tmp = document.createElement('span');
                  tmp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;background:var(--background)';
                  document.documentElement.appendChild(tmp);
                  got = mbuThemeOf(getComputedStyle(tmp).backgroundColor);
                  tmp.remove();
              }
              if (got === t) seed = 'theme';
          }
          // guarded: setAttribute dispatches a mutation record even when the value
          // is unchanged, and this runs several times a second
          if (seed) { if (root.getAttribute('data-mbu-seed') !== seed) root.setAttribute('data-mbu-seed', seed); }
          else if (root.hasAttribute('data-mbu-seed')) root.removeAttribute('data-mbu-seed');
          return t;
      } catch (e) { return 'light'; }
  }
  // A document-start script runs before the document is parsed: documentElement can
  // still be null, and <head> and <body> don't exist. Observing a null root threw, the
  // catch below swallowed it, and nothing (the watches, the re-checks) was ever set up,
  // so such a script never read the theme at all (#625). It starts on the parsed page.
  function mbuThemeStart() { try {
      mbuTheme();
      // One watcher for the page: every script carries this block, and each copy ran the
      // same reads on every change. The first copy sets the attribute and watches; the
      // others read the attributes it writes.
      var _mbuRoot = document.documentElement;
      if (_mbuRoot.hasAttribute('data-mbu-theme-watch')) return;
      _mbuRoot.setAttribute('data-mbu-theme-watch', '');
      // Stylus and friends inject after us often enough that a one-shot read is
      // wrong about half the time. Watch for stylesheets ARRIVING — head childList
      // plus the root's own attributes — and never the whole subtree: this runs on
      // the release editor, where a subtree observer calling getComputedStyle is a
      // layout thrash on every keystroke.
      var _mbuThemeT = 0;
      var _mbuThemeSoon = function () {
          clearTimeout(_mbuThemeT);
          // #1095: read in the next frame, where the browser recalculates style anyway; from a bare timer
          // getComputedStyle recalculated the whole release editor on its own, about 90 ms a call
          _mbuThemeT = setTimeout(function () { requestAnimationFrame(mbuTheme); }, 150);
      };
      // In <head> only a stylesheet can change the theme: a <style> or <link> added or
      // removed, or a <style>'s text rewritten. The scripts and tags pages add there all
      // the time woke this and cost a full read of the page's styles each.
      var _mbuSheet = function (n) { return !!n && (n.nodeName === 'STYLE' || n.nodeName === 'LINK'); };
      var _mbuThemeRec = function (r) {
          if (r.type === 'attributes') return true;
          if (r.type === 'characterData') return _mbuSheet(r.target.parentNode);
          if (_mbuSheet(r.target)) return true;
          for (var i = 0; i < r.addedNodes.length; i++) if (_mbuSheet(r.addedNodes[i])) return true;
          for (var j = 0; j < r.removedNodes.length; j++) if (_mbuSheet(r.removedNodes[j])) return true;
          return false;
      };
      var _mbuThemeObs = new MutationObserver(function (recs) { if (recs.some(_mbuThemeRec)) _mbuThemeSoon(); });
      _mbuThemeObs.observe(document.documentElement, { attributeFilter: ['style', 'class'] });
      // ⚠ #569: characterData, not just childList. Until the idle thrash was fixed
      // this function ran several times a second whether or not anything had
      // changed — Apollo re-added a body class at 2Hz, which woke this observer,
      // which is how a theme change was ever noticed. That accidental polling was
      // LOAD-BEARING: with the thrash gone and only head-childList watched, a
      // userstyle that REWRITES ITSELF (Stylus editing it live, or one switching
      // palette) adds and removes no nodes, so nothing woke us and the theme went
      // stale. Caught by verify-569-theme-still-tracks.mjs, which passes on the
      // pre-fix build and failed on the first version of this one.
      if (document.head) _mbuThemeObs.observe(document.head, { childList: true, subtree: true, characterData: true });
      if (document.body) _mbuThemeObs.observe(document.body, { attributeFilter: ['style', 'class'] });
      // …and the case that produces no DOM mutation at all: the OS flipping to dark
      // under a userstyle with a prefers-color-scheme query. Nothing above can see
      // that, and nothing did before either — it was simply never noticed while the
      // page was re-checking itself several times a second.
      try {
          var _mbuMq = matchMedia('(prefers-color-scheme: dark)');
          if (_mbuMq.addEventListener) _mbuMq.addEventListener('change', _mbuThemeSoon);
          else if (_mbuMq.addListener) _mbuMq.addListener(_mbuThemeSoon);
      } catch (e) {}
      setTimeout(function () { requestAnimationFrame(mbuTheme); }, 400);
      setTimeout(function () { requestAnimationFrame(mbuTheme); }, 2000);
  } catch (e) { /* no observer, no theme switching — the light defaults still apply */ } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mbuThemeStart, { once: true });
  else mbuThemeStart();

  try {
      var _mbuNs = (typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);
      if (!_mbuNs.MBU) _mbuNs.MBU = {};
      if (!_mbuNs.MBU.theme) _mbuNs.MBU.theme = mbuTheme;
      if (!_mbuNs.MBU.helpHref) _mbuNs.MBU.helpHref = mbuHelpHref;
      if (!_mbuNs.MBU.helpHtml) _mbuNs.MBU.helpHtml = mbuHelpHtml;
      if (!_mbuNs.MBU.helpEl) _mbuNs.MBU.helpEl = mbuHelpEl;
      if (!_mbuNs.MBU.toast) _mbuNs.MBU.toast = mbuToast;
      if (!_mbuNs.MBU.cfgHeader) _mbuNs.MBU.cfgHeader = mbuCfgHeader;
      if (!_mbuNs.MBU.dismissOn) _mbuNs.MBU.dismissOn = mbuDismissOn;
      if (!_mbuNs.MBU.fitToolbar) _mbuNs.MBU.fitToolbar = mbuFitToolbar;
      if (!_mbuNs.MBU.tip) _mbuNs.MBU.tip = mbuTip;
  } catch (e) { /* a locked-down page must not stop the script loading */ }

  // Tooltips: our own, never the browser's title (dev/ui/tooltip.mjs, STANDARDS → Standard 14).
  function mbuTipV() { return 13; }
  function mbuTipCssText() { return "#mbu-tip{position:fixed;left:0;top:0;z-index:var(--mbu-z-tip,2147483647);box-sizing:border-box;max-width:min(330px,calc(100vw - 16px));padding:7px 11px 8px;background:var(--mbu-bg,#fff);color:var(--mbu-text,#222);border:1px solid var(--mbu-border,#cfc6e6);border-radius:9px;box-shadow:0 6px 24px rgba(40,20,80,.2),0 1px 3px rgba(40,20,80,.12);font:12.5px/1.45 var(--mbu-font,-apple-system,Segoe UI,Roboto,Arial,sans-serif);text-align:left;white-space:normal;overflow-wrap:break-word;letter-spacing:normal;text-transform:none;pointer-events:none;visibility:hidden;opacity:0;transform:translateY(-3px);transition:opacity .12s ease,transform .12s ease,visibility 0s linear .12s}#mbu-tip.mbu-tip-up{transform:translateY(3px)}#mbu-tip.mbu-tip-on{visibility:visible;opacity:1;transform:none;transition:opacity .12s ease,transform .12s ease}#mbu-tip.mbu-tip-act.mbu-tip-on{pointer-events:auto}#mbu-tip.mbu-tip-wide{max-width:min(460px,calc(100vw - 16px))}#mbu-tip:has(.mbu-tip-dl){max-width:min(480px,calc(100vw - 16px))}#mbu-tip::before{content:\"\";position:absolute;left:calc(var(--mbu-tip-ax,50%) - 5px);top:-5px;width:8px;height:8px;background:inherit;border:1px solid var(--mbu-border,#cfc6e6);border-right:0;border-bottom:0;transform:rotate(45deg)}#mbu-tip.mbu-tip-up::before{top:auto;bottom:-5px;border:1px solid var(--mbu-border,#cfc6e6);border-left:0;border-top:0}#mbu-tip.mbu-tip-card:not(.mbu-tip-up)::before{background:var(--mbu-bg-raised,#faf9fe)}#mbu-tip:is(.mbu-tip-l,.mbu-tip-r){transform:none}#mbu-tip.mbu-tip-l::before{left:auto;right:-5px;top:calc(var(--mbu-tip-ay,50%) - 5px);border:1px solid var(--mbu-border,#cfc6e6);border-left:0;border-bottom:0}#mbu-tip.mbu-tip-r::before{left:-5px;top:calc(var(--mbu-tip-ay,50%) - 5px);border:1px solid var(--mbu-border,#cfc6e6);border-right:0;border-top:0}#mbu-tip .mbu-tip-lead{font-weight:600;color:var(--mbu-text,#222)}#mbu-tip .mbu-tip-p{margin:0;color:var(--mbu-text-dim,#555)}#mbu-tip .mbu-tip-lead+*,#mbu-tip .mbu-tip-p+*,#mbu-tip .mbu-tip-ul+*,#mbu-tip .mbu-tip-rows+*{margin-top:5px}#mbu-tip>.mbu-tip-p:first-child:last-child{color:var(--mbu-text,#222)}#mbu-tip .mbu-tip-warn{color:var(--mbu-warn,#a05a00)}#mbu-tip .mbu-tip-rows{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 8px;align-items:start;color:var(--mbu-text-dim,#555)}#mbu-tip .mbu-tip-rows>.mbu-tip-kk,#mbu-tip .mbu-tip-rows>.mbu-tip-dl{min-height:18px}#mbu-tip .mbu-tip-rows>.mbu-tip-k{line-height:18px}#mbu-tip .mbu-tip-rows>:nth-child(odd){justify-self:start}#mbu-tip .mbu-tip-rows>.mbu-tip-span{grid-column:2;justify-self:stretch;margin:-2px 0 0}#mbu-tip .mbu-tip-k{display:inline-block;padding:0;border:0;background:none;color:var(--mbu-text-weak,#888);font:600 11.5px/1.5 var(--mbu-font,-apple-system,Segoe UI,Roboto,Arial,sans-serif);white-space:nowrap}#mbu-tip .mbu-tip-kk{display:inline-flex;align-items:center;gap:3px;color:var(--mbu-accent-text,#5f3ec0);white-space:nowrap}#mbu-tip .mbu-tip-dl{display:inline-flex;align-items:center;gap:6px;font-weight:600;color:var(--mbu-text,#222);white-space:nowrap}#mbu-tip .mbu-tip-dl i{flex:none;width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.22)}#mbu-tip .mbu-tip-on{color:var(--mbu-accent-text,#5f3ec0)}#mbu-tip .mbu-tip-dl.mbu-tip-on::after{content:\"◂\";margin-left:-2px;font-size:11px}#mbu-tip .mbu-tip-off{opacity:.45}#mbu-tip .mbu-tip-sym{letter-spacing:.2px}#mbu-tip .mbu-tip-mouse{display:block;flex:none;position:relative}#mbu-tip .mbu-tip-mouse rect[fill=none],#mbu-tip .mbu-tip-mouse path[stroke]{stroke:var(--mbu-text-weak,#888);stroke-width:1}#mbu-tip .mbu-tip-kx{font:600 10px/1 var(--mbu-font,-apple-system,Segoe UI,Roboto,Arial,sans-serif);color:var(--mbu-text-weak,#888)}#mbu-tip .mbu-tip-kq{font:600 11.5px/1 var(--mbu-font,-apple-system,Segoe UI,Roboto,Arial,sans-serif);color:var(--mbu-text-weak,#888)}#mbu-tip .mbu-tip-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}#mbu-tip .mbu-tip-o{display:inline-block;padding:0 7px;border-radius:999px;background:var(--mbu-accent-soft,#ece4ff);color:var(--mbu-accent-text,#5f3ec0);font:600 11px/1.6 var(--mbu-font,-apple-system,Segoe UI,Roboto,Arial,sans-serif);white-space:nowrap}#mbu-tip .mbu-tip-ul{margin:0;padding:0 0 0 15px;color:var(--mbu-text-dim,#555)}#mbu-tip .mbu-tip-ul li{margin:1px 0;padding:0}#mbu-tip code{font:11.5px var(--mbu-font-mono,ui-monospace,Consolas,monospace);padding:0 4px;border-radius:4px;background:var(--mbu-bg-sunken,#f4f2f9)}#mbu-tip b{font-weight:600;color:var(--mbu-text,#222)}#mbu-tip a{color:var(--mbu-accent-text,#5f3ec0)}#mbu-tip.mbu-tip-card{padding:0;width:380px;max-width:min(380px,calc(100vw - 16px));overflow:visible}#mbu-tip .mbu-tip-ch{display:flex;align-items:center;gap:8px;padding:8px 11px;border-bottom:1px solid var(--mbu-border-soft,#e2dcef);background:var(--mbu-bg-raised,#faf9fe);border-radius:9px 9px 0 0}#mbu-tip .mbu-tip-ca{margin-left:auto;font-size:11px;color:var(--mbu-text-weak,#999);white-space:nowrap}#mbu-tip .mbu-tip-cb{padding:8px 11px;display:flex;flex-direction:column;gap:6px}#mbu-tip .mbu-tip-cf{display:flex;gap:10px;padding:6px 11px;border-top:1px solid var(--mbu-border-soft,#e2dcef);font-size:11px;color:var(--mbu-text-weak,#999)}#mbu-tip .mbu-tip-cf>:last-child:not(:first-child){margin-left:auto}@media (prefers-reduced-motion:reduce){#mbu-tip,#mbu-tip.mbu-tip-on{transition:none;transform:none}}"; }
  function mbuTipRoots() { return ".mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu"; }
  function mbuTipEsc(s) {
      return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
          return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
      });
  }
  function mbuTipLabel(line) {
      var m = /^([^\s:.,;!?()][^:.,;!?()]{0,40}?): (\S[\s\S]*)$/.exec(line);
      if (!m || m[1].split(/\s+/).length > 3 || /https?$/i.test(m[1])) return null;
      return { label: m[1], text: m[2], key: mbuTipIsKey(m[1]) };
  }
  function mbuTipIsKey(label) {
      return /click|drag|wheel|scroll|hover|double|press|paste|\bkey\b|^(esc|escape|enter|return|tab|space|ctrl|shift|alt|cmd|meta|del|delete|backspace|f\d{1,2})\b|\+|^[↑↓←→]/i.test(label);
  }
  function mbuTipInline(s) {
      return mbuTipEsc(s)
          .replace(/`([^`]+)`/g, '<code>$1</code>')
          .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
          .replace(/\(((?:(?:Ctrl|Alt|Shift|Cmd|Meta)\+)+[^\s()]+)\)/g, function (m, k) { return mbuTipKbd(k); })
          .replace(/\s\((Esc|Enter|Space|Tab|[A-Z0-9]|[↑↓←→])\)(?=$|[\s.,;])/g, ' <kbd class="mbu-tip-k">$1</kbd>');
  }
  function mbuTipCap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function mbuTipMod(k) { return { ctrl: 'C', alt: 'A', shift: '⇧', cmd: '⌘', meta: '⌘' }[String(k).toLowerCase()] || k; }
  function mbuTipKbd(combo) {
      var parts = String(combo).split(/\s*\+\s*/);
      var key = parts.pop();
      return '<kbd class="mbu-tip-k mbu-tip-sym"><span class="mbu-tip-sr">' + mbuTipEsc(combo) + '</span><span aria-hidden="true">'
          + parts.concat('').map(mbuTipMod).join('+') + mbuTipEsc(key.length === 1 ? key.toUpperCase() : mbuTipCap(key)) + '</span></kbd>';
  }
  function mbuTipKey(label) {
      // two ways to do the same, "Middle-click / Alt+click" or "Click or hover": each drawn, a grey slash between
      var alts = String(label).split(/\s+(?:\/|or)\s+/i);
      if (alts.length > 1) return '<span class="mbu-tip-kk">' + alts.map(mbuTipKey).join('<span class="mbu-tip-kx">/</span>') + '</span>';
      // a mouse action with where or how it goes, "Click the status", "Click again": the mouse, then the words
      var q = /^((?:(?:ctrl|alt|shift|cmd|meta)\s*[+-]\s*)*(?:left|right|middle|double)?[- ]?(?:click|drag|wheel|scroll))\s+([^+/]+)$/i.exec(String(label).trim());
      if (q) return '<span class="mbu-tip-kk">' + mbuTipKey(q[1]) + '<span class="mbu-tip-kq">' + mbuTipEsc(q[2]) + '</span></span>';
      // two mouse actions at once, "Right-click + wheel": each drawn, a grey plus between
      var both = /^(.*?(?:click|drag|wheel|scroll))\s+\+\s+(.+)$/i.exec(String(label).trim());
      if (both) return '<span class="mbu-tip-kk">' + mbuTipKey(both[1]) + '<span class="mbu-tip-kx">+</span>' + mbuTipKey(both[2]) + '</span>';
      var m = /^((?:(?:ctrl|alt|shift|cmd|meta)\s*[+-]\s*)*)(left|right|middle|double)?[- ]?(click|drag|wheel|scroll)$/i.exec(String(label).trim());
      if (!m) return /^(?:(?:ctrl|alt|shift|cmd|meta)\s*\+\s*)+\S/i.test(label) ? mbuTipKbd(label) : '<span class="mbu-tip-k">' + mbuTipEsc(mbuTipCap(label)) + '</span>';
      var mods = m[1] ? m[1].split(/\s*[+-]\s*/).filter(Boolean) : [];
      var btn = (m[2] || '').toLowerCase(), act = m[3].toLowerCase();
      var wheel = btn === 'middle' || act === 'wheel' || act === 'scroll';
      // the wheel a filled strip down the middle, as bold as a filled button (a thin wheel vanished at 10px)
      var fill = wheel ? 'M4 1.4h4V7H4z' : btn === 'right' ? 'M6 1C8.8 1 11 3.2 11 6v1H6z' : 'M6 1C3.2 1 1 3.2 1 6v1h5z';
      var svg = '<svg class="mbu-tip-mouse" viewBox="0 0 12 16" width="10" height="13" aria-hidden="true">'
          + '<path d="' + fill + '" fill="currentColor"/>'
          + '<rect x="1" y="1" width="10" height="14" rx="5" fill="none" stroke="currentColor" stroke-width="1.3"/>'
          + '<path d="M1 7h10' + (wheel ? '' : 'M6 1v6') + '" stroke="currentColor" stroke-width="1.1"/>'        + '</svg>';
      var extra = btn === 'double' ? '×2' : act === 'drag' ? 'drag' : (act === 'wheel' || act === 'scroll') ? '↕' : '';
      return '<span class="mbu-tip-kk"><span class="mbu-tip-sr">' + mbuTipEsc(mbuTipCap(label)) + '</span>'
          + (mods.length ? '<kbd class="mbu-tip-k mbu-tip-sym" aria-hidden="true">' + mods.map(mbuTipMod).join('+') + '</kbd>' : '')
          + svg + (extra ? '<span class="mbu-tip-kx" aria-hidden="true">' + extra + '</span>' : '') + '</span>';
  }
  function mbuTipText(src) {
      var raw = String(src == null ? '' : src).replace(/\r/g, '').replace(/^\s+|\s+$/g, '');
      if (!raw) return '';
      var lines = [];
      // the shapes the old title texts took, read as the rows they mean:
      //   "… — click to open it"              → "…" + "Click: open it"
      //   "… (right-click: guess case all)"   → "…" + "Right-click: guess case all"
      //   "Ctrl-click", "Alt-click"           → "Ctrl+click", "Alt+click"
      raw = raw.replace(/\b(Ctrl|Alt|Shift|Cmd)-(click|drag)/gi, '$1+$2')
          .replace(/\s*\(((?:(?:right|middle|double|ctrl|alt|shift|cmd)[-+ ]?)+click|(?:ctrl|alt|shift|cmd)\+\w+):\s*([^()\n]+)\)(?=\s*(?:$|\n))/gim, function (m, k, t) { return '\n' + mbuTipCap(k) + ': ' + t; })
          .replace(/\s+[—–-]\s+((?:(?:right|middle|double|ctrl|alt|shift)[-+ ]?)?click) to ([^\n·]+)/gi, function (m, k, t) { return '\n' + mbuTipCap(k) + ': ' + t; })
          .replace(/[.;]\s+((?:right|middle|double|ctrl|alt|shift)[-+ ]?click|click) to ([^\n·.]+)\.?(?=\s*(?:$|\n))/gi, function (m, k, t) { return '\n' + mbuTipCap(k) + ': ' + t; });
      raw.split('\n').forEach(function (line) {
          line = line.replace(/\s+$/, '');
          // ' · Label: ' starts a new line; so does '. Label: ' once the line itself opened with a label
          var parts = line.split(/\s+·\s+/), out = [parts[0]];
          for (var i = 1; i < parts.length; i++) {
              if (mbuTipLabel(parts[i])) out.push(parts[i]); else out[out.length - 1] += ' · ' + parts[i];
          }
          out.forEach(function (seg) {
              if (!mbuTipLabel(seg)) { lines.push(seg); return; }
              var bits = seg.split(/(?<=\.)\s+(?=[A-Z][\w+-]*(?:\s[\w+-]+)?:\s)/);
              bits.forEach(function (b) { lines.push(b); });
          });
      });
      // blocks: lead / paragraph / rows / bullets
      var blocks = [], rowRun = [];
      var flushRows = function () {
          if (!rowRun.length) return;
          var keyed = rowRun.filter(function (r) { return r.key; }).length;
          if (rowRun.length >= 2 || keyed || rowRun[0].dot) blocks.push({ t: 'rows', rows: rowRun });
          else blocks.push({ t: 'p', s: rowRun[0].line });
          rowRun = [];
      };
      lines.forEach(function (line, n) {
          if (!line.trim()) { flushRows(); return; }
          var b = /^\s*[-•]\s+(.*)$/.exec(line);
          if (b) {
              flushRows();
              var last = blocks[blocks.length - 1];
              if (last && last.t === 'ul') last.items.push(b[1]); else blocks.push({ t: 'ul', items: [b[1]] });
              return;
          }
          // a level row, "{#2f6fd6} Exact: …": a dot in the colour before the label; "{#… on}" marks the
          // chosen level, "{#… off}" dims one past it (a cutoff's table)
          var lv = /^\{(#[0-9a-f]{3,8})(?: (on|off))?\}\s*(\S[\s\S]*)$/i.exec(line);
          if (lv) {
              var ll = mbuTipLabel(lv[3]) || { label: lv[3], text: '' };
              rowRun.push({ label: ll.label, text: ll.text, dot: lv[1], st: lv[2] ? lv[2].toLowerCase() : '', line: line });
              return;
          }
          var l = mbuTipLabel(line);
          // the first line is a row only as a key or when a label follows: alone, "Release group: when…" is a sentence
          if (l && (l.key || blocks.length || rowRun.length || (lines[n + 1] && mbuTipLabel(lines[n + 1])))) { l.line = line; rowRun.push(l); return; }
          flushRows();
          blocks.push({ t: 'p', s: line });
      });
      flushRows();
      // one long paragraph: its first sentence becomes the lead
      if (blocks.length === 1 && blocks[0].t === 'p' && blocks[0].s.length > 110) {
          var m = /^(.{12,110}?[.!?])\s+(?=[A-Z(“"'])([\s\S]+)$/.exec(blocks[0].s);
          if (m) blocks = [{ t: 'p', s: m[1].replace(/\.$/, '') }, { t: 'p', s: m[2] }];
      }
      var lead = blocks.length > 1 && blocks[0].t === 'p';
      var rowsHtml = function (bl) {
          return bl.rows.map(function (r) {
              if (r.dot) {
                  var c = r.st ? ' mbu-tip-' + r.st : '';
                  return '<span class="mbu-tip-dl' + c + '"><i style="background:' + r.dot + '"></i>' + mbuTipEsc(mbuTipCap(r.label)) + '</span>'
                      + '<span class="mbu-tip-dt' + c + '">' + mbuTipInline(r.text) + '</span>';
              }
              return (r.key ? mbuTipKey(r.label) : '<span class="mbu-tip-o">' + mbuTipEsc(mbuTipCap(r.label)) + '</span>') + '<span>' + mbuTipInline(r.text) + '</span>';
          }).join('');
      };
      var html = function (bl, i, span) {
          var sp = span ? ' mbu-tip-span' : '';
          if (bl.t === 'ul') return '<ul class="mbu-tip-ul' + sp + '">' + bl.items.map(function (x) { return '<li>' + mbuTipInline(x) + '</li>'; }).join('') + '</ul>';
          if (bl.t === 'rows') return span ? rowsHtml(bl) : '<div class="mbu-tip-rows">' + rowsHtml(bl) + '</div>';
          var warn = /^⚠/.test(bl.s);
          return '<div class="' + (lead && i === 0 ? 'mbu-tip-lead' : 'mbu-tip-p') + (warn ? ' mbu-tip-warn' : '') + sp + '">' + mbuTipInline(bl.s) + '</div>';
      };
      // rows with a note between them stay one grid, the note under the row before it, so their labels line up
      var first = -1, last = -1;
      blocks.forEach(function (bl, i) { if (bl.t === 'rows') { if (first < 0) first = i; last = i; } });
      var out = '';
      for (var i = 0; i < blocks.length; i++) {
          if (i === first && last > first) {
              out += '<div class="mbu-tip-rows">';
              for (; i <= last; i++) out += html(blocks[i], i, true);
              out += '</div>';
              i = last;
          } else out += html(blocks[i], i, false);
      }
      return out;
  }
  function mbuTipCard(o) {
      o = o || {};
      var h = '';
      if (o.head || o.title || o.aside) {
          h += '<div class="mbu-tip-ch">' + (o.head || '') + (o.title ? '<b>' + mbuTipEsc(o.title) + '</b>' : '')
              + (o.aside ? '<span class="mbu-tip-ca">' + mbuTipEsc(o.aside) + '</span>' : '') + '</div>';
      }
      if (o.body) h += '<div class="mbu-tip-cb">' + o.body + '</div>';
      if (o.foot || o.footAside) h += '<div class="mbu-tip-cf"><span>' + (o.foot || '') + '</span>' + (o.footAside ? '<span>' + o.footAside + '</span>' : '') + '</div>';
      return h;
  }
  function mbuTipS() {
      return mbuTipS.s || (mbuTipS.s = {
          me: Math.random().toString(36).slice(2, 10), lead: false, els: typeof WeakMap === 'function' ? new WeakMap() : null, prov: [],
          cur: null, curOpts: null, pend: null, showT: 0, hideT: 0, liveT: 0, warm: 0, quiet: null, tab: false, mx: -1, my: -1, obs: null,
      });
  }
  function mbuTip(el, content, opts) {
      if (!el) return el;
      var _mbuTip = mbuTipS();
      mbuTipStart();
      opts = opts || {};
      if (typeof content === 'function') {
          if (_mbuTip.els) _mbuTip.els.set(el, { fn: content, opts: opts });
          el.setAttribute('data-mbu-tip-own', '');
          el.removeAttribute('title');
          return el;
      }
      if (content == null || content === '') el.removeAttribute('data-tip'); else el.setAttribute('data-tip', String(content));
      if (opts.place) el.setAttribute('data-tip-place', opts.place);
      if (opts.wide) el.setAttribute('data-tip-wide', '');
      el.removeAttribute('title');
      if (_mbuTip.cur === el) mbuTipRender();
      return el;
  }
  function mbuTipOn(selector, fn, opts) {
      mbuTipS().prov.push({ sel: selector, fn: fn, opts: opts || {} });
      mbuTipStart();
  }
  function mbuTipShowFor(el, content, opts) {
      if (!el || content == null || content === '') { mbuTipHide(true); return; }
      mbuTipStart();
      var o = opts || {};
      var fn = typeof content === 'function' ? content : function () { return content; };
      var S = mbuTipS();
      if (S.cur === el) { S.curOpts.fn = fn; if (!mbuTipRender()) mbuTipHide(true); return; }
      mbuTipShow({ el: el, fn: fn, opts: o });
  }
  function mbuTipHtml(s) {
      if (mbuTipHtml.tt === undefined) {
          mbuTipHtml.tt = null;
          try {
              var tt = (typeof window !== 'undefined' && window.trustedTypes) || null;
              if (tt && tt.createPolicy) mbuTipHtml.tt = tt.createPolicy('mbu-tip-' + Math.random().toString(36).slice(2, 8), { createHTML: function (x) { return x; } });
          } catch (e) { /* the page allows no new policy: plain strings */ }
      }
      return mbuTipHtml.tt ? mbuTipHtml.tt.createHTML(String(s)) : String(s);
  }
  function mbuTipCss() {
      var s = document.getElementById('mbu-tip-css');
      if (s && +s.getAttribute('data-v') >= mbuTipV()) return;
      if (!s) { s = document.createElement('style'); s.id = 'mbu-tip-css'; (document.head || document.documentElement).appendChild(s); }
      s.setAttribute('data-v', String(mbuTipV()));
      s.textContent = mbuTipCssText();
  }
  function mbuTipEl() {
      var t = document.getElementById('mbu-tip');
      if (!t) {
          t = document.createElement('div');
          t.id = 'mbu-tip';
          t.setAttribute('role', 'tooltip');
      }
      // Falcon's panel, Group Therapy's menus and others sit at the top z-index too; at an equal one
      // the later element is drawn over, so the tip moves to the end of the page when it is not there
      // (majkinetor, with a screenshot: Falcon's panel over a tip). It hangs on <html>, not <body>:
      // Event Horizon isolates <body>, which kept a tip there under the dock's icons (#847)
      var host = document.documentElement;
      if (t.parentNode !== host || host.lastElementChild !== t) host.appendChild(t);
      return t;
  }
  function mbuTipFind(node) {
      var target = node && (node.nodeType === 1 ? node : node.parentElement);
      if (target && target.closest('[data-mbu-foreign]')) return null;
      var _mbuTip = mbuTipS();
      var tip = document.getElementById('mbu-tip');
      for (var el = node && node.nodeType === 1 ? node : node && node.parentElement; el && el !== document.documentElement; el = el.parentElement) {
          if (el === tip) return null;
          var reg = _mbuTip.els && _mbuTip.els.get(el);
          if (reg) return { el: el, fn: reg.fn, opts: reg.opts };
          for (var i = 0; i < _mbuTip.prov.length; i++) {
              var p = _mbuTip.prov[i];
              try { if (el.matches(p.sel)) return { el: el, fn: p.fn, opts: p.opts }; } catch (e) { /* a bad selector matches nothing */ }
          }
          if (!_mbuTip.lead) continue;
          if (el.hasAttribute('data-mbu-tip-own')) return null;   // another copy's rich tip
          if (el.hasAttribute('data-tip')) return { el: el, opts: { place: el.getAttribute('data-tip-place'), wide: el.hasAttribute('data-tip-wide') } };
          // an <option> keeps its title: the browser draws a dropdown's list, where no page tooltip reaches
          if (el.hasAttribute('title') && el.getAttribute('title') && el.namespaceURI === 'http://www.w3.org/1999/xhtml' && !/^(OPTION|OPTGROUP)$/.test(el.tagName)) {
              var root = null;
              try { root = el.closest(mbuTipRoots()); } catch (e) { /* no roots */ }
              if (root) {
                  el.setAttribute('data-tip', el.getAttribute('title'));
                  el.removeAttribute('title');
                  return { el: el, opts: {} };
              }
          }
      }
      return null;
  }
  function mbuTipRender() {
      var _mbuTip = mbuTipS();
      var a = _mbuTip.cur, o = _mbuTip.curOpts || {}, t = mbuTipEl(), c;
      if (!a) return false;
      if (o.fn) {
          try { c = o.fn(a); } catch (e) { c = null; }
          if (c == null || c === '') return false;
          if (typeof c === 'string') t.innerHTML = mbuTipHtml(c);
          else { t.textContent = ''; t.appendChild(c); }
      } else {
          var s = a.getAttribute('data-tip');
          if (!s) return false;
          var h = mbuTipText(s);
          t.innerHTML = mbuTipHtml(h);
          // an element with nothing to read of its own is named by its tip
          if (!a.getAttribute('aria-label') && !/[\p{L}\p{N}]/u.test(a.textContent || '') && !a.querySelector('img[alt]:not([alt=""])')) {
              a.setAttribute('aria-label', s.split('\n')[0]);
          }
      }
      // a render of the open tip (its text changed) keeps it shown
      var on = t.classList.contains('mbu-tip-on') && t.getAttribute('data-owner') === _mbuTip.me;
      t.className = 'mbu-ui' + (o.card ? ' mbu-tip-card' : '') + (o.interactive ? ' mbu-tip-act' : '') + (o.wide ? ' mbu-tip-wide' : '') + (on ? ' mbu-tip-on' : '');
      t.setAttribute('data-owner', _mbuTip.me);
      mbuTipPlace(t, a, o.place);
      return true;
  }
  function mbuTipPlace(t, a, place) {
      var _mbuTip = mbuTipS();
      var r = typeof mbuLauncherRect === 'function' ? mbuLauncherRect(a) : a.getBoundingClientRect();   // eslint-disable-line no-undef -- only the ST-UI block has it
      if (!r.width && !r.height && a.firstElementChild) r = a.firstElementChild.getBoundingClientRect();
      t.style.left = '0px'; t.style.top = '0px';
      var w = t.offsetWidth, h = t.offsetHeight, vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight, gap = 8, m = 6;
      // in a frame as tall as its page (Event Horizon's relationship editor) the window runs past the screen:
      // the tip keeps to the frame's part on screen. vx/vy: that part's left and top edges, vw/vh its right and bottom
      var vx = 0, vy = 0, fe = null;
      try { fe = window.frameElement; } catch (e) { /* cross-origin parent */ }
      if (fe && typeof mbuVisibleRect === 'function') { var vr = mbuVisibleRect(); vx = vr.left; vy = vr.top; vw = vr.left + vr.width; vh = vr.top + vr.height; }   // eslint-disable-line no-undef -- only the ST-UI block has it
      t.classList.remove('mbu-tip-l', 'mbu-tip-r');
      // beside it, for an element whose own popup opens above or below (a volume slider): the other side when one has no room, else above or below
      if (place === 'left' || place === 'right') {
          var fitL = r.left - gap - w >= vx + m, fitR = r.right + gap + w <= vw - m;
          var side = place === 'left' ? (fitL ? 'l' : fitR ? 'r' : '') : (fitR ? 'r' : fitL ? 'l' : '');
          if (side) {
              var cy = r.top + r.height / 2, y = Math.max(vy + m, Math.min(vh - h - m, Math.round(cy - h / 2)));
              t.style.left = Math.round(side === 'l' ? r.left - gap - w : r.right + gap) + 'px';
              t.style.top = y + 'px';
              t.style.setProperty('--mbu-tip-ay', Math.max(12, Math.min(h - 12, Math.round(cy - y))) + 'px');
              t.classList.remove('mbu-tip-up');
              t.classList.add('mbu-tip-' + side);
              return;
          }
      }
      var below = place !== 'above';
      if (below && r.bottom + gap + h > vh - m && r.top - gap - h >= vy + m) below = false;
      else if (!below && r.top - gap - h < vy + m && r.bottom + gap + h <= vh - m) below = true;
      var top = below ? r.bottom + gap : r.top - gap - h;
      // a wide element (a row, a long field): the arrow points where the pointer is
      var cx = r.left + r.width / 2;
      if (r.width > 220 && _mbuTip.mx >= r.left && _mbuTip.mx <= r.right) cx = _mbuTip.mx;
      var left = Math.max(vx + m, Math.min(vw - w - m, Math.round(cx - w / 2)));
      t.style.left = left + 'px';
      t.style.top = Math.max(vy + m, Math.round(top)) + 'px';
      t.style.setProperty('--mbu-tip-ax', Math.max(12, Math.min(w - 12, Math.round(cx - left))) + 'px');
      t.classList.toggle('mbu-tip-up', !below);
  }
  function mbuTipShow(found) {
      var _mbuTip = mbuTipS();
      clearTimeout(_mbuTip.hideT); clearTimeout(_mbuTip.showT);
      if (_mbuTip.cur && _mbuTip.cur !== found.el) mbuTipHide(true);
      mbuTipCss();
      _mbuTip.cur = found.el;
      _mbuTip.curOpts = { fn: found.fn, interactive: !!found.opts.interactive, card: !!found.opts.card, wide: !!found.opts.wide, place: found.opts.place };
      if (!mbuTipRender()) { _mbuTip.cur = null; return; }
      var t = mbuTipEl();
      found.el.setAttribute('aria-describedby', 'mbu-tip');
      // next frame, so the transition runs from the hidden state
      requestAnimationFrame(function () { if (_mbuTip.cur === found.el) t.classList.add('mbu-tip-on'); });
      // the element can go (a re-render) or change its text while the tip is up
      clearInterval(_mbuTip.liveT);
      _mbuTip.liveT = setInterval(function () { if (!_mbuTip.cur || !_mbuTip.cur.isConnected) mbuTipHide(true); }, 300);
      try {
          if (!_mbuTip.obs) _mbuTip.obs = new MutationObserver(function (ms) {
              // a repaint that sets the same text again changes nothing
              if (!_mbuTip.cur || ms.every(function (m) { return m.oldValue === _mbuTip.cur.getAttribute('data-tip'); })) return;
              if (!mbuTipRender()) mbuTipHide(true);
          });
          _mbuTip.obs.disconnect();
          if (!found.fn) _mbuTip.obs.observe(found.el, { attributes: true, attributeOldValue: true, attributeFilter: ['data-tip'] });
      } catch (e) { /* no observer: the text is read again on the next hover */ }
  }
  function mbuTipHide(now) {
      var _mbuTip = mbuTipS();
      clearTimeout(_mbuTip.showT); clearTimeout(_mbuTip.hideT);
      _mbuTip.pend = null;
      var hide = function () {
          var a = _mbuTip.cur;
          if (!a) return;
          _mbuTip.cur = null;
          clearInterval(_mbuTip.liveT);
          try { if (_mbuTip.obs) _mbuTip.obs.disconnect(); } catch (e) { /* gone */ }
          if (a.getAttribute('aria-describedby') === 'mbu-tip') a.removeAttribute('aria-describedby');
          var t = document.getElementById('mbu-tip');
          if (t && t.getAttribute('data-owner') === _mbuTip.me) t.classList.remove('mbu-tip-on');
          _mbuTip.warm = Date.now();
      };
      if (now) hide();
      else _mbuTip.hideT = setTimeout(hide, _mbuTip.curOpts && _mbuTip.curOpts.interactive ? 220 : 70);
  }
  function mbuTipStart() {
      if (mbuTipStart.done || typeof document === 'undefined') return;
      var _mbuTip = mbuTipS();
      var root = document.documentElement;
      if (!root) { document.addEventListener('DOMContentLoaded', mbuTipStart, { once: true }); return; }
      mbuTipStart.done = true;
      if (!root.hasAttribute('data-mbu-tip')) { root.setAttribute('data-mbu-tip', _mbuTip.me); _mbuTip.lead = true; }
      var inTip = function (n) { var t = document.getElementById('mbu-tip'); return !!(t && n && t.contains(n)); };
      window.addEventListener('mousemove', function (e) { _mbuTip.mx = e.clientX; _mbuTip.my = e.clientY; }, { passive: true, capture: true });
      window.addEventListener('mouseover', function (e) {
          _mbuTip.mx = e.clientX; _mbuTip.my = e.clientY; _mbuTip.over = e.target;   // :hover can read false in a page that has not seen a real move
          if (inTip(e.target)) { if (_mbuTip.cur) clearTimeout(_mbuTip.hideT); return; }
          var f = mbuTipFind(e.target);
          if (!f) { if (_mbuTip.cur && !_mbuTip.cur.contains(e.target)) mbuTipHide(); return; }
          if (f.el === _mbuTip.cur) { clearTimeout(_mbuTip.hideT); return; }
          if (f.el === _mbuTip.quiet || (_mbuTip.pend && _mbuTip.pend.el === f.el)) return;
          clearTimeout(_mbuTip.showT);
          _mbuTip.pend = f;
          var warm = _mbuTip.cur || Date.now() - _mbuTip.warm < 450;
          _mbuTip.showT = setTimeout(function () {
              _mbuTip.pend = null;
              if (f.el.isConnected && f.el.contains(_mbuTip.over)) mbuTipShow(f);
          }, warm ? 40 : (f.opts.delay != null ? f.opts.delay : 350));
      }, true);
      window.addEventListener('mouseout', function (e) {
          var to = e.relatedTarget;
          var q = _mbuTip.quiet;
          if (q && q.contains(e.target) && !(to && q.contains(to))) _mbuTip.quiet = null;
          var p = _mbuTip.pend;
          if (p && p.el.contains(e.target) && !(to && p.el.contains(to))) { clearTimeout(_mbuTip.showT); _mbuTip.pend = null; }
          var a = _mbuTip.cur;
          if (!a) return;
          if (to && (a.contains(to) || (_mbuTip.curOpts.interactive && inTip(to)))) return;
          if (a.contains(e.target) || inTip(e.target)) mbuTipHide();
      }, true);
      window.addEventListener('mousedown', function (e) {
          if (inTip(e.target)) return;
          clearTimeout(_mbuTip.showT); _mbuTip.pend = null;
          var f = mbuTipFind(e.target);
          _mbuTip.quiet = f ? f.el : null;   // no tip again on the element just clicked until the pointer leaves it
          _mbuTip.tab = false;
          if (_mbuTip.cur) mbuTipHide(true);
      }, true);
      document.addEventListener('keydown', function (e) {
          if (!/^(Shift|Control|Alt|Meta|CapsLock)$/.test(e.key)) _mbuTip.tab = e.key === 'Tab';
          if (!_mbuTip.cur) return;
          var interactive = _mbuTip.curOpts && _mbuTip.curOpts.interactive;
          // typing closes a plain tip, as it does the browser's; modifiers alone don't
          if (e.key !== 'Escape') { if (!interactive && !/^(Shift|Control|Alt|Meta|CapsLock)$/.test(e.key)) mbuTipHide(true); return; }
          mbuTipHide(true);
          if (interactive) e.stopPropagation();   // a card is a popover: Esc closes it and nothing else
      }, true);
      // only a scroll that moves the element: a panel repainting elsewhere leaves the tip where it is
      window.addEventListener('scroll', function (e) { if (_mbuTip.cur && !inTip(e.target) && e.target.contains(_mbuTip.cur)) mbuTipHide(true); }, true);
      window.addEventListener('blur', function () { if (_mbuTip.cur) mbuTipHide(true); });
      document.addEventListener('focusin', function (e) {
          var el = e.target, vis = false;
          try { vis = el.matches(':focus-visible'); } catch (x) { /* old browser */ }
          // a text box is :focus-visible even when a script focuses it (a picker opening), so only Tab's focus shows the tip
          if (!vis || !_mbuTip.tab) return;
          var f = mbuTipFind(el);
          if (f && f.el === el) { clearTimeout(_mbuTip.showT); _mbuTip.showT = setTimeout(function () { if (document.activeElement === el) mbuTipShow(f); }, 150); }
      }, true);
      document.addEventListener('focusout', function (e) {
          if (_mbuTip.cur && _mbuTip.cur === e.target && !(e.relatedTarget && inTip(e.relatedTarget))) mbuTipHide();
      }, true);
  }
  mbuTipStart();
  // </ST-UI>

  // <ST-ICONS> — generated by dev/ui/sync-icons.mjs from dev/ui/platform-icons.mjs — DO NOT EDIT
  const ST_ICONS = {"threads":{"color":"#000000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" style=\"fill:var(--mbu-text,currentColor)\"><path d=\"M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z\"/></svg>"},"naver":{"color":"#03C75A","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#03C75A\"><path d=\"M16.273 12.845 7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845Z\"/></svg>"},"flo":{"color":"#3F3FFF","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"2 2 20 20\" fill=\"#3f3fff\"><path d=\"m18.759 5.433.049-1.733c.054-1.94.046-1.95-1.076-1.352-1.053.563-3.178.615-5.395.133-2.202-.48-4.09-.422-5.435.164l-.899.392v1.797c0 2.008-.134 1.877 1.356 1.33 1.41-.516 2.653-.515 5.231.007 2.112.427 2.49.46 3.465.292.601-.103 1.456-.377 1.899-.608l.805-.422ZM18.759 12.84V9.244l-4.366-.024c-2.402-.014-4.642.03-4.98.097-1.494.295-2.847 1.504-3.23 2.885-.103.366-.178 2.591-.179 5.218V22H9.77v-4.09c0-3.77.025-4.122.327-4.495.324-.4.37-.405 4.494-.49l4.168-.085Z\"/></svg>"},"genie":{"color":"#009FF2","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"1.5 2 21 21\" fill=\"#009FF2\"><path fill-rule=\"evenodd\" d=\"M14.1 2.57C13.37 2.17 12.55 2 11.65 2 8.65 2 7 4.13 7 6.65v6.8c0 2.56 1.76 4.34 4.47 4.34.78 0 1.47-.12 2.08-.38v1.14c0 1.07-.61 1.8-1.67 1.8-.62 0-1.11-.22-1.55-.68-.61-.62-1.56-.67-2.18-.07-.63.61-.58 1.58.04 2.19C9.19 22.72 10.48 23 11.91 23 15.15 23 17 21.1 17 18V2.72c0-.58-.33-.91-.78-.91-.37 0-.75.26-1.16.52l-.96.24ZM10.4 6.7c0-1.17.51-1.87 1.57-1.87 1.07 0 1.58.7 1.58 1.87v6.1c0 1.18-.51 1.88-1.58 1.88-1.06 0-1.57-.7-1.57-1.88V6.7Z\"/></svg>"},"vgmdb":{"color":"#d40000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-25.5 19 289 289\"><g fill=\"#d40000\"><path d=\"M 105.00 78.00 C 103.41 77.69 94.46 77.70 92.00 78.00 C 89.54 78.30 86.30 79.10 84.00 80.00 C 81.70 80.90 76.01 83.75 73.00 86.00 C 69.99 88.25 65.65 92.69 63.00 96.00 C 60.35 99.31 43.22 124.91 37.00 137.00 C 30.78 149.09 23.51 167.28 20.00 179.00 C 16.49 190.72 12.95 209.45 12.00 219.00 C 11.05 228.55 11.39 247.25 12.00 251.00 C 12.61 254.75 14.54 259.82 16.00 263.00 C 17.46 266.18 19.78 270.30 22.00 273.00 C 24.22 275.70 29.26 280.29 32.00 282.00 C 34.74 283.71 38.83 285.39 42.00 286.00 C 45.17 286.61 54.69 287.00 60.00 286.00 C 65.31 285.00 72.98 281.89 78.00 279.00 C 83.02 276.11 116.85 248.32 118.00 247.00 C 119.15 245.68 120.51 243.68 121.00 242.00 C 121.49 240.32 122.00 203.00 122.00 203.00 C 122.00 203.00 88.47 229.33 83.00 233.00 C 77.53 236.67 64.00 244.00 64.00 244.00 C 64.00 244.00 55.63 235.38 53.00 231.00 C 50.37 226.62 39.00 196.00 39.00 196.00 C 39.00 196.00 53.75 181.70 57.00 178.00 C 60.25 174.30 64.18 169.04 67.00 165.00 C 69.82 160.96 105.89 104.57 108.00 100.00 C 110.11 95.43 113.00 84.00 113.00 84.00 C 113.00 84.00 111.19 80.91 110.00 80.00 C 108.81 79.09 106.59 78.31 105.00 78.00 Z\"/><path d=\"M 199.00 24.00 C 195.41 22.46 186.57 20.44 183.00 20.00 C 179.43 19.56 174.58 19.66 171.00 20.00 C 167.42 20.34 156.13 22.13 150.00 24.00 C 143.87 25.87 134.99 29.67 129.00 33.00 C 123.01 36.33 109.00 47.00 109.00 47.00 C 109.00 47.00 141.65 36.76 147.00 36.00 C 152.35 35.24 161.51 34.90 165.00 36.00 C 168.49 37.10 173.56 41.23 175.00 43.00 C 176.44 44.77 177.58 47.94 178.00 50.00 C 178.42 52.06 178.48 54.96 178.00 57.00 C 177.52 59.04 175.62 62.86 174.00 65.00 C 172.38 67.14 165.79 72.93 162.00 76.00 C 158.21 79.07 144.88 87.71 141.00 91.00 C 137.12 94.29 129.00 103.00 129.00 103.00 C 129.00 103.00 141.00 154.00 141.00 154.00 C 141.00 154.00 169.37 141.84 182.00 138.00 C 194.63 134.16 227.00 128.00 227.00 128.00 C 227.00 128.00 227.30 71.34 227.00 68.00 C 226.70 64.66 225.99 60.21 225.00 57.00 C 224.01 53.79 218.72 41.69 217.00 39.00 C 215.28 36.31 212.42 33.08 210.00 31.00 C 207.58 28.92 202.59 25.54 199.00 24.00 Z\"/><path d=\"M 227.00 139.00 C 227.00 139.00 214.96 142.84 210.00 145.00 C 205.04 147.16 193.66 152.98 187.00 157.00 C 180.34 161.02 145.00 186.00 145.00 186.00 C 145.00 186.00 148.00 229.00 148.00 229.00 C 148.00 229.00 156.32 226.45 160.00 226.00 C 163.68 225.55 187.34 225.09 195.00 226.00 C 202.66 226.91 217.65 230.93 220.00 232.00 C 222.35 233.07 227.00 237.00 227.00 237.00 C 227.00 237.00 227.00 139.00 227.00 139.00 Z\"/><path d=\"M 186.00 241.00 C 183.51 239.38 177.11 236.76 173.00 236.00 C 168.89 235.24 159.81 235.54 157.00 236.00 C 154.19 236.46 148.00 239.00 148.00 239.00 C 148.00 239.00 148.35 260.01 148.00 269.00 C 147.65 277.99 145.00 308.00 145.00 308.00 C 145.00 308.00 159.84 308.30 162.00 308.00 C 164.16 307.70 166.99 306.86 169.00 306.00 C 171.01 305.14 178.20 301.29 181.00 299.00 C 183.80 296.71 186.97 292.99 189.00 290.00 C 191.03 287.01 193.88 281.87 195.00 278.00 C 196.12 274.13 197.45 261.20 197.00 258.00 C 196.55 254.80 194.63 250.48 193.00 248.00 C 191.37 245.52 188.49 242.62 186.00 241.00 Z\"/><path d=\"M 114.00 122.00 C 114.00 122.00 109.57 126.00 108.00 128.00 C 106.43 130.00 100.02 140.44 97.00 146.00 C 93.98 151.56 88.42 163.12 86.00 169.00 C 83.58 174.88 79.00 189.00 79.00 189.00 C 79.00 189.00 122.00 163.00 122.00 163.00 C 122.00 163.00 120.03 141.63 119.00 137.00 C 117.97 132.37 114.00 122.00 114.00 122.00 Z\"/><path d=\"M 85.00 308.00 C 85.00 308.00 119.00 308.00 119.00 308.00 C 119.00 308.00 98.56 288.22 98.00 288.00 C 97.44 287.78 96.00 288.00 96.00 288.00 C 96.00 288.00 85.00 308.00 85.00 308.00 Z\"/><path d=\"M 119.00 259.00 C 119.00 259.00 99.00 284.00 99.00 284.00 C 99.00 284.00 108.00 287.00 108.00 287.00 C 108.00 287.00 115.02 282.28 116.00 281.00 C 116.98 279.72 117.65 277.58 118.00 276.00 C 118.35 274.42 119.00 259.00 119.00 259.00 Z\"/></g></svg>"},"musicbrainz":{"color":"#eb743b","svg":"<svg viewBox=\"0.75 0.75 28.5 28.5\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(1.5)\"><path d=\"m13 1-12 7v14l12 7z\" fill=\"#ba478f\"/><path d=\"m14 1 12 7v14l-12 7z\" fill=\"#eb743b\"/></g></svg>"},"discogs":{"color":"#333333","svg":"<svg viewBox=\"71 71 882 882\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(512 512) scale(0.86) translate(-512 -512)\"><circle cx=\"512\" cy=\"512\" r=\"496\" fill=\"#333\" stroke=\"#9a9a9a\" stroke-width=\"32\"/><path fill=\"#fff\" d=\"M439.84 511.58A72.58 72.58 0 0 1 512.41 439 72.54 72.54 0 0 1 585 511.58a72.56 72.56 0 0 1-72.57 72.56 72.56 72.56 0 0 1-72.57-72.56zm3.18 0A69.48 69.48 0 0 0 512.41 581a69.4 69.4 0 0 0 69.4-69.38 69.49 69.49 0 0 0-69.4-69.43A69.44 69.44 0 0 0 443 511.58zm69.42-11.44a11.43 11.43 0 1 0 11.47 11.45 11.45 11.45 0 0 0-11.48-11.45zm-131.08 11.43a130.68 130.68 0 0 0 40.3 94.43l24.68-26.69.33.3a94.59 94.59 0 0 1 113.08-149.95l17.51-31.95a130.23 130.23 0 0 0-64.82-17.22c-72.27.01-131.08 58.81-131.08 131.08zm225.73 0a94.6 94.6 0 0 1-138.64 83.79l-17.83 31.74a130.26 130.26 0 0 0 61.82 15.53c72.28 0 131.08-58.8 131.08-131.08a130.63 130.63 0 0 0-37.73-91.9L581 446.39a94.3 94.3 0 0 1 26.1 65.2zm-267.34 0a172.17 172.17 0 0 0 53.68 125l25-27.07a135.38 135.38 0 0 1-41.82-97.89c0-74.88 60.92-135.8 135.8-135.8a134.92 134.92 0 0 1 67.08 17.8l17.73-32.34a171.57 171.57 0 0 0-84.81-22.35c-95.19-.03-172.66 77.43-172.66 172.65zm308.49 0c0 74.88-60.92 135.8-135.8 135.8a135 135 0 0 1-64.14-16.14l-18.07 32.17a171.62 171.62 0 0 0 82.21 20.86c95.22 0 172.69-77.47 172.69-172.69a172.15 172.15 0 0 0-51-122.4l-25.12 27a135.35 135.35 0 0 1 39.23 95.4zm41.61 0c0 97.83-79.58 177.43-177.41 177.43a176.32 176.32 0 0 1-84.52-21.46l-18.18 32.36a213.21 213.21 0 0 0 102.7 26.23C630.74 726.11 727 629.87 727 511.57a213.87 213.87 0 0 0-64.38-153l-25.26 27.18a176.85 176.85 0 0 1 52.49 125.82zm-392 0A213.9 213.9 0 0 0 365 667.24L390.23 640A176.88 176.88 0 0 1 335 511.57c0-97.82 79.59-177.41 177.41-177.41a176.26 176.26 0 0 1 87.08 22.93l17.84-32.55A213.14 213.14 0 0 0 512.44 297c-118.3 0-214.54 96.28-214.54 214.57zm392.55-183-24.64 26.49a218.57 218.57 0 0 1 65.94 156.51c0 120.9-98.36 219.26-219.26 219.26a217.9 217.9 0 0 1-105-26.84l-18.24 32.47A255.43 255.43 0 0 0 512 768c141.39 0 256-114.64 256-256a255.23 255.23 0 0 0-77.55-183.41zm-397.27 183c0-120.9 98.36-219.26 219.26-219.26a217.84 217.84 0 0 1 107.19 28.09L637 288.65A254.46 254.46 0 0 0 516.12 256H512c-140.54.22-254.42 113.26-256 253.5v2.5a255.69 255.69 0 0 0 80.51 186.08l25.31-27.36a218.61 218.61 0 0 1-68.64-159.15z\"/></g></svg>"},"spotify":{"color":"#1DB954","svg":"<svg viewBox=\"1.25 1.375 21.25 21.25\" fill=\"#1DB954\"><path transform=\"translate(12 12) scale(.875) translate(-12 -12)\" d=\"M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z\"/></svg>"},"apple":{"color":"#FA243C","svg":"<svg viewBox=\"1.625 1.25 20 20\" fill=\"#FA243C\"><path d=\"M17.05 12.04c-.03-2.5 2.04-3.7 2.13-3.76-1.16-1.7-2.97-1.93-3.61-1.96-1.54-.16-3 .9-3.78.9-.78 0-1.97-.88-3.24-.86-1.67.03-3.21.97-4.07 2.46-1.73 3.01-.44 7.47 1.24 9.92.82 1.2 1.8 2.54 3.08 2.49 1.24-.05 1.71-.8 3.21-.8 1.5 0 1.92.8 3.23.77 1.33-.02 2.18-1.22 3-2.42.94-1.39 1.33-2.73 1.35-2.8-.03-.01-2.59-.99-2.62-3.93zM14.6 4.59c.68-.83 1.14-1.97 1.01-3.11-.98.04-2.17.65-2.87 1.47-.63.73-1.18 1.9-1.03 3.02 1.09.08 2.21-.55 2.89-1.38z\"/></svg>"},"deezer":{"color":"#A238FF","svg":"<svg viewBox=\"3 3 18 18\"><path transform=\"translate(12 12) scale(.74) translate(-12 -12)\" d=\"M4 2h6v2h-6zM14 2h6v2h-6zM2 4h20v2h-20zM0 6h24v2h-24zM0 8h24v2h-24zM0 10h24v2h-24zM2 12h20v2h-20zM4 14h16v2h-16zM6 16h12v2h-12zM8 18h8v2h-8zM10 20h4v2h-4z\" fill=\"#A238FF\"/></svg>"},"tidal":{"color":"#000000","svg":"<svg viewBox=\"3 3 18 18\"><path d=\"M6 6l3 3-3 3-3-3zM12 6l3 3-3 3-3-3zM18 6l3 3-3 3-3-3zM12 12l3 3-3 3-3-3z\" style=\"fill:var(--mbu-text,currentColor)\"/></svg>"},"qobuz":{"color":"#0070ef","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#0070ef\"/><circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\"/><path d=\"M14.5 14.5 19 19\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg>"},"beatport":{"color":"#01FF95","svg":"<svg viewBox=\"0.75 0.75 22.5 22.5\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#000\"/><g transform=\"translate(12 12) scale(0.84) translate(-12 -12)\" fill=\"none\" stroke=\"#01FF95\" stroke-width=\"2.5\"><path d=\"M10.9 3V8.3c0 1.2-.4 1.9-1.1 2.6L5.6 15.1\"/><circle cx=\"13.9\" cy=\"15.8\" r=\"4.05\" stroke-width=\"2.35\"/></g></svg>"},"bandcamp":{"color":"#629AA9","svg":"<svg viewBox=\"2.25 2.25 19.5 19.5\" fill=\"#629AA9\"><path transform=\"translate(12 12) scale(.8) translate(-12 -12)\" d=\"M0 18.75l7.437-13.5H24l-7.438 13.5z\"/></svg>"},"archive":{"color":"#666666","svg":"<svg viewBox=\"0 0 24 24\" fill=\"#666666\"><path d=\"M1 7.5 12 1l11 6.5z\"/><rect x=\"2\" y=\"8.5\" width=\"20\" height=\"2\"/><rect x=\"3.6\" y=\"11.8\" width=\"2.4\" height=\"7.6\"/><rect x=\"8.2\" y=\"11.8\" width=\"2.4\" height=\"7.6\"/><rect x=\"13.4\" y=\"11.8\" width=\"2.4\" height=\"7.6\"/><rect x=\"18\" y=\"11.8\" width=\"2.4\" height=\"7.6\"/><rect x=\"1\" y=\"20.6\" width=\"22\" height=\"2.4\"/></svg>"},"duckduckgo":{"color":"#de5833","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#de5833\" d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 23C5.925 23 1 18.074 1 12S5.926 1 12 1s11 4.925 11 11-4.925 11-11 11zm10.219-11c0 4.805-3.317 8.833-7.786 9.925-.27-.521-.53-1.017-.749-1.438.645.249 1.93.718 2.208.615.376-.144.282-3.149-.14-3.245-.338-.075-1.632.837-2.141 1.209l.034.156c.078.397.144.993.03 1.247-.001.004-.002.01-.004.013a.218.218 0 0 1-.068.088c-.284.188-1.081.284-1.503.188a.516.516 0 0 1-.064-.02c-.694.396-2.01 1.109-2.25.971-.329-.188-.377-2.676-.329-3.288.035-.46 1.653.286 2.442.679.174-.163.602-.272.98-.31-.57-1.389-.99-2.977-.733-4.105 0 .002.002.002.002.002.356.248 2.73 1.05 3.91 1.027 1.18-.024 3.114-.743 2.903-1.323-.212-.58-2.135.51-4.142.324-1.486-.138-1.748-.804-1.42-1.29.414-.611 1.168.116 2.411-.256 1.245-.371 2.987-1.035 3.632-1.397 1.494-.833-.625-1.177-1.125-.947-.474.22-2.123.637-2.889.82.428-1.516-.603-4.149-1.757-5.3-.376-.376-.951-.612-1.603-.736-.25-.344-.654-.671-1.225-.977a5.772 5.772 0 0 0-3.595-.584l-.024.004-.034.004.004.002c-.148.028-.237.08-.357.098.148.016.705.276 1.057.418-.174.068-.412.108-.596.184a.828.828 0 0 0-.204.056c-.173.08-.303.375-.3.515.84-.086 2.082-.026 2.991.246-.644.09-1.235.258-1.661.482-.016.008-.03.018-.048.028-.054.02-.106.042-.152.066-1.367.72-1.971 2.405-1.611 4.424.323 1.824 1.665 8.088 2.29 11.064-3.973-1.4-6.822-5.186-6.822-9.639C1.781 6.356 6.356 1.781 12 1.781S22.219 6.356 22.219 12zM9.095 9.581a.758.758 0 1 0 0 1.516.758.758 0 0 0 0-1.516zm.338.702a.196.196 0 1 1 0-.392.196.196 0 0 1 0 .392zm4.724-1.043a.65.65 0 1 0 0 1.299.65.65 0 0 0 0-1.3zm.29.601a.168.168 0 1 1 0-.336.168.168 0 0 1 0 .336zM9.313 8.146s-.571-.26-1.125.09c-.554.348-.534.704-.534.704s-.294-.656.49-.978c.786-.32 1.17.184 1.17.184zm5.236-.052s-.41-.234-.73-.23c-.654.008-.831.296-.831.296s.11-.688.945-.55a.84.84 0 0 1 .616.484z\"/></svg>"},"brave":{"color":"#fb542b","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#fb542b\" d=\"M15.68 0l2.096 2.38s1.84-.512 2.709.358c.868.87 1.584 1.638 1.584 1.638l-.562 1.381.715 2.047s-2.104 7.98-2.35 8.955c-.486 1.919-.818 2.66-2.198 3.633-1.38.972-3.884 2.66-4.293 2.916-.409.256-.92.692-1.38.692-.46 0-.97-.436-1.38-.692a185.796 185.796 0 01-4.293-2.916c-1.38-.973-1.712-1.714-2.197-3.633-.247-.975-2.351-8.955-2.351-8.955l.715-2.047-.562-1.381s.716-.768 1.585-1.638c.868-.87 2.708-.358 2.708-.358L8.321 0h7.36zm-3.679 14.936c-.14 0-1.038.317-1.758.69-.72.373-1.242.637-1.409.742-.167.104-.065.301.087.409.152.107 2.194 1.69 2.393 1.866.198.175.489.464.687.464.198 0 .49-.29.688-.464.198-.175 2.24-1.759 2.392-1.866.152-.108.254-.305.087-.41-.167-.104-.689-.368-1.41-.741-.72-.373-1.617-.69-1.757-.69zm0-11.278s-.409.001-1.022.206-1.278.46-1.584.46c-.307 0-2.581-.434-2.581-.434S4.119 7.152 4.119 7.849c0 .697.339.881.68 1.243l2.02 2.149c.192.203.59.511.356 1.066-.235.555-.58 1.26-.196 1.977.384.716 1.042 1.194 1.464 1.115.421-.08 1.412-.598 1.776-.834.364-.237 1.518-1.19 1.518-1.554 0-.365-1.193-1.02-1.413-1.168-.22-.15-1.226-.725-1.247-.95-.02-.227-.012-.293.284-.851.297-.559.831-1.304.742-1.8-.089-.495-.95-.753-1.565-.986-.615-.232-1.799-.671-1.947-.74-.148-.068-.11-.133.339-.175.448-.043 1.719-.212 2.292-.052.573.16 1.552.403 1.632.532.079.13.149.134.067.579-.081.445-.5 2.581-.541 2.96-.04.38-.12.63.288.724.409.094 1.097.256 1.333.256s.924-.162 1.333-.256c.408-.093.329-.344.288-.723-.04-.38-.46-2.516-.541-2.961-.082-.445-.012-.45.067-.579.08-.129 1.059-.372 1.632-.532.573-.16 1.845.009 2.292.052.449.042.487.107.339.175-.148.069-1.332.508-1.947.74-.615.233-1.476.49-1.565.986-.09.496.445 1.241.742 1.8.297.558.304.624.284.85-.02.226-1.026.802-1.247.95-.22.15-1.413.804-1.413 1.169 0 .364 1.154 1.317 1.518 1.554.364.236 1.355.755 1.776.834.422.079 1.08-.4 1.464-1.115.384-.716.039-1.422-.195-1.977-.235-.555.163-.863.355-1.066l2.02-2.149c.341-.362.68-.546.68-1.243 0-.697-2.695-3.96-2.695-3.96s-2.274.436-2.58.436c-.307 0-.972-.256-1.585-.461-.613-.205-1.022-.206-1.022-.206z\"/></svg>"},"wallstream":{"color":"#4a33b5","svg":"<svg viewBox=\"0 0 256 256\"><g fill=\"none\" stroke=\"#4a33b5\" stroke-width=\"26\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 141h0M44 142c14 0 20-4 26-22 6-18 20-24 30-4l18 60c6 16 22 16 28-6l12-80c6-30 26-30 32 0l16 76c4 18 20 18 26-4l20-104\"/></g></svg>"},"coverartarchive":{"color":"#eb743b","svg":"<svg viewBox=\"-8.5 0 144 144\"><path d=\"M127 109V35L66 0v144z\" fill=\"#eb743b\"/><path d=\"M0 109l61 35V0L0 35z\" fill=\"#20656c\"/><g transform=\"translate(-4.354,-2.823)\"><rect x=\"41.4\" y=\"43.5\" width=\"24\" height=\"70\" fill=\"#579ca0\"/><path d=\"m 103.5,108.9 c -1.2,-1.4 -2.9,-2.1 -4.6,-2.1 -1.5,0 -2.9,0.5 -4,1.5 -1.6,1.4 -2.3,3.4 -2.1,5.4 -1.9,0.7 -4.3,1.4 -5.3,1.3 -0.8,0 -1.3,-0.3 -2.2,-1 -1.2,-0.8 -2.4,-1.5 -4.1,-1.8 2.9,-2.8 6,-6.8 8.6,-12.8 2.1,-0.1 4,-1.2 5,-3 1.7,-2.9 0.8,-6.7 -2.1,-8.4 -0.9,-0.6 -2,-0.9 -3.1,-0.9 -2.1,0 -4.2,1.1 -5.3,3 -0.8,1.4 -1.1,3.1 -0.7,4.6 0.4,1.4 1.2,2.6 2.3,3.4 -4.1,9.2 -9.2,13.1 -12.6,14.7 -0.1,0 -0.2,0.1 -0.4,0.2 -1.2,0.5 -2,0.7 -2.6,0.8 l 0,4 c 0.3,0 1.9,-0.1 4.2,-1.2 5.3,-1.4 6.8,-0.4 8.4,0.7 1,0.7 2.3,1.6 4.3,1.7 0.1,0 0.2,0 0.3,0 2.1,0 5.2,-1 7,-1.7 1.1,1.1 2.7,1.8 4.3,1.8 l 0,0 c 1.5,0 2.9,-0.5 4,-1.5 1.2,-1.1 2,-2.5 2.1,-4.2 0.1,-1.6 -0.4,-3.2 -1.5,-4.5 z M 87.7,92.2 c 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 1,0.6 1.3,1.9 0.7,2.9 -0.4,0.6 -1.1,1 -1.8,1 -0.4,0 -0.8,-0.1 -1.1,-0.3 -0.5,-0.3 -0.8,-0.7 -1,-1.3 -0.1,-0.5 -0.1,-1.1 0.2,-1.6 z m 12.6,22.4 c -0.5,0.4 -1,0.5 -1.4,0.5 -0.6,0 -1.2,-0.3 -1.6,-0.7 -0.8,-0.9 -0.7,-2.2 0.2,-3 0.5,-0.4 1,-0.5 1.4,-0.5 0.6,0 1.2,0.3 1.6,0.7 0.4,0.4 0.5,1 0.5,1.5 0,0.6 -0.3,1.1 -0.7,1.4 z\" fill=\"#fffedb\"/><path d=\"m 101.3,33 c -0.4,-1.6 -1.3,-3 -2.7,-3.8 -1,-0.6 -2.1,-0.9 -3.3,-0.9 -2.1,0 -4.1,1.1 -5.2,2.9 -1.4,2.1 -1.2,4.8 0.1,6.8 -3.6,4.1 -8.7,4.3 -9.9,4.3 -3.7,-1.6 -7.2,-2.2 -10,-2.3 l 0,4 c 2.4,0.1 5.6,0.7 8.7,2.1 0,0 0,0 0,0 3.4,1.6 6.3,3.9 8.6,7 -0.1,0.2 -0.3,0.4 -0.4,0.5 -1.8,2.9 -0.9,6.6 1.9,8.4 1,0.6 2.1,1 3.3,1 2.1,0 4.1,-1.1 5.2,-2.9 1.8,-2.9 1,-6.6 -1.9,-8.5 -1.4,-0.9 -3.1,-1.1 -4.7,-0.8 -1.5,-2.2 -3.3,-4 -5.3,-5.6 2.5,-0.8 5.4,-2.3 7.8,-5.1 0.6,0.2 1.2,0.3 1.8,0.3 2.1,0 4.1,-1.1 5.2,-2.8 0.9,-1.4 1.2,-3 0.8,-4.6 z M 90.7,55.7 c 0.2,-0.3 0.4,-0.5 0.7,-0.7 0.3,-0.2 0.7,-0.3 1.1,-0.3 0.4,0 0.8,0.1 1.1,0.3 1,0.6 1.3,1.9 0.7,2.9 -0.4,0.6 -1.1,1 -1.8,1 -0.4,0 -0.8,-0.1 -1.1,-0.3 -1,-0.6 -1.3,-1.9 -0.7,-2.9 z m 6.4,-20.2 c -0.6,1 -1.9,1.3 -2.9,0.7 l -0.1,-0.1 c -0.9,-0.6 -1.2,-1.9 -0.6,-2.9 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 0.5,0.3 0.8,0.8 0.9,1.3 0.1,0.5 0,1.1 -0.3,1.6 z\" fill=\"#fffedb\"/><path d=\"m 110,74 c 0.4,1 1.1,2 2.1,2.6 0.1,0.1 0.2,0.1 0.3,0.2 1,0.6 2.1,0.9 3.3,0.9 2.1,0 4.1,-1.1 5.2,-2.8 0.9,-1.4 1.2,-3 0.8,-4.6 -0.4,-1.6 -1.3,-3 -2.7,-3.8 -1,-0.6 -2.1,-0.9 -3.3,-0.9 -0.1,0 -0.2,0 -0.4,0 -0.7,-3.2 -0.9,-7.8 0,-11.3 0.1,0 0.2,0 0.3,0 2.1,0 4.1,-1.1 5.2,-2.8 0.9,-1.4 1.2,-3 0.8,-4.6 -0.4,-1.6 -1.3,-3 -2.7,-3.8 -1,-0.6 -2.1,-0.9 -3.3,-0.9 -2.1,0 -4.1,1.1 -5.2,2.9 -1.6,2.5 -1.1,5.8 1,7.8 0,0 0,0 0.1,0.1 -1.3,4.5 -1.1,10.3 0,14.4 -0.1,0.1 -0.3,0.3 -0.4,0.4 -0.2,0.3 -0.4,0.5 -0.6,0.8 -0.3,0.5 -0.6,1 -0.7,1.6 -3.4,0.5 -5.2,1.7 -6.8,2.7 -2,1.3 -4,2.6 -9.6,2.7 -2,-0.2 -3.6,-0.2 -5.3,-0.1 -1.4,0.1 -2.9,0.1 -4.8,0 -1.3,-0.1 -2.1,-0.9 -3.5,-2.4 -1.8,-2.1 -4.2,-4.6 -9.4,-5 l 0,4 c 3.3,0.3 4.8,1.9 6.4,3.7 1.5,1.7 3.2,3.6 6.3,3.8 2.1,0.1 3.8,0.1 5.2,0 2.5,-0.1 4.5,-0.2 7.9,0.7 2.6,0.6 12.1,9.7 14.8,14.3 -0.1,0.1 -0.2,0.3 -0.3,0.4 -1.7,2.8 -1,6.4 1.6,8.3 0.1,0.1 0.2,0.1 0.3,0.2 1,0.6 2.1,0.9 3.3,0.9 2.1,0 4.1,-1.1 5.2,-2.8 0.9,-1.4 1.2,-3 0.8,-4.6 -0.4,-1.6 -1.3,-3 -2.7,-3.8 -1,-0.6 -2.1,-0.9 -3.3,-0.9 -0.5,0 -1,0.1 -1.5,0.2 -2.6,-4.2 -8.7,-10.5 -13.2,-13.8 1.8,-0.6 3.1,-1.4 4.2,-2.2 1.4,-0.9 2.6,-1.7 4.9,-2.1 z m 3.9,-26.9 c 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 0.5,0.3 0.8,0.8 0.9,1.3 0.1,0.5 0,1.1 -0.3,1.6 -0.6,1 -1.9,1.3 -2.9,0.7 l -0.1,-0.1 c -0.9,-0.6 -1.2,-1.9 -0.6,-2.8 z m 0,23.5 c 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 0.5,0.3 0.8,0.8 0.9,1.3 0.1,0.5 0,1.1 -0.3,1.6 -0.6,1 -1.9,1.3 -2.9,0.7 l -0.1,-0.1 c -0.9,-0.6 -1.2,-1.9 -0.6,-2.8 z m 0,26.3 c 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 0.5,0.3 0.8,0.8 0.9,1.3 0.1,0.5 0,1.1 -0.3,1.6 -0.6,1 -1.9,1.3 -2.9,0.7 l -0.1,-0.1 c -0.9,-0.6 -1.2,-1.9 -0.6,-2.8 z\" fill=\"#fffedb\"/><path d=\"m 17.4,102.9 0,-48.9 7.4,1.5 0,-2.6 -8.4,-1.8 c -0.5,-0.1 -1,0.5 -1,1.3 l 0,52.4 c 0,0.8 0.5,1.4 1,1.3 l 8.4,-1.8 0,-2.6 z\" fill=\"#fffedb\"/><path d=\"m 27.7,108.4 0,-59.8 9.7,1.6 0,-3.2 -11.1,-2.1 c -0.9,-0.2 -1.6,0.5 -1.6,1.4 l 0,63.9 c 0,0.9 0.7,1.6 1.6,1.4 l 11.1,-2.1 0,-3.2 z\" fill=\"#fffedb\"/><path d=\"m 37.4,41.4 0,74 c 0,1.1 0.9,2 2,2 l 26,0 0,-4 -24,0 0,-70 24,0 0,-4 -26,0 c -1.1,0 -2,0.9 -2,2 z\" fill=\"#fffedb\"/></g></svg>"},"volumo":{"color":"#7c4dff","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#7c4dff\"/><path d=\"M7 8h2.2l2.8 6 2.8-6H17l-4 9h-2z\" fill=\"#fff\"/></svg>"},"presto":{"color":"#1f3a5f","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#1f3a5f\"/><path d=\"M8.5 6.5h4.1c2.2 0 3.7 1.4 3.7 3.4s-1.5 3.4-3.7 3.4h-2.2v4.2H8.5zm1.9 1.7v3.4h2c1.1 0 1.9-.7 1.9-1.7s-.8-1.7-1.9-1.7z\" fill=\"#fff\"/></svg>"},"traxsource":{"color":"#40a0ff","svg":"<svg viewBox=\"37 37 526 526\" xmlns=\"http://www.w3.org/2000/svg\"><path transform=\"matrix(1.3333333,0,0,-1.3333333,0,400)\" fill=\"#40a0ff\" fill-rule=\"evenodd\" d=\"m 407.11538,92.415442 c 1.10227,7.515958 1.52102,14.875218 1.67502,26.114038 1.19142,86.68747 -74.12216,153.3477 -158.09988,153.82589 -20.55137,0.13508 -30.8338,0.13508 -51.39057,0 C 115.2925,271.87718 40.219377,206.04095 41.208177,118.52948 41.327049,107.5203 41.69177,99.769302 42.731901,92.204714 31.949662,76.446057 26.408602,55.45973 28.756325,33.095568 l 0.69162,-6.643329 c 4.619801,-43.979972 37.933705,-76.540118 74.395015,-72.706493 l 1.93167,0.202623 c 24.8902,-46.678908 68.93771,-76.207819 119.19089,-76.396929 v -0.008 h 0.11617 c 4.08217,0 7.38628,3.30411 7.38628,7.39709 v 26.297748 c 0,4.071369 -3.30411,7.370069 -7.37007,7.388981 v 0.05133 c -51.07178,0 -97.10499,62.451073 -97.10499,125.291182 0,62.107969 46.03321,125.604569 96.89696,125.604569 v -0.008 h 0.10536 c 4.08218,0 7.38898,3.3041 7.38898,7.39709 v 25.97355 c 0,4.04435 -3.25817,7.33224 -7.28631,7.38898 v 0.0675 C 170.28165,210.2447 122.85169,175.19905 99.574373,121.05821 l -13.175891,-1.38864 c -0.686216,-0.0702 -1.337311,-0.23774 -2.015422,-0.3377 -3.039343,65.68223 57.47466,113.08247 122.31668,113.44179 16.57995,0.10266 24.86858,0.10266 41.44853,0 64.76638,-0.35932 120.58493,-47.90005 118.49657,-113.612 -1.01312,0.1648 -2.01002,0.39984 -3.04205,0.50791 l -21.1052,2.22345 v -0.0216 c -0.0675,0.0135 -0.13508,0.0324 -0.19992,0.0486 -4.58198,0.4809 -8.69657,-2.83672 -9.17476,-7.41869 L 317.43449,-34.856041 c -0.48089,-4.576576 2.83402,-8.685768 7.4187,-9.155853 0.0756,-0.01081 0.13508,0.0081 0.21073,0 v -0.02972 l 21.09439,-2.212642 c 36.45861,-3.833625 69.76441,28.726521 74.38151,72.706493 l 0.70243,6.643329 c 2.36393,22.469526 -3.25007,43.539604 -14.12687,59.319874\"/></svg>"},"hdtracks":{"color":"#e63329","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#e63329\"/><path d=\"M5 7.5h1.7v3.1h2.6V7.5H11v8H9.3v-3.2H6.7v3.2H5zm7.2 0h2.9c2 0 3.4 1.6 3.4 4s-1.4 4-3.4 4h-2.9zm1.7 1.5v5h1.1c1.1 0 1.8-1 1.8-2.5s-.7-2.5-1.8-2.5z\" fill=\"#fff\"/></svg>"},"soundcloud":{"color":"#FF5500","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FF5500\" d=\"M23.999 14.165c-.052 1.796-1.612 3.169-3.4 3.169h-8.18a.68.68 0 0 1-.675-.683V7.862a.747.747 0 0 1 .452-.724s.75-.513 2.333-.513a5.364 5.364 0 0 1 2.763.755 5.433 5.433 0 0 1 2.57 3.54c.282-.08.574-.121.868-.12.884 0 1.73.358 2.347.992s.948 1.49.922 2.373ZM10.721 8.421c.247 2.98.427 5.697 0 8.672a.264.264 0 0 1-.53 0c-.395-2.946-.22-5.718 0-8.672a.264.264 0 0 1 .53 0ZM9.072 9.448c.285 2.659.37 4.986-.006 7.655a.277.277 0 0 1-.55 0c-.331-2.63-.256-5.02 0-7.655a.277.277 0 0 1 .556 0Zm-1.663-.257c.27 2.726.39 5.171 0 7.904a.266.266 0 0 1-.532 0c-.38-2.69-.257-5.21 0-7.904a.266.266 0 0 1 .532 0Zm-1.647.77a26.108 26.108 0 0 1-.008 7.147.272.272 0 0 1-.542 0 27.955 27.955 0 0 1 0-7.147.275.275 0 0 1 .55 0Zm-1.67 1.769c.421 1.865.228 3.5-.029 5.388a.257.257 0 0 1-.514 0c-.21-1.858-.398-3.549 0-5.389a.272.272 0 0 1 .543 0Zm-1.655-.273c.388 1.897.26 3.508-.01 5.412-.026.28-.514.283-.54 0-.244-1.878-.347-3.54-.01-5.412a.283.283 0 0 1 .56 0Zm-1.668.911c.4 1.268.257 2.292-.026 3.572a.257.257 0 0 1-.514 0c-.241-1.262-.354-2.312-.023-3.572a.283.283 0 0 1 .563 0Z\"/></svg>"},"audiomack":{"color":"#FFA200","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FFA200\" d=\"M.331 11.378s.5418-.089.765.1439c.2234.2332.077.7156-.2195.7237-.2965.01-.5705.063-.765-.1439-.1946-.2066-.1424-.6218.2195-.7237m5.881 3.2925c-.0522.01-.1075-.018-.164-.059-.3884-.5413-.5287-2.3923-.707-2.5025-.185-.1144-.8545 1.0255-2.1862.903-.5569-.051-1.1236-.4121-1.4573-.662.031-.4206.0364-1.4027.8659-1.0833.5038.1939 1.3667.7266 2.1245-.23.8378-1.0579 1.2999-.7506 1.577-.5206.2771.23.0925 1.4259.5058 1.0916.4133-.3343 2.082-2.4103 2.082-2.4103s1.292-1.303 1.4898.067c.1979 1.3698 1.0403 2.8877 1.2635 2.8445.2234-.043 2.8223-5.3253 3.1945-5.666.3722-.3409 1.6252-.2961 1.5657.5781-.0596.8742-.1871 6.308-.1871 6.308s-.147 1.5311.0924.7128c.0992-.3392.206-.6453.3392-1.0024.6414-2.0534 1.734-5.5613 2.2784-7.3688.1252-.4325.233-.8037.3166-1.0891l.0001-.0008a3.5925 3.5925 0 0 1 .0973-.3305c.0455-.1532.0763-.2546.0858-.2813.0243-.068.0925-.1192.1884-.157.0962-.061.1995-.064.3165-.067.3021-.027.6907.012 1.0401.1119.1018 0 .2125.037.3172.1118v.0001s.0063 0 .0151.01c.0023 0 .0048 0 .0073.01.0219.015.0573.045.0983.095.0012 0 .0025 0 .004.01.017.021.0341.045.0515.073.1952.2863.315.814.1948 1.7498-.2996 2.3354-.5316 7.1397-.5316 7.1397s-.0461.2298.4353-.782c.0167-.035.0383-.066.058-.098.026-.017.0552-.042.0913-.085.2974-.3546 1.0968-.5629 1.6512-.5586.2336.028.4293.087.5462.1609.2188.333.0897 1.562.0897 1.562-.4612.043-1.3403.2908-1.6519.3366-.3118.046-.7852 2.0699-1.4433 1.8629-.6581-.2069-2.1246-1.1268-2.1246-1.2533 0-.1102.1152-1.4546.1453-1.8016.0022-.024.004-.046.0058-.068a.152.152 0 0 1 .0014-.014l-.0002.0003c.0213-.2733.0023-.3927-.1239-.1199-.1086.2346-.581 1.7359-1.1078 3.3709-.0556.1429-1.0511 3.1558-1.1818 3.5231-.156.4261-.287.7523-.3776.921-.1378.1867-.3234.3036-.5826.2252-.6465-.1954-1.4654-1.0889-1.473-1.3106-.0155-1.2503.0608-7.973-.2423-7.4127-.311.5744-2.73 4.5608-2.73 4.5608-.0405.01-.0705.01-.1062.01-.1712-.019-.4366-.074-.51-.2384-.004-.01-.0094-.018-.0129-.028-.0035-.01-.0075-.022-.0135-.04-.0329-.1097-.0463-.2289-.0753-.3265-.1082-.3652-.2813-.8886-.463-1.421-.2784-.9079-.5654-1.8366-.6127-1.9391-.0923-.2007-.2268-.116-.3475-.0002-.54.458-1.6868 2.4793-2.7225 2.5898\"/></svg>"},"sevendigital":{"color":"#07606E","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#07606E\"/><path d=\"M7.8 6.8h8.4v1.9l-4.5 8.9H9.4l4.4-8.7h-6z\" fill=\"#fff\"/></svg>"},"melon":{"color":"#00CD3C","svg":"<svg viewBox=\"63 52 175 175\"><circle cx=\"138\" cy=\"162\" r=\"46.5\" fill=\"none\" stroke=\"#00CD3C\" stroke-width=\"37\"/><circle cx=\"202\" cy=\"78\" r=\"26\" fill=\"#00CD3C\"/></svg>"},"bugs":{"color":"#FF3D2E","svg":"<svg viewBox=\"0 0 256 256\"><defs><linearGradient id=\"bugs-g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#C2009E\"/><stop offset=\".45\" stop-color=\"#FF3A48\"/><stop offset=\".75\" stop-color=\"#FFAA00\"/><stop offset=\"1\" stop-color=\"#FFC94A\"/></linearGradient></defs><rect width=\"256\" height=\"256\" rx=\"30\" fill=\"url(#bugs-g)\"/><path fill=\"#fff\" fill-rule=\"evenodd\" d=\"M77 54H118C152 54 170 72 170 100C170 114 163 124 152 128C170 134 180 148 180 168C180 190 165 199 140 200L113 202L91 106C89 94 84 70 77 54ZM118 87L124 115H132C140 115 144 110 143 101C142 92 136 88 128 87ZM128 141L136 177H145C153 177 157 171 156 162C155 150 148 141 138 141Z\"/></svg>"},"allmusic":{"color":"#27aae1","svg":"<svg viewBox=\"-52.87 0 482.77 482.77\"><g transform=\"translate(-118.18 -150.37)\"><path d=\"M432.47,627.54,310.78,352.16a14.57,14.57,0,1,0-7.81.09L178.83,633.14h67.38l14-40.1h92.41l14.32,40.1h67.65ZM276.91,543.85l30-82,29.31,82Z\" style=\"fill:var(--mbu-text,#131313)\"/><path d=\"M403.28,338.88a96.59,96.59,0,1,0-159.89,72.86l11.51-26.33A69.71,69.71,0,1,1,358.83,385l11.61,26.35A96.55,96.55,0,0,0,403.28,338.88Z\" fill=\"#27aae1\"/><path d=\"M466,439.64a187.71,187.71,0,0,0,29.24-100.76c0-103.95-84.57-188.51-188.52-188.51S118.18,234.93,118.18,338.88a187.67,187.67,0,0,0,29.7,101.48A189.56,189.56,0,0,0,205.69,498l13.08-29.92c-42.16-28.9-68.42-77.44-68.42-129.170c0-86.21,70.13-156.34,156.34-156.34s156.36,70.13,156.36,156.34a155.39,155.39,0,0,1-67.8,128.8l13.13,29.83A189.6,189.6,0,0,0,466,439.64Z\" fill=\"#27aae1\"/></g></svg>"},"mora":{"color":"#0a7fd3","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#0a7fd3\"/><path d=\"M6.8 16V10.2M6.8 11.6c0-1 .8-1.6 1.8-1.6s1.8.6 1.8 1.6V16M10.4 11.6c0-1 .8-1.6 1.8-1.6s1.8.6 1.8 1.6V16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" transform=\"translate(1.6 0)\"/></svg>"},"ytmusic":{"color":"#FF0000","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FF0000\" d=\"M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z\"/></svg>"},"amazonmusic":{"color":"#25D1DA","svg":"<svg viewBox=\"2 2 20 20\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#25D1DA\"/><path d=\"M5.8 11.2c3.5 3.2 8.9 3.5 12.4.9\" fill=\"none\" stroke=\"#0F1111\" stroke-width=\"1.9\" stroke-linecap=\"round\"/><path d=\"M15.5 10.7l3 1.3-.9 3.1\" fill=\"none\" stroke=\"#0F1111\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"},"amazon":{"color":"#FF6600","svg":"<svg viewBox=\"2 2 20 20\"><rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"4.5\" fill=\"#FF6600\"/><path d=\"M5.6 11.6c3.9 2.6 9 2.7 12.4.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><path d=\"M15.6 10.9l2.6 1-.6 2.6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"},"soundexchange":{"color":"#6f42c1","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#6f42c1\"/><path d=\"M6.5 12h1.3l1-3 1.6 6 1.6-9 1.6 12 1.4-6h1.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>"},"wikidata":{"color":"#339966","svg":"<svg viewBox=\"120 -110 810 810\"><path d=\"M120 45h30v500h-30zM180 45h90v500h-90zM300 45h90v500h-90z\" fill=\"#990000\"/><path d=\"M420 45h30v500h-30zM480 45h30v500h-30zM840 45h30v500h-30zM900 45h30v500h-30z\" fill=\"#339966\"/><path d=\"M540 45h90v500h-90zM660 45h30v500h-30zM720 45h90v500h-90z\" fill=\"#006699\"/></svg>"},"wikipedia":{"color":"#000000","svg":"<svg viewBox=\"0 0 24 24\"><g fill=\"none\" stroke-linecap=\"butt\" style=\"stroke:var(--mbu-text,currentColor)\"><path d=\"M2.6 5.5 7 18.8M10.3 5.5 14.7 18.8\" stroke-width=\"2.1\"/><path d=\"M7 18.8 11.4 7.2M14.7 18.8 21.2 5.5\" stroke-width=\"1\"/><path d=\"M.8 5.5h4.4M8.6 5.5h3.8M18.9 5.5h4.3\" stroke-width=\"1\"/></g></svg>"},"rateyourmusic":{"color":"#2383C6","svg":"<svg viewBox=\"0 0 143 143\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M85.7921 43.0106C96.6509 47.3959 115.863 46.7695 127.766 45.7254C117.951 24.2165 96.2333 9.18123 71.1744 9.18123C59.0627 9.18123 47.995 12.5224 38.3892 18.5783C59.2715 8.76358 69.295 36.1195 85.7921 43.0106Z\" fill=\"#E6E4E5\"/><path d=\"M142.174 71.4106C142.174 110.669 110.433 142.411 71.1738 142.411C31.915 142.411 0.173828 110.669 0.173828 71.4106C0.173828 32.1518 31.915 0.410645 71.1738 0.410645C110.433 0.410645 142.174 32.3606 142.174 71.4106Z\" fill=\"#E6E4E5\"/><path d=\"M107.717 67.8609C117.323 68.4874 126.093 65.9815 132.776 63.058C131.94 56.7933 130.27 50.9463 127.764 45.5169C115.861 46.561 96.6492 47.1874 85.7904 42.8021C69.2934 35.911 58.4346 8.13754 38.3875 18.3699C20.6375 29.4375 8.94341 48.858 8.94341 71.4109C8.94341 77.258 9.77868 82.8962 11.2404 88.1168C21.0551 79.3462 41.7287 62.8492 60.314 57.8374C85.3728 51.1551 87.0434 66.608 107.717 67.8609Z\" fill=\"url(#rym-g0)\"/><path d=\"M132.777 63.2667C126.095 66.1902 117.324 68.4872 107.718 68.0696C87.0447 66.8167 85.3742 51.1549 60.1065 58.0461C41.73 63.0579 21.0565 79.7637 11.033 88.3255C13.1212 95.4255 16.2536 102.108 20.6389 108.164C27.3212 102.525 35.4653 97.3049 44.4447 95.4255C70.13 89.996 70.13 108.372 91.8477 105.867C103.751 104.405 120.039 92.9196 132.359 82.8961C132.986 79.3461 133.404 75.5873 133.404 71.8284C133.404 68.6961 133.195 65.9814 132.777 63.2667Z\" fill=\"url(#rym-g1)\"/><path d=\"M44.4443 95.2164C35.4649 97.0958 27.3208 102.316 20.6384 107.955C31.9149 123.616 50.2913 133.849 71.1737 133.849C101.871 133.849 127.138 111.713 132.359 82.687C120.038 92.7106 103.75 104.196 91.8472 105.658C70.1296 108.163 70.1296 89.5782 44.4443 95.2164Z\" fill=\"url(#rym-g2)\"/><path d=\"M97.2771 83.1047C99.783 89.3694 97.4859 96.2606 91.6389 98.7665C86.0007 101.064 79.3184 97.9311 76.6037 91.8752C74.0978 85.6105 76.3948 78.7194 82.2419 76.2135C88.0889 73.7076 94.7712 76.84 97.2771 83.1047Z\" fill=\"url(#rym-g3)\"/><defs><linearGradient id=\"rym-g0\" x1=\"70.8335\" y1=\"57.9435\" x2=\"70.8335\" y2=\"17.9123\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#88C6EB\"/><stop offset=\"1\" stop-color=\"#2392CC\"/></linearGradient><linearGradient id=\"rym-g1\" x1=\"76.8285\" y1=\"109.069\" x2=\"70.589\" y2=\"66.1666\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#2383C6\"/><stop offset=\"1\" stop-color=\"#33519F\"/></linearGradient><linearGradient id=\"rym-g2\" x1=\"76.5127\" y1=\"128.007\" x2=\"76.5127\" y2=\"94.94\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#1E4999\"/><stop offset=\"1\" stop-color=\"#1B3B6C\"/></linearGradient><linearGradient id=\"rym-g3\" x1=\"88.7722\" y1=\"102.59\" x2=\"85.7469\" y2=\"75.5277\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#1E4999\"/><stop offset=\"1\" stop-color=\"#1B3B6C\"/></linearGradient></defs></svg>"},"review":{"color":"#555555","svg":"<svg viewBox=\"1 1 22 22\"><path d=\"M3 3h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H10l-5 5v-5H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z\" style=\"fill:var(--mbu-text,currentColor)\"/><path d=\"M6 7.5h12M6 10.5h12M6 13.5h8\" stroke=\"var(--mbu-bg,#fff)\" stroke-width=\"1.5\" stroke-linecap=\"round\" style=\"stroke:var(--mbu-bg,#fff)\"/></svg>"},"twitter":{"color":"#000000","svg":"<svg viewBox=\"458.78 184.6 852 852\"><path transform=\"translate(52.39 -25.06)\" d=\"M485.39 356.79l230.07 307.62L483.94 914.52h52.11l202.7-218.98 163.77 218.98h177.32L836.82 589.6l215.5-232.81h-52.11L813.54 558.46 662.71 356.79zM562.02 395.17h81.46l359.72 480.97h-81.46z\" fill-rule=\"evenodd\" style=\"fill:var(--mbu-text,currentColor)\"/></svg>"},"facebook":{"color":"#0866FF","svg":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#0866FF\"/><path d=\"M15.12 7.6h-1.7c-.9 0-1.12.43-1.12 1.1V10h2.8l-.4 2.85h-2.4v11.1a12 12 0 0 1-3 0v-11.1H7.2V10h2.1V8.3c0-2.45 1.5-3.8 3.7-3.8.9 0 1.7.07 2.12.12z\" fill=\"#fff\"/></svg>"},"lastfm":{"color":"#D51007","svg":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#D51007\"/><path transform=\"translate(4.2 4.2) scale(.65)\" fill=\"#fff\" d=\"M10.584 17.21l-.88-2.392s-1.43 1.594-3.573 1.594c-1.897 0-3.244-1.649-3.244-4.288 0-3.382 1.704-4.591 3.381-4.591 2.42 0 3.189 1.567 3.849 3.574l.88 2.749c.88 2.666 2.529 4.81 7.285 4.81 3.409 0 5.718-1.044 5.718-3.793 0-2.227-1.265-3.381-3.630-3.931l-1.758-.385c-1.21-.275-1.567-.77-1.567-1.595 0-.934.742-1.484 1.952-1.484 1.32 0 2.034.495 2.144 1.677l2.749-.33c-.22-2.474-1.924-3.492-4.729-3.492-2.474 0-4.893.935-4.893 3.932 0 1.87.907 3.051 3.189 3.601l1.87.44c1.402.33 1.869.907 1.869 1.704 0 1.017-.99 1.43-2.86 1.43-2.776 0-3.930-1.457-4.590-3.464l-.907-2.75c-1.155-3.573-2.997-4.893-6.653-4.893C2.144 5.333 0 7.890 0 12.233c0 4.180 2.144 6.434 5.993 6.434 3.106 0 4.591-1.457 4.591-1.457z\"/></svg>"},"secondhandsongs":{"color":"#0F9DAB","svg":"<svg viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"4\" fill=\"#0F9DAB\"/><path d=\"M12.4 4.6L6.6 9.3C9 11.2 10.5 11.5 12.3 11.9C14.5 12.4 16 12.6 18.4 13.9L12.6 18.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5.4\" stroke-linejoin=\"round\"/><path d=\"M11.4 5.4L6.6 9.3C9 11.2 10.5 11.5 12.3 11.9C14.5 12.4 16 12.6 18.4 13.9L13.6 17.4\" fill=\"none\" stroke=\"#0F9DAB\" stroke-width=\"2.6\" stroke-linejoin=\"miter\"/><ellipse cx=\"14.9\" cy=\"4.8\" rx=\"3.4\" ry=\"2.6\" transform=\"rotate(-28 14.9 4.8)\" fill=\"#fff\"/><ellipse cx=\"10.3\" cy=\"18.6\" rx=\"3.7\" ry=\"2.8\" transform=\"rotate(-28 10.3 18.6)\" fill=\"#fff\"/></svg>"},"genius":{"color":"#CC2229","svg":"<svg viewBox=\"1085 490 820 870\"><path fill=\"#CC2229\" d=\"M1840 625C1855 618 1870 620 1865 640C1850 720 1700 950 1670 1005C1630 1075 1550 1180 1515 1225C1450 1305 1380 1360 1375 1345C1380 1335 1392 1325 1395 1315C1400 1295 1430 1270 1430 1255C1425 1240 1410 1270 1398 1275C1395 1265 1420 1225 1422 1210C1425 1195 1450 1140 1470 1060C1480 1010 1490 975 1488 960C1485 920 1450 915 1410 907C1365 898 1350 888 1330 883C1270 868 1180 850 1135 820C1112 805 1120 795 1155 790C1290 772 1430 760 1530 740C1640 718 1740 680 1840 625Z\"/><path style=\"fill:var(--mbu-text,currentColor)\" d=\"M1810 510C1830 505 1855 520 1855 550C1855 570 1848 572 1848 580C1852 595 1830 630 1810 645C1795 657 1775 663 1760 660C1730 654 1720 630 1720 605C1722 560 1765 515 1810 510Z\"/></svg>"},"viaf":{"color":"#2a6ebb","svg":"<svg viewBox=\"0 0 24 24\" fill=\"none\"><circle cx=\"8.6\" cy=\"8.6\" r=\"6.6\" stroke=\"#2a6ebb\" stroke-width=\"2.6\"/><circle cx=\"14\" cy=\"13.4\" r=\"5\" stroke=\"#5a9a2e\" stroke-width=\"2.3\"/><circle cx=\"12.6\" cy=\"18.6\" r=\"3.6\" stroke=\"#e8792b\" stroke-width=\"2\"/></svg>"},"youtube":{"color":"#FF0000","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FF0000\" d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg>"},"instagram":{"color":"#FF0069","svg":"<svg viewBox=\"0 0 24 24\"><defs><radialGradient id=\"ig-g\" cx=\".3\" cy=\"1.07\" r=\"1.2\"><stop offset=\"0\" stop-color=\"#FFDD55\"/><stop offset=\".1\" stop-color=\"#FFDD55\"/><stop offset=\".5\" stop-color=\"#FF543E\"/><stop offset=\"1\" stop-color=\"#C837AB\"/></radialGradient></defs><path fill=\"url(#ig-g)\" d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"/></svg>"},"imdb":{"color":"#F5C518","svg":"<svg viewBox=\"0 0 24 24\"><rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" fill=\"#000\"/><path fill=\"#F5C518\" d=\"M22.3781 0H1.6218C.7411.0583.0587.7437.0018 1.5953l-.001 20.783c.0585.8761.7125 1.543 1.5559 1.6191A.337.337 0 0 0 1.6016 24h20.7971a.4579.4579 0 0 0 .0437-.002c.8727-.0768 1.5568-.8271 1.5568-1.7085V1.7098c0-.8914-.696-1.6416-1.584-1.7078A.3294.3294 0 0 0 22.3781 0zm0 .496a1.2144 1.2144 0 0 1 1.1252 1.2139v20.5797c0 .6377-.4875 1.1602-1.1045 1.2145H1.6016c-.5967-.0543-1.0645-.5297-1.1053-1.1258V1.6284C.5371 1.0185 1.0184.5364 1.6217.496h20.7564zM4.7954 8.2603v7.3636H2.8899V8.2603h1.9055zm6.5367 0v7.3636H9.6707v-4.9704l-.6711 4.9704H7.813l-.6986-4.8618-.0066 4.8618h-1.668V8.2603h2.468c.0748.4476.1492.9694.2307 1.5734l.2712 1.8713.4407-3.4447h2.4817zm2.9772 1.3289c.0742.0404.122.108.1417.2034.0279.0953.0345.3118.0345.6442v2.8548c0 .4881-.0345.7867-.0955.8954-.0609.1152-.2304.1695-.5018.1695V9.5211c.204 0 .3457.0205.4211.0681zm-.0211 6.0347c.4543 0 .8006-.0265 1.0245-.0742.2304-.0477.4204-.1357.5694-.2648.1556-.1218.2642-.298.3251-.5219.0611-.2238.1021-.6648.1021-1.3224v-2.5832c0-.6986-.0271-1.1668-.0742-1.4039-.041-.237-.1431-.4543-.3126-.6437-.1695-.1973-.4198-.3324-.7456-.421-.3191-.0808-.8542-.1285-1.7694-.1285h-1.4244v7.3636h2.3051zm5.14-1.7827c0 .3523-.0199.5762-.0544.6708-.033.0947-.1894.1424-.3046.1424-.1086 0-.19-.0477-.2238-.1351-.041-.0887-.0609-.2986-.0609-.6238v-1.9469c0-.3324.0199-.5423.0543-.6237.0338-.0808.1086-.122.2171-.122.1153 0 .2709.0412.3114.1425.041.0947.0609.2986.0609.6032v1.8926zm-2.4747-5.5809v7.3636h1.7157l.1152-.4675c.1556.1894.3251.3324.5152.4271.1828.0881.4608.1357.678.1357.3047 0 .5629-.0748.7802-.237.2165-.1562.3589-.3462.4198-.5628.0543-.2173.0887-.543.0887-.9841v-2.0675c0-.4409-.0139-.7324-.0344-.8681-.0199-.1357-.0742-.2781-.1695-.4204-.1021-.1425-.2437-.251-.4272-.3325-.1834-.0742-.3999-.1152-.6576-.1152-.2172 0-.4952.0477-.6846.1285-.1835.0887-.353.2238-.5086.4007V8.2603h-1.8309z\"/></svg>"},"songkick":{"color":"#F80046","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#F80046\" d=\"M6.55 18.779c-1.855 0-3.372-.339-4.598-1.602l1.92-1.908c.63.631 1.74.853 2.715.853 1.186 0 1.739-.391 1.739-1.089 0-.291-.06-.529-.239-.717-.15-.154-.404-.273-.795-.324l-1.455-.205c-1.064-.152-1.891-.51-2.43-1.072-.555-.578-.84-1.395-.84-2.434C2.536 8.066 4.2 6.45 6.96 6.45c1.74 0 3.048.407 4.086 1.448L9.171 9.77c-.765-.766-1.77-.715-2.295-.715-1.039 0-1.465.597-1.465 1.125 0 .152.051.375.24.561.15.153.404.307.832.359l1.467.203c1.09.153 1.875.495 2.385 1.005.645.63.9 1.53.9 2.655 0 2.47-2.127 3.819-4.68 3.819l-.005-.003zM20.813 2.651C19.178 1.432 17.37.612 15.089.237v10.875l3.261-4.539h3.565l-4.095 5.72s.944 1.51 1.515 2.405c.586.899 1.139 1.14 1.965 1.14h.57v2.806h-.872c-1.812 0-2.9-.33-3.72-1.575-.504-.811-2.175-3.436-2.175-3.436v4.995H12.12V-.001H12c-3.852 0-6.509.931-8.811 2.652C-.132 5.137.001 8.451.001 11.997c0 3.547-.133 6.867 3.188 9.352C5.491 23.074 8.148 24 12 24s6.51-.927 8.812-2.651C24.131 18.865 24 15.544 24 11.997c0-3.546.132-6.859-3.188-9.346h.001z\"/></svg>"},"bandsintown":{"color":"#00CEC8","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#00CEC8\" d=\"M6.399 12.8v4.8H19.2v1.6H4.799V0H0v24h24V12.8H6.399Zm4.801-8H6.399v6.4H11.2V4.8Zm6.4 0h-4.8v6.4h4.8V4.8ZM24 0h-4.8v11.2H24V0Z\"/></svg>"},"napster":{"color":"#2259FF","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#2259FF\" d=\"M20.495 4.543c-.22 0-.438 0-.657.03h-.031l-.032-.03C17.93 2.21 15.02.798 12.015.798c-3.004 0-5.945 1.412-7.76 3.775l-.031.03h-.031c-.22-.03-.439-.03-.658-.03H2.16v2.394l-.032.03A3.628 3.628 0 0 0 0 10.282c0 1.412.844 2.701 2.127 3.284h.063v.062c.031 5.278 4.443 9.575 9.825 9.575s9.794-4.297 9.825-9.575v-.062l.032-.03C23.155 12.92 24 11.632 24 10.25c0-1.412-.845-2.7-2.128-3.284l-.032-.03V4.542zM6.821 5.34a7.443 7.443 0 0 1 5.194-2.117c1.94 0 3.818.767 5.195 2.117l.062.062-.094.061c-.375.215-.72.43-1.064.675l-.03.031-.032-.03c-.908-.461-2.347-.983-4.005-.983s-3.098.522-4.006.982l-.03.031-.032-.03a10.22 10.22 0 0 0-1.064-.676l-.188-.061zm12.329 8.195c0 3.866-3.223 7.027-7.166 7.027-3.942 0-7.134-3.16-7.134-7.027V7.458l.094.03c1.252.308 2.44 1.658 2.722 1.996.313-.338 1.784-1.658 4.35-1.658 2.565 0 4.036 1.35 4.35 1.658.28-.338 1.438-1.688 2.721-1.995l.094-.031v6.077z\"/></svg>"},"myspace":{"color":"#030303","svg":"<svg viewBox=\"0 0 24 24\"><path style=\"fill:var(--mbu-text,currentColor)\" d=\"M19.802 12.274A3.811 3.811 0 0023.62 8.47c0-2.101-1.71-3.795-3.818-3.795a3.816 3.816 0 00-3.818 3.81 3.817 3.817 0 003.818 3.811zm-8.602.705a3.43 3.43 0 003.435-3.424A3.43 3.43 0 0011.2 6.13a3.44 3.44 0 00-3.436 3.436A3.436 3.436 0 0011.2 13zm-7.8.635c1.71 0 3.093-1.38 3.093-3.081 0-1.704-1.395-3.084-3.105-3.084A3.086 3.086 0 00.3 10.539c0 1.7 1.387 3.078 3.095 3.078zm0 .705c-1.96 0-3.4 1.717-3.4 3.495v1.196c0 .17.138.31.31.31h6.18a.31.31 0 00.309-.31v-1.196c0-1.779-1.437-3.5-3.398-3.5zm7.8-.56c-2.18 0-3.78 1.915-3.78 3.891v1.331c0 .188.156.344.345.344h6.87a.344.344 0 00.342-.344V17.65c0-1.976-1.598-3.891-3.777-3.891zm8.602-.617c-2.422 0-4.197 2.126-4.197 4.323v1.477c0 .21.172.381.382.381h7.63c.21 0 .383-.171.383-.381v-1.477c-.001-2.197-1.776-4.323-4.198-4.323z\"/></svg>"},"vk":{"color":"#0077FF","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#0077FF\" d=\"m9.489.004.729-.003h3.564l.73.003.914.01.433.007.418.011.403.014.388.016.374.021.36.025.345.03.333.033c1.74.196 2.933.616 3.833 1.516.9.9 1.32 2.092 1.516 3.833l.034.333.029.346.025.36.02.373.025.588.012.41.013.644.009.915.004.98-.001 3.313-.003.73-.01.914-.007.433-.011.418-.014.403-.016.388-.021.374-.025.36-.03.345-.033.333c-.196 1.74-.616 2.933-1.516 3.833-.9.9-2.092 1.32-3.833 1.516l-.333.034-.346.029-.36.025-.373.02-.588.025-.41.012-.644.013-.915.009-.98.004-3.313-.001-.73-.003-.914-.01-.433-.007-.418-.011-.403-.014-.388-.016-.374-.021-.36-.025-.345-.03-.333-.033c-1.74-.196-2.933-.616-3.833-1.516-.9-.9-1.32-2.092-1.516-3.833l-.034-.333-.029-.346-.025-.36-.02-.373-.025-.588-.012-.41-.013-.644-.009-.915-.004-.98.001-3.313.003-.73.01-.914.007-.433.011-.418.014-.403.016-.388.021-.374.025-.36.03-.345.033-.333c.196-1.74.616-2.933 1.516-3.833.9-.9 2.092-1.32 3.833-1.516l.333-.034.346-.029.36-.025.373-.02.588-.025.41-.012.644-.013.915-.009ZM6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z\"/></svg>"},"weibo":{"color":"#E6162D","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#E6162D\" d=\"M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.737 5.439l-.002.004zM9.05 17.219c-.384.616-1.208.884-1.829.602-.612-.279-.793-.991-.406-1.593.379-.595 1.176-.861 1.793-.601.622.263.82.972.442 1.592zm1.27-1.627c-.141.237-.449.353-.689.253-.236-.09-.313-.361-.177-.586.138-.227.436-.346.672-.24.239.09.315.36.18.601l.014-.028zm.176-2.719c-1.893-.493-4.033.45-4.857 2.118-.836 1.704-.026 3.591 1.886 4.21 1.983.64 4.318-.341 5.132-2.179.8-1.793-.201-3.642-2.161-4.149zm7.563-1.224c-.346-.105-.57-.18-.405-.615.375-.977.42-1.804 0-2.404-.781-1.112-2.915-1.053-5.364-.03 0 0-.766.331-.571-.271.376-1.217.315-2.224-.27-2.809-1.338-1.337-4.869.045-7.888 3.08C1.309 10.87 0 13.273 0 15.348c0 3.981 5.099 6.395 10.086 6.395 6.536 0 10.888-3.801 10.888-6.82 0-1.822-1.547-2.854-2.915-3.284v.01zm1.908-5.092c-.766-.856-1.908-1.187-2.96-.962-.436.09-.706.511-.616.932.09.42.511.691.932.602.511-.105 1.067.044 1.442.465.376.421.466.977.316 1.473-.136.406.089.856.51.992.405.119.857-.105.992-.512.33-1.021.12-2.178-.646-3.035l.03.045zm2.418-2.195c-1.576-1.757-3.905-2.419-6.054-1.968-.496.104-.812.587-.706 1.081.104.496.586.813 1.082.707 1.532-.331 3.185.15 4.296 1.383 1.112 1.246 1.429 2.943.947 4.416-.165.48.106 1.007.586 1.157.479.165.991-.104 1.157-.586.675-2.088.241-4.478-1.338-6.235l.03.045z\"/></svg>"},"pandora":{"color":"#224099","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#224099\" d=\"M1.882 0v24H8.32a1.085 1.085 0 001.085-1.085v-4.61h1.612c7.88 0 11.103-4.442 11.103-9.636C22.119 2.257 17.247 0 12.662 0H1.882Z\"/></svg>"},"ebay":{"color":"#E53238","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#E53238\" d=\"M6.056 12.132v-4.92h1.2v3.026c.59-.703 1.402-.906 2.202-.906 1.34 0 2.828.904 2.828 2.855 0 .233-.015.457-.06.668.24-.953 1.274-1.305 2.896-1.344.51-.018 1.095-.018 1.56-.018v-.135c0-.885-.556-1.244-1.53-1.244-.72 0-1.245.3-1.305.81h-1.275c.136-1.29 1.5-1.62 2.686-1.62 1.064 0 1.995.27 2.415 1.02l-.436-.84h1.41l2.055 4.125 2.055-4.126H24l-3.72 7.305h-1.346l1.07-2.04-2.33-4.38c.13.255.2.555.2.93v2.46c0 .346.01.69.04 1.005H16.8a6.543 6.543 0 01-.046-.765c-.603.734-1.32.96-2.32.96-1.48 0-2.272-.78-2.272-1.695 0-.15.015-.284.037-.405-.3 1.246-1.36 2.086-2.767 2.086-.87 0-1.694-.315-2.2-.93 0 .24-.015.494-.04.734h-1.18c.02-.39.04-.855.04-1.245v-1.05h-4.83c.065 1.095.818 1.74 1.853 1.74.718 0 1.355-.3 1.568-.93h1.24c-.24 1.29-1.61 1.725-2.79 1.725C.95 15.009 0 13.822 0 12.232c0-1.754.982-2.91 3.116-2.91 1.688 0 2.93.886 2.94 2.806v.005zm9.137.183c-1.095.034-1.77.233-1.77.95 0 .465.36.97 1.305.97 1.26 0 1.935-.69 1.935-1.814v-.13c-.45 0-.99.006-1.484.022h.012zm-6.06 1.875c1.11 0 1.876-.806 1.876-2.02s-.768-2.02-1.893-2.02c-1.11 0-1.89.806-1.89 2.02s.765 2.02 1.875 2.02h.03zm-4.35-2.514c-.044-1.125-.854-1.546-1.725-1.546-.944 0-1.694.474-1.815 1.546z\"/></svg>"},"creativecommons":{"color":"#000000","svg":"<svg viewBox=\"0 0 24 24\"><path style=\"fill:var(--mbu-text,currentColor)\" d=\"M11.983 0c-3.292 0-6.19 1.217-8.428 3.485C1.25 5.819 0 8.844 0 12c0 3.189 1.217 6.148 3.522 8.45C5.827 22.75 8.822 24 11.983 24c3.16 0 6.222-1.25 8.593-3.583C22.815 18.214 24 15.287 24 12c0-3.255-1.186-6.214-3.458-8.483C18.238 1.217 15.275 0 11.983 0zm.033 2.17c2.7 0 5.103 1.02 6.98 2.893 1.843 1.841 2.83 4.274 2.83 6.937 0 2.696-.954 5.063-2.798 6.872-1.943 1.906-4.444 2.926-7.012 2.926-2.601 0-5.038-1.019-6.914-2.893-1.877-1.875-2.93-4.34-2.93-6.905 0-2.597 1.053-5.063 2.93-6.97 1.844-1.874 4.214-2.86 6.914-2.86zM8.68 8.278C6.723 8.278 5.165 9.66 5.165 12c0 2.38 1.465 3.722 3.581 3.722 1.358 0 2.516-.744 3.155-1.874l-1.491-.758c-.333.798-.839 1.037-1.478 1.037-1.105 0-1.61-.917-1.61-2.126 0-1.21.426-2.127 1.61-2.127.32 0 .96.173 1.332.97l1.597-.838c-.68-1.236-1.837-1.728-3.181-1.728zm6.932 0c-1.957 0-3.514 1.382-3.514 3.722 0 2.38 1.464 3.722 3.58 3.722 1.359 0 2.516-.744 3.155-1.874l-1.49-.758c-.333.798-.84 1.037-1.478 1.037-1.105 0-1.611-.917-1.611-2.126 0-1.21.426-2.127 1.61-2.127.32 0 .96.173 1.332.97l1.597-.838c-.68-1.236-1.837-1.728-3.181-1.728z\"/></svg>"},"commons":{"color":"#006699","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#006699\" d=\"M9.048 15.203a2.952 2.952 0 1 1 5.904 0 2.952 2.952 0 0 1-5.904 0zm11.749.064v-.388h-.006a8.726 8.726 0 0 0-.639-2.985 8.745 8.745 0 0 0-1.706-2.677l.004-.004-.186-.185-.044-.045-.026-.026-.204-.204-.006.007c-.848-.756-1.775-1.129-2.603-1.461-1.294-.519-2.138-.857-2.534-2.467.443.033.839.174 1.13.481C15.571 6.996 11.321 0 11.321 0s-1.063 3.985-2.362 5.461c-.654.744.22.273 1.453-.161.279 1.19.77 2.119 1.49 2.821.791.771 1.729 1.148 2.556 1.48.672.27 1.265.508 1.767.916l-.593.594-.668-.668-.668 2.463 2.463-.668-.668-.668.6-.599a6.285 6.285 0 0 1 1.614 3.906h-.844v-.944l-2.214 1.27 2.214 1.269v-.944h.844a6.283 6.283 0 0 1-1.614 3.906l-.6-.599.668-.668-2.463-.668.668 2.463.668-.668.6.6a6.263 6.263 0 0 1-3.907 1.618v-.848h.945L12 18.45l-1.27 2.214h.944v.848a6.266 6.266 0 0 1-3.906-1.618l.599-.6.668.668.668-2.463-2.463.668.668.668-.6.599a6.29 6.29 0 0 1-1.615-3.906h.844v.944l2.214-1.269-2.214-1.27v.944h-.843a6.292 6.292 0 0 1 1.615-3.906l.6.599-.668.668 2.463.668-.668-2.463-.668.668-2.359-2.358-.23.229-.044.045-.185.185.004.004a8.749 8.749 0 0 0-2.345 5.662h-.006v.649h.006a8.749 8.749 0 0 0 2.345 5.662l-.004.004.185.185.045.045.045.045.185.185.004-.004a8.73 8.73 0 0 0 2.677 1.707 8.75 8.75 0 0 0 2.985.639V24h.649v-.006a8.75 8.75 0 0 0 2.985-.639 8.717 8.717 0 0 0 2.677-1.707l.004.004.187-.187.044-.043.043-.044.187-.186-.004-.004a8.733 8.733 0 0 0 1.706-2.677 8.726 8.726 0 0 0 .639-2.985h.006v-.259z\"/></svg>"},"googleplay":{"color":"#414141","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#01875F\" d=\"M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z\"/></svg>"},"listenbrainz":{"color":"#353070","svg":"<svg viewBox=\"-3 4 152 152\"><path d=\"m70.354 7.823-61 35v74l61 35z\" fill=\"#353070\"/><path d=\"m75.354 7.823v144l61-35v-74z\" fill=\"#eb743b\"/><path d=\"m108.53 113.927a6.11 6.11 0 0 0 -8.631-.662 6.12 6.12 0 0 0 -2.087 5.396c-1.949.701-4.258 1.366-5.328 1.332-.822-.043-1.302-.345-2.224-.971-1.172-.795-2.418-1.512-4.149-1.847 2.936-2.761 6.009-6.83 8.584-12.834a6.15 6.15 0 0 0 5.039-2.972c1.724-2.896.773-6.659-2.124-8.394a6.133 6.133 0 0 0 -3.134-.864 6.154 6.154 0 0 0 -5.261 2.986 6.079 6.079 0 0 0 -.678 4.636 6.075 6.075 0 0 0 2.302 3.429c-4.053 9.218-9.219 13.08-12.565 14.685a2.016 2.016 0 0 0 -.361.168c-1.186.531-2.05.704-2.558.808v4c.275-.03 1.884-.118 4.247-1.192 5.347-1.357 6.839-.354 8.407.709 1.021.692 2.291 1.554 4.263 1.655.099.006.204.009.308.009 2.11 0 5.172-1.022 7.021-1.723a6.132 6.132 0 0 0 4.285 1.75 6.112 6.112 0 0 0 3.983-1.476 6.072 6.072 0 0 0 2.119-4.176 6.072 6.072 0 0 0 -1.458-4.452m-15.873-16.776a2.114 2.114 0 0 1 3.632 2.165 2.097 2.097 0 0 1 -1.817 1.032c-.379 0-.755-.105-1.084-.301a2.092 2.092 0 0 1 -.964-1.294 2.101 2.101 0 0 1 .233-1.602m12.602 22.363a2.121 2.121 0 0 1 -2.981-.225 2.116 2.116 0 0 1 .231-2.981 2.08 2.08 0 0 1 1.373-.512 2.117 2.117 0 0 1 2.109 2.278 2.086 2.086 0 0 1 -.732 1.44m1.045-81.487a6.088 6.088 0 0 0 -2.708-3.844 6.12 6.12 0 0 0 -3.264-.944 6.076 6.076 0 0 0 -5.174 2.85 6.108 6.108 0 0 0 .144 6.758c-3.646 4.124-8.707 4.314-9.943 4.293-3.692-1.604-7.234-2.164-10.005-2.317v3.996c2.442.144 5.553.686 8.748 2.136.005.002.01.002.015.005 3.445 1.562 6.334 3.927 8.607 7.041a6.364 6.364 0 0 0 -.381.538c-1.796 2.854-.943 6.643 1.903 8.444.98.622 2.111.951 3.269.951a6.105 6.105 0 0 0 5.183-2.851c1.806-2.851.951-6.642-1.908-8.453-1.384-.872-3.092-1.114-4.667-.755-1.538-2.155-3.323-4.017-5.345-5.567 2.517-.778 5.401-2.268 7.78-5.095a6.18 6.18 0 0 0 1.77.266 6.08 6.08 0 0 0 5.172-2.848 6.053 6.053 0 0 0 .804-4.604m-10.57 22.647a2.128 2.128 0 0 1 2.916-.656 2.12 2.12 0 0 1 .66 2.919 2.115 2.115 0 0 1 -2.919.661 2.128 2.128 0 0 1 -.657-2.924m6.379-20.187c-.6.951-1.937 1.271-2.912.653l-.096-.062a2.107 2.107 0 0 1 -.557-2.851 2.093 2.093 0 0 1 1.784-.98 2.11 2.11 0 0 1 1.781 3.24\" fill=\"#fffedb\"/><path d=\"m115 79.011a6.036 6.036 0 0 0 2.11 2.649 6.098 6.098 0 0 0 3.55 1.14 6.083 6.083 0 0 0 5.173-2.848 6.064 6.064 0 0 0 .805-4.605 6.103 6.103 0 0 0 -2.709-3.844 6.128 6.128 0 0 0 -3.266-.944c-.125 0-.25.008-.375.018-.71-3.158-.919-7.769.035-11.265.113.011.225.024.337.024a6.08 6.08 0 0 0 5.173-2.848 6.062 6.062 0 0 0 .805-4.604 6.103 6.103 0 0 0 -2.709-3.844 6.128 6.128 0 0 0 -3.266-.944 6.079 6.079 0 0 0 -5.173 2.85 6.104 6.104 0 0 0 1.025 7.764c.021.02.048.037.071.059-1.349 4.518-1.145 10.324-.036 14.417-.144.132-.294.254-.426.399a6.327 6.327 0 0 0 -.634.825 6.2 6.2 0 0 0 -.71 1.578c-3.371.488-5.198 1.671-6.824 2.729-2.035 1.324-3.961 2.572-9.636 2.666-1.963-.23-3.552-.178-5.29-.116-1.43.052-2.91.105-4.848.003-1.335-.071-2.104-.882-3.458-2.424-1.803-2.055-4.219-4.648-9.369-5.022v4c3.295.299 4.796 1.887 6.356 3.667 1.487 1.694 3.175 3.615 6.256 3.782 2.118.114 3.76.052 5.208.001 2.491-.092 4.453-.161 7.855.683 2.608.644 12.099 9.674 14.774 14.323-.109.142-.219.282-.314.434-1.743 2.755-1.026 6.385 1.62 8.251.072.052.151.104.283.191.981.621 2.11.948 3.267.948a6.081 6.081 0 0 0 5.173-2.849 6.06 6.06 0 0 0 .805-4.603 6.1 6.1 0 0 0 -2.709-3.845 6.128 6.128 0 0 0 -4.809-.749c-2.56-4.188-8.652-10.455-13.189-13.792 1.813-.628 3.05-1.436 4.212-2.188 1.427-.93 2.614-1.69 4.857-2.067m3.88-26.926a2.096 2.096 0 0 1 1.783-.98c.4 0 .79.113 1.125.325.481.304.813.775.937 1.33a2.08 2.08 0 0 1 -.28 1.584c-.597.951-1.938 1.273-2.912.653l-.093-.062a2.105 2.105 0 0 1 -.56-2.85m0 23.463a2.096 2.096 0 0 1 1.783-.98c.4 0 .79.112 1.125.326.481.304.813.774.937 1.329a2.083 2.083 0 0 1 -.28 1.585c-.597.95-1.938 1.272-2.912.652l-.093-.062a2.105 2.105 0 0 1 -.56-2.85m0 26.304a2.099 2.099 0 0 1 1.783-.98c.4 0 .79.113 1.125.326.481.304.813.775.937 1.33a2.08 2.08 0 0 1 -.28 1.584c-.597.951-1.938 1.271-2.912.653l-.093-.062a2.107 2.107 0 0 1 -.56-2.851\" fill=\"#fffedb\"/><path d=\"m106.304 40.031a6.088 6.088 0 0 0 -2.708-3.844 6.12 6.12 0 0 0 -3.264-.944 6.076 6.076 0 0 0 -5.174 2.85 6.108 6.108 0 0 0 .144 6.758c-3.646 4.124-8.707 4.314-9.943 4.293-3.692-1.604-7.234-2.164-10.005-2.317v3.996c2.442.144 5.553.686 8.748 2.136.005.002.01.002.015.005 3.445 1.562 6.334 3.927 8.607 7.041a6.206 6.206 0 0 0 -.381.538c-1.796 2.854-.943 6.643 1.903 8.444.98.622 2.111.951 3.269.951a6.105 6.105 0 0 0 5.183-2.851c1.806-2.851.951-6.642-1.908-8.453-1.384-.872-3.092-1.114-4.667-.755-1.538-2.155-3.323-4.017-5.345-5.567 2.517-.778 5.401-2.268 7.78-5.095a6.18 6.18 0 0 0 1.77.266 6.08 6.08 0 0 0 5.172-2.849 6.05 6.05 0 0 0 .804-4.603m-10.57 22.647a2.128 2.128 0 0 1 2.916-.656 2.12 2.12 0 0 1 .66 2.919 2.115 2.115 0 0 1 -2.919.661 2.128 2.128 0 0 1 -.657-2.924m6.379-20.187c-.6.951-1.937 1.271-2.912.653l-.096-.062a2.107 2.107 0 0 1 -.557-2.851 2.093 2.093 0 0 1 1.784-.98 2.11 2.11 0 0 1 1.781 3.24\" fill=\"#fffedb\"/><path d=\"m53.783 101.537c-.239 0-.48-.072-.691-.219a1.21 1.21 0 0 1 -.29-1.684c.273-.387.519-.799.73-1.227a9.028 9.028 0 0 0 -.501-8.961 1.208 1.208 0 1 1 2.032-1.307c2.176 3.389 2.42 7.736.633 11.34a11.833 11.833 0 0 1 -.92 1.547 1.204 1.204 0 0 1 -.993.511m5.556 2.877a1.207 1.207 0 0 1 -.968-1.922c.453-.615.854-1.279 1.198-1.973a13.243 13.243 0 0 0 -1.251-13.846 1.207 1.207 0 1 1 1.937-1.441 15.643 15.643 0 0 1 1.478 16.357c-.404.818-.88 1.604-1.414 2.33a1.213 1.213 0 0 1 -.98.495m-10.994-5.928a1.21 1.21 0 0 1 -1.045-1.802 4.802 4.802 0 0 0 .18-4.369 1.208 1.208 0 0 1 2.193-1.01 7.22 7.22 0 0 1 -.271 6.57 1.209 1.209 0 0 1 -1.057.611\" fill=\"#eb743b\"/><path d=\"m66.082 44.24c-10.12 0-20.365 3.656-26.736 9.543-6.886 6.361-10.521 16.245-10.348 27.989a3.99 3.99 0 0 0 -3.41 3.941v18.119a4 4 0 0 0 4 4h2.033c.316 0 .619-.047.914-.115v1.602c0 2.209 1.565 4 3.495 4h1.898c1.93 0 3.495-1.791 3.495-4v-29.669c0-2.209-1.565-4-3.495-4h-1.898c-1.717 0-3.138 1.42-3.432 3.287.065-1.854.204-3.651.435-5.096 1.154-7.232 4.119-13.268 8.688-17.488 5.664-5.232 15.226-8.613 24.361-8.613 1.042 0 3.241.043 4.277.143v-3.49c-1.2-.116-3.163-.153-4.277-.153zm-34.459 59.188a2.652 2.652 0 0 1 -2.651-2.65v-12.01a2.651 2.651 0 0 1 2.651-2.652h.913v17.312z\" fill=\"#fffedb\"/></svg>"},"globe":{"color":"#6f7d75","svg":"<svg viewBox=\"2 2 20 20\" fill=\"none\" stroke=\"#6f7d75\" stroke-width=\"1.8\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18\"/></svg>"},"vimeo":{"color":"#2CABE2","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"#2CABE2\" d=\"M426.667,34.133c-69.036,0-121.735,61.071-136.273,118.533c-1.59,6.288,4.463,12.115,10.69,10.276 c13.693-4.045,31.867-6.925,40.686,2.331c9.465,9.934,8.803,33.955-1.767,64.257c-15.401,44.146-45.632,84.343-59.578,86.284 c-4.809,0.671-8.572-0.22-11.849-2.797c-14.681-11.546-18.96-54.354-23.099-95.753c-6.606-66.082-14.094-140.98-62.461-165.164 C109.427,15.304,6.227,142.823,1.87,148.27c-2.079,2.599-2.458,6.17-0.969,9.147l17.067,34.133 c2.549,5.099,9.565,6.265,13.628,2.256c14.128-13.933,39.399-31.429,48.778-24.729c23.297,16.641,38.427,77.207,53.059,135.779 c21.249,85.057,43.22,173.01,97.679,173.01c57.819,0,130.474-60.703,179.189-117.511c29.339-34.213,54.224-71.316,71.965-107.298 C501.996,213.039,512,176.705,512,145.067C512,68.435,469.141,34.133,426.667,34.133z\"/><path fill=\"#0099D4\" d=\"M256.711,460.8c-54.458,0-76.429-87.953-97.678-173.01c-14.634-58.572-29.763-119.139-53.06-135.779 c-8.021-5.73-27.662,6.238-42.019,18.539c6.803-3.029,12.798-4.059,16.419-1.472c23.297,16.641,38.427,77.207,53.059,135.779 c21.249,85.057,43.22,173.01,97.679,173.01c30.55,0,65.242-16.95,98.356-41.316C304.493,451.404,279.454,460.8,256.711,460.8z\"/></svg>"},"juno":{"color":"#77b72b","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#77b72b\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">juno</text></svg>"},"tower":{"color":"#ffd400","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#ffd400\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#e60012\">TR</text></svg>"},"yesasia":{"color":"#2a8a3e","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#2a8a3e\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">YA</text></svg>"},"cat45":{"color":"#e8581f","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#e8581f\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#fff\">45</text></svg>"},"bbc":{"color":"#000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect y=\"7\" width=\"7\" height=\"10\" fill=\"#000\"/><rect x=\"8.5\" y=\"7\" width=\"7\" height=\"10\" fill=\"#000\"/><rect x=\"17\" y=\"7\" width=\"7\" height=\"10\" fill=\"#000\"/><g font-family=\"Arial,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\"><text x=\"3.5\" y=\"15\">B</text><text x=\"12\" y=\"15\">B</text><text x=\"20.5\" y=\"15\">C</text></g></svg>"},"castalbums":{"color":"#7b1e3a","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#7b1e3a\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">CA</text></svg>"},"bnf":{"color":"#1a4e8c","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#1a4e8c\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">BnF</text></svg>"},"dnb":{"color":"#003366","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#003366\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">DNB</text></svg>"},"ibdb":{"color":"#1e5aa8","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#1e5aa8\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"14\" fill=\"#fff\">★</text></svg>"},"loc":{"color":"#fff","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#fff\" stroke=\"#c9d3e0\"/><path d=\"M4 7c3-1.5 6-1.5 8 0v12c-2-1.5-5-1.5-8 0z\" fill=\"#1f4f8f\"/><path d=\"M12 7c2-1.5 5-1.5 8 0M12 10c2-1.5 5-1.5 8 0M12 13c2-1.5 5-1.5 8 0M12 16c2-1.5 5-1.5 8 0\" stroke=\"#1f4f8f\" stroke-width=\"1.4\" fill=\"none\"/></svg>"},"imvdb":{"color":"#e0283c","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#e0283c\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"15\" fill=\"#fff\">V</text></svg>"},"jlyric":{"color":"#3b8fd8","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#3b8fd8\"/><path d=\"M10 17.5a2.5 2.5 0 1 1-1-2V6l8-2v9.5a2.5 2.5 0 1 1-1-2V7.2l-6 1.5z\" fill=\"#fff\"/></svg>"},"livefans":{"color":"#f39800","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#f39800\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">LF</text></svg>"},"maniadb":{"color":"#333","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#333\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">mdb</text></svg>"},"musicmoz":{"color":"#4c7a34","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#4c7a34\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">MM</text></svg>"},"musiksammler":{"color":"#0d6eb4","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#0d6eb4\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">MS</text></svg>"},"musixmatch":{"color":"#ff6050","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"12\" fill=\"#ff6050\"/><path d=\"M6 7l6 5 6-5v10l-6-5-6 5z\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linejoin=\"round\"/></svg>"},"muziekweb":{"color":"#f08a00","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#f08a00\"/><circle cx=\"12\" cy=\"12\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\" fill=\"#f08a00\"/><circle cx=\"12\" cy=\"12\" r=\"1.8\" fill=\"#fff\"/></svg>"},"tiktok":{"color":"#000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#000\"/><g transform=\"translate(5.6 5.2) scale(.55)\"><path transform=\"translate(-.8 -.6)\" fill=\"#25f4ee\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/><path transform=\"translate(.8 .6)\" fill=\"#fe2c55\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/><path fill=\"#fff\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></g></svg>"},"aoty":{"color":"#888888","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><image width=\"64\" height=\"64\" href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAJU0lEQVR4nO1bbUxTWRp+771rLf2gLTKzVZvB7gYHLIJQxUhYoApigNkgOwwR/Igmi1+YrKJZFUxIiGSraKbJSNzhh87SxDAQHCOroEhK2AAKlUEscdAEFJeCI9bbb0S4+0Nagba3ve29xM3u86s97znvx3PPueec954D8D8OhGkDBEGgx48fD9PpdHKr1Sqz2+2rZmZmxJOTk3y73Q4AAGw2G5YuXWpCUXSMzWYPczgcnUwm01ZWVj5HEGSGSf8YIaCmpib4xo0bGXq9PstqtaYZjcbPCYKg5hiCQHBw8Csul3tXLBY37tu371ZGRoaRbl9pJeDw4cPr+/r6DhgMhjybzcajUzeHwzELhcLamJiYqkuXLj2kSy8tBOzdu3ejTqcre/PmzbaZGUZ7LKAoSoSEhDTLZLKyK1eu3A9UX0AEnD59emVnZ+e3IyMjXzMd+EJgGAYSiaR+06ZNf6moqPi3v3r8JiAvL6+wv7//nN1uF/irgw6w2WxcJpOdqKurq/anPWUClEol/86dO/8YGhrK9scgE0AQBKRS6fXs7OzdRUVFZkptqVQuLi6WajSaRoPBsIaai4sDkUg0kJqamqlUKod9beMzASdPnpTfunXrn2az+bd+ebdI4PF4Y1lZWZkVFRU+zRQ+EVBcXCy/e/dui9lsFgbm3uKAz+cbtm7dmnr+/HmvJHgloLi4WNra2tqN4/gyetxbHAgEgtebN2+Ov3DhwhBZPZRMqFQq+RqNpvG/LXgAABzHQzUaTaNSqeST1cPIhARB1Or1+j/Q69oHxMbGQkxMDERERIBIJILR0VHabdjt9s9ev34dMTw8XOupjschkJeXV9jd3f13up3Kz8+HgwcPwooVK+aVW61WUKvVoFQqabWHIAisX79+f21t7ffu5G57wNGjR1d2dXU1Tk1Nseh0pqCgAMrLy4HPd+2VS5YsAblcDmKxGO7du0enWcBxXLFnz54fOjo6TAtlbt8Bjx49+s5qtXJp9QIACgsLvdbJy8sDiURCq12LxcJ78ODBt+5kLgTs3Llz4/Pnz2lf5a1du9bnwBQKBd3mYXR09Ovdu3fHLyx3IeDJkydlTGxsqATFBAHT09OITqcrW1g+j4DCwsL1b9++3Ua7daAWVHJyMnC5tI9AMBqN244cORI7t2weAY8fPz7AxNOXSCQQHR1NqQ1TvUCr1R6eW+YkoKamJhjH8TzarYJ/wTBBAAAAjuPfNDc3O7uXk4CGhoYMutNYDnxKBNhsNv7ly5e/cvx3EjA2NpbFhEEulwvJycmU2wkEAkhISGDAo/mxogAfUtc2my2NCWPenmRXV5ffbf2F1WrdDLOrYBQA4MyZM783mUyfM2GMLIj6+npQq9V+tQ0EZrN5+blz534HMEtAb2+vnGre3leQBaFWq+H27dse5VKpFCIjI2n3iSAIaGtr2wAwSwCO41/SbgUAEhISQCDwnDPt7+8HAACTyWWJ7kRKSgrdbjlsfgnw8R0QzoQRsqf/9OlT5++bN2/6pSMQ2O32VQCzBExNTTGS5/PW/R24du2ax3qOHSIDkADMEmCz2YLo1h4ZGQlSqdSjfO7YHxgYINXFxDBwxOwggHYD3rruxMTEvP89PT1+6/IHjphJc4KBgMzp69evu5Q1NjaS6mKxaM3NOIECAAQF0TsCxGIxxMXFeZQ3NTW5lDU0NHisj2EY7b3AEbODAFrHgDdnW1paXMosFgsYjZ4//zNAgA0A4DcAABiGjdGpnMzZoaEhCA93P+u2t7dDZmYmZZ1+4iXARwKe0aWVxWKRvrWlUqnbIeANoaGhsGHDBuju7g7Au49gs9nDALNDICQk5BdatMKHJ4VhpJ8bAtJNF4RC4S8AswRER0drEYSe0zJMrdzo1I0gCCQmJnYDzG4JCYJAY2Nj9UajMeAd4f379yE0NDRQNR6Rnp4Oz54FNmL5fL6+r69vJQAQKAAAgiAzQUFBdwN1Lj4+ntHgAejpBRwOpxUACIDZlyAAgFgsbhwfHy8IRLG3Jau76c8d1qxZ4/LpzAGFQgHV1X6dhnFCLBY7V11OAnJycm4NDg6aA8kLkj2dV69ewf79+33SU15eDvn5+W5lGzduhGXLlrkspX0Fh8MxHThw4KZjNepcCu/atcsoEok8fkX1hvDwcFi9erVHOZXvfW1tbaTyQIaBUCj8MT093eL4P28vEBkZWYWiqF+pIW/d31tQc6HRaEjl/hKAYRgRHR393dyyeQRUV1c/FAqFzf4oT0pKIpV3dnb6rOv9+/eku8OUlBTwZ9oWCAS3q6qqfp5b5rIbjIiIKENR6pvEly9fepT19PSA2Uzp9Bq0t7d7lJlMJqCaw8QwjIiKiipbWO4SqVqtvh8WFvYTJe0AoFKpQKvVupVRefoOeCJgcnISSktLKeuTSCQ/Xb161WUd7XbNmp2d/a+RkZH9VA5ImM1mqKurg4mJCQgODgYWiwVGoxG0Wi2cOnWKssPj4+OAoiiEhoYCm82GwcFBqK2thZKSEujt7aWki8vlmpKSkjLcHZDwOJByc3P//PDhw++ZSpcvFhAEgbi4uEJPR2lJ3yRbtmxpGBoa2s6Ma4uDVatWNbS2tv7Jk5z0bbd9+/bdIpGIPGP5CUMkEg3k5OTsIatDSkBRUZE5MTExUyAQvKbXNeYhEAh+TUxMzPR2eNrrfKdSqYZTU1PTeTyegT73mAWPx3ujUCjSVSrVsLe6Pq8mTpw4EdfS0tKM4ziz270AIRAIflUoFOkXL170aarwOXXT0dGhLygoqB8fH0+z2+2f+e8icxCJRANpaWmKysrKJ7628evCRFNT0w8vXrzY/qlMkQiCQFhYWENOTs4eRi9MzEVubm6hTqf7m91uF/mrgw6w2WyDTCb7q79XZvzOXg4MDGgPHTpUYzAYvrBYLGsIgmD8EuZcYBhGSCSS+szMzD9WVVX5vtVcAFqc3rFjR/zg4GCZ0WjcNj09zSgRGIYRAoHgdlRUVJm7tT1V0OrssWPHYru6ug7jOP6NzWYjPadPFRwOxyQUCn+Uy+XfqVSqn7238A2MPK3m5mZudXX1V3q9PstisWw2m83LqR7ARFEUeDyensvlti5fvryxtLT05rp16yzeW1LDYoxbpKSk5AutVrvBcXl6enpa/O7du3mXp1kslgnDMOflablc3n327NkXMJu9/T8Ywn8AVr9kXG+HsnwAAAAASUVORK5CYII=\"/></svg>"},"muzikum":{"color":"#222","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#222\"/><path d=\"M6 15v-3a6 6 0 0 1 12 0v3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/><rect x=\"5\" y=\"14\" width=\"3.5\" height=\"5\" rx=\"1.5\" fill=\"#fff\"/><rect x=\"15.5\" y=\"14\" width=\"3.5\" height=\"5\" rx=\"1.5\" fill=\"#fff\"/></svg>"},"nla":{"color":"#00205b","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#00205b\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">NLA</text></svg>"},"ocremix":{"color":"#1d1d1d","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#1d1d1d\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#f58220\">OC</text></svg>"},"openlibrary":{"color":"#4a86c5","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#4a86c5\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#fff\">OPEN</text></svg>"},"googleplus":{"color":"#dd4b39","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#dd4b39\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#fff\">G+</text></svg>"},"setlistfm":{"color":"#86c540","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#86c540\"/><path d=\"M10 17.5a2.5 2.5 0 1 1-1-2V6l8-2v9.5a2.5 2.5 0 1 1-1-2V7.2l-6 1.5z\" fill=\"#fff\"/></svg>"},"snac":{"color":"#1c5873","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#1c5873\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#f3e4c5\">SNAC</text></svg>"},"sonyjp":{"color":"#000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#000\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#fff\">SONY</text></svg>"},"whosampled":{"color":"#ffe500","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#ffe500\"/><circle cx=\"7\" cy=\"12\" r=\"5\" fill=\"#333\"/><circle cx=\"17\" cy=\"12\" r=\"5\" fill=\"#333\"/><circle cx=\"7\" cy=\"12\" r=\"1.2\" fill=\"#fff\"/><circle cx=\"17\" cy=\"12\" r=\"1.2\" fill=\"#fff\"/></svg>"},"worldcat":{"color":"#888888","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M12 4a8 8 0 0 1 7 4\" stroke=\"#6b3fa0\"/><path d=\"M20 12a8 8 0 0 1-4 7\" stroke=\"#e07b25\"/><path d=\"M12 20a8 8 0 0 1-7-4\" stroke=\"#3a9a3a\"/><path d=\"M4 12a8 8 0 0 1 4-7\" stroke=\"#1a7ab8\"/><path d=\"M17 6a8 8 0 0 1 2.5 8\" stroke=\"#b0207e\"/></g></svg>"},"juchify":{"color":"#d54055","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\"><image width=\"48\" height=\"48\" href=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4Ij48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImJnIiBjeD0iNTAlIiBjeT0iNDYlIiByPSI2NiUiPjxzdG9wIHN0b3AtY29sb3I9IiM2MzIyMzgiLz48c3RvcCBvZmZzZXQ9Ii40MyIgc3RvcC1jb2xvcj0iIzQyMWUyYyIvPjxzdG9wIG9mZnNldD0iLjc4IiBzdG9wLWNvbG9yPSIjMjUxYTIyIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTcxMjE4Ii8+PC9yYWRpYWxHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InJlZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjgiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjZTQ1YjZjIi8+PHN0b3Agb2Zmc2V0PSIuMzgiIHN0b3AtY29sb3I9IiNkNTQwNTUiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjYzMzMzUwIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjYTgyZDQ4Ii8+PC9saW5lYXJHcmFkaWVudD48cmFkaWFsR3JhZGllbnQgaWQ9ImxpZ2h0Ij48c3RvcCBzdG9wLWNvbG9yPSIjZjE2YjdiIiBzdG9wLW9wYWNpdHk9Ii43Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZjE2YjdiIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD0ic2hhZGUiPjxzdG9wIHN0b3AtY29sb3I9IiM4ZTE3M2IiIHN0b3Atb3BhY2l0eT0iLjY1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjOGUxNzNiIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmFzZSIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmNmM5ZDQiLz48c3RvcCBvZmZzZXQ9Ii4yMyIgc3RvcC1jb2xvcj0iI2U4ZDRkYyIvPjxzdG9wIG9mZnNldD0iLjQ2IiBzdG9wLWNvbG9yPSIjYzVjYWNhIi8+PHN0b3Agb2Zmc2V0PSIuNzciIHN0b3AtY29sb3I9IiM5YjhkOTUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4MDYzNmYiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGlkPSJzaWxob3VldHRlIiBkPSJNMjcuNCA5LjIgQzI4LjggOS4xIDI5IDExLjQgMjggMTMuMSBDMjcuMyAxNC43IDI1LjYgMTUuNCAyNS42IDE3LjQgQzI1LjYgMjAgMjguMSAyMSAyOS45IDIzLjEgQzMyLjEgMjUuNiAzMi41IDI4LjEgMzAuMSAzMC40IEMyOC41IDMyIDI1LjMgMzIgMjIuNyAzMS44IEMxOS41IDMyIDE2LjcgMzAuNSAxNi4xIDI3LjcgQzE1LjQgMjUuMyAxNi40IDIzLjYgMTguNCAyMi4yIEMxNy44IDE5LjkgMTguNiAxNy43IDIwLjEgMTUuNyBDMjAuNSAxMy4yIDIzIDExLjEgMjcuNCA5LjJaIi8+PGNsaXBQYXRoIGlkPSJjbGlwIj48dXNlIGhyZWY9IiNzaWxob3VldHRlIi8+PC9jbGlwUGF0aD48L2RlZnM+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiBmaWxsPSJ1cmwoI2JnKSIvPjx1c2UgaHJlZj0iI3NpbGhvdWV0dGUiIGZpbGw9InVybCgjcmVkKSIvPjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwKSI+PGVsbGlwc2UgY3g9IjI1LjgiIGN5PSIxMi41IiByeD0iNCIgcnk9IjUiIGZpbGw9InVybCgjbGlnaHQpIi8+PGVsbGlwc2UgY3g9IjIwLjYiIGN5PSIxOC41IiByeD0iMy44IiByeT0iNi41IiBmaWxsPSJ1cmwoI2xpZ2h0KSIvPjxlbGxpcHNlIGN4PSIyNCIgY3k9IjIzLjciIHJ4PSI0IiByeT0iNSIgZmlsbD0idXJsKCNsaWdodCkiLz48ZWxsaXBzZSBjeD0iMTkuNCIgY3k9IjI4IiByeD0iNCIgcnk9IjQiIGZpbGw9InVybCgjbGlnaHQpIi8+PGVsbGlwc2UgY3g9IjI1LjUiIGN5PSIxNy4zIiByeD0iNCIgcnk9IjQiIGZpbGw9InVybCgjc2hhZGUpIi8+PGVsbGlwc2UgY3g9IjI4LjUiIGN5PSIyNyIgcng9IjQiIHJ5PSI0IiBmaWxsPSJ1cmwoI3NoYWRlKSIvPjwvZz48cGF0aCBkPSJNMTguMiAzMS43IFEyNCAzMCAyOS45IDMxLjcgTDMwIDMzLjEgUTI5LjMgMzQuOCAyNi40IDM1LjcgUTI1LjEgMzcgMjMuMiAzNi42IFEyMS43IDM2LjUgMjEgMzUuNSBRMTguNCAzNC45IDE4IDMzLjFaIiBmaWxsPSJ1cmwoI2Jhc2UpIi8+PC9zdmc+\"/></svg>"}};
  function stIcon(name, size) { var i = ST_ICONS[name]; if (!i) return ''; size = size || 16; return i.svg.replace(/<svg\b([^>]*)>/, function (m, a) { a = a.replace(/\s(?:width|height)="[^"]*"/g, ''); var ns = /\bxmlns=/.test(a) ? '' : ' xmlns="http://www.w3.org/2000/svg"'; return '<svg' + a + ns + ' width="' + size + '" height="' + size + '">'; }); }
  function stColor(name) { return (ST_ICONS[name] && ST_ICONS[name].color) || ''; }
  // </ST-ICONS>

  const LOG = mbuLog({ name: NAME, version: VER, key: 'fuzzy_logic:logwin', history: { prefix: 'fl:session:', auto: true } });
  LOG.info(mbuStartupInfo(NAME));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const xesc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

  // ── settings ──────────────────────────────────────────────────────────────
  const SOURCES = {
    bandcamp: 'Bandcamp', discogs: 'Discogs', deezer: 'Deezer', apple: 'Apple Music', allmusic: 'AllMusic',
    beatport: 'Beatport', juno: 'Juno', wikidata: 'Wikidata', soundcloud: 'SoundCloud', vocadb: 'VocaDB', lastfm: 'Last.fm',
    youtube: 'YouTube', rym: 'RateYourMusic', aoty: 'Album of the Year',
  };
  const DOMAIN = {
    bandcamp: 'bandcamp.com', discogs: 'discogs.com', deezer: 'deezer.com', apple: 'music.apple.com', allmusic: 'allmusic.com',
    beatport: 'beatport.com', juno: 'juno.co.uk', wikidata: 'wikidata.org', soundcloud: 'soundcloud.com', vocadb: 'vocadb.net', lastfm: 'last.fm',
    youtube: 'youtube.com', rym: 'rateyourmusic.com', aoty: 'albumoftheyear.org',
  };
  // one rule per line, `left → a; b`; /re/ on the left is a regex ($1 works on the right). The right side is never
  // empty: dropping a tag is what the ignore list is for
  const DEFAULT_MAPPER = [
    'Folk, World, & Country → folk; world; country',
    'Funk / Soul → funk; soul',
    'Stage & Screen → soundtrack',
    'Brass & Military → brass band; military',
    "Children's → children's music",
  ].join('\n');
  const DEFAULTS = {
    sources: Object.fromEntries(Object.keys(SOURCES).map(k => [k, true])),
    mapper: DEFAULT_MAPPER,
    ignore: 'seen live\nfavorites\nnon-music\n/^\\d+$/',
    favourites: '',
    genresOnly: true,
    background: false,
    autoRead: false,
    propRG: false,
    propRec: false,
  };
  const loadCfg = () => {
    let c = {};
    try { c = JSON.parse(GM_getValue('fuzzy_logic:cfg', '{}')) || {}; } catch (e) { /* default */ }
    return Object.assign({}, DEFAULTS, c, { sources: Object.assign({}, DEFAULTS.sources, c.sources || {}) });
  };
  let CFG = loadCfg();
  const saveCfg = () => GM_setValue('fuzzy_logic:cfg', JSON.stringify(CFG));
  const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);

  // ── mapper ────────────────────────────────────────────────────────────────
  function parseRules(text) {
    const out = [];
    for (const line of lines(text)) {
      if (line.startsWith('#')) continue;
      const m = line.match(/^(.*?)\s*(?:→|->)\s*(.*)$/);
      if (!m) continue;
      const left = m[1].trim(), right = m[2].split(';').map(s => s.trim()).filter(Boolean);
      if (!left || !right.length) continue;   // nothing on the right is the ignore list's job
      const re = left.match(/^\/(.+)\/([a-z]*)$/);
      let rx = null;
      if (re) { try { rx = new RegExp(re[1], re[2].includes('i') ? re[2] : re[2] + 'i'); } catch (e) { LOG.warn('Bad mapper regex: ' + left); continue; } }
      out.push({ src: left, left: left.toLowerCase(), rx, right });
    }
    return out;
  }
  const rulesText = rows => rows.filter(r => r.src.trim() && r.right.length).map(r => r.src.trim() + ' → ' + r.right.join('; ')).join('\n');
  function parseIgnore(text) {
    return lines(text).map(s => {
      const re = s.match(/^\/(.+)\/([a-z]*)$/);
      if (re) { try { return new RegExp(re[1], re[2].includes('i') ? re[2] : re[2] + 'i'); } catch (e) { return null; } }
      return s.toLowerCase();
    }).filter(Boolean);
  }
  function mapTag(tag, rules) {
    const t = tag.trim();
    for (const r of rules) {
      if (r.rx) {
        const m = t.match(r.rx);
        if (m && m[0].length === t.length) return r.right.map(x => x.replace(/\$(\d)/g, (_, i) => m[+i] || ''));
      } else if (r.left === t.toLowerCase()) return r.right.slice();
    }
    return [t];
  }
  const ignored = (t, ign) => ign.some(i => typeof i === 'string' ? i === t : i.test(t));
  const keyOf = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
  const favs = () => CFG.favourites.split(/[\n;]/).map(s => s.trim().toLowerCase()).filter(Boolean);

  // ── genre list (7-day cache) ──────────────────────────────────────────────
  async function genres() {
    let c = null;
    try { c = JSON.parse(GM_getValue('fuzzy_logic:genres', 'null')); } catch (e) { /* none */ }
    if (c && Date.now() - c.t < 7 * 864e5 && c.list && c.list.length) return new Set(c.list);
    const r = await mbnFetch(location.origin + '/ws/2/genre/all?fmt=txt');
    if (!r || !r.ok) { LOG.warn('Genre list failed: ' + (r && r.status)); return new Set(c ? c.list : []); }
    const list = (await r.text()).split('\n').map(s => s.trim().toLowerCase()).filter(Boolean);
    GM_setValue('fuzzy_logic:genres', JSON.stringify({ t: Date.now(), list }));
    LOG.info('Genre list loaded: ' + list.length);
    return new Set(list);
  }

  // ── favicons (fetched once, kept as data URLs) ────────────────────────────
  const FAV = {};
  try { Object.assign(FAV, JSON.parse(GM_getValue('fuzzy_logic:favicons', '{}')) || {}); } catch (e) { /* none */ }
  const favPend = {};
  function favicon(src) {
    if (FAV[src] || favPend[src]) return;
    favPend[src] = true;
    mbnGm({
      method: 'GET', url: 'https://www.google.com/s2/favicons?sz=32&domain=' + DOMAIN[src], responseType: 'blob', timeout: 15000,
      onload: r => {
        if (r.status !== 200 || !r.response) return;
        const fr = new FileReader();
        fr.onload = () => {
          FAV[src] = fr.result; GM_setValue('fuzzy_logic:favicons', JSON.stringify(FAV));
          document.querySelectorAll('.fl-fav[data-src="' + src + '"]').forEach(i => { i.outerHTML = fav(src, i.getAttribute('data-cls') || ''); });
        };
        fr.readAsDataURL(r.response);
      },
    });
  }
  // the icon, or its initial while it loads
  function fav(src, cls) {
    const c = 'fl-fav' + (cls ? ' ' + cls : '');
    // the suite's own platform icon (Platform Check's) where there is one, else the site's favicon
    const st = stIcon(src, 24);
    if (st) return '<span class="' + c + ' fl-st" data-src="' + src + '">' + st + '</span>';
    favicon(src);
    return FAV[src] ? '<img class="' + c + '" data-src="' + src + '" data-cls="' + esc(cls || '') + '" src="' + FAV[src] + '" alt="">'
      : '<span class="' + c + ' fl-fav-l" data-src="' + src + '" data-cls="' + esc(cls || '') + '">' + SOURCES[src][0] + '</span>';
  }

  // ── entity and its links ──────────────────────────────────────────────────
  const ENT_RE = /^\/(release|release-group|artist|label|recording)\/([0-9a-f-]{36})\/?$/;
  const em = location.pathname.match(ENT_RE);
  // Event Horizon's tag editor, and its in-page navigation, switch them (below)
  let TYPE = em ? em[1] : null, MBID = em ? em[2] : null, PATH = location.pathname;

  // with a run's gen, a read still waiting in the gate is dropped once the page moves on (Event Horizon's navigation)
  async function ws(path, gen, fresh) {
    // fresh: past the gate's cache, so a link added a moment ago (Apollo, another tab) is in the run
    const o = Object.assign(gen === undefined ? {} : { cancelled: () => gen !== S.gen }, fresh ? { fresh: true } : {},
      // with the window open someone is waiting: a 503 is retried for longer, not given up after four
      document.querySelector('.fl-pop') ? { background: false } : {});
    const r = await mbnFetch(location.origin + '/ws/2/' + path + (path.includes('?') ? '&' : '?') + 'fmt=json', undefined, o);
    if (!r || !r.ok) throw new Error('ws/2 ' + path + ': ' + (r ? r.status : 'gate'));
    return r.json();
  }
  // an ended link (a dead shop page, a removed stream) is left out: its page is gone or no longer this entity's
  const urlsOf = o => (o.relations || []).filter(x => x.url && x.url.resource && !x.ended).map(x => x.url.resource);
  // In Event Horizon a release or release group comes from the lookup Event Horizon drew its page from (MBU.ehRelease,
  // MBU.ehReleaseGroup), which has everything asked for here: no request of our own. Without it, MusicBrainz is asked
  async function wsEh(type, id, path, gen) {
    try {
      const ns = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
      const fn = type === 'release' ? 'ehRelease' : type === 'release-group' ? 'ehReleaseGroup' : null;
      const p = fn && ns.MBU && ns.MBU[fn] && ns.MBU[fn](id);
      if (p) { const j = JSON.parse(String(await p)); LOG.info(type + ' read from Event Horizon, no request'); return j; }
    } catch (e) { /* not shared: ask MusicBrainz */ }
    return ws(path, gen, true);
  }

  async function links(gen) {
    const own = await wsEh(TYPE, MBID, TYPE + '/' + MBID + '?inc=url-rels', gen);
    const set = new Set(urlsOf(own));
    if (TYPE === 'release-group') {
      // the maintainer: "RG could use all links from releases"
      const rs = await ws('release?release-group=' + MBID + '&inc=url-rels&limit=100', gen, true);
      for (const rel of rs.releases || []) urlsOf(rel).forEach(u => set.add(u));
    }
    return [...set];
  }

  // ── fetchers ──────────────────────────────────────────────────────────────
  function gm(url, type) {
    const discogs = /^https:\/\/api\.discogs\.com\//.test(url);   // wants a token since 2026-12 (Platform Check's Authentication)
    return new Promise((res, rej) => mbnGm({
      method: 'GET', url, timeout: 20000, headers: { Accept: type === 'json' ? 'application/json' : 'text/html,*/*', ...(discogs ? mbuDiscogsHeaders() : {}) },
      onload: r => (r.status >= 200 && r.status < 300) ? res(type === 'json' ? JSON.parse(r.responseText) : r.responseText)
        : rej(new Error('HTTP ' + r.status + (discogs && r.status === 401 ? ': Discogs wants a token, set it in Platform Check\'s settings, Authentication' : ''))),
      onerror: () => rej(new Error('network')), ontimeout: () => rej(new Error('timeout')),
    }));
  }
  const decode = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value.trim(); };
  const all = (text, re) => [...text.matchAll(re)].map(m => decode(m[1]));
  const lastSeg = u => u.replace(/[?#].*$/, '').replace(/\/+$/, '');

  const FETCHERS = [
    { src: 'bandcamp', test: u => /bandcamp\.com\//.test(u) && /\/(album|track)\//.test(u),
      run: async u => { const h = await gm(u); const t = all(h, /<a class="tag"[^>]*>([^<]+)<\/a>/g); if (t.length) return t; const k = h.match(/"keywords":(\[[^\]]*\])/); try { return k ? JSON.parse(k[1]) : []; } catch { return []; } } },
    { src: 'discogs', test: u => /discogs\.com\/(?:[a-z]{2}\/)?(release|master)\/\d+/.test(u),
      run: async u => { const m = u.match(/(release|master)\/(\d+)/); const j = await gm('https://api.discogs.com/' + m[1] + 's/' + m[2], 'json'); return [...(j.genres || []), ...(j.styles || [])]; } },
    { src: 'deezer', test: u => /deezer\.com\/(?:[a-z]{2}\/)?album\/\d+/.test(u),
      run: async u => { const j = await gm('https://api.deezer.com/album/' + u.match(/album\/(\d+)/)[1], 'json'); return ((j.genres && j.genres.data) || []).map(g => g.name); } },
    { src: 'apple', test: u => /(music|itunes)\.apple\.com\/.*\/(album|artist)\/.*?(?:id)?\d+/.test(u),
      run: async u => { const id = lastSeg(u).match(/(?:id)?(\d+)$/)[1]; const j = await gm('https://itunes.apple.com/lookup?id=' + id, 'json'); return (j.results || []).map(r => r.primaryGenreName).filter(g => g && g !== 'Music'); } },
    { src: 'allmusic', test: u => /allmusic\.com\/(album|artist|song)\//.test(u),
      run: async u => all(await gm(u), /href="[^"]*allmusic\.com\/(?:genre|style)\/[^"]*"[^>]*>([^<]+)</g) },
    { src: 'beatport', test: u => /beatport\.com\/(release|track)\//.test(u),
      run: async u => all(await gm(u), /"(?:sub_)?genre":\{[^{}]*?"name":"([^"]+)"/g) },
    // a product's genre and its tags; the page has a mobile and a desktop copy of both, hence the Set
    { src: 'juno', test: u => /juno\.co\.uk\/products\//.test(u),
      run: async u => { const h = await gm(u); return [...new Set([...all(h, /itemprop="genre" content="([^"]+)"/g), ...all(h, /href="\/tags\/[^"]*"[^>]*>([^<]+)<\/a>/g)])]; } },
    { src: 'wikidata', test: u => /wikidata\.org\/wiki\/Q\d+/.test(u),
      run: async u => {
        const q = u.match(/(Q\d+)/)[1];
        const sparql = 'SELECT ?l WHERE { wd:' + q + ' wdt:P136 ?g. ?g rdfs:label ?l FILTER(lang(?l)="en") }';
        const j = await gm('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(sparql), 'json');
        return j.results.bindings.map(b => b.l.value);
      } },
    { src: 'soundcloud', test: u => /soundcloud\.com\/[^/]+\/./.test(u),
      run: async u => all(await gm(u), /"genre":"([^"]+)"/g).slice(0, 1) },
    { src: 'vocadb', test: u => /vocadb\.net\/(Al|Ar|S)\/\d+/.test(u),
      run: async u => { const m = u.match(/\/(Al|Ar|S)\/(\d+)/); const k = { Al: 'albums', Ar: 'artists', S: 'songs' }[m[1]]; const j = await gm('https://vocadb.net/api/' + k + '/' + m[2] + '?fields=Tags', 'json'); return (j.tags || []).map(t => t.tag.name); } },
    { src: 'lastfm', test: u => /last\.fm\/(?:[a-z]{2}\/)?music\//.test(u),
      run: async u => all(await gm(lastSeg(u) + '/+tags'), /<a[^>]+href="\/(?:[a-z]{2}\/)?tag\/[^"]+"[^>]*class="link-block-target"[^>]*>([^<]+)<\/a>/g) },
    // a video's tags (its uploader's keywords), read from its watch page; a playlist or a channel has none
    { src: 'youtube', test: u => !!ytId(u), run: async u => ytTags(await gm('https://www.youtube.com/watch?v=' + ytId(u))) },
    // read on their own pages (top of the script); a link never opened has nothing yet
    { src: 'rym', test: u => /rateyourmusic\.com\/(release|artist)\//.test(u), run: async u => ext(u) },
    { src: 'aoty', test: u => /albumoftheyear\.org\/(album|artist)\//.test(u), run: async u => ext(u) },
  ];
  function ytId(u) {
    const m = u.match(/^https?:\/\/(?:(?:www|m|music)\.)?youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|live\/)([\w-]{11})/)
      || u.match(/^https?:\/\/youtu\.be\/([\w-]{11})/);
    return m ? m[1] : null;
  }
  // Uploaders stuff their tags with the artists, the title, the label and the channel: a tag with " - " (a whole
  // "Artist - Title"), the channel's name and a tag the title holds are dropped, unless it is a MusicBrainz genre
  function ytTags(h) {
    const at = h.indexOf('"videoDetails":{');
    if (at < 0) throw new Error(/consent\.youtube\.com/.test(h) ? 'consent page, accept it once on youtube.com' : 'no video data');
    const d = h.slice(at, at + 20000);
    const str = re => { const m = d.match(re); try { return m ? JSON.parse('"' + m[1] + '"') : ''; } catch { return ''; } };
    const k = d.match(/"keywords":(\[(?:"(?:[^"\\]|\\.)*",?)*\])/);
    let tags = [];
    try { tags = k ? JSON.parse(k[1]) : []; } catch { return []; }
    const low = x => x.toLowerCase().replace(/\s+/g, ' ').trim();
    const title = low(str(/"title":"((?:[^"\\]|\\.)*)"/)), author = low(str(/"author":"((?:[^"\\]|\\.)*)"/));
    return tags.filter(t => {
      const l = low(t);
      if (!l || / [-–] /.test(l) || l === author) return false;
      return S.genres.has(l) || !title.includes(l);
    });
  }
  function ext(u) {
    let v = null;
    try { v = JSON.parse(GM_getValue(EXT_KEY(u), 'null')); } catch (e) { /* none */ }
    if (!v || !Array.isArray(v.tags)) throw Object.assign(new Error('not read yet, click to read it'), { unread: true });
    return v.tags;
  }
  // a click on an unread source opens its pages in background tabs; each closes once read (after a browser check you
  // pass in it, if one shows), and its genres join the list
  function readExt(k) {
    const st = S.status[k], gen = S.gen;
    if (!st || !st.unread || !st.unread.length) return;
    // a click while opening is a retry: the old tabs and listeners go first
    (st.tabs || []).forEach(x => { try { GM_removeValueChangeListener(x.id); x.tab && x.tab.close && x.tab.close(); } catch (e) { /* gone */ } });
    // RYM refuses a page loaded in a background tab (503), so its pages open in front; others do on a retry
    const front = k === 'rym' || !!st.tried; st.tried = true;
    st.tabs = [];
    st.opening = true; st.err = 'opening its page…'; draw();
    for (const u of st.unread) {
      const tab = GM_openInTab((k === 'rym' ? u.replace(/^http:/, 'https:') : u).replace(/#.*$/, '') + '#fl-ext=' + encodeURIComponent(EXT_KEY(u)), { active: front, insert: true, setParent: true });
      // closed without an answer (an error page you closed, say): it can be clicked again
      if (tab) tab.onclose = () => {
        if (gen !== S.gen || !st.unread.includes(u)) return;
        st.opening = false; st.err = 'not read, click to try again'; draw();
      };
      const id = GM_addValueChangeListener(EXT_KEY(u), () => {
        GM_removeValueChangeListener(id);
        try { tab && tab.close && tab.close(); } catch (e) { /* closed already */ }
        if (gen !== S.gen) return;
        let tags = [];
        try { tags = ext(u); } catch (e) { return; }
        tags.forEach(tag => S.raw.push({ src: k, tag, url: u }));
        st.n += tags.length; st.ok++; st.unread = st.unread.filter(x => x !== u);
        LOG.info(SOURCES[k] + ' ' + u + ': ' + (tags.join(', ') || 'none'));
        if (!st.unread.length) { st.state = 'ok'; st.opening = false; delete st.err; }
        rebuild(); draw();
      });
      st.tabs.push({ tab, id });
    }
  }

  // ── voting via ws/2 (one batched POST per 200 entities) ───────────────────
  async function vote(entities, tags, kind) {
    const byType = {};
    for (const e of entities) (byType[e.type] = byType[e.type] || []).push(e.mbid);
    const tagXml = tags.map(t => '<user-tag vote="' + kind + '"><name>' + xesc(t) + '</name></user-tag>').join('');
    let done = 0;
    for (const [type, ids] of Object.entries(byType)) {
      for (let i = 0; i < ids.length; i += 200) {
        const body = '<metadata xmlns="http://musicbrainz.org/ns/mmd-2.0#"><' + type + '-list>'
          + ids.slice(i, i + 200).map(id => '<' + type + ' id="' + id + '"><user-tag-list>' + tagXml + '</user-tag-list></' + type + '>').join('')
          + '</' + type + '-list></metadata>';
        const r = await mbnFetch(location.origin + '/ws/2/tag?client=FuzzyLogic-' + VER, {
          method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/xml; charset=utf-8' }, body,
        }, { entity: type });
        const txt = r ? await r.text() : '';
        if (!r || !r.ok || !/<text>OK<\/text>/.test(txt)) throw new Error(type + ': HTTP ' + (r && r.status) + ' ' + txt.replace(/<[^>]+>/g, ' ').trim().slice(0, 160));
        done += ids.slice(i, i + 200).length;
      }
    }
    LOG.ok(kind + ' ' + tags.join(', ') + ' on ' + done + ' entit' + (done === 1 ? 'y' : 'ies'));
    return done;
  }

  async function targets() {
    const list = [{ type: TYPE, mbid: MBID }];
    if (TYPE !== 'release' || !S.prop) return list;
    const j = await wsEh('release', MBID, 'release/' + MBID + '?inc=release-groups+recordings');
    if (j['release-group']) list.push({ type: 'release-group', mbid: j['release-group'].id });
    const seen = new Set();
    for (const m of j.media || []) for (const t of m.tracks || []) {
      if (t.recording && !seen.has(t.recording.id)) { seen.add(t.recording.id); list.push({ type: 'recording', mbid: t.recording.id }); }
    }
    return list;
  }

  // ── state ─────────────────────────────────────────────────────────────────
  const loggedIn = !!document.querySelector('#tag-form, a[href*="/logout"]');
  const S = { status: {}, raw: [], tags: new Map(), genres: new Set(), sel: new Set(), suggest: [], showAll: !CFG.genresOnly,
    busy: false, ran: false, gen: 0, ent: new Set(), have: new Set(), eh: null, prop: CFG.propRG || CFG.propRec };
  const sidebarTags = () => new Set([...document.querySelectorAll('#sidebar .tag-upvoted a[href*="/tag/"]')].map(a => a.textContent.trim().toLowerCase()));
  const ehTags = () => new Set([...(S.eh ? S.eh.querySelectorAll('.tgi.mine') : [])].map(c => (c.firstChild && c.firstChild.textContent || '').trim().toLowerCase()));
  // "already tagged" is your own upvote only (the sidebar's .tag-upvoted, Event Horizon's .mine), plus votes made here:
  // a tag someone else added still takes your vote.
  // Your votes are kept per entity once read: Event Horizon's editor shows them while open (not while it loads), and its
  // header marks them (data-eh-mine, from its own entity lookup; it tells mbu-tags-mine when it draws). MusicBrainz's
  // sidebar (hidden under EH) is the page that loaded, never one EH navigated to. Without Event Horizon, or when it doesn't
  // know them, the entity asks ws/2 once (user-tags, your login's own; a logged-out 401 leaves it unknown)
  const HOME = em ? em[1] + '/' + em[2] : null, own = new Map(), ownAsked = new Set(), ownFail = new Set(), ownKey = () => TYPE + '/' + MBID;
  async function ownAsk(k) {
    ownAsked.add(k);
    try {
      const j = await ws(k + '?inc=user-tags+user-genres');
      if (own.has(k)) return;   // the editor opened meanwhile
      own.set(k, new Set([...(j['user-tags'] || []), ...(j['user-genres'] || [])].map(t => String(t.name).trim().toLowerCase())));
      if (k === ownKey()) { S.have = haveNow(); badge(); draw(); }
    } catch (e) { LOG.warn('Your votes on ' + k + ' could not be read: ' + e.message); ownFail.add(k); badge(); }
  }
  // Event Horizon's mark: the names, null while its header shows no answer for this entity, undefined with no header
  const ehMine = k => {
    const h = document.querySelector('[data-eh-path]');
    if (!h) return undefined;
    return h.dataset.ehPath === '/' + k && h.dataset.ehMine != null ? new Set(h.dataset.ehMine.split('\n').filter(Boolean)) : null;
  };
  const ownNow = () => {
    const k = ownKey();
    if (!TYPE || !MBID) return new Set();
    if (S.eh && !S.eh.querySelector('.tgi-spin')) own.set(k, ehTags());
    else if (!own.has(k)) {
      const m = ehMine(k);
      if (m) own.set(k, m);
      else if (k === HOME && !S.eh) own.set(k, sidebarTags());
      else if (m === undefined && !ownAsked.has(k)) ownAsk(k);   // EH's header, when up, answers by mbu-tags-mine
    }
    return own.get(k) || new Set();
  };
  document.addEventListener('mbu-tags-mine', e => {
    const d = e.detail || {}, k = ownKey();
    if (!TYPE || !MBID || d.path !== '/' + k) return;
    // a newer answer replaces the kept one (EH's first may be an old copy); the open editor's own list wins
    if (d.names && !(S.eh && !S.eh.querySelector('.tgi-spin'))) { own.set(k, new Set(d.names)); S.have = haveNow(); badge(); draw(); }
    else if (!own.has(k) && !ownAsked.has(k)) ownAsk(k);
  });
  const haveNow = () => new Set([...S.ent, ...ownNow()]);
  // your votes are in (or can't be): until then the count waits, so it never shows N and then drops to M
  const ownKnown = () => { const k = ownKey(); return !loggedIn || !TYPE || !MBID || own.has(k) || ownFail.has(k); };

  function rebuild() {
    const rules = parseRules(CFG.mapper), ign = parseIgnore(CFG.ignore);
    const m = new Map(), sug = new Map();
    for (const { src, tag, url } of S.raw) {
      for (let t of mapTag(tag, rules)) {
        t = t.toLowerCase().replace(/\s+/g, ' ').trim();
        if (!t || ignored(t, ign)) continue;
        const e = m.get(t) || { name: t, srcs: new Map(), genre: S.genres.has(t), orig: new Set() };
        if (!e.srcs.has(src)) e.srcs.set(src, new Set());
        e.srcs.get(src).add(url); e.orig.add(tag);
        m.set(t, e);
        if (!e.genre && S.genres.size) {
          const k = keyOf(t);
          for (const g of S.genres) if (keyOf(g) === k) { sug.set(t, g); break; }
        }
      }
    }
    for (const f of favs()) if (!m.has(f) && !ignored(f, ign)) m.set(f, { name: f, srcs: new Map(), genre: S.genres.has(f), orig: new Set(), fav: true });
    S.tags = m;
    S.suggest = [...sug].map(([from, to]) => ({ from, to }));
    S.have = haveNow();
    if (!S.ran) for (const e of m.values()) if (e.genre && e.srcs.size && !S.have.has(e.name) && !e.name.includes(',')) S.sel.add(e.name);
    for (const n of [...S.sel]) if (!m.has(n)) S.sel.delete(n);
    badge();
  }
  // what the badge counts: genres offered and not on the entity yet
  const fresh = () => [...S.tags.values()].filter(e => e.genre && e.srcs.size && !S.have.has(e.name)).length;

  async function collect() {
    if (!TYPE || S.busy) return;
    const gen = ++S.gen, raw = S.raw = [], status = S.status = {};   // a navigation mid-run orphans these
    S.busy = true; dockBusy(true); draw();
    // a run is worth reading back: keep the session in the log's history, named after the entity
    LOG.keep(); LOG.name(TYPE + ': ' + (document.title.replace(/s+[-–]s+MusicBrainz.*$/, '') || MBID));
    try {
      const [g, ls] = await Promise.all([genres(), links(gen)]);
      S.genres = g;
      const queues = {};
      for (const u of ls) {
        const f = FETCHERS.find(x => x.test(u));
        if (!f || !CFG.sources[f.src]) continue;
        (queues[f.src] = queues[f.src] || { f, urls: [] }).urls.push(u);
      }
      const MAX = 20;
      const jobs = Object.values(queues).map(async ({ f, urls }) => {
        if (gen !== S.gen) return;
        const st = status[f.src] = { state: 'run', n: 0, urls: urls.slice(0, MAX), ok: 0 };
        if (urls.length > MAX) LOG.info(SOURCES[f.src] + ': ' + urls.length + ' links, reading the first ' + MAX);
        for (const u of st.urls) {
          if (gen !== S.gen) return;
          try {
            const tags = [...new Set((await f.run(u)).map(t => String(t).trim()).filter(Boolean))];
            tags.forEach(tag => raw.push({ src: f.src, tag, url: u }));
            st.n += tags.length; st.ok++;
            LOG.info(SOURCES[f.src] + ' ' + u + ': ' + (tags.join(', ') || 'none'));
          } catch (err) {
            st.err = err.message;
            if (err.unread) (st.unread = st.unread || []).push(u);
            LOG.warn(SOURCES[f.src] + ' ' + u + ': ' + err.message);
            if (/\b429\b/.test(err.message)) break;
          }
          if (gen !== S.gen) return;
          rebuild(); draw();
        }
        st.state = st.ok ? 'ok' : 'err';
        if (CFG.autoRead && f.src !== 'rym' && st.unread && st.unread.length) setTimeout(() => readExt(f.src), 0);
      });
      if (!jobs.length) LOG.info('No supported links on this ' + TYPE);
      await Promise.all(jobs);
    } catch (e) {
      if (gen !== S.gen) return;   // the page moved on: this run's failure is no longer news
      LOG.error('Collect failed: ' + e.message);
      mbuToast('⚠ ' + NAME + ': ' + e.message, { kind: 'warn' });
    }
    if (gen !== S.gen) return;
    S.busy = false; rebuild(); S.ran = true; dockBusy(false); draw();
  }
  const reset = () => { S.gen++; if (S.busy) dockBusy(false); Object.assign(S, { status: {}, raw: [], tags: new Map(), sel: new Set(), suggest: [], ran: false, busy: false, ent: new Set() }); };

  // ── styles and icons ──────────────────────────────────────────────────────
  const SB = 'scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent';
  const CSS = `
.mbu-ov.fl-pop{background:none;pointer-events:none}.fl-pop .mbu-ov-panel{width:min(440px,94vw);box-sizing:border-box;pointer-events:auto;border:1px solid var(--mbu-border);background:color-mix(in srgb,var(--mbu-bg) 88%,transparent);backdrop-filter:blur(6px)}
.fl-pop .mbu-ov-panel{width:min(440px,94vw)!important;max-width:94vw!important;max-height:86vh;display:flex;flex-direction:column}
.fl-pop .mbu-ov-body{padding:0;display:flex;flex-direction:column;min-height:0}
.fl-ui{font:var(--mbu-fs-sm)/1.4 var(--mbu-font);color:var(--mbu-text)}
.fl-srcs{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 10px;padding:0 8px}
.fl-src.fl-src{display:inline-grid;place-items:center;width:36px;height:36px;padding:0;border:1px solid transparent;border-radius:var(--mbu-radius);background:none;cursor:pointer}
.fl-src.fl-src:hover{border-color:var(--mbu-border)}
.fl-src .fl-fav{width:24px;height:24px;border-radius:4px}
.fl-src.out .fl-fav{filter:grayscale(1);opacity:.3}
.fl-gear{font-size:18px;line-height:1;width:28px;height:28px;justify-content:center;align-items:center}
.fl-fav{width:16px;height:16px;border-radius:3px;flex:0 0 auto;vertical-align:middle}
.fl-fav.fl-st{display:inline-block;border-radius:0}
.fl-fav.fl-st svg{width:100%!important;height:100%!important;display:block}
.fl-fav-l{display:inline-grid;place-items:center;font-size:10px;font-weight:600;background:var(--mbu-bg-hover);color:var(--mbu-text-dim)}
.fl-fav.off{filter:grayscale(1);opacity:.35}
.fl-fav.run{animation:fl-p 1s infinite alternate}
@keyframes fl-p{to{opacity:.3}}
.fl-ic{background:none;border:0;padding:4px;cursor:pointer;color:var(--mbu-text-weak);border-radius:var(--mbu-radius);display:inline-flex}
.fl-ic:hover{color:var(--mbu-accent-text);background:var(--mbu-bg-hover)}
.fl-bar{display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid var(--mbu-border)}
.fl-sw{display:inline-flex;border:1px solid var(--mbu-border);border-radius:999px;overflow:hidden}
.fl-sw button{font:inherit;border:0;background:none;color:var(--mbu-text-dim);padding:2px 10px;cursor:pointer}
.fl-sw button.on{background:var(--mbu-accent-soft);color:var(--mbu-accent-deep-text)}
.fl-chk{display:inline-flex;align-items:center;gap:4px;color:var(--mbu-text-dim);cursor:pointer}
.fl-chk-ic{display:none}
@media (max-width:700px){.fl-chk-ic{display:block}.fl-chk-t{display:none}}
.fl-sp{flex:1 1 auto}
.fl-list{overflow:auto;${SB};height:min(420px,50vh)}
.fl-t{width:100%;border-collapse:collapse}
.fl-t td{padding:4px 8px;border-bottom:1px solid var(--mbu-border-soft,var(--mbu-border));vertical-align:middle}
.fl-t tr:last-child td{border-bottom:0}
.fl-t tr.fl-row{cursor:pointer}
.fl-t tr.fl-row:hover td{background:var(--mbu-bg-hover)}
.fl-t td.fl-c0{width:22px;padding-left:14px}
.fl-t td.fl-cs{white-space:nowrap;width:1%}
.fl-t td.fl-cs .fl-fav{width:20px;height:20px;min-width:20px;max-width:none;object-fit:contain;margin-right:6px;border-radius:4px}
.fl-t td.fl-cn{width:1%;text-align:right;color:var(--mbu-text-weak)}
.fl-t td.fl-cm{width:1%;padding-right:10px}
.fl-tag.genre{font-weight:600}
.fl-tag.genre::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--mbu-accent);margin-right:6px;vertical-align:middle}
.fl-row.have .fl-tag{text-decoration:line-through;color:var(--mbu-text-weak)}
.fl-row.bad .fl-tag{color:var(--mbu-warn)}
.fl-orig{color:var(--mbu-text-weak);font-size:var(--mbu-fs-xs);margin-left:6px}
.fl-sec td{color:var(--mbu-text-weak);font-size:var(--mbu-fs-xs);text-transform:uppercase;letter-spacing:.04em;padding-top:10px}
.fl-sug td{color:var(--mbu-text-dim)}
.fl-empty{padding:18px 14px;color:var(--mbu-text-weak)}
.fl-foot{display:flex;align-items:center;gap:8px;padding:8px 14px;border-top:1px solid var(--mbu-border)}
.fl-btn{font:inherit;padding:3px 12px;border-radius:var(--mbu-radius);border:1px solid var(--mbu-border);background:var(--mbu-bg);color:var(--mbu-text);cursor:pointer}
.fl-btn:hover{background:var(--mbu-bg-hover)}
.fl-btn.pri{background:var(--mbu-accent);border-color:var(--mbu-accent);color:var(--mbu-accent-fg)}
.fl-btn.pri:hover{background:var(--mbu-accent-hover)}
.fl-btn:disabled{opacity:.5;cursor:default}
.fl-link{background:none;border:0;padding:0;font:inherit;color:var(--mbu-accent-text);cursor:pointer}
.fl-link:hover{text-decoration:underline}
.fl-menu{position:fixed;z-index:calc(var(--mbu-z-modal,2147483000) + 10);min-width:170px;padding:4px 0;background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);box-shadow:0 6px 20px rgba(0,0,0,.18);max-height:60vh;overflow:auto;${SB}}
.fl-menu button{display:flex;align-items:center;gap:8px;width:100%;text-align:left;font:inherit;border:0;background:none;color:var(--mbu-text);padding:5px 12px;cursor:pointer}
.fl-menu button:hover{background:var(--mbu-bg-hover)}
.fl-menu hr{border:0;border-top:1px solid var(--mbu-border);margin:4px 0}
.fl-ac{position:fixed;z-index:var(--mbu-z-tip,2147483647);display:grid;min-width:220px;max-height:280px;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent;padding:4px;background:var(--mbu-bg);color:var(--mbu-text);border:1px solid var(--mbu-border);border-radius:10px;box-shadow:0 10px 24px rgba(0,0,0,.25)}.fl-ac button{all:unset;cursor:pointer;display:flex;justify-content:space-between;gap:12px;padding:5px 10px;border-radius:6px;font-size:13px}.fl-ac button.on,.fl-ac button:hover{background:var(--mbu-bg-hover)}.fl-ac small{opacity:.6;font-size:11px}
.fl-menu .fl-mapin{display:flex;gap:4px;padding:4px 8px}
.fl-in{font:inherit;padding:3px 6px;border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);background:var(--mbu-bg);color:var(--mbu-text);min-width:0;flex:1 1 auto;box-sizing:border-box}
.fl-in.err{border-color:var(--mbu-error)}
.fl-ehb.fl-ehb{position:relative;display:inline-flex;align-items:center;justify-content:center;width:28px!important;height:28px!important;min-width:0!important;margin-left:2px;padding:0;border:0;border-radius:6px;background:none;cursor:pointer;vertical-align:middle;box-sizing:border-box}
.fl-ehb.fl-ehb:hover{background:color-mix(in srgb,var(--mbu-accent) 14%,transparent)}
.fl-ehb svg{width:22px!important;height:22px!important;flex:none;display:block}
.fl-ehb b{position:absolute;top:-4px;right:-6px;min-width:14px;padding:0 3px;border-radius:7px;background:var(--mbu-accent);color:var(--mbu-text-on-accent);font:700 10px/14px var(--mbu-font);text-align:center;box-sizing:border-box}
.mbu-ov.fl-cfg{background:none}
.fl-cfg .mbu-ov-panel{width:min(680px,94vw);max-height:90vh;box-sizing:border-box;border:1px solid var(--mbu-border);border-radius:10px;background:color-mix(in srgb,var(--mbu-bg) 88%,transparent);backdrop-filter:blur(6px);box-shadow:0 10px 32px rgba(0,0,0,.35);display:flex;flex-direction:column}
.fl-cfg .mbu-ov-body{${SB};flex:1 1 auto;overflow:auto}
.fl-cfg .mbu-cfg-h,.fl-pop .mbu-cfg-h{margin:0;padding:10px 12px 9px 14px}
.fl-tabs{display:flex;gap:2px;padding:0 14px;border-bottom:1px solid var(--mbu-border)}
.fl-tabs button{font:inherit;border:0;border-bottom:2px solid transparent;background:none;color:var(--mbu-text-dim);padding:7px 12px;cursor:pointer;margin-bottom:-1px}
.fl-tabs button:hover{color:var(--mbu-text)}
.fl-tabs button.on{color:var(--mbu-accent-text);border-bottom-color:var(--mbu-accent)}
.fl-cfg h3{margin:14px 0 6px;font-size:var(--mbu-fs);color:var(--mbu-text)}
.fl-cfg h3:first-child{margin-top:0}
.fl-hint{color:var(--mbu-text-weak);font-size:var(--mbu-fs-xs);margin:2px 0 6px}
.fl-opt{display:flex;align-items:center;gap:6px;margin:6px 0;cursor:pointer}
.fl-srcg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}
.fl-srcg label{display:flex;align-items:center;gap:8px;padding:6px 8px;border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);cursor:pointer}
.fl-srcg label.off{color:var(--mbu-text-weak)}
.fl-srcg label.off .fl-fav{filter:grayscale(1);opacity:.4}
.fl-mt{width:100%;border-collapse:collapse}
.fl-mt th{text-align:left;font-weight:normal;color:var(--mbu-text-weak);font-size:var(--mbu-fs-xs);padding:2px 4px}
.fl-mt td{padding:3px 4px;vertical-align:top}
.fl-mt td.fl-arrow{color:var(--mbu-text-weak);padding-top:6px;width:1%}
.fl-mt td:first-child{width:38%}
.fl-mt td:last-child{width:1%}
.fl-chips{display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:2px 4px;border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);min-height:26px;box-sizing:border-box;background:var(--mbu-bg)}
.fl-chips.err{border-color:var(--mbu-error)}@media (max-width:700px){.fl-tabs{overflow-x:auto;scrollbar-width:none;padding:0 6px}.fl-tabs::-webkit-scrollbar{display:none}.fl-tabs>*{flex:none;white-space:nowrap}.fl-mt{table-layout:fixed}.fl-mt :is(td,th):first-child{width:32%}.fl-mt td.fl-arrow{width:14px;padding:6px 0 0}.fl-mt td:last-child{width:26px}.fl-mt th:nth-child(2){width:14px}.fl-mt th:last-child{width:26px}.fl-mt td{min-width:0}.fl-chips input{min-width:30px;flex-basis:30px}}
.fl-chips input{border:0;outline:0;background:none;font:inherit;color:var(--mbu-text);flex:1 1 60px;min-width:60px;padding:2px}
.fl-chip{display:inline-flex;align-items:center;gap:3px;padding:0 4px 0 8px;border-radius:999px;background:var(--mbu-accent-soft);color:var(--mbu-accent-deep-text)}
.fl-chip button{border:0;background:none;color:inherit;cursor:pointer;padding:0 2px;font:inherit;opacity:.6}
.fl-chip button:hover{opacity:1}
.fl-tools{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0}
.fl-pop .mbu-cfg-h{min-width:0}.fl-pop .mbu-cfg-h>*{flex-shrink:0}.fl-pop .mbu-cfg-h>.mbu-cfg-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fl-phone .mbu-cfg-h{gap:4px;padding-right:8px}.fl-phone .mbu-cfg-h>.mbu-cfg-ver{display:none}.fl-phone .mbu-cfg-h>.mbu-help{margin-left:0}.fl-pop .mbu-cfg-h>.mbu-cfg-ver{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fl-sw button,.fl-chk{white-space:nowrap}
.fl-phone .mbu-ov-panel{position:fixed!important;border:0!important;border-radius:0!important;margin:0!important;background:var(--mbu-bg)!important}.fl-phone .mbu-cfg-ver{display:none}.fl-phone .mbu-ov-body{flex:1}.fl-phone .fl-list{flex:1 1 0;height:auto}
`;
  const st = document.createElement('style');
  st.textContent = MBU_TOKENS + mbuUiCss() + CSS;
  document.head.appendChild(st);

  const DOTS = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>';
  const XS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  // ── the popup ─────────────────────────────────────────────────────────────
  let pop = null;
  const srcIcons = (e, max) => [...e.srcs.keys()].slice(0, max || 10).map(s => fav(s)).join('');
  function tagTip(e) {
    const have = S.have.has(e.name);
    const rows = [...e.srcs].map(([s, urls]) => '<div style="display:flex;align-items:center;gap:6px;margin:2px 0">' + fav(s) + esc(SOURCES[s]) + (urls.size > 1 ? ' · ' + urls.size : '') + '</div>').join('');
    const as = [...e.orig].filter(o => o.toLowerCase() !== e.name);
    return mbuTipCard({
      title: e.name, aside: e.genre ? 'genre' : 'tag',
      body: (rows || '<div>' + (e.fav ? 'A favourite' : '') + '</div>') + (as.length ? '<div style="opacity:.7;margin-top:4px">As ' + esc(as.join(', ')) + '</div>' : ''),
      foot: e.name.includes(',') ? 'Has a comma, which MusicBrainz splits: map it first' : have ? 'You already voted for it here' : '',
    });
  }

  function sorted() {
    // a source switched off in the first row drops out of every tag; a tag only it gave goes
    const off = S.off || new Set();
    const list = !off.size ? [...S.tags.values()] : [...S.tags.values()].map(e => {
      const srcs = new Map([...e.srcs].filter(([k]) => !off.has(k)));
      return srcs.size || !e.srcs.size ? Object.assign({}, e, { srcs }) : null;
    }).filter(Boolean);
    return list.sort((a, b) => (b.genre - a.genre) || (b.srcs.size - a.srcs.size) || a.name.localeCompare(b.name));
  }
  function header() {
    // no Log here (the settings window has it); the gear sits left of Help
    const help = mbuHelpHtml('fuzzy_logic');
    return mbuCfgHeader({ icon: ICON, name: NAME, version: VER, script: 'fuzzy_logic' })
      .replace(help, '<button type="button" class="fl-ic fl-gear" data-a="cfg" data-tip="Settings">' + MBU_CFG_ICON + '</button>' + help);
  }
  // the sources read, one button each: a click leaves its tags out, another brings them back
  function srcRow() {
    const off = S.off || new Set();
    const b = Object.entries(S.status).map(([k, v]) => {
      const out = off.has(k), why = v.state === 'err' ? ': ' + v.err : v.state === 'run' ? ': reading…' : ': ' + plural(v.n, 'tag');
      return '<button type="button" class="fl-src' + (out ? ' out' : '') + '" data-a="src" data-s="' + k + '" aria-pressed="' + !out + '" data-tip="' + esc(SOURCES[k] + why + (v.state === 'err' ? '' : out ? ' · left out, click to use' : ' · click to leave out')) + '">'
        + fav(k, v.state === 'err' ? 'off' : v.state === 'run' ? 'run' : '') + '</button>';
    }).join('');
    return b ? '<div class="fl-srcs">' + b + '</div>' : '';
  }
  function body() {
    const list = sorted(), nG = list.filter(e => e.genre).length;
    const shown = S.showAll ? list : list.filter(e => e.genre || e.fav);
    let h = srcRow() + '<div class="fl-bar"><span class="fl-sw">'
      + '<button type="button" data-a="genres" class="' + (S.showAll ? '' : 'on') + '" data-tip="Only MusicBrainz genres">Genres ' + nG + '</button>'
      + '<button type="button" data-a="alltags" class="' + (S.showAll ? 'on' : '') + '" data-tip="Every collected tag">All ' + list.length + '</button></span><span class="fl-sp"></span>';
    if (TYPE === 'release') h += '<label class="fl-chk" data-tip="Vote on its release group and every recording too"><input type="checkbox" data-a="prop"' + (S.prop ? ' checked' : '') + '><svg class="fl-chk-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5"/><path d="m2 18 10 5 10-5"/></svg><span class="fl-chk-t">Release group + recordings</span></label>';
    h += '</div><div class="fl-list">';
    if (!shown.length) {
      h += '<div class="fl-empty">' + (S.busy ? 'Collecting tags…' : !S.ran ? '' : list.length ? 'No genres among ' + plural(list.length, 'tag') + '.' : 'No tags in this ' + TYPE.replace('-', ' ') + "'s links.") + '</div>';
    } else {
      const vis = shown.filter(e => !e.name.includes(','));
      const allSel = vis.length && vis.every(e => S.sel.has(e.name));
      h += '<table class="fl-t"><tr class="fl-sec"><td class="fl-c0"><input type="checkbox" data-a="selall"' + (allSel ? ' checked' : '') + ' data-tip="Select all"></td><td colspan="2">' + plural(shown.length, S.showAll ? 'tag' : 'genre') + (S.busy ? ' · collecting…' : '') + '</td></tr>';
      for (const e of shown) {
        const bad = e.name.includes(','), have = S.have.has(e.name);
        const as = [...e.orig].filter(o => o.toLowerCase() !== e.name);
        h += '<tr class="fl-row' + (have ? ' have' : '') + (bad ? ' bad' : '') + '" data-t="' + esc(e.name) + '">'
          + '<td class="fl-c0"><input type="checkbox"' + (S.sel.has(e.name) ? ' checked' : '') + (bad ? ' disabled' : '') + '></td>'
          + '<td><span class="fl-tag' + (e.genre ? ' genre' : '') + '">' + esc(e.name) + '</span>' + (as.length ? '<span class="fl-orig">' + esc(as.join(', ')) + '</span>' : '') + '</td>'
          + '<td class="fl-cs">' + srcIcons(e, 6) + '</td></tr>';
      }
      if (S.suggest.length) {
        h += '<tr class="fl-sec"><td></td><td colspan="2">Mapping suggestions</td></tr>' + S.suggest.map((s, i) =>
          '<tr class="fl-sug"><td></td><td>' + esc(s.from) + ' → ' + esc(s.to) + '</td><td class="fl-cm"><button type="button" class="fl-link" data-a="rule" data-i="' + i + '" data-tip="Add this rule to the mapping">Add</button></td></tr>').join('');
      }
      h += '</table>';
    }
    const n = [...S.sel].filter(t => !t.includes(',')).length, off = !n || !loggedIn || S.busy;
    h += '</div><div class="fl-foot"><span class="fl-sp"></span>'
      + '<button type="button" class="fl-btn" data-a="withdraw"' + (off ? ' disabled' : '') + ' data-tip="Withdraw your votes for the selected tags">Withdraw</button>'
      + '<button type="button" class="fl-btn pri" data-a="vote"' + (off ? ' disabled' : '') + ' data-tip="' + (loggedIn ? 'Upvote the selected tags' : 'Log in to vote') + '">Vote ' + n + '</button></div>';
    return h;
  }
  function draw() {
    badge(); drawEhBtn();
    if (!pop) return;
    const sc = pop.querySelector('.fl-list'), top = sc ? sc.scrollTop : 0;
    pop.querySelector('.mbu-cfg-h').outerHTML = header();
    pop.querySelector('.mbu-ov-body').innerHTML = body();
    const sc2 = pop.querySelector('.fl-list'); if (sc2) sc2.scrollTop = top;
    const lg = pop.querySelector('.mbu-cfg-log'); if (lg) lg.onclick = () => LOG.open();
  }
  // on a phone the window fills the screen: MB's page is wider than it, so pin to the visual viewport
  function pinPop() {
    const vv = window.visualViewport, p = pop && pop.querySelector('.mbu-ov-panel');
    if (!p) return;
    const props = ['left', 'top', 'width', 'height', 'max-width', 'max-height', 'transform', 'inset', 'right', 'bottom'];
    if (!vv || vv.width > 600) { props.forEach(k => p.style.removeProperty(k)); pop.classList.remove('fl-phone'); return; }
    pop.classList.add('fl-phone');
    const set = { left: vv.offsetLeft + 'px', top: vv.offsetTop + 'px', right: 'auto', bottom: 'auto', inset: 'auto', width: vv.width + 'px', height: vv.height + 'px', 'max-width': 'none', 'max-height': 'none', transform: 'none' };
    p.style.removeProperty('inset');
    for (const k in set) if (k !== 'inset') p.style.setProperty(k, set[k], 'important');
  }
  function closePop() {
    if (!pop) return;
    if (window.visualViewport) { visualViewport.removeEventListener('resize', pinPop); visualViewport.removeEventListener('scroll', pinPop); }
    closeMenu(); pop.remove(); pop = null; document.removeEventListener('keydown', popKey, true); document.removeEventListener('mousedown', popOut, true);
  }
  // A press outside the window closes it; the page is live under it (no backdrop), so the press goes on to what it hit.
  // FL's own parts stay out: its menu and settings, the log, a toast, a tip, and its launchers, which toggle it themselves.
  const popOut = e => { if (pop && !pop.querySelector('.mbu-ov-panel').contains(e.target) && !(e.target.closest && e.target.closest('.fl-ui, #mb-fl-dock, .fl-ehb, #mbu-toast, #mbu-logpop, .mbu-logpop, .mbu-tip, .mbu-tip-card'))) closePop(); };
  const popKey = e => { if (e.key === 'Escape' && !document.querySelector('.fl-menu') && !document.querySelector('.fl-cfg')) { e.stopPropagation(); closePop(); } };
  function openPop() {
    if (!TYPE) return;
    if (pop) { closePop(); return; }
    pop = document.createElement('div');
    pop.className = 'mbu-ov fl-pop fl-ui mbu-ui';
    pop.innerHTML = '<div class="mbu-ov-panel" role="dialog" aria-label="' + NAME + '"><div class="mbu-cfg-h"></div><div class="mbu-ov-body"></div></div>';
    document.body.appendChild(pop);
    mbuCfgDrag(pop.querySelector('.mbu-ov-panel'));
    pinPop(); requestAnimationFrame(() => requestAnimationFrame(pinPop)); [150, 400, 1000].forEach(t => setTimeout(pinPop, t));
    if (window.visualViewport) { visualViewport.addEventListener('resize', pinPop); visualViewport.addEventListener('scroll', pinPop); }
    document.addEventListener('keydown', popKey, true);
    document.addEventListener('mousedown', popOut, true);
    pop.addEventListener('click', onPopClick);
    pop.addEventListener('contextmenu', e => { const r = e.target.closest('tr.fl-row'); if (!r) return; e.preventDefault(); openMenu(r, r.dataset.t); });
    pop.addEventListener('change', e => { if (e.target.dataset.a === 'prop') { S.prop = CFG.propRG = CFG.propRec = e.target.checked; saveCfg(); } });
    S.have = haveNow();
    draw();
    if (!S.ran && !S.busy) collect();
    LOG.info('Opened' + (S.eh ? ' from Event Horizon' : ''));
  }
  function onPopClick(e) {
    if (e.target.closest('.mbu-cfg-x')) { e.preventDefault(); closePop(); return; }
    const a = e.target.closest('[data-a]');
    const row = e.target.closest('.fl-row');
    if (a) {
      const act = a.dataset.a;
      if (act === 'src') {
        const k = a.dataset.s; S.off = S.off || new Set();
        if (S.status[k] && S.status[k].unread && S.status[k].unread.length) { readExt(k); return; }
        if (S.off.has(k)) S.off.delete(k); else S.off.add(k);
        const keep = new Set(sorted().map(e => e.name));
        for (const t of [...S.sel]) if (!keep.has(t)) S.sel.delete(t);
        LOG.info(SOURCES[k] + (S.off.has(k) ? ' left out' : ' used again'));
        draw();
      }
      else if (act === 'cfg') openCfg();
      else if (act === 'genres' || act === 'alltags') { S.showAll = act === 'alltags'; CFG.genresOnly = !S.showAll; saveCfg(); draw(); }
      else if (act === 'selall') {
        const list = sorted().filter(x => (S.showAll || x.genre || x.fav) && !x.name.includes(','));
        list.forEach(x => a.checked ? S.sel.add(x.name) : S.sel.delete(x.name)); draw();
      }
      else if (act === 'vote') doVote('upvote');
      else if (act === 'withdraw') doVote('withdraw');
      else if (act === 'menu') { e.stopPropagation(); openMenu(a, row.dataset.t); }
      else if (act === 'rule') { const s = S.suggest[+a.dataset.i]; addRule(s.from, [s.to]); S.sel.add(s.to); }
      return;
    }
    if (row) {
      const t = row.dataset.t;
      if (t.includes(',')) { mbuToast('⚠ "' + t + '" has a comma, which MusicBrainz splits; map it first', { kind: 'warn' }); return; }
      S.sel.has(t) ? S.sel.delete(t) : S.sel.add(t); draw();
    }
  }
  function addRule(from, to) {
    CFG.mapper = (CFG.mapper.trim() + '\n' + from + ' → ' + to.join('; ')).trim(); saveCfg();
    LOG.info('Mapping added: ' + from + ' → ' + to.join('; '));
    rebuild(); draw();
  }

  // the ⋯ menu of a tag: map it, ignore it, make it a favourite, open where it came from
  let menu = null, menuOff = null;
  // tag autocomplete, as Event Horizon's inline tag add: MB genres and the collected tags, matched on the part after the last sep
  function flAcSugg(q) {
    q = q.trim().toLowerCase(); if (!q) return [];
    const gen = S.genres || new Set(), seen = new Set(), out = [];
    for (const n of [...(S.tags ? S.tags.keys() : []), ...gen]) { const l = String(n).toLowerCase(); if (!seen.has(l) && l.includes(q)) { seen.add(l); out.push(l); } }
    return out.sort((a, b) => (b.startsWith(q) - a.startsWith(q)) || a.length - b.length).slice(0, 8).map(n => ({ n, g: gen.has(n) }));
  }
  function flAc(root, match, sep) {
    let box = null, inp = null, items = [], on = 0;
    const hide = () => { if (box) box.remove(); box = null; items = []; };
    const part = v => sep ? v.slice(v.lastIndexOf(sep) + 1) : v;
    const show = () => {
      items = flAcSugg(part(inp.value)); if (!items.length) return hide();
      if (!box) { box = document.createElement('div'); box.className = 'fl-ac fl-ui mbu-ui'; root.appendChild(box);
        box.addEventListener('mousedown', e => { const b = e.target.closest('[data-k]'); if (b) { e.preventDefault(); on = +b.dataset.k; pick(); } }); }
      on = Math.min(on, items.length - 1);
      box.innerHTML = items.map((x, k) => '<button type="button" data-k="' + k + '"' + (k === on ? ' class="on"' : '') + '>' + esc(x.n) + (x.g ? '<small>genre</small>' : '') + '</button>').join('');
      const r = inp.getBoundingClientRect(); box.style.left = r.left + 'px'; box.style.top = (r.bottom + 4) + 'px';
    };
    const pick = () => {
      const x = items[on]; if (!x) return; const v = inp.value, i = sep ? v.lastIndexOf(sep) : -1;
      inp.value = (i >= 0 ? v.slice(0, i + 1) + ' ' : '') + x.n; hide();
      if (!sep) inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      if (inp.isConnected) inp.focus();   // Enter may have rebuilt the list and dropped this input
    };
    root.addEventListener('input', e => { if (e.target.matches && e.target.matches(match)) { inp = e.target; on = 0; show(); } });
    root.addEventListener('keydown', e => {
      if (!box || e.target !== inp) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); on = (on + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length; show(); }
      else if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); e.stopImmediatePropagation(); pick(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); hide(); }
    }, true);
    root.addEventListener('focusout', e => { if (e.target === inp) setTimeout(hide, 0); });
    return hide;
  }
  function closeMenu() { if (menuOff) menuOff(); menuOff = null; if (menu) menu.remove(); menu = null; }
  function openMenu(btn, name) {
    closeMenu();
    const e = S.tags.get(name); if (!e) return;
    const isFav = favs().includes(name);
    menu = document.createElement('div');
    menu.className = 'fl-menu fl-ui mbu-ui';
    const from = e.orig.size === 1 ? [...e.orig][0] : name;
    let h = '<div class="fl-mapin"><input class="fl-in" data-m="to" placeholder="Map ' + esc(from) + ' to…" spellcheck="false"><button type="button" class="fl-btn" data-m="map">Map</button></div><hr>'
      + '<button type="button" data-m="ignore">Ignore ' + esc(name) + '</button>'
      + '<button type="button" data-m="fav">' + (isFav ? 'No longer a favourite' : 'Favourite') + '</button>';
    const urls = [...e.srcs].flatMap(([s, us]) => [...us].map(u => [s, u]));
    if (urls.length) h += '<hr>' + urls.map(([s, u]) => '<button type="button" data-m="open" data-u="' + esc(u) + '" data-tip="' + esc(u) + '">' + fav(s) + 'Open on ' + esc(SOURCES[s]) + '</button>').join('');
    menu.innerHTML = h;
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect(), mw = menu.offsetWidth, mh = menu.offsetHeight;
    menu.style.left = Math.max(8, Math.min(r.right - mw, innerWidth - mw - 8)) + 'px';
    menu.style.top = (r.bottom + mh + 8 > innerHeight ? Math.max(8, r.top - mh - 4) : r.bottom + 4) + 'px';
    const inp = menu.querySelector('[data-m=to]');
    const doMap = () => {
      const to = inp.value.split(';').map(s => s.trim()).filter(Boolean);
      if (!to.length) { inp.classList.add('err'); inp.focus(); return; }   // nothing on the right is Ignore
      closeMenu(); S.sel.delete(name); to.forEach(t => S.sel.add(t.toLowerCase()));
      addRule(from, to);
    };
    flAc(menu, '[data-m=to]', ';');
    inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); doMap(); } else if (ev.key === 'Escape') { ev.stopPropagation(); closeMenu(); } });
    menu.addEventListener('click', ev => {
      const b = ev.target.closest('[data-m]'); if (!b || b === inp) return;
      const m = b.dataset.m;
      if (m === 'map') { doMap(); return; }
      closeMenu();
      if (m === 'ignore') { CFG.ignore = (CFG.ignore.trim() + '\n' + name).trim(); saveCfg(); LOG.info('Ignored: ' + name); }
      else if (m === 'fav') {
        const f = favs(); CFG.favourites = (isFav ? f.filter(x => x !== name) : f.concat(name)).join('\n'); saveCfg();
        LOG.info((isFav ? 'Unfavourited: ' : 'Favourite: ') + name);
      }
      else if (m === 'open') { window.open(b.dataset.u, '_blank', 'noopener'); return; }
      rebuild(); draw();
    });
    menuOff = mbuDismissOn(menu, closeMenu, { ignore: '[data-a=menu]' }) || null;
    if (typeof menuOff !== 'function') menuOff = null;
    inp.focus();
  }

  async function doVote(kind) {
    const tags = [...S.sel].filter(t => !t.includes(','));
    if (!tags.length) return;
    if (S.eh && !S.prop) {
      // from Event Horizon's editor: it votes and redraws its own chips
      LOG.info((kind === 'upvote' ? 'Adding' : 'Withdrawing') + ' through Event Horizon: ' + tags.join(', '));
      document.dispatchEvent(new CustomEvent(kind === 'upvote' ? 'mbu-tags-add' : 'mbu-tags-remove', { detail: { names: tags } }));
      if (kind === 'upvote') tags.forEach(t => { S.have.add(t); S.ent.add(t); const o = own.get(ownKey()); if (o) o.add(t); }); else tags.forEach(t => { S.have.delete(t); S.ent.delete(t); const o = own.get(ownKey()); if (o) o.delete(t); });
      if (kind !== 'upvote') {
        // EH has no bulk remove yet: vote ourselves too
        try { await vote([{ type: TYPE, mbid: MBID }], tags, kind); } catch (e) { LOG.warn('Withdraw failed: ' + e.message); }
      }
      S.sel.clear(); draw(); if (kind === 'upvote') closePop(); return;
    }
    S.busy = true; draw();
    try {
      const n = await vote(await targets(), tags, kind);
      if (kind === 'upvote') tags.forEach(t => { S.have.add(t); S.ent.add(t); const o = own.get(ownKey()); if (o) o.add(t); }); else tags.forEach(t => { S.have.delete(t); S.ent.delete(t); const o = own.get(ownKey()); if (o) o.delete(t); });
      // Event Horizon's header shows them at once (mbu-tags-voted), no reload
      const ehOn = !!document.querySelector('button.eh-edit[data-tgin]');
      document.dispatchEvent(new CustomEvent('mbu-tags-voted', { detail: { path: '/' + TYPE + '/' + MBID, kind: kind === 'upvote' ? 'upvote' : 'withdraw', genres: tags.filter(t => (S.tags.get(t) || {}).genre), tags: tags.filter(t => !(S.tags.get(t) || {}).genre) } }));
      S.sel.clear(); if (kind === 'upvote') closePop();
      mbuToast('✓ ' + (kind === 'upvote' ? 'Voted ' : 'Withdrew ') + plural(tags.length, 'tag') + ' on ' + n + ' entit' + (n === 1 ? 'y' : 'ies') + (kind === 'upvote' && !ehOn ? '; reload to see them' : ''), { kind: 'ok' });
    } catch (e) {
      LOG.error('Vote failed: ' + e.message);
      mbuToast('⚠ Vote failed: ' + e.message, { kind: 'warn' });
    }
    S.busy = false; draw();
  }

  // ── settings window ───────────────────────────────────────────────────────
  function download(name, text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  let cfgTab = 'general';
  function openCfg() {
    if (document.querySelector('.fl-cfg')) return;
    const ov = document.createElement('div');
    ov.className = 'mbu-ov fl-cfg fl-ui mbu-ui';
    const acOff = flAc(ov, '.fl-chips input', '');
    // the mapping table works on rows; the text in CFG.mapper is what is kept, exported and imported
    let rows = lines(CFG.mapper).filter(l => !l.startsWith('#')).map(l => {
      const m = l.match(/^(.*?)\s*(?:→|->)\s*(.*)$/);
      return m ? { src: m[1].trim(), right: m[2].split(';').map(s => s.trim()).filter(Boolean) } : null;
    }).filter(Boolean);
    let filter = '';
    const chipsBox = (list, key, ph) => '<div class="fl-chips' + (key.startsWith('r') && !list.length ? ' err' : '') + '" data-c="' + key + '">'
      + list.map((t, i) => '<span class="fl-chip">' + esc(t) + '<button type="button" data-cx="' + i + '" aria-label="Remove">×</button></span>').join('')
      + '<input placeholder="' + esc(ph) + '" spellcheck="false"></div>';
    const tabs = { general: 'General', sources: 'Sources', mapping: 'Mapping', lists: 'Lists' };
    function tabBody() {
      if (cfgTab === 'general') {
        return ''
          + '<h3>Background</h3><label class="fl-opt"><input type="checkbox" data-k="background"' + (CFG.background ? ' checked' : '') + '>Collect tags when a page opens</label>'
          + '<div class="fl-hint">The launcher then shows how many genres are new here. Off, collecting starts when you open the window.</div>'
          ;
      }
      if (cfgTab === 'sources') {
        return '<div class="fl-hint">Where tags are read from, through the entity\'s links.</div><div class="fl-srcg">' + Object.entries(SOURCES).map(([k, v]) =>
          '<label class="' + (CFG.sources[k] ? '' : 'off') + '"><input type="checkbox" data-src="' + k + '"' + (CFG.sources[k] ? ' checked' : '') + '>' + fav(k) + esc(v) + '</label>').join('') + '</div>'
          + '<h3>Browser check</h3><label class="fl-opt"><input type="checkbox" data-k="autoRead"' + (CFG.autoRead ? ' checked' : '') + '>Open unread Album of the Year pages in background tabs (RateYourMusic refuses those: click it)</label>'
          + '<div class="fl-hint">Each tab closes once read, or waits for you to pass its browser check. Off, click the source to read it.</div>';
      }
      if (cfgTab === 'mapping') {
        const f = filter.toLowerCase();
        return '<div class="fl-hint">A collected tag on the left becomes the tags on the right. <code>/regex/</code> on the left, <code>$1</code> on the right. The first match wins. To drop a tag, ignore it (Lists).</div>'
          + '<div class="fl-tools"><input class="fl-in" data-x="filter" placeholder="Filter" value="' + esc(filter) + '" style="max-width:200px">'
          + '<span class="fl-sp"></span><button type="button" class="fl-btn" data-x="add">+ Rule</button><button type="button" class="fl-btn" data-x="import">Import</button>'
          + '<button type="button" class="fl-btn" data-x="export">Export</button><button type="button" class="fl-btn" data-x="reset">Defaults</button></div>'
          + '<table class="fl-mt"><tr><th>Collected</th><th></th><th>Becomes</th><th></th></tr>'
          + rows.map((r, i) => (f && !(r.src + ' ' + r.right.join(' ')).toLowerCase().includes(f)) ? '' :
            '<tr data-r="' + i + '"><td><input class="fl-in' + (r.src.trim() ? '' : ' err') + '" data-l="' + i + '" value="' + esc(r.src) + '" spellcheck="false" style="width:100%"></td><td class="fl-arrow">→</td>'
            + '<td>' + chipsBox(r.right, 'r' + i, r.right.length ? '' : 'a tag, Enter') + '</td>'
            + '<td><button type="button" class="fl-ic" data-x="del" data-i="' + i + '" data-tip="Delete the rule">' + XS + '</button></td></tr>').join('')
          + '</table>' + (rows.length ? '' : '<div class="fl-hint">No rules.</div>');
      }
      return '<h3>Ignore</h3><div class="fl-hint">Never shown. <code>/regex/</code> works.</div>' + chipsBox(lines(CFG.ignore), 'ignore', 'a tag, Enter')
        + '<h3>Favourites</h3><div class="fl-hint">Always offered, collected or not.</div>' + chipsBox(favs(), 'favourites', 'a tag, Enter');
    }
    function paint(focus) {
      ov.querySelector('.fl-tabs').innerHTML = Object.entries(tabs).map(([k, v]) => '<button type="button" data-tab="' + k + '" class="' + (k === cfgTab ? 'on' : '') + '">' + v + '</button>').join('');
      const body = ov.querySelector('.mbu-ov-body'), top = body.scrollTop;   // a rebuild keeps the list where it was
      body.innerHTML = tabBody();
      if (focus) { const el = ov.querySelector(focus); if (el) { el.focus({ preventScroll: true }); if (el.setSelectionRange) el.setSelectionRange(el.value.length, el.value.length); } }
      body.scrollTop = top;
    }
    const saveRows = () => { CFG.mapper = rulesText(rows); saveCfg(); };
    const listSet = (key, list) => { CFG[key] = list.join('\n'); saveCfg(); };
    const chipList = key => key[0] === 'r' ? rows[+key.slice(1)].right : key === 'ignore' ? lines(CFG.ignore) : favs();
    const chipAdd = (key, val) => {
      const v = val.trim(); if (!v) return;
      if (key[0] === 'r') { rows[+key.slice(1)].right.push(...v.split(';').map(s => s.trim()).filter(Boolean)); saveRows(); }
      else { const l = chipList(key); if (!l.includes(v)) listSet(key, l.concat(key === 'favourites' ? v.toLowerCase() : v)); }
      paint('[data-c="' + key + '"] input');
    };
    ov.innerHTML = '<div class="mbu-ov-panel" role="dialog" aria-label="' + NAME + ' settings">'
      + mbuCfgHeader({ icon: ICON, name: NAME, version: VER, log: true, script: 'fuzzy_logic' })
      + '<div class="fl-tabs"></div><div class="mbu-ov-body"></div></div>';
    document.body.appendChild(ov); mbuCfgDrag(ov.querySelector('.mbu-ov-panel'));   // on a phone it fills the screen
    paint();
    const close = () => { acOff(); ov.remove(); document.removeEventListener('keydown', onKey, true); rebuild(); draw(); };
    const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    document.addEventListener('keydown', onKey, true);
    ov.addEventListener('mousedown', e => { if (e.target === ov) close(); });
    ov.querySelector('.mbu-cfg-x').onclick = close;
    const lg = ov.querySelector('.mbu-cfg-log'); if (lg) lg.onclick = () => LOG.open();
    ov.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.src) { CFG.sources[t.dataset.src] = t.checked; saveCfg(); paint(); }
      else if (t.dataset.k === 'autoRead') { CFG.autoRead = t.checked; saveCfg(); }
      else if (t.dataset.k === 'background') { CFG.background = t.checked; saveCfg(); if (t.checked && !S.ran) collect(); }
    });
    ov.addEventListener('input', e => {
      const t = e.target;
      if (t.dataset.x === 'filter') { filter = t.value; paint('[data-x=filter]'); }
      else if (t.dataset.l !== undefined) { rows[+t.dataset.l].src = t.value; t.classList.toggle('err', !t.value.trim()); saveRows(); }
    });
    ov.addEventListener('keydown', e => {
      const box = e.target.closest('.fl-chips'); if (!box || e.target.tagName !== 'INPUT') return;
      if (e.key === 'Enter' || e.key === ';') { e.preventDefault(); chipAdd(box.dataset.c, e.target.value); }
      else if (e.key === 'Backspace' && !e.target.value) {
        const k = box.dataset.c, l = chipList(k); if (!l.length) return;
        if (k[0] === 'r') { l.pop(); saveRows(); } else listSet(k, l.slice(0, -1));
        paint('[data-c="' + k + '"] input');
      }
    });
    ov.addEventListener('focusout', e => { const box = e.target.closest && e.target.closest('.fl-chips'); if (box && e.target.value && e.target.value.trim()) chipAdd(box.dataset.c, e.target.value); });
    ov.addEventListener('click', e => {
      const tb = e.target.closest('[data-tab]');
      if (tb) { cfgTab = tb.dataset.tab; paint(); return; }
      const cx = e.target.closest('[data-cx]');
      if (cx) {
        const k = cx.closest('.fl-chips').dataset.c, l = chipList(k); l.splice(+cx.dataset.cx, 1);
        if (k[0] === 'r') saveRows(); else listSet(k, l);
        paint(); return;
      }
      const x = e.target.closest('[data-x]');
      if (!x || x.tagName === 'INPUT') { const cb = e.target.closest('.fl-chips'); if (cb && e.target === cb) cb.querySelector('input').focus(); return; }
      const act = x.dataset.x;
      if (act === 'add') { rows.unshift({ src: '', right: [] }); filter = ''; paint('[data-l="0"]'); }
      else if (act === 'del') { rows.splice(+x.dataset.i, 1); saveRows(); paint(); }
      else if (act === 'export') download('fuzzy-logic-mapping.txt', CFG.mapper + '\n');
      else if (act === 'reset') { CFG.mapper = DEFAULT_MAPPER; saveCfg(); ov.remove(); document.removeEventListener('keydown', onKey, true); openCfg(); }
      else if (act === 'import') {
        const f = document.createElement('input'); f.type = 'file'; f.accept = '.txt,text/plain';
        f.onchange = async () => {
          if (!f.files[0]) return;
          const txt = (await f.files[0].text()).replace(/\r/g, '').trim();
          const rules = parseRules(txt);
          CFG.mapper = rules.map(r => r.src + ' → ' + r.right.join('; ')).join('\n'); saveCfg();
          rows = rules.map(r => ({ src: r.src, right: r.right.slice() })); paint();
          mbuToast('✓ Imported ' + plural(rules.length, 'mapping rule'), { kind: 'ok' });
        };
        f.click();
      }
    });
  }
  GM_registerMenuCommand(NAME + ' settings', openCfg);
  // String Theory's settings open a member's own (its About list, right-click on the dock)
  document.addEventListener('mbu-open-settings', e => { if (e.detail === 'fuzzy_logic' && !e.defaultPrevented) { e.preventDefault(); const c = document.querySelector('.fl-cfg'); if (c) c.remove(); else openCfg(); } });
  if (SETTINGS_ONLY) { openCfg(); return; }

  // ── the launcher (String Theory's dock) ───────────────────────────────────
  let dock = null;
  function badge() { if (dock && !busyAt) {   // a count would swap the busy icon out mid-round; it waits for the round to end
    ownNow(); if (!ownKnown()) { dock.status(''); return; }
    const n = fresh(); dock.status(S.ran || n ? String(n || '') : ''); } }
  // Off waits for the round to finish, when the rings are back in place, so the animation never snaps
  let busyAt = 0, busyOff = 0;
  function dockBusy(on) {
    if (!dock) return;
    clearTimeout(busyOff);
    if (on) { if (!busyAt) { busyAt = Date.now(); dock.busy(true); } return; }
    if (!busyAt) return;
    busyOff = setTimeout(() => { busyAt = 0; dock.busy(false); badge(); }, 1600 - (Date.now() - busyAt) % 1600);
  }
  function mkDock() {
    if (dock || !TYPE) return;
    dock = mbuDockItem({
      id: 'mb-fl-dock', label: NAME, icon: ICON_URI, busyIcon: BUSY_URI, order: 63,
      paths: '^/(release|release-group|artist|label|recording)/[0-9a-fA-F-]{36}/?$',
      click: () => openPop(),
    });
    delete dock.dataset.mbCornerDock;   // a dock launcher on MusicBrainz's own pages too, not only while EH shows
    dock.addEventListener('contextmenu', e => { e.preventDefault(); openCfg(); });
    dock.card(() => mbuTipCard({ title: NAME, body: mbuTipText((S.ran ? plural(fresh(), 'new genre') + ' from ' + plural(Object.keys(S.status).length, 'source') : 'Tags from this entity\'s links') + '\nRight-click: settings') }));
  }

  // ── Event Horizon ─────────────────────────────────────────────────────────
  // An icon beside the ✓ of EH's tag editor while it is open (none beside the pencil). EH's editor tells which entity it
  // edits and where its box is (mbu-tags-edit); the window's votes then go through EH (mbu-tags-add), which votes and
  // redraws. A click before the editor is open opens it first, so the votes always go through EH.
  const ehBtn = document.createElement('button');
  ehBtn.type = 'button'; ehBtn.className = 'fl-ehb mbu-ui';
  ehBtn.addEventListener('mousedown', e => e.preventDefault());   // keeps the focus in EH's input
  ehBtn.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    openPop();
  });
  // EH can name its box while the editor is shut: the pencil then
  const ehAnchor = () => S.eh && S.eh.querySelector('button[data-tgin="close"]');
  function drawEhBtn() {
    const a = ehAnchor();
    if (!a) { ehBtn.remove(); return; }
    if (a.nextElementSibling !== ehBtn) a.after(ehBtn);
    const n = fresh();
    ehBtn.innerHTML = ICON_SM + (S.ran && n ? '<b>' + n + '</b>' : '');
    ehBtn.setAttribute('aria-label', NAME);
    mbuTip(ehBtn, NAME + (S.busy ? ': collecting…' : S.ran ? ': ' + plural(n, 'genre') + ' from the links, not tagged yet' : ': tags from the links'));
  }
  document.addEventListener('mbu-tags-edit', e => {
    const d = e.detail || {}, m = d.path && d.path.match(/^\/(release|release-group|artist|label|recording)\/([0-9a-f-]{36})$/);
    S.eh = d.box && m ? d.box : null;
    if (S.eh && (m[1] !== TYPE || m[2] !== MBID)) {
      TYPE = m[1]; MBID = m[2]; reset();
      LOG.info('Event Horizon edits ' + TYPE + ' ' + MBID);
    }
    if (!S.eh && pop) closePop();
    S.have = haveNow();
    if (S.eh && !S.ran && !S.busy) collect(); else draw();
  });
  // EH redraws its header (and the editor) whenever it likes: put the icon back beside the pencil each time
  let ehQ = 0;
  new MutationObserver(() => { if (!ehQ) ehQ = requestAnimationFrame(() => { ehQ = 0; const a = ehAnchor(); if (a && a.nextElementSibling !== ehBtn) drawEhBtn(); }); })
    .observe(document.documentElement, { childList: true, subtree: true });   // EH swaps the body

  // Event Horizon moves between pages without a load (pushState, a new body): start over on another entity
  function navCheck() {
    if (location.pathname === PATH) return;
    PATH = location.pathname;
    const m = PATH.match(ENT_RE);
    if (m && m[1] === TYPE && m[2] === MBID) return;
    closePop(); reset(); S.eh = null; S.have = haveNow();
    TYPE = m ? m[1] : null; MBID = m ? m[2] : null;
    LOG.session();   // each entity its own session in the history
    LOG.info(TYPE ? 'Navigated to ' + TYPE + ' ' + MBID : 'Navigated off an entity');
    mkDock(); draw();
    if (TYPE && CFG.background) collect();
  }
  addEventListener('popstate', () => setTimeout(navCheck));
  new MutationObserver(() => navCheck()).observe(document.documentElement, { childList: true, subtree: true });

  // ── Mission Control adapter ───────────────────────────────────────────────
  // Mission Control asks over document events with JSON-string details (userscripts/mission_control/DEVELOP.md).
  // On a release: a probe collects as the window does (a collect already done for this release is reused) and
  // reports one finding per MusicBrainz genre or favourite the links gave; apply upvotes the selected ones, on the
  // release group and recordings too when the window's checkbox is on.
  const mcSend = (type, d) => document.dispatchEvent(new CustomEvent(type, { detail: JSON.stringify(d) }));
  const mcRel = () => TYPE === 'release' && MBID ? MBID : null;
  const mcSleep = ms => new Promise(r => setTimeout(r, ms));
  const mcHello = () => { const rel = mcRel(); if (rel) mcSend('mc:provider', { id: 'fl', name: NAME, version: VER, release: rel, capabilities: ['probe', 'apply'] }); };
  const mcParse = e => { try { return JSON.parse(e.detail) || {}; } catch (x) { return null; } };
  function mcFindings() {
    const out = [];
    let other = 0;
    for (const e of sorted()) {
      if (!e.srcs.size) continue;   // a favourite no link gave: the window offers it, Mission Control doesn't
      if (!e.genre && !e.fav) { other++; continue; }
      const as = [...e.orig].filter(o => o.toLowerCase() !== e.name);
      // the sources go as icons on the row's right (Mission Control draws them); the words only say what they called it
      const why = as.length ? ['as ' + as.join(', ')] : [];
      const state = S.have.has(e.name) ? 'linked' : e.name.includes(',') ? 'withheld' : e.genre ? 'new' : 'unsure';
      if (state === 'withheld') why.push('has a comma, which MusicBrainz splits: map it in Fuzzy Logic first');
      if (state === 'unsure') why.push('a favourite, not a MusicBrainz genre');
      out.push({ key: e.name, name: e.name, state, why: why.join(' · '), sources: [...e.srcs.keys()].map(s => ({ icon: s === 'rym' ? 'rateyourmusic' : s, name: SOURCES[s] || s })), genre: !!e.genre });
    }
    return { findings: out, other };
  }
  document.addEventListener('mc:discover', () => { LOG.info('Mission Control asked — answering as provider fl'); mcHello(); });
  document.addEventListener('mc:probe', async e => {
    const d = mcParse(e), rel = mcRel();
    if (!d || !rel || d.release !== rel || (d.only && !d.only.includes('fl'))) return;
    const say = note => mcSend('mc:progress', { id: 'fl', run: d.run, state: 'busy', note });
    const note = () => {
      const st = Object.values(S.status), done = st.filter(v => v.state !== 'run').length;
      return st.length ? 'reading ' + done + ' of ' + plural(st.length, 'source') : 'collecting genres';
    };
    LOG.info('Mission Control probe ' + d.run);
    say('collecting genres');
    const tick = setInterval(() => say(note()), 5000);
    try {
      if (!S.ran && !S.busy) collect();
      while (S.busy || !S.ran) { await mcSleep(300); if (mcRel() !== rel) return; }
      // your own votes, so a genre you voted for reads as linked
      for (let i = 0; i < 40 && !ownKnown(); i++) { ownNow(); await mcSleep(250); }
      S.have = haveNow();
      const { findings, other } = mcFindings();
      const srcs = Object.keys(S.status).filter(k => S.status[k].ok).map(k => SOURCES[k]);
      const nNew = findings.filter(x => x.state === 'new').length;
      const summary = !Object.keys(S.status).length ? 'No supported links on this release'
        : plural(findings.length, 'genre') + (srcs.length ? ' from ' + srcs.join(', ') : '') + (nNew < findings.length ? ' · ' + nNew + ' not voted yet' : '') + (other ? ' · ' + plural(other, 'other tag') + ' in Fuzzy Logic' : '');
      LOG.info('Mission Control probe: ' + summary);
      mcSend('mc:findings', { id: 'fl', run: d.run, release: rel, findings, summary });
    } catch (x) {
      LOG.error('Mission Control probe failed: ' + x.message);
      mcSend('mc:findings', { id: 'fl', run: d.run, release: rel, findings: [], summary: 'Failed: ' + x.message });
    } finally { clearInterval(tick); }
  });
  document.addEventListener('mc:apply', async e => {
    const d = mcParse(e), rel = mcRel();
    if (!d || d.id !== 'fl' || !rel || d.release !== rel) return;
    const tags = (d.keys || []).filter(t => t && !t.includes(','));
    const done = o => mcSend('mc:applied', Object.assign({ id: 'fl', run: d.run }, o));
    if (!tags.length) { done({ ok: true, sent: 0, note: 'nothing to vote' }); return; }
    if (!loggedIn) { done({ ok: false, sent: 0, note: 'log in to vote' }); return; }
    if (d.dry) { LOG.info('Mission Control dry run: would upvote ' + tags.join(', ')); done({ ok: true, sent: 0, note: 'dry run: would vote ' + plural(tags.length, 'genre') }); return; }
    try {
      mcSend('mc:progress', { id: 'fl', run: d.run, state: 'busy', note: 'voting ' + plural(tags.length, 'genre') });
      const n = await vote(await targets(), tags, 'upvote');
      tags.forEach(t => { S.have.add(t); S.ent.add(t); S.sel.delete(t); const o = own.get(ownKey()); if (o) o.add(t); });
      document.dispatchEvent(new CustomEvent('mbu-tags-voted', { detail: { path: '/' + TYPE + '/' + MBID, kind: 'upvote', genres: tags.filter(t => (S.tags.get(t) || {}).genre), tags: tags.filter(t => !(S.tags.get(t) || {}).genre) } }));
      badge(); draw();
      done({ ok: true, sent: tags.length, note: 'voted ' + plural(tags.length, 'genre') + ' on ' + n + ' entit' + (n === 1 ? 'y' : 'ies') });
    } catch (x) {
      LOG.error('Mission Control vote failed: ' + x.message);
      done({ ok: false, sent: 0, note: 'vote failed: ' + x.message, retry: /HTTP (429|5\d\d|undefined)/.test(x.message) });
    }
  });
  mcHello();

  window.__fuzzyLogic = S;   // for the specs
  mkDock();
  if (TYPE && CFG.background) collect();
})();
