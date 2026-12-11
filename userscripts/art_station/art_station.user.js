// ==UserScript==
// @name         Art Station
// @namespace    https://musicbrainz.org/
// @version      2026.12.11.194934
// @description  Cover/event-art editor for MusicBrainz — one gallery to view, group, sort, reorder, retype, comment, remove, download and source (MH Covers) a release's cover art (or an event's event art), staged and applied on Enter edit. PoC (discussion #230).
// @author       majkinetor
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+Cjx0aXRsZT5BcnQgU3RhdGlvbjwvdGl0bGU+CjxjaXJjbGUgY3g9Ijg2IiBjeT0iNjQiIHI9IjM4IiBmaWxsPSIjMWIwZjNiIiBzdHJva2U9IiNiOTY3ZmYiIHN0cm9rZS13aWR0aD0iMyIvPgo8Y2lyY2xlIGN4PSI4NiIgY3k9IjY0IiByPSIyOC44OCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNGEzNDgwIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxjaXJjbGUgY3g9Ijg2IiBjeT0iNjQiIHI9IjIwLjkwMDAwMDAwMDAwMDAwMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNGEzNDgwIiBzdHJva2Utd2lkdGg9IjEuNSIvPgo8Y2lyY2xlIGN4PSI4NiIgY3k9IjY0IiByPSIxMS4wMiIgZmlsbD0iI2ZmNzFjZSIvPjxjaXJjbGUgY3g9Ijg2IiBjeT0iNjQiIHI9IjIuNTA4IiBmaWxsPSIjMWIwZjNiIi8+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhcy1za3ljIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwLjAwIiBzdG9wLWNvbG9yPSIjN2ZlN2ZmIi8+PHN0b3Agb2Zmc2V0PSIwLjUwIiBzdG9wLWNvbG9yPSIjZDlhNmZmIi8+PHN0b3Agb2Zmc2V0PSIxLjAwIiBzdG9wLWNvbG9yPSIjZmY3MWNlIi8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9ImFzLWNjIj48cmVjdCB4PSIxMCIgeT0iMjIiIHdpZHRoPSI3OCIgaGVpZ2h0PSI4NCIgcng9IjgiLz48L2NsaXBQYXRoPjwvZGVmcz4KPGcgY2xpcC1wYXRoPSJ1cmwoI2FzLWNjKSI+PHJlY3QgeD0iMTAiIHk9IjIyIiB3aWR0aD0iNzgiIGhlaWdodD0iODQiIGZpbGw9InVybCgjYXMtc2t5YykiLz4KPGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhcy1nczIiIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmY2YTgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZjhhNWMiLz48L2xpbmVhckdyYWRpZW50Pgo8bWFzayBpZD0iYXMtbXMyIj48cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgZmlsbD0iI2ZmZiIvPjxyZWN0IHg9IjI1LjYiIHk9IjY3LjIiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjEuMiIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9IjY5LjgiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjEuNSIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9IjczLjAiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjEuOCIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9Ijc3LjAiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjIuMyIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9IjgyLjAiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjIuOSIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9Ijg4LjMiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjMuNiIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9Ijk2LjIiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjQuNSIgZmlsbD0iIzAwMCIvPjwvbWFzaz48L2RlZnM+CjxjaXJjbGUgY3g9IjQ5IiBjeT0iNzYuMDgiIHI9IjIzLjQiIGZpbGw9InVybCgjYXMtZ3MyKSIgbWFzaz0idXJsKCNhcy1tczIpIi8+PHJlY3QgeD0iMTAiIHk9Ijc0LjA4IiB3aWR0aD0iNzgiIGhlaWdodD0iMzEuOTIiIGZpbGw9IiNiOTY3ZmYiLz48cGF0aCBkPSJNMTAgNzQuMDhIODhNMTAgNzcuOUg4OE0xMCA4My4ySDg4TTEwIDkxLjRIODhNMTAgMTA0LjJIODhNMzQuOCA3NC4wOEwtNDguNSAxMDZNMzguNCA3NC4wOEwtMjQuMSAxMDZNNDEuOSA3NC4wOEwwLjMgMTA2TTQ1LjUgNzQuMDhMMjQuNiAxMDZNNDkuMCA3NC4wOEw0OS4wIDEwNk01Mi41IDc0LjA4TDczLjQgMTA2TTU2LjEgNzQuMDhMOTcuOCAxMDZNNTkuNiA3NC4wOEwxMjIuMSAxMDZNNjMuMiA3NC4wOEwxNDYuNSAxMDYiIHN0cm9rZT0iI2ZmZmI5NiIgc3Ryb2tlLXdpZHRoPSIxLjMiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvZz48cmVjdCB4PSIxMCIgeT0iMjIiIHdpZHRoPSI3OCIgaGVpZ2h0PSI4NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzJhMTQ1OCIgc3Ryb2tlLXdpZHRoPSIzIi8+Cjwvc3ZnPgo=
// @match        *://*.musicbrainz.org/release/*
// @match        *://*.musicbrainz.org/release/*/cover-art*
// @match        *://*.musicbrainz.org/release/*/add-cover-art*
// @match        *://*.musicbrainz.org/event/*/event-art*
// @match        *://*.musicbrainz.org/event/*/add-event-art*
// @match        *://*.musicbrainz.org/release-group/*/artwork
// @match        *://vgmdb.net/album/*
// @match        *://*.vgmdb.net/album/*
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_openInTab
// @grant        unsafeWindow
// @connect      *
// @run-at       document-start
// ==/UserScript==
//
// Phase-1 PoC. Principle: "you get what you see" — the gallery is the staged
// state; Enter edit makes MB match it. Reads live cover art (CAA JSON + the
// page), no uploads yet (Add/Enter-edit submission land next).
(function () {
  'use strict';
  // the sandbox has its own archive (beta.coverartarchive.org, served from test.musicbrainz.org): production's lists images
  // the sandbox's database doesn't have, whose edit forms there answer 404
  const CAA_ORIGIN = location.hostname === 'test.musicbrainz.org' ? 'https://beta.coverartarchive.org' : 'https://coverartarchive.org';
  // an image the sandbox's archive lacks (a release copied from production keeps production's images) comes from
  // production's: capture its first error before any other handler, which would give the image up
  if (CAA_ORIGIN !== 'https://coverartarchive.org') document.addEventListener('error', e => {
    const im = e.target;
    if (!(im instanceof HTMLImageElement) || !/^https:\/\/beta\.coverartarchive\.org\//.test(im.src)) return;
    e.stopImmediatePropagation();
    im.src = im.src.replace(/^https:\/\/beta\./, 'https://');
  }, true);
  // #1090 VGMdb is behind Cloudflare, which a GM request can't pass: Art Station opens the album in a tab
  // (#mbu-as=<token>), and this copy, running there, hands the page back through GM storage
  if (/(^|\.)vgmdb\.net$/.test(location.hostname)) {
    const tok = (location.hash.match(/mbu-as=([\w-]+)/) || [])[1];
    if (!tok || typeof GM_setValue === 'undefined') return;
    const t0 = Date.now();
    const look = () => {
      if (document.getElementById('cover_gallery') || document.getElementById('coverart')) {
        GM_setValue('as:vgmdb:' + tok, { html: document.documentElement.outerHTML, url: location.href.split('#')[0] });
        return;
      }
      if (Date.now() - t0 < 120000) setTimeout(look, 500);
    };
    look();
    return;
  }
  // one copy per page: with String Theory and a standalone install both on, the newer one runs (#653)
  const SETTINGS_ONLY = typeof MBU_SETTINGS_ONLY !== 'undefined' && !!MBU_SETTINGS_ONLY;   // #851: String Theory started this copy only to open its settings
  if (!SETTINGS_ONLY && !mbuClaim('art_station', 'Art Station')) return;
  // the shared MusicBrainz request gate (#633) — first, so nothing can call it before its consts exist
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
  mbnReasons((u, m) => /archive\.org\/metadata/.test(u) ? 'upload check'
      : /(cover|event)artarchive\.org/.test(u) ? 'current art'
      : /\/ws\/js\/|\/(add|remove|reorder)-(cover|event)-art/.test(u) || m === 'POST' ? 'upload'
      : /open_edits/.test(u) ? 'open edits'
      : /\/ws\/2\/.*url-rels/.test(u) ? 'links'
      : /\/ws\/2\/release.*recordings/.test(u) ? 'tracks'
      : /\.(jpe?g|png|webp|gif)(\?|$)|bcbits|scdn\.co|ytimg|googleusercontent|i\.audiomack|dzcdn|mzstatic|resources\.tidal|static\.qobuz|media-amazon|vgm\.io|rovicorp|ebayimg/i.test(u) ? 'image size'
      : /itunes|deezer|qobuz|spotify|melon|discogs|tidal|youtube|amazon|audiomack|bandcamp|ebay\./.test(u) ? 'find art'
      : /\/(cover|event)-art(\?|$)/.test(u) ? 'current art' : undefined);
  // <ST-MBPAGE> — generated by dev/mbpage/sync-mbpage.mjs from dev/mbpage/mb-page.mjs — DO NOT EDIT
  const MBP_COVER_TYPES = {"1":"Front","2":"Back","3":"Booklet","4":"Medium","5":"Obi","6":"Spine","7":"Track","8":"Other","9":"Tray","10":"Sticker","11":"Poster","12":"Liner","13":"Watermark","14":"Raw/Unedited","15":"Matrix/Runout","48":"Top","49":"Bottom"};
  function mbpCoverTypeId(name) {
      const want = String(name || '').trim().toLowerCase();
      for (const [id, n] of Object.entries(MBP_COVER_TYPES)) if (n.toLowerCase() === want) return id;
      return null;
  }
  function mbpReleaseLinkList(doc) {
      doc = doc || document;
      const lists = [...doc.querySelectorAll('ul.external_links')].map(ul => {
          let h = ul.previousElementSibling;
          while (h && !/^H\d$/.test(h.tagName)) h = h.previousElementSibling;
          return { ul, head: h && h.classList.contains('external-links') ? (h.textContent || '').trim() : null };
      }).filter(l => l.head !== null);
      const lang = (doc.documentElement && doc.documentElement.lang) || 'en';
      const key = 'mbu.extLinksHeading.' + lang;   // shared storage: every script learns it once
      if (lists.length >= 2) {
          // the release group's is the last; the release's is the one headed differently from it
          const rgHead = lists[lists.length - 1].head;
          const own = lists.find(l => l.head !== rgHead);
          if (!own) return null;
          if (!/^en\b/i.test(lang)) { try { localStorage.setItem(key, JSON.stringify(own.head)); } catch (e) { /* storage blocked: nothing learnt */ } }
          return own.ul;
      }
      if (lists.length !== 1) return null;
      if (/^external links$/i.test(lists[0].head)) return lists[0].ul;
      if (/^en\b/i.test(lang)) return null;   // English needs nothing learnt: any other heading is the release group's
      let learnt = null;
      try { learnt = JSON.parse(localStorage.getItem(key)); } catch (e) { /* storage blocked */ }
      return learnt && learnt === lists[0].head ? lists[0].ul : null;
  }
  function mbpReleaseJsonLinks(doc) {
      doc = doc || document;
      const mbid = ((doc.location && doc.location.pathname) || '').match(/\/release\/([0-9a-f-]{36})/i);
      for (const s of doc.querySelectorAll('script[type="application/json"]')) {
          const t = s.textContent || '';
          if (t.indexOf('"relationships"') < 0) continue;
          let rel = null;
          try { rel = JSON.parse(t).release; } catch (e) { continue; }
          if (!rel || rel.entityType !== 'release' || !Array.isArray(rel.relationships)) continue;
          if (mbid && rel.gid && rel.gid.toLowerCase() !== mbid[1].toLowerCase()) continue;
          // MB writes some protocol-relative (//x.bandcamp.com), as in its sidebar: resolve them
          const abs = h => { try { return new URL(h, (doc.location && doc.location.href) || 'https://musicbrainz.org/').href; } catch (e) { return ''; } };
          return rel.relationships.map(r => r && r.target).filter(u => u && u.entityType === 'url' && u.href_url).map(u => abs(u.href_url)).filter(u => /^https?:/.test(u));
      }
      return null;
  }
  function mbpReleaseLinks(doc) {
      const data = mbpReleaseJsonLinks(doc);
      if (data) return [...new Set(data)];
      const ul = mbpReleaseLinkList(doc);
      // MB writes some hrefs protocol-relative (//x.bandcamp.com): a.href resolves them
      return ul ? [...ul.querySelectorAll('a[href]')].map(a => a.href).filter(u => /^https?:/.test(u)) : [];
  }
  // </ST-MBPAGE>

  // Works on BOTH a release's cover art and an event's event art — same gallery,
  // same flow, only the entity differs (archive host, the */-art endpoint suffix,
  // and the type vocabulary). Everything downstream goes through ENT. (#241)
  // the platforms Art Station can source art from (providerOf) — above the page check,
  // because the Mission Control adapter on the release page needs it too (#680)
  const ART_PROVIDERS = [
    { re: /(^|\.)discogs\.com$/i, name: 'Discogs', domain: 'discogs.com' },
    { re: /(^|\.)allmusic\.com$/i, name: 'AllMusic', domain: 'allmusic.com' },
    { re: /(^|\.)bandcamp\.com$/i, name: 'Bandcamp', domain: 'bandcamp.com' },
    { re: /(^|\.)music\.apple\.com$|(^|\.)itunes\.apple\.com$/i, name: 'Apple Music', domain: 'music.apple.com' },
    { re: /(^|\.)open\.spotify\.com$|(^|\.)spotify\.com$/i, name: 'Spotify', domain: 'spotify.com' },
    // Amazon Music apart from the shop: a release often has both, and the menu keeps one entry per name
    { re: /(^|\.)amazon\./i, path: u => /(^|\.)music\.amazon\./i.test(u.hostname) || /^\/albums\//.test(u.pathname), name: 'Amazon Music', domain: 'music.amazon.com' },
    { re: /(^|\.)amazon\./i, name: 'Amazon', domain: 'amazon.com' },
    { re: /(^|\.)deezer\.com$/i, name: 'Deezer', domain: 'deezer.com' },
    { re: /(^|\.)tidal\.com$/i, name: 'Tidal', domain: 'tidal.com' },
    { re: /(^|\.)qobuz\.com$/i, name: 'Qobuz', domain: 'qobuz.com' },
    { re: /(^|\.)vgmdb\.net$/i, name: 'VGMdb', domain: 'vgmdb.net', interactive: true },
    { re: /7digital\./i, name: '7digital', domain: '7digital.com' },
    { re: /(^|\.)beatport\.com$/i, name: 'Beatport', domain: 'beatport.com' },
    // Audiomack (#664): an album's or a song's page; its cover is WebP, converted on adding
    { re: /(^|\.)audiomack\.com$/i, path: u => /\/(album|song)\//.test(u.pathname), name: 'Audiomack', domain: 'audiomack.com' },
    { re: /(^|\.)melon\.com$/i, name: 'Melon', domain: 'melon.com' },
    { re: /(^|\.)bugs\.co\.kr$/i, name: 'Bugs', domain: 'music.bugs.co.kr' },
    { re: /(^|\.)junodownload\.com$|(^|\.)juno\.co\.uk$/i, name: 'Juno', domain: 'juno.co.uk' },
    // YouTube Music (#957): only an album link (a playlist OLAK5uy_…, or a browse page MPREb_…), on any YouTube host;
    // a plain video's link would give its video frame, not a cover
    { re: /(^|\.)youtube\.com$|^youtu\.be$/i, path: u => /^OLAK5uy_/.test(u.searchParams.get('list') || '') || /^\/browse\/MPREb_/.test(u.pathname), name: 'YouTube Music', domain: 'music.youtube.com' },
  ];

  /* ── Mission Control adapter (#680) ─────────────────────────────────────────
     On the release page itself Art Station has no UI: it only answers Mission
     Control (document events, JSON-string details — see
     userscripts/mission_control/DEVELOP.md). A probe reads the Cover Art Archive's
     listing for the release and the release's own external links (the sidebar's
     "External links" block, not the release group's), and offers each linked
     platform Art Station can source from. Ticked by default only when the release
     has no front cover yet. Apply opens this release's cover-art page seeded with
     the ticked links: there Art Station imports from them and keeps the best
     cover (as middle-click on its URL button does), for you to review and enter. */
  const MC_OV = !SETTINGS_ONLY && location.pathname.match(/^\/release\/([0-9a-f-]{36})\/?$/i);
  if (MC_OV) {
    const PAGE_REL = MC_OV[1].toLowerCase();
    // Event Horizon shows another release without loading its page and names it in <html data-mbu-release>:
    // Mission Control asks about that one, and the page's DOM still belongs to the loaded release
    const shown = () => { const r = document.documentElement.getAttribute('data-mbu-release'); return r && /^[0-9a-f-]{36}$/i.test(r) ? r.toLowerCase() : PAGE_REL; };
    let rel = PAGE_REL, relLinks = [], sharedLinks = false;   // relLinks: the shown release's links, as Mission Control sent them
    const log = mbuLog({ name: 'Art Station', version: () => (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '?', key: 'artstation:logwin' });
    const send = (type, detail) => document.dispatchEvent(new CustomEvent(type, { detail: JSON.stringify(detail) }));
    const ver = (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) || '?';
    const hello = () => { rel = shown(); send('mc:provider', { id: 'as', name: 'Art Station', version: ver, release: rel, capabilities: ['probe', 'apply'] }); };
    let last = [], mcPlan = { replace: false };   // mcPlan: what the last probe decided for Enter
    const releaseLinks = () => rel === PAGE_REL && !sharedLinks ? mbpReleaseLinks() : relLinks;   // #722 the release's own list, in any language
    const caa = () => new Promise(res => {
      try {
        mbnGm({ method: 'GET', url: CAA_ORIGIN + '/release/' + rel, timeout: 20000,
          onload: r => { try { res(r.status === 200 ? JSON.parse(r.responseText) : { images: [] }); } catch (e) { res(null); } },
          onerror: () => res(null), ontimeout: () => res(null) });
      } catch (e) { res(null); }
    });
    // the best cover against the fronts already there: a larger one replaces the one front there,
    // with several fronts it's only added. A front still 0×0 couldn't be measured (no cover is
    // 0×0: the Cover Art Archive hasn't processed it yet, or it's a PDF), so nothing is compared
    // and nothing replaced (#715). So too when the archive lists a front the frame didn't find (#772)
    const vsFronts = (best, existing, front) => {
      const px = x => (x.w || 0) * (x.h || 0);
      const top = existing.slice().sort((a, b) => px(b) - px(a))[0];
      const unknown = existing.some(x => !x.w) || (!!front && !top);
      const larger = !!(best && !unknown && (!top || px(best) > px(top)));
      return { top, larger, unknown, replace: !!(best && top && larger && existing.length === 1) };
    };
    document.addEventListener('mc:discover', () => { log.info('Mission Control asked — answering as provider as'); hello(); });
    document.addEventListener('mc:probe', async e => {
      let d = {};
      try { d = JSON.parse(e.detail) || {}; } catch (x) { return; }
      if ((d.release && d.release !== shown()) || (d.only && !d.only.includes('as'))) return;
      rel = shown();
      sharedLinks = Array.isArray(d.relLinks); if (sharedLinks) relLinks = d.relLinks;
      send('mc:progress', { id: 'as', run: d.run, state: 'busy', note: 'reading the Cover Art Archive' });
      const j = await caa();
      const imgs = (j && j.images) || [];
      // the page's own "Cover art (N)" tab as well: the archive's listing can lag behind (#680)
      const tabN = rel !== PAGE_REL ? 0 : +((([...document.querySelectorAll('.tabs a, ul.tabs a')].find(a => /\/cover-art$/.test(a.getAttribute('href') || '')) || {}).textContent || '').match(/\((\d+)\)/) || [])[1] || 0;
      let front = imgs.some(i => i.front || (i.types || []).includes('Front'));
      const seen = new Set();
      // #724: the album links taken in Platform Check's card count too: Execute adds them before
      // the cover is entered. The release's own link wins a platform both have.
      const own = releaseLinks(), pend = (Array.isArray(d.links) ? d.links : []).filter(u => /^https?:/.test(u) && !own.includes(u));
      last = own.concat(pend).map(u => ({ u, p: providerOf(u), pend: pend.includes(u) })).filter(x => x.p && !seen.has(x.p.name) && seen.add(x.p.name));
      if (pend.length) log.info('Mission Control probe ' + d.run + ': ' + pend.length + ' album link(s) taken in Platform Check, not on the release yet: ' + pend.join(' '));
      const icon = name => (Object.entries({ 'Apple Music': 'apple', Spotify: 'spotify', Deezer: 'deezer', Tidal: 'tidal', Qobuz: 'qobuz', Bandcamp: 'bandcamp', Discogs: 'discogs', Beatport: 'beatport', '7digital': 'sevendigital', Amazon: 'amazonmusic', 'Amazon Music': 'amazonmusic', Audiomack: 'audiomack', Melon: 'melon', Bugs: 'bugs', 'YouTube Music': 'ytmusic' }).find(([n]) => n === name) || [])[1] || null;
      // the best cover, sourced headless, compared with the fronts already there (the frame measures them)
      let got = null;
      if (last.length) {
        send('mc:progress', { id: 'as', run: d.run, state: 'busy', note: 'finding the best cover' });
        got = await mcSource(last.map(x => x.u), note => send('mc:progress', { id: 'as', run: d.run, state: 'busy', note }));
      }
      const best = got && got.best, existing = (got && got.existing) || [];
      if (existing.length) front = true;
      const { top, larger, replace, unknown } = vsFronts(best, existing, front);
      mcPlan = { replace };
      const why = !front ? null : !best ? 'the release already has a front cover'
        : unknown ? "the current front isn't processed by the Cover Art Archive yet, so its size is unknown; probe again later"
        : larger ? (replace ? `larger than the current front (${top.w}×${top.h}), which it replaces` : `larger than the current fronts (up to ${top.w}×${top.h}); added beside them`)
        : `not larger than the current front (${top.w}×${top.h})`;
      const state = !front || larger ? 'new' : 'unsure';
      // the rows are the sources searched, not covers to enter: only the best cover's row is entered
      // (role 'best'), the others only took part in the search (role 'searched')
      const bp = String((best && best.provider) || '').toLowerCase();
      const won = bp && (last.find(x => bp === x.p.name.toLowerCase() || bp.includes(x.p.name.toLowerCase())) || {}).p;
      // #751: each platform's own cover, the largest it gave, as `cover`: MC shows its size in a column of its own,
      // a link to it; a platform the search found nothing on comes as w 0 ("no cover")
      const coverOf = p => ((best && best.found) || []).filter(c => { const n = String(c.provider || '').toLowerCase(), m = p.name.toLowerCase(); return n === m || n.includes(m); })
        .sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
      const findings = last.map(x => {
        const c = coverOf(x.p) || (x.p === won ? { w: best.w, h: best.h, bytes: best.bytes } : best && best.found ? { w: 0, h: 0 } : null);
        const f = { key: x.p.name, name: x.p.name, icon: icon(x.p.name), url: x.u, state, pending: x.pend || undefined, cover: c ? { w: c.w, h: c.h, bytes: c.bytes || 0, url: c.url || '' } : undefined };
        if (!won) return Object.assign(f, why ? { why } : {});
        if (x.p === won) return Object.assign(f, { role: 'best', why: 'the best cover' + (why ? '; ' + why : ': entered as the front cover') });
        return Object.assign(f, { role: 'searched', why: larger ? 'only ' + won.name + '\'s larger cover is entered' : won.name + '\'s was the largest found' });
      }).sort((a, b) => (b.role === 'best') - (a.role === 'best'));   // the one entered leads
      const n = Math.max(imgs.length, tabN, existing.length);
      const summary = j == null && !n ? 'Cover Art Archive: could not be read'
        : n ? 'Cover art: ' + n + ' image' + (n === 1 ? '' : 's') + (front ? ', front cover ✓' : ', no front cover') : 'Cover art: none yet';
      log.info('Mission Control probe ' + d.run + ': ' + summary + ' (archive ' + imgs.length + ', tab ' + tabN + ', frame ' + existing.length + ') · ' + findings.length + ' source(s): ' + findings.map(x => x.name).join(', ') + (why ? ' · ' + why : ''));
      send('mc:findings', { id: 'as', run: d.run, release: rel, summary, findings, best: best ? Object.assign({ larger, replace, unknown, current: top || null }, best) : null });
      stage();
    });
    // #680: covers are sourced and entered in a frame of the cover-art page, where Art Station runs
    // for Mission Control (mc_frame) and talks back by postMessage. One frame at a time.
    // #784: the frame is Art Station's own gallery, shown in MC's cover-art card (mc_embed)
    let frame = null;   // { el, token, urls, best, existing, h, full, used }
    const frameMsgs = new Set();
    window.addEventListener('message', e => {
      if (e.origin !== location.origin || !e.data || e.data.mcAs !== 1 || !frame || e.data.token !== frame.token) return;
      frameMsgs.forEach(f => f(e.data));
    });
    const framePost = o => { if (frame) frame.el.contentWindow.postMessage(Object.assign({ mcAs: 1, token: frame.token }, o), location.origin); };
    // #784: the best front in or out as its source rows are ticked on MC's card (mc:stage), and with it the smaller
    // front it replaces, so the gallery shows what Execute does
    let stageFront = null;
    const stage = () => { if (frame && frame.best && stageFront !== null) framePost({ type: 'stage', front: stageFront, replace: !!mcPlan.replace }); };
    document.addEventListener('mc:stage', e => {
      let d = {};
      try { d = JSON.parse(e.detail) || {}; } catch (x) { return; }
      if (d.id !== 'as' || (d.release && d.release !== rel)) return;
      stageFront = !!d.front;
      stage();
    });
    // #784: the frame is kept over the card's slot (#mc-as-slot), as moving an iframe into the card loads it again,
    // hidden while MC shows something of its own over the card, and over the whole window while the gallery shows
    // full screen or a dialog. The slot takes the gallery's height.
    // It is made in MC's center column (.mc-center, position:relative), placed there with position:absolute, so the
    // browser scrolls and clips it with the column itself. A fixed frame moved by script after each scroll lagged a
    // frame behind the scroll and jumped (Firefox scrolls off the main thread). MC keeps the column when it rebuilds
    // its body; closing MC removes it, and with it the frame, which is then dropped. Outside the column (no MC
    // window) the frame is fixed and clipped to the slot's scrolling parents, as before.
    const HIDDEN = w => 'position:fixed;left:-20000px;top:0;width:' + (w || 1200) + 'px;height:900px;border:0;opacity:0;pointer-events:none';
    let clipBy = { slot: null, xs: [] };
    const scrollers = slot => {
      if (clipBy.slot !== slot) {
        const xs = [];
        for (let n = slot.parentElement; n && n !== document.documentElement; n = n.parentElement) { const o = getComputedStyle(n); if (/auto|scroll|hidden|clip/.test(o.overflowX + o.overflowY)) xs.push(n); }
        clipBy = { slot, xs };
      }
      return clipBy.xs;
    };
    // only what shows: String Theory keeps its settings window (#st-cfg-ov) in the page, display:none, to open fast
    const COVERS = '#mc-cover, #mc-root .mbu-ov, body > .mbu-ov, #mbu-logpop:not(.min)';
    const covers = () => [...document.querySelectorAll(COVERS)].filter(n => n.getClientRects().length);
    let placeOn = false, placeSoon = false;
    // #1095: no per-frame loop and no DOM watcher. Scroll, resize and the frame's messages place it on the next
    // frame; a slow tick catches what has no event (an MC window opening over the card, a layout shift)
    const soon = () => { if (placeSoon || !frame) return; placeSoon = true; requestAnimationFrame(() => { placeSoon = false; place(); }); };
    const tick = () => { if (!frame) { placeOn = false; return; } place(); setTimeout(tick, 250); };
    const inColumn = () => !!frame && !!frame.el.parentElement && frame.el.parentElement.classList.contains('mc-center');
    const onScroll = () => { if (frame && !inColumn()) soon(); };   // in the column the browser scrolls it
    const place = () => {
      if (!frame) { placeOn = false; return; }
      if (!frame.el.isConnected) {
        // MC closed and took its column, and the frame in it: drop it, so a probe or an Execute sources again
        const t = 'gallery: the frame left the page with Mission Control\'s window' + (frame.busy ? ', during an Execute' : '');
        log.info('Mission Control ' + t); send('mc:note', { id: 'as', release: rel, text: t });
        frame = null; placeOn = false;
        frameMsgs.forEach(f => { f({ type: 'best', best: null }); f({ type: 'entered', ok: false, error: 'Mission Control was closed while the gallery was entering the cover art' }); });
        return;
      }
      const f = frame.el, slot = document.getElementById('mc-as-slot');
      let css, cov = null;   // the covers, read once per frame (#1095)
      const coverList = () => cov || (cov = covers());
      if (frame.full) css = 'position:fixed;left:0;top:0;width:100vw;height:100vh;border:0;opacity:1;pointer-events:auto;z-index:2147483646';
      else {
        const r = slot && frame.h ? slot.getBoundingClientRect() : null;
        if (slot && frame.h && slot.style.height !== frame.h + 'px') slot.style.height = frame.h + 'px';
        if (!r || !r.width || coverList().length) css = HIDDEN(r && r.width ? Math.round(r.width) : frame.w);
        else {
          frame.w = Math.round(r.width);
          const col = inColumn() ? f.parentElement : null;
          let t = r.top, b = r.top + frame.h, l = r.left, rt = r.right;
          if (col) {
            const q = col.getBoundingClientRect();
            t = r.top - q.top - col.clientTop + col.scrollTop; l = r.left - q.left - col.clientLeft + col.scrollLeft;
            css = 'position:absolute;left:' + Math.round(l) + 'px;top:' + Math.round(t) + 'px;width:' + r.width + 'px;height:' + frame.h + 'px;border:0;opacity:1;pointer-events:auto;z-index:1';
          }
          else {
          scrollers(slot).forEach(n => { const q = n.getBoundingClientRect(); t = Math.max(t, q.top); b = Math.min(b, q.bottom); l = Math.max(l, q.left); rt = Math.min(rt, q.right); });
          css = b <= t || rt <= l ? HIDDEN(frame.w)
            : 'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + frame.h + 'px;border:0;opacity:1;pointer-events:auto;z-index:2147483001;'
              + 'clip-path:inset(' + Math.max(0, t - r.top) + 'px ' + Math.max(0, r.right - rt) + 'px ' + Math.max(0, r.top + frame.h - b) + 'px ' + Math.max(0, l - r.left) + 'px)';
          }
        }
      }
      // why the gallery shows or not, logged when it changes (an empty gallery slot during Execute)
      let why;
      if (frame.full) why = 'full screen';
      else if (!slot) why = 'hidden: no #mc-as-slot';
      else if (!frame.h) why = 'hidden: the frame has not told its height yet';
      else {
        const r = slot.getBoundingClientRect();
        const cs = coverList().map(n => n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + (n.className && typeof n.className === 'string' ? '.' + n.className.trim().split(/\s+/).join('.') : ''));
        why = !r.width ? 'hidden: the slot has no width'
          : cs.length ? 'hidden: covered by ' + cs.join(', ')
          : /left:-20000px/.test(css) ? 'hidden: clipped away by ' + scrollers(slot).map(n => n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + (typeof n.className === 'string' && n.className ? '.' + n.className.trim().split(/\s+/)[0] : '')).join(' > ')
          : 'shown';
        why += ' · slot ' + Math.round(r.left) + ',' + Math.round(r.top) + ' ' + Math.round(r.width) + '×' + frame.h;
      }
      const whyKey = why.replace(/ · slot .*/, '');
      if (whyKey !== frame.whyKey) { frame.whyKey = whyKey; const t = 'gallery: ' + why + (frame.used ? ' (after Execute)' : '') + (frame.el.isConnected ? '' : ' · frame not in the page'); log.info('Mission Control ' + t); send('mc:note', { id: 'as', release: rel, text: t }); }
      if (f.style.cssText !== css) f.style.cssText = css;
    };
    frameMsgs.add(m => {
      if (m.type === 'size') { if (!frame.h || Math.abs(frame.h - m.h) > 200) log.debug('Mission Control gallery: the frame is ' + m.h + ' px high'); frame.h = m.h; soon(); }
      else if (m.type === 'full') { frame.full = !!m.on; if (m.on) frame.el.focus(); soon(); }
      else if (m.type === 'wheel') {
        const slot = document.getElementById('mc-as-slot'), xs = slot ? scrollers(slot) : [];
        const k = m.mode === 1 ? 16 : m.mode === 2 ? innerHeight : 1;
        (xs.find(n => n.scrollHeight > n.clientHeight) || document.scrollingElement).scrollBy(m.dx * k, m.dy * k);
      }
      else if (m.type === 'plan') { frame.plan = m; send('mc:plan', { id: 'as', release: rel, ops: m.ops || [], more: m.more || 0 }); }
    });
    // the ticks are a self-ending setTimeout chain, not setInterval: in Violentmonkey on Firefox the
    // interval outlived its clearInterval and kept reporting "finding the best cover" after the answer (#680)
    const waitFrame = (type, ms, onTick) => new Promise(res => {
      const t0 = Date.now();
      let over = false;
      const f = m => { if (m.type === type) done(m); };
      const done = m => { if (over) return; over = true; frameMsgs.delete(f); res(m); };
      const tick = () => {
        if (over) return;
        if (Date.now() - t0 > ms) { done(null); return; }
        if (onTick) onTick(Math.round((Date.now() - t0) / 1000));
        setTimeout(tick, 3000);
      };
      frameMsgs.add(f);
      setTimeout(tick, 3000);
    });
    // #784: a probe keeps the frame, and what was arranged in its gallery, while its sources are the same and
    // nothing was entered from it
    async function mcSource(urls, onTick) {
      const key = rel + ' ' + urls.slice().sort().join(' ');   // a gallery is one release's
      if (frame && frame.best && !frame.used && frame.urls === key) {
        log.info('Mission Control: keeping the gallery, its sources are the same: ' + urls.join(' '));
        return { best: frame.best, existing: frame.existing };
      }
      if (frame) { frame.el.remove(); frame = null; }
      const token = Math.random().toString(36).slice(2);
      const el = document.createElement('iframe');
      el.setAttribute('title', 'Art Station');
      el.style.cssText = HIDDEN();
      el.src = location.origin + '/release/' + rel + '/cover-art?mc_frame=' + token + '&mc_embed=1&mc_source=' + encodeURIComponent(JSON.stringify(urls));
      frame = { el, token, urls: key, best: null, h: 0, w: 0, full: false, used: false };
      log.info('Mission Control: sourcing the best cover in a frame from ' + urls.join(' '));
      const got = waitFrame('best', 300000, s => onTick && onTick('finding the best cover (' + s + ' s)'));
      (document.querySelector('#mc-root .mc-center') || document.body).appendChild(el);
      if (!placeOn) {
        if (!tick.on) { tick.on = true; addEventListener('scroll', onScroll, { capture: true, passive: true }); addEventListener('resize', soon, { passive: true }); }
        placeOn = true; tick();
      }
      const m = await got;
      if (!frame || frame.token !== token) return null;
      frame.best = m ? m.best : null; frame.existing = (m && m.existing) || [];
      log.info('Mission Control: best cover ' + (frame.best ? frame.best.provider + ' ' + frame.best.w + '×' + frame.best.h + ' of ' + frame.best.of : m ? 'none could be imported' : 'timed out'));
      return { best: frame.best, existing: frame.existing };
    }
    // after a clean Execute the gallery shows what the archive now holds: a fresh frame of the cover-art page, not
    // sourcing again (a used frame isn't navigated, #467), so nothing is left staged and Execute has nothing more
    function galleryAfter() {
      const old = frame.el, el = document.createElement('iframe');
      el.setAttribute('title', 'Art Station');
      el.style.cssText = old.style.cssText;
      el.src = location.origin + '/release/' + rel + '/cover-art?mc_frame=' + frame.token + '&mc_embed=1';
      el.addEventListener('load', () => { log.info('Mission Control gallery: the frame after Execute loaded'); send('mc:note', { id: 'as', release: rel, text: 'gallery: the frame after Execute loaded' }); });
      frame.el = el; frame.full = false; frame.plan = null; frame.whyKey = null;
      old.replaceWith(el);
      send('mc:plan', { id: 'as', release: rel, ops: [], more: 0 });
      log.info('Mission Control: the gallery shows the archive after the Execute');
    }
    document.addEventListener('mc:repeat', e => { let d = {}; try { d = JSON.parse(e.detail) || {}; } catch (x) { return; } if (d.id === 'as') framePost({ type: 'repeat' }); });
    document.addEventListener('mc:apply', async e => {
      let d = {};
      try { d = JSON.parse(e.detail) || {}; } catch (x) { return; }
      if (d.id !== 'as' || (d.release && d.release !== rel)) return;
      // #784: Execute enters what the gallery holds: the best front when a source row is taken in (front), the
      // stores' other images taken in there, and whatever else was changed in it
      const urls = last.filter(x => (d.keys || []).includes(x.p.name)).map(x => x.u);
      const front = urls.length > 0;
      const reply = o => send('mc:applied', Object.assign({ id: 'as', run: d.run, release: rel }, o));
      let rep = false;
      const busy = note => send('mc:progress', { id: 'as', run: d.run, state: 'busy', note, repeat: rep });
      const more = frame && frame.plan ? frame.plan.more || 0 : 0;
      if (!front && !more) { reply({ ok: true, sent: 0, note: 'nothing to enter' }); return; }
      if (d.dry) {
        const ops = (frame && frame.plan && frame.plan.ops) || [];
        reply({ ok: true, sent: 0, note: 'dry run: would ' + (ops.length ? ops.map(o => o.label).join(' · ') : 'enter the best cover of ' + urls.length + ' source' + (urls.length === 1 ? '' : 's')) });
        return;
      }
      if (!frame || !frame.best || frame.used) {
        // no gallery to enter from (the probe found nothing, or it was entered from already): source again
        busy('finding the best cover');
        const r = await mcSource(urls.length ? urls : last.map(x => x.u), busy);
        if (!r || !r.best) { reply({ ok: false, sent: 0, note: 'no cover could be imported' }); return; }
        const { top, larger, replace, unknown } = vsFronts(r.best, r.existing);
        mcPlan = { replace };
        stageFront = front; stage();   // a new gallery: the best front as the source rows say
        send('mc:progress', { id: 'as', run: d.run, state: 'busy', note: 'entering the cover', best: Object.assign({ larger, replace, unknown, current: top || null }, r.best) });
      }
      if (stageFront === null) { stageFront = front; stage(); }   // never staged (no card painted): as the source rows say
      log.info('Mission Control apply: entering the gallery' + (front ? ' with the best cover (' + frame.best.provider + ')' : ' without the best cover'));
      busy('entering the cover art');
      // #741: the frame repeats a failed upload (auto-repeat), which can take longer than ten minutes: it is
      // waited for while it says what it does, and its word is the note
      let word = 'entering the cover art', heard = Date.now();
      const onWord = m => { if (m.type === 'progress') { word = m.note || word; rep = !!m.repeat; heard = Date.now(); busy(word); } };
      frameMsgs.add(onWord);
      frame.busy = true;
      const got = waitFrame('entered', 6 * 3600000, s => { if (Date.now() - heard > 600000) frameMsgs.forEach(f => f({ type: 'entered', ok: false, error: 'no word from the cover-art frame for 10 minutes' })); else busy(word + ' (' + s + ' s)'); });
      framePost({ type: 'enter', front, replace: front && mcPlan.replace, note: 'Via ' + (d.mcName || 'Mission Control') + (d.mc ? ' v' + d.mc : '') + ': ' + location.origin + '/release/' + rel });
      const m = await got;
      frameMsgs.delete(onWord);
      if (frame) frame.busy = false;
      log.info('Mission Control apply: ' + JSON.stringify(m));
      const b = frame ? frame.best : null;
      if (m && m.ok && frame) { frame.used = true; galleryAfter(); }
      if (!m) reply({ ok: false, sent: 0, note: 'Art Station did not finish' });
      else if (m.ok) {
        const nx = m.extrasIn || 0, other = Math.max(0, (m.total || 0) - (m.front ? 1 : 0) - nx);
        reply({ ok: true, sent: (m.front ? 1 : 0) + nx + other, note: [m.front && 'entered ' + b.provider + ' ' + b.w + '×' + b.h + ' as the front cover' + (m.replaced ? ', and removed the smaller one' : ''),
          nx && (m.front ? 'and ' : 'entered ') + nx + ' more image' + (nx === 1 ? '' : 's'), other && other + ' other change' + (other === 1 ? '' : 's') + ' from the gallery'].filter(Boolean).join(' ') || 'done' });
      }
      else reply({ ok: false, sent: 0, retry: !m.cancelled && !!m.retry, note: m.cancelled ? 'cancelled' : 'the edit failed' + (m.error ? ': ' + m.error : '') + (m.gaveUp ? ' (repeated for ' + m.gaveUp + ')' : '') });
    });
    hello();
  }

  const ART_PAGE = location.pathname.match(/\/(release|event)\/([0-9a-f-]{36})\/(add-)?(?:cover|event)-art/i);
  // let: Event Horizon can start the gallery in-page on a release's overview (mbu-art-mount), which turns these off
  let VIEW_ONLY = !SETTINGS_ONLY && !ART_PAGE;   // no gallery of its own here: only the full-screen viewer, for another script's images
  let QUIET = SETTINGS_ONLY || VIEW_ONLY;
  // the gallery started in Event Horizon's slot on another page (mbu-art-mount); PAGE_DOC is then the fetched
  // cover-art page, read for its header and notices
  let _embedded = false, PAGE_DOC = document;
  const M = ART_PAGE || ['', 'release', '', undefined];   // #851: the settings alone, on any page

  // mbRestackCorner, the #468 corner slots, is in the ST-UI block (dev/ui/ui-components.mjs).

  const IS_EVENT = M[1].toLowerCase() === 'event';
  let MBID = M[2];
  // #248 the native "add cover art" uploader page (also where integrations like
  // Harmony land, sometimes pre-seeded with images). Art Station fully takes it
  // over: same gallery, plus it harvests any seeded images as staged new covers.
  const IS_ADD = !!M[3];
  const entOf = id => IS_EVENT
    ? { kind: 'event',   base: `/event/${id}`,   art: 'event-art', archive: `https://eventartarchive.org/event/${id}`, noun: 'event art', Noun: 'Event art' }
    : { kind: 'release', base: `/release/${id}`, art: 'cover-art', archive: `${CAA_ORIGIN}/release/${id}`, noun: 'cover art', Noun: 'Cover art' };
  let ENT = entOf(MBID);

  // Deep-link to the current user's Cover/Event Art edit history — the MB edit
  // search pre-filtered to the cover-art + event-art edit types, scoped to "me".
  // Shown as a button in the Enter-edit dialog header. location.origin so it
  // follows to beta.musicbrainz.org too.
  const ART_EDITS_URL = location.origin + '/search/edits?auto_edit_filter=&order=desc&negation=0&combinator=and&conditions.0.field=type&conditions.0.operator=%3D&conditions.0.args=314&conditions.0.args=158&conditions.0.args=316&conditions.0.args=1510&conditions.0.args=315&conditions.0.args=159&conditions.0.args=317&conditions.0.args=1511&conditions.1.field=editor&conditions.1.operator=me&conditions.1.name=&conditions.1.args.0=';

  // append a node to <head>/<html>, deferring if neither exists yet (document-start)
  function appendEl(el) {
    const t = document.head || document.documentElement;
    if (t) { t.appendChild(el); return; }
    new MutationObserver((_, obs) => { const t2 = document.head || document.documentElement; if (t2) { obs.disconnect(); t2.appendChild(el); } }).observe(document, { childList: true });
  }

  // Hide the native cover-art UI BEFORE it paints (we run at document-start), so the
  // tab never flashes MB's gallery before ours mounts. Our gallery uses .as-* only.
  const earlyHide = document.createElement('style');
  earlyHide.textContent = '.artwork-cont,#content>h2,#content>p{display:none!important}';
  appendEl(earlyHide);
  // Hide the native button row (Add / Reorder / Import…) before paint too — a JS hide
  // at render time flashes them on entry AND misses buttons other scripts add late;
  // a document-start !important style avoids both. Toggled by the setting + Original.
  const footerStyle = document.createElement('style');
  footerStyle.textContent = '#content div.buttons.ui-helper-clearfix{display:none!important}';
  appendEl(footerStyle);
  // #501: settings live in GM storage (backed up and synced by the script manager).
  // The one-time adoption of an older localStorage copy is retired (#623).
  const gmLoad = (key) => { try { return GM_getValue(key, undefined); } catch (e) { return undefined; } };
  const gmSave = (key, raw) => { try { GM_setValue(key, raw); } catch (e) {} };
  // saved prefs read directly here (the SETTINGS object is built later) so the initial
  // Original/footer state is applied flash-free, before first paint.
  let _savedPrefs = {}; try { _savedPrefs = JSON.parse(gmLoad('artstation:settings') || '{}'); } catch (e) {}
  earlyHide.disabled = !!_savedPrefs.showOrig || QUIET;
  footerStyle.disabled = !!_savedPrefs.showOrig || _savedPrefs.hideMbFooter === false || QUIET;
  // #248 the add page: take the whole thing over. Move the native uploader form
  // OFF-SCREEN (not display:none) so it stays functional — integrations still
  // seed it and we harvest the resulting preview rows — while every
  // bit of its UI (and any plugin UI inside it) is invisible. mount() hides the
  // rest of #content. Disabled in "Show original".
  let addHide = null;
  if (IS_ADD) {
    addHide = document.createElement('style');
    addHide.textContent = 'form#add-cover-art,form#add-event-art{position:fixed!important;left:-99999px!important;top:0!important;width:1000px!important;opacity:0!important;pointer-events:none!important}';
    appendEl(addHide);
    addHide.disabled = !!_savedPrefs.showOrig;
  }

  // Proper edit-note attribution, like the other scripts: "Name vX by author - url".
  // GM_info is exposed even under @grant none on the common managers; fall back to
  // the hard-coded repo URL so the note never reads "v undefined".
  const _gm = (typeof GM_info !== 'undefined' && GM_info.script) ? GM_info.script : null;
  const SCRIPT_URL = 'https://github.com/majkinetor/musicbrainz-userscripts/tree/main/userscripts/art_station';
  const ICON_URL = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+Cjx0aXRsZT5BcnQgU3RhdGlvbjwvdGl0bGU+CjxjaXJjbGUgY3g9Ijg2IiBjeT0iNjQiIHI9IjM4IiBmaWxsPSIjMWIwZjNiIiBzdHJva2U9IiNiOTY3ZmYiIHN0cm9rZS13aWR0aD0iMyIvPgo8Y2lyY2xlIGN4PSI4NiIgY3k9IjY0IiByPSIyOC44OCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNGEzNDgwIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxjaXJjbGUgY3g9Ijg2IiBjeT0iNjQiIHI9IjIwLjkwMDAwMDAwMDAwMDAwMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNGEzNDgwIiBzdHJva2Utd2lkdGg9IjEuNSIvPgo8Y2lyY2xlIGN4PSI4NiIgY3k9IjY0IiByPSIxMS4wMiIgZmlsbD0iI2ZmNzFjZSIvPjxjaXJjbGUgY3g9Ijg2IiBjeT0iNjQiIHI9IjIuNTA4IiBmaWxsPSIjMWIwZjNiIi8+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhcy1za3ljIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwLjAwIiBzdG9wLWNvbG9yPSIjN2ZlN2ZmIi8+PHN0b3Agb2Zmc2V0PSIwLjUwIiBzdG9wLWNvbG9yPSIjZDlhNmZmIi8+PHN0b3Agb2Zmc2V0PSIxLjAwIiBzdG9wLWNvbG9yPSIjZmY3MWNlIi8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9ImFzLWNjIj48cmVjdCB4PSIxMCIgeT0iMjIiIHdpZHRoPSI3OCIgaGVpZ2h0PSI4NCIgcng9IjgiLz48L2NsaXBQYXRoPjwvZGVmcz4KPGcgY2xpcC1wYXRoPSJ1cmwoI2FzLWNjKSI+PHJlY3QgeD0iMTAiIHk9IjIyIiB3aWR0aD0iNzgiIGhlaWdodD0iODQiIGZpbGw9InVybCgjYXMtc2t5YykiLz4KPGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhcy1nczIiIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmY2YTgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZjhhNWMiLz48L2xpbmVhckdyYWRpZW50Pgo8bWFzayBpZD0iYXMtbXMyIj48cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgZmlsbD0iI2ZmZiIvPjxyZWN0IHg9IjI1LjYiIHk9IjY3LjIiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjEuMiIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9IjY5LjgiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjEuNSIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9IjczLjAiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjEuOCIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9Ijc3LjAiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjIuMyIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9IjgyLjAiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjIuOSIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9Ijg4LjMiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjMuNiIgZmlsbD0iIzAwMCIvPjxyZWN0IHg9IjI1LjYiIHk9Ijk2LjIiIHdpZHRoPSI0Ni44IiBoZWlnaHQ9IjQuNSIgZmlsbD0iIzAwMCIvPjwvbWFzaz48L2RlZnM+CjxjaXJjbGUgY3g9IjQ5IiBjeT0iNzYuMDgiIHI9IjIzLjQiIGZpbGw9InVybCgjYXMtZ3MyKSIgbWFzaz0idXJsKCNhcy1tczIpIi8+PHJlY3QgeD0iMTAiIHk9Ijc0LjA4IiB3aWR0aD0iNzgiIGhlaWdodD0iMzEuOTIiIGZpbGw9IiNiOTY3ZmYiLz48cGF0aCBkPSJNMTAgNzQuMDhIODhNMTAgNzcuOUg4OE0xMCA4My4ySDg4TTEwIDkxLjRIODhNMTAgMTA0LjJIODhNMzQuOCA3NC4wOEwtNDguNSAxMDZNMzguNCA3NC4wOEwtMjQuMSAxMDZNNDEuOSA3NC4wOEwwLjMgMTA2TTQ1LjUgNzQuMDhMMjQuNiAxMDZNNDkuMCA3NC4wOEw0OS4wIDEwNk01Mi41IDc0LjA4TDczLjQgMTA2TTU2LjEgNzQuMDhMOTcuOCAxMDZNNTkuNiA3NC4wOEwxMjIuMSAxMDZNNjMuMiA3NC4wOEwxNDYuNSAxMDYiIHN0cm9rZT0iI2ZmZmI5NiIgc3Ryb2tlLXdpZHRoPSIxLjMiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvZz48cmVjdCB4PSIxMCIgeT0iMjIiIHdpZHRoPSI3OCIgaGVpZ2h0PSI4NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzJhMTQ1OCIgc3Ryb2tlLXdpZHRoPSIzIi8+Cjwvc3ZnPgo=';   // as @icon: the icon itself, so a branch build shows its own
  const ATTRIBUTION = _gm
    ? `${_gm.name} v${_gm.version} by ${_gm.author} - ${_gm.homepageURL || _gm.homepage || SCRIPT_URL}`
    : `Art Station by majkinetor - ${SCRIPT_URL}`;

  let CAA = ENT.archive;                              // CAA for releases, EAA for events
  const imgUrl  = id => `${(_gvCaa && _gvCaa.get(String(id))) || CAA}/${id}.jpg`;   // original
  // the public image URL we can hand to a reverse-image engine: CAA for a published
  // cover, or — for a sourced new cover — its provider direct-image URL (_provImageUrl,
  // e.g. i.discogs.com) or its source URL when that itself points at an image file (a
  // picker round-trip / pasted image URL, e.g. an Apple mzstatic .jpg). A purely local
  // (dropped) file, or one sourced only via a provider *page*, has no image URL to search.
  const isImgUrl = u => /^https?:\/\/\S+\.(jpe?g|png|gif|webp|bmp|tiff?)(\?|#|$)/i.test(u || '');
  const searchUrlFor = it => it._del ? '' : (it._new
    ? (it._provImageUrl || (isImgUrl(it._provUrl) ? it._provUrl : ''))
    : imgUrl(it.id));
  let _gvCaa = null;   // #1116 the group viewer's image id → its release's archive
  // #1116 the gallery editing a whole release group (see grpEnter): every release's images in MODEL, each with its
  // release (_rel, _R); null otherwise
  let _grp = null;
  const thumb   = (id, n) => `${(_gvCaa && _gvCaa.get(String(id))) || CAA}/${id}-${n}.jpg`; // 250 / 500 / 1200

  // reverse-image-search engines (find a higher-resolution copy of a cover) — each
  // opens pre-loaded with the cover's public URL, so there's no download + drop.
  const IMG_SEARCH_ENGINES = [
    { name: 'Yandex',      u: url => `https://yandex.com/images/search?rpt=imageview&url=${encodeURIComponent(url)}` },
    { name: 'Google Lens', u: url => `https://lens.google.com/uploadbyurl?url=${encodeURIComponent(url)}` },
    { name: 'TinEye',      u: url => `https://tineye.com/search?url=${encodeURIComponent(url)}&sort=size&order=desc` },   // biggest copy first
    { name: 'Bing',        u: url => `https://www.bing.com/images/searchbyimage?cbir=sbi&imgurl=${encodeURIComponent(url)}` },
  ];

  // #796 AI scan: a cover's printed credits, transcribed by an AI chat into lines Group
  // Therapy's Text parser reads. No chat takes an image by URL, so the image goes on the
  // clipboard and the prompt in the chat's ?q= (Gemini has none: the prompt rides the
  // clipboard with the image). The rules below must follow the Text parser's format
  // (group_therapy README → Text parser); change them together.
  const AI_PROVIDERS = [
    { name: 'ChatGPT',    dom: 'chatgpt.com',           u: q => `https://chatgpt.com/?q=${encodeURIComponent(q)}` },
    { name: 'Claude',     dom: 'claude.ai',             u: q => `https://claude.ai/new?q=${encodeURIComponent(q)}` },
    { name: 'Gemini',     dom: 'gemini.google.com',     u: null, home: 'https://gemini.google.com/app' },
    { name: 'Perplexity', dom: 'perplexity.ai',         u: q => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
    { name: 'Grok',       dom: 'grok.com',              u: q => `https://grok.com/?q=${encodeURIComponent(q)}` },
    { name: 'Copilot',    dom: 'copilot.microsoft.com', u: q => `https://copilot.microsoft.com/?q=${encodeURIComponent(q)}` },
  ];
  const AI_PARSER_DOC = 'https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/group_therapy/README.md#text-parser';
  function aiScanPrompt(it, rel) {
    const what = it.types && it.types.length ? it.types.join(', ') : 'artwork';
    const url = searchUrlFor(it);
    const head = [
      `Transcribe the credits printed on the attached image into lines for a credit parser.`,
      `The image is the ${what} of "${rel.title}"${rel.artist ? ' by ' + rel.artist : ''}, ${rel.url}${url ? '; image: ' + url : ''}.`,
      `If you can't read the image from the given URL, answer only "Paste the image (use Ctrl+V, it's already on the clipboard)".`,
    ];
    const rules = [
      `Rules:`,
      `- One credit per line. Keep each credit as printed: its wording, order and shape, so it can be compared with the image.`,
      `- Each line is read by a pattern: R is the role, E the name (person, band, company or studio), and the text between them is literal. "R: E" reads "Mastering: Nick Robbins"; "E - R" reads "Nick Robbins - Mastering"; "R by E" reads "Mastered by Nick Robbins".`,
      `- Several names or roles in one field: [,] splits on commas, [&] on " & ", [and] on the word "and", [/] on " / ", [e] on the Italian "e"; list several to split on each: [, and]. "E - R[,]" reads "Cameron Allen - Flute, Tenor Saxophone"; "R: E[&]" reads "Design: Ann Lee & Bo Diaz"; "R[&] by: E[&]" reads "Mixed & Mastered by: Ann Lee & Bo Diaz".`,
      `- A pattern has one R and one E. A printed line with two kinds of name (a studio and its engineers, a photo's title and its photographer) becomes one line per credit: "Recorded at: Casa Albertina" and "Recording: Max Gardini".`,
      `- Every credit line has a pattern, "R: E" too: either the line ends with it in double braces ("Nick Robbins - Mastering {{E - R}}"), or a line of only {{pattern}} before it sets it for the lines below, until the next one. Never leave a credit line without a pattern.`,
      `- Literal text around R and E belongs in the pattern: "All music composed by: Ann Lee and Bo Diaz {{All music R by: E[, and]}}".`,
      `- Rewrite only what no pattern can read: a heading followed by names becomes one line per role ("Musicians:" then "Ann Lee (guitar)" becomes "Ann Lee - Guitar {{E - R}}").`,
      `- Several credits on one printed line may be separated by ";" when they share one pattern.`,
      `- Instruments and vocals are roles: "Flute: Cameron Allen", "Backing Vocals: Bo Diaz".`,
      `- A credit for some tracks only keeps a clause after the role or the name: "Lyricist: Mimmo Epifani (tracks 1-3 5-11)", with the track positions below (A1 B2 on vinyl), separated by spaces, never commas (a comma splits names). When the credits are printed under each track, write each one with its track clause.`,
      `- An exception becomes its own line, both with track clauses: "Lyrics by: Ann Lee except Amsterdam by Bo Diaz" becomes "Lyrics by: Ann Lee (tracks 1-3 5-11)" and "Lyrics by: Bo Diaz (track 4)", the positions taken from the tracks below.`,
      `- Copyright, phonographic copyright, licence, distribution and marketing lines stay as printed: "℗ 2012 Shady/Aftermath", "Distributed by Universal". They need no pattern. Leave "Made in …", "All rights reserved", addresses and websites off them.`,
      `- Names and roles exactly as printed: don't translate, correct or guess. Mark unreadable text [?].`,
      `- Leave out thanks, lyrics, track titles, trademark notices and anything that isn't a credit.`,
      `- Answer with one code block and nothing else.`,
    ];
    const tl = rel.tracks && rel.tracks.length
      ? ['', `Tracks (position. title):`, ...rel.tracks.map(t => `${t.pos}. ${t.title}`)] : [];
    return [...head, '', ...rules, ...tl, '', `Format reference: ${AI_PARSER_DOC}`].join('\n');
  }

  // canonical MB art types per entity, in a sensible display order; "(none)" is virtual.
  // Event art has its own vocabulary (Poster/Flyer/Setlist/…) — wholly distinct from cover art.
  const COVER_ORDER = ['Front', 'Back', 'Booklet', 'Medium', 'Tray', 'Obi', 'Spine', 'Track', 'Liner', 'Sticker', 'Poster', 'Watermark', 'Matrix/Runout', 'Top', 'Bottom', 'Other'];
  const COVER_TYPES = ['Front', 'Back', 'Booklet', 'Medium', 'Tray', 'Obi', 'Spine', 'Track', 'Liner', 'Sticker', 'Poster', 'Watermark', 'Raw/Unedited', 'Matrix/Runout', 'Top', 'Bottom', 'Panel', 'Other'];
  const EVENT_TYPES = ['Poster', 'Flyer', 'Banner', 'Program', 'Setlist', 'Schedule', 'Ticket', 'Map', 'Logo', 'Merchandise', 'Raw/Unedited', 'Watermark'];
  const TYPE_ORDER = IS_EVENT ? EVENT_TYPES : COVER_ORDER;
  const ALL_TYPES  = IS_EVENT ? EVENT_TYPES : COVER_TYPES;
  // #721 MB's type ids (its art_type tables), so a form's checkbox maps to the English name
  // whatever language MB shows its labels in ("Vorderseite" is still 1 = Front). Event art
  // ids other than Poster aren't known; those still match by an English label only.
  const TYPE_BY_ID = IS_EVENT ? { 1: 'Poster' } : MBP_COVER_TYPES;
  const NO_TYPE = '(no type)';
  // neutral noun for a single artwork piece in UI labels: "cover" for releases,
  // "image" for events (an untyped event piece isn't a "cover").
  const ITEM = IS_EVENT ? 'image' : 'cover';
  const ITEMS = ITEM + 's';

  // #243 guess a cover type from the file name — "Folder"/"Cover" are the de-facto names
  // for the front; otherwise the type word appears in the name (back, booklet, obi, …).
  // First match wins, so order specific → general. Only types valid for this entity are used.
  const TYPE_FROM_NAME = [
    [/\b(front|folder|frontal|recto)\b|cover art|albumart/, 'Front'],
    [/\b(back|rear|verso|trasera)\b/, 'Back'],
    [/\b(booklet|inlay|libretto|insert)\b/, 'Booklet'],
    [/\btray\b/, 'Tray'], [/\bobi\b/, 'Obi'], [/\bspine\b/, 'Spine'], [/\bsticker\b/, 'Sticker'],
    [/\b(matrix|runout)\b/, 'Matrix/Runout'], [/\bliner\b/, 'Liner'], [/\bposter\b/, 'Poster'],
    [/\bcd\d*\b|\bdiscs?\b|\bdisk\b|\bvinyl\b|\bmedium\b|\blabel\b|\bside\s*[a-d0-9]/, 'Medium'],
    [/\btrack\b/, 'Track'], [/\btop\b/, 'Top'], [/\bbottom\b/, 'Bottom'], [/\b(raw|unedited)\b/, 'Raw/Unedited'], [/\bwatermark\b/, 'Watermark'],
    [/\bflyer\b/, 'Flyer'], [/\bticket\b/, 'Ticket'], [/\bsetlist\b/, 'Setlist'], [/\bbanner\b/, 'Banner'],
    [/\bprogram\b/, 'Program'], [/\bschedule\b/, 'Schedule'], [/\bmap\b/, 'Map'], [/\blogo\b/, 'Logo'], [/\bmerch/, 'Merchandise'],
    [/\bcover\b/, 'Front'],   // generic fallback (after Back etc.) so "cover.jpg" → Front but "back cover" → Back
  ];
  // exact download tokens → canonical type ("front"→Front, "raw_unedited"→Raw/Unedited), for round-tripping #244 names
  const TYPE_BY_TOKEN = {};
  [...COVER_TYPES, ...EVENT_TYPES].forEach(t => { TYPE_BY_TOKEN[t.toLowerCase().replace(/[\\/]/g, '_')] = t; });
  // #243/#244 parse a file name into { types[], comment }:
  //   "02 front,sticker some comment.jpg" → [Front,Sticker], "some comment"   (our download format)
  //   "booklet page 12" → [Booklet], "page 12"   ·   "page 12 booklet" → [Booklet], ""   (keyword + after)
  function parseName(name) {
    let base = String(name || '').replace(/\.[a-z0-9]+$/i, '').trim();
    base = base.replace(/^\s*\d+\s*[-_.)]*\s*/, '');   // strip a leading position number
    if (!base) return { types: [], comment: '' };
    // case A — leading comma-joined exact type tokens (no spaces), then the comment
    const sp = base.search(/\s/);
    const head = (sp < 0 ? base : base.slice(0, sp)).trim(), tail = sp < 0 ? '' : base.slice(sp + 1).trim();
    const tokens = head.split(',').map(t => t.trim()).filter(Boolean);
    const headTypes = tokens.map(t => TYPE_BY_TOKEN[t.toLowerCase()]);
    if (tokens.length && headTypes.every(Boolean)) return { types: headTypes.filter(t => ALL_TYPES.includes(t)), comment: tail };
    // case B — a fuzzy type keyword anywhere; the comment is whatever follows it
    const spaced = base.replace(/[^a-z0-9,]+/gi, ' ').replace(/\s+/g, ' ').trim(), lower = spaced.toLowerCase();
    for (const [re, t] of TYPE_FROM_NAME) {
      if (!ALL_TYPES.includes(t)) continue;
      const m = lower.match(re);
      if (m) return { types: [t], comment: spaced.slice(m.index + m[0].length).replace(/^[\s,]+/, '').trim() };
    }
    return { types: [], comment: '' };
  }

  let MODEL = [];       // [{ id, types:[], comment, order, w, h, bytes, fmt, _del, _new, _file }]
  let _booted = false;  // #283 emit the name+version / release log lines once
  const SIZES = new Map(); // CAA image id -> original file size in bytes (from archive.org metadata)
  const FORMATS = new Map(); // CAA image id -> the original's format, 'PNG' (same metadata, #630)
  const fmtSize = b => b >= 1048576 ? (b / 1048576).toFixed(1) + 'Mb' : Math.max(1, Math.round(b / 1024)) + 'Kb';
  // #630 (chaban-mb, upgrading covers from JPEG to PNG): the file's format, as the native
  // uploader shows it — from a MIME type ("image/png") or a name or URL ("…-123.png").
  const FMT_NAMES = { jpg: 'JPEG', jpeg: 'JPEG', png: 'PNG', gif: 'GIF', webp: 'WEBP', avif: 'AVIF', bmp: 'BMP', tif: 'TIFF', tiff: 'TIFF', pdf: 'PDF' };
  function fileFormat(v) {
    const t = String(v || '').toLowerCase();
    const m = t.match(/^(?:image|application)\/(?:x-)?([a-z0-9+.-]+)$/) || t.match(/\.([a-z0-9]+)(?:[?#]|$)/);
    return m ? (FMT_NAMES[m[1]] || '') : '';
  }
  // the size, followed by the format when the option is on and it is known
  const sizeText = it => [it.bytes ? fmtSize(it.bytes) : '', SETTINGS.showFileType && it.fmt ? it.fmt : ''].filter(Boolean).join(' ');
  // footer line under the image: "1.2Mb   600 × 600" ("1.2Mb PNG   600 × 600" with #630's
  // option) — size first, then resolution, each half shown once known.
  function dimText(it) {
    const parts = [];
    if (sizeText(it)) parts.push(sizeText(it));
    if (it.w && it.h) parts.push(`${it.w} × ${it.h}` + (isUp(it) ? ` → ≈${it._realW} × ${it._realH}` : ''));
    return parts.length ? parts.join(' ') : '…';
  }
  // card-foot version: size + resolution as separate spans so they WRAP (stack) on a
  // narrow card instead of overflowing the tile.
  function dimHtml(it) {
    const parts = [];
    if (sizeText(it)) parts.push(`<span class="as-dim-sz">${sizeText(it)}</span>`);
    if (it.w && it.h) parts.push(`<span class="as-dim-px">${it.w} × ${it.h}</span>`);
    if (it.w && it.h && isUp(it)) parts.push(`<span class="as-dim-px as-dim-up" data-tip="${esc(upTip(it))}">→ ≈${it._realW} × ${it._realH}</span>`);   // #972
    return parts.join('') || '<span class="as-dim-sz">…</span>';
  }
  function refreshDim(it) {
    const el = document.querySelector(`.as-card[data-id="${CSS.escape(String(it.id))}"] .as-dim`);
    if (el) el.innerHTML = dimHtml(it);
    upBtnState();   // #972
  }
  // one request per release: archive.org item metadata carries every original's byte size — and the
  // #368 `is_dark` flag for a darkened item (read from this same request, no extra fetch)
  async function loadSizes() {
    try {
      const j = await mbnLog(`https://archive.org/metadata/mbid-${MBID}`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) }, { entity: ENT.kind }).then(r => r.ok ? r.json() : null);
      if (j && j.is_dark === true && !_caaDarkened) { _caaDarkened = true; detectIaNotice(); }   // #368 surface the darkened notice
      if (!j || !j.files) return;
      for (const f of j.files) {
        if (f.source !== 'original' || !f.size) continue;
        const m = String(f.name).match(/-(\d+)\.[a-z0-9]+$/i);
        if (m) { SIZES.set(m[1], +f.size); if (fileFormat(f.name)) FORMATS.set(m[1], fileFormat(f.name)); }   // #630 the original's format
      }
      MODEL.forEach(it => { const b = SIZES.get(String(it.id)), t = FORMATS.get(String(it.id)); if (t) it.fmt = t; if (b) it.bytes = b; if (b || t) refreshDim(it); });
      asLog.debug(`archive.org: loaded original file sizes (${SIZES.size})`);
    } catch (e) { asLog.debug('archive.org: metadata unavailable — ' + ((e && e.message) || e)); }   // size is a nicety — never block the gallery
  }
  // Declared here, not next to the other #566 constants further down: load() runs
  // on the very next line and reads it, and a `const` below that point is still
  // in its temporal dead zone — a ReferenceError that takes the whole script out
  // before anything renders (node --check does not see it; a browser does).
  const AR_SETTINGS_V = 1;
  // #784: the gallery in Mission Control's card keeps a thumbnail size of its own
  const MC_EMBED = window.top !== window && new URLSearchParams(location.search).get('mc_embed') === '1';
  let SETTINGS = load();
  if (MC_EMBED && SETTINGS.mcTile) SETTINGS.tile = SETTINGS.mcTile;
  // thumbnail size presets [name, px, icon columns]; the wheel still sets any size between
  const TILE_SIZES = [['Small', 140, 4], ['Medium', 200, 3], ['Large', 260, 2], ['Extra large', 330, 1]];
  const SIZE_TIP = 'Thumbnail size\nClick: small, medium, large or extra large\nWheel: any size between\nRight-click + wheel: anywhere in the gallery';
  const tileIdx =() => TILE_SIZES.reduce((b, s, i) => Math.abs(s[1] - SETTINGS.tile) < Math.abs(TILE_SIZES[b][1] - SETTINGS.tile) ? i : b, 0);
  const tileIcon = i => { const c = TILE_SIZES[i][2], s = 14 / c;
    return `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">${Array.from({ length: c * c }, (_, j) => `<rect x="${1 + (j % c) * s}" y="${1 + Math.floor(j / c) * s}" width="${s - (c > 1 ? 1.5 : 0)}" height="${s - (c > 1 ? 1.5 : 0)}" rx="${c > 1 ? 0.5 : 2}"/>`).join('')}</svg>`; };
  // #560 (majkinetor): "Uploading PDF booklet of 50-100MB fails in AS due to
  // timeout (currently visible as IA is slow) while it passes in native uploader.
  // Let's make timeout configurable in minutes, and make default double the
  // current value." Was a hardcoded 5 minutes; the default is 10 now.
  function load() { const d = { tile: 200, railW: 380, group: false, sort: 'type', detailed: false, hideMbFooter: true, showOrig: false, autoRepeat: true, autoRepeatMin: 10, autoRepeatTimes: 10, arV: AR_SETTINGS_V, autoType: true, autoComment: true, autoFront: true, autoFrontMode: 'whenNone', clearSelAfterOp: true, followPan: true, uploadTimeoutMin: 10, showFileType: false }; try { const stored = JSON.parse(gmLoad('artstation:settings') || '{}'); return arMigrate(Object.assign(d, stored), stored); } catch (e) { return d; } }
  /* #566 follow-up (majkinetor): "change defaults to 10/10 and enable the option
     by default". Raising the defaults alone reaches nobody who already has
     settings stored — save() persists every key, so a stored 20 shadows the new
     default (the same trap called out for uploadTimeoutMin just below). Hence a
     one-shot migration, which only moves values still sitting on the OLD
     defaults: a deliberate 30 minutes survives untouched. A deliberate opt-OUT
     cannot be told apart from the old default of false once saved, so it is
     turned on — which is what was asked for, and the checkbox is right there.
     AR_SETTINGS_V is declared above `let SETTINGS = load()`, not here. */
  // The version must be read off the STORED blob, not the merged one: arV is a
  // default too, so Object.assign hands every old install a current version
  // number and the migration skips itself. (It did exactly that, until the test
  // caught it.)
  function arMigrate(s, stored) {
    if (!stored || !Object.keys(stored).length) return s;   // fresh install — nothing to move
    if ((stored.arV || 0) >= AR_SETTINGS_V) return s;
    if (s.autoRepeat === false) s.autoRepeat = true;
    if (s.autoRepeatMin === 20) s.autoRepeatMin = 10;
    if (s.autoRepeatTimes === 20) s.autoRepeatTimes = 10;
    s.arV = AR_SETTINGS_V;
    setTimeout(() => { save(); asLog.info('Auto-repeat defaults migrated to on / 10 min / 10 tries (#566)'); }, 0);
    return s;
  }
  function save() {
    try {
      // in Mission Control's card the thumbnail size is its own (mcTile); Art Station's stays as it was stored
      const s = MC_EMBED ? Object.assign({}, SETTINGS, { mcTile: SETTINGS.tile, tile: load().tile }) : SETTINGS;
      gmSave('artstation:settings', JSON.stringify(s));
    } catch (e) {}
  }
  // ⚠ Raising the default alone does nothing for anyone who already has settings
  // stored — Object.assign above lets a persisted 5 shadow it. There is no stored
  // value to migrate here (the old timeout was hardcoded, never a setting), so an
  // existing install simply has no `uploadTimeoutMin` key and picks up the 10.
  // Clamped rather than trusted: a 0 would abort every upload instantly, and the
  // value is written straight into xhr.timeout.
  const UPLOAD_TIMEOUT_MIN_DEFAULT = 10, UPLOAD_TIMEOUT_MIN_MAX = 120;
  // #566 (majkinetor): "It could happen that covers fail to upload to Internet
  // Archive (IA), especially in latest weeks. Repeating failed until commit
  // passes is one option to deal with it." On by default, N = M = 10 (his
  // follow-up), and it stops at whichever of the two limits is reached first.
  //
  // Deliberately bounded on BOTH axes: a count alone would hammer a struggling
  // server as fast as it can refuse, and a duration alone would keep a tab busy
  // for hours if each attempt fails instantly. The gap between attempts is the
  // budget spread over the allowance (10 min / 10 tries = 1 min), clamped so it
  // can be neither a hot loop nor a wait longer than the whole budget.
  const AR_MIN_DEFAULT = 10, AR_TIMES_DEFAULT = 10, AR_MIN_MAX = 240, AR_TIMES_MAX = 200;
  const arNum = (v, def, max) => { const n = Math.round(Number(v)); return (isFinite(n) && n > 0) ? Math.min(n, max) : def; };
  const arMinutes = () => arNum(SETTINGS.autoRepeatMin, AR_MIN_DEFAULT, AR_MIN_MAX);
  const arTimes = () => arNum(SETTINGS.autoRepeatTimes, AR_TIMES_DEFAULT, AR_TIMES_MAX);
  // The gap grows as attempts pile up — a server that has refused ten times in a
  // row is not helped by an eleventh at the same cadence. Same shape as
  // Anakunda's MB Auto-retry on upload to CAA error (x2 from the 10th attempt,
  // x3 from the 100th), which chaban-mb pointed at on #566; it serves
  // majkinetor's own "not good idea to spam overworked server" better than the
  // flat interval I had. Still bounded by the same two limits, so backing off
  // cannot make a run outlast its window.
  function arDelayMs(attempt) {
    const spread = (arMinutes() * 60000) / Math.max(1, arTimes());
    const n = Math.max(1, attempt || 1);
    const step = 1 + Math.floor(Math.log10(n));           // 1 for 1-9, 2 for 10-99, 3 for 100+
    return Math.round(Math.min(Math.max(spread * step, 10000), arMinutes() * 60000));
  }
  const fmtDur = ms => { const s2 = Math.max(0, Math.round(ms / 1000)); const m = Math.floor(s2 / 60); return m ? `${m}m${String(s2 % 60).padStart(2, '0')}s` : `${s2}s`; };
  function uploadTimeoutMs() {
    const n = Number(SETTINGS.uploadTimeoutMin);
    const min = (isFinite(n) && n > 0) ? Math.min(n, UPLOAD_TIMEOUT_MIN_MAX) : UPLOAD_TIMEOUT_MIN_DEFAULT;
    return Math.round(min * 60000);
  }

  // ── data ───────────────────────────────────────────────────────────────────
  // MB's page (its DB) is the source of truth for the cover list — it includes images
  // that aren't on the Cover Art Archive yet (just added). CAA only enriches comments.
  function parsePageArt(doc = document) {
    if (IS_ADD) return null;   // #248 the add page has no native gallery to parse — use CAA only
    const blocks = [...doc.querySelectorAll('.artwork-cont')];
    if (!blocks.length) return null;
    return blocks.map((b, i) => {
      const ed = b.querySelector(`a[href*="/edit-${ART}/"]`);
      const m = ed && ed.getAttribute('href').match(new RegExp(`/edit-${ART}/(\\d+)`));
      if (!m) return null;
      // each piece is its own <p> — parse types from the "Types:" <p> ONLY (the comment
      // is a separate <p>, so reading the whole block grabbed it, e.g. "Types: -test").
      // #721 MB translates "Types:" ("Typen:", "Types :", "类型：") and the sizes line, so
      // go by place instead: the types <p> comes first, the sizes one is p.small.
      const ps = [...b.querySelectorAll('p')];
      const typeP = ps.find(p => /^\s*Types:/.test(p.textContent)) || ps.find(p => !p.classList.contains('small') && /^[^:：]+[:：]/.test(p.textContent.trim()) && p === ps[0]);
      const raw = typeP ? typeP.textContent.trim().replace(/^[^:：]*[:：]\s*/, '').trim() : '';
      const types = (raw && raw !== '-') ? raw.split(/\s*[,，、]\s*/).map(s => s.trim()).filter(s => s && s !== '-') : [];
      const cmtP = ps.find(p => p !== typeP && !p.classList.contains('small') && p.textContent.trim() && !/All sizes:/i.test(p.textContent) && !/Dimensions:/i.test(p.textContent));
      const comment = cmtP ? cmtP.textContent.trim() : '';
      // the sizes line's unsized link; #721 by its URL (/<id>.jpg, not -250.jpg), as MB translates "original"
      const orig = [...b.querySelectorAll('a')].find(a => a.textContent.trim().toLowerCase() === 'original')
        || [...b.querySelectorAll('p.small a')].find(a => new RegExp(`/${m[1]}\\.\\w+$`).test(a.getAttribute('href') || ''));
      const img = orig ? new URL(orig.getAttribute('href'), location.href).href : '';
      const pdf = /\.pdf(\?|$)/i.test(img);
      return { id: m[1], types, comment, pending: b.classList.contains('mp'), pdf, img, order: i };
    }).filter(Boolean);
  }
  // #721 the page names types in MB's language ("Vorderseite"). The English names come from
  // what MB's own forms taught us in this language (typeMapOf learns them), else from the Cover
  // Art Archive (always English, but it lags behind a new cover). A name neither knows stays
  // as the page shows it; the edit form still maps it by its label (typeMapOf / buildEdit).
  function englishTypes(types, caaImage) {
    const known = loadTypeNames();
    const en = types.map(t => known[t] || t);
    if (en.every(t => ALL_TYPES.includes(t)) || !caaImage || !Array.isArray(caaImage.types)) return en;
    return caaImage.types.slice();
  }
  // doc: a freshly fetched cover-art page to read instead of this one (the in-place refresh after a commit)
  async function loadArt(doc = document) {
    if (!_booted) {   // first two log lines: the script + version, then the MB entity
      _booted = true;
      asLog.info(mbuStartupInfo('Art Station'));
      try { const ri = releaseInfo(); const t = (ri.title || '').trim(); asLog.info('Release: ' + (t ? t + ' — ' : '') + (ri.url || (location.origin + '/' + ENT.kind + '/' + MBID))); } catch (e) { asLog.info('Release: ' + location.origin + '/release/' + MBID); }
      setTimeout(() => { try { LOG.reopen(); } catch (e) {} }, 600);   // #283 reopen the log if it was left open
    }
    const pageArt = parsePageArt(doc);
    _loadingArt = true; render();   // the toolbar and a loader at once, while the Cover Art Archive answers
    let caa = [];
    // the sandbox's archive redirects to test.musicbrainz.org, whose browser check a page's fetch can't pass there (a fetch
    // sends no cookies after a redirect from another site): that listing goes through the script manager, which sends them
    const listing = /^https:\/\/beta\.coverartarchive\.org\//.test(CAA)
      ? new Promise((ok, no) => mbnGm({ method: 'GET', url: CAA, headers: { Accept: 'application/json' }, timeout: 15000, onerror: () => no(new Error('network error')), ontimeout: () => no(new Error('timeout')),
          onload: x => { try { ok(x.status === 200 ? JSON.parse(x.responseText) : null); } catch (e) { no(e); } } }))
      : mbnLog(CAA, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) }, { entity: ENT.kind }).then(r => r.ok ? r.json() : null);
    try { const j = await listing; if (j) caa = j.images || []; }
    catch (e) { asLog.debug('CAA: cover-art metadata fetch failed — ' + ((e && e.message) || e)); }   // not propagated / none yet
    const byId = new Map(caa.map(im => [String(im.id), im]));
    const source = (pageArt && pageArt.length)
      ? pageArt.map(p => ({ id: p.id, types: englishTypes(p.types, byId.get(String(p.id))), comment: p.comment || (byId.get(String(p.id)) || {}).comment || '', pending: p.pending, img: p.img || (byId.get(String(p.id)) || {}).image || imgUrl(p.id), pdf: p.pdf }))
      : caa.map(im => ({ id: im.id, types: (im.types || []).slice(), comment: im.comment || '', pending: false, img: im.image || imgUrl(im.id), pdf: /\.pdf(\?|$)/i.test(im.image || '') }));
    // a partial page parse (e.g. a block without an edit link) must not DROP a cover the
    // CAA knows about — append a CAA image missing from the parsed list. BUT only if the
    // page actually references that id somewhere (a block we failed to parse): a CAA image
    // absent from the page ENTIRELY is a stale CAA entry for a just-removed cover (MB's DB
    // drops it immediately while coverartarchive.org lags), and resurrecting it shows a
    // phantom that 404s when removed again. MB's page is authoritative for what exists. #264
    if (pageArt && pageArt.length && caa.length) {
      const have = new Set(source.map(s => String(s.id)));
      const pageRefs = (doc.getElementById('content') || doc.body).innerHTML;
      for (const im of caa) if (!have.has(String(im.id)) && pageRefs.includes(String(im.id))) source.push({ id: im.id, types: (im.types || []).slice(), comment: im.comment || '', pending: false, img: im.image || imgUrl(im.id), pdf: /\.pdf(\?|$)/i.test(im.image || '') });
    }
    // a cover dropped while the listing loaded is staged already: it stays, before the published ones
    const staged = MODEL.filter(m => m._new);
    MODEL = source.map((s, i) => ({
      id: s.id, types: s.types.slice(), comment: s.comment,
      order: i, w: 0, h: 0, fmt: fileFormat((byId.get(String(s.id)) || {}).image) || fileFormat(s.img), _del: false, _new: false, _pending: !!s.pending, _pdf: !!s.pdf || /\.pdf(\?|$)/i.test(s.img || ''), _img: s.img,
      _origTypes: s.types.slice(), _origComment: s.comment, _origOrder: i,
    }));
    if (staged.length) { MODEL = [...staged, ...MODEL]; MODEL.forEach((it, i) => it.order = i); asLog.info(`Kept ${staged.length} staged while loading`); }
    _loadingArt = false; render();
    watchIaNotice();   // #367/#368 surface IA "difficulties" warnings + darkened-item notices
    asLog.info(`Loaded ${MODEL.length} ${MODEL.length === 1 ? ITEM : ITEMS}`);
    MODEL.forEach(measure);   // lazy-fill dimensions
    loadSizes();              // lazy-fill file sizes (single archive.org request)
    loadOpenRemovals();       // #787 the covers with a remove edit open for votes
  }
  // after a clean commit the gallery reads the cover-art page again and redraws, without reloading the page (as Platform
  // Check, Mission Control and ISRC Scout refresh in place); MusicBrainz's page is what a reload showed, so the gallery
  // shows the same. A page that can't be read reloads as before.
  async function refreshArt() {
    let doc = null;
    try {
      const r = await mbnFetch(`${ENT.base}/${ENT.art}`, { credentials: 'same-origin' }, { log: (l, m) => asLog[l === 'warn' ? 'warn' : 'info'](m) });
      if (r && r.ok) doc = new DOMParser().parseFromString(await r.text(), 'text/html');
    } catch (e) { asLog.debug('Refresh: ' + ((e && e.message) || e)); }
    if (!doc || !doc.querySelector('.artwork-cont') && MODEL.some(it => !it._del)) { location.reload(); return; }
    MODEL.forEach(it => { if (it._file) try { URL.revokeObjectURL(it._file); } catch (e) {} });
    MODEL = [];   // the committed covers come back from the page
    asLog.info('Refresh: reading the cover art again');
    await loadArt(doc);
  }
  // #787: a cover with a remove edit open for votes says so on its card, with a link to the edit. One read of the
  // open-edits page, by its structure (MusicBrainz translates the labels): an open remove edit's header, its link,
  // the image link with the artwork id, and the closing time in the expiration tooltip
  // the remove edits open for votes on an open-edits page: [{ edit, id, rid, until }]. A release group's page lists its
  // releases' edits; an image missing from the archive has no image link there, only its file name
  async function readOpenRemovals(base) {
    const r = await mbnFetch(`${base}/open_edits`, { credentials: 'same-origin' }, { log: (l, m) => asLog[l === 'warn' ? 'warn' : 'info'](m) });
    if (!r || !r.ok) { asLog.debug(`Open removals: no open-edits page (HTTP ${r ? r.status : 'failed'})`); return null; }
    const doc = new DOMParser().parseFromString(await r.text(), 'text/html'), out = [];
    doc.querySelectorAll('.edit-list').forEach(e => {
      if (!e.querySelector(`.edit-header.open.remove-${ENT.art}`)) return;
      const a = e.querySelector('.edit-header a[href*="/edit/"]'), img = e.querySelector('a.artwork-image'), file = e.querySelector('.edit-details code');
      const edit = a && (a.getAttribute('href').match(/\/edit\/(\d+)/) || [])[1];
      const id = ((img && img.getAttribute('href')) || (file && file.textContent) || '').match(/-?(\d+)\.[a-z0-9]+$/i)?.[1];
      const rel = e.querySelector('.edit-details a[href*="/release/"]'), rid = rel && (rel.getAttribute('href').match(/[0-9a-f-]{36}/) || [])[0];
      const t = e.querySelector('.edit-expiration [title]'), until = t ? Date.parse(t.getAttribute('title').replace(' UTC', 'Z').replace(' ', 'T')) : NaN;
      if (edit && id) out.push({ edit, id, rid, until });
    });
    return out;
  }
  async function loadOpenRemovals() {
    try {
      const l = await readOpenRemovals(ENT.base); let n = 0;
      for (const x of l || []) {
        const it = MODEL.find(m => !m._new && String(m.id) === x.id);
        if (!it) continue;
        it._rmOpen = { edit: x.edit, until: x.until };
        if (it._del && !it._mcOffer) it._del = false;   // already entered: nothing to remove again
        n++;
      }
      if (n) { asLog.info(`Open removals: ${n} ${n === 1 ? ITEM : ITEMS} with a remove edit open for votes`); render(); }
    } catch (e) { asLog.debug('Open removals: ' + (e && e.message)); }
  }
  const rmOpenChip = it => {
    if (!it._rmOpen) return '';
    const d = Math.ceil((it._rmOpen.until - Date.now()) / 86400000);
    const left = isNaN(d) ? '' : d <= 0 ? ' · closing' : ` · ${d} day${d === 1 ? '' : 's'}`;
    return `<a class="as-rmopen" href="/edit/${esc(it._rmOpen.edit)}" target="_blank" rel="noopener" data-tip="Edit #${esc(it._rmOpen.edit)}: a removal open for votes${isNaN(it._rmOpen.until) ? '' : ', closes ' + esc(new Date(it._rmOpen.until).toLocaleString())}">removal open${left}</a>`;
  };
  function measure(it) {
    if (it.w || (it._new && it._pdf)) return;          // measured already, or a PDF (no pixel dims)
    const src = it._new ? it._file : imgUrl(it.id);     // new covers measure from the local object URL
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      it.w = img.naturalWidth; it.h = img.naturalHeight; refreshDim(it);
      // dimension sort can't place a cover until its size is known — re-sort once it is
      if (SETTINGS.sort === 'dim') scheduleResort();
    };
    img.onerror = () => { it._noDim = true; };   // not processed by the Cover Art Archive yet: stays 0×0, its size unknown (#715)
    img.src = src;
  }
  // debounce: several new covers measure near-simultaneously; re-render the grid once
  let _resortT = null;
  function scheduleResort() { if (_resortT) return; _resortT = setTimeout(() => { _resortT = null; render(); }, 120); }

  const selectable = () => MODEL.filter(it => !it._del);
  // reorder (drag) only in the canonical Position view — ungrouped + sorted by position.
  // Grouping is view-only; other sorts don't map to the committed order.
  // a release group's gallery: within a release, grouped by release
  const canReorder = () => (_grp ? GV.by === 'release' : !SETTINGS.group) && !SETTINGS.detailed && SETTINGS.sort === 'type';

  // ── render ───────────────────────────────────────────────────────────────────
  const root = document.createElement('div'); root.id = 'as-root';
  let _mounted = false;
  let _showOrig = SETTINGS.showOrig;   // "Show original" — reveal MB's native UI; remembered across loads
  const _native = [];          // the native cover-art elements mount() hid, so we can show them again
  function mount() {
    if (_grp) { const host = GV.el && GV.el.querySelector('.as-gv-as'); if (host && root.parentNode !== host) host.appendChild(root); return; }   // a release group's gallery
    if (_embedded) { const slot = document.getElementById('as-slot'); if (slot && root.parentNode !== slot) slot.appendChild(root); _mounted = true; return; }   // Event Horizon's page: nothing native to hide; re-attached on every render
    if (_mounted) return; _mounted = true;
    // Mount on MusicBrainz first, even when Event Horizon is showing. It borrows
    // this gallery and returns it here when the native page is selected.
    const anchor = document.querySelector('#content') || document.body;
    // #230: sit BELOW the MB header + the entity tabs. ul.tabs is nested in a
    // div.tabs child of #content, so climb to that #content-level ancestor.
    const childOf = (el) => { if (!el) return null; let n = el; while (n.parentElement && n.parentElement !== anchor) n = n.parentElement; return n.parentElement === anchor ? n : null; };
    const afterTabs = childOf(anchor.querySelector('ul.tabs'));
    const afterH1 = childOf(anchor.querySelector('h1'));
    if (afterTabs) afterTabs.insertAdjacentElement('afterend', root);
    else if (afterH1) afterH1.insertAdjacentElement('afterend', root);
    else anchor.insertBefore(root, anchor.firstChild);
    // hide the native cover-art UI between the tabs and the page footer: the type
    // <h2>s, the .artwork-cont blocks and the trailing "These images…" note.
    const hide = el => { el.style.display = 'none'; _native.push(el); };
    if (IS_ADD) {
      // #248 full takeover: hide every #content child except the header, the tabs,
      // the title and our gallery. The uploader form is left alone — it's already
      // off-screen (addHide) and must stay live so seeds populate it for harvest.
      [...anchor.children].forEach(ch => {
        if (ch === root || ch === afterTabs || ch === afterH1) return;
        if (/^(SCRIPT|NOSCRIPT|STYLE|LINK)$/.test(ch.tagName)) return;
        if (ch.id === 'add-cover-art' || ch.id === 'add-event-art') return;   // the off-screen uploader (harvest source)
        if (ch.classList && ch.classList.contains('releaseheader')) return;
        hide(ch);
      });
    } else {
      [...anchor.children].forEach(ch => {
        if (ch === root || ch === afterTabs || ch === afterH1) return;
        if (ch.tagName === 'H2' || ch.tagName === 'P') hide(ch);
        else if (ch.querySelector && ch.querySelector('.artwork-cont')) hide(ch);
        else if (ch.classList && ch.classList.contains('artwork-cont')) hide(ch);
      });
      document.querySelectorAll('.artwork-cont').forEach(hide);
    }
  }
  // "Show original" (View): un-hide MB's native cover-art UI and collapse our
  // gallery to just the toolbar — like Apollo's native/script switcher. #234
  function applyOriginal() {
    earlyHide.disabled = _showOrig || _embedded;                     // the document-start hiding style (not on the overview it was started on)
    if (addHide) addHide.disabled = _showOrig;                       // #248 reveal the native uploader in Original
    _native.forEach(el => { el.style.display = _showOrig ? '' : 'none'; });
    root.classList.toggle('as-orig', _showOrig);                     // hides the whole Art Station UI
    ensureSwitch();
    applyHideFooter();
  }
  // #367/#368 surface the Internet Archive notices MB shows on the cover-art page that our takeover would
  // otherwise hide: the "IA is having difficulties — adding images unlikely to work" upload warning, and
  // darkened-item notices ("Cannot show cover art" / "hidden … takedown request"). A darkened item can't be
  // added to / removed / reordered, so while such a notice is up we disable editing.
  let _iaDark = '', _iaDown = '', _caaDarkened = false;
  const iaVisible = node => { for (let n = node; n && n.nodeType === 1 && n !== document.body; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden') return false; } return true; };
  // MB renders the darkened notice as a bare <h2> (+ <p>) directly under #content, in the current UI
  // language — grab it for display, but detection itself keys on the language-independent CAA 403.
  function nativeDarkMsg() {
    const c = PAGE_DOC.getElementById('content'); if (!c) return '';
    const h2 = [...c.children].find(n => n.tagName === 'H2' && !n.closest('#as-root'));
    if (!h2) return '';
    let m = (h2.textContent || '').replace(/\s+/g, ' ').trim();
    const p = h2.nextElementSibling; if (p && p.tagName === 'P') m += ' — ' + (p.textContent || '').replace(/\s+/g, ' ').trim();
    return m;
  }
  function detectIaNotice() {
    const scope = document.getElementById('content') || document.body;
    // #367/#487: MB's `.caa-warning` is ALWAYS in the DOM (on add-cover-art/add-event-art only —
    // it's not rendered at all on the plain view page), wrapped in display:none until MB's own
    // async archive.org rate-limit check (fired from its inline <script>) reveals it — so trust
    // its LIVE MB-visibility, re-read on every call rather than snapshotted once at mount (#487:
    // a one-time snapshot at mount ran before that async check could ever resolve, so it read
    // "not shown yet" and never looked again).
    const w = scope.querySelector('.warning.caa-warning, .caa-warning');
    let down = (w && iaVisible(w)) ? (w.textContent || '').replace(/\s+/g, ' ').trim() : '';
    // #487 follow-up (majkinetor, live: MB's own warning genuinely showed, but
    // Art Station's never did): traced it — MB reveals `.caa-warning` via
    // jQuery within ~1-2s of the async check resolving (fast, confirmed live),
    // but a React re-render of that same region moments later replaces the
    // node wholesale, resetting it back to its template-default hidden state
    // — jQuery's one-shot toggle never gets reapplied. So a purely "live
    // snapshot" read (the #487 fix) flickers true then false within the same
    // second, and Art Station's own render() calls just aren't guaranteed to
    // land inside that narrow window. Latch it instead: once genuinely seen
    // revealed, keep showing it even if a later read finds the node reset —
    // the real-world condition (archive.org overloaded) doesn't actually
    // resolve that fast, so a stale-but-true warning is a far safer failure
    // mode than silently dropping a real one.
    if (!down && _iaDown) down = _iaDown;
    // #368: detected via the CAA 403 (darkened archive.org item) — language-independent, unlike the on-page
    // notice. Show MB's own localized wording when present, else a default.
    const dark = _caaDarkened ? (nativeDarkMsg() || 'This item is darkened at the Internet Archive — its cover art can’t be shown, added, removed or reordered.') : '';
    if (dark === _iaDark && down === _iaDown) return;
    _iaDark = dark; _iaDown = down;
    if (_mounted) render();
  }
  const iaNoticeHtml = () => (!_iaDark && !_iaDown) ? ''
    : `<div class="as-ia ${_iaDark ? 'as-ia-dark' : 'as-ia-warn'}">${_iaDark ? '⛔' : '⚠'} ${esc(_iaDark || _iaDown)}</div>`;
  // the darkened/warning notice can appear after load (the artwork area fills from CAA asynchronously)
  let _iaObs = null;
  function watchIaNotice() {
    detectIaNotice();
    if (_iaObs) return;
    const scope = document.getElementById('content') || document.body;
    let t = null;
    _iaObs = new MutationObserver(() => { clearTimeout(t); t = setTimeout(detectIaNotice, 200); });
    // #487: attributes too — MB reveals .caa-warning via jQuery .parent().toggle(), which flips an
    // inline style attribute, not childList/characterData (which is all this used to watch for).
    _iaObs.observe(scope, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'] });
    // #487 follow-up (majkinetor, live: "still doesn't work frequently. If I
    // switch to native then go back it shows always" — the manual toggle
    // forces a fresh check later, once the race below has settled, which is
    // exactly what this backstop automates): a MutationObserver only fires
    // once per coalesced batch of DOM changes — if MB's jQuery reveal and its
    // OWN later React re-render (which resets `.caa-warning` back to the
    // template's display:none, see detectIaNotice) land in the SAME batch,
    // the observer can deliver only the batch's final (hidden-again) state
    // and never dispatch a callback for the fleeting true moment in between —
    // so even the #487-follow-up latch has nothing to latch onto. A plain
    // interval poll doesn't have that blind spot: it just samples current
    // state on a fixed cadence, so it can't miss a moment squeezed inside one
    // mutation batch. 2 minutes comfortably covers even a slow archive.org
    // response (measured live: up to 20s+); a 1s poll on one small subtree
    // for that long costs nothing.
    const iv = setInterval(detectIaNotice, 1000);
    setTimeout(() => { if (_iaObs) { _iaObs.disconnect(); _iaObs = null; } clearInterval(iv); }, 120000);   // stop once the page settles
  }
  // optional (setup): hide MB's native button row (Add / Reorder / Import from …)
  // under the gallery — redundant with Art Station's own toolbar. Revealed in Original.
  function applyHideFooter() {
    footerStyle.disabled = _embedded || !(SETTINGS.hideMbFooter && !_showOrig);
  }
  // #234: a fixed switcher (bottom-right) toggling Original ⇄ Art Station — always visible.
  // #695: the script's round icon like every other corner launcher, in colour while Art
  // Station shows and monochrome while off; a right-click opens the setup.
  function ensureSwitch() {
    let sw = document.getElementById('as-switch');
    if (!sw && !_embedded) {   // embedded in Event Horizon's page: no native page to switch to
      sw = document.createElement('button'); sw.type = 'button'; sw.id = 'as-switch';
      sw.dataset.mbCorner = 'br'; sw.dataset.mbCornerOrder = '10'; sw.dataset.mbCornerDock = 'hide'; sw.dataset.mbCornerLabel = 'Art Station';   // Event Horizon replaces its page (#847)
      sw.innerHTML = `<img src="${ICON_URL}" alt="">`;
      sw.onclick = () => { _showOrig = !_showOrig; SETTINGS.showOrig = _showOrig; save(); render(); };
      sw.oncontextmenu = e => { e.preventDefault(); if (document.getElementById('as-setup')) document.getElementById('as-setup').remove(); else openSetup(); };
      document.body.appendChild(sw);
      mbRestackCorner('br');
    }
    // In Event Horizon, which hides the switch and shows the gallery in its own page, the
    // settings open from an entry in String Theory's dock (#847)
    if (!document.getElementById('as-dock')) {
      const toggleSetup = () => { if (document.getElementById('as-setup')) document.getElementById('as-setup').remove(); else openSetup(); };
      const item = mbuDockItem({ id: 'as-dock', label: 'Art Station', icon: ICON_URL, order: 10,
        paths: '^/(release|event)/[0-9a-fA-F-]{36}/(add-)?(cover|event)-art/?$', click: toggleSetup });
      item.oncontextmenu = e => { e.preventDefault(); toggleSetup(); };
      mbuAttr(item, 'data-tip', 'Art Station settings');
    }
    if (!sw) return;
    mbuCls(sw, 'on', !_showOrig);
    mbuAttr(sw, 'data-tip', (_showOrig ? 'Art Station is off\nClick: back to the Art Station gallery' : 'Art Station is on\nClick: show MusicBrainz’s own cover-art page') + '\nRight-click: settings');
  }
  // setup panel (Apollo-style): script info + help + toggles
  function openSetup() {
    document.getElementById('as-setup')?.remove();
    const ver = (_gm && _gm.version) || '';
    const panel = document.createElement('div'); panel.id = 'as-setup';
    panel.innerHTML = mbuCfgHeader({ script: 'art_station', name: 'Art Station', version: ver,
        icon: `<img src="${ICON_URL}" alt="">`, log: true, logClass: 'as-setup-logbtn' })
      + `<div class="as-setup-body">`
      + `<label class="as-setup-opt"><input type="checkbox" class="as-setup-hidefoot"${SETTINGS.hideMbFooter ? ' checked' : ''}> Hide MB native buttons (Add / Reorder / Import…)</label>`
      + `<label class="as-setup-opt"><input type="checkbox" class="as-setup-autotype"${SETTINGS.autoType ? ' checked' : ''}> Set ${ITEM} type from the file name (Front, Back, Booklet…)</label>`
      + `<label class="as-setup-opt"><input type="checkbox" class="as-setup-autocomment"${SETTINGS.autoComment ? ' checked' : ''}> Set comment from the file name (text after the type)</label>`
      + `<div class="as-setup-opt"><label class="as-setup-optlbl"><input type="checkbox" class="as-setup-autofront"${SETTINGS.autoFront ? ' checked' : ''}> Set type to “Front” on first import</label>`
      + ` <select class="as-setup-autofront-mode"><option value="whenNone"${SETTINGS.autoFrontMode !== 'always' ? ' selected' : ''}>when none exists</option><option value="always"${SETTINGS.autoFrontMode === 'always' ? ' selected' : ''}>always</option></select></div>`
      + `<label class="as-setup-opt"><input type="checkbox" class="as-setup-clearsel"${SETTINGS.clearSelAfterOp ? ' checked' : ''}> Clear the selection after a batch action (type, comment, download, report)</label>`
      + `<label class="as-setup-opt"><input type="checkbox" class="as-setup-filetype"${SETTINGS.showFileType ? ' checked' : ''}> Show each ${ITEM}'s file type next to its size (PNG, JPEG…)</label>`
      + `<label class="as-setup-opt"><input type="checkbox" class="as-setup-followpan"${SETTINGS.followPan ? ' checked' : ''}> Full-screen: pan a zoomed image by moving the mouse (no dragging)</label>`
      // #560 — a big PDF booklet against a slow Internet Archive needs more than
      // the old fixed 5 minutes; the native uploader sets no timeout at all.
      + `<div class="as-setup-opt as-setup-num" data-tip="How long one file may take to upload\nArt Station gives up on the Internet Archive after this. Raise it for large PDF booklets, or when the Archive is slow. At most ${UPLOAD_TIMEOUT_MIN_MAX}.">`
      + `<label class="as-setup-optlbl">Upload timeout <input type="number" class="as-setup-uptimeout" min="1" max="${UPLOAD_TIMEOUT_MIN_MAX}" step="1" value="${esc(String(Math.round(uploadTimeoutMs() / 60000)))}"> minutes</label></div>`
      + `<div class="as-setup-opt as-setup-num" data-tip="Repeat what failed\nWhen a commit ends with failures, Art Station runs only those again until they succeed or a limit is reached, whichever comes first. The commit window's footer shows the progress. Off by default.">`
      + `<label class="as-setup-optlbl"><input type="checkbox" class="as-setup-autorepeat"${SETTINGS.autoRepeat ? ' checked' : ''}> Automatically repeat failures up to`
      + ` <input type="number" class="as-setup-ar-min" min="1" max="${AR_MIN_MAX}" step="1" value="${esc(String(arMinutes()))}"> minutes or`
      + ` <input type="number" class="as-setup-ar-times" min="1" max="${AR_TIMES_MAX}" step="1" value="${esc(String(arTimes()))}"> times</label></div>`
      + `</div>`;
    document.body.appendChild(panel);
    mbuControls(panel);   // the shared drop-down and steppers
    mbuCfgDrag(panel);
    panel.querySelector('.as-setup-hidefoot').onchange = e => { SETTINGS.hideMbFooter = e.target.checked; save(); applyHideFooter(); };
    panel.querySelector('.as-setup-filetype').onchange = e => { SETTINGS.showFileType = e.target.checked; save(); render(); asLog.info(`File type next to the size: ${SETTINGS.showFileType ? 'on' : 'off'}`); };   // #630
    panel.querySelector('.as-setup-autotype').onchange = e => { SETTINGS.autoType = e.target.checked; save(); };
    panel.querySelector('.as-setup-autocomment').onchange = e => { SETTINGS.autoComment = e.target.checked; save(); };
    panel.querySelector('.as-setup-autofront').onchange = e => { SETTINGS.autoFront = e.target.checked; save(); };
    panel.querySelector('.as-setup-autofront-mode').onchange = e => { SETTINGS.autoFrontMode = e.target.value; save(); };
    panel.querySelector('.as-setup-clearsel').onchange = e => { SETTINGS.clearSelAfterOp = e.target.checked; save(); };
    panel.querySelector('.as-setup-followpan').onchange = e => { SETTINGS.followPan = e.target.checked; save(); const img = document.querySelector('.as-lb-img'); if (img) applyZoom(img); };
    // #560 — clamp on the way in as well as on the way out: an empty or silly box
    // must not persist a value that would abort every upload instantly.
    panel.querySelector('.as-setup-uptimeout').onchange = e => {
      const n = Math.round(Number(e.target.value));
      SETTINGS.uploadTimeoutMin = (isFinite(n) && n > 0) ? Math.min(n, UPLOAD_TIMEOUT_MIN_MAX) : UPLOAD_TIMEOUT_MIN_DEFAULT;
      save();
      e.target.value = String(SETTINGS.uploadTimeoutMin);
      asLog.info(`Upload timeout set to ${SETTINGS.uploadTimeoutMin} min`);
    };
    // #566 — same clamping discipline as the timeout above: an empty or zero box
    // must not persist a value that turns the feature into a hot loop.
    panel.querySelector('.as-setup-autorepeat').onchange = e => {
      SETTINGS.autoRepeat = e.target.checked; save();
      asLog.info(`Auto-repeat failures ${SETTINGS.autoRepeat ? `ON — up to ${arMinutes()} min or ${arTimes()} times` : 'OFF'}`);
    };
    panel.querySelector('.as-setup-ar-min').onchange = e => {
      SETTINGS.autoRepeatMin = arNum(e.target.value, AR_MIN_DEFAULT, AR_MIN_MAX); save();
      e.target.value = String(arMinutes());
      asLog.info(`Auto-repeat window set to ${arMinutes()} min (first retry after ${Math.round(arDelayMs(1) / 1000)}s, backing off as attempts pile up)`);
    };
    panel.querySelector('.as-setup-ar-times').onchange = e => {
      SETTINGS.autoRepeatTimes = arNum(e.target.value, AR_TIMES_DEFAULT, AR_TIMES_MAX); save();
      e.target.value = String(arTimes());
      asLog.info(`Auto-repeat limit set to ${arTimes()} attempts (first retry after ${Math.round(arDelayMs(1) / 1000)}s, backing off as attempts pile up)`);
    };
    // a click outside or Escape closes it
    // (not named esc: that would shadow the HTML escaper the panel's markup calls above)
    const shut = () => { panel.remove(); document.removeEventListener('mousedown', off); document.removeEventListener('keydown', onKey, true); };
    const off = e => { if (!panel.isConnected) return shut(); if (!panel.contains(e.target) && !e.target.closest('#as-switch,#as-dock')) shut(); };
    const onKey = e => { if (!panel.isConnected) return shut(); if (e.key !== 'Escape') return; e.preventDefault(); e.stopPropagation(); shut(); };
    panel.querySelector('.as-setup-logbtn').onclick = () => { shut(); openLog(); };
    setTimeout(() => { document.addEventListener('mousedown', off); document.addEventListener('keydown', onKey, true); }, 0);
  }
  const openLog = () => LOG.open();
  // #576 (majkinetor, "Selection icon lost when sizing cards"): there used to be
  // an applyZoomClass() here that put an `as-zoomed` class on the root at
  // tile >= 280, whose only job was to hide the per-card ✓ badge — the theory
  // being that at big sizes the selection outline alone is obvious enough and
  // the artwork stays uncluttered. In practice one step on the size slider makes
  // the tick vanish from every selected card while the toolbar still reads
  // "5 selected", which looks like a bug rather than like restraint. The badge
  // now shows at every tile size, and the class, its rule and its three call
  // sites are gone rather than left as dead scaffolding.

  let _loadingArt = false;
  function render() {
    if (VIEW_ONLY && !_grp) return;   // no gallery here (a late timer after a release group's gallery stopped editing)
    mount();
    const y = window.scrollY;            // keep the viewport put — rebuilding innerHTML must not jump the page
    const n = opsCount();
    const groups = grouped();
    // #238 Detailed view: a flat list, image left + all type checkboxes & the full
    // comment beside it (read long comments / see every type without the popover).
    const fronts = _grp && GV.view === 'all' && GV.sheet === 'fronts';
    const body = fronts ? grpFronts() : _grp ? groups.map(g => section(g.type, g.items, SETTINGS.detailed, g.rel)).join('')   // a release group's: sections by release, type or none
      : SETTINGS.detailed
      ? `<div class="as-dlist">${MODEL.filter(inGallery).slice().sort(sortFn).map(detailRow).join('')}</div>`
      : SETTINGS.group
        ? groups.map(g => groupRow(g.type, g.items)).join('')   // compact: label column + cards beside it
        : groups.map(g => section(g.type, g.items)).join('');
    root.innerHTML = iaNoticeHtml() + bar(n) + commentPresets() + dropZone() + newSection()
      + (_loadingArt ? '<div class="as-loading"><div class="as-spinner"></div><span>Loading cover art…</span></div>' : body + (fronts ? '' : deletedSection()));
    root.classList.toggle('as-darkened', !!_iaDark);   // #368 disable editing while a darkened notice is up
    wire();
    hydrateImgs();     // re-attach cached <img> for new/pending covers so they don't reload
    applyOriginal();   // keep the native/script view state across re-renders
    fitTypePills();    // show as many types as the pill width allows
    fitFooters();      // hide a comment that can't fit even a few chars (no ugly sliver)
    fitToolbar();      // icon-only buttons if the toolbar would otherwise wrap
    if (_grp) { grpMeasure(); grpRail(); grpFrontsWire(); }
    if (window.scrollY !== y) window.scrollTo(0, y);
  }
  // #234: a grid card's type pill shows as many of its types as fit on one line;
  // a trailing "+" appears only when some types are hidden for lack of space.
  function fitTypePills() {
    root.querySelectorAll('.as-foot-type .as-type').forEach(pill => {
      if (pill.classList.contains('as-type-add')) return;   // untyped placeholder
      const it = byId(cardId(pill)); if (!it || !it.types.length) return;
      const types = it.types;
      pill.textContent = types.join(', ');
      let n = types.length;
      while (n > 1 && pill.scrollWidth > pill.clientWidth) { n--; pill.textContent = types.slice(0, n).join(', ') + ' +'; }
    });
  }
  // the comment shares the footer row with the dimensions; on a narrow card the
  // dimensions win and the comment can be squeezed to a 1-2px sliver of a glyph.
  // Hide it entirely below a readable width rather than show that sliver.
  function fitFooters() {
    root.querySelectorAll('.as-card .as-foot-cmt').forEach(cmt => {
      cmt.classList.remove('as-cmt-collapsed');
      const txt = cmt.querySelector('.as-cmt-text'); if (!txt) return;   // empty comment (hover pencil)
      // hide ONLY a comment clipped to an unreadable sliver — a SHORT comment that fully
      // fits (e.g. "A") keeps a narrow column but must still show (and stay clickable).
      if (txt.scrollWidth > txt.clientWidth + 1 && cmt.clientWidth < 24) cmt.classList.add('as-cmt-collapsed');
    });
  }
  // shared autocomplete of the comments already used on this release (#238 presets)
  function commentPresets() {
    const seen = [...new Set(MODEL.map(it => (it.comment || '').trim()).filter(Boolean))];
    return `<datalist id="as-cmt-presets">${seen.map(c => `<option value="${esc(c)}"></option>`).join('')}</datalist>`;
  }

  // the gallery holds what stays; a cover marked for removal waits under it, in Marked for removal (#787: on red,
  // selectable there, so a selection can be kept), and the stores' images Mission Control's frame keeps left out
  // in their own rows
  const inGallery = it => !it._del;
  function grouped() {
    if (_grp) return grpGroups();
    if (!SETTINGS.group) {
      // Position view (committed order): new uploads sit INLINE, positioned among covers
      const items = MODEL.filter(inGallery).slice().sort(sortFn);
      return [{ type: null, items }];
    }
    // group mode is view-only; new uploads get their own section on top (see newSection)
    let items = MODEL.filter(it => inGallery(it) && !it._new);
    // group by primary type; untyped → NO_TYPE; order groups by TYPE_ORDER then alpha
    const map = new Map();
    for (const it of items) { const t = (it.types[0] || NO_TYPE); if (!map.has(t)) map.set(t, []); map.get(t).push(it); }
    const keys = [...map.keys()].sort((a, b) => {
      const ia = TYPE_ORDER.indexOf(a), ib = TYPE_ORDER.indexOf(b);
      if (a === NO_TYPE) return 1; if (b === NO_TYPE) return -1;
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });
    for (const k of keys) map.get(k).sort(sortFn);
    return keys.map(k => ({ type: k, items: map.get(k) }));
  }
  const typeRank = t => { const i = TYPE_ORDER.indexOf(t); return i < 0 ? 99 : i; };
  function sortFn(a, b) {
    // the still-sourcing placeholder (no image/dims yet) always leads so its progress
    // shows; everything else — INCLUDING real new covers — takes part in the chosen sort.
    if (!!a._sourcing !== !!b._sourcing) return a._sourcing ? -1 : 1;
    if (SETTINGS.sort === 'newest') {
      // staged new covers ARE the newest → they lead (insertion order); existing by CAA id desc
      if (!!a._new !== !!b._new) return a._new ? -1 : 1;
      if (a._new) return a.order - b.order;
      return b.id - a.id;
    }
    if (SETTINGS.sort === 'bytype') return typeRank(a.types[0] || '') - typeRank(b.types[0] || '') || a.order - b.order;
    if (SETTINGS.sort === 'dim') return (b.w * b.h) - (a.w * a.h) || a.order - b.order;
    return a.order - b.order;   // position (committed order) — new covers have low order, so still lead
  }

  // one trash can for every "mark for removal" button: the toolbar's Delete, the card's and the lightbox's
  const trashSvg = px => `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/></svg>`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function bar(n) {
    return `<div class="as-bar${anySel() ? ' as-hassel' : ''}">
      <button class="as-btn as-add" data-tip="Add ${ENT.noun}\nA drop zone for files, first in the gallery"><span class="as-bi">＋</span><span class="mbu-bt">Add image</span></button>
      ${IS_EVENT ? '' : `<button class="as-btn as-mh" data-tip="MH Covers\nFind a cover on covers.musichoarders.xyz"><img class="as-mh-ic" src="https://covers.musichoarders.xyz/favicon.svg" alt="MH" width="18" height="18"></button>`}
      <button class="as-btn as-src" data-tip="Source ${ENT.noun}\nFrom a linked platform, a registered provider, or any URL"><span class="as-bi">🔗</span><span class="mbu-bt">URL</span><span class="as-src-n"></span><span class="as-src-pg"></span></button>
      <span class="as-size" data-tip="${SIZE_TIP}">${TILE_SIZES.map(([n], i) => `<button type="button" class="${i === tileIdx() ? 'on' : ''}" aria-label="${n}">${tileIcon(i)}</button>`).join('')}</span>
      <button class="as-btn as-view" data-tip="Sort and group"><span class="as-bi as-view-ic"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg></span><span class="mbu-bt">View</span> ▾</button>
      ${upBtn()}
      ${!canReorder() ? `<span class="as-dragwarn" data-tip="Dragging to reorder is off\nIt works only ${_grp ? 'grouped by release, ' : ''}sorted by Position, in the grid view.\nClick: change the view">⚠</span>` : ''}
      <span class="as-selbox">${selBox()}</span>
      <button class="as-btn as-commit" data-tip="Review and apply the staged changes as MusicBrainz edits\nRight-click: start at once, without the Run click"${n?'':' disabled'}>${commitInner(n)}</button>
    </div>`;
  }
  const commitInner = n => `<span class="as-bi">✓</span><span class="mbu-bt">Enter edit</span>${n ? ` <span class="as-cnt2">(${n})</span>` : ''}`;
  // #234: the selection cluster lives in the center of the main toolbar (the old
  // bottom bulk bar is gone). syncSel() rebuilds just this span in place so
  // right-click paint-select never reflows the grid.
  // #1095: whether anything is selected, the count selBox() shows; it sets .as-hassel on the toolbar, which the phone layout
  // reads in place of .as-bar:has(.as-selback): that :has, with its bare :not() subject, made Chrome restyle the whole page
  // on every DOM insertion anywhere, about 150ms each on a phone.
  const anySel = () => MODEL.some(it => it._sel && !(it._del && it._mcOffer));
  // a running zip's progress ("Zipping 3/10…"): the toolbar is redrawn on every select or size change, so the button
  // reads it each time it is drawn, and stays on the bar until the zip is saved, even with nothing selected
  let _zipProg = '';
  const dlBtn = () => `<button class="as-btn as-bk-dl" data-tip="Download the selected ${ITEMS}"${_zipProg ? ' disabled' : ''}><span class="as-bi">⬇</span><span class="mbu-bt"${_zipProg ? ' style="display:inline"' : ''}>${_zipProg || 'Download'}</span></button>`;
  function selBox() {
    const sel = MODEL.filter(it => it._sel && !it._del), kept = MODEL.filter(it => it._sel && it._del && !it._mcOffer);   // #787 marked ones can be selected, to keep them
    const all = sel.length + kept.length;
    return `${all ? '<button class="as-ic as-selback" aria-label="Clear selection">←</button>' : ''}${all ? `<b class="as-selcnt">${all}<span class="as-selw"> selected</span></b>` : '<span class="as-selcnt none">none selected</span>'}
      <button class="as-ic as-selall" data-tip="Select all ${ITEMS}">✳</button>
      <button class="as-ic as-selclr" data-tip="Clear selection"${all ? '' : ' disabled'}>✕</button>
      ${kept.length ? `<button class="as-btn as-bk-keep" data-tip="Keep the selected ${ITEMS} marked for removal"><span class="as-bi">↺</span><span class="mbu-bt">Keep${sel.length ? ` (${kept.length})` : ''}</span></button>` : ''}
      ${sel.length ? `<button class="as-btn as-bk-type" data-tip="Set the type of the selection">Type ▾</button>
      <button class="as-btn as-bk-cmt" data-tip="Set a comment on the selection"><span class="as-bi">✎</span><span class="mbu-bt">Comment ▾</span></button>
      ${dlBtn()}
      <button class="as-btn as-bk-report" data-tip="A report of the selection\nMarkdown or HTML, ready to post"><span class="as-bi">📋</span><span class="mbu-bt">Report</span></button>
      <button class="as-btn as-bk-rm" data-tip="Mark the selected ${ITEMS} for removal\nDelete: the same"><span class="as-bi">${trashSvg(16)}</span><span class="mbu-bt">Delete</span></button>` : _zipProg ? dlBtn() : ''}
      ${all ? '<button class="as-ic as-selmore" aria-label="More">⋯</button>' : ''}`;
  }
  function section(type, items, detailed, rel) {   // rel: a release set's release (drops go to it)
    const label = type === null ? ('All ' + ITEMS) : type, dr = rel ? ` data-grprel="${esc(rel)}"` : '';
    if (rel && !items.length) return `<div class="as-sec"${dr}><h3>${esc(label)}</h3><span class="as-cnt">0</span><span class="as-line"></span></div><div class="as-grp-empty"${dr}>No ${ITEMS} on this release · drop files here</div>`;
    return `<div class="as-sec"${dr}><h3>${esc(label)}</h3><span class="as-cnt">${items.length}</span><span class="as-line"></span></div>
      ${detailed ? `<div class="as-dlist"${dr}>${items.map(detailRow).join('')}</div>` : `<div class="as-grid" data-group="${esc(type||'')}"${dr}>${items.map(card).join('')}</div>`}`;
  }
  // a release group's sections: by release (in Event Horizon's order), by first type, or one
  // One: only the release it shows; every release grouped by release keeps a section, an empty one a place to drop
  const grpMine = it => GV.view !== 'one' || it._rel === _grp.cur;
  function grpGroups() {
    const flt = grpFlt(), items = MODEL.filter(it => inGallery(it) && grpMine(it) && (!flt || flt(it))).slice().sort(sortFn);
    if (GV.by === 'none') return [{ type: null, items }];
    const m = new Map();
    if (GV.by === 'release') for (const r of _grp.rels.values()) if (GV.view !== 'one' || r.id === _grp.cur) m.set(r.id, { type: gvRelLabel(r), rel: r.id, items: [] });
    for (const it of items) {
      const k = GV.by === 'release' ? it._rel : (it.types[0] || NO_TYPE);
      if (!m.has(k)) m.set(k, { k, type: k === NO_TYPE ? 'No type' : k, items: [] });
      m.get(k).items.push(it);
    }
    const gs = [...m.values()].filter(g => g.items.length || (g.rel && !flt));
    if (GV.by === 'type') gs.sort((a, b) => (a.k === NO_TYPE) - (b.k === NO_TYPE) || typeRank(a.k) - typeRank(b.k) || a.k.localeCompare(b.k));
    return gs;
  }
  // its release on a card when the sections don't say it
  const relBan = it => _grp && (GV.by !== 'release' || it._del) ? `<span class="as-relban">${esc(it._relLabel)}</span>` : '';
  // compact group: type label in a left column, cards flow beside it (no full-width waste)
  function groupRow(type, items) {
    const label = type === NO_TYPE ? 'No type' : type;
    return `<div class="as-grow"><div class="as-glabel"><span class="as-gl-name">${esc(label)}</span><span class="as-gl-cnt">${items.length}</span></div>
      <div class="as-grid" data-group="${esc(type||'')}">${items.map(card).join('')}</div></div>`;
  }
  function dropZone() {
    if (!_dropZone) return '';
    return `<div class="as-dropzone" tabindex="0" data-tip="Drop images, PDFs, a folder or a .zip\nFolders and zips upload one level of subfolders deep, up to ${DIR_MAX_FILES} files.\nClick: browse for files\nShift+click: browse for a folder">
      <div class="as-dz-in">⬇ Drop ${ENT.noun} files, a folder or a .zip here<span>or click to browse · Shift-click for a folder · new ${ITEMS} go first</span></div></div>`;
  }
  function newSection() {
    if (!SETTINGS.group || _grp) return '';   // Position view (and a release set's) shows new uploads inline, positioned among covers
    // group view excludes _new covers from the type groups, so the New uploads section
    // is the ONLY place they show — include in-progress sourcing placeholders too, or
    // a URL/provider/MH import would add nothing visible while it works.
    const news = MODEL.filter(it => it._new && inGallery(it)).sort((a, b) => a.order - b.order);
    if (!news.length) return '';
    return `<div class="as-sec as-sec-new"><h3>New uploads</h3><span class="as-cnt">${news.length}</span><span class="as-line"></span></div>
      <div class="as-grid">${news.map(card).join('')}</div>`;
  }
  function deletedSection() {
    // #784: the stores' other images Mission Control's frame keeps left out have a section of their own
    const sec = (dels, title, cls, extra, hint) => {
      if (!dels.length) return '';
      const body = SETTINGS.detailed   // match the current view — detail rows, not grid cards
        ? `<div class="as-dlist">${dels.map(detailRow).join('')}</div>`
        : `<div class="as-grid">${dels.map(card).join('')}</div>`;
      return `<div class="as-sec ${cls}"><h3>${title}</h3><span class="as-cnt">${dels.length}</span>${extra || ''}<span class="as-line"></span></div>${hint ? `<div class="as-sec-hint">${hint}</div>` : ''}${body}`;
    };
    const dels = MODEL.filter(it => it._del && (!_grp || grpMine(it)));
    // a row per store (the one with the larger images first), each with its take all in
    const offer = dels.filter(it => it._mcOffer).sort((a, b) => a.order - b.order), stores = [];
    offer.forEach(it => { const p = it._provider || 'Other'; let g = stores.find(x => x.p === p); if (!g) stores.push(g = { p, xs: [] }); g.xs.push(it); });
    const area = g => Math.max(...g.xs.map(x => (x.w || 0) * (x.h || 0)));
    const sz = x => (x.w || 0) * (x.h || 0);
    // the stores that give one image each (a digital release: each store's front) share one row, the largest first
    const ones = stores.filter(g => g.xs.length === 1);
    if (ones.length > 1) { stores.splice(0, stores.length, ...stores.filter(g => g.xs.length > 1), { p: '', one: true, xs: ones.map(g => g.xs[0]).sort((a, b) => sz(b) - sz(a)) }); }
    stores.sort((a, b) => area(b) - area(a));
    return sec(dels.filter(it => !it._mcOffer), 'Marked for removal', 'as-sec-del')
      + stores.map(g => { const k = g.xs.filter(x => !x._mcDup).length;   // the shared row takes in each store's one
        return sec(g.xs, g.one ? 'More images' : `More images · ${esc(g.p)}`, 'as-sec-del as-sec-more',
        !k ? '' : _mcChecking ? `<button class="as-btn as-more-all" disabled data-tip="Checking for duplicates…">＋ take all in</button>`
          : `<button class="as-btn as-more-all" data-prov="${esc(g.p)}"${g.one ? ' data-one="1"' : ''} data-tip="Take in ${g.one ? "each store’s" : "every " + esc(g.p)} image that isn’t a duplicate, after the covers">＋ take all in${k < g.xs.length ? ` (${k})` : ''}</button>`,
        (g.one ? 'One from each store. ' : '') + 'Take in, then drag into place.'); }).join('');
  }
  // Stable CAA thumbnails are HTTP-cached, so recreating their <img> on each
  // render is cheap and flicker-free. NEW (blob) and PENDING (no CAA thumb yet →
  // the thumb 404s and we fall back to the full original) covers, though, visibly
  // RELOAD on every render — type change, resize, anything. So we keep ONE live
  // <img> per such cover in _imgCache and re-attach the already-decoded node into
  // a host slot after each render instead of building a fresh one. (covers "reload
  // in place" — #235)
  const _imgCache = new Map();
  function thumbImg(it, size) {
    if (it._new || it._pending || _grp) return `<span class="as-imghost" data-host="${esc(it.id)}" data-size="${size}"></span>`;   // a release group's too: a thumbnail that falls back to its original would load again on every redraw
    return `<img loading="lazy" draggable="false" src="${esc(thumb(it.id, size))}" alt="">`;
  }
  function hydrateImgs() {
    root.querySelectorAll('.as-imghost[data-host]').forEach(host => {
      const id = host.dataset.host, size = +host.dataset.size, it = byId(id);
      if (!it) return;
      let img = _imgCache.get(String(id));
      if (!img) {                                  // first sighting — build + load it once
        img = new Image(); img.loading = 'lazy'; img.draggable = false; img.alt = '';
        img.onerror = () => {                      // pending thumb not ready → show the original
          if (it._new) { img.closest('.as-thumb, .as-dthumb')?.classList.add('na', 'as-na-new'); return; }   // #250 a staged blob that won't decode — no CAA fallback exists
          const orig = !it._pdf ? (it._img || imgUrl(it.id)) : null;
          if (orig && img.getAttribute('src') !== orig) img.src = orig;
          else img.closest('.as-thumb, .as-dthumb')?.classList.add('na');
        };
        img.src = it._new ? it._file : thumb(it.id, size);
        _imgCache.set(String(id), img);
      }
      host.replaceWith(img);                       // re-attach the cached (decoded) node — no reload
    });
  }
  // #249 a small favicon chip in the cover's bottom-left corner naming where a
  // newly-sourced image came from (a store / MH Covers), shown until commit.
  function provBadge(it) {
    if (!(it._new && it._provIcon)) return '';
    const tip = `Sourced from ${it._provider || 'provider'}` + (it._provUrl ? `\n${it._provUrl}\nClick: copy the link` : '');   // #249 URL on a second line
    return `<span class="as-prov" data-tip="${esc(tip)}"><img src="${esc(it._provIcon)}" alt=""></span>`;
  }
  // a click on the source icon copies the image's source link
  async function copyProvUrl(it) {
    try { await navigator.clipboard.writeText(it._provUrl); toast('Link copied'); }
    catch (e) { asLog.warn(`Copy source link: clipboard refused (${e.message})`); toast('The browser refused the clipboard'); }
  }
  // #248 (vzell) tooltip for a locally-uploaded cover — its original file name.
  const uploadTip = it => (it._new && it._uploadName) ? ` data-tip="${esc(it._uploadName)}"` : '';
  // #660 (majkinetor): "When importing all images from streaming provider the point is to keep the
  // best one. Currently, one must select other images and delete them … Lets have an option on new
  // images only to keep just one." On a NEW cover, while there are others: mark every other new
  // cover for removal (undoable with ↺ keep). Covers already on the release, and sources still
  // being read, are left alone.
  const otherNews = it => MODEL.filter(x => x !== it && x._new && !x._del && !x._sourcing);
  function onlyBtn(it) {
    if (!it._new || it._del || it._sourcing || !otherNews(it).length) return '';
    return `<button class="as-only" data-tip="Keep only this one\nThe other ${otherNews(it).length} new ${otherNews(it).length === 1 ? ITEM : ITEMS} are marked for removal; ↺ keep undoes it.">✓ only this</button>`;
  }
  function keepOnly(it) {
    if (!it || !it._new) return;
    const drop = otherNews(it);
    drop.forEach(x => { x._del = true; x._sel = false; });
    asLog.info(`Keep only ${it._provider || it._uploadName || 'this'} ${ITEM} (${it.w}×${it.h}): marked the other ${drop.length} new ${drop.length === 1 ? ITEM : ITEMS} for removal${drop.length ? ` (${drop.map(x => `${x._provider || x._uploadName || x.id} ${x.w}×${x.h}`).join(', ')})` : ''}`);
    toast(`Kept only this one — ${drop.length} other new ${drop.length === 1 ? ITEM : ITEMS} marked for removal`);
    render();
  }
  // #784: while the stores' images are compared with the archive (mcExtras), nothing is taken in; a duplicate never is
  var _mcChecking = false;
  function card(it) {
    if (it._sourcing) return `<div class="as-card new as-sourcing" data-id="${esc(it.id)}" data-tip="${esc(it._srcLabel || 'Sourcing…')}">`
      + `<div class="as-srcing-thumb"><div class="as-spinner"></div><div class="as-srcing-lbl">${esc(it._srcLabel || 'Sourcing…')}</div></div></div>`;
    return `<div class="as-card${it._del?' del':''}${it._del && !it._mcOffer?' rm':''}${it._rmOpen?' rmopen':''}${it._new?' new':''}${it._sel?' sel':''}${it._pending?' pending':''}" data-id="${esc(it.id)}" ${(!it._del && canReorder())?'draggable="true"':''}>
      <div class="as-thumb"${uploadTip(it)}>${thumbImg(it, SETTINGS.tile > 260 ? 500 : 250)}${relBan(it)}
        ${it._del && !it._mcOffer ? '<span class="as-newban as-rmban">REMOVE</span>' : it._new ? '<span class="as-newban">NEW</span>' : ''}
        ${it._pdf ? '<span class="as-pdfban" data-tip="A PDF: opens in a new tab">PDF</span>' : ''}
        ${provBadge(it)}${rmOpenChip(it)}${upProgHtml(it)}
        ${!it._del && !it._rmOpen ? `<button class="as-tbtn as-rmone" data-tip="Mark this ${ITEM} for removal\nDelete: the same, on the focused or selected ${ITEMS}">${trashSvg(15)}</button>` : ''}
        ${it._del ? (it._mcOffer ? (it._mcDup ? '' : `<button class="as-tbtn as-undo"${_mcChecking ? ' disabled data-tip="Checking for duplicates…"' : ' data-tip="Take this image in"'}>＋ take in</button>`) : '<button class="as-tbtn as-undo" data-tip="Keep this image">↺ keep</button>') : ''}
        ${it._mcDup && it._del ? `<span class="as-mcdup" data-tip="The same picture as ${esc(it._mcDup.replace(/^= /, ''))}">${esc(it._mcDup)}</span>` : ''}
        ${onlyBtn(it)}
      </div>
      ${foot(it)}
      <span class="as-selmark">✓</span>
    </div>`;
  }
  // #234: footer below the image (mockup-driven). Row 1 = the comment on the
  // left + "dimensions · size" on the right — sharing one row means an empty
  // comment costs no extra height. Row 2 = the type as a centered pill on a
  // divider line at the card's bottom (first type only, "+" when there are
  // more). Empty comment → a hover-only ✎; untyped → a faint ＋ pill.
  function foot(it) {
    const firstType = it.types[0] || '';
    // seed with the full list; fitTypePills() trims to what fits and adds "+" if needed
    const typePill = firstType
      ? `<span class="as-type" data-tip="${esc(it.types.join(', '))}">${esc(it.types.join(', '))}</span>`
      : `<span class="as-type as-type-add" data-tip="Set the type">＋ type</span>`;
    /* #592: no flanking rules. The type pill straddles the card's own bottom
       border, which already IS the line these drew — so they doubled it, 1px
       above it, in a different colour, and stopped at x=9 where the corner
       starts to curve. That mismatch at both bottom corners is the "bottom
       border" looking broken. The pill has its own background, so it masks the
       border behind it exactly as before. */
    const typeRow = it._mcDup && it._del ? '' : `<div class="as-foot-type">${typePill}</div>`;   // #784: a duplicate is never taken in, so it has no type
    const dim = `<span class="as-dim">${dimHtml(it)}</span>`;
    if (it._del) return `<div class="as-foot"><div class="as-foot-row"><span class="as-foot-cmt"></span>${dim}</div>${typeRow}</div>`;
    const cmt = it._editcmt
      ? `<input class="as-cmt" value="${esc(it.comment)}" placeholder="comment…" list="as-cmt-presets">`
      : (it.comment
          ? `<span class="as-cmt-text" data-tip="${esc(it.comment + '\nClick: edit the comment')}">${esc(it.comment)}</span>`
          : `<button class="as-pencil" data-tip="Add a comment">✎</button>`);
    // reverse-image search this cover — flat magnifier, hover-revealed, in the comment
    // row. Shown for any cover with a public URL: a published cover, or a new cover
    // sourced from a URL (a purely local dropped file has no URL to search by).
    const search = searchUrlFor(it)
      ? `<button class="as-fsearch" data-tip="Search the web for a higher-resolution copy of this image"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.65" y2="16.65"/></svg></button>` : '';
    // #796 AI scan of the printed credits — release art only, and an image (not a PDF)
    const ai = !IS_EVENT && !it._pdf
      ? `<button class="as-fai" data-tip="Scan the credits with an AI\nIts answer pastes into Group Therapy's Text parser\nRight-click: the last AI used">✦</button>` : '';
    return `<div class="as-foot">
      <div class="as-foot-row"><span class="as-foot-cmt">${cmt}</span>${search}${ai}${dim}</div>
      ${typeRow}
    </div>`;
  }
  // #238 Detailed view row: image + id on the left, all type checkboxes and the
  // full comment field beside it. No per-row toolbar actions (selection / delete
  // live on the main toolbar).
  function detailRow(it) {
    if (it._sourcing) return `<div class="as-drow new as-sourcing" data-id="${esc(it.id)}" data-tip="${esc(it._srcLabel || 'Sourcing…')}">
      <div class="as-dthumb as-srcing-thumb"><div class="as-spinner"></div></div>
      <div class="as-dmeta"><div class="as-srcing-lbl">${esc(it._srcLabel || 'Sourcing…')}</div></div></div>`;
    if (it._del) return `<div class="as-drow del${it._mcOffer ? '' : ' rm'}" data-id="${esc(it.id)}">
      <span class="as-dsel-x">✕</span>
      <div class="as-dleft">
        <div class="as-dthumb">${!it._mcOffer ? '<span class="as-newban as-rmban">REMOVE</span>' : it._new ? '<span class="as-newban">NEW</span>' : ''}${thumbImg(it, 250)}${it._pdf ? '<span class="as-pdfban">PDF</span>' : ''}</div>
        <div class="as-dcap"><span class="as-dim">${esc(dimText(it))}</span></div>
        ${it._new ? '' : `<div class="as-did">#${esc(it.id)}</div>`}
      </div>
      <div class="as-dmeta as-dmeta-del">
        <div class="as-ddel-lbl">${esc(it.types.join(', ') || 'no type')}${it.comment ? ` — “${esc(it.comment)}”` : ''}</div>
        ${it._mcOffer ? (it._mcDup ? '' : `<button class="as-tbtn as-undo"${_mcChecking ? ' disabled data-tip="Checking for duplicates…"' : ' data-tip="Take this image in"'}>＋ take in</button>`) : '<button class="as-tbtn as-undo" data-tip="Keep this image">↺ keep</button>'}
      </div>
    </div>`;
    const types = ALL_TYPES.map(t => `<label><input type="checkbox" value="${esc(t)}"${it.types.includes(t) ? ' checked' : ''}> ${esc(t)}</label>`).join('');
    return `<div class="as-drow${it._new ? ' new' : ''}${it._pending ? ' pending' : ''}${it._sel ? ' sel' : ''}" data-id="${esc(it.id)}">
      <input type="checkbox" class="as-dsel" data-tip="Select"${it._sel ? ' checked' : ''}>
      <div class="as-dleft">
        <div class="as-dthumb"${uploadTip(it)}>${it._new ? '<span class="as-newban">NEW</span>' : ''}${thumbImg(it, 250)}${relBan(it)}${provBadge(it)}${rmOpenChip(it)}${it._pdf ? '<span class="as-pdfban" data-tip="A PDF: opens in a new tab">PDF</span>' : ''}</div>
        <div class="as-dcap"><span class="as-dim">${esc(dimText(it))}</span></div>
        ${it._new ? '' : `<div class="as-did">#${esc(it.id)}</div>`}
      </div>
      <div class="as-dmeta">
        <div class="as-dlbl">Types</div>
        <div class="as-dtypes">${types}</div>
        <input class="as-dcmt mmth-pin" data-mmth-key="art-station-comment" data-mmth-label="Comment" value="${esc(it.comment)}" placeholder="comment…" list="as-cmt-presets" spellcheck="false">
      </div>
    </div>`;
  }

  // ── interaction ───────────────────────────────────────────────────────────────
  function byId(id) { return MODEL.find(it => String(it.id) === String(id)); }
  function cardId(el) { const c = el.closest('.as-card, .as-drow'); return c ? c.dataset.id : null; }

  // Wire the comment controls. #234 split the footer (pencil on row 1, comment
  // on row 2 which only exists when there's a comment), so entering/leaving edit
  // re-renders — render() keeps the viewport put, so the page still doesn't jump.
  // focus a comment input with the caret at the END — re-rendering then plain .focus()
  // drops the cursor at position 0, which is jarring when editing an existing comment.
  const focusCmtEnd = inp => { if (!inp) return; inp.focus(); const n = inp.value.length; try { inp.setSelectionRange(n, n); } catch (e) {} };
  function wireComments() {
    root.querySelectorAll('.as-fsearch').forEach(b => b.onclick = e => { e.stopPropagation(); openImageSearchPop(b, byId(cardId(b))); });
    root.querySelectorAll('.as-fai').forEach(b => {
      b.onclick = e => { e.stopPropagation(); openAiScanPop(b, byId(cardId(b))); };
      b.oncontextmenu = e => {
        e.preventDefault(); e.stopPropagation();
        const last = AI_PROVIDERS.find(p => p.name === gmLoad('aiScanLast'));
        if (last) aiScan(byId(cardId(b)), last); else openAiScanPop(b, byId(cardId(b)));
      };
    });
    root.querySelectorAll('.as-pencil, .as-cmt-text').forEach(el => el.onclick = e => {
      e.stopPropagation(); const it = byId(cardId(el)); if (!it) return;
      it._editcmt = true; render();
      focusCmtEnd(root.querySelector(`.as-card[data-id="${CSS.escape(String(it.id))}"] .as-cmt`));
    });
    root.querySelectorAll('.as-cmt').forEach(inp => {
      inp.oninput = () => { const it = byId(cardId(inp)); if (it) { it.comment = inp.value; refreshStaged(); } };
      inp.onblur = () => { const it = byId(cardId(inp)); if (it) { it._editcmt = false; render(); } };
      // Enter saves and jumps to the NEXT card's comment (Escape just bails out).
      inp.onkeydown = e => {
        if (e.key === 'Escape') { e.preventDefault(); inp.blur(); return; }
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const it = byId(cardId(inp)); if (!it) return;
        it.comment = inp.value; it._editcmt = false;
        inp.onblur = null;   // we drive the transition — don't let the stale blur double-render
        const cards = [...root.querySelectorAll('.as-card:not(.del)')];
        const idx = cards.findIndex(c => c.dataset.id === String(it.id));
        const nextIt = (idx >= 0 && cards[idx + 1]) ? byId(cards[idx + 1].dataset.id) : null;
        if (nextIt) nextIt._editcmt = true;
        refreshStaged(); render();
        if (nextIt) focusCmtEnd(root.querySelector(`.as-card[data-id="${CSS.escape(String(nextIt.id))}"] .as-cmt`));
      };
    });
  }

  // #238 wire the detailed-view rows: thumbnail → lightbox, inline type checkboxes,
  // and the comment field — all editing the model in place (no re-render, no jump).
  function wireDetail() {
    root.querySelectorAll('.as-drow').forEach(row => {
      const it = byId(row.dataset.id); if (!it) return;
      const th = row.querySelector('.as-dthumb');
      if (th) {
        th.onclick = e => { if (e.target.closest('button')) return; if (it._pdf) window.open(it._img, '_blank', 'noopener'); else openLightbox(it.id); };
        const img = th.querySelector(':scope > img');   // #250 gallery img only — never the .as-prov favicon (see wire())
        if (img) {
          img.onerror = () => { const orig = !it._pdf ? (it._img || imgUrl(it.id)) : null; if (orig && img.getAttribute('src') !== orig) img.src = orig; else th.classList.add('na'); };
          if (img.complete && !img.naturalWidth && img.getAttribute('src')) img.onerror();
        }
      }
      row.querySelectorAll('.as-dtypes input').forEach(cb => cb.onchange = () => {
        it.types = ALL_TYPES.filter(t => row.querySelector(`.as-dtypes input[value="${CSS.escape(t)}"]`).checked);
        refreshStaged();
      });
      const cmt = row.querySelector('.as-dcmt');
      if (cmt) {
        cmt.oninput = () => { it.comment = cmt.value; refreshStaged(); };
        // Enter jumps to the NEXT row's comment (Escape bails) — matches the grid.
        // Detailed view edits in place, so just move focus (no re-render).
        cmt.onkeydown = e => {
          if (e.key === 'Escape') { e.preventDefault(); cmt.blur(); return; }
          if (e.key !== 'Enter') return;
          e.preventDefault();
          const rows = [...root.querySelectorAll('.as-drow:not(.del)')];
          const idx = rows.findIndex(r => r.dataset.id === String(it.id));
          const nc = (idx >= 0 && rows[idx + 1]) ? rows[idx + 1].querySelector('.as-dcmt') : null;
          if (nc) { nc.focus(); nc.select(); } else cmt.blur();
        };
      }
      // selection: the checkbox is the certain indicator; right-click also paints
      const sel = row.querySelector('.as-dsel');
      if (sel) sel.onchange = () => { it._sel = sel.checked; row.classList.toggle('sel', it._sel); syncSel(); };
      row.onmousedown = e => { if (e.button !== 2) return; e.preventDefault(); _paint = { value: !it._sel, cards: [] }; paintCard(row); };
    });
  }

  // move the thumbnail size one preset (dir +1 bigger / -1 smaller), update the live
  // CSS var + S/M/L/XL buttons, and persist/re-fit once changes settle. Shared by the size
  // buttons' wheel and the right-click+wheel gallery shortcut (#259).
  let _szT = null, _szWheel = false;
  function szWheelEnd(e) {   // the pointer left the size buttons: their tooltip may show again
    if (e.target.closest && e.target.closest('.as-size')) return;
    document.removeEventListener('mousemove', szWheelEnd, true); _szWheel = false;
    const el = root.querySelector('.as-size'); if (el) el.setAttribute('data-tip', SIZE_TIP);
  }
  function setTile(px) {
    SETTINGS.tile = px;
    const cur = tileIdx();
    root.querySelectorAll('.as-size button').forEach((b, i) => b.classList.toggle('on', i === cur));
    document.documentElement.style.setProperty('--as-tile', px + 'px'); fitTypePills(); fitFooters();
    asLog.debug(`size: tile ${px}px (nearest ${TILE_SIZES[cur][0]})`);
  }
  // wheel = fine control (25px notches); a click jumps to a preset
  function resizeTile(dir) {
    setTile(Math.max(120, Math.min(340, SETTINGS.tile + (dir > 0 ? 25 : -25))));   // #259 bigger step → less scrolling
    clearTimeout(_szT); _szT = setTimeout(() => { save(); render(); }, 250);   // persist + re-fit once scrolling settles
  }
  function wire() {
    const sizeEl = root.querySelector('.as-size');
    sizeEl.querySelectorAll('button').forEach((b, i) => b.onclick = () => { setTile(TILE_SIZES[i][1]); save(); render(); });
    // scroll the wheel over the buttons to resize
    // The tooltip hides while the wheel turns and stays hidden until the pointer leaves:
    // the settle-render rebuilds the buttons, so a fresh one would show it again.
    sizeEl.onwheel = e => {
      e.preventDefault(); e.stopPropagation();   // stopProp: don't also trigger the RMB+wheel root handler (#259)
      if (!_szWheel) { _szWheel = true; document.addEventListener('mousemove', szWheelEnd, true); }
      sizeEl.removeAttribute('data-tip'); mbuTipHide(true);
      resizeTile(e.deltaY < 0 ? 1 : -1);
    };
    // (a rebuilt element under a still pointer isn't :hover yet, and gets no mouseleave, so
    // the first move outside the buttons is what ends it)
    if (_szWheel) sizeEl.removeAttribute('data-tip');
    const view = root.querySelector('.as-view'); if (view) view.onclick = e => { e.stopPropagation(); openViewPop(view); };
    const dw = root.querySelector('.as-dragwarn'); if (dw) dw.onclick = () => { SETTINGS.detailed = false; if (_grp) { GV.by = 'release'; gvRender(); } else SETTINGS.group = false; SETTINGS.sort = 'type'; save(); render(); };
    root.querySelector('.as-add').onclick = toggleDropZone;
    const mh = root.querySelector('.as-mh'); if (mh) mh.onclick = openMHCovers;
    const upb = root.querySelector('.as-up'); if (upb) upb.onclick = () => _upBusy ? upStop() : upScan();   // #972
    const src = root.querySelector('.as-src');
    if (src && (!_grp || GV.view === 'one')) {   // a release set's adds from sources in One (its buttons are hidden in All)
      src.onclick = e => { e.stopPropagation(); openSourcePop(src); };
      // #558: right-click imports from every source at once, skipping the popover
      // — the common case ("I almost always use import all"). preventDefault so
      // the browser's own context menu doesn't cover the sourcing slots it starts.
      src.oncontextmenu = e => { e.preventDefault(); e.stopPropagation(); sourceAllFromButton(src); };
      // #667: middle click imports from all, then keeps only the best cover (see sourceBestFromButton)
      src.onmousedown = e => { if (e.button === 1) e.preventDefault(); };   // no autoscroll cursor
      src.onauxclick = e => { if (e.button !== 1) return; e.preventDefault(); e.stopPropagation(); sourceBestFromButton(src); };
      refreshSrcCount();   // show how many import sources are available on the button: "URL (3)"
    }
    const mhIc = root.querySelector('.as-mh-ic'); if (mhIc) mhIc.onerror = () => mhIc.replaceWith(document.createTextNode('🔍'));
    root.querySelectorAll('.as-prov img').forEach(img => img.onerror = () => { const s = img.closest('.as-prov'); if (s) s.style.display = 'none'; });   // #249 hide a missing provider favicon
    root.querySelectorAll('.as-prov').forEach(p => p.onclick = e => { const it = byId(cardId(p)); if (!it?._provUrl) return; e.stopPropagation(); copyProvUrl(it); });   // the source icon copies its image link
    // #503 (majkinetor, live: a plain left click "immediately entered edit" —
    // same as right-click, un-distinguishable in his own log): `onclick`
    // always calls its handler with the click Event as the first argument.
    // Assigning `enterEdit` directly meant every left click invoked
    // `enterEdit(clickEvent)` — and a MouseEvent object is truthy, so
    // `if (immediate)` read true on EVERY click, not just the real
    // right-click path below. A destructive "Remove Front" batch nearly
    // auto-committed on a routine click. Wrapping strips the event so a
    // left click genuinely calls enterEdit() with no argument (falsy).
    const commit = root.querySelector('.as-commit'); if (commit && !commit.disabled) { commit.onclick = () => enterEdit(); commit.oncontextmenu = e => { e.preventDefault(); enterEdit(true); }; }   // #493: right-click — skip the review dialog

    // #784: a store image taken in goes last, to be dragged into place from there; the best front goes in typed Front
    const takeIn = xs => {
      xs = xs.filter(it => !it._mcDup); if (_mcChecking || !xs.length) return;
      xs.forEach(it => { it._del = false; if (it === _mcBest && !(it.types || []).includes('Front')) it.types = ['Front'].concat(it.types || []); });
      const seq = MODEL.filter(x => !xs.includes(x)).sort((a, b) => a.order - b.order).concat(xs); seq.forEach((x, i) => x.order = i);
    };
    root.querySelectorAll('.as-undo').forEach(b => b.onclick = e => {
      e.stopPropagation(); const it = byId(cardId(e.target)); if (!it) return;
      if (it._mcOffer) takeIn([it]); else it._del = false;
      render();
    });
    root.querySelectorAll('.as-more-all').forEach(b => b.onclick = e => {
      e.stopPropagation();
      // the shared row's: the images of the stores that give one each
      const per = new Map(); MODEL.forEach(it => { if (it._del && it._mcOffer) { const p = it._provider || 'Other'; per.set(p, (per.get(p) || 0) + 1); } });
      const xs = MODEL.filter(it => it._del && it._mcOffer && !it._mcDup && (b.dataset.one ? per.get(it._provider || 'Other') === 1 : (it._provider || 'Other') === b.dataset.prov)).sort((a, c) => a.order - c.order);
      takeIn(xs);
      asLog.info(`Mission Control: took in every ${b.dataset.one ? "store's one" : b.dataset.prov} image (${xs.length})`);
      render();
    });
    // #787: the hover ✕ marks one cover for removal; it goes under the gallery, where ↺ keep brings it back
    root.querySelectorAll('.as-rmone').forEach(b => b.onclick = e => {
      e.stopPropagation(); const it = byId(cardId(b)); if (!it || it._rmOpen) return;
      it._del = true; it._sel = false;
      asLog.info(`Marked ${it._new ? 'the new' : '#' + it.id} ${(it.types && it.types[0]) || ITEM} for removal`);
      render();
    });
    root.querySelectorAll('.as-only').forEach(b => b.onclick = e => { e.stopPropagation(); keepOnly(byId(cardId(b))); });
    wireComments();
    wireDetail();

    const dz = root.querySelector('.as-dropzone');
    if (dz) {
      dz.onclick = e => (e.shiftKey ? pickFolder : pickFiles)();   // #359: Shift-click browses a folder
      dz.ondragover = e => { e.preventDefault(); dz.classList.add('over'); };
      dz.ondragleave = () => dz.classList.remove('over');
      dz.ondrop = async e => { e.preventDefault(); dz.classList.remove('over'); await addFromDrop(e.dataTransfer); };
    }

    // type pill → popover
    root.querySelectorAll('.as-type').forEach(ch => ch.onclick = e => { e.stopPropagation(); openTypePop(ch); });
    // click the THUMB (not just the <img>, which is display:none on a not-yet-propagated
    // cover) → lightbox; PDFs open in a new tab. right-click card → toggle selection
    root.querySelectorAll('.as-thumb').forEach(th => {
      th.onclick = e => { if (e.target.closest('button') || _lpSwallow) return; const it = byId(cardId(e.target)); if (!it) return; if (it._pdf) window.open(it._img, '_blank', 'noopener'); else openLightbox(it.id); };
      // #250 (vzell) only wire the GALLERY image, which is a direct child of the thumb.
      // A new cover's gallery <img> isn't here yet (it's an .as-imghost placeholder until
      // hydrateImgs runs), and the only <img> present is the provider-badge favicon nested
      // in .as-prov — a plain querySelector('img') grabbed THAT, so a 404 favicon fired
      // this onerror and added .na, whose CSS hid the real JPEG. `:scope > img` never
      // matches the badge; new covers are left to hydrateImgs, which owns their onerror.
      const img = th.querySelector(':scope > img'); if (!img) return;
      // A freshly-added cover has its original uploaded but the CAA thumbnails
      // (250/500) aren't generated yet — so the thumb URL 404s and native MB
      // shows a placeholder. We can do better: fall back to the full original
      // (the same URL the lightbox uses), so the image shows in the gallery.
      // Only show the "not on CAA" placeholder if the original 404s too. PDFs
      // can't render as <img>, so they keep the placeholder.
      img.onerror = () => {
        const it = byId(cardId(img));
        const orig = it && !it._pdf ? (it._img || imgUrl(it.id)) : null;
        if (orig && img.getAttribute('src') !== orig) img.src = orig;
        else { th.classList.add('na'); if (_grp && it && !it._new) { th.classList.add('as-gone'); it._gone = true; } }
      };
      if (img.complete && !img.naturalWidth && img.getAttribute('src')) img.onerror();
    });
    // right-button paint-select IN PLACE — no render(), so the page never jumps.
    // down toggles the start card; holding right + moving paints the same state on hovered cards.
    root.querySelectorAll('.as-card').forEach(c => {
      c.onmousedown = e => {
        if (e.button !== 2 || noSel(c)) return;
        e.preventDefault(); const it = byId(c.dataset.id); if (!it) return;
        _paint = { value: !it._sel, cards: [] }; paintCard(c);
      };
      wireCardTouch(c);   // #251 long-press to select, drag-handle to reorder (mobile)
    });
    wireSel();
    wireDrag();
    markCursor();
  }
  function wireSel() {
    const q = s => root.querySelector(s);
    q('.as-selall') && (q('.as-selall').onclick = () => { selectable().forEach(it => it._sel = true); root.querySelectorAll('.as-card:not(.del), .as-drow').forEach(c => c.classList.add('sel')); root.querySelectorAll('.as-dsel').forEach(cb => cb.checked = true); syncSel(); });
    q('.as-selclr') && (q('.as-selclr').onclick = () => clearSel());
    q('.as-selback') && (q('.as-selback').onclick = () => clearSel());
    q('.as-selmore') && (q('.as-selmore').onclick = e => { e.stopPropagation(); openSelMore(e.currentTarget); });
    q('.as-bk-keep') && (q('.as-bk-keep').onclick = () => { let n = 0; MODEL.forEach(it => { if (it._sel && it._del && !it._mcOffer) { it._del = false; it._sel = false; n++; } }); asLog.info(`Batch: kept ${n} ${n === 1 ? ITEM : ITEMS} marked for removal`); render(); });   // #787
    q('.as-bk-rm')  && (q('.as-bk-rm').onclick  = () => { let n = 0; MODEL.forEach(it => { if (it._sel && !it._del && !it._rmOpen) { it._del = true; it._sel = false; n++; } }); asLog.info(`Batch: marked ${n} ${n === 1 ? ITEM : ITEMS} for removal`); render(); });
    q('.as-bk-dl')  && (q('.as-bk-dl').onclick  = async e => {
      if (_zipProg) return;
      const sel = MODEL.filter(it => it._sel && !it._del && !it._sourcing); if (!sel.length) return;   // include NEW covers (download their local blob)
      if (sel.length === 1) { dlOne(sel[0]); maybeClearSel(); return; }   // single → save the image directly
      // the label shows even in compact mode; it is looked up on every step, as a redraw replaces the button
      const prog = (d, t) => { _zipProg = `Zipping ${d}/${t}…`; const b = root.querySelector('.as-bk-dl'), lbl = b && b.querySelector('.mbu-bt');
        if (b) b.disabled = true; if (lbl) { lbl.textContent = _zipProg; lbl.style.display = 'inline'; } };
      prog(0, sel.length);
      try { await dlZip(sel, prog); } finally { _zipProg = ''; syncSel(); }   // multiple → one .zip (#240)
      maybeClearSel();   // #277
    });
    q('.as-bk-type') && (q('.as-bk-type').onclick = e => { e.stopPropagation(); openBulkTypePop(q('.as-bk-type')); });
    q('.as-bk-cmt') && (q('.as-bk-cmt').onclick = e => { e.stopPropagation(); openBulkCommentPop(q('.as-bk-cmt')); });
    q('.as-bk-report') && (q('.as-bk-report').onclick = e => { e.stopPropagation(); openReport(); });
  }
  // right-button paint selection (held + move)
  let _paint = null;
  // a card that takes no selection: the stores' images left out (#787: a cover marked for removal takes one, to be kept)
  const noSel = c => c.classList.contains('del') && !c.classList.contains('rm');
  function paintCard(c) {
    if (!c || !_paint || noSel(c)) return;
    const it = byId(c.dataset.id); if (!it || it._sel === _paint.value) return;
    it._sel = _paint.value; c.classList.toggle('sel', it._sel);
    const cb = c.querySelector('.as-dsel'); if (cb) cb.checked = it._sel;   // keep the row checkbox in sync
    _paint.cards.push(c);
    syncSel();
  }
  // #259 the right-click+wheel resize shares the RMB-down with paint-select; if the user
  // wheels, the gesture was a resize, so undo any cards toggled on the way in.
  function cancelPaint() {
    if (!_paint) return;
    const prev = !_paint.value;
    for (const c of _paint.cards) { const it = byId(c.dataset.id); if (!it) continue; it._sel = prev; c.classList.toggle('sel', it._sel); const cb = c.querySelector('.as-dsel'); if (cb) cb.checked = it._sel; }
    _paint = null; syncSel();
  }
  document.addEventListener('mousemove', e => {
    if (!_paint || !e.buttons) return;   // e.buttons falls to 0 if the button was released off-window
    const c = e.target.closest && e.target.closest('.as-card, .as-drow');
    if (c && root.contains(c)) paintCard(c);
  });
  document.addEventListener('mouseup', e => { _paint = null; if (e.button === 2) _rmb = false; });
  // #259 hold the right mouse button and scroll the wheel anywhere in the gallery to set
  // thumbnail size. RMB is also paint-select, so a wheel cancels the in-flight select.
  let _rmb = false;
  root.addEventListener('mousedown', e => { if (e.button === 2) _rmb = true; });
  window.addEventListener('blur', () => { _rmb = false; });
  root.addEventListener('wheel', e => {
    if (!_rmb) return;
    e.preventDefault();              // don't scroll the page while resizing
    cancelPaint();                   // the RMB-down was the start of a resize, not a select
    resizeTile(e.deltaY < 0 ? 1 : -1);
  }, { passive: false });

  // ── #251 touch support: long-press to select, long-press-then-drag to reorder ───
  // A tap opens the viewer; _lpSwallow eats the click synthesised after a long-press
  // so it doesn't ALSO open the viewer.
  let _lpSwallow = false;
  const swallowTap = () => { _lpSwallow = true; setTimeout(() => { _lpSwallow = false; }, 450); };
  function toggleSel(c) {
    const it = byId(c.dataset.id); if (!it || (it._del && it._mcOffer)) return;
    it._sel = !it._sel; c.classList.toggle('sel', it._sel);
    const cb = c.querySelector('.as-dsel'); if (cb) cb.checked = it._sel;
    syncSel();
  }
  let _tdrag = null;   // active touch reorder: { block, ghost, tgt }
  function wireCardTouch(c) {
    if (c.classList.contains('del')) return;
    let timer = null, start = null, engaged = false, moved = false;
    c.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0]; start = { x: t.clientX, y: t.clientY }; engaged = false; moved = false;
      timer = setTimeout(() => {
        engaged = true; try { navigator.vibrate && navigator.vibrate(15); } catch (x) {}
        const it = byId(c.dataset.id);
        if (canReorder() && it && !it._del) startTouchDrag(c, it, start);   // pick up to reorder
        else toggleSel(c);                                                  // otherwise select
      }, 420);
    }, { passive: true });
    c.addEventListener('touchmove', e => {
      if (!start) return;
      const t = e.touches[0], far = Math.hypot(t.clientX - start.x, t.clientY - start.y) > 12;
      if (!engaged) { if (far) { clearTimeout(timer); timer = null; start = null; } return; }   // pre-engage move = page scroll
      e.preventDefault(); moved = true;
      if (_tdrag) moveTouchDrag(t);
    }, { passive: false });
    c.addEventListener('touchend', e => {
      clearTimeout(timer); timer = null;
      if (_tdrag) { e.preventDefault(); const dropped = endTouchDrag(); if (!dropped && !moved) toggleSel(c); swallowTap(); start = null; return; }
      if (engaged) { e.preventDefault(); swallowTap(); }   // long-press select already done
      start = null;
    }, { passive: false });
    c.addEventListener('touchcancel', () => { clearTimeout(timer); timer = null; if (_tdrag) endTouchDrag(); start = null; });
  }
  function startTouchDrag(c, it, start) {
    _drag = it; const block = dragBlock(); block.forEach(g => cardEl(g)?.classList.add('as-dragging'));
    const r = c.getBoundingClientRect();
    const ghost = c.cloneNode(true); ghost.className = 'as-card as-ghost';
    ghost.style.cssText = `position:fixed;left:0;top:0;width:${r.width}px;z-index:100050;pointer-events:none;opacity:.92;transform:translate(${r.left}px,${r.top}px) scale(1.04);box-shadow:0 10px 30px rgba(0,0,0,.4)`;
    document.body.appendChild(ghost);
    _tdrag = { block, ghost, off: { x: start.x - r.left, y: start.y - r.top }, tgt: null };
  }
  function moveTouchDrag(t) {
    const g = _tdrag.ghost; g.style.transform = `translate(${t.clientX - _tdrag.off.x}px,${t.clientY - _tdrag.off.y}px) scale(1.04)`;
    g.style.visibility = 'hidden'; const under = document.elementFromPoint(t.clientX, t.clientY); g.style.visibility = '';
    const card = under && under.closest && under.closest('.as-card[draggable="true"]');
    root.querySelectorAll('.as-drop').forEach(c => c.classList.remove('as-drop'));
    const tgt = card && byId(card.dataset.id);
    _tdrag.tgt = (tgt && !_tdrag.block.includes(tgt)) ? tgt : null;
    if (_tdrag.tgt) card.classList.add('as-drop');
  }
  function endTouchDrag() {
    const { block, ghost, tgt } = _tdrag; _tdrag = null;
    ghost.remove();
    root.querySelectorAll('.as-dragging').forEach(c => c.classList.remove('as-dragging'));
    root.querySelectorAll('.as-drop').forEach(c => c.classList.remove('as-drop'));
    _drag = null;
    if (tgt) { reorder(block, tgt); render(); return true; }
    return false;
  }
  window.addEventListener('resize', () => { if (root.isConnected) fitToolbar(); });
  // right-click is our selection gesture across the gallery — suppress the native menu there
  // (not in a text field, which keeps the browser's menu for spell check and paste, #967)
  document.addEventListener('contextmenu', e => { if (root.contains(e.target) && !(e.target.closest && e.target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'))) e.preventDefault(); });

  // refresh just the toolbar's selection cluster in place — no grid reflow, so
  // right-click paint-select never makes the page jump.
  function syncSel() {
    const box = root.querySelector('.as-selbox');
    if (box) { box.innerHTML = selBox(); const tb = box.closest('.as-bar'); if (tb) tb.classList.toggle('as-hassel', anySel()); wireSel(); fitToolbar(); }
  }
  // drop the whole selection (model flags + on-screen cards/checkboxes + toolbar).
  function clearSel() {
    MODEL.forEach(it => it._sel = false);
    root.querySelectorAll('.as-card.sel, .as-drow.sel').forEach(c => c.classList.remove('sel'));
    root.querySelectorAll('.as-dsel').forEach(cb => cb.checked = false);
    syncSel();
  }
  // #277: after a batch op (type / comment / download / report), drop the
  // selection — on by default, opt-out in the gear panel.
  const maybeClearSel = () => { if (SETTINGS.clearSelAfterOp) clearSel(); };
  function refreshStaged() {
    const n = opsCount(); const c = root.querySelector('.as-commit');
    if (c) { c.innerHTML = commitInner(n); c.disabled = !n; if (!c.disabled) { c.onclick = () => enterEdit(); c.oncontextmenu = e => { e.preventDefault(); enterEdit(true); }; } fitToolbar(); }   // #493 (#503: onclick must not pass the click Event through as `immediate`)
  }
  // #234: when the toolbar's real items + gaps can't fit one row (the flex
  // spacers would have to collapse and it'd wrap), collapse the labelled buttons
  // to icon-only — the icons + tooltips carry the meaning. Measured by summing
  // widths (the flex:1 spacers defeat scrollWidth/offsetTop-based detection).
  function fitToolbar() {
    const bar = root.querySelector('.as-bar'); if (!bar) return;
    // #563: the shared collapse. Art Station's own measurement was the reference,
    // so this is the same arithmetic, now named once for every script.
    mbuFitToolbar(bar, { spacer: '.as-sp' });
  }
  // the count shown on "Enter edit (N)" = the number of real MB edits we'll submit
  // (buildPlan merges a cover's type+comment change into one edit), so it matches
  // the panel's operation list exactly. #234
  const opsCount = () => buildPlan().length;
  // #234: the "View ▾" dropdown — Sort options + Group toggle, moved off the
  // main toolbar to free its center for the selection controls.
  // a phone's selection bar: the cluster's rarer actions sit in its ⋯ menu
  function openSelMore(btn) {
    document.querySelectorAll('.as-pop').forEach(p => p.remove());
    const pop = document.createElement('div'); pop.className = 'as-pop as-more-pop';
    pop.innerHTML = (root.querySelector('.as-bk-report') ? '<button data-a="rep" class="as-more-rep">Report</button>' : '') + '<button data-a="all">Select all</button><button data-a="inv">Invert selection</button><button data-a="clr">Clear selection</button>';
    document.body.appendChild(pop);
    placePop(pop, btn.getBoundingClientRect());
    const close = () => { pop.remove(); document.removeEventListener('mousedown', off); };
    const off = e => { if (!pop.contains(e.target) && e.target !== btn) close(); };
    pop.onclick = e => {
      const a = e.target.closest('button') && e.target.dataset.a; if (!a) return;
      close();
      if (a === 'clr') return clearSel();
      if (a === 'rep') { const r = root.querySelector('.as-bk-report'); if (r) r.click(); return; }
      selectable().forEach(it => it._sel = a === 'all' ? true : !it._sel);
      asLog.debug('Selection: ' + (a === 'all' ? 'select all' : 'invert'));
      render();
    };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
  }
  function openViewPop(btn) {
    document.querySelectorAll('.as-pop').forEach(p => p.remove());
    const pop = document.createElement('div'); pop.className = 'as-pop as-view-pop';
    const sorts = [['type', 'Position'], ['bytype', 'Type'], ['dim', 'Dimensions'], ['newest', 'Newest']];
    const vmode = SETTINGS.detailed ? 'detailed' : SETTINGS.group && !_grp ? 'group' : 'grid';   // a release group's groups above, by its own buttons
    pop.innerHTML = `<div class="as-pop-h">Sort</div>`
      + sorts.map(([v, l]) => `<label><input type="radio" name="as-vsort" value="${v}"${SETTINGS.sort === v ? ' checked' : ''}> ${l}${v === 'type' ? ' <span class="as-pop-note">(needed to drag-reorder)</span>' : ''}</label>`).join('')
      + `<div class="as-pop-h">View</div>`
      + [['grid', 'Grid', ''], ['detailed', 'Detailed view', '(list + all types &amp; comment)'], ['group', 'Group by type', '(view-only)']]
          .filter(v => !_grp || v[0] !== 'group').map(([v, l, note]) => `<label><input type="radio" name="as-vmode" value="${v}"${vmode === v ? ' checked' : ''}> ${l}${note ? ` <span class="as-pop-note">${note}</span>` : ''}</label>`).join('');
    document.body.appendChild(pop);
    placePop(pop, btn.getBoundingClientRect());
    pop.querySelectorAll('input[name="as-vsort"]').forEach(r => r.onchange = () => { SETTINGS.sort = r.value; save(); render(); });
    // #234: the view modes are mutually exclusive — Grid / Detailed / Group.
    pop.querySelectorAll('input[name="as-vmode"]').forEach(r => r.onchange = () => {
      SETTINGS.detailed = r.value === 'detailed'; if (!_grp) SETTINGS.group = r.value === 'group';
      save(); render();
    });
    const off = e => { if (!pop.contains(e.target) && e.target !== btn) { pop.remove(); document.removeEventListener('mousedown', off); } };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
  }

  // position a popover next to an anchor, flipping up / clamping so it stays on-screen
  function placePop(pop, r) {
    // a phone: MusicBrainz's page is wider than the screen, so keep to the visual viewport
    const vv = window.visualViewport, ph = pop.offsetHeight, pw = pop.offsetWidth, vh = innerHeight, vw = vv ? Math.min(innerWidth, vv.offsetLeft + vv.width) : innerWidth, M = 8;
    let top = r.bottom + 3;
    if (top + ph > vh - M && r.top - ph - 3 >= M) top = r.top - ph - 3;   // flip above the anchor
    top = Math.max(M, Math.min(top, vh - ph - M));
    let left = Math.max(M, Math.min(r.left, vw - pw - M));
    pop.style.top = (top + scrollY) + 'px';
    pop.style.left = (left + scrollX) + 'px';
  }

  function openTypePop(chip) {
    const it = byId(cardId(chip)); if (!it) return;
    openTypePopFor(it, chip, () => render());
  }
  // shared single-cover type picker — anchored to `anchor`, mutating `it.types`,
  // calling `onChange` after each toggle. Used by the grid pills AND the lightbox.
  function openTypePopFor(it, anchor, onChange) {
    document.querySelectorAll('.as-pop').forEach(p => p.remove());
    const pop = document.createElement('div'); pop.className = 'as-pop';
    pop.innerHTML = `<div class="as-type-grid">${ALL_TYPES.map(t => `<label data-tip="Right-click: set only this type"><input type="checkbox" value="${esc(t)}"${it.types.includes(t)?' checked':''}> ${esc(t)}</label>`).join('')}</div>`;
    document.body.appendChild(pop);
    placePop(pop, anchor.getBoundingClientRect());
    const close = () => { pop.remove(); document.removeEventListener('mousedown', off); _popJustClosed = true; setTimeout(() => { _popJustClosed = false; }, 0); };
    pop.querySelectorAll('input').forEach(cb => cb.onchange = () => {
      it.types = ALL_TYPES.filter(t => pop.querySelector(`input[value="${CSS.escape(t)}"]`).checked);
      onChange && onChange();
    });
    // right-click a type → set ONLY that type and close (quick single-type set)
    pop.querySelectorAll('.as-type-grid label').forEach(lab => lab.oncontextmenu = e => {
      e.preventDefault(); e.stopPropagation();
      it.types = [lab.querySelector('input').value];
      onChange && onChange(); close();
    });
    const off = e => { if (!pop.contains(e.target)) close(); };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
    return pop;
  }
  let _popJustClosed = false;   // bridges the mousedown-dismiss → click gap so a pop dismissal doesn't also close the lightbox

  let _drag = null;
  // the block being dragged: the whole selection if the grabbed card is selected, else just it
  const dragBlock = () => (_drag && _drag._sel) ? MODEL.filter(it => it._sel && !it._del && (!_grp || it._rel === _drag._rel)).sort((a, b) => a.order - b.order) : (_drag ? [_drag] : []);
  function wireDrag() {
    root.querySelectorAll('.as-card[draggable="true"]').forEach(card => {
      card.ondragstart = e => { _drag = byId(card.dataset.id); dragBlock().forEach(g => cardEl(g)?.classList.add('as-dragging')); e.dataTransfer.effectAllowed = 'move'; };
      card.ondragend = () => { root.querySelectorAll('.as-dragging').forEach(c => c.classList.remove('as-dragging')); _drag = null; root.querySelectorAll('.as-drop').forEach(c => c.classList.remove('as-drop')); };
      card.ondragover = e => {
        const tgt = byId(card.dataset.id);
        if (!_drag || dragBlock().includes(tgt)) return;   // not onto a member of the moving block
        if (_grp && tgt && tgt._rel !== _drag._rel) return;   // a release group's: only within the release
        e.preventDefault(); root.querySelectorAll('.as-drop').forEach(c => c.classList.remove('as-drop')); card.classList.add('as-drop');
      };
      card.ondrop = e => {
        e.preventDefault(); const tgt = byId(card.dataset.id); const block = dragBlock();
        if (!_drag || !tgt || block.includes(tgt)) return;
        reorder(block, tgt); render();
      };
    });
  }
  const cardEl = it => root.querySelector(`.as-card[data-id="${CSS.escape(String(it.id))}"]`);
  function reorder(block, tgt) {
    // move the block (one card, or the whole selection) next to tgt, preserving the
    // block's relative order. Drop on the side you came from: forward → after tgt.
    if (_grp && block.some(b => b._rel !== tgt._rel)) return;   // a release group's: only within one release
    const seq = MODEL.filter(it => !it._del).slice().sort((a, b) => a.order - b.order);
    const set = new Set(block);
    const fromFirst = Math.min(...block.map(b => seq.indexOf(b)));
    const forward = fromFirst < seq.indexOf(tgt);
    const rest = seq.filter(it => !set.has(it));
    const to = rest.indexOf(tgt) + (forward ? 1 : 0);
    rest.splice(to, 0, ...block);
    rest.forEach((it, i) => it.order = i);
  }

  // ── actions ───────────────────────────────────────────────────────────────────
  // #244 a download name that round-trips the type back via #243:
  //   "<NN> <type1>,<type2> <comment>.<ext>"  — types lowercased, "/" → "_",
  //   no type → "none". e.g. "09 front,sticker Front cover with the sticker.jpg"
  function downloadName(it, pos, ext, pad = 2) {
    const nn = String(pos).padStart(pad, '0');
    const types = (it.types && it.types.length) ? it.types.map(t => t.toLowerCase().replace(/[\\/]/g, '_')).join(',') : 'none';
    const comment = (it.comment || '').trim().slice(0, 100);
    const base = (nn + ' ' + types + (comment ? ' ' + comment : '')).replace(/[<>:"|?*]/g, '_').replace(/[\\/]/g, '_').replace(/\s+/g, ' ').trim();
    return `${base}.${ext}`;
  }
  // download URL + extension for a cover — NEW covers use their local blob, not a CAA URL
  const dlUrl = it => it._new ? it._file : (it._img || imgUrl(it.id));
  function dlExt(it) {
    if (it._new) { const n = (it._fileObj && it._fileObj.name) || ''; const m = n.match(/\.([a-z0-9]+)$/i); return (m ? m[1] : ((it._fileObj && it._fileObj.type || '').split('/')[1] || 'jpg')).toLowerCase().replace('jpeg', 'jpg'); }
    return ((it._img || imgUrl(it.id)).match(/\.(jpg|jpeg|png|gif|pdf|webp)(?:$|\?)/i) || ['', 'jpg'])[1].toLowerCase();
  }
  async function dlOne(it, size) {
    const orig = !size || size === 'original' || it._new;   // new covers only have their local blob
    const url = orig ? dlUrl(it) : thumb(it.id, size), ext = dlExt(it);
    let name = downloadName(it, it.order + 1, ext);
    if (!orig) name = name.replace(/\.(\w+)$/, ` ${size}.$1`);   // note the thumbnail size
    try {
      // cross-origin <a download> is ignored by browsers — fetch the blob (CAA
      // sends CORS) and download via a same-origin object URL so it actually saves
      const blob = await mbnLog(url).then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); });
      const obj = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = obj; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(obj), 8000);
      asLog.ok(`Download: saved ${name}`);
    } catch (e) { logErr(`Download: ${name} (opened in a tab instead)`, e); window.open(url, '_blank'); }   // fallback: just open it
  }
  // #240: multiple selected covers → one ZIP. Triggering N separate downloads
  // from timeouts trips the browser's "downloading multiple files" block (only the
  // first saves); a single zip download sidesteps it entirely.
  function crc32(bytes) {
    let t = crc32._t;
    if (!t) { t = crc32._t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } }
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) crc = (crc >>> 8) ^ t[(crc ^ bytes[i]) & 0xFF];
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  // store-only ZIP record builders (no compression — covers are already JPEG/PNG)
  const _zdv = (len, fill) => { const a = new Uint8Array(len); fill(new DataView(a.buffer)); return a; };
  const zipLocal   = (crc, size, nameLen) => _zdv(30, v => { v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint32(14, crc, true); v.setUint32(18, size, true); v.setUint32(22, size, true); v.setUint16(26, nameLen, true); });
  const zipCentral = (crc, size, nameLen, off) => _zdv(46, v => { v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); v.setUint16(6, 20, true); v.setUint32(16, crc, true); v.setUint32(20, size, true); v.setUint32(24, size, true); v.setUint16(28, nameLen, true); v.setUint32(42, off, true); });
  const zipEOCD    = (count, cdSize, cdOff) => _zdv(22, v => { v.setUint32(0, 0x06054b50, true); v.setUint16(8, count, true); v.setUint16(10, count, true); v.setUint32(12, cdSize, true); v.setUint32(16, cdOff, true); });
  function makeZip(files) {
    const enc = new TextEncoder(); const parts = [], central = []; let offset = 0;
    for (const f of files) { const name = enc.encode(f.name), crc = crc32(f.data), size = f.data.length;
      parts.push(zipLocal(crc, size, name.length), name, f.data);
      central.push(zipCentral(crc, size, name.length, offset), name); offset += 30 + name.length + size; }
    const cdSize = central.reduce((s, c) => s + c.length, 0);
    return new Blob([...parts, ...central, zipEOCD(files.length, cdSize, offset)], { type: 'application/zip' });
  }
  // member names, disambiguating same-type covers (front.jpg, booklet.jpg, booklet-2.jpg …)
  function zipNames(sel) {
    const used = new Set();
    const pad = Math.max(2, String(Math.max(0, ...sel.map(it => it.order + 1))).length);
    return sel.map(it => {
      const url = dlUrl(it), ext = dlExt(it);
      let name = downloadName(it, it.order + 1, ext, pad);   // #244 "NN types comment.ext"
      const b = name.replace(/\.[^.]+$/, ''); let n = 2;
      while (used.has(name.toLowerCase())) name = `${b} (${n++}).${ext}`;
      used.add(name.toLowerCase());
      return { url, name, it };
    });
  }
  // #274: covers (esp. big ones from coverartarchive.org → archive.org) fail
  // intermittently — a transient 5xx / network hiccup / slow large transfer.
  // Without a retry those covers were silently dropped from the archive. Retry
  // with backoff, and abort a stalled attempt so it retries instead of hanging.
  const DL_STALL_MS = 30000;   // a cover download is given up after this long with no new bytes
  // read a Response body chunk by chunk, calling arm() on every chunk (resets the stall timer)
  async function readBodyArmed(r, arm) {
    const rd = r.body && r.body.getReader ? r.body.getReader() : null;
    if (!rd) return new Uint8Array(await r.arrayBuffer());
    const len = +r.headers.get('content-length') || 0;
    let buf = new Uint8Array(len || 1 << 20), n = 0;
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      arm();
      if (n + value.length > buf.length) { const b = new Uint8Array(Math.max(buf.length * 2, n + value.length)); b.set(buf.subarray(0, n)); buf = b; }
      buf.set(value, n); n += value.length;
    }
    return n === buf.length ? buf : buf.slice(0, n);
  }
  async function fetchBytes(url, attempts = 4) {
    let lastErr;
    for (let i = 0; i < attempts; i++) {
      const ctrl = new AbortController();
      // Give up only when the download STALLS (no bytes for DL_STALL_MS), never on total
      // time: a 30 MB original from a slow archive.org node legitimately takes minutes, and
      // a fixed 2-minute cap threw that progress away and started the file again from zero.
      let timer = 0; const arm = () => { clearTimeout(timer); timer = setTimeout(() => ctrl.abort(), DL_STALL_MS); };
      arm();
      try {
        const r = await mbnLog(url, { cache: 'no-store', signal: ctrl.signal });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const data = await readBodyArmed(r, arm);
        clearTimeout(timer);
        return data;
      } catch (e) { clearTimeout(timer); lastErr = e; }
      // #274: plain fetch() is CORS-bound — a PDF booklet on archive.org carries
      // no Access-Control-Allow-Origin, so fetch() ALWAYS fails it even though the
      // browser views it fine. GM_xmlhttpRequest is not CORS-bound; use it as the
      // fallback (it also recovers transient image failures).
      try {
        const blob = await gmFetch(url);
        if (blob) return new Uint8Array(await blob.arrayBuffer());
      } catch (e) { lastErr = e; }
      if (i < attempts - 1) await new Promise(res => setTimeout(res, 800 * (i + 1)));
    }
    throw lastErr;
  }
  // #274: warn the user (clearly, and in the archive's own README) when covers
  // couldn't be downloaded, instead of silently shipping an incomplete zip.
  function warnDropped(failed, total) {
    const n = failed.length;
    const list = failed.slice(0, 4).join(', ') + (n > 4 ? `, +${n - 4} more` : '');
    toast(`⚠ ${n}/${total} file${n === 1 ? '' : 's'} failed to download — missing from the archive: ${list}. See README.md inside.`, 14000);
  }
  // capture the original's resolution from its bytes (no extra request) so the manifest table has it
  async function measureBytes(it, data) {
    if (it.w || it._pdf || !data) return;
    try { const bmp = await createImageBitmap(new Blob([data])); it.w = bmp.width; it.h = bmp.height; bmp.close && bmp.close(); } catch (e) {}
  }
  async function dlZip(sel, onProgress) {
    const items = zipNames(sel), enc = new TextEncoder();
    // unique, sortable archive name: "<MBID> <YYYY-MM-DDThh-mm-ss> <N> <covers>.zip" — the
    // export timestamp + file count make every download distinct (no overwrite / same-name reuse).
    const _p = n => String(n).padStart(2, '0'), _d = new Date();
    const zipName = `${MBID} ${_d.getFullYear()}-${_p(_d.getMonth() + 1)}-${_p(_d.getDate())}T${_p(_d.getHours())}-${_p(_d.getMinutes())}-${_p(_d.getSeconds())} ${items.length} ${ITEMS}.zip`;
    asLog.info(`Download: zipping ${items.length} ${items.length === 1 ? ITEM : ITEMS}`);
    // #240: stream the zip straight to disk when the browser supports it — the
    // download starts immediately (first cover written as soon as it arrives) and
    // the whole archive is never buffered in memory.
    // Grab the save handle FIRST, while we still hold the user gesture.
    // showSaveFilePicker needs transient user activation; awaiting loadSizes (an
    // archive.org fetch) before it lets that activation expire, so the picker threw
    // SecurityError. We also used to swallow EVERY failure as "cancelled" → the zip
    // download silently did nothing. Now: pick the file first, and on any non-cancel
    // failure (gesture lost, blocked by the userscript manager, API unavailable) log
    // the reason and fall through to the blob download so the zip still saves.
    let handle = null;
    // Call showSaveFilePicker on the REAL window (unsafeWindow): on the userscript-sandboxed
    // `window` proxy some managers (e.g. Tampermonkey) throw TypeError "illegal invocation",
    // which forced the blob fallback — and Chromium then silently blocks the 2nd+ of those
    // repeat downloads. The native Save dialog isn't subject to that gate. #282
    const _win = (typeof unsafeWindow !== 'undefined' && unsafeWindow) || window;
    if (_win.showSaveFilePicker) {
      try { handle = await _win.showSaveFilePicker({ suggestedName: zipName, types: [{ description: 'ZIP archive', accept: { 'application/zip': ['.zip'] } }] }); }
      catch (e) {
        if (e && e.name === 'AbortError') return;   // genuine user cancel — respect it
        asLog.warn(`Save dialog unavailable (${(e && e.name) || e}) — saving via direct download instead`);
        handle = null;   // fall through to the blob fallback below
      }
    }
    await loadSizes();   // byte sizes for the manifest; resolutions are captured during the fetch below
    if (handle) {
      const w = await handle.createWritable();
      const central = []; let offset = 0, done = 0; const failed = [];
      const writeEntry = async (nameStr, data) => {
        const name = enc.encode(nameStr), crc = crc32(data);
        await w.write(zipLocal(crc, data.length, name.length)); await w.write(name); await w.write(data);
        central.push({ crc, size: data.length, name, offset });
        offset += 30 + name.length + data.length;
      };
      for (const o of items) {
        asLog.debug(`Zip: fetching ${o.name} ← ${o.url}`);
        let data; try { data = await fetchBytes(o.url); } catch (e) { failed.push(o.name); logErr(`Zip: ${o.name}`, e); onProgress && onProgress(++done, items.length); continue; }   // #274: record, don't silently drop
        await measureBytes(o.it, data);
        await writeEntry(o.name, data);
        asLog.info(`Zip + ${o.name} — ${fmtBytes(data.length)}${o.it && o.it.w ? `, ${o.it.w}×${o.it.h}` : ''}${o.it && o.it._pdf ? ', PDF' : ''}`);
        onProgress && onProgress(++done, items.length);
      }
      await writeEntry('README.md', enc.encode(manifestMd(sel, failed)));   // manifest last — now has resolutions + any drops
      asLog.debug('Zip + README.md (manifest)');
      let cdSize = 0;
      for (const c of central) { await w.write(zipCentral(c.crc, c.size, c.name.length, c.offset)); await w.write(c.name); cdSize += 46 + c.name.length; }
      await w.write(zipEOCD(central.length, cdSize, offset));
      await w.close();
      asLog.ok(`Download: saved ${zipName} — ${central.length} file${central.length === 1 ? '' : 's'} · ${fmtBytes(offset)} (streamed)${failed.length ? `, ${failed.length} dropped` : ''}`);
      if (failed.length) warnDropped(failed, items.length);
      return;
    }
    // fallback: fetch with a small concurrency pool (NOT all at once — flooding
    // the network with many big covers is what made them fail/drop, #274), keep
    // original order, then one blob download.
    let done = 0; const out = new Array(items.length).fill(null); const failed = []; let idx = 0;
    const worker = async () => {
      while (true) {
        const i = idx++; if (i >= items.length) break;
        const o = items[i];
        asLog.debug(`Zip: fetching ${o.name} ← ${o.url}`);
        try { const data = await fetchBytes(o.url); await measureBytes(o.it, data); out[i] = { name: o.name, data }; asLog.info(`Zip + ${o.name} — ${fmtBytes(data.length)}${o.it && o.it.w ? `, ${o.it.w}×${o.it.h}` : ''}${o.it && o.it._pdf ? ', PDF' : ''}`); }
        catch (e) { failed.push(o.name); logErr(`Zip: ${o.name}`, e); }
        onProgress && onProgress(++done, items.length);
      }
    };
    await Promise.all(Array.from({ length: Math.min(4, items.length) }, worker));
    const covers = out.filter(Boolean);
    if (!covers.length) { toast('⚠ Download failed — could not fetch any cover. Try again.', 10000); return; }
    const entries = [...covers, { name: 'README.md', data: enc.encode(manifestMd(sel, failed)) }];   // manifest last — now has resolutions
    const total = entries.reduce((s, e) => s + e.data.length, 0);
    const obj = URL.createObjectURL(makeZip(entries));
    const a = document.createElement('a'); a.href = obj; a.download = zipName;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(obj), 8000);
    asLog.ok(`Download: saved ${zipName} — ${covers.length} file${covers.length === 1 ? '' : 's'} · ${fmtBytes(total)}${failed.length ? `, ${failed.length} dropped` : ''}`);
    if (failed.length) warnDropped(failed, items.length);
  }
  // ── #235 source covers from covers.musichoarders.xyz (the sanctioned MH Covers
  //    integration — same window.open + postMessage protocol the "Ame" script uses;
  //    no internal MH API). A chosen cover is fetched and dropped into the gallery
  //    as a staged NEW cover, so it rides the normal Enter-edit upload flow. ─────
  const MH_ORIGIN = 'https://covers.musichoarders.xyz';
  // cross-origin GET → Blob (covers can be on any provider host → needs GM xhr)
  function gmFetch(url, onProgress) {
    return new Promise((resolve, reject) => {
      const gx = mbnGmFn((typeof GM !== 'undefined' && GM.xmlHttpRequest && GM.xmlHttpRequest.bind(GM))
              || (typeof GM_xmlhttpRequest !== 'undefined' && GM_xmlhttpRequest) || null);
      if (!gx) { mbnLog(url).then(r => r.ok ? r.blob() : Promise.reject(new Error('HTTP ' + r.status))).then(resolve, reject); return; }
      // stall timeout, not a total one: a big original on a slow server keeps going as long as bytes arrive
      let req = null, timer = 0;
      const stop = () => clearTimeout(timer);
      const arm = () => { stop(); timer = setTimeout(() => { try { req && req.abort && req.abort(); } catch (e) {} reject(new Error(`stalled, no data for ${DL_STALL_MS / 1000} s`)); }, DL_STALL_MS); };
      arm();
      req = gx({ method: 'GET', url, responseType: 'blob',
        onprogress: e => { arm(); if (e.lengthComputable && onProgress) onProgress(e.loaded, e.total); },
        onload: r => { stop(); (r.status >= 200 && r.status < 300) ? resolve(r.response) : reject(new Error('HTTP ' + r.status)); },
        onerror: () => { stop(); reject(new Error('network error')); }, ontimeout: () => { stop(); reject(new Error('timed out')); } });
    });
  }
  // ── session log (#283) ────────────────────────────────────────────────────
  // A troubleshooting log of everything the script does this session — downloads,
  // zipping, provider/MH-Covers integrations, archive.org sign/upload, MB edits,
  // reorders, and every warning/error (incl. the ones that used to die silently
  // in a catch). Reviewable + copy/pastable as a Markdown <details> block for a
  // GitHub issue, mirroring Credit Hoarder. `toast()` feeds it; operations log
  // explicitly, and verbose diagnostics go in at `debug`.
  // The buffer and window are the shared mbuLog (ST-UI block), since X12 of #623.
  const LOG = mbuLog({
    name: 'Art Station', version: () => _gm && _gm.version, key: 'artstation:logwin',
    subtitle: () => (releaseInfo().title || '').trim(),   // the release, after the script name
    load: k => gmLoad(k), save: (k, v) => gmSave(k, v),
    history: { prefix: 'artstation:session:' },   // #811: the last 10 page logs with an Enter edit in them
  });
  function asLog(sev, msg) { if (msg != null) LOG.add(sev, String(msg)); }
  asLog.info  = m => asLog('info', m);
  asLog.ok    = m => asLog('ok', m);
  asLog.warn  = m => asLog('warn', m);
  asLog.error = m => asLog('error', m);
  asLog.debug = m => asLog('debug', m);
  // standard shape for a caught error: "<context> — <message>"
  const logErr = (ctx, e) => asLog('error', ctx + ' — ' + ((e && e.message) || e || 'unknown error'));
  const fmtBytes = n => (n == null) ? '?' : n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(2) + ' MB';

  let _toastT;
  // #563: the shared toast. Art Station's log-mirroring was the behaviour worth
  // keeping, so it becomes the standard sink rather than being reimplemented.
  mbuToast.log = (level, message) => asLog(level, message);
  function toast(msg, ms = 2800) { return mbuToast(msg, { ms }); }
  function openMHCovers() {
    const info = releaseInfo();
    const artist = info.artists.map(a => a.name).join(' ').trim();
    const album = (info.title || '').trim();
    if (!album) { toast('Could not read the release title'); return; }
    const p = new URLSearchParams();
    // remote.* puts MH Covers into integration ("pick") mode — picking a cover posts
    // it back over the browser channel instead of just opening the image. #235
    p.set('remote.port', 'browser');
    p.set('remote.agent', 'Art Station - MusicBrainz');
    p.set('remote.text', 'Pick a cover for this MusicBrainz release.');
    if (artist) p.set('artist', artist); p.set('album', album);
    const win = window.open(`${MH_ORIGIN}?${p}`, '_blank');
    if (!win) { toast('Pop-up blocked — allow pop-ups for MH Covers'); return; }
    toast('Pick a cover in the MH Covers tab…', 6000);
    const onMsg = async e => {
      if (e.source !== win) return;
      let host = ''; try { host = new URL(e.origin).hostname; } catch (err) {}
      if (!/(^|\.)musichoarders\.xyz$/.test(host)) return;
      let o; try { o = JSON.parse(e.data); } catch (err) { return; }
      if (o.action !== 'primary' && o.action !== 'secondary') return;
      cleanup(); try { win.close(); } catch (err) {}
      await addCoverFromMH(o);
    };
    const onUnload = () => { try { win.close(); } catch (err) {} };
    const cleanup = () => { window.removeEventListener('message', onMsg); window.removeEventListener('beforeunload', onUnload); };
    window.addEventListener('message', onMsg);
    window.addEventListener('beforeunload', onUnload);
  }
  // MH reports the cover's underlying source (e.g. "itunes", "bandcamp") — map the
  // known ones to a recognisable name + favicon so the staged cover shows where it
  // came from, the same as store sources do (#249). Unknown → labelled as MH Covers.
  const MH_SOURCE = {
    itunes: ['Apple Music', 'music.apple.com'], applemusic: ['Apple Music', 'music.apple.com'],
    deezer: ['Deezer', 'deezer.com'], spotify: ['Spotify', 'spotify.com'], tidal: ['Tidal', 'tidal.com'],
    qobuz: ['Qobuz', 'qobuz.com'], bandcamp: ['Bandcamp', 'bandcamp.com'], discogs: ['Discogs', 'discogs.com'],
    amazonmusic: ['Amazon Music', 'music.amazon.com'], amazon: ['Amazon', 'amazon.com'], vgmdb: ['VGMdb', 'vgmdb.net'],
    junodownload: ['Juno', 'juno.co.uk'], juno: ['Juno', 'juno.co.uk'], beatport: ['Beatport', 'beatport.com'], sevendigital: ['7digital', '7digital.com'],
  };
  function mhProvider(o) {
    const key = String(o.source || o.sourceName || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const m = MH_SOURCE[key];
    if (m) return { name: `${m[0]} (via MH)`, icon: provIconUrl(m[1]) };
    return { name: 'MH Covers', icon: `${MH_ORIGIN}/favicon.svg` };
  }
  async function addCoverFromMH(o) {
    const url = o.bigCoverUrl || o.smallCoverUrl; if (!url) return;
    const prov = mhProvider(o);
    const slot = addSourcingSlot(`Sourcing ${prov.name}…`);   // show the in-grid spinner placeholder, same as URL/provider sourcing
    try {
      const blob = await gmFetch(url, (l, t) => setSourcingLabel(slot, `Fetching ${prov.name}… ${Math.round(l / t * 100)}%`));
      const ext = (String(url).match(/\.(jpe?g|png|gif|webp)(?:$|\?)/i) || ['', 'jpg'])[1].toLowerCase().replace('jpeg', 'jpg');
      const type = (blob.type && blob.type.startsWith('image/')) ? blob.type : 'image/jpeg';
      const file = new File([blob], `mh-${Date.now()}.${ext}`, { type });
      dropSourcingSlot(slot);
      const added = await addFilesDeduped([file], [{ provider: prov.name, provIcon: prov.icon, provUrl: url }]);   // #253
      if (added) toast('Added cover from MH Covers ✓'); else { render(); toast('That cover is already added'); }
    } catch (e) { dropSourcingSlot(slot); render(); toast('Could not fetch the cover — ' + e.message, 5000); }
  }

  // ── #717 Source from a store page or an image URL. ──
  // The shared ImageMaximizer (dev/imgmax, its API in dev/imgmax/README.md) reads the
  // store's page or API for its cover(s), turns each into its largest version and
  // downloads it; Art Station stages the results as NEW covers, riding the normal
  // "you get what you see" Enter-edit flow. Its requests go through the manager
  // (GM xhr: no CORS), to the stores only, never to MusicBrainz. It replaced the
  // hidden-iframe seeding of Enhanced Cover Art Uploads (#242), so no other script
  // is needed.
  // <ST-IMGMAX> — generated by dev/imgmax/sync-imgmax.mjs from dev/imgmax/image-maximizer.js — DO NOT EDIT
  class ImageMaximizer {
      // ── URL rules ────────────────────────────────────────────────────────────────
      // host → (URL) → bigger URLs, largest first. Measured on the live CDNs (2026-10-11).
      static RULES = [
          // Apple: the largest rendition the resizer gives, which is the stored size. The
          // uploaded original (a1.mzstatic.com/us/r1000/0/<path>) answers 403 for every path
          // since 2026-10-16; 100000x100000-999 answers 400.
          { host: /(^|\.)mzstatic\.com$/, max: u => {
              const m = u.pathname.match(/^\/image\/thumb\/(.+)\/[^/]+$/);
              return m ? [`https://${u.host}/image/thumb/${m[1]}/9999x9999bb.jpg`] : [];
          } },
          // AllMusic (#832): fastly-s3.allmusic.com/release/<mr>/<side>/<size>/<c>.jpg → TiVo's image server, f=0 is the upload
          { host: /^fastly-s3\.allmusic\.com$/, max: u => {
              const m = u.pathname.match(/^\/release\/mr\d+\/[^/]+\/\d+\/([^/]+)\.jpg$/i);
              return m ? [`https://rovimusic.rovicorp.com/image.jpg?c=${m[1]}&f=0`] : [];
          } },
          // Deezer: 4000x0 at quality 100 gives the stored size (1900 too; 0x0 and 3000x3000 are 403)
          { host: /(^|\.)dzcdn\.net$/, max: u => {
              const m = u.pathname.match(/^(\/images\/\w+\/[0-9a-f]{32})\/\d+x\d+-[^/]+$/);
              return m ? [`https://${u.host}${m[1]}/4000x0-000000-100-0-0.jpg`, `https://${u.host}${m[1]}/1200x1200-000000-80-0-0.jpg`] : [];
          } },
          // Spotify: the size is a code inside the id; 82c1 is the upload (1500 px and more), b273 640
          { host: /(^|\.)(scdn\.co|spotifycdn\.com)$/, max: u => {
              const m = u.pathname.match(/\/image\/ab67616d[0-9a-f]{8}([0-9a-f]+)$/);
              return m ? ['000082c1', '0000b273'].map(c => `https://i.scdn.co/image/ab67616d${c}${m[1]}`) : [];
          } },
          // Bandcamp: _0 is the original upload, _10 the largest rendition
          { host: /(^|\.)bcbits\.com$/, max: u => {
              const m = u.pathname.match(/^\/img\/(a?\d+)_\d+\.(jpg|png|gif)$/);
              return m ? [`https://f4.bcbits.com/img/${m[1]}_0.${m[2]}`, `https://f4.bcbits.com/img/${m[1]}_10.jpg`] : [];
          } },
          // Tidal: origin.jpg is the upload; 1280 the largest rendition (3000 is 403)
          { host: /^resources\.tidal\.com$/, max: u => {
              const m = u.pathname.match(/^(\/images\/(?:[0-9a-f]+\/){4}[0-9a-f]+)\/[^/]+$/);
              return m ? [`https://resources.tidal.com${m[1]}/origin.jpg`, `https://resources.tidal.com${m[1]}/1280x1280.jpg`] : [];
          } },
          // Qobuz: _org is the upload, _max the largest rendition
          { host: /^static\.qobuz\.com$/, max: u => {
              const m = u.pathname.match(/^(\/images\/covers\/.+?)_(?:\d+|max|org)\.jpg$/);
              return m ? [`https://static.qobuz.com${m[1]}_org.jpg`, `https://static.qobuz.com${m[1]}_max.jpg`] : [];
          } },
          // Beatport: any size is rendered on demand (3000 is an upscale); 0x0 is the stored size
          { host: /(^|\.)beatport\.com$/, max: u => {
              const m = u.pathname.match(/^\/image_size\/\d+x\d+\/(.+)$/);
              return m ? [`https://${u.host}/image_size/0x0/${m[1]}`] : [];
          } },
          // Amazon: drop the ._SL500_-style modifiers for the stored image
          { host: /(^|\.)(media-amazon\.com|ssl-images-amazon\.com|images-amazon\.com)$/, max: u => {
              const m = u.pathname.match(/^\/images\/I\/([^./]+)(?:\.[^/]*)?\.(jpg|png|gif)$/);
              return m ? [`https://m.media-amazon.com/images/I/${m[1]}.${m[2]}`] : [];
          } },
          // eBay (#1161): the size is in the file name, s-l1600 the largest eBay serves
          { host: /^i\.ebayimg\.com$/, max: u => {
              const m = u.pathname.match(/^(?:\/thumbs)?\/images\/g\/([^/]+)\/s-l\d+\.(?:jpe?g|png|webp|gif)$/i);
              return m ? [`https://i.ebayimg.com/images/g/${m[1]}/s-l1600.jpg`] : [];
          } },
          // 7digital: 800 is the largest rendition
          { host: /(^|\.)7static\.com$/, max: u => {
              const m = u.pathname.match(/^(.+)_\d+\.jpg$/);
              return m ? [`https://${u.host}${m[1]}_800.jpg`] : [];
          } },
          // Melon (#815): _org is the upload (2000 px and more), _1000 the largest rendition
          { host: /^cdnimg\.melon\.co\.kr$/, max: u => {
              const m = u.pathname.match(/^(\/.+\/images\/.+\/\d+_\d+)_(?:\d+|org)\.(jpg|png)$/);
              return m ? [`https://${u.host}${m[1]}_org.${m[2]}`, `https://${u.host}${m[1]}_1000.${m[2]}`] : [];
          } },
          // Bugs (#816): the size in the path; original is the upload (4096 px on CRASH)
          { host: /^image\.bugsm\.co\.kr$/, max: u => {
              const m = u.pathname.match(/^\/album\/images\/(?:\d+|original)\/(\d+\/\d+\.(?:jpg|png))$/);
              return m ? [`https://${u.host}/album/images/original/${m[1]}`, `https://${u.host}/album/images/1000/${m[1]}`] : [];
          } },
          // Audiomack (#664): ?width= resizes; without it, the upload (WebP)
          { host: /^i.audiomack.com$/, max: u => u.search ? [`https://${u.host}${u.pathname}`] : [] },
          // Juno: /full/…-BIG
          { host: /(^|\.)(juno\.co\.uk|junostatic\.com)$/, max: u => {
              const m = u.pathname.match(/^\/(?:\d+|full)\/(.+?)(?:-(?:TN|MED|BIG))?\.(jpg|png)$/i);
              return m ? [`https://${u.host}/full/${m[1]}-BIG.${m[2]}`] : [];
          } },
          // VGMdb: thumbnails and medium copies live on their own hosts; the full image on media.vgm.io
          { host: /(^|\.)vgm\.io$/, max: u => /^(thumb|medium)-media\./.test(u.host) ? [`https://media.vgm.io${u.pathname}`] : [] },
          // Google (YouTube Music, Play): =s0 is the original
          { host: /^(lh\d|yt\d)\.(googleusercontent|ggpht)\.com$/, max: u => {
              const m = u.href.match(/^([^=]+)=[^/]*$/);
              return m ? [`${m[1]}=s0`] : [];
          } },
          // YouTube thumbnails
          { host: /^i\d?\.ytimg\.com$/, max: u => {
              const m = u.pathname.match(/^\/vi(?:_webp)?\/([^/]+)\/[a-z]*default\.(?:jpg|webp)$/);
              return m ? [`https://i.ytimg.com/vi/${m[1]}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`] : [];
          } },
          // SoundCloud: -original, else the 500 px rendition
          { host: /(^|\.)sndcdn\.com$/, max: u => {
              const m = u.pathname.match(/^(.+)-(?:t\d+x\d+|large|crop|small|badge|tiny|mini|original)\.(jpg|png)$/);
              return m ? [`https://${u.host}${m[1]}-original.${m[2]}`, `https://${u.host}${m[1]}-t500x500.${m[2]}`] : [];
          } },
          // Cover Art Archive thumbnails → the original (its extension is unknown, so both)
          { host: /^(coverartarchive\.org|archive\.org|ia\d+\.us\.archive\.org)$/, max: u => {
              const m = u.href.match(/^(.+\/\d+)-(?:250|500|1200)\.jpg$/);
              return m ? [`${m[1]}.jpg`, `${m[1]}.png`] : [];
          } },
          // Blogger: a size segment (/s320/, /w400-h400/, /s1600-h/) or suffix (=s320) → /s0/, the original
          { host: /^(blogger\.googleusercontent\.com|\d\.bp\.blogspot\.com)$/, max: u => {
              const p = u.pathname.replace(/\/(s\d+|w\d+-h\d+)(-[a-z0-9-]*)?\/(?=[^/]+$)/, '/s0/');
              const q = u.href.replace(/=[swh]\d+[^/]*$/, '=s0');
              return [p !== u.pathname ? `https://${u.host}${p}` : '', q !== u.href ? q : ''].filter(Boolean);
          } },
          // any other host: WordPress's resized copy name-300x300.jpg → name.jpg
          { host: /./, max: u => {
              const m = u.pathname.match(/^(.+)-\d{2,4}x\d{2,4}(\.(?:jpe?g|png|gif|webp))$/i);
              return m ? [`${u.origin}${m[1]}${m[2]}`] : [];
          } },
      ];

      // Images a store shows when it has none.
      static PLACEHOLDERS = [
          /dzcdn\.net\/images\/cover\/d41d8cd98f00b204e9800998ecf8427e\//,   // Deezer's empty md5
          /7static\.com\/.*\/0{8}16_\d+\.jpg$/,                              // 7digital
          /\/images\/I\/(01RmK\+J4pJL|01QFb8SNuTL|01PkLIhTX3L|01MKUOLsA5L|31CTP6oiIBL)\./,   // Amazon
          /vgmdb\.net\/db\/img\/album-(nocover|nsfw)-medium\.gif$/,
      ];

      // ── platform resolvers ────────────────────────────────────────────────────────
      // A resolver turns a store page into its cover image(s): [{ url, types?, comment? }].
      // `this` is the ImageMaximizer, so a resolver uses this._text / this._json / this._log.
      static PLATFORMS = [
          { id: 'apple', name: 'Apple Music', host: /^(music|itunes)\.apple\.com$/, async find(u) {
              const id = (u.pathname.match(/\/album\/(?:[^/]+\/)?(?:id)?(\d+)/) || [])[1];
              if (!id) throw new Error('no album id in the URL');
              const cc = (u.pathname.match(/^\/([a-z]{2})\//) || [])[1] || 'us';
              const j = await this._json(`https://itunes.apple.com/lookup?id=${id}&country=${cc}&entity=album`);
              const art = j && j.results && j.results[0] && j.results[0].artworkUrl100;
              if (art) return [{ url: art, types: ['Front'] }];
              this._log('debug', `Apple: lookup had no artwork for ${id} in ${cc}, reading the page`);
              return this._metaImage(u.href, ['Front']);
          } },
          { id: 'melon', name: 'Melon', host: /^(www|m2|m\.app)\.melon\.com$/, async find(u) {
              const id = u.searchParams.get('albumId');
              if (!/^\d+$/.test(id || '')) throw new Error('no album id in the URL');
              const j = await this._json(`https://m2.melon.com/m6/v3/album/info.json?albumId=${id}`);
              const a = j && j.response && j.response.ALBUMINFO;
              const art = a && (a.ALBUMIMGLARGE || a.ALBUMIMG);
              return art ? [{ url: art.replace(/\?.*$/, ''), types: ['Front'] }] : [];
          } },
          // Bugs (#816): the page's og:image is the 1200 rendition; the max rule takes it to the original
          { id: 'bugs', name: 'Bugs', host: /^(music|m)\.bugs\.co\.kr$/, async find(u) {
              if (!/^\/album\/\d+/.test(u.pathname)) throw new Error('not an album page');
              return this._metaImage(u.href, ['Front']);
          } },
          { id: 'deezer', name: 'Deezer', host: /(^|\.)deezer\.com$/, async find(u) {
              const id = (u.pathname.match(/\/album\/(\d+)/) || [])[1];
              if (!id) throw new Error('no album id in the URL');
              const j = await this._json(`https://api.deezer.com/album/${id}`);
              if (j && j.error) throw new Error(j.error.message || 'album not found');
              return j && j.cover_xl ? [{ url: j.cover_xl, types: ['Front'] }] : [];
          } },
          { id: 'spotify', name: 'Spotify', host: /^open\.spotify\.com$/, async find(u) {
              const id = (u.pathname.match(/\/album\/(\w+)/) || [])[1];
              if (!id) throw new Error('no album id in the URL');
              const j = await this._json(`https://open.spotify.com/oembed?url=${encodeURIComponent('https://open.spotify.com/album/' + id)}`);
              return j && j.thumbnail_url ? [{ url: j.thumbnail_url, types: ['Front'] }] : [];
          } },
          { id: 'bandcamp', name: 'Bandcamp', host: /(^|\.)bandcamp\.com$/, async find(u) {
              const html = await this._text(u.href);
              // data-tralbum's art_id where the page has it, else the og:image
              const art = (html.match(/&quot;art_id&quot;:(\d+)/) || html.match(/"art_id":(\d+)/) || [])[1];
              if (art) return [{ url: `https://f4.bcbits.com/img/a${art}_10.jpg`, types: ['Front'] }];
              const og = ImageMaximizer.metaImage(html, u.href);
              return og ? [{ url: og, types: ['Front'] }] : [];
          } },
          { id: 'tidal', name: 'Tidal', host: /^(listen\.|store\.|www\.)?tidal\.com$/, async find(u) {
              const id = (u.pathname.match(/\/album\/(\d+)/) || [])[1];
              if (!id) throw new Error('no album id in the URL');
              const headers = { 'x-tidal-token': ImageMaximizer.TIDAL_TOKEN };
              const countries = [];
              try { const c = await this._json('https://listen.tidal.com/v1/country/context?countryCode=WW&locale=en_US&deviceType=BROWSER', headers); if (c && c.countryCode) countries.push(c.countryCode); } catch (e) { this._log('debug', 'Tidal: country lookup failed — ' + e.message); }
              for (const c of ['US', 'GB', 'DE', 'NL', 'CA', 'NZ', 'JP', 'IT']) if (!countries.includes(c)) countries.push(c);
              let last;
              for (const cc of countries) {
                  try {
                      const j = await this._json(`https://api.tidal.com/v1/albums/${id}?countryCode=${cc}`, headers);
                      if (j && j.cover) return [{ url: `https://resources.tidal.com/images/${j.cover.replace(/-/g, '/')}/1280x1280.jpg`, types: ['Front'] }];
                  } catch (e) { last = e; this._log('debug', `Tidal: album ${id} not in ${cc} — ${e.message}`); }
              }
              throw last || new Error('album not found');
          } },
          { id: 'qobuz', name: 'Qobuz', host: /(^|\.)qobuz\.com$/, async find(u) {
              const id = (u.pathname.match(/\/album\/(?:[^/]+\/)?([A-Za-z\d]+)\/?$/) || [])[1];
              if (!id) throw new Error('no album id in the URL');
              // the store's covers are addressed by the album id (…/covers/<last 2>/<the 2 before>/<id>);
              // the API, when it answers, adds the booklets
              const out = [{ url: `https://static.qobuz.com/images/covers/${id.slice(-2)}/${id.slice(-4, -2)}/${id}_600.jpg`, types: ['Front'] }];
              try {
                  // the anonymous API answers 404 outside the countries Qobuz serves; Platform Check's
                  // Qobuz sign-in (the same one ISRC Scout uses) carries the account's country instead
                  let tok = null;
                  try { const t = JSON.parse(localStorage.getItem('mbtools:qobuz') || 'null'); tok = (t && t.token) || null; } catch (e) { /* none */ }
                  const qh = { 'x-app-id': ImageMaximizer.QOBUZ_APP };
                  if (tok) qh['x-user-auth-token'] = tok;
                  const j = await this._json(`https://www.qobuz.com/api.json/0.2/album/get?album_id=${id}&offset=0&limit=20`, qh);
                  if (j && j.image && j.image.large) out[0].url = j.image.large;
                  for (const g of (j && j.goodies) || []) {
                      if (!g.original_url) continue;
                      const booklet = /livret|booklet/i.test(g.name || '');
                      out.push({ url: g.original_url, types: booklet ? ['Booklet'] : [], comment: booklet ? '' : (g.name || '') });
                  }
              } catch (e) { this._log('debug', `Qobuz: API gave nothing for ${id} (${e.message}); the cover alone, from its URL`); }
              return out;
          } },
          { id: 'beatport', name: 'Beatport', host: /(^|\.)beatport\.com$/, async find(u) {
              const html = await this._text(u.href);
              const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
              if (m) {
                  try {
                      const d = JSON.parse(m[1]), r = d.props && d.props.pageProps && d.props.pageProps.release;
                      if (r && r.image && r.image.uri) return [{ url: r.image.uri, types: ['Front'] }];
                      if (r && r.image_url) return [{ url: r.image_url.replace('{w}x{h}', '1400x1400'), types: ['Front'] }];   // #1185: the page's new release summary
                  } catch (e) { this._log('debug', 'Beatport: page data unreadable — ' + e.message); }
              }
              const og = ImageMaximizer.metaImage(html, u.href);
              return og ? [{ url: og, types: ['Front'] }] : [];
          } },
          { id: 'discogs', name: 'Discogs', host: /(^|\.)discogs\.com$/, async find(u) {
              const rel = (u.pathname.match(/\/release\/(\d+)/) || [])[1], master = (u.pathname.match(/\/master\/(\d+)/) || [])[1];
              if (!rel && !master) throw new Error('no release id in the URL');
              if (rel) {
                  // the site's own API has the full-size images (Cloudflare may stop it until the
                  // site has been opened once); the public API caps them at 600 px
                  try {
                      const q = new URLSearchParams({ operationName: 'ReleaseAllImages', variables: JSON.stringify({ discogsId: +rel, count: 500 }),
                          extensions: JSON.stringify({ persistedQuery: { version: 1, sha256Hash: ImageMaximizer.DISCOGS_QUERY } }) });
                      const j = await this._json('https://www.discogs.com/internal/release-page/api/graphql?' + q);
                      const edges = j && j.data && j.data.release && j.data.release.images && j.data.release.images.edges;
                      if (edges && edges.length) return edges.map(e => ({ url: e.node.fullsize.sourceUrl }));
                  } catch (e) { this._log('debug', 'Discogs: full-size images unavailable (' + e.message + '), using the public API (600 px)'); }
              }
              // the public API wants a token since 2026-12: the one Platform Check's Authentication shares (MusicBrainz's
              // origin only), else the suite's own app's key and secret (ST-UI's MBU_DISCOGS_APP)
              let tok; try { tok = JSON.parse(localStorage.getItem('mbu.discogsToken')); } catch (e) { tok = null; }
              const j = await this._json(`https://api.discogs.com/${rel ? 'releases/' + rel : 'masters/' + master}`,
                  { Authorization: tok ? 'Discogs token=' + tok : 'Discogs key=mvCSothVYundbLaFVJFF, secret=XVkvbRqRafJkuGEUSZblNOFZFOmxmYPl' });
              return ((j && j.images) || []).map(i => ({ url: i.uri })).filter(i => i.url);
          } },
          // AllMusic (experiment): the album page's cover is a Rovi image; f= picks its size, 5 the largest
          { id: 'allmusic', name: 'AllMusic', host: /(^|\.)allmusic\.com$/, async find(u) {
              if (!/^\/album\//.test(u.pathname)) throw new Error('not an album page');
              const html = await this._text(u.href);
              // AllMusic's own image host: /release/<id>/<front|back|…>/<size>/<c>.jpg; c on TiVo's image server with f=0 is the upload (#832)
              const own = new Map();
              // the other sides sit in the page's data, with escaped slashes and maybe without the host
              for (const m of html.replace(/\\+\//g, '/').matchAll(/\/release\/(mr\d+)\/([a-z-]+)\/\d+\/([\w=-]+)\.jpg/g))
                  own.set(m[2] + m[3], { url: `https://rovimusic.rovicorp.com/image.jpg?c=${m[3]}&f=0`,
                      types: [{ front: 'Front', back: 'Back', booklet: 'Booklet', medium: 'Medium', tray: 'Tray', spine: 'Spine', obi: 'Obi', sticker: 'Sticker', liner: 'Liner' }[m[2]]].filter(Boolean) });
              if (own.size) return [...own.values()];
              // every Rovi image on the page (the cover and its gallery), each once at its largest size
              const rovi = [...new Set((html.match(/https?:\/\/(?:cps-static|rovimusic)\.rovicorp\.com\/[^"'\s<>\\]+/g) || [])
                  .map(x => x.replace(/&amp;/g, '&').replace(/([?&]f=)\d+/, '$15')))];
              if (rovi.length) return rovi.map((url, i) => ({ url, types: i ? [] : ['Front'] }));
              const og = ImageMaximizer.metaImage(html, u.href);
              return og ? [{ url: og, types: ['Front'] }] : [];
          } },
          { id: 'amazon', name: 'Amazon', host: /(^|\.)amazon\.(com|ca|de|fr|it|es|nl|pl|se|in|sg|ae|sa|eg|cn|jp|co\.jp|co\.uk|com\.au|com\.br|com\.mx|com\.tr|com\.be)$/, async find(u) {
              const asin = (u.pathname.match(/\/(?:gp\/product|dp|albums|hz\/audible\/mlp\/mfpdp)\/([A-Z\d]{10})(?:[/?]|$)/i) || [])[1];
              if (!asin) throw new Error('no product id in the URL');
              const tld = u.host.replace(/^.*?amazon\./, '');
              // Amazon Music: an album's /dp page now opens the web player, built in JS with no cover in its HTML;
              // the embed widget is built on the server and shows the cover (500 px stored), which the Amazon rule takes full size
              const music = /(^|\.)music\.amazon\./.test(u.host);
              if (music || /^\/albums\//.test(u.pathname)) {
                  const em = await this._text(`https://music.amazon.${tld}/embed/${asin}`);
                  const img = (em.match(/https:\/\/m\.media-amazon\.com\/images\/I\/[^"'\s<>]+?\.(?:jpe?g|png)/) || [])[0];
                  if (img) return [{ url: img, types: ['Front'] }];
                  if (music) throw new Error('Amazon Music shows no cover for this album; it may be gone or not sold in this region');
              }
              const html = await this._text(`https://www.amazon.${tld}/dp/${asin}`);
              if (/validateCaptcha|\/errors\/validateCaptcha/.test(html)) throw new Error('Amazon answered with a captcha; open the page once, then retry');
              const m = html.match(/'colorImages':\s*\{\s*'initial':\s*(\[[\s\S]*?\])\s*\},?\s*\n/);
              if (m) {
                  try {
                      const variant = { MAIN: 'Front', FRNT: 'Front', BACK: 'Back', SIDE: 'Spine' };
                      return JSON.parse(m[1]).map(i => ({ url: i.hiRes || i.large, types: variant[i.variant] ? [variant[i.variant]] : [] })).filter(i => i.url);
                  } catch (e) { this._log('debug', 'Amazon: image data unreadable — ' + e.message); }
              }
              const hi = (html.match(/data-old-hires="([^"]+)"/) || [])[1];
              if (hi) return [{ url: hi, types: ['Front'] }];
              const og = ImageMaximizer.metaImage(html, u.href);
              return og ? [{ url: og }] : [];
          } },
          // eBay (#1161): every image of a listing. The gallery's images carry data-zoom-src; the page's other
          // listings (similar items, the seller's other items) use the same image host, so they are left out
          { id: 'ebay', name: 'eBay', host: /(^|\.)ebay\.(com|ca|de|fr|it|es|nl|pl|at|ch|ie|be|ph|co\.uk|com\.au|com\.sg|com\.my|com\.hk)$/, async find(u) {
              const item = (u.pathname.match(/\/itm\/(?:[^/]+\/)?(\d{9,})(?:[/?]|$)/) || [])[1];
              // a product page (/p/<id>, eBay's catalog entry) lists its gallery in the product's JSON-LD image
              // array; its stock image has an empty data-zoom-src, and the carousel shows it first
              const product = !item && (u.pathname.match(/\/p\/(?:[^/]+\/)?(\d+)(?:[/?]|$)/) || [])[1];
              if (!item && !product) throw new Error('not a listing or product page');
              const html = ImageMaximizer.decode(await this._text(item ? `${u.origin}/itm/${item}` : `${u.origin}/p/${product}`)).replace(/\\+\//g, '/');
              const ids = [], add = s => { for (const m of s.matchAll(/i\.ebayimg\.com\/(?:thumbs\/)?images\/g\/([^/"'\s]+)\/s-l\d+/g)) if (!ids.includes(m[1])) ids.push(m[1]); };
              if (product) {
                  const c = html.search(/ux-image-carousel/);
                  if (c >= 0) add((html.slice(c, c + 3000).match(/i\.ebayimg\.com\/images\/g\/[^/"'\s]+\/s-l\d+/) || [''])[0]);
                  add((html.match(/"image"\s*:\s*\[([^\]]*)\]/) || ['', ''])[1]);
              }
              for (const m of html.matchAll(/data-zoom-src\s*=\s*["']([^"']+)/g)) add(m[1]);
              if (!ids.length) {
                  // no zoom sources: the gallery block only, up to the item's title
                  const i = html.search(/ux-image-carousel|ux-image-filmstrip/);
                  if (i >= 0) add(html.slice(i, i + 60000).split(/x-item-title|class="x-price/)[0]);
              }
              if (!ids.length) { const og = ImageMaximizer.metaImage(html, u.href); if (og) add(og); }
              return ids.map((id, i) => ({ url: `https://i.ebayimg.com/images/g/${id}/s-l1600.jpg`, types: i ? [] : ['Front'] }));
          } },
          { id: 'vgmdb', name: 'VGMdb', host: /(^|\.)vgmdb\.net$/, async find(u) {
              let html;
              try { html = await this._text(u.href); }
              catch (e) {
                  if (!/Cloudflare/.test(e.message)) throw e;
                  if (!this.openPage) throw new Error('Cloudflare check; paste the VGMdb link in Art Station to open it in a tab');
                  html = await this.openPage(u.href);
              }
              const out = [], seen = new Set();
              const gallery = (html.match(/id="cover_gallery"[\s\S]*?(?=<\/table>|<div id="(?!cover)|$)/) || [''])[0];
              for (const m of gallery.matchAll(/<a[^>]*id="thumb_\d+"[^>]*href="([^"]+)"[^>]*>[\s\S]*?class="label"[^>]*>([^<]*)</g)) {
                  const url = ImageMaximizer.decode(m[1]);
                  if (seen.has(url)) continue; seen.add(url);
                  out.push(Object.assign({ url }, ImageMaximizer.captionType(ImageMaximizer.decode(m[2]).trim())));
              }
              const main = (html.match(/id="coverart"[^>]*background-image:\s*url\(['"]?([^'")]+)/) || [])[1];
              const base = n => String(n).split('/').pop();
              if (main && !/album-(nocover|nsfw)-medium\.gif$/.test(main) && !out.some(i => base(i.url) === base(main))) out.unshift({ url: new URL(ImageMaximizer.decode(main), u.origin).href, types: ['Front'] });
              return out;
          } },
          // YouTube Music (#957): an album is a playlist OLAK5uy_…, and only YouTube Music's page of it has the
          // square cover as og:image (plain YouTube's is a 180 px thumbnail, a track's watch page the video frame);
          // the Google rule takes it to =s0, the stored size
          { id: 'youtubemusic', name: 'YouTube Music', host: /^((music|www|m)\.)?youtube\.com$|^youtu\.be$/, async find(u) {
              const list = u.searchParams.get('list');
              if (list && /^OLAK5uy_/.test(list)) return this._metaImage('https://music.youtube.com/playlist?list=' + encodeURIComponent(list), ['Front']);
              if (/^\/browse\/MPREb_/.test(u.pathname)) return this._metaImage(u.href, ['Front']);
              return this._metaImage(u.href);
          } },
          { id: '7digital', name: '7digital', host: /(^|\.)7digital\.com$/, async find(u) { return this._metaImage(u.href, ['Front']); } },
          { id: 'audiomack', name: 'Audiomack', host: /(^|.)audiomack.com$/, async find(u) { return this._metaImage(u.href, ['Front']); } },
          { id: 'juno', name: 'Juno', host: /(^|\.)(junodownload\.com|juno\.co\.uk)$/, async find(u) { return this._metaImage(u.href, ['Front']); } },
      ];

      static TIDAL_TOKEN = 'CzET4vdadNUFQ5JU';   // the web player's public token
      static QOBUZ_APP = '712109809';
      static DISCOGS_QUERY = 'c7033a9fd1facb3e69fa50074b47e8aa0076857a968e6ed086153840e02b988a';   // ReleaseAllImages

      // VGMdb-style captions ("Front", "Back", "Disc 2", "Booklet p. 3–4") → a type + the rest as comment
      static captionType(caption) {
          const map = { front: 'Front', cover: 'Front', back: 'Back', booklet: 'Booklet', disc: 'Medium', disk: 'Medium', cd: 'Medium', medium: 'Medium', vinyl: 'Medium',
              obi: 'Obi', spine: 'Spine', tray: 'Tray', inside: 'Tray', sticker: 'Sticker', poster: 'Poster', liner: 'Liner', inlay: 'Liner', insert: 'Liner', jacket: 'Front', matrix: 'Matrix/Runout' };
          const word = (String(caption).match(/^[A-Za-z]+/) || [''])[0].toLowerCase();
          const type = /^(booklet|jacket|digipak|slipcase)\s+front\b/i.test(caption) ? 'Front' : map[word];   // #1090 "Booklet Front" is the cover
          return type ? { types: [type], comment: caption.toLowerCase() === word ? '' : caption } : { types: [], comment: caption };
      }

      // ── instance ─────────────────────────────────────────────────────────────────
      // request(url, { headers, type: 'text' | 'blob' }) → { status, url, contentType, text | blob }
      // log(level, message), level = 'debug' | 'info' | 'warn'
      constructor(opts) {
          opts = opts || {};
          this.request = opts.request || ImageMaximizer.fetchRequest;
          this.log = opts.log || null;
          this.openPage = opts.openPage || null;   // #1090 url -> Promise<html>, read in a real tab; interactive use only
      }
      _log(level, msg) { try { if (this.log) this.log(level, msg); } catch (e) { /* a broken logger must not break a fetch */ }}
      async _get(url, type, headers) {
          const r = await this.request(url, { type, headers: headers || {} });
          if (!r || r.status < 200 || r.status >= 300) {
              const body = r && typeof r.text === 'string' ? r.text : '';
              if (r && r.status === 403 && /<title>Just a moment\.\.\.<\/title>/.test(body)) throw new Error('Cloudflare check; open the page once in this browser, then retry');
              throw new Error('HTTP ' + (r ? r.status : '?'));
          }
          return r;
      }
      async _text(url, headers) { return (await this._get(url, 'text', headers)).text; }
      async _json(url, headers) {
          const t = await this._text(url, headers);
          try { return JSON.parse(t); } catch (e) { throw new Error('not JSON'); }
      }
      async _metaImage(url, types) {
          const og = ImageMaximizer.metaImage(await this._text(url), url);
          return og ? [{ url: og, types: types || [] }] : [];
      }

      /** The platform resolver for a page URL, or null. */
      platform(url) {
          let u; try { u = new URL(url); } catch (e) { return null; }
          const p = ImageMaximizer.PLATFORMS.find(x => x.host.test(u.hostname));
          return p ? { id: p.id, name: p.name } : null;
      }

      /** Bigger versions of an image URL, largest first, ending with the URL itself. Synchronous. */
      candidates(url) {
          let u; try { u = new URL(url); } catch (e) { return [String(url)]; }
          const out = [];
          for (const r of ImageMaximizer.RULES) {
              if (!r.host.test(u.hostname)) continue;
              try { out.push(...r.max(u)); } catch (e) { this._log('debug', `rule for ${u.hostname} failed — ${e.message}`); }
              break;
          }
          out.push(u.href);
          return [...new Set(out)];
      }

      /** Images behind a URL, unmaximised: [{ url, types, comment, page }]. A store page goes to its
       *  resolver; any other page to its og:image, or with opts.all to every image it shows; an
       *  image URL is itself. */
      async find(url, opts) {
          opts = opts || {};
          const u = new URL(url);
          const p = ImageMaximizer.PLATFORMS.find(x => x.host.test(u.hostname));
          // an image URL is an image even on a store's host (Beatport's geo-media, say), not a page
          if (ImageMaximizer.looksLikeImage(u.href)) {
              return [{ url: u.href, types: [], comment: '', page: '' }];
          }
          let list;
          if (p && !opts.all) {
              this._log('debug', `${p.name}: reading ${u.href}`);
              list = await p.find.call(this, u);
          } else {
              // unknown host: an image answers as one, a page by its og:image
              const r = await this._get(u.href, 'text');
              if (/^image\//i.test(r.contentType || '')) return [{ url: u.href, types: [], comment: '', page: '' }];
              const og = ImageMaximizer.metaImage(r.text || '', u.href);
              list = opts.all ? ImageMaximizer.pageImages(r.text || '', r.url || u.href, og) : (og ? [{ url: og }] : []);
          }
          list = (list || []).filter(i => i && i.url && !ImageMaximizer.PLACEHOLDERS.some(re => re.test(i.url)));
          this._log('debug', `${p && !opts.all ? p.name : u.hostname}: ${list.length} image(s)${list.length ? ' — ' + list.map(i => i.url).join(', ') : ''}`);
          return list.map(i => ({ url: i.url, types: i.types || [], comment: i.comment || '', page: u.href }));
      }

      /** Download the largest version of each image behind a URL.
       *  → [{ blob, url, original, page, types, comment, width, height }]; throws when there is none.
       *  opts.minSize drops images whose longer side is smaller (a store's logo).
       *  opts.all reads every image a page shows (find); opts.maxRatio then drops a banner, one
       *  whose long side is more than that many times its short side. */
      async fetchImages(url, opts) {
          opts = opts || {};
          const found = await this.find(url, { all: opts.all });
          if (!found.length) throw new Error('no image found');
          const got = [], seen = new Set();
          for (const img of found) {
              const r = await this.fetchLargest(img.url);
              if (!r) { this._log('warn', `no candidate of ${img.url} answered with an image`); continue; }
              if (seen.has(r.url)) { this._log('debug', `skipped ${img.url}: the same image as ${r.url}`); continue; }
              seen.add(r.url);
              if (opts.minSize && r.width && Math.max(r.width, r.height) < opts.minSize) { this._log('debug', `skipped ${r.url}: ${r.width}×${r.height} is under ${opts.minSize} px`); continue; }
              if (opts.maxRatio && r.width && r.height && Math.max(r.width, r.height) > opts.maxRatio * Math.min(r.width, r.height)) { this._log('debug', `skipped ${r.url}: ${r.width}×${r.height} is a banner`); continue; }
              got.push(Object.assign(r, { original: img.url, page: img.page, types: img.types, comment: img.comment }));
          }
          if (!got.length) throw new Error('no image could be downloaded');
          return got;
      }

      /** The first candidate of one image URL that answers with an image: { blob, url, width, height } or null. */
      async fetchLargest(url) {
          for (const c of this.candidates(url)) {
              try {
                  const r = await this.request(c, { type: 'blob', headers: {} });
                  const type = (r && (r.contentType || (r.blob && r.blob.type))) || '';
                  if (!r || r.status < 200 || r.status >= 300 || !r.blob || !r.blob.size) { this._log('debug', `candidate ${c}: HTTP ${r ? r.status : '?'}`); continue; }
                  if (!/^image\/|^application\/pdf/i.test(type) && !/^(application\/octet-stream|binary\/octet-stream)?$/i.test(type)) { this._log('debug', `candidate ${c}: not an image (${type})`); continue; }
                  let d = {};
                  try { d = ImageMaximizer.dimensions(await r.blob.slice(0, 262144).arrayBuffer()) || {}; } catch (e) { /* size unknown */ }
                  if (!d.type && !/^image\/|pdf/i.test(type)) { this._log('debug', `candidate ${c}: unrecognised bytes`); continue; }
                  this._log('debug', `candidate ${c}: ${d.width ? d.width + '×' + d.height : 'size unknown'}, ${r.blob.size} bytes`);
                  return { blob: r.blob, url: c, width: d.width || 0, height: d.height || 0 };
              } catch (e) { this._log('debug', `candidate ${c}: ${e.message}`); }
          }
          return null;
      }

      // ── helpers (static, pure) ────────────────────────────────────────────────────
      /** True when the URL's path ends in an image extension. */
      static looksLikeImage(url) {
          try { return /\.(jpe?g|png|gif|webp|avif|bmp|tiff?)$/i.test(new URL(url).pathname); } catch (e) { return false; }
      }
      /** og:image / twitter:image / image_src of an HTML page, resolved against its URL. */
      static metaImage(html, base) {
          const tags = String(html).match(/<(?:meta|link)\b[^>]*>/gi) || [];
          const want = [/^og:image(:secure_url|:url)?$/i, /^twitter:image(:src)?$/i, /^image_src$/i];
          for (const re of want) {
              for (const t of tags) {
                  const key = (t.match(/\b(?:property|name|itemprop|rel)\s*=\s*["']([^"']+)["']/i) || [])[1];
                  const val = (t.match(/\b(?:content|href)\s*=\s*["']([^"']+)["']/i) || [])[1];
                  if (key && val && re.test(key.trim())) { try { return new URL(ImageMaximizer.decode(val), base).href; } catch (e) { /* bad URL */ } }
              }
          }
          return null;
      }
      /** Every image an HTML page shows, resolved, in page order, og:image first: [{ url }].
       *  A link to an image around a thumbnail stands for it (a blog's full-size copy); an <img>
       *  takes its widest srcset entry, else its lazy-load or plain src. Icons, SVGs and images
       *  the page draws under 100 px are left out; at most `max` (60). */
      static pageImages(html, base, og, max) {
          max = max || 60;
          const out = [], seen = new Set();
          const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')); return m ? ImageMaximizer.decode(m[1] != null ? m[1] : m[2] != null ? m[2] : m[3]) : ''; };
          const add = v => {
              if (!v || /^data:/i.test(v)) return;
              let href; try { href = new URL(v.trim(), base).href; } catch (e) { return; }
              if (!/^https?:/i.test(href) || /\.svg(\?|$)|favicon|\/emoji\/|gravatar\.com|\/pixel\.|spacer\.gif/i.test(href) || seen.has(href) || out.length >= max) return;
              seen.add(href); out.push({ url: href });
          };
          if (og) add(og);
          const body = String(html).replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, '');
          const re = /<a\b[^>]*>(?:(?!<\/a>)[\s\S])*?<\/a>|<img\b[^>]*>/gi;
          let m;
          while ((m = re.exec(body))) {
              const tag = m[0];
              if (/^<a\b/i.test(tag)) {
                  const href = attr(tag.match(/^<a\b[^>]*>/i)[0], 'href');
                  const imgs = tag.match(/<img\b[^>]*>/gi) || [];
                  if (imgs.length && href && ImageMaximizer.looksLikeImage(new URL(href, base).href)) { add(href); continue; }
                  imgs.forEach(t => add(ImageMaximizer._imgSrc(t, attr)));
                  continue;
              }
              add(ImageMaximizer._imgSrc(tag, attr));
          }
          return out;
      }
      static _imgSrc(tag, attr) {
          const w = +attr(tag, 'width'), h = +attr(tag, 'height');
          if ((w && w < 100) || (h && h < 100)) return '';
          const set = attr(tag, 'data-srcset') || attr(tag, 'srcset');
          if (set) {
              const best = set.split(/,\s+(?=\S)/).map(s => s.trim().split(/\s+/)).map(([u, d]) => ({ u, n: parseFloat(d) || 1 })).sort((a, b) => b.n - a.n)[0];
              if (best && best.u) return best.u;
          }
          return attr(tag, 'data-orig-file') || attr(tag, 'data-lazy-src') || attr(tag, 'data-src') || attr(tag, 'data-original') || attr(tag, 'src');
      }
      static decode(s) {
          return String(s).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
      }
      /** { type, width, height } from the first bytes of a JPEG, PNG, GIF or WebP; null otherwise. */
      static dimensions(buf) {
          const b = new Uint8Array(buf);
          if (b.length > 24 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return { type: 'png', width: (b[16] << 24 | b[17] << 16 | b[18] << 8 | b[19]) >>> 0, height: (b[20] << 24 | b[21] << 16 | b[22] << 8 | b[23]) >>> 0 };
          if (b.length > 10 && b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) return { type: 'gif', width: b[6] | b[7] << 8, height: b[8] | b[9] << 8 };
          if (b.length > 30 && b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 && b[9] === 0x45) {
              const f = String.fromCharCode(b[12], b[13], b[14], b[15]);
              if (f === 'VP8X') return { type: 'webp', width: 1 + (b[24] | b[25] << 8 | b[26] << 16), height: 1 + (b[27] | b[28] << 8 | b[29] << 16) };
              if (f === 'VP8 ') return { type: 'webp', width: (b[26] | b[27] << 8) & 0x3fff, height: (b[28] | b[29] << 8) & 0x3fff };
              if (f === 'VP8L') return { type: 'webp', width: 1 + ((b[22] << 8 | b[21]) & 0x3fff), height: 1 + ((b[24] << 4 | b[23] >> 4) & 0x3fff) };
              return { type: 'webp', width: 0, height: 0 };
          }
          if (b.length > 4 && b[0] === 0xFF && b[1] === 0xD8) {
              let i = 2;
              while (i + 9 < b.length) {
                  if (b[i] !== 0xFF) { i++; continue; }
                  const m = b[i + 1];
                  if (m === 0xD8 || m === 0x01 || (m >= 0xD0 && m <= 0xD7) || m === 0xFF) { i++; continue; }
                  const len = b[i + 2] << 8 | b[i + 3];
                  if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { type: 'jpeg', width: b[i + 7] << 8 | b[i + 8], height: b[i + 5] << 8 | b[i + 6] };
                  i += 2 + len;
              }
              return { type: 'jpeg', width: 0, height: 0 };
          }
          if (b.length > 4 && b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return { type: 'pdf', width: 0, height: 0 };
          return null;
      }

      // ── request adapters ──────────────────────────────────────────────────────────
      /** The default: global fetch (Node 18+, a page; CORS applies in a page). */
      static async fetchRequest(url, o) {
          const r = await fetch(url, { headers: (o && o.headers) || {} });
          const out = { status: r.status, url: r.url || url, contentType: r.headers.get('content-type') || '' };
          if (o && o.type === 'blob') out.blob = await r.blob(); else out.text = await r.text();
          return out;
      }
      /** An adapter for a userscript manager's GM_xmlhttpRequest / GM.xmlHttpRequest (no CORS). */
      static gmRequest(gmXhr, timeout) {
          return (url, o) => new Promise((resolve, reject) => {
              gmXhr({ method: 'GET', url, headers: (o && o.headers) || {}, responseType: o && o.type === 'blob' ? 'blob' : 'text', timeout: timeout || 60000,
                  onload: r => {
                      const ct = (String(r.responseHeaders || '').match(/^content-type:\s*([^\r\n]+)/im) || [])[1] || '';
                      const out = { status: r.status, url: r.finalUrl || url, contentType: ct.trim() };
                      if (o && o.type === 'blob') out.blob = r.response; else out.text = typeof r.responseText === 'string' ? r.responseText : String(r.response || '');
                      resolve(out);
                  },
                  onerror: () => reject(new Error('network error')), ontimeout: () => reject(new Error('timed out')) });
          });
      }
  }
  // </ST-IMGMAX>
  // Some stores (notably Amazon) list their site logo alongside the real covers.
  // Those are tiny; real cover art is never this small. #242
  const MIN_ART_PX = 200;
  const MIN_PAGE_ART_PX = 250;   // "All images from" a page: also skips its buttons and badges
  // a release's links that are never artwork pages: no "All images from" for them
  const NO_PAGE_ART = /(^|\.)(wikidata\.org|wikipedia\.org|viaf\.org|isni\.org|musicbrainz\.org|metabrainz\.org|imdb\.com|loc\.gov|d-nb\.info|catalogue\.bnf\.fr|worldcat\.org|rateyourmusic\.com|secondhandsongs\.com|setlist\.fm|whosampled\.com|songkick\.com|lyrics\.com|genius\.com)$/i;
  async function otherPageLinks() {
    const urls = await releaseUrls(), seen = new Set(), out = [];
    for (const u of urls) {
      if (providerOf(u)) continue;
      let h; try { h = new URL(u).hostname.replace(/^www\./, ''); } catch (e) { continue; }
      if (NO_PAGE_ART.test(h) || seen.has(u)) continue;
      seen.add(u); out.push({ name: h, url: u, icon: provIconUrl(h) });
    }
    return out;
  }
  // the image types the Cover Art Archive takes; WebP / AVIF / BMP / TIFF are converted when staged (#781)
  const CAA_MIME = { jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', pdf: 'application/pdf' };
  const IMGMAX = new ImageMaximizer({
    request: (url, o) => {
      const gx = mbnGmFn((typeof GM !== 'undefined' && GM.xmlHttpRequest && GM.xmlHttpRequest.bind(GM)) || (typeof GM_xmlhttpRequest !== 'undefined' && GM_xmlhttpRequest) || null);
      return gx ? ImageMaximizer.gmRequest(gx, 60000)(url, o) : ImageMaximizer.fetchRequest(url, o);
    },
    log: (level, msg) => asLog(level === 'warn' ? 'warn' : 'debug', 'Maximizer: ' + msg),
    openPage: url => openPageInTab(url),
  });
  // #1090 a page behind a browser check (VGMdb): open it in a background tab, where Art Station's copy reads
  // it and hands the HTML back through GM storage. Interactive only: never for MC, Falcon or the bulk imports.
  function openPageInTab(url) {
    if (mbuAutomated() || typeof GM_openInTab === 'undefined') return Promise.reject(new Error('Cloudflare check; this source works only when you add it by hand'));
    const tok = Math.random().toString(36).slice(2, 10), key = 'as:vgmdb:' + tok;
    asLog.info('VGMdb is behind a browser check; reading it in a background tab');
    const tab = GM_openInTab(url.split('#')[0] + '#mbu-as=' + tok, { active: false, insert: true });
    return new Promise((resolve, reject) => {
      const t0 = Date.now();
      const poll = () => {
        const v = GM_getValue(key, null);
        if (v && v.html) { GM_setValue(key, null); try { tab && tab.close && tab.close(); } catch (e) {} resolve(v.html); return; }
        if (Date.now() - t0 > 90000) { GM_setValue(key, null); reject(new Error('Cloudflare check; solve it in the VGMdb tab, then retry')); return; }
        setTimeout(poll, 700);
      };
      poll();
    });
  }
  if (mbuTestHooks()) (window.__asTest || (window.__asTest = {})).imgmax = IMGMAX;   // test hook only (#717): specs stub its request
  // #566 test hook — the auto-repeat state machine, so its semantics can be
  // driven without provoking real archive.org failures. No behaviour change.
  if (mbuTestHooks()) window.__asAutoRepeat = {
    get schedule() { return arSchedule; }, get stop() { return arStop; },
    get cancelPending() { return arCancelPending; }, get delayMs() { return arDelayMs; },
    state: ov => ov && ov._ar,
  };
  // a placeholder card (spinner + label) shown at the front of the gallery while a
  // source is fetched, so the (sometimes slow) provider fetch has visible in-grid progress. It's
  // replaced by the real cover on success, removed on failure.
  function addSourcingSlot(label) {
    const ph = { id: 'srcing-' + Math.random().toString(36).slice(2, 7), types: [], comment: '', order: -1, w: 0, h: 0, _new: true, _sourcing: true, _srcLabel: label, _origTypes: [], _origComment: '', _origOrder: -1, ...grpTag() };
    const rest = MODEL.slice().sort((a, b) => a.order - b.order);
    MODEL = [ph, ...rest]; MODEL.forEach((it, i) => it.order = i);
    render();
    return ph.id;
  }
  function setSourcingLabel(id, text) {
    const it = MODEL.find(x => x.id === id); if (it) it._srcLabel = text;
    const el = document.querySelector(`.as-card[data-id="${CSS.escape(id)}"] .as-srcing-lbl`); if (el) el.textContent = text;
  }
  function dropSourcingSlot(id) { MODEL = MODEL.filter(it => it.id !== id); MODEL.forEach((it, i) => it.order = i); }

  // ── #250 Plugin API ─────────────────────────────────────────────────────────
  // Third-party userscripts register a custom cover provider — it shows as its own
  // "Import from <name>" button in the Source popover. The provider's run(ctx)
  // returns the images it fetched ITSELF (a Blob — so the provider's own
  // authenticated, e.g. CloudFlare-cleared, session does the fetch) OR plain URLs
  // (Art Station fetches those via GM xhr). Each cover keeps the provider's badge.
  const _customProviders = [];
  let _srcBtn = null;   // the button that opened the Source popover (to re-open on late registration)
  const hostIcon = u => { try { return provIconUrl(new URL(u).hostname.replace(/^www\./, '')); } catch (e) { return ''; } };
  // #250 (vzell) a provider may declare `match` — host string / array / RegExp / predicate —
  // so its "Import from …" button only appears when the release actually links that site,
  // and the matched external link(s) are handed to run() (ctx.link / ctx.links). Normalise
  // any of those forms to a (url)=>bool. No match → button always shows (legacy).
  function normMatch(m) {
    if (!m) return null;
    if (typeof m === 'function') return m;
    if (m instanceof RegExp) return u => { try { return m.test(u); } catch (e) { return false; } };
    const needles = (Array.isArray(m) ? m : [m]).map(s => String(s).toLowerCase()).filter(Boolean);
    return u => {
      const lu = String(u || '').toLowerCase();
      let h = ''; try { h = new URL(u).hostname.toLowerCase(); } catch (e) {}
      return needles.some(s => h === s || h.endsWith('.' + s) || lu.includes(s));
    };
  }
  function registerProvider(p) {
    if (!p || typeof p.run !== 'function' || !p.name) return false;
    const id = p.id || p.name;
    if (_customProviders.some(x => x.id === id)) return false;   // de-dupe
    _customProviders.push({ id, name: String(p.name), icon: p.icon || '', run: p.run, match: normMatch(p.match) });
    refreshSrcCount();   // #270 keep the button count right when a provider registers after the toolbar built
    if (document.querySelector('.as-src-pop') && _srcBtn) openSourcePop(_srcBtn);   // reflect in an open popover
    return true;
  }
  // does a blob decode as a real image in OUR realm? (the true test of a usable cover)
  async function decodesImg(blob) {
    try { const bmp = await createImageBitmap(blob); bmp.close && bmp.close(); return true; } catch (e) { return false; }
  }
  async function providerBlob(it) {            // one provider result → a Blob in OUR realm
    if (it == null) return null;
    if (it.dataUrl) { try { return await mbnLog(it.dataUrl).then(r => r.blob()); } catch (e) {} }
    // A provider fetches images in ITS OWN userscript sandbox, so the Blob/File it hands back
    // belongs to a different realm. On some managers (notably Firefox's Xray wrappers) those
    // bytes don't survive the boundary — the blob reports the right size but never decodes or
    // renders (#250, vzell's Jungleland). So whenever the provider also gave us a URL, we fetch
    // the image OURSELVES, in our own realm, and never touch the foreign object at all. This is
    // the robust default; the raw Blob is only used when no URL is available (e.g. a session-
    // locked image the provider could fetch but we can't).
    const directUrl = it.url || it.source || '';
    if (directUrl) {
      try { const b = await gmFetch(directUrl); if (b && (b.type === 'application/pdf' || await decodesImg(b))) return b; } catch (e) {}
    }
    // No usable URL — launder the provider's own bytes into a fresh same-realm Blob, and verify
    // it actually decodes (a cross-realm copy can have the right length but unreadable content).
    const raw = it.blob || it.file;
    if (raw && typeof raw.arrayBuffer === 'function') {
      try {
        const buf = await raw.arrayBuffer();
        const u8 = new Uint8Array(buf), copy = new Uint8Array(u8.length); copy.set(u8);   // explicit same-realm byte copy
        const b = new Blob([copy], { type: raw.type || 'image/jpeg' });
        if ((raw.type === 'application/pdf') || await decodesImg(b)) return b;   // PDFs can't be decode-checked; trust them
      } catch (e) {}
    }
    return null;
  }
  function sourceFromProvider(prov, links) {
    const slot = addSourcingSlot(`Sourcing ${prov.name}…`);
    asLog.info(`Integration: sourcing covers from ${prov.name}`);
    const info = releaseInfo();
    // #250 (vzell) ctx.link/links = the release's external link(s) this provider matched,
    // so run() can key off them instead of guessing the source page. ctx.url stays the MB page.
    const ctx = { mbid: MBID, entity: ENT.kind, artist: info.artists.map(a => a.name).join(', '), title: info.title, url: info.url, link: (links && links[0]) || '', links: links || [] };
    let done = false;
    const finish = () => { done = true; dropSourcingSlot(slot); };
    const killer = setTimeout(() => { if (done) return; finish(); render(); asLog.warn(`Integration: ${prov.name} timed out`); toast(`${prov.name} timed out`, 6000); }, 90000);
    Promise.resolve().then(() => prov.run(ctx)).then(async list => {
      if (done) return; clearTimeout(killer);
      const items = Array.isArray(list) ? list : (list ? [list] : []);
      const files = [], metas = [];
      for (const it of items) {
        let blob; try { blob = await providerBlob(it); } catch (e) { blob = null; asLog.debug(`Integration: ${prov.name} image fetch failed — ${(e && e.message) || e}`); }
        if (!blob) continue;
        const mime = (blob.type && blob.type.startsWith('image/')) ? blob.type : 'image/jpeg';
        const ext = (mime.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
        const types = Array.isArray(it.types) ? it.types.filter(t => ALL_TYPES.includes(t)) : [];
        const srcUrl = it.source || it.url || '';
        files.push(new File([blob], `prov-${Date.now()}-${files.length}.${ext}`, { type: mime }));
        metas.push({ types, comment: it.comment || '', provider: prov.name, provIcon: prov.icon || hostIcon(srcUrl), provUrl: srcUrl });
      }
      finish();
      if (files.length) { await addFiles(files, metas); toast(`Added ${files.length} image${files.length > 1 ? 's' : ''} from ${prov.name} ✓`); }
      else { render(); toast(`${prov.name} returned no image`, 5000); }
    }).catch(e => { if (done) return; clearTimeout(killer); finish(); render(); toast(`${prov.name} failed — ${(e && e.message) || e}`, 8000); });
  }
  // expose the registry on the page (and a CustomEvent fallback for managers that
  // isolate `window` from other userscripts). Either way is fine to call repeatedly.
  let _apiOut = false;
  if (!QUIET) exposeApi();
  function exposeApi() {
    if (_apiOut) return; _apiOut = true;
    // addImageUrl: bring an image in by URL — the bridge the reverse-image-search
    // picker companion (as_picker.user.js) calls when it lands on the MB page with
    // images the user picked elsewhere. Returns true so the companion knows AS is here.
    const api = { apiVersion: 1, registerProvider, addImageUrl: (url, prov) => { sourceFromUrl(url, prov); return true; } };   // no prov → sourceFromUrl derives name+favicon from the host
    try { (typeof unsafeWindow !== 'undefined' ? unsafeWindow : window).ArtStation = api; } catch (e) { try { window.ArtStation = api; } catch (x) {} }
    try { document.addEventListener('artstation:register-provider', e => { try { registerProvider(e.detail); } catch (x) {} }); } catch (e) {}
    // also accept picks via a DOM event (the companion may prefer this over the API object)
    try { document.addEventListener('artstation:add-image', e => { try { if (e.detail && e.detail.url) api.addImageUrl(e.detail.url, e.detail.prov); } catch (x) {} }); } catch (e) {}
  }
  // prov (optional) = { name, icon } the cover is being sourced from — passed by the
  // "Import from <provider>" buttons, else derived from the URL. Stamped on each new
  // cover so the gallery shows where it came from until commit (#249).
  // opts.all: read every image the page shows, not only its og:image — the "All images from"
  // buttons for a release's links that aren't art providers (a label's or a blog's page)
  function sourceFromUrl(rawUrl, prov, seed, opts) {
    const url = (rawUrl || '').trim();
    opts = opts || {};
    // test breadcrumb, same idea as window.__asAutoRepeat: an import leaves no
    // other trace a test can read (asLog is in-memory, nothing reaches console),
    // and "did one actually start" is the check #554 turns on.
    if (mbuTestHooks()) try { (window.__asTest || (window.__asTest = {})).lastSource = url; } catch (e) {}
    if (!/^https?:\/\//i.test(url)) { toast('Enter a provider or image URL (https://…)', 4000); return Promise.resolve(0); }
    // known provider → its name+icon; otherwise fall back to the URL's host so a
    // pasted link from anywhere (e.g. nugs.net) still gets a favicon badge. #249
    if (!prov) {
      const pf = providerOf(url);
      if (pf) prov = { name: pf.name, icon: provIconUrl(pf.domain) };
      else { try { const h = new URL(url).hostname.replace(/^www\./, ''); if (h) prov = { name: h, icon: provIconUrl(h) }; } catch (e) {} }
    }
    const who = (prov && prov.name) || 'provider';
    asLog.info(`Source: ${(prov && prov.name) || 'URL'} — ${url}`);   // name the source attempted (mirrors tooltip)
    const slot = addSourcingSlot(prov ? `Sourcing ${prov.name}…` : 'Sourcing…');
    // #717 the maximizer reads the page, picks each image's largest version and downloads it
    return IMGMAX.fetchImages(url, opts.all ? { minSize: MIN_PAGE_ART_PX, maxRatio: 2, all: true } : { minSize: MIN_ART_PX }).then(async got => {
      const files = [], metas = [];
      for (const g of got) {
        let kind = '';
        try { kind = (ImageMaximizer.dimensions(await g.blob.slice(0, 262144).arrayBuffer()) || {}).type || ''; } catch (e) {}
        // #781 a WebP (or an AVIF / BMP / TIFF the sniffer doesn't know) goes on to addFiles, which converts it
        const mime = CAA_MIME[kind] || (kind === 'webp' ? 'image/webp' : (!kind && /^image\/(avif|bmp|tiff)$/.test(g.blob.type) ? g.blob.type : ''));
        if (!mime) { asLog.warn(`Source: ${who} — skipped ${g.url}: ${kind ? kind.toUpperCase() : 'not an image'} isn't a Cover Art Archive type (JPEG/PNG/GIF/PDF) or one Art Station converts`); continue; }
        const ext = kind ? (kind === 'jpeg' ? 'jpg' : kind) : mime.split('/')[1];
        files.push(new File([g.blob], `src-${Date.now()}-${files.length}.${ext}`, { type: mime }));
        const types = ((seed && seed.types) || g.types || []).filter(t => ALL_TYPES.includes(t));
        const comment = (seed && seed.comment != null) ? seed.comment : (g.comment || '');
        metas.push({ types, comment, provider: prov && prov.name, provIcon: prov && prov.icon, provUrl: g.page || url, provImageUrl: g.url, provMaxFrom: g.original !== g.url ? g.original : '' });
        asLog.info(`Source: ${who} — ${g.width ? g.width + '×' + g.height : 'size unknown'} ${fmtBytes(g.blob.size)} from ${g.url}${g.original !== g.url ? ` (maximised from ${g.original})` : ''}`);
      }
      dropSourcingSlot(slot);
      const added = files.length ? await addFilesDeduped(files, metas) : 0;   // #253 skip an image already staged
      if (added) toast(`Added ${added} image${added > 1 ? 's' : ''} from ${who} ✓`);   // name the source in the log/toast
      else { render(); toast(files.length ? 'That image is already added' : `${who} returned no usable image`, 5000); }
      return added;
    }).catch(e => {
      dropSourcingSlot(slot); render();
      toast('⚠ ' + (prov && prov.name ? prov.name + ': ' : '') + ((e && e.message) || e), 13000);   // #286 say why (mirrors to the log)
      return 0;
    });
  }
  // the art platforms we recognise on a release's external links, so the popover
  // can offer "Import from <provider>" for each.
  // domain = the provider's CANONICAL site (not the linked subdomain, e.g.
  // analogafrica.bandcamp.com → bandcamp.com) — favicons come from there.
  // ART_PROVIDERS is defined above the page check: the Mission Control adapter on the release page uses it too (#680)
  // Shared platform icons (#404) — stIcon(name, size) / stColor(name). Source of truth is
  // dev/ui/platform-icons.mjs; the block below is generated by dev/ui/sync-icons.mjs (pre-commit hook).
  // <ST-ICONS> — generated by dev/ui/sync-icons.mjs from dev/ui/platform-icons.mjs — DO NOT EDIT
  const ST_ICONS = {"threads":{"color":"#000000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" style=\"fill:var(--mbu-text,currentColor)\"><path d=\"M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z\"/></svg>"},"naver":{"color":"#03C75A","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#03C75A\"><path d=\"M16.273 12.845 7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845Z\"/></svg>"},"flo":{"color":"#3F3FFF","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"2 2 20 20\" fill=\"#3f3fff\"><path d=\"m18.759 5.433.049-1.733c.054-1.94.046-1.95-1.076-1.352-1.053.563-3.178.615-5.395.133-2.202-.48-4.09-.422-5.435.164l-.899.392v1.797c0 2.008-.134 1.877 1.356 1.33 1.41-.516 2.653-.515 5.231.007 2.112.427 2.49.46 3.465.292.601-.103 1.456-.377 1.899-.608l.805-.422ZM18.759 12.84V9.244l-4.366-.024c-2.402-.014-4.642.03-4.98.097-1.494.295-2.847 1.504-3.23 2.885-.103.366-.178 2.591-.179 5.218V22H9.77v-4.09c0-3.77.025-4.122.327-4.495.324-.4.37-.405 4.494-.49l4.168-.085Z\"/></svg>"},"genie":{"color":"#009FF2","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"1.5 2 21 21\" fill=\"#009FF2\"><path fill-rule=\"evenodd\" d=\"M14.1 2.57C13.37 2.17 12.55 2 11.65 2 8.65 2 7 4.13 7 6.65v6.8c0 2.56 1.76 4.34 4.47 4.34.78 0 1.47-.12 2.08-.38v1.14c0 1.07-.61 1.8-1.67 1.8-.62 0-1.11-.22-1.55-.68-.61-.62-1.56-.67-2.18-.07-.63.61-.58 1.58.04 2.19C9.19 22.72 10.48 23 11.91 23 15.15 23 17 21.1 17 18V2.72c0-.58-.33-.91-.78-.91-.37 0-.75.26-1.16.52l-.96.24ZM10.4 6.7c0-1.17.51-1.87 1.57-1.87 1.07 0 1.58.7 1.58 1.87v6.1c0 1.18-.51 1.88-1.58 1.88-1.06 0-1.57-.7-1.57-1.88V6.7Z\"/></svg>"},"vgmdb":{"color":"#d40000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-25.5 19 289 289\"><g fill=\"#d40000\"><path d=\"M 105.00 78.00 C 103.41 77.69 94.46 77.70 92.00 78.00 C 89.54 78.30 86.30 79.10 84.00 80.00 C 81.70 80.90 76.01 83.75 73.00 86.00 C 69.99 88.25 65.65 92.69 63.00 96.00 C 60.35 99.31 43.22 124.91 37.00 137.00 C 30.78 149.09 23.51 167.28 20.00 179.00 C 16.49 190.72 12.95 209.45 12.00 219.00 C 11.05 228.55 11.39 247.25 12.00 251.00 C 12.61 254.75 14.54 259.82 16.00 263.00 C 17.46 266.18 19.78 270.30 22.00 273.00 C 24.22 275.70 29.26 280.29 32.00 282.00 C 34.74 283.71 38.83 285.39 42.00 286.00 C 45.17 286.61 54.69 287.00 60.00 286.00 C 65.31 285.00 72.98 281.89 78.00 279.00 C 83.02 276.11 116.85 248.32 118.00 247.00 C 119.15 245.68 120.51 243.68 121.00 242.00 C 121.49 240.32 122.00 203.00 122.00 203.00 C 122.00 203.00 88.47 229.33 83.00 233.00 C 77.53 236.67 64.00 244.00 64.00 244.00 C 64.00 244.00 55.63 235.38 53.00 231.00 C 50.37 226.62 39.00 196.00 39.00 196.00 C 39.00 196.00 53.75 181.70 57.00 178.00 C 60.25 174.30 64.18 169.04 67.00 165.00 C 69.82 160.96 105.89 104.57 108.00 100.00 C 110.11 95.43 113.00 84.00 113.00 84.00 C 113.00 84.00 111.19 80.91 110.00 80.00 C 108.81 79.09 106.59 78.31 105.00 78.00 Z\"/><path d=\"M 199.00 24.00 C 195.41 22.46 186.57 20.44 183.00 20.00 C 179.43 19.56 174.58 19.66 171.00 20.00 C 167.42 20.34 156.13 22.13 150.00 24.00 C 143.87 25.87 134.99 29.67 129.00 33.00 C 123.01 36.33 109.00 47.00 109.00 47.00 C 109.00 47.00 141.65 36.76 147.00 36.00 C 152.35 35.24 161.51 34.90 165.00 36.00 C 168.49 37.10 173.56 41.23 175.00 43.00 C 176.44 44.77 177.58 47.94 178.00 50.00 C 178.42 52.06 178.48 54.96 178.00 57.00 C 177.52 59.04 175.62 62.86 174.00 65.00 C 172.38 67.14 165.79 72.93 162.00 76.00 C 158.21 79.07 144.88 87.71 141.00 91.00 C 137.12 94.29 129.00 103.00 129.00 103.00 C 129.00 103.00 141.00 154.00 141.00 154.00 C 141.00 154.00 169.37 141.84 182.00 138.00 C 194.63 134.16 227.00 128.00 227.00 128.00 C 227.00 128.00 227.30 71.34 227.00 68.00 C 226.70 64.66 225.99 60.21 225.00 57.00 C 224.01 53.79 218.72 41.69 217.00 39.00 C 215.28 36.31 212.42 33.08 210.00 31.00 C 207.58 28.92 202.59 25.54 199.00 24.00 Z\"/><path d=\"M 227.00 139.00 C 227.00 139.00 214.96 142.84 210.00 145.00 C 205.04 147.16 193.66 152.98 187.00 157.00 C 180.34 161.02 145.00 186.00 145.00 186.00 C 145.00 186.00 148.00 229.00 148.00 229.00 C 148.00 229.00 156.32 226.45 160.00 226.00 C 163.68 225.55 187.34 225.09 195.00 226.00 C 202.66 226.91 217.65 230.93 220.00 232.00 C 222.35 233.07 227.00 237.00 227.00 237.00 C 227.00 237.00 227.00 139.00 227.00 139.00 Z\"/><path d=\"M 186.00 241.00 C 183.51 239.38 177.11 236.76 173.00 236.00 C 168.89 235.24 159.81 235.54 157.00 236.00 C 154.19 236.46 148.00 239.00 148.00 239.00 C 148.00 239.00 148.35 260.01 148.00 269.00 C 147.65 277.99 145.00 308.00 145.00 308.00 C 145.00 308.00 159.84 308.30 162.00 308.00 C 164.16 307.70 166.99 306.86 169.00 306.00 C 171.01 305.14 178.20 301.29 181.00 299.00 C 183.80 296.71 186.97 292.99 189.00 290.00 C 191.03 287.01 193.88 281.87 195.00 278.00 C 196.12 274.13 197.45 261.20 197.00 258.00 C 196.55 254.80 194.63 250.48 193.00 248.00 C 191.37 245.52 188.49 242.62 186.00 241.00 Z\"/><path d=\"M 114.00 122.00 C 114.00 122.00 109.57 126.00 108.00 128.00 C 106.43 130.00 100.02 140.44 97.00 146.00 C 93.98 151.56 88.42 163.12 86.00 169.00 C 83.58 174.88 79.00 189.00 79.00 189.00 C 79.00 189.00 122.00 163.00 122.00 163.00 C 122.00 163.00 120.03 141.63 119.00 137.00 C 117.97 132.37 114.00 122.00 114.00 122.00 Z\"/><path d=\"M 85.00 308.00 C 85.00 308.00 119.00 308.00 119.00 308.00 C 119.00 308.00 98.56 288.22 98.00 288.00 C 97.44 287.78 96.00 288.00 96.00 288.00 C 96.00 288.00 85.00 308.00 85.00 308.00 Z\"/><path d=\"M 119.00 259.00 C 119.00 259.00 99.00 284.00 99.00 284.00 C 99.00 284.00 108.00 287.00 108.00 287.00 C 108.00 287.00 115.02 282.28 116.00 281.00 C 116.98 279.72 117.65 277.58 118.00 276.00 C 118.35 274.42 119.00 259.00 119.00 259.00 Z\"/></g></svg>"},"musicbrainz":{"color":"#eb743b","svg":"<svg viewBox=\"0.75 0.75 28.5 28.5\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(1.5)\"><path d=\"m13 1-12 7v14l12 7z\" fill=\"#ba478f\"/><path d=\"m14 1 12 7v14l-12 7z\" fill=\"#eb743b\"/></g></svg>"},"discogs":{"color":"#333333","svg":"<svg viewBox=\"71 71 882 882\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(512 512) scale(0.86) translate(-512 -512)\"><circle cx=\"512\" cy=\"512\" r=\"496\" fill=\"#333\" stroke=\"#9a9a9a\" stroke-width=\"32\"/><path fill=\"#fff\" d=\"M439.84 511.58A72.58 72.58 0 0 1 512.41 439 72.54 72.54 0 0 1 585 511.58a72.56 72.56 0 0 1-72.57 72.56 72.56 72.56 0 0 1-72.57-72.56zm3.18 0A69.48 69.48 0 0 0 512.41 581a69.4 69.4 0 0 0 69.4-69.38 69.49 69.49 0 0 0-69.4-69.43A69.44 69.44 0 0 0 443 511.58zm69.42-11.44a11.43 11.43 0 1 0 11.47 11.45 11.45 11.45 0 0 0-11.48-11.45zm-131.08 11.43a130.68 130.68 0 0 0 40.3 94.43l24.68-26.69.33.3a94.59 94.59 0 0 1 113.08-149.95l17.51-31.95a130.23 130.23 0 0 0-64.82-17.22c-72.27.01-131.08 58.81-131.08 131.08zm225.73 0a94.6 94.6 0 0 1-138.64 83.79l-17.83 31.74a130.26 130.26 0 0 0 61.82 15.53c72.28 0 131.08-58.8 131.08-131.08a130.63 130.63 0 0 0-37.73-91.9L581 446.39a94.3 94.3 0 0 1 26.1 65.2zm-267.34 0a172.17 172.17 0 0 0 53.68 125l25-27.07a135.38 135.38 0 0 1-41.82-97.89c0-74.88 60.92-135.8 135.8-135.8a134.92 134.92 0 0 1 67.08 17.8l17.73-32.34a171.57 171.57 0 0 0-84.81-22.35c-95.19-.03-172.66 77.43-172.66 172.65zm308.49 0c0 74.88-60.92 135.8-135.8 135.8a135 135 0 0 1-64.14-16.14l-18.07 32.17a171.62 171.62 0 0 0 82.21 20.86c95.22 0 172.69-77.47 172.69-172.69a172.15 172.15 0 0 0-51-122.4l-25.12 27a135.35 135.35 0 0 1 39.23 95.4zm41.61 0c0 97.83-79.58 177.43-177.41 177.43a176.32 176.32 0 0 1-84.52-21.46l-18.18 32.36a213.21 213.21 0 0 0 102.7 26.23C630.74 726.11 727 629.87 727 511.57a213.87 213.87 0 0 0-64.38-153l-25.26 27.18a176.85 176.85 0 0 1 52.49 125.82zm-392 0A213.9 213.9 0 0 0 365 667.24L390.23 640A176.88 176.88 0 0 1 335 511.57c0-97.82 79.59-177.41 177.41-177.41a176.26 176.26 0 0 1 87.08 22.93l17.84-32.55A213.14 213.14 0 0 0 512.44 297c-118.3 0-214.54 96.28-214.54 214.57zm392.55-183-24.64 26.49a218.57 218.57 0 0 1 65.94 156.51c0 120.9-98.36 219.26-219.26 219.26a217.9 217.9 0 0 1-105-26.84l-18.24 32.47A255.43 255.43 0 0 0 512 768c141.39 0 256-114.64 256-256a255.23 255.23 0 0 0-77.55-183.41zm-397.27 183c0-120.9 98.36-219.26 219.26-219.26a217.84 217.84 0 0 1 107.19 28.09L637 288.65A254.46 254.46 0 0 0 516.12 256H512c-140.54.22-254.42 113.26-256 253.5v2.5a255.69 255.69 0 0 0 80.51 186.08l25.31-27.36a218.61 218.61 0 0 1-68.64-159.15z\"/></g></svg>"},"spotify":{"color":"#1DB954","svg":"<svg viewBox=\"1.25 1.375 21.25 21.25\" fill=\"#1DB954\"><path transform=\"translate(12 12) scale(.875) translate(-12 -12)\" d=\"M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z\"/></svg>"},"apple":{"color":"#FA243C","svg":"<svg viewBox=\"1.625 1.25 20 20\" fill=\"#FA243C\"><path d=\"M17.05 12.04c-.03-2.5 2.04-3.7 2.13-3.76-1.16-1.7-2.97-1.93-3.61-1.96-1.54-.16-3 .9-3.78.9-.78 0-1.97-.88-3.24-.86-1.67.03-3.21.97-4.07 2.46-1.73 3.01-.44 7.47 1.24 9.92.82 1.2 1.8 2.54 3.08 2.49 1.24-.05 1.71-.8 3.21-.8 1.5 0 1.92.8 3.23.77 1.33-.02 2.18-1.22 3-2.42.94-1.39 1.33-2.73 1.35-2.8-.03-.01-2.59-.99-2.62-3.93zM14.6 4.59c.68-.83 1.14-1.97 1.01-3.11-.98.04-2.17.65-2.87 1.47-.63.73-1.18 1.9-1.03 3.02 1.09.08 2.21-.55 2.89-1.38z\"/></svg>"},"deezer":{"color":"#A238FF","svg":"<svg viewBox=\"3 3 18 18\"><path transform=\"translate(12 12) scale(.74) translate(-12 -12)\" d=\"M4 2h6v2h-6zM14 2h6v2h-6zM2 4h20v2h-20zM0 6h24v2h-24zM0 8h24v2h-24zM0 10h24v2h-24zM2 12h20v2h-20zM4 14h16v2h-16zM6 16h12v2h-12zM8 18h8v2h-8zM10 20h4v2h-4z\" fill=\"#A238FF\"/></svg>"},"tidal":{"color":"#000000","svg":"<svg viewBox=\"3 3 18 18\"><path d=\"M6 6l3 3-3 3-3-3zM12 6l3 3-3 3-3-3zM18 6l3 3-3 3-3-3zM12 12l3 3-3 3-3-3z\" style=\"fill:var(--mbu-text,currentColor)\"/></svg>"},"qobuz":{"color":"#0070ef","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#0070ef\"/><circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\"/><path d=\"M14.5 14.5 19 19\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg>"},"beatport":{"color":"#01FF95","svg":"<svg viewBox=\"0.75 0.75 22.5 22.5\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#000\"/><g transform=\"translate(12 12) scale(0.84) translate(-12 -12)\" fill=\"none\" stroke=\"#01FF95\" stroke-width=\"2.5\"><path d=\"M10.9 3V8.3c0 1.2-.4 1.9-1.1 2.6L5.6 15.1\"/><circle cx=\"13.9\" cy=\"15.8\" r=\"4.05\" stroke-width=\"2.35\"/></g></svg>"},"bandcamp":{"color":"#629AA9","svg":"<svg viewBox=\"2.25 2.25 19.5 19.5\" fill=\"#629AA9\"><path transform=\"translate(12 12) scale(.8) translate(-12 -12)\" d=\"M0 18.75l7.437-13.5H24l-7.438 13.5z\"/></svg>"},"archive":{"color":"#666666","svg":"<svg viewBox=\"0 0 24 24\" fill=\"#666666\"><path d=\"M1 7.5 12 1l11 6.5z\"/><rect x=\"2\" y=\"8.5\" width=\"20\" height=\"2\"/><rect x=\"3.6\" y=\"11.8\" width=\"2.4\" height=\"7.6\"/><rect x=\"8.2\" y=\"11.8\" width=\"2.4\" height=\"7.6\"/><rect x=\"13.4\" y=\"11.8\" width=\"2.4\" height=\"7.6\"/><rect x=\"18\" y=\"11.8\" width=\"2.4\" height=\"7.6\"/><rect x=\"1\" y=\"20.6\" width=\"22\" height=\"2.4\"/></svg>"},"duckduckgo":{"color":"#de5833","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#de5833\" d=\"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 23C5.925 23 1 18.074 1 12S5.926 1 12 1s11 4.925 11 11-4.925 11-11 11zm10.219-11c0 4.805-3.317 8.833-7.786 9.925-.27-.521-.53-1.017-.749-1.438.645.249 1.93.718 2.208.615.376-.144.282-3.149-.14-3.245-.338-.075-1.632.837-2.141 1.209l.034.156c.078.397.144.993.03 1.247-.001.004-.002.01-.004.013a.218.218 0 0 1-.068.088c-.284.188-1.081.284-1.503.188a.516.516 0 0 1-.064-.02c-.694.396-2.01 1.109-2.25.971-.329-.188-.377-2.676-.329-3.288.035-.46 1.653.286 2.442.679.174-.163.602-.272.98-.31-.57-1.389-.99-2.977-.733-4.105 0 .002.002.002.002.002.356.248 2.73 1.05 3.91 1.027 1.18-.024 3.114-.743 2.903-1.323-.212-.58-2.135.51-4.142.324-1.486-.138-1.748-.804-1.42-1.29.414-.611 1.168.116 2.411-.256 1.245-.371 2.987-1.035 3.632-1.397 1.494-.833-.625-1.177-1.125-.947-.474.22-2.123.637-2.889.82.428-1.516-.603-4.149-1.757-5.3-.376-.376-.951-.612-1.603-.736-.25-.344-.654-.671-1.225-.977a5.772 5.772 0 0 0-3.595-.584l-.024.004-.034.004.004.002c-.148.028-.237.08-.357.098.148.016.705.276 1.057.418-.174.068-.412.108-.596.184a.828.828 0 0 0-.204.056c-.173.08-.303.375-.3.515.84-.086 2.082-.026 2.991.246-.644.09-1.235.258-1.661.482-.016.008-.03.018-.048.028-.054.02-.106.042-.152.066-1.367.72-1.971 2.405-1.611 4.424.323 1.824 1.665 8.088 2.29 11.064-3.973-1.4-6.822-5.186-6.822-9.639C1.781 6.356 6.356 1.781 12 1.781S22.219 6.356 22.219 12zM9.095 9.581a.758.758 0 1 0 0 1.516.758.758 0 0 0 0-1.516zm.338.702a.196.196 0 1 1 0-.392.196.196 0 0 1 0 .392zm4.724-1.043a.65.65 0 1 0 0 1.299.65.65 0 0 0 0-1.3zm.29.601a.168.168 0 1 1 0-.336.168.168 0 0 1 0 .336zM9.313 8.146s-.571-.26-1.125.09c-.554.348-.534.704-.534.704s-.294-.656.49-.978c.786-.32 1.17.184 1.17.184zm5.236-.052s-.41-.234-.73-.23c-.654.008-.831.296-.831.296s.11-.688.945-.55a.84.84 0 0 1 .616.484z\"/></svg>"},"brave":{"color":"#fb542b","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#fb542b\" d=\"M15.68 0l2.096 2.38s1.84-.512 2.709.358c.868.87 1.584 1.638 1.584 1.638l-.562 1.381.715 2.047s-2.104 7.98-2.35 8.955c-.486 1.919-.818 2.66-2.198 3.633-1.38.972-3.884 2.66-4.293 2.916-.409.256-.92.692-1.38.692-.46 0-.97-.436-1.38-.692a185.796 185.796 0 01-4.293-2.916c-1.38-.973-1.712-1.714-2.197-3.633-.247-.975-2.351-8.955-2.351-8.955l.715-2.047-.562-1.381s.716-.768 1.585-1.638c.868-.87 2.708-.358 2.708-.358L8.321 0h7.36zm-3.679 14.936c-.14 0-1.038.317-1.758.69-.72.373-1.242.637-1.409.742-.167.104-.065.301.087.409.152.107 2.194 1.69 2.393 1.866.198.175.489.464.687.464.198 0 .49-.29.688-.464.198-.175 2.24-1.759 2.392-1.866.152-.108.254-.305.087-.41-.167-.104-.689-.368-1.41-.741-.72-.373-1.617-.69-1.757-.69zm0-11.278s-.409.001-1.022.206-1.278.46-1.584.46c-.307 0-2.581-.434-2.581-.434S4.119 7.152 4.119 7.849c0 .697.339.881.68 1.243l2.02 2.149c.192.203.59.511.356 1.066-.235.555-.58 1.26-.196 1.977.384.716 1.042 1.194 1.464 1.115.421-.08 1.412-.598 1.776-.834.364-.237 1.518-1.19 1.518-1.554 0-.365-1.193-1.02-1.413-1.168-.22-.15-1.226-.725-1.247-.95-.02-.227-.012-.293.284-.851.297-.559.831-1.304.742-1.8-.089-.495-.95-.753-1.565-.986-.615-.232-1.799-.671-1.947-.74-.148-.068-.11-.133.339-.175.448-.043 1.719-.212 2.292-.052.573.16 1.552.403 1.632.532.079.13.149.134.067.579-.081.445-.5 2.581-.541 2.96-.04.38-.12.63.288.724.409.094 1.097.256 1.333.256s.924-.162 1.333-.256c.408-.093.329-.344.288-.723-.04-.38-.46-2.516-.541-2.961-.082-.445-.012-.45.067-.579.08-.129 1.059-.372 1.632-.532.573-.16 1.845.009 2.292.052.449.042.487.107.339.175-.148.069-1.332.508-1.947.74-.615.233-1.476.49-1.565.986-.09.496.445 1.241.742 1.8.297.558.304.624.284.85-.02.226-1.026.802-1.247.95-.22.15-1.413.804-1.413 1.169 0 .364 1.154 1.317 1.518 1.554.364.236 1.355.755 1.776.834.422.079 1.08-.4 1.464-1.115.384-.716.039-1.422-.195-1.977-.235-.555.163-.863.355-1.066l2.02-2.149c.341-.362.68-.546.68-1.243 0-.697-2.695-3.96-2.695-3.96s-2.274.436-2.58.436c-.307 0-.972-.256-1.585-.461-.613-.205-1.022-.206-1.022-.206z\"/></svg>"},"wallstream":{"color":"#4a33b5","svg":"<svg viewBox=\"0 0 256 256\"><g fill=\"none\" stroke=\"#4a33b5\" stroke-width=\"26\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 141h0M44 142c14 0 20-4 26-22 6-18 20-24 30-4l18 60c6 16 22 16 28-6l12-80c6-30 26-30 32 0l16 76c4 18 20 18 26-4l20-104\"/></g></svg>"},"coverartarchive":{"color":"#eb743b","svg":"<svg viewBox=\"-8.5 0 144 144\"><path d=\"M127 109V35L66 0v144z\" fill=\"#eb743b\"/><path d=\"M0 109l61 35V0L0 35z\" fill=\"#20656c\"/><g transform=\"translate(-4.354,-2.823)\"><rect x=\"41.4\" y=\"43.5\" width=\"24\" height=\"70\" fill=\"#579ca0\"/><path d=\"m 103.5,108.9 c -1.2,-1.4 -2.9,-2.1 -4.6,-2.1 -1.5,0 -2.9,0.5 -4,1.5 -1.6,1.4 -2.3,3.4 -2.1,5.4 -1.9,0.7 -4.3,1.4 -5.3,1.3 -0.8,0 -1.3,-0.3 -2.2,-1 -1.2,-0.8 -2.4,-1.5 -4.1,-1.8 2.9,-2.8 6,-6.8 8.6,-12.8 2.1,-0.1 4,-1.2 5,-3 1.7,-2.9 0.8,-6.7 -2.1,-8.4 -0.9,-0.6 -2,-0.9 -3.1,-0.9 -2.1,0 -4.2,1.1 -5.3,3 -0.8,1.4 -1.1,3.1 -0.7,4.6 0.4,1.4 1.2,2.6 2.3,3.4 -4.1,9.2 -9.2,13.1 -12.6,14.7 -0.1,0 -0.2,0.1 -0.4,0.2 -1.2,0.5 -2,0.7 -2.6,0.8 l 0,4 c 0.3,0 1.9,-0.1 4.2,-1.2 5.3,-1.4 6.8,-0.4 8.4,0.7 1,0.7 2.3,1.6 4.3,1.7 0.1,0 0.2,0 0.3,0 2.1,0 5.2,-1 7,-1.7 1.1,1.1 2.7,1.8 4.3,1.8 l 0,0 c 1.5,0 2.9,-0.5 4,-1.5 1.2,-1.1 2,-2.5 2.1,-4.2 0.1,-1.6 -0.4,-3.2 -1.5,-4.5 z M 87.7,92.2 c 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 1,0.6 1.3,1.9 0.7,2.9 -0.4,0.6 -1.1,1 -1.8,1 -0.4,0 -0.8,-0.1 -1.1,-0.3 -0.5,-0.3 -0.8,-0.7 -1,-1.3 -0.1,-0.5 -0.1,-1.1 0.2,-1.6 z m 12.6,22.4 c -0.5,0.4 -1,0.5 -1.4,0.5 -0.6,0 -1.2,-0.3 -1.6,-0.7 -0.8,-0.9 -0.7,-2.2 0.2,-3 0.5,-0.4 1,-0.5 1.4,-0.5 0.6,0 1.2,0.3 1.6,0.7 0.4,0.4 0.5,1 0.5,1.5 0,0.6 -0.3,1.1 -0.7,1.4 z\" fill=\"#fffedb\"/><path d=\"m 101.3,33 c -0.4,-1.6 -1.3,-3 -2.7,-3.8 -1,-0.6 -2.1,-0.9 -3.3,-0.9 -2.1,0 -4.1,1.1 -5.2,2.9 -1.4,2.1 -1.2,4.8 0.1,6.8 -3.6,4.1 -8.7,4.3 -9.9,4.3 -3.7,-1.6 -7.2,-2.2 -10,-2.3 l 0,4 c 2.4,0.1 5.6,0.7 8.7,2.1 0,0 0,0 0,0 3.4,1.6 6.3,3.9 8.6,7 -0.1,0.2 -0.3,0.4 -0.4,0.5 -1.8,2.9 -0.9,6.6 1.9,8.4 1,0.6 2.1,1 3.3,1 2.1,0 4.1,-1.1 5.2,-2.9 1.8,-2.9 1,-6.6 -1.9,-8.5 -1.4,-0.9 -3.1,-1.1 -4.7,-0.8 -1.5,-2.2 -3.3,-4 -5.3,-5.6 2.5,-0.8 5.4,-2.3 7.8,-5.1 0.6,0.2 1.2,0.3 1.8,0.3 2.1,0 4.1,-1.1 5.2,-2.8 0.9,-1.4 1.2,-3 0.8,-4.6 z M 90.7,55.7 c 0.2,-0.3 0.4,-0.5 0.7,-0.7 0.3,-0.2 0.7,-0.3 1.1,-0.3 0.4,0 0.8,0.1 1.1,0.3 1,0.6 1.3,1.9 0.7,2.9 -0.4,0.6 -1.1,1 -1.8,1 -0.4,0 -0.8,-0.1 -1.1,-0.3 -1,-0.6 -1.3,-1.9 -0.7,-2.9 z m 6.4,-20.2 c -0.6,1 -1.9,1.3 -2.9,0.7 l -0.1,-0.1 c -0.9,-0.6 -1.2,-1.9 -0.6,-2.9 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 0.5,0.3 0.8,0.8 0.9,1.3 0.1,0.5 0,1.1 -0.3,1.6 z\" fill=\"#fffedb\"/><path d=\"m 110,74 c 0.4,1 1.1,2 2.1,2.6 0.1,0.1 0.2,0.1 0.3,0.2 1,0.6 2.1,0.9 3.3,0.9 2.1,0 4.1,-1.1 5.2,-2.8 0.9,-1.4 1.2,-3 0.8,-4.6 -0.4,-1.6 -1.3,-3 -2.7,-3.8 -1,-0.6 -2.1,-0.9 -3.3,-0.9 -0.1,0 -0.2,0 -0.4,0 -0.7,-3.2 -0.9,-7.8 0,-11.3 0.1,0 0.2,0 0.3,0 2.1,0 4.1,-1.1 5.2,-2.8 0.9,-1.4 1.2,-3 0.8,-4.6 -0.4,-1.6 -1.3,-3 -2.7,-3.8 -1,-0.6 -2.1,-0.9 -3.3,-0.9 -2.1,0 -4.1,1.1 -5.2,2.9 -1.6,2.5 -1.1,5.8 1,7.8 0,0 0,0 0.1,0.1 -1.3,4.5 -1.1,10.3 0,14.4 -0.1,0.1 -0.3,0.3 -0.4,0.4 -0.2,0.3 -0.4,0.5 -0.6,0.8 -0.3,0.5 -0.6,1 -0.7,1.6 -3.4,0.5 -5.2,1.7 -6.8,2.7 -2,1.3 -4,2.6 -9.6,2.7 -2,-0.2 -3.6,-0.2 -5.3,-0.1 -1.4,0.1 -2.9,0.1 -4.8,0 -1.3,-0.1 -2.1,-0.9 -3.5,-2.4 -1.8,-2.1 -4.2,-4.6 -9.4,-5 l 0,4 c 3.3,0.3 4.8,1.9 6.4,3.7 1.5,1.7 3.2,3.6 6.3,3.8 2.1,0.1 3.8,0.1 5.2,0 2.5,-0.1 4.5,-0.2 7.9,0.7 2.6,0.6 12.1,9.7 14.8,14.3 -0.1,0.1 -0.2,0.3 -0.3,0.4 -1.7,2.8 -1,6.4 1.6,8.3 0.1,0.1 0.2,0.1 0.3,0.2 1,0.6 2.1,0.9 3.3,0.9 2.1,0 4.1,-1.1 5.2,-2.8 0.9,-1.4 1.2,-3 0.8,-4.6 -0.4,-1.6 -1.3,-3 -2.7,-3.8 -1,-0.6 -2.1,-0.9 -3.3,-0.9 -0.5,0 -1,0.1 -1.5,0.2 -2.6,-4.2 -8.7,-10.5 -13.2,-13.8 1.8,-0.6 3.1,-1.4 4.2,-2.2 1.4,-0.9 2.6,-1.7 4.9,-2.1 z m 3.9,-26.9 c 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 0.5,0.3 0.8,0.8 0.9,1.3 0.1,0.5 0,1.1 -0.3,1.6 -0.6,1 -1.9,1.3 -2.9,0.7 l -0.1,-0.1 c -0.9,-0.6 -1.2,-1.9 -0.6,-2.8 z m 0,23.5 c 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 0.5,0.3 0.8,0.8 0.9,1.3 0.1,0.5 0,1.1 -0.3,1.6 -0.6,1 -1.9,1.3 -2.9,0.7 l -0.1,-0.1 c -0.9,-0.6 -1.2,-1.9 -0.6,-2.8 z m 0,26.3 c 0.4,-0.6 1.1,-1 1.8,-1 0.4,0 0.8,0.1 1.1,0.3 0.5,0.3 0.8,0.8 0.9,1.3 0.1,0.5 0,1.1 -0.3,1.6 -0.6,1 -1.9,1.3 -2.9,0.7 l -0.1,-0.1 c -0.9,-0.6 -1.2,-1.9 -0.6,-2.8 z\" fill=\"#fffedb\"/><path d=\"m 17.4,102.9 0,-48.9 7.4,1.5 0,-2.6 -8.4,-1.8 c -0.5,-0.1 -1,0.5 -1,1.3 l 0,52.4 c 0,0.8 0.5,1.4 1,1.3 l 8.4,-1.8 0,-2.6 z\" fill=\"#fffedb\"/><path d=\"m 27.7,108.4 0,-59.8 9.7,1.6 0,-3.2 -11.1,-2.1 c -0.9,-0.2 -1.6,0.5 -1.6,1.4 l 0,63.9 c 0,0.9 0.7,1.6 1.6,1.4 l 11.1,-2.1 0,-3.2 z\" fill=\"#fffedb\"/><path d=\"m 37.4,41.4 0,74 c 0,1.1 0.9,2 2,2 l 26,0 0,-4 -24,0 0,-70 24,0 0,-4 -26,0 c -1.1,0 -2,0.9 -2,2 z\" fill=\"#fffedb\"/></g></svg>"},"volumo":{"color":"#7c4dff","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#7c4dff\"/><path d=\"M7 8h2.2l2.8 6 2.8-6H17l-4 9h-2z\" fill=\"#fff\"/></svg>"},"presto":{"color":"#1f3a5f","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#1f3a5f\"/><path d=\"M8.5 6.5h4.1c2.2 0 3.7 1.4 3.7 3.4s-1.5 3.4-3.7 3.4h-2.2v4.2H8.5zm1.9 1.7v3.4h2c1.1 0 1.9-.7 1.9-1.7s-.8-1.7-1.9-1.7z\" fill=\"#fff\"/></svg>"},"traxsource":{"color":"#40a0ff","svg":"<svg viewBox=\"37 37 526 526\" xmlns=\"http://www.w3.org/2000/svg\"><path transform=\"matrix(1.3333333,0,0,-1.3333333,0,400)\" fill=\"#40a0ff\" fill-rule=\"evenodd\" d=\"m 407.11538,92.415442 c 1.10227,7.515958 1.52102,14.875218 1.67502,26.114038 1.19142,86.68747 -74.12216,153.3477 -158.09988,153.82589 -20.55137,0.13508 -30.8338,0.13508 -51.39057,0 C 115.2925,271.87718 40.219377,206.04095 41.208177,118.52948 41.327049,107.5203 41.69177,99.769302 42.731901,92.204714 31.949662,76.446057 26.408602,55.45973 28.756325,33.095568 l 0.69162,-6.643329 c 4.619801,-43.979972 37.933705,-76.540118 74.395015,-72.706493 l 1.93167,0.202623 c 24.8902,-46.678908 68.93771,-76.207819 119.19089,-76.396929 v -0.008 h 0.11617 c 4.08217,0 7.38628,3.30411 7.38628,7.39709 v 26.297748 c 0,4.071369 -3.30411,7.370069 -7.37007,7.388981 v 0.05133 c -51.07178,0 -97.10499,62.451073 -97.10499,125.291182 0,62.107969 46.03321,125.604569 96.89696,125.604569 v -0.008 h 0.10536 c 4.08218,0 7.38898,3.3041 7.38898,7.39709 v 25.97355 c 0,4.04435 -3.25817,7.33224 -7.28631,7.38898 v 0.0675 C 170.28165,210.2447 122.85169,175.19905 99.574373,121.05821 l -13.175891,-1.38864 c -0.686216,-0.0702 -1.337311,-0.23774 -2.015422,-0.3377 -3.039343,65.68223 57.47466,113.08247 122.31668,113.44179 16.57995,0.10266 24.86858,0.10266 41.44853,0 64.76638,-0.35932 120.58493,-47.90005 118.49657,-113.612 -1.01312,0.1648 -2.01002,0.39984 -3.04205,0.50791 l -21.1052,2.22345 v -0.0216 c -0.0675,0.0135 -0.13508,0.0324 -0.19992,0.0486 -4.58198,0.4809 -8.69657,-2.83672 -9.17476,-7.41869 L 317.43449,-34.856041 c -0.48089,-4.576576 2.83402,-8.685768 7.4187,-9.155853 0.0756,-0.01081 0.13508,0.0081 0.21073,0 v -0.02972 l 21.09439,-2.212642 c 36.45861,-3.833625 69.76441,28.726521 74.38151,72.706493 l 0.70243,6.643329 c 2.36393,22.469526 -3.25007,43.539604 -14.12687,59.319874\"/></svg>"},"hdtracks":{"color":"#e63329","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#e63329\"/><path d=\"M5 7.5h1.7v3.1h2.6V7.5H11v8H9.3v-3.2H6.7v3.2H5zm7.2 0h2.9c2 0 3.4 1.6 3.4 4s-1.4 4-3.4 4h-2.9zm1.7 1.5v5h1.1c1.1 0 1.8-1 1.8-2.5s-.7-2.5-1.8-2.5z\" fill=\"#fff\"/></svg>"},"soundcloud":{"color":"#FF5500","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FF5500\" d=\"M23.999 14.165c-.052 1.796-1.612 3.169-3.4 3.169h-8.18a.68.68 0 0 1-.675-.683V7.862a.747.747 0 0 1 .452-.724s.75-.513 2.333-.513a5.364 5.364 0 0 1 2.763.755 5.433 5.433 0 0 1 2.57 3.54c.282-.08.574-.121.868-.12.884 0 1.73.358 2.347.992s.948 1.49.922 2.373ZM10.721 8.421c.247 2.98.427 5.697 0 8.672a.264.264 0 0 1-.53 0c-.395-2.946-.22-5.718 0-8.672a.264.264 0 0 1 .53 0ZM9.072 9.448c.285 2.659.37 4.986-.006 7.655a.277.277 0 0 1-.55 0c-.331-2.63-.256-5.02 0-7.655a.277.277 0 0 1 .556 0Zm-1.663-.257c.27 2.726.39 5.171 0 7.904a.266.266 0 0 1-.532 0c-.38-2.69-.257-5.21 0-7.904a.266.266 0 0 1 .532 0Zm-1.647.77a26.108 26.108 0 0 1-.008 7.147.272.272 0 0 1-.542 0 27.955 27.955 0 0 1 0-7.147.275.275 0 0 1 .55 0Zm-1.67 1.769c.421 1.865.228 3.5-.029 5.388a.257.257 0 0 1-.514 0c-.21-1.858-.398-3.549 0-5.389a.272.272 0 0 1 .543 0Zm-1.655-.273c.388 1.897.26 3.508-.01 5.412-.026.28-.514.283-.54 0-.244-1.878-.347-3.54-.01-5.412a.283.283 0 0 1 .56 0Zm-1.668.911c.4 1.268.257 2.292-.026 3.572a.257.257 0 0 1-.514 0c-.241-1.262-.354-2.312-.023-3.572a.283.283 0 0 1 .563 0Z\"/></svg>"},"audiomack":{"color":"#FFA200","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FFA200\" d=\"M.331 11.378s.5418-.089.765.1439c.2234.2332.077.7156-.2195.7237-.2965.01-.5705.063-.765-.1439-.1946-.2066-.1424-.6218.2195-.7237m5.881 3.2925c-.0522.01-.1075-.018-.164-.059-.3884-.5413-.5287-2.3923-.707-2.5025-.185-.1144-.8545 1.0255-2.1862.903-.5569-.051-1.1236-.4121-1.4573-.662.031-.4206.0364-1.4027.8659-1.0833.5038.1939 1.3667.7266 2.1245-.23.8378-1.0579 1.2999-.7506 1.577-.5206.2771.23.0925 1.4259.5058 1.0916.4133-.3343 2.082-2.4103 2.082-2.4103s1.292-1.303 1.4898.067c.1979 1.3698 1.0403 2.8877 1.2635 2.8445.2234-.043 2.8223-5.3253 3.1945-5.666.3722-.3409 1.6252-.2961 1.5657.5781-.0596.8742-.1871 6.308-.1871 6.308s-.147 1.5311.0924.7128c.0992-.3392.206-.6453.3392-1.0024.6414-2.0534 1.734-5.5613 2.2784-7.3688.1252-.4325.233-.8037.3166-1.0891l.0001-.0008a3.5925 3.5925 0 0 1 .0973-.3305c.0455-.1532.0763-.2546.0858-.2813.0243-.068.0925-.1192.1884-.157.0962-.061.1995-.064.3165-.067.3021-.027.6907.012 1.0401.1119.1018 0 .2125.037.3172.1118v.0001s.0063 0 .0151.01c.0023 0 .0048 0 .0073.01.0219.015.0573.045.0983.095.0012 0 .0025 0 .004.01.017.021.0341.045.0515.073.1952.2863.315.814.1948 1.7498-.2996 2.3354-.5316 7.1397-.5316 7.1397s-.0461.2298.4353-.782c.0167-.035.0383-.066.058-.098.026-.017.0552-.042.0913-.085.2974-.3546 1.0968-.5629 1.6512-.5586.2336.028.4293.087.5462.1609.2188.333.0897 1.562.0897 1.562-.4612.043-1.3403.2908-1.6519.3366-.3118.046-.7852 2.0699-1.4433 1.8629-.6581-.2069-2.1246-1.1268-2.1246-1.2533 0-.1102.1152-1.4546.1453-1.8016.0022-.024.004-.046.0058-.068a.152.152 0 0 1 .0014-.014l-.0002.0003c.0213-.2733.0023-.3927-.1239-.1199-.1086.2346-.581 1.7359-1.1078 3.3709-.0556.1429-1.0511 3.1558-1.1818 3.5231-.156.4261-.287.7523-.3776.921-.1378.1867-.3234.3036-.5826.2252-.6465-.1954-1.4654-1.0889-1.473-1.3106-.0155-1.2503.0608-7.973-.2423-7.4127-.311.5744-2.73 4.5608-2.73 4.5608-.0405.01-.0705.01-.1062.01-.1712-.019-.4366-.074-.51-.2384-.004-.01-.0094-.018-.0129-.028-.0035-.01-.0075-.022-.0135-.04-.0329-.1097-.0463-.2289-.0753-.3265-.1082-.3652-.2813-.8886-.463-1.421-.2784-.9079-.5654-1.8366-.6127-1.9391-.0923-.2007-.2268-.116-.3475-.0002-.54.458-1.6868 2.4793-2.7225 2.5898\"/></svg>"},"sevendigital":{"color":"#07606E","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#07606E\"/><path d=\"M7.8 6.8h8.4v1.9l-4.5 8.9H9.4l4.4-8.7h-6z\" fill=\"#fff\"/></svg>"},"melon":{"color":"#00CD3C","svg":"<svg viewBox=\"63 52 175 175\"><circle cx=\"138\" cy=\"162\" r=\"46.5\" fill=\"none\" stroke=\"#00CD3C\" stroke-width=\"37\"/><circle cx=\"202\" cy=\"78\" r=\"26\" fill=\"#00CD3C\"/></svg>"},"bugs":{"color":"#FF3D2E","svg":"<svg viewBox=\"0 0 256 256\"><defs><linearGradient id=\"bugs-g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#C2009E\"/><stop offset=\".45\" stop-color=\"#FF3A48\"/><stop offset=\".75\" stop-color=\"#FFAA00\"/><stop offset=\"1\" stop-color=\"#FFC94A\"/></linearGradient></defs><rect width=\"256\" height=\"256\" rx=\"30\" fill=\"url(#bugs-g)\"/><path fill=\"#fff\" fill-rule=\"evenodd\" d=\"M77 54H118C152 54 170 72 170 100C170 114 163 124 152 128C170 134 180 148 180 168C180 190 165 199 140 200L113 202L91 106C89 94 84 70 77 54ZM118 87L124 115H132C140 115 144 110 143 101C142 92 136 88 128 87ZM128 141L136 177H145C153 177 157 171 156 162C155 150 148 141 138 141Z\"/></svg>"},"allmusic":{"color":"#27aae1","svg":"<svg viewBox=\"-52.87 0 482.77 482.77\"><g transform=\"translate(-118.18 -150.37)\"><path d=\"M432.47,627.54,310.78,352.16a14.57,14.57,0,1,0-7.81.09L178.83,633.14h67.38l14-40.1h92.41l14.32,40.1h67.65ZM276.91,543.85l30-82,29.31,82Z\" style=\"fill:var(--mbu-text,#131313)\"/><path d=\"M403.28,338.88a96.59,96.59,0,1,0-159.89,72.86l11.51-26.33A69.71,69.71,0,1,1,358.83,385l11.61,26.35A96.55,96.55,0,0,0,403.28,338.88Z\" fill=\"#27aae1\"/><path d=\"M466,439.64a187.71,187.71,0,0,0,29.24-100.76c0-103.95-84.57-188.51-188.52-188.51S118.18,234.93,118.18,338.88a187.67,187.67,0,0,0,29.7,101.48A189.56,189.56,0,0,0,205.69,498l13.08-29.92c-42.16-28.9-68.42-77.44-68.42-129.170c0-86.21,70.13-156.34,156.34-156.34s156.36,70.13,156.36,156.34a155.39,155.39,0,0,1-67.8,128.8l13.13,29.83A189.6,189.6,0,0,0,466,439.64Z\" fill=\"#27aae1\"/></g></svg>"},"mora":{"color":"#0a7fd3","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#0a7fd3\"/><path d=\"M6.8 16V10.2M6.8 11.6c0-1 .8-1.6 1.8-1.6s1.8.6 1.8 1.6V16M10.4 11.6c0-1 .8-1.6 1.8-1.6s1.8.6 1.8 1.6V16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" transform=\"translate(1.6 0)\"/></svg>"},"ytmusic":{"color":"#FF0000","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FF0000\" d=\"M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z\"/></svg>"},"amazonmusic":{"color":"#25D1DA","svg":"<svg viewBox=\"2 2 20 20\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#25D1DA\"/><path d=\"M5.8 11.2c3.5 3.2 8.9 3.5 12.4.9\" fill=\"none\" stroke=\"#0F1111\" stroke-width=\"1.9\" stroke-linecap=\"round\"/><path d=\"M15.5 10.7l3 1.3-.9 3.1\" fill=\"none\" stroke=\"#0F1111\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"},"amazon":{"color":"#FF6600","svg":"<svg viewBox=\"2 2 20 20\"><rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"4.5\" fill=\"#FF6600\"/><path d=\"M5.6 11.6c3.9 2.6 9 2.7 12.4.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><path d=\"M15.6 10.9l2.6 1-.6 2.6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"},"soundexchange":{"color":"#6f42c1","svg":"<svg viewBox=\"1.75 1.75 20.5 20.5\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#6f42c1\"/><path d=\"M6.5 12h1.3l1-3 1.6 6 1.6-9 1.6 12 1.4-6h1.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>"},"wikidata":{"color":"#339966","svg":"<svg viewBox=\"120 -110 810 810\"><path d=\"M120 45h30v500h-30zM180 45h90v500h-90zM300 45h90v500h-90z\" fill=\"#990000\"/><path d=\"M420 45h30v500h-30zM480 45h30v500h-30zM840 45h30v500h-30zM900 45h30v500h-30z\" fill=\"#339966\"/><path d=\"M540 45h90v500h-90zM660 45h30v500h-30zM720 45h90v500h-90z\" fill=\"#006699\"/></svg>"},"wikipedia":{"color":"#000000","svg":"<svg viewBox=\"0 0 24 24\"><g fill=\"none\" stroke-linecap=\"butt\" style=\"stroke:var(--mbu-text,currentColor)\"><path d=\"M2.6 5.5 7 18.8M10.3 5.5 14.7 18.8\" stroke-width=\"2.1\"/><path d=\"M7 18.8 11.4 7.2M14.7 18.8 21.2 5.5\" stroke-width=\"1\"/><path d=\"M.8 5.5h4.4M8.6 5.5h3.8M18.9 5.5h4.3\" stroke-width=\"1\"/></g></svg>"},"rateyourmusic":{"color":"#2383C6","svg":"<svg viewBox=\"0 0 143 143\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M85.7921 43.0106C96.6509 47.3959 115.863 46.7695 127.766 45.7254C117.951 24.2165 96.2333 9.18123 71.1744 9.18123C59.0627 9.18123 47.995 12.5224 38.3892 18.5783C59.2715 8.76358 69.295 36.1195 85.7921 43.0106Z\" fill=\"#E6E4E5\"/><path d=\"M142.174 71.4106C142.174 110.669 110.433 142.411 71.1738 142.411C31.915 142.411 0.173828 110.669 0.173828 71.4106C0.173828 32.1518 31.915 0.410645 71.1738 0.410645C110.433 0.410645 142.174 32.3606 142.174 71.4106Z\" fill=\"#E6E4E5\"/><path d=\"M107.717 67.8609C117.323 68.4874 126.093 65.9815 132.776 63.058C131.94 56.7933 130.27 50.9463 127.764 45.5169C115.861 46.561 96.6492 47.1874 85.7904 42.8021C69.2934 35.911 58.4346 8.13754 38.3875 18.3699C20.6375 29.4375 8.94341 48.858 8.94341 71.4109C8.94341 77.258 9.77868 82.8962 11.2404 88.1168C21.0551 79.3462 41.7287 62.8492 60.314 57.8374C85.3728 51.1551 87.0434 66.608 107.717 67.8609Z\" fill=\"url(#rym-g0)\"/><path d=\"M132.777 63.2667C126.095 66.1902 117.324 68.4872 107.718 68.0696C87.0447 66.8167 85.3742 51.1549 60.1065 58.0461C41.73 63.0579 21.0565 79.7637 11.033 88.3255C13.1212 95.4255 16.2536 102.108 20.6389 108.164C27.3212 102.525 35.4653 97.3049 44.4447 95.4255C70.13 89.996 70.13 108.372 91.8477 105.867C103.751 104.405 120.039 92.9196 132.359 82.8961C132.986 79.3461 133.404 75.5873 133.404 71.8284C133.404 68.6961 133.195 65.9814 132.777 63.2667Z\" fill=\"url(#rym-g1)\"/><path d=\"M44.4443 95.2164C35.4649 97.0958 27.3208 102.316 20.6384 107.955C31.9149 123.616 50.2913 133.849 71.1737 133.849C101.871 133.849 127.138 111.713 132.359 82.687C120.038 92.7106 103.75 104.196 91.8472 105.658C70.1296 108.163 70.1296 89.5782 44.4443 95.2164Z\" fill=\"url(#rym-g2)\"/><path d=\"M97.2771 83.1047C99.783 89.3694 97.4859 96.2606 91.6389 98.7665C86.0007 101.064 79.3184 97.9311 76.6037 91.8752C74.0978 85.6105 76.3948 78.7194 82.2419 76.2135C88.0889 73.7076 94.7712 76.84 97.2771 83.1047Z\" fill=\"url(#rym-g3)\"/><defs><linearGradient id=\"rym-g0\" x1=\"70.8335\" y1=\"57.9435\" x2=\"70.8335\" y2=\"17.9123\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#88C6EB\"/><stop offset=\"1\" stop-color=\"#2392CC\"/></linearGradient><linearGradient id=\"rym-g1\" x1=\"76.8285\" y1=\"109.069\" x2=\"70.589\" y2=\"66.1666\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#2383C6\"/><stop offset=\"1\" stop-color=\"#33519F\"/></linearGradient><linearGradient id=\"rym-g2\" x1=\"76.5127\" y1=\"128.007\" x2=\"76.5127\" y2=\"94.94\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#1E4999\"/><stop offset=\"1\" stop-color=\"#1B3B6C\"/></linearGradient><linearGradient id=\"rym-g3\" x1=\"88.7722\" y1=\"102.59\" x2=\"85.7469\" y2=\"75.5277\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#1E4999\"/><stop offset=\"1\" stop-color=\"#1B3B6C\"/></linearGradient></defs></svg>"},"review":{"color":"#555555","svg":"<svg viewBox=\"1 1 22 22\"><path d=\"M3 3h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H10l-5 5v-5H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z\" style=\"fill:var(--mbu-text,currentColor)\"/><path d=\"M6 7.5h12M6 10.5h12M6 13.5h8\" stroke=\"var(--mbu-bg,#fff)\" stroke-width=\"1.5\" stroke-linecap=\"round\" style=\"stroke:var(--mbu-bg,#fff)\"/></svg>"},"twitter":{"color":"#000000","svg":"<svg viewBox=\"458.78 184.6 852 852\"><path transform=\"translate(52.39 -25.06)\" d=\"M485.39 356.79l230.07 307.62L483.94 914.52h52.11l202.7-218.98 163.77 218.98h177.32L836.82 589.6l215.5-232.81h-52.11L813.54 558.46 662.71 356.79zM562.02 395.17h81.46l359.72 480.97h-81.46z\" fill-rule=\"evenodd\" style=\"fill:var(--mbu-text,currentColor)\"/></svg>"},"facebook":{"color":"#0866FF","svg":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#0866FF\"/><path d=\"M15.12 7.6h-1.7c-.9 0-1.12.43-1.12 1.1V10h2.8l-.4 2.85h-2.4v11.1a12 12 0 0 1-3 0v-11.1H7.2V10h2.1V8.3c0-2.45 1.5-3.8 3.7-3.8.9 0 1.7.07 2.12.12z\" fill=\"#fff\"/></svg>"},"lastfm":{"color":"#D51007","svg":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#D51007\"/><path transform=\"translate(4.2 4.2) scale(.65)\" fill=\"#fff\" d=\"M10.584 17.21l-.88-2.392s-1.43 1.594-3.573 1.594c-1.897 0-3.244-1.649-3.244-4.288 0-3.382 1.704-4.591 3.381-4.591 2.42 0 3.189 1.567 3.849 3.574l.88 2.749c.88 2.666 2.529 4.81 7.285 4.81 3.409 0 5.718-1.044 5.718-3.793 0-2.227-1.265-3.381-3.630-3.931l-1.758-.385c-1.21-.275-1.567-.77-1.567-1.595 0-.934.742-1.484 1.952-1.484 1.32 0 2.034.495 2.144 1.677l2.749-.33c-.22-2.474-1.924-3.492-4.729-3.492-2.474 0-4.893.935-4.893 3.932 0 1.87.907 3.051 3.189 3.601l1.87.44c1.402.33 1.869.907 1.869 1.704 0 1.017-.99 1.43-2.86 1.43-2.776 0-3.930-1.457-4.590-3.464l-.907-2.75c-1.155-3.573-2.997-4.893-6.653-4.893C2.144 5.333 0 7.890 0 12.233c0 4.180 2.144 6.434 5.993 6.434 3.106 0 4.591-1.457 4.591-1.457z\"/></svg>"},"secondhandsongs":{"color":"#0F9DAB","svg":"<svg viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"4\" fill=\"#0F9DAB\"/><path d=\"M12.4 4.6L6.6 9.3C9 11.2 10.5 11.5 12.3 11.9C14.5 12.4 16 12.6 18.4 13.9L12.6 18.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5.4\" stroke-linejoin=\"round\"/><path d=\"M11.4 5.4L6.6 9.3C9 11.2 10.5 11.5 12.3 11.9C14.5 12.4 16 12.6 18.4 13.9L13.6 17.4\" fill=\"none\" stroke=\"#0F9DAB\" stroke-width=\"2.6\" stroke-linejoin=\"miter\"/><ellipse cx=\"14.9\" cy=\"4.8\" rx=\"3.4\" ry=\"2.6\" transform=\"rotate(-28 14.9 4.8)\" fill=\"#fff\"/><ellipse cx=\"10.3\" cy=\"18.6\" rx=\"3.7\" ry=\"2.8\" transform=\"rotate(-28 10.3 18.6)\" fill=\"#fff\"/></svg>"},"genius":{"color":"#CC2229","svg":"<svg viewBox=\"1085 490 820 870\"><path fill=\"#CC2229\" d=\"M1840 625C1855 618 1870 620 1865 640C1850 720 1700 950 1670 1005C1630 1075 1550 1180 1515 1225C1450 1305 1380 1360 1375 1345C1380 1335 1392 1325 1395 1315C1400 1295 1430 1270 1430 1255C1425 1240 1410 1270 1398 1275C1395 1265 1420 1225 1422 1210C1425 1195 1450 1140 1470 1060C1480 1010 1490 975 1488 960C1485 920 1450 915 1410 907C1365 898 1350 888 1330 883C1270 868 1180 850 1135 820C1112 805 1120 795 1155 790C1290 772 1430 760 1530 740C1640 718 1740 680 1840 625Z\"/><path style=\"fill:var(--mbu-text,currentColor)\" d=\"M1810 510C1830 505 1855 520 1855 550C1855 570 1848 572 1848 580C1852 595 1830 630 1810 645C1795 657 1775 663 1760 660C1730 654 1720 630 1720 605C1722 560 1765 515 1810 510Z\"/></svg>"},"viaf":{"color":"#2a6ebb","svg":"<svg viewBox=\"0 0 24 24\" fill=\"none\"><circle cx=\"8.6\" cy=\"8.6\" r=\"6.6\" stroke=\"#2a6ebb\" stroke-width=\"2.6\"/><circle cx=\"14\" cy=\"13.4\" r=\"5\" stroke=\"#5a9a2e\" stroke-width=\"2.3\"/><circle cx=\"12.6\" cy=\"18.6\" r=\"3.6\" stroke=\"#e8792b\" stroke-width=\"2\"/></svg>"},"youtube":{"color":"#FF0000","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FF0000\" d=\"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z\"/></svg>"},"instagram":{"color":"#FF0069","svg":"<svg viewBox=\"0 0 24 24\"><defs><radialGradient id=\"ig-g\" cx=\".3\" cy=\"1.07\" r=\"1.2\"><stop offset=\"0\" stop-color=\"#FFDD55\"/><stop offset=\".1\" stop-color=\"#FFDD55\"/><stop offset=\".5\" stop-color=\"#FF543E\"/><stop offset=\"1\" stop-color=\"#C837AB\"/></radialGradient></defs><path fill=\"url(#ig-g)\" d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"/></svg>"},"imdb":{"color":"#F5C518","svg":"<svg viewBox=\"0 0 24 24\"><rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" fill=\"#000\"/><path fill=\"#F5C518\" d=\"M22.3781 0H1.6218C.7411.0583.0587.7437.0018 1.5953l-.001 20.783c.0585.8761.7125 1.543 1.5559 1.6191A.337.337 0 0 0 1.6016 24h20.7971a.4579.4579 0 0 0 .0437-.002c.8727-.0768 1.5568-.8271 1.5568-1.7085V1.7098c0-.8914-.696-1.6416-1.584-1.7078A.3294.3294 0 0 0 22.3781 0zm0 .496a1.2144 1.2144 0 0 1 1.1252 1.2139v20.5797c0 .6377-.4875 1.1602-1.1045 1.2145H1.6016c-.5967-.0543-1.0645-.5297-1.1053-1.1258V1.6284C.5371 1.0185 1.0184.5364 1.6217.496h20.7564zM4.7954 8.2603v7.3636H2.8899V8.2603h1.9055zm6.5367 0v7.3636H9.6707v-4.9704l-.6711 4.9704H7.813l-.6986-4.8618-.0066 4.8618h-1.668V8.2603h2.468c.0748.4476.1492.9694.2307 1.5734l.2712 1.8713.4407-3.4447h2.4817zm2.9772 1.3289c.0742.0404.122.108.1417.2034.0279.0953.0345.3118.0345.6442v2.8548c0 .4881-.0345.7867-.0955.8954-.0609.1152-.2304.1695-.5018.1695V9.5211c.204 0 .3457.0205.4211.0681zm-.0211 6.0347c.4543 0 .8006-.0265 1.0245-.0742.2304-.0477.4204-.1357.5694-.2648.1556-.1218.2642-.298.3251-.5219.0611-.2238.1021-.6648.1021-1.3224v-2.5832c0-.6986-.0271-1.1668-.0742-1.4039-.041-.237-.1431-.4543-.3126-.6437-.1695-.1973-.4198-.3324-.7456-.421-.3191-.0808-.8542-.1285-1.7694-.1285h-1.4244v7.3636h2.3051zm5.14-1.7827c0 .3523-.0199.5762-.0544.6708-.033.0947-.1894.1424-.3046.1424-.1086 0-.19-.0477-.2238-.1351-.041-.0887-.0609-.2986-.0609-.6238v-1.9469c0-.3324.0199-.5423.0543-.6237.0338-.0808.1086-.122.2171-.122.1153 0 .2709.0412.3114.1425.041.0947.0609.2986.0609.6032v1.8926zm-2.4747-5.5809v7.3636h1.7157l.1152-.4675c.1556.1894.3251.3324.5152.4271.1828.0881.4608.1357.678.1357.3047 0 .5629-.0748.7802-.237.2165-.1562.3589-.3462.4198-.5628.0543-.2173.0887-.543.0887-.9841v-2.0675c0-.4409-.0139-.7324-.0344-.8681-.0199-.1357-.0742-.2781-.1695-.4204-.1021-.1425-.2437-.251-.4272-.3325-.1834-.0742-.3999-.1152-.6576-.1152-.2172 0-.4952.0477-.6846.1285-.1835.0887-.353.2238-.5086.4007V8.2603h-1.8309z\"/></svg>"},"songkick":{"color":"#F80046","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#F80046\" d=\"M6.55 18.779c-1.855 0-3.372-.339-4.598-1.602l1.92-1.908c.63.631 1.74.853 2.715.853 1.186 0 1.739-.391 1.739-1.089 0-.291-.06-.529-.239-.717-.15-.154-.404-.273-.795-.324l-1.455-.205c-1.064-.152-1.891-.51-2.43-1.072-.555-.578-.84-1.395-.84-2.434C2.536 8.066 4.2 6.45 6.96 6.45c1.74 0 3.048.407 4.086 1.448L9.171 9.77c-.765-.766-1.77-.715-2.295-.715-1.039 0-1.465.597-1.465 1.125 0 .152.051.375.24.561.15.153.404.307.832.359l1.467.203c1.09.153 1.875.495 2.385 1.005.645.63.9 1.53.9 2.655 0 2.47-2.127 3.819-4.68 3.819l-.005-.003zM20.813 2.651C19.178 1.432 17.37.612 15.089.237v10.875l3.261-4.539h3.565l-4.095 5.72s.944 1.51 1.515 2.405c.586.899 1.139 1.14 1.965 1.14h.57v2.806h-.872c-1.812 0-2.9-.33-3.72-1.575-.504-.811-2.175-3.436-2.175-3.436v4.995H12.12V-.001H12c-3.852 0-6.509.931-8.811 2.652C-.132 5.137.001 8.451.001 11.997c0 3.547-.133 6.867 3.188 9.352C5.491 23.074 8.148 24 12 24s6.51-.927 8.812-2.651C24.131 18.865 24 15.544 24 11.997c0-3.546.132-6.859-3.188-9.346h.001z\"/></svg>"},"bandsintown":{"color":"#00CEC8","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#00CEC8\" d=\"M6.399 12.8v4.8H19.2v1.6H4.799V0H0v24h24V12.8H6.399Zm4.801-8H6.399v6.4H11.2V4.8Zm6.4 0h-4.8v6.4h4.8V4.8ZM24 0h-4.8v11.2H24V0Z\"/></svg>"},"napster":{"color":"#2259FF","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#2259FF\" d=\"M20.495 4.543c-.22 0-.438 0-.657.03h-.031l-.032-.03C17.93 2.21 15.02.798 12.015.798c-3.004 0-5.945 1.412-7.76 3.775l-.031.03h-.031c-.22-.03-.439-.03-.658-.03H2.16v2.394l-.032.03A3.628 3.628 0 0 0 0 10.282c0 1.412.844 2.701 2.127 3.284h.063v.062c.031 5.278 4.443 9.575 9.825 9.575s9.794-4.297 9.825-9.575v-.062l.032-.03C23.155 12.92 24 11.632 24 10.25c0-1.412-.845-2.7-2.128-3.284l-.032-.03V4.542zM6.821 5.34a7.443 7.443 0 0 1 5.194-2.117c1.94 0 3.818.767 5.195 2.117l.062.062-.094.061c-.375.215-.72.43-1.064.675l-.03.031-.032-.03c-.908-.461-2.347-.983-4.005-.983s-3.098.522-4.006.982l-.03.031-.032-.03a10.22 10.22 0 0 0-1.064-.676l-.188-.061zm12.329 8.195c0 3.866-3.223 7.027-7.166 7.027-3.942 0-7.134-3.16-7.134-7.027V7.458l.094.03c1.252.308 2.44 1.658 2.722 1.996.313-.338 1.784-1.658 4.35-1.658 2.565 0 4.036 1.35 4.35 1.658.28-.338 1.438-1.688 2.721-1.995l.094-.031v6.077z\"/></svg>"},"myspace":{"color":"#030303","svg":"<svg viewBox=\"0 0 24 24\"><path style=\"fill:var(--mbu-text,currentColor)\" d=\"M19.802 12.274A3.811 3.811 0 0023.62 8.47c0-2.101-1.71-3.795-3.818-3.795a3.816 3.816 0 00-3.818 3.81 3.817 3.817 0 003.818 3.811zm-8.602.705a3.43 3.43 0 003.435-3.424A3.43 3.43 0 0011.2 6.13a3.44 3.44 0 00-3.436 3.436A3.436 3.436 0 0011.2 13zm-7.8.635c1.71 0 3.093-1.38 3.093-3.081 0-1.704-1.395-3.084-3.105-3.084A3.086 3.086 0 00.3 10.539c0 1.7 1.387 3.078 3.095 3.078zm0 .705c-1.96 0-3.4 1.717-3.4 3.495v1.196c0 .17.138.31.31.31h6.18a.31.31 0 00.309-.31v-1.196c0-1.779-1.437-3.5-3.398-3.5zm7.8-.56c-2.18 0-3.78 1.915-3.78 3.891v1.331c0 .188.156.344.345.344h6.87a.344.344 0 00.342-.344V17.65c0-1.976-1.598-3.891-3.777-3.891zm8.602-.617c-2.422 0-4.197 2.126-4.197 4.323v1.477c0 .21.172.381.382.381h7.63c.21 0 .383-.171.383-.381v-1.477c-.001-2.197-1.776-4.323-4.198-4.323z\"/></svg>"},"vk":{"color":"#0077FF","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#0077FF\" d=\"m9.489.004.729-.003h3.564l.73.003.914.01.433.007.418.011.403.014.388.016.374.021.36.025.345.03.333.033c1.74.196 2.933.616 3.833 1.516.9.9 1.32 2.092 1.516 3.833l.034.333.029.346.025.36.02.373.025.588.012.41.013.644.009.915.004.98-.001 3.313-.003.73-.01.914-.007.433-.011.418-.014.403-.016.388-.021.374-.025.36-.03.345-.033.333c-.196 1.74-.616 2.933-1.516 3.833-.9.9-2.092 1.32-3.833 1.516l-.333.034-.346.029-.36.025-.373.02-.588.025-.41.012-.644.013-.915.009-.98.004-3.313-.001-.73-.003-.914-.01-.433-.007-.418-.011-.403-.014-.388-.016-.374-.021-.36-.025-.345-.03-.333-.033c-1.74-.196-2.933-.616-3.833-1.516-.9-.9-1.32-2.092-1.516-3.833l-.034-.333-.029-.346-.025-.36-.02-.373-.025-.588-.012-.41-.013-.644-.009-.915-.004-.98.001-3.313.003-.73.01-.914.007-.433.011-.418.014-.403.016-.388.021-.374.025-.36.03-.345.033-.333c.196-1.74.616-2.933 1.516-3.833.9-.9 2.092-1.32 3.833-1.516l.333-.034.346-.029.36-.025.373-.02.588-.025.41-.012.644-.013.915-.009ZM6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z\"/></svg>"},"weibo":{"color":"#E6162D","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#E6162D\" d=\"M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.737 5.439l-.002.004zM9.05 17.219c-.384.616-1.208.884-1.829.602-.612-.279-.793-.991-.406-1.593.379-.595 1.176-.861 1.793-.601.622.263.82.972.442 1.592zm1.27-1.627c-.141.237-.449.353-.689.253-.236-.09-.313-.361-.177-.586.138-.227.436-.346.672-.24.239.09.315.36.18.601l.014-.028zm.176-2.719c-1.893-.493-4.033.45-4.857 2.118-.836 1.704-.026 3.591 1.886 4.21 1.983.64 4.318-.341 5.132-2.179.8-1.793-.201-3.642-2.161-4.149zm7.563-1.224c-.346-.105-.57-.18-.405-.615.375-.977.42-1.804 0-2.404-.781-1.112-2.915-1.053-5.364-.03 0 0-.766.331-.571-.271.376-1.217.315-2.224-.27-2.809-1.338-1.337-4.869.045-7.888 3.08C1.309 10.87 0 13.273 0 15.348c0 3.981 5.099 6.395 10.086 6.395 6.536 0 10.888-3.801 10.888-6.82 0-1.822-1.547-2.854-2.915-3.284v.01zm1.908-5.092c-.766-.856-1.908-1.187-2.96-.962-.436.09-.706.511-.616.932.09.42.511.691.932.602.511-.105 1.067.044 1.442.465.376.421.466.977.316 1.473-.136.406.089.856.51.992.405.119.857-.105.992-.512.33-1.021.12-2.178-.646-3.035l.03.045zm2.418-2.195c-1.576-1.757-3.905-2.419-6.054-1.968-.496.104-.812.587-.706 1.081.104.496.586.813 1.082.707 1.532-.331 3.185.15 4.296 1.383 1.112 1.246 1.429 2.943.947 4.416-.165.48.106 1.007.586 1.157.479.165.991-.104 1.157-.586.675-2.088.241-4.478-1.338-6.235l.03.045z\"/></svg>"},"pandora":{"color":"#224099","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#224099\" d=\"M1.882 0v24H8.32a1.085 1.085 0 001.085-1.085v-4.61h1.612c7.88 0 11.103-4.442 11.103-9.636C22.119 2.257 17.247 0 12.662 0H1.882Z\"/></svg>"},"ebay":{"color":"#E53238","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#E53238\" d=\"M6.056 12.132v-4.92h1.2v3.026c.59-.703 1.402-.906 2.202-.906 1.34 0 2.828.904 2.828 2.855 0 .233-.015.457-.06.668.24-.953 1.274-1.305 2.896-1.344.51-.018 1.095-.018 1.56-.018v-.135c0-.885-.556-1.244-1.53-1.244-.72 0-1.245.3-1.305.81h-1.275c.136-1.29 1.5-1.62 2.686-1.62 1.064 0 1.995.27 2.415 1.02l-.436-.84h1.41l2.055 4.125 2.055-4.126H24l-3.72 7.305h-1.346l1.07-2.04-2.33-4.38c.13.255.2.555.2.93v2.46c0 .346.01.69.04 1.005H16.8a6.543 6.543 0 01-.046-.765c-.603.734-1.32.96-2.32.96-1.48 0-2.272-.78-2.272-1.695 0-.15.015-.284.037-.405-.3 1.246-1.36 2.086-2.767 2.086-.87 0-1.694-.315-2.2-.93 0 .24-.015.494-.04.734h-1.18c.02-.39.04-.855.04-1.245v-1.05h-4.83c.065 1.095.818 1.74 1.853 1.74.718 0 1.355-.3 1.568-.93h1.24c-.24 1.29-1.61 1.725-2.79 1.725C.95 15.009 0 13.822 0 12.232c0-1.754.982-2.91 3.116-2.91 1.688 0 2.93.886 2.94 2.806v.005zm9.137.183c-1.095.034-1.77.233-1.77.95 0 .465.36.97 1.305.97 1.26 0 1.935-.69 1.935-1.814v-.13c-.45 0-.99.006-1.484.022h.012zm-6.06 1.875c1.11 0 1.876-.806 1.876-2.02s-.768-2.02-1.893-2.02c-1.11 0-1.89.806-1.89 2.02s.765 2.02 1.875 2.02h.03zm-4.35-2.514c-.044-1.125-.854-1.546-1.725-1.546-.944 0-1.694.474-1.815 1.546z\"/></svg>"},"creativecommons":{"color":"#000000","svg":"<svg viewBox=\"0 0 24 24\"><path style=\"fill:var(--mbu-text,currentColor)\" d=\"M11.983 0c-3.292 0-6.19 1.217-8.428 3.485C1.25 5.819 0 8.844 0 12c0 3.189 1.217 6.148 3.522 8.45C5.827 22.75 8.822 24 11.983 24c3.16 0 6.222-1.25 8.593-3.583C22.815 18.214 24 15.287 24 12c0-3.255-1.186-6.214-3.458-8.483C18.238 1.217 15.275 0 11.983 0zm.033 2.17c2.7 0 5.103 1.02 6.98 2.893 1.843 1.841 2.83 4.274 2.83 6.937 0 2.696-.954 5.063-2.798 6.872-1.943 1.906-4.444 2.926-7.012 2.926-2.601 0-5.038-1.019-6.914-2.893-1.877-1.875-2.93-4.34-2.93-6.905 0-2.597 1.053-5.063 2.93-6.97 1.844-1.874 4.214-2.86 6.914-2.86zM8.68 8.278C6.723 8.278 5.165 9.66 5.165 12c0 2.38 1.465 3.722 3.581 3.722 1.358 0 2.516-.744 3.155-1.874l-1.491-.758c-.333.798-.839 1.037-1.478 1.037-1.105 0-1.61-.917-1.61-2.126 0-1.21.426-2.127 1.61-2.127.32 0 .96.173 1.332.97l1.597-.838c-.68-1.236-1.837-1.728-3.181-1.728zm6.932 0c-1.957 0-3.514 1.382-3.514 3.722 0 2.38 1.464 3.722 3.58 3.722 1.359 0 2.516-.744 3.155-1.874l-1.49-.758c-.333.798-.84 1.037-1.478 1.037-1.105 0-1.611-.917-1.611-2.126 0-1.21.426-2.127 1.61-2.127.32 0 .96.173 1.332.97l1.597-.838c-.68-1.236-1.837-1.728-3.181-1.728z\"/></svg>"},"commons":{"color":"#006699","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#006699\" d=\"M9.048 15.203a2.952 2.952 0 1 1 5.904 0 2.952 2.952 0 0 1-5.904 0zm11.749.064v-.388h-.006a8.726 8.726 0 0 0-.639-2.985 8.745 8.745 0 0 0-1.706-2.677l.004-.004-.186-.185-.044-.045-.026-.026-.204-.204-.006.007c-.848-.756-1.775-1.129-2.603-1.461-1.294-.519-2.138-.857-2.534-2.467.443.033.839.174 1.13.481C15.571 6.996 11.321 0 11.321 0s-1.063 3.985-2.362 5.461c-.654.744.22.273 1.453-.161.279 1.19.77 2.119 1.49 2.821.791.771 1.729 1.148 2.556 1.48.672.27 1.265.508 1.767.916l-.593.594-.668-.668-.668 2.463 2.463-.668-.668-.668.6-.599a6.285 6.285 0 0 1 1.614 3.906h-.844v-.944l-2.214 1.27 2.214 1.269v-.944h.844a6.283 6.283 0 0 1-1.614 3.906l-.6-.599.668-.668-2.463-.668.668 2.463.668-.668.6.6a6.263 6.263 0 0 1-3.907 1.618v-.848h.945L12 18.45l-1.27 2.214h.944v.848a6.266 6.266 0 0 1-3.906-1.618l.599-.6.668.668.668-2.463-2.463.668.668.668-.6.599a6.29 6.29 0 0 1-1.615-3.906h.844v.944l2.214-1.269-2.214-1.27v.944h-.843a6.292 6.292 0 0 1 1.615-3.906l.6.599-.668.668 2.463.668-.668-2.463-.668.668-2.359-2.358-.23.229-.044.045-.185.185.004.004a8.749 8.749 0 0 0-2.345 5.662h-.006v.649h.006a8.749 8.749 0 0 0 2.345 5.662l-.004.004.185.185.045.045.045.045.185.185.004-.004a8.73 8.73 0 0 0 2.677 1.707 8.75 8.75 0 0 0 2.985.639V24h.649v-.006a8.75 8.75 0 0 0 2.985-.639 8.717 8.717 0 0 0 2.677-1.707l.004.004.187-.187.044-.043.043-.044.187-.186-.004-.004a8.733 8.733 0 0 0 1.706-2.677 8.726 8.726 0 0 0 .639-2.985h.006v-.259z\"/></svg>"},"googleplay":{"color":"#414141","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#01875F\" d=\"M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z\"/></svg>"},"listenbrainz":{"color":"#353070","svg":"<svg viewBox=\"-3 4 152 152\"><path d=\"m70.354 7.823-61 35v74l61 35z\" fill=\"#353070\"/><path d=\"m75.354 7.823v144l61-35v-74z\" fill=\"#eb743b\"/><path d=\"m108.53 113.927a6.11 6.11 0 0 0 -8.631-.662 6.12 6.12 0 0 0 -2.087 5.396c-1.949.701-4.258 1.366-5.328 1.332-.822-.043-1.302-.345-2.224-.971-1.172-.795-2.418-1.512-4.149-1.847 2.936-2.761 6.009-6.83 8.584-12.834a6.15 6.15 0 0 0 5.039-2.972c1.724-2.896.773-6.659-2.124-8.394a6.133 6.133 0 0 0 -3.134-.864 6.154 6.154 0 0 0 -5.261 2.986 6.079 6.079 0 0 0 -.678 4.636 6.075 6.075 0 0 0 2.302 3.429c-4.053 9.218-9.219 13.08-12.565 14.685a2.016 2.016 0 0 0 -.361.168c-1.186.531-2.05.704-2.558.808v4c.275-.03 1.884-.118 4.247-1.192 5.347-1.357 6.839-.354 8.407.709 1.021.692 2.291 1.554 4.263 1.655.099.006.204.009.308.009 2.11 0 5.172-1.022 7.021-1.723a6.132 6.132 0 0 0 4.285 1.75 6.112 6.112 0 0 0 3.983-1.476 6.072 6.072 0 0 0 2.119-4.176 6.072 6.072 0 0 0 -1.458-4.452m-15.873-16.776a2.114 2.114 0 0 1 3.632 2.165 2.097 2.097 0 0 1 -1.817 1.032c-.379 0-.755-.105-1.084-.301a2.092 2.092 0 0 1 -.964-1.294 2.101 2.101 0 0 1 .233-1.602m12.602 22.363a2.121 2.121 0 0 1 -2.981-.225 2.116 2.116 0 0 1 .231-2.981 2.08 2.08 0 0 1 1.373-.512 2.117 2.117 0 0 1 2.109 2.278 2.086 2.086 0 0 1 -.732 1.44m1.045-81.487a6.088 6.088 0 0 0 -2.708-3.844 6.12 6.12 0 0 0 -3.264-.944 6.076 6.076 0 0 0 -5.174 2.85 6.108 6.108 0 0 0 .144 6.758c-3.646 4.124-8.707 4.314-9.943 4.293-3.692-1.604-7.234-2.164-10.005-2.317v3.996c2.442.144 5.553.686 8.748 2.136.005.002.01.002.015.005 3.445 1.562 6.334 3.927 8.607 7.041a6.364 6.364 0 0 0 -.381.538c-1.796 2.854-.943 6.643 1.903 8.444.98.622 2.111.951 3.269.951a6.105 6.105 0 0 0 5.183-2.851c1.806-2.851.951-6.642-1.908-8.453-1.384-.872-3.092-1.114-4.667-.755-1.538-2.155-3.323-4.017-5.345-5.567 2.517-.778 5.401-2.268 7.78-5.095a6.18 6.18 0 0 0 1.77.266 6.08 6.08 0 0 0 5.172-2.848 6.053 6.053 0 0 0 .804-4.604m-10.57 22.647a2.128 2.128 0 0 1 2.916-.656 2.12 2.12 0 0 1 .66 2.919 2.115 2.115 0 0 1 -2.919.661 2.128 2.128 0 0 1 -.657-2.924m6.379-20.187c-.6.951-1.937 1.271-2.912.653l-.096-.062a2.107 2.107 0 0 1 -.557-2.851 2.093 2.093 0 0 1 1.784-.98 2.11 2.11 0 0 1 1.781 3.24\" fill=\"#fffedb\"/><path d=\"m115 79.011a6.036 6.036 0 0 0 2.11 2.649 6.098 6.098 0 0 0 3.55 1.14 6.083 6.083 0 0 0 5.173-2.848 6.064 6.064 0 0 0 .805-4.605 6.103 6.103 0 0 0 -2.709-3.844 6.128 6.128 0 0 0 -3.266-.944c-.125 0-.25.008-.375.018-.71-3.158-.919-7.769.035-11.265.113.011.225.024.337.024a6.08 6.08 0 0 0 5.173-2.848 6.062 6.062 0 0 0 .805-4.604 6.103 6.103 0 0 0 -2.709-3.844 6.128 6.128 0 0 0 -3.266-.944 6.079 6.079 0 0 0 -5.173 2.85 6.104 6.104 0 0 0 1.025 7.764c.021.02.048.037.071.059-1.349 4.518-1.145 10.324-.036 14.417-.144.132-.294.254-.426.399a6.327 6.327 0 0 0 -.634.825 6.2 6.2 0 0 0 -.71 1.578c-3.371.488-5.198 1.671-6.824 2.729-2.035 1.324-3.961 2.572-9.636 2.666-1.963-.23-3.552-.178-5.29-.116-1.43.052-2.91.105-4.848.003-1.335-.071-2.104-.882-3.458-2.424-1.803-2.055-4.219-4.648-9.369-5.022v4c3.295.299 4.796 1.887 6.356 3.667 1.487 1.694 3.175 3.615 6.256 3.782 2.118.114 3.76.052 5.208.001 2.491-.092 4.453-.161 7.855.683 2.608.644 12.099 9.674 14.774 14.323-.109.142-.219.282-.314.434-1.743 2.755-1.026 6.385 1.62 8.251.072.052.151.104.283.191.981.621 2.11.948 3.267.948a6.081 6.081 0 0 0 5.173-2.849 6.06 6.06 0 0 0 .805-4.603 6.1 6.1 0 0 0 -2.709-3.845 6.128 6.128 0 0 0 -4.809-.749c-2.56-4.188-8.652-10.455-13.189-13.792 1.813-.628 3.05-1.436 4.212-2.188 1.427-.93 2.614-1.69 4.857-2.067m3.88-26.926a2.096 2.096 0 0 1 1.783-.98c.4 0 .79.113 1.125.325.481.304.813.775.937 1.33a2.08 2.08 0 0 1 -.28 1.584c-.597.951-1.938 1.273-2.912.653l-.093-.062a2.105 2.105 0 0 1 -.56-2.85m0 23.463a2.096 2.096 0 0 1 1.783-.98c.4 0 .79.112 1.125.326.481.304.813.774.937 1.329a2.083 2.083 0 0 1 -.28 1.585c-.597.95-1.938 1.272-2.912.652l-.093-.062a2.105 2.105 0 0 1 -.56-2.85m0 26.304a2.099 2.099 0 0 1 1.783-.98c.4 0 .79.113 1.125.326.481.304.813.775.937 1.33a2.08 2.08 0 0 1 -.28 1.584c-.597.951-1.938 1.271-2.912.653l-.093-.062a2.107 2.107 0 0 1 -.56-2.851\" fill=\"#fffedb\"/><path d=\"m106.304 40.031a6.088 6.088 0 0 0 -2.708-3.844 6.12 6.12 0 0 0 -3.264-.944 6.076 6.076 0 0 0 -5.174 2.85 6.108 6.108 0 0 0 .144 6.758c-3.646 4.124-8.707 4.314-9.943 4.293-3.692-1.604-7.234-2.164-10.005-2.317v3.996c2.442.144 5.553.686 8.748 2.136.005.002.01.002.015.005 3.445 1.562 6.334 3.927 8.607 7.041a6.206 6.206 0 0 0 -.381.538c-1.796 2.854-.943 6.643 1.903 8.444.98.622 2.111.951 3.269.951a6.105 6.105 0 0 0 5.183-2.851c1.806-2.851.951-6.642-1.908-8.453-1.384-.872-3.092-1.114-4.667-.755-1.538-2.155-3.323-4.017-5.345-5.567 2.517-.778 5.401-2.268 7.78-5.095a6.18 6.18 0 0 0 1.77.266 6.08 6.08 0 0 0 5.172-2.849 6.05 6.05 0 0 0 .804-4.603m-10.57 22.647a2.128 2.128 0 0 1 2.916-.656 2.12 2.12 0 0 1 .66 2.919 2.115 2.115 0 0 1 -2.919.661 2.128 2.128 0 0 1 -.657-2.924m6.379-20.187c-.6.951-1.937 1.271-2.912.653l-.096-.062a2.107 2.107 0 0 1 -.557-2.851 2.093 2.093 0 0 1 1.784-.98 2.11 2.11 0 0 1 1.781 3.24\" fill=\"#fffedb\"/><path d=\"m53.783 101.537c-.239 0-.48-.072-.691-.219a1.21 1.21 0 0 1 -.29-1.684c.273-.387.519-.799.73-1.227a9.028 9.028 0 0 0 -.501-8.961 1.208 1.208 0 1 1 2.032-1.307c2.176 3.389 2.42 7.736.633 11.34a11.833 11.833 0 0 1 -.92 1.547 1.204 1.204 0 0 1 -.993.511m5.556 2.877a1.207 1.207 0 0 1 -.968-1.922c.453-.615.854-1.279 1.198-1.973a13.243 13.243 0 0 0 -1.251-13.846 1.207 1.207 0 1 1 1.937-1.441 15.643 15.643 0 0 1 1.478 16.357c-.404.818-.88 1.604-1.414 2.33a1.213 1.213 0 0 1 -.98.495m-10.994-5.928a1.21 1.21 0 0 1 -1.045-1.802 4.802 4.802 0 0 0 .18-4.369 1.208 1.208 0 0 1 2.193-1.01 7.22 7.22 0 0 1 -.271 6.57 1.209 1.209 0 0 1 -1.057.611\" fill=\"#eb743b\"/><path d=\"m66.082 44.24c-10.12 0-20.365 3.656-26.736 9.543-6.886 6.361-10.521 16.245-10.348 27.989a3.99 3.99 0 0 0 -3.41 3.941v18.119a4 4 0 0 0 4 4h2.033c.316 0 .619-.047.914-.115v1.602c0 2.209 1.565 4 3.495 4h1.898c1.93 0 3.495-1.791 3.495-4v-29.669c0-2.209-1.565-4-3.495-4h-1.898c-1.717 0-3.138 1.42-3.432 3.287.065-1.854.204-3.651.435-5.096 1.154-7.232 4.119-13.268 8.688-17.488 5.664-5.232 15.226-8.613 24.361-8.613 1.042 0 3.241.043 4.277.143v-3.49c-1.2-.116-3.163-.153-4.277-.153zm-34.459 59.188a2.652 2.652 0 0 1 -2.651-2.65v-12.01a2.651 2.651 0 0 1 2.651-2.652h.913v17.312z\" fill=\"#fffedb\"/></svg>"},"globe":{"color":"#6f7d75","svg":"<svg viewBox=\"2 2 20 20\" fill=\"none\" stroke=\"#6f7d75\" stroke-width=\"1.8\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18\"/></svg>"},"vimeo":{"color":"#2CABE2","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"#2CABE2\" d=\"M426.667,34.133c-69.036,0-121.735,61.071-136.273,118.533c-1.59,6.288,4.463,12.115,10.69,10.276 c13.693-4.045,31.867-6.925,40.686,2.331c9.465,9.934,8.803,33.955-1.767,64.257c-15.401,44.146-45.632,84.343-59.578,86.284 c-4.809,0.671-8.572-0.22-11.849-2.797c-14.681-11.546-18.96-54.354-23.099-95.753c-6.606-66.082-14.094-140.98-62.461-165.164 C109.427,15.304,6.227,142.823,1.87,148.27c-2.079,2.599-2.458,6.17-0.969,9.147l17.067,34.133 c2.549,5.099,9.565,6.265,13.628,2.256c14.128-13.933,39.399-31.429,48.778-24.729c23.297,16.641,38.427,77.207,53.059,135.779 c21.249,85.057,43.22,173.01,97.679,173.01c57.819,0,130.474-60.703,179.189-117.511c29.339-34.213,54.224-71.316,71.965-107.298 C501.996,213.039,512,176.705,512,145.067C512,68.435,469.141,34.133,426.667,34.133z\"/><path fill=\"#0099D4\" d=\"M256.711,460.8c-54.458,0-76.429-87.953-97.678-173.01c-14.634-58.572-29.763-119.139-53.06-135.779 c-8.021-5.73-27.662,6.238-42.019,18.539c6.803-3.029,12.798-4.059,16.419-1.472c23.297,16.641,38.427,77.207,53.059,135.779 c21.249,85.057,43.22,173.01,97.679,173.01c30.55,0,65.242-16.95,98.356-41.316C304.493,451.404,279.454,460.8,256.711,460.8z\"/></svg>"},"juno":{"color":"#77b72b","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#77b72b\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">juno</text></svg>"},"tower":{"color":"#ffd400","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#ffd400\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#e60012\">TR</text></svg>"},"yesasia":{"color":"#2a8a3e","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#2a8a3e\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">YA</text></svg>"},"cat45":{"color":"#e8581f","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#e8581f\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#fff\">45</text></svg>"},"bbc":{"color":"#000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect y=\"7\" width=\"7\" height=\"10\" fill=\"#000\"/><rect x=\"8.5\" y=\"7\" width=\"7\" height=\"10\" fill=\"#000\"/><rect x=\"17\" y=\"7\" width=\"7\" height=\"10\" fill=\"#000\"/><g font-family=\"Arial,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\"><text x=\"3.5\" y=\"15\">B</text><text x=\"12\" y=\"15\">B</text><text x=\"20.5\" y=\"15\">C</text></g></svg>"},"castalbums":{"color":"#7b1e3a","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#7b1e3a\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">CA</text></svg>"},"bnf":{"color":"#1a4e8c","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#1a4e8c\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">BnF</text></svg>"},"dnb":{"color":"#003366","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#003366\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">DNB</text></svg>"},"ibdb":{"color":"#1e5aa8","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#1e5aa8\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"14\" fill=\"#fff\">★</text></svg>"},"loc":{"color":"#fff","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#fff\" stroke=\"#c9d3e0\"/><path d=\"M4 7c3-1.5 6-1.5 8 0v12c-2-1.5-5-1.5-8 0z\" fill=\"#1f4f8f\"/><path d=\"M12 7c2-1.5 5-1.5 8 0M12 10c2-1.5 5-1.5 8 0M12 13c2-1.5 5-1.5 8 0M12 16c2-1.5 5-1.5 8 0\" stroke=\"#1f4f8f\" stroke-width=\"1.4\" fill=\"none\"/></svg>"},"imvdb":{"color":"#e0283c","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#e0283c\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"15\" fill=\"#fff\">V</text></svg>"},"jlyric":{"color":"#3b8fd8","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#3b8fd8\"/><path d=\"M10 17.5a2.5 2.5 0 1 1-1-2V6l8-2v9.5a2.5 2.5 0 1 1-1-2V7.2l-6 1.5z\" fill=\"#fff\"/></svg>"},"livefans":{"color":"#f39800","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#f39800\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">LF</text></svg>"},"maniadb":{"color":"#333","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#333\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">mdb</text></svg>"},"musicmoz":{"color":"#4c7a34","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#4c7a34\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">MM</text></svg>"},"musiksammler":{"color":"#0d6eb4","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#0d6eb4\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">MS</text></svg>"},"musixmatch":{"color":"#ff6050","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"12\" fill=\"#ff6050\"/><path d=\"M6 7l6 5 6-5v10l-6-5-6 5z\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linejoin=\"round\"/></svg>"},"muziekweb":{"color":"#f08a00","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"#f08a00\"/><circle cx=\"12\" cy=\"12\" r=\"7.5\" fill=\"#fff\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\" fill=\"#f08a00\"/><circle cx=\"12\" cy=\"12\" r=\"1.8\" fill=\"#fff\"/></svg>"},"tiktok":{"color":"#000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#000\"/><g transform=\"translate(5.6 5.2) scale(.55)\"><path transform=\"translate(-.8 -.6)\" fill=\"#25f4ee\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/><path transform=\"translate(.8 .6)\" fill=\"#fe2c55\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/><path fill=\"#fff\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></g></svg>"},"aoty":{"color":"#888888","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\"><image width=\"64\" height=\"64\" href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAJU0lEQVR4nO1bbUxTWRp+771rLf2gLTKzVZvB7gYHLIJQxUhYoApigNkgOwwR/Igmi1+YrKJZFUxIiGSraKbJSNzhh87SxDAQHCOroEhK2AAKlUEscdAEFJeCI9bbb0S4+0Nagba3ve29xM3u86s97znvx3PPueec954D8D8OhGkDBEGgx48fD9PpdHKr1Sqz2+2rZmZmxJOTk3y73Q4AAGw2G5YuXWpCUXSMzWYPczgcnUwm01ZWVj5HEGSGSf8YIaCmpib4xo0bGXq9PstqtaYZjcbPCYKg5hiCQHBw8Csul3tXLBY37tu371ZGRoaRbl9pJeDw4cPr+/r6DhgMhjybzcajUzeHwzELhcLamJiYqkuXLj2kSy8tBOzdu3ejTqcre/PmzbaZGUZ7LKAoSoSEhDTLZLKyK1eu3A9UX0AEnD59emVnZ+e3IyMjXzMd+EJgGAYSiaR+06ZNf6moqPi3v3r8JiAvL6+wv7//nN1uF/irgw6w2WxcJpOdqKurq/anPWUClEol/86dO/8YGhrK9scgE0AQBKRS6fXs7OzdRUVFZkptqVQuLi6WajSaRoPBsIaai4sDkUg0kJqamqlUKod9beMzASdPnpTfunXrn2az+bd+ebdI4PF4Y1lZWZkVFRU+zRQ+EVBcXCy/e/dui9lsFgbm3uKAz+cbtm7dmnr+/HmvJHgloLi4WNra2tqN4/gyetxbHAgEgtebN2+Ov3DhwhBZPZRMqFQq+RqNpvG/LXgAABzHQzUaTaNSqeST1cPIhARB1Or1+j/Q69oHxMbGQkxMDERERIBIJILR0VHabdjt9s9ev34dMTw8XOupjschkJeXV9jd3f13up3Kz8+HgwcPwooVK+aVW61WUKvVoFQqabWHIAisX79+f21t7ffu5G57wNGjR1d2dXU1Tk1Nseh0pqCgAMrLy4HPd+2VS5YsAblcDmKxGO7du0enWcBxXLFnz54fOjo6TAtlbt8Bjx49+s5qtXJp9QIACgsLvdbJy8sDiURCq12LxcJ78ODBt+5kLgTs3Llz4/Pnz2lf5a1du9bnwBQKBd3mYXR09Ovdu3fHLyx3IeDJkydlTGxsqATFBAHT09OITqcrW1g+j4DCwsL1b9++3Ua7daAWVHJyMnC5tI9AMBqN244cORI7t2weAY8fPz7AxNOXSCQQHR1NqQ1TvUCr1R6eW+YkoKamJhjH8TzarYJ/wTBBAAAAjuPfNDc3O7uXk4CGhoYMutNYDnxKBNhsNv7ly5e/cvx3EjA2NpbFhEEulwvJycmU2wkEAkhISGDAo/mxogAfUtc2my2NCWPenmRXV5ffbf2F1WrdDLOrYBQA4MyZM783mUyfM2GMLIj6+npQq9V+tQ0EZrN5+blz534HMEtAb2+vnGre3leQBaFWq+H27dse5VKpFCIjI2n3iSAIaGtr2wAwSwCO41/SbgUAEhISQCDwnDPt7+8HAACTyWWJ7kRKSgrdbjlsfgnw8R0QzoQRsqf/9OlT5++bN2/6pSMQ2O32VQCzBExNTTGS5/PW/R24du2ax3qOHSIDkADMEmCz2YLo1h4ZGQlSqdSjfO7YHxgYINXFxDBwxOwggHYD3rruxMTEvP89PT1+6/IHjphJc4KBgMzp69evu5Q1NjaS6mKxaM3NOIECAAQF0TsCxGIxxMXFeZQ3NTW5lDU0NHisj2EY7b3AEbODAFrHgDdnW1paXMosFgsYjZ4//zNAgA0A4DcAABiGjdGpnMzZoaEhCA93P+u2t7dDZmYmZZ1+4iXARwKe0aWVxWKRvrWlUqnbIeANoaGhsGHDBuju7g7Au49gs9nDALNDICQk5BdatMKHJ4VhpJ8bAtJNF4RC4S8AswRER0drEYSe0zJMrdzo1I0gCCQmJnYDzG4JCYJAY2Nj9UajMeAd4f379yE0NDRQNR6Rnp4Oz54FNmL5fL6+r69vJQAQKAAAgiAzQUFBdwN1Lj4+ntHgAejpBRwOpxUACIDZlyAAgFgsbhwfHy8IRLG3Jau76c8d1qxZ4/LpzAGFQgHV1X6dhnFCLBY7V11OAnJycm4NDg6aA8kLkj2dV69ewf79+33SU15eDvn5+W5lGzduhGXLlrkspX0Fh8MxHThw4KZjNepcCu/atcsoEok8fkX1hvDwcFi9erVHOZXvfW1tbaTyQIaBUCj8MT093eL4P28vEBkZWYWiqF+pIW/d31tQc6HRaEjl/hKAYRgRHR393dyyeQRUV1c/FAqFzf4oT0pKIpV3dnb6rOv9+/eku8OUlBTwZ9oWCAS3q6qqfp5b5rIbjIiIKENR6pvEly9fepT19PSA2Uzp9Bq0t7d7lJlMJqCaw8QwjIiKiipbWO4SqVqtvh8WFvYTJe0AoFKpQKvVupVRefoOeCJgcnISSktLKeuTSCQ/Xb161WUd7XbNmp2d/a+RkZH9VA5ImM1mqKurg4mJCQgODgYWiwVGoxG0Wi2cOnWKssPj4+OAoiiEhoYCm82GwcFBqK2thZKSEujt7aWki8vlmpKSkjLcHZDwOJByc3P//PDhw++ZSpcvFhAEgbi4uEJPR2lJ3yRbtmxpGBoa2s6Ma4uDVatWNbS2tv7Jk5z0bbd9+/bdIpGIPGP5CUMkEg3k5OTsIatDSkBRUZE5MTExUyAQvKbXNeYhEAh+TUxMzPR2eNrrfKdSqYZTU1PTeTyegT73mAWPx3ujUCjSVSrVsLe6Pq8mTpw4EdfS0tKM4ziz270AIRAIflUoFOkXL170aarwOXXT0dGhLygoqB8fH0+z2+2f+e8icxCJRANpaWmKysrKJ7628evCRFNT0w8vXrzY/qlMkQiCQFhYWENOTs4eRi9MzEVubm6hTqf7m91uF/mrgw6w2WyDTCb7q79XZvzOXg4MDGgPHTpUYzAYvrBYLGsIgmD8EuZcYBhGSCSS+szMzD9WVVX5vtVcAFqc3rFjR/zg4GCZ0WjcNj09zSgRGIYRAoHgdlRUVJm7tT1V0OrssWPHYru6ug7jOP6NzWYjPadPFRwOxyQUCn+Uy+XfqVSqn7238A2MPK3m5mZudXX1V3q9PstisWw2m83LqR7ARFEUeDyensvlti5fvryxtLT05rp16yzeW1LDYoxbpKSk5AutVrvBcXl6enpa/O7du3mXp1kslgnDMOflablc3n327NkXMJu9/T8Ywn8AVr9kXG+HsnwAAAAASUVORK5CYII=\"/></svg>"},"muzikum":{"color":"#222","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#222\"/><path d=\"M6 15v-3a6 6 0 0 1 12 0v3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\"/><rect x=\"5\" y=\"14\" width=\"3.5\" height=\"5\" rx=\"1.5\" fill=\"#fff\"/><rect x=\"15.5\" y=\"14\" width=\"3.5\" height=\"5\" rx=\"1.5\" fill=\"#fff\"/></svg>"},"nla":{"color":"#00205b","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#00205b\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"8\" fill=\"#fff\">NLA</text></svg>"},"ocremix":{"color":"#1d1d1d","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#1d1d1d\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"10\" fill=\"#f58220\">OC</text></svg>"},"openlibrary":{"color":"#4a86c5","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#4a86c5\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#fff\">OPEN</text></svg>"},"googleplus":{"color":"#dd4b39","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#dd4b39\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"11\" fill=\"#fff\">G+</text></svg>"},"setlistfm":{"color":"#86c540","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#86c540\"/><path d=\"M10 17.5a2.5 2.5 0 1 1-1-2V6l8-2v9.5a2.5 2.5 0 1 1-1-2V7.2l-6 1.5z\" fill=\"#fff\"/></svg>"},"snac":{"color":"#1c5873","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#1c5873\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#f3e4c5\">SNAC</text></svg>"},"sonyjp":{"color":"#000","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#000\"/><text x=\"12\" y=\"12\" dy=\".36em\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-weight=\"700\" font-size=\"7\" fill=\"#fff\">SONY</text></svg>"},"whosampled":{"color":"#ffe500","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><rect width=\"24\" height=\"24\" rx=\"5\" fill=\"#ffe500\"/><circle cx=\"7\" cy=\"12\" r=\"5\" fill=\"#333\"/><circle cx=\"17\" cy=\"12\" r=\"5\" fill=\"#333\"/><circle cx=\"7\" cy=\"12\" r=\"1.2\" fill=\"#fff\"/><circle cx=\"17\" cy=\"12\" r=\"1.2\" fill=\"#fff\"/></svg>"},"worldcat":{"color":"#888888","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><g fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M12 4a8 8 0 0 1 7 4\" stroke=\"#6b3fa0\"/><path d=\"M20 12a8 8 0 0 1-4 7\" stroke=\"#e07b25\"/><path d=\"M12 20a8 8 0 0 1-7-4\" stroke=\"#3a9a3a\"/><path d=\"M4 12a8 8 0 0 1 4-7\" stroke=\"#1a7ab8\"/><path d=\"M17 6a8 8 0 0 1 2.5 8\" stroke=\"#b0207e\"/></g></svg>"},"juchify":{"color":"#d54055","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\"><image width=\"48\" height=\"48\" href=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4Ij48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImJnIiBjeD0iNTAlIiBjeT0iNDYlIiByPSI2NiUiPjxzdG9wIHN0b3AtY29sb3I9IiM2MzIyMzgiLz48c3RvcCBvZmZzZXQ9Ii40MyIgc3RvcC1jb2xvcj0iIzQyMWUyYyIvPjxzdG9wIG9mZnNldD0iLjc4IiBzdG9wLWNvbG9yPSIjMjUxYTIyIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTcxMjE4Ii8+PC9yYWRpYWxHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InJlZCIgeDE9IjAiIHkxPSIwIiB4Mj0iLjgiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjZTQ1YjZjIi8+PHN0b3Agb2Zmc2V0PSIuMzgiIHN0b3AtY29sb3I9IiNkNTQwNTUiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjYzMzMzUwIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjYTgyZDQ4Ii8+PC9saW5lYXJHcmFkaWVudD48cmFkaWFsR3JhZGllbnQgaWQ9ImxpZ2h0Ij48c3RvcCBzdG9wLWNvbG9yPSIjZjE2YjdiIiBzdG9wLW9wYWNpdHk9Ii43Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZjE2YjdiIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD0ic2hhZGUiPjxzdG9wIHN0b3AtY29sb3I9IiM4ZTE3M2IiIHN0b3Atb3BhY2l0eT0iLjY1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjOGUxNzNiIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYmFzZSIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNmNmM5ZDQiLz48c3RvcCBvZmZzZXQ9Ii4yMyIgc3RvcC1jb2xvcj0iI2U4ZDRkYyIvPjxzdG9wIG9mZnNldD0iLjQ2IiBzdG9wLWNvbG9yPSIjYzVjYWNhIi8+PHN0b3Agb2Zmc2V0PSIuNzciIHN0b3AtY29sb3I9IiM5YjhkOTUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM4MDYzNmYiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGlkPSJzaWxob3VldHRlIiBkPSJNMjcuNCA5LjIgQzI4LjggOS4xIDI5IDExLjQgMjggMTMuMSBDMjcuMyAxNC43IDI1LjYgMTUuNCAyNS42IDE3LjQgQzI1LjYgMjAgMjguMSAyMSAyOS45IDIzLjEgQzMyLjEgMjUuNiAzMi41IDI4LjEgMzAuMSAzMC40IEMyOC41IDMyIDI1LjMgMzIgMjIuNyAzMS44IEMxOS41IDMyIDE2LjcgMzAuNSAxNi4xIDI3LjcgQzE1LjQgMjUuMyAxNi40IDIzLjYgMTguNCAyMi4yIEMxNy44IDE5LjkgMTguNiAxNy43IDIwLjEgMTUuNyBDMjAuNSAxMy4yIDIzIDExLjEgMjcuNCA5LjJaIi8+PGNsaXBQYXRoIGlkPSJjbGlwIj48dXNlIGhyZWY9IiNzaWxob3VldHRlIi8+PC9jbGlwUGF0aD48L2RlZnM+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiBmaWxsPSJ1cmwoI2JnKSIvPjx1c2UgaHJlZj0iI3NpbGhvdWV0dGUiIGZpbGw9InVybCgjcmVkKSIvPjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwKSI+PGVsbGlwc2UgY3g9IjI1LjgiIGN5PSIxMi41IiByeD0iNCIgcnk9IjUiIGZpbGw9InVybCgjbGlnaHQpIi8+PGVsbGlwc2UgY3g9IjIwLjYiIGN5PSIxOC41IiByeD0iMy44IiByeT0iNi41IiBmaWxsPSJ1cmwoI2xpZ2h0KSIvPjxlbGxpcHNlIGN4PSIyNCIgY3k9IjIzLjciIHJ4PSI0IiByeT0iNSIgZmlsbD0idXJsKCNsaWdodCkiLz48ZWxsaXBzZSBjeD0iMTkuNCIgY3k9IjI4IiByeD0iNCIgcnk9IjQiIGZpbGw9InVybCgjbGlnaHQpIi8+PGVsbGlwc2UgY3g9IjI1LjUiIGN5PSIxNy4zIiByeD0iNCIgcnk9IjQiIGZpbGw9InVybCgjc2hhZGUpIi8+PGVsbGlwc2UgY3g9IjI4LjUiIGN5PSIyNyIgcng9IjQiIHJ5PSI0IiBmaWxsPSJ1cmwoI3NoYWRlKSIvPjwvZz48cGF0aCBkPSJNMTguMiAzMS43IFEyNCAzMCAyOS45IDMxLjcgTDMwIDMzLjEgUTI5LjMgMzQuOCAyNi40IDM1LjcgUTI1LjEgMzcgMjMuMiAzNi42IFEyMS43IDM2LjUgMjEgMzUuNSBRMTguNCAzNC45IDE4IDMzLjFaIiBmaWxsPSJ1cmwoI2Jhc2UpIi8+PC9zdmc+\"/></svg>"}};
  function stIcon(name, size) { var i = ST_ICONS[name]; if (!i) return ''; size = size || 16; return i.svg.replace(/<svg\b([^>]*)>/, function (m, a) { a = a.replace(/\s(?:width|height)="[^"]*"/g, ''); var ns = /\bxmlns=/.test(a) ? '' : ' xmlns="http://www.w3.org/2000/svg"'; return '<svg' + a + ns + ' width="' + size + '" height="' + size + '">'; }); }
  function stColor(name) { return (ST_ICONS[name] && ST_ICONS[name].color) || ''; }
  // </ST-ICONS>
  // Provider badge icon for a domain. Known music platforms use the SHARED inline icon
  // (as a data-URI, so it drops straight into the existing <img src>) — consistent with
  // Platform Check / ISRC Scout / Credit Hoarder. Everything else falls back to Google's
  // favicon service (a real icon for any domain, unlike a 404-prone /favicon.ico guess).
  const ICON_DOMAIN = { 'vgmdb.net': 'vgmdb', 'juno.co.uk': 'juno', 'junodownload.com': 'juno', 'audiomack.com': 'audiomack', 'music.amazon.com': 'amazonmusic', 'amazon.com': 'amazon', 'music.apple.com': 'apple', 'itunes.apple.com': 'apple', 'apple.com': 'apple', 'deezer.com': 'deezer', 'spotify.com': 'spotify', 'tidal.com': 'tidal', 'qobuz.com': 'qobuz', 'bandcamp.com': 'bandcamp', 'discogs.com': 'discogs', 'beatport.com': 'beatport', 'volumo.com': 'volumo', 'hdtracks.com': 'hdtracks' };
  // our theme's text colour, resolved — an icon drawn in it (Tidal's) has no CSS inside an <img>
  const provIconInk = () => { try { const p = document.createElement('span'); p.style.color = 'var(--mbu-text, #222)'; document.body.appendChild(p); const c = getComputedStyle(p).color; p.remove(); return c || '#222'; } catch (e) { return '#222'; } };
  const provIconUrl = d => {
    const host = String(d || '').toLowerCase().replace(/^www\./, '');
    // an icon drawn in the text colour (Tidal's) has no text colour inside an <img>: give it the page's
    for (const dom in ICON_DOMAIN) if (host === dom || host.endsWith('.' + dom)) return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(stIcon(ICON_DOMAIN[dom], 32).replace(/var\(--mbu-text,currentColor\)|currentColor/g, provIconInk()));
    return `https://www.google.com/s2/favicons?sz=64&domain=${d}`;
  };
  function providerOf(url) { let u; try { u = new URL(url); } catch (e) { return null; } return ART_PROVIDERS.find(x => x.re.test(u.hostname) && (!x.path || x.path(u))) || null; }
  // ALL of the release/event's external link URLs (one WS2 fetch, cached) — used both by
  // the recognised-provider list and by #250 custom-provider link matching.
  // #530 (majkinetor): "Cover art URLs not available randomly" — the popover said
  // "No supported platforms linked on this release" while MB's own tab offered
  // "Import from Discogs" at the same moment, so the link was certainly there.
  // The old code cached [] whenever the request FAILED (503, offline, throw),
  // and [] is truthy, so that "this release has no links" verdict stuck for the
  // rest of the page. MusicBrainz 503s often enough that one unlucky request
  // silently disabled sourcing — hence "switching back & forth usually fixes it"
  // (a reload retries) "but not always" (it can fail again).
  //
  // Now: transient failures retry with backoff, a failure is NEVER cached as an
  // answer, and concurrent callers share one in-flight request instead of
  // racing each other into MB's rate limiter.
  let _urlRels = null, _urlRelsInflight = null;
  async function releaseUrlsRaw() {
    const id = mbnRid();   // one request, every try: the Gate log groups them by it
    for (let attempt = 1; ; attempt++) {
      let r = null;
      try {
        // through the shared request gate (#633): its slot, and a hold after a 429/503 that the retry waits out
        const label = `/ws/2/${ENT.kind}/${MBID}?inc=url-rels`, gateLog = (lv, m) => asLog[lv === 'warn' ? 'warn' : 'info'](m);   // the answer carries the label too: the Gate log pairs the two by it
        // mbnFetch: the shared cache and a read already in flight answer it too, and it retries a 429/503 itself
        r = await mbnFetch(`${location.origin}/ws/2/${ENT.kind}/${MBID}?inc=url-rels&fmt=json`, { headers: { Accept: 'application/json' } }, { label, log: gateLog, id });
        if (r && (r.status === 429 || r.status === 503)) { asLog.warn(`Links: MusicBrainz still answered ${r.status} — sourcing left unknown, not "no links"`); return null; }
      } catch (e) {
        if (attempt >= 4) { asLog.warn(`Links: could not reach MusicBrainz (${e.message}) — sourcing left unknown, not "no links"`); return null; }
      }
      if (r && r.ok) {
        const j = await r.json();
        const urls = [...new Set(((j && j.relations) || []).filter(rel => !rel.ended).map(rel => rel.url && rel.url.resource).filter(Boolean))];
        // ended links (MB's "+1 ended") are dead stores: no source from them (majkinetor, 2026-11-28)
        // #530 (majkinetor): "Please make detailed log about this." Log what MB
        // actually returned, so a report never again comes down to guessing
        // whether the fetch failed, returned nothing, or returned links whose
        // domain simply isn't a recognised art provider.
        asLog.info(`Links: MusicBrainz returned ${((j && j.relations) || []).length} relationship(s), ${urls.length} URL(s)`
          + (attempt > 1 ? ` (after ${attempt} attempts)` : ''));
        urls.forEach(u => { const pr = providerOf(u); asLog.debug(`  link ${u} → ${pr ? pr.name : 'no art provider for this domain'}`); });
        return urls;
      }
      // 404 means the entity genuinely isn't there; anything else transient is worth a retry
      if (r && r.status === 404) return [];
      if (attempt >= 4) { asLog.warn(`Links: MusicBrainz returned ${r ? r.status : 'no response'} — sourcing left unknown, not "no links"`); return null; }
      const wait = Number(r && r.headers.get('Retry-After')) * 1000 || (500 * attempt + Math.floor(Math.random() * 400));
      asLog.debug(`Links: got ${r ? r.status : 'network error'}, retrying (${attempt}/3) in ${Math.round(wait)}ms`);
      await new Promise(res => setTimeout(res, Math.min(wait, 8000)));
    }
  }
  // #530 follow-up (majkinetor: "it actually showed now, but it took 10+
  // seconds"). MusicBrainz's WS2 is intermittently very slow — 28s and 43s
  // responses show up in his logs — and the links are ALREADY on the page:
  // MB renders them in `ul.external_links`, which measures at 0ms against ~200ms
  // for the API on a good day and far worse on a bad one. So read the page
  // first and treat the network as enrichment rather than the source of truth.
  //
  // Careful: a release page renders MORE than one of these. The sidebar has
  // "External links" (the release's own) AND "Release group external links",
  // and both use `ul.external_links`. Scooping every block attributed the
  // release group's Discogs *master* to the release and offered "Import from
  // Discogs" on a release that has no Discogs link at all (majkinetor, #530:
  // "Discogs is mistakenly added here"). Only the block under the entity's own
  // heading counts — the prefixed ones belong to a different entity. #722 Which list
  // is the entity's own is told by structure, not by the heading's English text
  // (mbpReleaseLinkList; an event page has one list, its own). When that can't be
  // told, the page gives nothing and the links come from WS2.
  function pageLinks() {
    try {
      const own = mbpReleaseLinkList(PAGE_DOC);   // embedded: the shown release's fetched page, not the host page
      const skipped = [...PAGE_DOC.querySelectorAll('ul.external_links')].filter(ul => ul !== own).flatMap(ul => [...ul.querySelectorAll('li a[href]')].map(a => a.href));
      if (skipped.length) asLog.debug(`Links: ignoring ${skipped.length} link(s) of another entity, or of a list not told apart (${skipped.join(', ')})`);
      return [...new Set(mbpReleaseLinks(PAGE_DOC))];
    } catch (e) { return []; }
  }
  async function releaseUrls() {
    if (_urlRels) return _urlRels;
    const dom = pageLinks();
    if (dom.length) {
      _urlRels = dom;
      asLog.info(`Links: ${dom.length} link(s) read from the page (no request needed)`);
      dom.forEach(u => { const pr = providerOf(u); asLog.debug(`  link ${u} → ${pr ? pr.name : 'no art provider for this domain'}`); });
      // still ask MB in the background — the sidebar can omit links, and the
      // answer refreshes the count without anyone waiting on it.
      if (!_urlRelsInflight) {
        const forId = MBID;
        _urlRelsInflight = releaseUrlsRaw().finally(() => { _urlRelsInflight = null; });
        _urlRelsInflight.then(extra => {
          if (!extra || forId !== MBID || !_urlRels) return;   // another release was shown meanwhile
          const merged = [...new Set([..._urlRels, ...extra])];
          if (merged.length !== _urlRels.length) {
            asLog.info(`Links: MusicBrainz added ${merged.length - _urlRels.length} link(s) the page did not list`);
            _urlRels = merged; _provLinks = null; refreshSrcCount();
          }
        }).catch(() => {});
      }
      return _urlRels;
    }
    if (!_urlRelsInflight) {
      asLog.debug(`Links: reading ${ENT.kind} relationships from /ws/2/${ENT.kind}/${MBID}?inc=url-rels`);
      _urlRelsInflight = releaseUrlsRaw().finally(() => { _urlRelsInflight = null; });
    }
    const forId = MBID, got = await _urlRelsInflight;
    if (forId !== MBID) return releaseUrls();   // another release was shown meanwhile
    if (got) _urlRels = got;      // only a real answer is remembered
    return got || [];
  }
  // Did we actually manage to read the links? The popover needs to tell "MB says
  // none" apart from "we could not ask", which is the whole point of #530.
  function urlRelsKnown() { return _urlRels !== null; }
  // the release/event's external links → the recognised art providers, deduped
  async function artProviderLinks() {
    const urls = await releaseUrls();
    // One entry per provider. Reading links off the page (see releaseUrls) picks
    // up sibling links the API did not return — a Discogs *master* alongside the
    // *release*, say — and two identically-labelled "Import from Discogs"
    // buttons is worse than one. Prefer the release-level URL when both exist.
    const byProv = new Map();
    for (const u of urls) {
      const prov = providerOf(u); if (!prov) continue;
      const cur = byProv.get(prov.name);
      const isMaster = /\/master\//i.test(u);
      if (!cur || (/\/master\//i.test(cur.url) && !isMaster)) byProv.set(prov.name, { name: prov.name, url: u, icon: provIconUrl(prov.domain) });
    }
    const out = [...byProv.values()];
    // Say which of the three cases this is, every time — "0 providers" reads
    // very differently depending on whether the links could be read at all.
    if (!urlRelsKnown()) asLog.warn(`Links: could not read this ${ENT.kind}'s links — sourcing unavailable (NOT "no links")`);
    else if (!urls.length) asLog.info(`Links: this ${ENT.kind} has no external links at all`);
    else asLog.info(`Links: ${out.length} art provider(s) matched from ${urls.length} link(s)`
      + (out.length ? ' — ' + out.map(x => x.name).join(', ') : ' — none of the linked domains is a supported provider'));
    return out;
  }
  // #250 (vzell) custom providers whose declared `match` hits a link on THIS release,
  // each with the matched URL(s). A provider that declared no match is always offered.
  async function matchedCustomProviders() {
    const links = await releaseUrls();
    return _customProviders
      .map(p => ({ p, urls: p.match ? links.filter(u => { try { return p.match(u); } catch (e) { return false; } }) : [] }))
      .filter(x => !x.p.match || x.urls.length);
  }
  let _provLinks = null;   // fetched once per page; reused by the button count + the popover
  function getProvLinks() { if (_provLinks) return Promise.resolve(_provLinks); const forId = MBID; return artProviderLinks().then(l => forId === MBID ? (_provLinks = l) : getProvLinks()); }
  // the count on the Source button = built-in linked platforms + matched custom providers
  // (#270 — it was only counting the platforms, so "URL (1)" showed beside a 3-button popover).
  // Re-run on render and whenever a provider registers (which may happen after the toolbar built).
  function refreshSrcCount() {
    const src = document.querySelector('.as-src'); const n = src && src.querySelector('.as-src-n'); if (!n) return;
    const pg = src.querySelector('.as-src-pg');
    Promise.all([getProvLinks(), matchedCustomProviders(), otherPageLinks()]).then(([l, m, o]) => {
      const total = l.length + m.length;
      n.textContent = total ? String(total) : '';
      // the outlined count: the release's other pages ("All images from"), apart from the
      // sources, since the right and middle clicks leave them out
      if (pg) pg.textContent = o.length ? String(o.length) : '';
      const pages = o.length ? `\nOutlined: ${o.length} other linked page${o.length > 1 ? 's' : ''} to take all images from, in this panel` : '';
      // #558: the tooltip has to advertise the right-click shortcut — an invisible
      // one nobody is told about is one nobody uses.
      src.dataset.tip = total
        ? `Source ${ENT.noun} — ${total} source${total > 1 ? 's' : ''}\nLinked platform${l.length === 1 && !m.length ? '' : 's'}, registered providers, or any URL`
          + `\nRight-click: import from all ${total} at once, without opening this panel`
          + `\nMiddle-click: import from all, keeping only the best cover (the highest resolution, then the smallest file)` + pages
        : `Source ${ENT.noun}\nFrom a linked platform, a registered provider, or any URL` + pages;
    }).catch(() => {});
  }
  // #558 (majkinetor): "Currently I have to open popup and click import all (or
  // provider). I almost always use import all so it could be run faster with
  // right click on the button."
  //
  // "All" means every source the popover offers — the release's linked platforms
  // AND the custom providers registered by other scripts (#250) whose match hits
  // this release. That is also what the button's own "(N)" count has always meant
  // (refreshSrcCount sums both), whereas the popover's "Import all N sources"
  // button counted only the linked platforms and quietly skipped the providers.
  // Both go through here now, so the count, the button and the right click agree.
  function allSources() {
    return Promise.all([getProvLinks(), matchedCustomProviders()])
      .then(([provs, custom]) => {
        // #1090 an interactive source (it opens a tab) is for the popover only, never the bulk imports or MC
        const skip = (provs || []).filter(p => (providerOf(p.url) || {}).interactive);
        if (skip.length) asLog.debug(`Skipping interactive source(s) in bulk import: ${skip.map(p => p.name).join(', ')}`);
        provs = (provs || []).filter(p => !skip.includes(p));
        return { provs, custom: custom || [], total: provs.length + (custom || []).length };
      });
  }
  function sourceFromAll(all) {
    all.provs.forEach(p => sourceFromUrl(p.url, { name: p.name, icon: p.icon }));   // one sourcing slot per provider
    all.custom.forEach(x => sourceFromProvider(x.p, x.urls));
    asLog.info(`Sourcing from all ${all.total} source(s): ${[...all.provs.map(p => p.name), ...all.custom.map(x => x.p.name)].join(', ')}`);
  }
  // right-click the toolbar's URL button — import from everything without opening
  // the popover. With nothing to import there is nothing to shortcut, so fall back
  // to opening the popover: "By URL" is still in there, and silently doing nothing
  // to a deliberate click reads as a broken button. #558
  function sourceAllFromButton(btn) {
    allSources().then(all => {
      if (!all.total) { toast(`No sources found on this ${ENT.kind} — opening the panel`, 3500); openSourcePop(btn); return; }
      toast(`⬇ Importing from ${all.total} source${all.total > 1 ? 's' : ''}…`);
      sourceFromAll(all);
    }).catch(e => { asLog.warn('right-click import all failed: ' + (e && e.message)); openSourcePop(btn); });
  }
  // #667 (majkinetor): "Implement middle click on URL button so that it automatically chooses
  // the best image - highest resolution lowest size. Only one cover is added as a result."
  // Import from all (#558), wait until every sourcing slot is gone and the new covers have
  // their dimensions, then pick max pixels (ties → fewest bytes) and drop the other imported covers outright.
  // The pick carries _bestOf so its edit note says Art Station chose it.
  // each source's first image to arrive: its front, as the sources give no types (#702)
  function frontsOf(items) {
    const firstOf = new Map();
    items.slice().sort((a, b) => (a._seq || 0) - (b._seq || 0)).forEach(x => { const k = x._provUrl || x._provider || x.id; if (!firstOf.has(k)) firstOf.set(k, x); });
    return [...firstOf.values()];
  }
  if (mbuTestHooks()) (window.__asTest || (window.__asTest = {})).best = { frontsOf, pickBest: c => pickBest(c) };
  // #972 by real size: an enlarged file counts at the size it was made from, and loses a near tie to a genuine one
  const realArea = x => isUp(x) ? x._realW * x._realH : x.w * x.h;
  function pickBest(cands) {
    return cands.slice().sort((a, b) => {
      const A = realArea(a), B = realArea(b);
      if (isUp(a) !== isUp(b) && Math.abs(A - B) <= 0.02 * Math.max(A, B)) return isUp(a) ? 1 : -1;
      return (B - A) || ((a.bytes || Infinity) - (b.bytes || Infinity));
    })[0];
  }
  function sourceBestFromButton(btn) {
    allSources().then(all => {
      if (!all.total) { toast(`No sources found on this ${ENT.kind} — opening the panel`, 3500); openSourcePop(btn); return; }
      sourceBest(all);
    }).catch(e => { asLog.warn('middle-click best cover failed: ' + (e && e.message)); openSourcePop(btn); });
  }
  function sourceBest(all, onDone) {   // onDone(best or null), #680 Mission Control's frame
    onDone = onDone || (() => {});
    {
      const before = new Set(MODEL.map(x => x.id));
      toast(`⬇ Importing from ${all.total} source${all.total > 1 ? 's' : ''}, keeping the best…`);
      asLog.info(`Best cover: importing from ${all.total} source(s), will keep the best one`);
      sourceFromAll(all);
      const t0 = Date.now(); let idleSince = 0;
      // #772: a self-ending setTimeout chain, not setInterval: in Violentmonkey on Firefox an interval can outlive its
      // clearInterval (#680), and a second pass found only the best left, so it emptied the stores' other images
      // that Mission Control had already been offered
      const next = () => setTimeout(tick, 500);
      const tick = () => {
        const busy = MODEL.some(x => x._sourcing);
        const fresh = MODEL.filter(x => !before.has(x.id) && x._new && !x._sourcing && !x._del && !x._pdf);
        const sized = fresh.every(x => x.w > 0);
        if (busy || !sized) { idleSince = 0; if (Date.now() - t0 < 240000) { next(); return; } }
        else if (!idleSince) { idleSince = Date.now(); next(); return; }   // one more beat for late arrivals
        else if (Date.now() - idleSince < 1000) { next(); return; }
        // majkinetor: "discogs doesn't have types, 1st one to come is front". A source's other
        // images are its back, inserts, a tracklist scan…, so only each source's first competes.
        const cands = frontsOf(fresh.filter(x => x.w > 0));
        const notFront = fresh.filter(x => x.w > 0 && !cands.includes(x));
        if (notFront.length) asLog.info(`Best cover: only each source's first image counts as its front; left out ${notFront.length} more (${notFront.map(x => `${x._provider || x.id} ${x.w}×${x.h}`).join(', ')})`);
        asLog.debug(`Best cover: candidates ${cands.map(x => `${x._provider || x.id} ${x.w}×${x.h} ${x.bytes || '?'}b`).join(', ') || '(none)'}${busy ? ' (timed out while still sourcing)' : ''}`);
        if (!cands.length) { toast('No cover could be imported', 4000); onDone(null); return; }
        finish(cands);   // #972 an enlarged file counts by its real size once a check has found it
      };
      const real = x => isUp(x) ? ` (≈${x._realW}×${x._realH})` : '';
      const finish = cands => {
        const best = pickBest(cands);
        best._bestOf = cands.length;
        best._found = cands.map(x => ({ provider: x._provider || '', w: x.w || 0, h: x.h || 0, bytes: x.bytes || 0, url: x._provImageUrl || '' }));   // #751
        asLog.info(`Best cover: ${best._provider || best.id} ${best.w}×${best.h}${real(best)} (${best.bytes ? fmtBytes(best.bytes) : '?'}) of ${cands.length}${cands.some(isUp) ? `; enlarged: ${cands.filter(isUp).map(x => `${x._provider || x.id} ${x.w}×${x.h}${real(x)}`).join(', ')}` : ''}`);
        // the losers are removed outright, not marked for removal — they never show up at all
        const drop = MODEL.filter(x => !before.has(x.id) && x !== best && !x._sourcing);
        // #772: in Mission Control's frame they are the store's other images: #784 they stay in the gallery, left out
        // (in their own section) until taken in
        if (MC_FRAME) _mcPool = drop.filter(x => x._new && !x._del && !x._pdf && x.w > 0);
        _mcPool.forEach(x => { x._del = true; x._sel = false; x._mcPool = x._mcOffer = true; });
        const gone = drop.filter(x => !_mcPool.includes(x));
        gone.forEach(x => { try { if (x._file) URL.revokeObjectURL(x._file); } catch (e) {} });
        MODEL = MODEL.filter(x => !gone.includes(x)); MODEL.forEach((x, i) => x.order = i);
        asLog.info(`Best cover: removed the other ${gone.length} imported ${gone.length === 1 ? ITEM : ITEMS}${gone.length ? ` (${gone.map(x => `${x._provider || x.id} ${x.w}×${x.h}`).join(', ')})` : ''}${_mcPool.length ? `; ${_mcPool.length} left out for Mission Control's gallery` : ''}`);
        toast(cands.length > 1 ? `Kept the best of ${cands.length}: ${best._provider || ''} ${best.w}×${best.h}${real(best)}` : `Only one cover found — ${best._provider || 'kept'}`);
        render();
        onDone(best);
      };
      next();
    }
  }
  // the preview (500 px) and the full image for Mission Control's full-screen view: the file
  // itself up to 12 MB, or 2400 px across above that
  function scaled(bmp, n, q) {
    const k = Math.min(1, n / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', q);
  }
  const asData = b => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => rej(fr.error); fr.readAsDataURL(b); });
  // #772: a picture's fingerprint, a 64-bit difference hash of its 9×8 grey thumbnail: two files of the
  // same picture (another size, another scan's compression) differ in a few bits, different pictures in many
  // drawn straight to 9×8 the browser samples rather than averages, so a 250px thumbnail and the 600px file of the
  // same picture came out 7-10 bits apart on a low-contrast disc (#772); drawn to 72×64 and averaged in 8×8 blocks
  // they are 1-2 apart, while different pictures stay 20 and more apart
  function dHash(bmp) {
    const W = 72, H = 64, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(bmp, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data, lum = new Float64Array(72);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; lum[(y >> 3) * 9 + (x >> 3)] += d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114; }
    let bits = '';
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += lum[y * 9 + x] > lum[y * 9 + x + 1] ? '1' : '0';
    return bits;
  }
  const hamming = (a, b) => { let n = 0; for (let i = 0; i < 64; i++) if (a[i] !== b[i]) n++; return n; };
  const SAME_PICTURE = 6;   // at most this many bits apart: the same picture
  // a nearly flat picture (a black back, a blank page) has a hash of nearly all one bit: it would match every other
  // flat one, so it is compared with nothing
  const flatHash = h => { const ones = h.split('1').length - 1; return ones < 4 || ones > 60; };
  // ── #972 upscaled pictures ────────────────────────────────────────────────
  // A store's big file is at times a smaller picture enlarged (Tidal's 3000 from a 1500 master): big, but no
  // sharper. A picture holds detail only up to its real size, so shrinking it to that size and enlarging it again
  // leaves its edges as they were, while a smaller size softens them. Each picture over UP_MIN px that has a smaller
  // copy of the same picture (dHash) in the gallery is measured: the width of its step edges after a round trip
  // through size S, over their width as it is (rb), is taken at 0.9 of its size and at each copy's real size; the
  // first copy size, largest first, at which rb has stopped growing (the log-log slope from 0.9 under UP_SLOPE) is
  // its real size. Pictures are taken smallest first, so an enlarged copy counts with its own real size (Spotify's
  // 2000 → 1440 before the 3000s). Slow, so it runs only from the toolbar's Upscaled? button, one picture at a
  // time, results kept in GM storage; the card being measured shows its progress.
  const UP_MIN = upMin(), UP_GAIN = 1.25, UP_SLOPE = 0.3, UP_GRID = 6, UP_TILE = 256, UP_R = 8, UP_MINC = 80, UP_PERP = 2, UP_TOP = 0.08, UP_MIN_SITES = 20, UP_CAP = 200;
  // declarations, not consts: a card's size line asks before this part of the script has run
  function upMin() { return 1600; }
  function isUp(it) { return it._realW > 0; }
  // the pictures a check can judge: over 1600 px
  function upBigs() { return MODEL.filter(x => !x._del && !x._pdf && !x._sourcing && Math.max(x.w || 0, x.h || 0) > upMin()); }
  var _upBusy = null, _upStop = false, _upStage = '';   // var: the toolbar asks before this part of the script has run
  function upSvg() { return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="13" width="8" height="8" rx="1"/><path d="M3 9V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-5"/><path d="M14 10l5-5M14 5h5v5"/></svg>'; }
  function upBtnInner() { return `<span class="as-bi">${upSvg()}</span><span class="mbu-bt">${_upBusy ? (_upStage || 'Checking…') : 'Upscaled?'}</span>`; }
  function upBtnTip(n) {
    return _upBusy ? 'Checking for enlarged pictures\nClick: stop'
      : `Find enlarged pictures\nEach picture over ${upMin()} px that has a smaller copy of the same picture in the gallery is downloaded and measured; an enlarged one then shows its real size, and Best cover goes by it. Slow: a few seconds a picture${n ? '' : `\nNo picture here is over ${upMin()} px`}`;
  }
  function upBtn() {
    const n = upBigs().length;
    return `<button class="as-btn as-up${_upBusy ? ' on' : ''}" data-tip="${esc(upBtnTip(n))}"${n || _upBusy ? '' : ' disabled'}>${upBtnInner()}</button>`;
  }
  function upBarPaint(stage) {
    _upStage = stage || '';
    const b = document.querySelector('#as-root .as-up'); if (!b) return;
    b.innerHTML = upBtnInner(); b.classList.toggle('on', !!_upBusy);
    upBtnState();
  }
  // sizes arrive after the toolbar is drawn: the button enables once a picture over the limit is known
  function upBtnState() {
    const b = document.querySelector('#as-root .as-up'); if (!b) return;
    const n = upBigs().length;
    b.disabled = !n && !_upBusy; b.dataset.tip = upBtnTip(n);
  }
  // a bar on the card being measured; pct < 0 while its file is read
  function upProgHtml(it) {
    if (it._upPct == null) return '';
    const p = Math.max(0, Math.min(100, Math.round(it._upPct)));
    return `<div class="as-upprog"><span class="as-upprog-lbl">${it._upPct < 0 ? 'Reading…' : `Checking size ${p}%`}</span><span class="as-upprog-bar"><i style="width:${it._upPct < 0 ? 0 : p}%"></i></span></div>`;
  }
  function upProg(it, pct) {
    if (pct == null) delete it._upPct; else it._upPct = pct;
    const th = document.querySelector(`.as-card[data-id="${CSS.escape(String(it.id))}"] .as-thumb`); if (!th) return;
    const old = th.querySelector('.as-upprog'), html = upProgHtml(it);
    if (!html) { if (old) old.remove(); return; }
    if (old) old.outerHTML = html; else th.insertAdjacentHTML('beforeend', html);
  }
  const upName = x => `${x._provider || (x._new ? 'imported' : 'archive #' + x.id)} ${x.w}×${x.h}`;
  const upLabel = x => x._provider || (x._new ? 'an imported image' : 'the archive');
  let _upCache = null, _upSaveT = 0;
  function upCache() {
    if (!_upCache) { try { _upCache = JSON.parse(gmLoad('artstation:upscale') || '{}') || {}; } catch (e) { _upCache = {}; } }
    return _upCache;
  }
  function upCacheSet(k, v) {   // newest last; the oldest go past UP_CAP
    const c = upCache(); delete c[k]; c[k] = v;
    const ks = Object.keys(c); for (let i = 0; i < ks.length - UP_CAP; i++) delete c[ks[i]];
    clearTimeout(_upSaveT); _upSaveT = setTimeout(() => gmSave('artstation:upscale', JSON.stringify(c)), 2000);
  }
  const upKey = it => it._new ? (it._provImageUrl || '') : 'caa:' + it.id;
  const upSrc = it => it._new ? it._file : (it._img || imgUrl(it.id));
  const upBlob = async src => typeof src === 'string' && /^https?:/.test(src) ? gmFetch(src) : (await mbnLog(src)).blob();
  // an item's fingerprint and measures, from the cache while its size is the same
  function upRec(it) {
    const sig = `${it.w}x${it.h}`, src = upSrc(it);
    if (it._upRec && it._upRec.sig === sig && it._upRec.src === src) return it._upRec;
    const k = upKey(it), c = k && upCache()[k], hit = c && c.s === sig;
    return (it._upRec = { sig, src, k, h: hit ? c.h : undefined, rb: hit ? Object.assign({}, c.rb) : {} });
  }
  const upStore = r => { if (r.k) upCacheSet(r.k, { s: r.sig, h: r.h, rb: r.rb }); };
  async function upHash(it) {
    const r = upRec(it);
    if (r.h !== undefined) return r.h;
    if (r.failed) return null;
    for (const src of it._new ? [r.src] : [thumb(it.id, 250), r.src]) {   // an archive cover by its small thumbnail, else its file
      try {
        const bmp = await createImageBitmap(await upBlob(src)), h = dHash(bmp);
        if (bmp.close) bmp.close();
        r.h = flatHash(h) ? null : h; upStore(r);
        return r.h;
      } catch (e) { asLog.debug(`Upscale check: no fingerprint for ${upName(it)} from ${src}: ${(e && e.message) || e}`); }
    }
    r.failed = true;   // this session only: tried again on the next visit
    return null;
  }
  // the grey of a 6×6 grid of tiles over the middle 90% of the full-size file, pixel for pixel
  async function upTiles(it) {
    const t0 = Date.now(), bmp = await createImageBitmap(await upBlob(upSrc(it)));
    try {
      const W = bmp.width, H = bmp.height, t = Math.min(UP_TILE, Math.floor(Math.min(W, H) * 0.9 / UP_GRID)), c = document.createElement('canvas');
      c.width = c.height = t;
      const g = c.getContext('2d', { willReadFrequently: true }), Ls = [];
      for (let gy = 0; gy < UP_GRID; gy++) for (let gx = 0; gx < UP_GRID; gx++) {
        const x0 = Math.round(W * (0.05 + 0.9 * (gx + 0.5) / UP_GRID) - t / 2), y0 = Math.round(H * (0.05 + 0.9 * (gy + 0.5) / UP_GRID) - t / 2);
        g.clearRect(0, 0, t, t); g.drawImage(bmp, x0, y0, t, t, 0, 0, t, t);
        const d = g.getImageData(0, 0, t, t).data, L = new Float32Array(t * t);
        for (let i = 0, j = 0; j < L.length; i += 4, j++) L[j] = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
        Ls.push(L);
      }
      asLog.debug(`Upscale check: ${upName(it)} decoded, ${UP_GRID * UP_GRID} tiles of ${t} px (${Date.now() - t0} ms)`);
      return { t, Ls, min: Math.min(W, H) };
    } finally { if (bmp.close) bmp.close(); }
  }
  const upLz = x => { x = Math.abs(x); if (x < 1e-6) return 1; if (x >= 3) return 0; const p = Math.PI * x; return 3 * Math.sin(p) * Math.sin(p / 3) / (p * p); };
  // separable Lanczos3 resize of a grey array, antialiased when shrinking
  function upRes(S, w, h, W, H) {
    const pass = (src, sw, sh, n, horiz) => {
      const len = horiz ? sw : sh, sc = len / n, sup = 3 * Math.max(1, sc), out = new Float32Array(horiz ? n * sh : sw * n), taps = [];
      for (let x = 0; x < n; x++) {
        const u = (x + 0.5) * sc - 0.5, a = Math.ceil(u - sup), b = Math.floor(u + sup), ws = []; let sum = 0;
        for (let k = a; k <= b; k++) { const wt = upLz((u - k) / Math.max(1, sc)); ws.push([Math.min(len - 1, Math.max(0, k)), wt]); sum += wt; }
        taps.push(ws.map(([k, wt]) => [k, wt / sum]));
      }
      if (horiz) for (let y = 0; y < sh; y++) for (let x = 0; x < n; x++) { let v = 0; for (const [k, wt] of taps[x]) v += wt * src[y * sw + k]; out[y * n + x] = v; }
      else for (let y = 0; y < n; y++) for (let x = 0; x < sw; x++) { let v = 0; for (const [k, wt] of taps[y]) v += wt * src[k * sw + x]; out[y * sw + x] = v; }
      return out;
    };
    return pass(pass(S, w, h, W, true), W, h, H, false);
  }
  // step-edge sites: gradient peaks along their own axis, close to it, the strongest UP_TOP of each tile
  function upSites(Ls, t) {
    const out = [], R = UP_R;
    Ls.forEach((L, ti) => {
      const g = [];
      for (let y = R + 1; y < t - R - 1; y++) for (let x = R + 1; x < t - R - 1; x++) {
        const i = y * t + x, gx = L[i + 1] - L[i - 1], gy = L[i + t] - L[i - t], ax = Math.abs(gx) >= Math.abs(gy), m = Math.abs(ax ? gx : gy), st = ax ? 1 : t;
        const mp = Math.abs(L[i + st + st] - L[i]), mm = Math.abs(L[i] - L[i - st - st]);
        if (m <= mp || m < mm) continue;
        if (Math.abs(ax ? gy : gx) > 0.5 * m) continue;
        g.push([m, ti, i, st]);
      }
      g.sort((a, b) => b[0] - a[0]);
      for (const s of g.slice(0, Math.ceil(g.length * UP_TOP))) out.push(s);
    });
    return out;
  }
  // the median width of the clean steps at the sites: the step's height over its steepest rise
  function upWidth(Ls, ss) {
    const w = [], R = UP_R, P = UP_PERP;
    for (const [, ti, i, st] of ss) {
      const L = Ls[ti], t = Math.round(Math.sqrt(L.length)), q = st === 1 ? t : 1, p = [];
      for (let k = -R; k <= R; k++) { let v = 0; for (let j = -P; j <= P; j++) v += L[i + k * st + j * q]; p.push(v / (2 * P + 1)); }
      const a = (p[0] + p[1] + p[2]) / 3, b = (p[2 * R] + p[2 * R - 1] + p[2 * R - 2]) / 3, C = Math.abs(b - a);
      if (C < UP_MINC) continue;
      if (C < 0.8 * (Math.max(...p) - Math.min(...p))) continue;   // a step, not a line or texture
      if (Math.max(Math.abs(p[0] - p[2]), Math.abs(p[2 * R] - p[2 * R - 2])) > 0.15 * C) continue;   // flat either side
      let m = 0, mk = 0; for (let k = 0; k < 2 * R; k++) { const d = Math.abs(p[k + 1] - p[k]); if (d > m) { m = d; mk = k; } }
      if (Math.abs(mk + 0.5 - R) > 2) continue;   // the step is at the site
      w.push(C / m);
    }
    w.sort((x, y) => x - y);
    return { n: w.length, med: w.length ? w[w.length >> 1] : NaN };
  }
  const upYield = () => new Promise(r => setTimeout(r, 0));
  // edge width after a round trip through S px, over the width as it is; null with too few clean edges to tell
  async function upRb(T, S, onTile) {
    const { t, Ls } = T, ts = Math.max(4, Math.round(t * S / T.min)), Lr = [];
    for (const L of Ls) { if (_upStop) throw new Error('stopped'); Lr.push(upRes(upRes(L, t, t, ts, ts), ts, ts, t, t)); if (onTile) onTile(); await upYield(); }
    const ss = upSites(Lr, t), a = upWidth(Ls, ss), b = upWidth(Lr, ss);
    if (a.n < UP_MIN_SITES || b.n < UP_MIN_SITES || !(a.med > 0)) return null;
    return b.med / a.med;
  }
  // the toolbar's Upscaled? button: one check at a time, a second click stops it
  function upScan() {
    if (_upBusy) return _upBusy;
    _upStop = false;
    asLog.info('Upscale check: started');
    _upBusy = (async () => {
      try { await upPass(); }
      catch (e) { if (!_upStop) asLog.warn('Upscale check failed: ' + ((e && e.message) || e)); }
      finally {
        _upBusy = null;
        MODEL.forEach(x => { if (x._upPct != null) upProg(x, null); });
        upBarPaint();
        const n = MODEL.filter(x => !x._del && isUp(x)).length;
        if (_upStop) { asLog.info('Upscale check: stopped'); toast('Upscale check stopped'); }
        else toast(n ? `${n} enlarged ${n === 1 ? 'picture' : 'pictures'} found` : 'No enlarged picture found', 4000);
      }
    })();
    upBarPaint('Checking…');
    return _upBusy;
  }
  function upStop() { if (_upBusy) { _upStop = true; upBarPaint('Stopping…'); } }
  async function upPass() {
    const items = MODEL.filter(x => !x._del && !x._pdf && !x._sourcing && x.w > 0 && x.h > 0 && upSrc(x));
    const bigs = items.filter(x => Math.max(x.w, x.h) > UP_MIN);
    if (!bigs.length) return;
    const t0 = Date.now(), hs = new Map();
    let hi = 0;
    for (const x of items) { if (_upStop) return; upBarPaint(`Fingerprints ${++hi}/${items.length}`); const h = await upHash(x); if (h) hs.set(x, h); }
    const verdict = new Map();   // unset: not judged; null: genuine; {w, h, of}: enlarged
    const realMin = x => { const v = verdict.get(x); return v ? Math.min(v.w, v.h) : Math.min(x.w, x.h); };
    const todo = bigs.filter(x => hs.has(x)).sort((a, b) => Math.min(a.w, a.h) - Math.min(b.w, b.h));
    let bi = 0;
    for (const B of todo) {
      if (_upStop) break;
      upBarPaint(`Checking ${++bi}/${todo.length}`);
      const N = Math.min(B.w, B.h), hB = hs.get(B);
      const copies = items.filter(x => x !== B && hs.has(x) && hamming(hs.get(x), hB) <= SAME_PICTURE && N / realMin(x) >= UP_GAIN);
      if (!copies.length) { (B._upSaid === 'none' ? asLog.debug : asLog.info)(`Upscale check: ${upName(B)} has no smaller copy of the same picture, not judged`); B._upSaid = 'none'; continue; }
      const sizes = [...new Set(copies.map(realMin))].sort((a, b) => b - a), r = upRec(B);
      // progress: the tiles of every round trip not measured before
      const total = [Math.round(0.9 * N), ...sizes].filter(S => !(String(S) in r.rb)).length * UP_GRID * UP_GRID;
      let T = null, done = 0;
      const tick = () => upProg(B, 100 * ++done / total);
      const rb = async S => {
        const k = String(S);
        if (!(k in r.rb)) {
          if (!T) { upProg(B, -1); T = await upTiles(B); upProg(B, 100 * done / total); }
          r.rb[k] = await upRb(T, S, tick); upStore(r);
        }
        return r.rb[k];
      };
      try {
        const ref = await rb(Math.round(0.9 * N));
        if (!ref) { (B._upSaid === 'edges' ? asLog.debug : asLog.info)(`Upscale check: ${upName(B)} has too few clean edges to tell`); B._upSaid = 'edges'; continue; }
        let found = 0;
        for (const S of sizes) {
          const v = await rb(S);
          if (!v) continue;
          const slope = Math.log(v / ref) / Math.log(0.9 * N / S);
          asLog.debug(`Upscale check: ${upName(B)} through ${S} px: ${v.toFixed(3)} against ${ref.toFixed(3)}, slope ${slope.toFixed(2)} (${slope < UP_SLOPE ? 'nothing lost' : 'detail lost'})`);
          if (slope < UP_SLOPE) { found = S; break; }
        }
        if (!found) { verdict.set(B, null); continue; }
        // the copy it was made from: a genuine one at that size first, else what an enlarged one was made from
        const at = copies.filter(x => realMin(x) === found).sort((a, b) => (verdict.get(a) ? 1 : 0) - (verdict.get(b) ? 1 : 0))[0], av = verdict.get(at);
        const k = found / N;
        verdict.set(B, { w: Math.round(B.w * k), h: Math.round(B.h * k), of: av ? av.of : { provider: upLabel(at), w: at.w, h: at.h } });
      } catch (e) { if (_upStop) break; asLog.debug(`Upscale check: ${upName(B)} not measured: ${(e && e.message) || e}`); }
      finally { T = null; upProg(B, null); }
    }
    upApply(verdict);
    asLog.debug(`Upscale check: ${items.length} ${items.length === 1 ? ITEM : ITEMS}, ${bigs.length} over ${UP_MIN} px, done in ${Date.now() - t0} ms`);
  }
  // a picture not judged this time (its copies gone, as Best cover drops them) keeps what it was found to be
  function upApply(verdict) {
    verdict.forEach((v, x) => {
      // each picture's first verdict is logged, a genuine one too, then only a change
      const was = x._upSaid || '', now = v ? `${v.w}×${v.h}` : 'genuine';
      x._upSaid = now;
      if (v) { x._realW = v.w; x._realH = v.h; x._upOf = v.of; } else { delete x._realW; delete x._realH; delete x._upOf; }
      if (was === now) return;
      asLog.info(v ? `Upscale check: ${upName(x)} is enlarged, real size ≈${now}, same picture as ${v.of.provider} ${v.of.w}×${v.of.h}` : `Upscale check: ${upName(x)} is genuine`);
      upPaint(x);
    });
  }
  function upPaint(x) {
    const el = document.querySelector(`.as-card[data-id="${CSS.escape(String(x.id))}"] .as-dim`);
    if (el) el.innerHTML = dimHtml(x);
    if (_lb != null && byId(_lb) === x) paintLightbox();
  }
  function upTip(it) { return `Enlarged from a smaller picture\nIts detail goes only to about ${it._realW} × ${it._realH}, the size of the same picture from ${it._upOf ? `${it._upOf.provider} (${it._upOf.w} × ${it._upOf.h})` : 'another source'}. Best cover goes by this size`; }
  if (mbuTestHooks()) (window.__asTest || (window.__asTest = {})).up = { scan: upScan, stop: upStop, busy: () => !!_upBusy, cache: upCache, isUp,
    items: () => MODEL.filter(x => !x._del).map(x => ({ name: x._fileObj ? x._fileObj.name : String(x.id), w: x.w, h: x.h, realW: x._realW || 0, realH: x._realH || 0, of: x._upOf || null })) };
  // a store's images in the order it gave them, keyed by the store (the link it came from)
  const provKey = x => x._provUrl || x._provider || '';
  // #772: the other images of the stores that gave several (Discogs, Amazon), each with its place in the store's
  // list (`key`) and `dup` when it is the same picture as a cover already in the archive, the best front, or a larger
  // one of them; #784 the dup shows on its card in the gallery (_mcDup)
  async function mcExtras(best) {
    _mcChecking = true; render();
    try { return await mcExtrasOf(best); } finally { _mcChecking = false; render(); }
  }
  async function mcExtrasOf(best) {
    if (!best) return [];
    const all = [best, ..._mcPool].sort((a, b) => (a._seq || 0) - (b._seq || 0));
    const groups = new Map();
    all.forEach(x => { const k = provKey(x); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); });
    const label = new Map();
    groups.forEach(xs => xs.forEach((x, i) => label.set(x, { name: x._provider || 'Image', n: i + 1, of: xs.length })));
    const many = [...groups.values()].filter(xs => xs.length > 1);
    const hashOf = async src => {
      try {
        const b = typeof src === 'string' && /^https?:/.test(src) ? await gmFetch(src) : await (await mbnLog(src)).blob();
        const bmp = await createImageBitmap(b), h = dHash(bmp);
        return { bmp, h: flatHash(h) ? null : h };
      } catch (e) { asLog.debug('Mission Control: fingerprint failed: ' + (e && e.message)); return null; }
    };
    // the covers already in the archive, by their small thumbnail; a cover entered lately has none yet (the archive
    // makes them later), so by its original file then, or it would be offered again as new (#772)
    const arch = [];
    for (const x of MODEL.filter(x => !x._new && !x._del && x.id && !x._pdf)) {
      let r = await hashOf(thumb(x.id, 250));
      if (!r && x._img) { asLog.debug(`Mission Control: archive cover #${x.id} has no thumbnail yet, fingerprinting its original`); r = await hashOf(x._img); }
      if (r && r.h) arch.push({ x, h: r.h }); else asLog.debug(`Mission Control: no fingerprint for archive cover #${x.id}`);
    }
    const bestH = await hashOf(best._file);
    const inArch = h => { const a = h && arch.find(c => hamming(c.h, h) <= SAME_PICTURE); return a ? 'in archive' + ((a.x.types || []).length ? ' (' + a.x.types.join(', ') + ')' : '') : ''; };
    // the best front is the same picture as an archive cover too at times (Discogs' first image, the archive's front
    // taken from it): it is marked so, and isn't taken in with the rest
    best._mcDup = inArch(bestH && bestH.h);
    if (best._mcDup) asLog.info(`Mission Control: the best front is ${best._mcDup}`);
    if (!many.length) { asLog.info('Mission Control: no store gave more than one image'); return []; }
    const extras = [];
    for (const xs of many) for (const x of xs) {
      if (x === best) continue;
      const r = await hashOf(x._file);
      const l = label.get(x), key = l.name + '#' + l.n;
      const e = { key, provider: l.name, n: l.n, of: l.of, w: x.w || 0, h: x.h || 0, bytes: x.bytes || 0, url: x._provImageUrl || '', types: (x.types || []).filter(t => t !== 'Front'), _h: r && r.h, _x: x };
      extras.push(e);
    }
    const lb = x => { const l = label.get(x); return l ? l.name + ' ' + l.n : 'the best front'; };
    extras.forEach(e => {
      if (!e._h) return;
      const a = inArch(e._h);
      if (a) { e.dup = a; return; }
      if (bestH && bestH.h && hamming(bestH.h, e._h) <= SAME_PICTURE) { e.dup = '= ' + lb(best); return; }
      const big = extras.find(o => o !== e && o._h && hamming(o._h, e._h) <= SAME_PICTURE && (o.w * o.h > e.w * e.h || (o.w * o.h === e.w * e.h && extras.indexOf(o) < extras.indexOf(e))));
      if (big) e.dup = '= ' + big.provider + ' ' + big.n;
    });
    extras.forEach(e => { e._x._mcDup = e.dup || ''; e._x._mcKey = e.key; delete e._h; delete e._x; });
    // the store that gives the larger images leads (Amazon's are usually larger than Discogs')
    const area = p => Math.max(0, ...extras.filter(e => e.provider === p).map(e => e.w * e.h));
    extras.sort((a, b) => (a.provider === b.provider ? a.n - b.n : area(b.provider) - area(a.provider)));
    asLog.info(`Mission Control: ${extras.length} more image(s) to offer: ${extras.map(e => `${e.key} ${e.w}×${e.h}${e.dup ? ' (' + e.dup + ')' : ''}`).join(', ')}`);
    return extras;
  }
  // test hook only (#772): the frame's pool and best set by a spec, as sourceBest leaves them
  if (mbuTestHooks()) (window.__asTest || (window.__asTest = {})).mc = {
    model: () => MODEL,
    render: () => render(),
    plan: () => buildPlan().map(o => o.kind),   // #821
    offer: (best, pool) => { _mcBest = best; _mcPool = pool; pool.forEach(x => { x._del = true; x._sel = false; x._mcPool = x._mcOffer = true; }); render(); return mcExtras(best).then(xs => { render(); return xs; }); },
  };
  // #680: Mission Control opened this page with ?mc_source=[links] — import from those
  // links and keep the best cover, as a middle-click on the URL button does
  function mcSeeded() {
    let urls = [];
    try { urls = JSON.parse(new URLSearchParams(location.search).get('mc_source') || '[]'); } catch (e) { asLog.warn('Mission Control: unreadable mc_source'); }
    urls = (Array.isArray(urls) ? urls : []).filter(u => providerOf(u));
    if (!urls.length) return;
    const provs = urls.map(u => { const p = providerOf(u); let host = ''; try { host = new URL(u).hostname; } catch (e) {} return { name: p.name, url: u, icon: provIconUrl(host) }; });
    asLog.info('Mission Control: sourcing the best cover from ' + provs.map(p => p.name).join(', '));
    toast(`⬇ Mission Control: importing from ${provs.length} source${provs.length > 1 ? 's' : ''}, keeping the best…`);
    sourceBest({ provs, custom: [], total: provs.length }, best => {
      if (!MC_FRAME) return;
      // the preview goes to Mission Control as a data URL: a blob URL dies with this frame
      // #751: found, every cover the search kept for a moment: its platform, size and (when the platform gives it) address
      const out = best ? { provider: best._provider || '', w: best.w, h: best.h, bytes: best.bytes || 0, of: best._bestOf || 1, found: best._found || [] } : null;
      _mcBest = best;
      // the covers already there and typed Front, measured (the card compares the best one with them)
      const fronts = () => MODEL.filter(x => !x._new && !x._del && (x.types || []).includes('Front'));
      const measured = new Promise(res => { const t0 = Date.now(); const iv = setInterval(() => { if (fronts().every(x => x.w > 0 || x._noDim || x._pdf) || Date.now() - t0 > 15000) { clearInterval(iv); res(); } }, 300); });
      const post = () => measured.then(() => mcExtras(best)).then(extras => {
        // full: the archive's own image, for Mission Control's full-screen view
        const existing = fronts().map(x => ({ id: x.id, w: x.w || 0, h: x.h || 0, bytes: x.bytes || 0, thumb: x.id ? thumb(x.id, 250) : '', full: x._img || (x.id ? thumb(x.id, 1200) : '') }));
        asLog.info(`Mission Control: existing front cover(s): ${existing.map(x => `#${x.id} ${x.w ? x.w + '×' + x.h : 'size unknown (not processed yet?)'}`).join(', ') || 'none'}`);
        if (extras.length) render();   // #784 the dups on their cards
        mcFramePost({ type: 'best', best: out, existing });
      });
      if (!best || !best._file) { post(); return; }
      mbnLog(best._file).then(r => r.blob()).then(async b => {
        const bmp = await createImageBitmap(b);
        out.thumb = scaled(bmp, 500, 0.85);
        out.full = b.size <= 12 * 1048576 ? await asData(b) : scaled(bmp, 2400, 0.92);
      }).catch(e => asLog.warn('Mission Control: preview failed: ' + (e && e.message))).then(post);
    });
  }
  // #680: Mission Control's hidden frame (…/cover-art?mc_source=[…]&mc_frame=<token>): the best
  // cover goes back to the release page as { mcAs, token, type: 'best' }; on { type: 'enter' }
  // the frame runs Enter edit and answers { type: 'entered', ok, errs, total }.
  const MC_FRAME = window.top !== window ? new URLSearchParams(location.search).get('mc_frame') : null;
  let _mcRepeatNow = null;
  function mcFramePost(o) { try { window.parent.postMessage(Object.assign({ mcAs: 1, token: MC_FRAME }, o), location.origin); } catch (e) { asLog.warn('Mission Control: post failed: ' + (e && e.message)); } }
  let _mcCommitDone = null, _mcBest = null, _mcNoteBase = null, _mcPool = [];   // #772 _mcPool: the stores' other images; #784 in the gallery, left out until taken in
  // #784: the best front in or out as its source rows are ticked on Mission Control's card; with it in, the one
  // smaller front it replaces is marked for removal (and kept again when it goes out)
  let _mcReplaced = null, _mcFront = false;
  function mcStage(front, replace) {
    if (!_mcBest || !MODEL.includes(_mcBest)) return;
    _mcFront = front;
    _mcBest._del = !front; _mcBest._mcOffer = true;   // left out, it waits with the stores' other images
    if (front) { if (!(_mcBest.types || []).includes('Front')) _mcBest.types = ['Front'].concat(_mcBest.types || []); }
    else _mcBest._sel = false;
    if (front && replace && !_mcReplaced) {
      const old = MODEL.filter(x => !x._new && !x._del && (x.types || []).includes('Front'));
      if (old.length === 1) { _mcReplaced = old[0]; old[0]._del = true; old[0]._sel = false; asLog.info(`Mission Control: the smaller front #${old[0].id} ${old[0].w}×${old[0].h} marked for removal`); }
    } else if ((!front || !replace) && _mcReplaced) { _mcReplaced._del = false; _mcReplaced = null; }
    asLog.info(`Mission Control: the best front ${front ? 'taken in' : 'left out'}`);
    render();
  }
  if (MC_FRAME) window.addEventListener('message', e => {
    const d = e.data;
    if (e.origin !== location.origin || !d || d.mcAs !== 1 || d.token !== MC_FRAME) return;
    if (d.type === 'stage') { mcStage(!!d.front, !!d.replace); return; }
    if (d.type === 'repeat') { asLog.info('Mission Control: Repeat now'); if (_mcRepeatNow) _mcRepeatNow(); return; }
    if (d.type !== 'enter') return;
    asLog.info('Mission Control: Enter edit' + (d.note ? ' with its note' : ''));
    // #741: the frame's own note plus Mission Control's line, once: a second Execute on the same frame
    // appended the line again
    if (_mcNoteBase === null) _mcNoteBase = _seedNote;
    _seedNote = [_mcNoteBase, d.note].filter(Boolean).join('\n\n');
    // #784: what the gallery holds is entered, the best front too: its source rows on MC's card put it in or left it
    // out (stage), and the gallery may have changed that since
    const front = !!(_mcBest && MODEL.includes(_mcBest) && !_mcBest._del), replaced = !!(_mcReplaced && _mcReplaced._del);
    const extrasIn = _mcPool.filter(x => MODEL.includes(x) && !x._del).length;
    _mcCommitDone = r => mcFramePost(Object.assign({ type: 'entered', front, replaced, extrasIn }, r));
    const plan = buildPlan();
    asLog.info(`Mission Control: ${plan.length} operation(s): ${plan.map(o => o.label).join(' · ') || 'none'}`);
    if (!plan.length) {
      asLog.warn('Mission Control: nothing to enter');
      _mcCommitDone({ ok: false, errs: 0, total: 0, error: 'nothing to enter' });
      _mcCommitDone = null;
      return;
    }
    enterEdit(true);
  });
  // #784: what Enter edit would do, for Mission Control's card: every operation, and how many go beyond the best
  // front (its upload, the front it replaces, and the reorder an upload alone brings)
  function mcPlanNow() {
    const plan = buildPlan();
    const ex = MODEL.filter(it => !it._del && !it._new);
    const moved = ex.slice().sort((a, b) => a.order - b.order).map(it => it.id).join(',') !== ex.slice().sort((a, b) => a._origOrder - b._origOrder).map(it => it.id).join(',');
    const more = plan.filter(o => !(o.kind === 'add' && o.it === _mcBest && _mcFront) && !(o.kind === 'remove' && _mcReplaced && o.id === _mcReplaced.id) && !(o.kind === 'reorder' && !moved && !MODEL.some(x => x._new && !x._del && x !== _mcBest))).length;
    return { ops: plan.map(o => ({ kind: o.kind, label: o.label })), more };
  }
  // #784: Mission Control shows this frame in its cover-art card (mc_embed): the gallery alone, without
  // MusicBrainz's header, tabs and sidebar, and without Enter edit (Execute enters). It tells the release page
  // its height and plan, asks for the whole window while a full-screen view or dialog is open, and hands the
  // wheel to the card, which scrolls (the frame itself never does)
  function mcEmbed() {
    if (!root.isConnected) { setTimeout(mcEmbed, 200); return; }
    document.documentElement.classList.add('as-embed');
    for (let n = root; n && n !== document.body; n = n.parentElement) {
      n.classList.add('as-embed-keep');
      [...n.parentElement.children].forEach(s => { if (s !== n && !/^(SCRIPT|STYLE|LINK|IFRAME)$/.test(s.tagName) && !/^(as-|mbu-)/.test(s.id || '')) s.classList.add('as-embed-hide'); });
    }
    const shown = sel => [...document.querySelectorAll(sel)].some(x => x.getClientRects().length);
    let h = 0, full = false, plan = '', t = 0;
    const tick = () => {
      t = 0;
      const f = !!((shown('#as-lb, #as-report, #as-setup, .mbu-ov, #mbu-logpop')) || (!_mcCommitDone && shown('#as-commit')));
      if (f !== full) { full = f; mcFramePost({ type: 'full', on: f }); }
      if (!full) {
        // the frame never scrolls: a card scrolled into view (one taken in) would shift the gallery up in it and
        // cut its bottom off in the card
        if (window.scrollX || window.scrollY) window.scrollTo(0, 0);
        // the gallery's lowest part: the type pills hang below the last row of cards, and a popover below the
        // gallery makes the frame taller while it is open
        const low = [root, ...root.querySelectorAll('.as-card, .as-drow, .as-foot-type, .as-type, .as-type-add'), ...document.querySelectorAll('.as-pop')];
        const nh = Math.ceil(Math.max(...low.map(x => x.getBoundingClientRect().bottom)) + window.scrollY) + 10;
        if (nh !== h) { h = nh; mcFramePost({ type: 'size', h }); }
      }
      const p = mcPlanNow(), s = JSON.stringify(p);
      if (s !== plan) { plan = s; mcFramePost(Object.assign({ type: 'plan' }, p)); }
    };
    const soon = () => { if (!t) t = setTimeout(tick, 60); };
    new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
    new ResizeObserver(soon).observe(root);
    window.addEventListener('resize', soon);
    window.addEventListener('scroll', () => { if (!full && (window.scrollX || window.scrollY)) window.scrollTo(0, 0); }, { passive: true });
    window.addEventListener('wheel', e => {
      if (full || e.ctrlKey || (e.target.closest && e.target.closest('.as-pop'))) return;
      e.preventDefault();
      mcFramePost({ type: 'wheel', dx: e.deltaX, dy: e.deltaY, mode: e.deltaMode });
    }, { passive: false });
    // a finger swipe goes to the card the same way: the frame sits fixed over the card, so the browser's own scroll
    // chaining never reaches the card's scroller and the page stuck on the gallery (mobile). A flick coasts on
    // The finger is measured on the page, not in the frame: the frame moves with the card it scrolls, so in the frame's
    // own coordinates a slow drag read the frame's move as the finger going back, and the gallery shook up and down
    let tch = null, coast = 0;
    const onPage = t => {
      try { const r = window.frameElement && window.frameElement.getBoundingClientRect(); if (r) return { x: r.left + t.clientX, y: r.top + t.clientY }; } catch (e) {}
      return { x: t.screenX, y: t.screenY };
    };
    const stopCoast = () => { if (coast) cancelAnimationFrame(coast); coast = 0; };
    window.addEventListener('touchstart', e => {
      stopCoast();
      const t = onPage(e.touches[0]);
      tch = e.touches.length === 1 && !full && !(e.target.closest && e.target.closest('.as-pop, input[type=range]')) ? { x: t.x, y: t.y, vx: 0, vy: 0, ts: e.timeStamp } : null;
    }, { passive: true });
    window.addEventListener('touchmove', e => {
      if (!tch) return;
      if (e.touches.length !== 1 || full || e.defaultPrevented) { tch = null; return; }   // a pinch, a dialog, or a card's long-press drag
      const t = onPage(e.touches[0]), dx = tch.x - t.x, dy = tch.y - t.y, dt = Math.max(1, e.timeStamp - tch.ts);
      e.preventDefault();
      tch.vx = 0.8 * (dx / dt) + 0.2 * tch.vx; tch.vy = 0.8 * (dy / dt) + 0.2 * tch.vy;
      Object.assign(tch, { x: t.x, y: t.y, ts: e.timeStamp });
      mcFramePost({ type: 'wheel', dx, dy, mode: 0 });
    }, { passive: false });
    window.addEventListener('touchend', e => {
      if (!tch || e.touches.length) return;
      let { vx, vy } = tch, last = performance.now();
      tch = null;
      if (Math.hypot(vx, vy) < 0.2) return;
      const step = now => {
        const dt = Math.min(50, now - last); last = now;
        const k = Math.pow(0.995, dt); vx *= k; vy *= k;
        if (Math.hypot(vx, vy) < 0.05) { coast = 0; return; }
        mcFramePost({ type: 'wheel', dx: vx * dt, dy: vy * dt, mode: 0 });
        coast = requestAnimationFrame(step);
      };
      coast = requestAnimationFrame(step);
    }, { passive: true });
    window.addEventListener('touchcancel', () => { tch = null; }, { passive: true });
    tick();
    asLog.info('Mission Control: the gallery shows in its cover-art card');
  }
  if (MC_FRAME && new URLSearchParams(location.search).get('mc_embed') === '1') mcEmbed();
  function openSourcePop(btn) {
    _srcBtn = btn;   // #250 remembered so a late provider registration can re-open this popover
    document.querySelectorAll('.as-pop').forEach(p => p.remove());
    const pop = document.createElement('div'); pop.className = 'as-pop as-src-pop';
    pop.innerHTML = `<div class="as-pop-h as-src-hd"><span class="as-src-htxt">Source ${ENT.noun}</span>`
      + `<span class="as-src-urlwrap"><button class="as-src-url-btn" type="button" data-tip="Import by URL\nPaste a provider’s page or an image’s own URL">By URL</button>`
      + `<input class="as-src-url-inp" type="text" placeholder="https://… provider page or image URL" autocomplete="off" spellcheck="false"></span></div>`
      + `<div class="as-src-prov as-pop-note">Looking for linked platforms…</div>`
      + `<div class="as-src-custom"></div>`
      + `<div class="as-src-other"></div>`
      + `<div class="as-src-allwrap"></div>`;   // #558: "Import all" now spans platforms AND registered providers, so it lives below both
    document.body.appendChild(pop); placePop(pop, btn.getBoundingClientRect());
    // #250 custom providers registered by other userscripts — one stacked "Import from …"
    // button each, but only for providers whose declared `match` hits a link on this release.
    const cbox = pop.querySelector('.as-src-custom');
    if (cbox && _customProviders.length) {
      matchedCustomProviders().then(matched => {
        if (!cbox.isConnected || !matched.length) return;
        cbox.innerHTML = matched.map((x, i) => `<button class="as-btn as-src-prov-b" data-ci="${i}">${x.p.icon ? `<img class="as-src-ic" src="${esc(x.p.icon)}" alt="">` : '🧩 '}⬇ Import from ${esc(x.p.name)}</button>`).join('');
        cbox.querySelectorAll('.as-src-prov-b').forEach(b => b.onclick = () => { const x = matched[+b.dataset.ci]; pop.remove(); sourceFromProvider(x.p, x.urls); });
        cbox.querySelectorAll('.as-src-ic').forEach(img => img.onerror = () => { img.style.visibility = 'hidden'; });
        placePop(pop, btn.getBoundingClientRect());
      });
    }
    // #507: "By URL" is a title-bar toggle that unrolls into an input filling the title
    // (apollo/isrc_scout-style unroll — see #180), replacing the old always-visible
    // "or paste any URL" row + Fetch button. Pasting a URL fetches immediately; no
    // button needed either way.
    const srcHd = pop.querySelector('.as-src-hd');
    const urlBtn = pop.querySelector('.as-src-url-btn');
    const urlInp = pop.querySelector('.as-src-url-inp');
    const openUrlAdd = () => { srcHd.classList.add('open'); setTimeout(() => urlInp.focus(), 0); };
    const closeUrlAdd = () => { srcHd.classList.remove('open'); urlInp.value = ''; };
    const go = () => { const v = urlInp.value; closeUrlAdd(); pop.remove(); sourceFromUrl(v); };
    urlBtn.onclick = () => srcHd.classList.contains('open') ? closeUrlAdd() : openUrlAdd();
    urlInp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeUrlAdd(); } };
    // paste a URL → fetch immediately (no need to press Enter). Read after the paste
    // lands; only auto-go when the whole field is a URL (typing-then-pasting won't fire).
    urlInp.onpaste = () => setTimeout(() => { if (/^https?:\/\//i.test(urlInp.value.trim())) go(); }, 0);
    // populate "Import from <provider>" buttons from the release's linked platforms
    // populate "Import from <provider>" buttons from the release's linked platforms
    getProvLinks().then(provs => {
      const box = pop.querySelector('.as-src-prov'); if (!box) return;
      if (!provs.length) {
        // #530: never claim "no platforms" when the lookup itself failed — that
        // is what made a transient MusicBrainz 503 look like a release with no
        // links, with no way to tell and no way to retry.
        if (!urlRelsKnown()) {
          box.classList.remove('as-pop-note');
          box.innerHTML = `<div class="as-pop-note">Could not read this ${ENT.kind}'s links from MusicBrainz.</div>`
            + `<button class="as-btn as-src-retry">↻ Retry</button>`;
          const rb = box.querySelector('.as-src-retry');
          if (rb) rb.onclick = () => { _urlRels = null; _provLinks = null; pop.remove(); openSourcePop(btn); };
        } else {
          box.textContent = `No supported platforms linked on this ${ENT.kind}.`;
        }
        placePop(pop, btn.getBoundingClientRect()); return;
      }
      box.classList.remove('as-pop-note');
      box.innerHTML = provs.map((p, i) => `<button class="as-btn as-src-prov-b" data-i="${i}"><img class="as-src-ic" src="${esc(p.icon)}" alt="">⬇ Import from ${esc(p.name)}</button>`).join('');
      box.querySelectorAll('.as-src-prov-b').forEach(b => b.onclick = () => { const p = provs[+b.dataset.i]; pop.remove(); sourceFromUrl(p.url, { name: p.name, icon: p.icon }); });
      box.querySelectorAll('.as-src-ic').forEach(img => img.onerror = () => { img.style.visibility = 'hidden'; });   // hide a missing favicon (no inline handler — CSP)
      placePop(pop, btn.getBoundingClientRect());
    });
    // a release's other links (a label's or a blog's page): every big image the page shows.
    // Kept out of "Import all" and the toolbar count — a page can hold anything.
    const obox = pop.querySelector('.as-src-other');
    if (obox) otherPageLinks().then(others => {
      if (!obox.isConnected || !others.length) return;
      obox.innerHTML = others.map((p, i) => `<button class="as-btn as-src-prov-b as-src-other-b" data-i="${i}" data-tip="${esc(`All images from ${p.name}\nEvery image the linked page shows, ${MIN_PAGE_ART_PX} px or bigger, each at its largest\n${p.url}`)}"><img class="as-src-ic" src="${esc(p.icon)}" alt="">⬇ All images from ${esc(p.name)}</button>`).join('');
      obox.querySelectorAll('.as-src-prov-b').forEach(b => b.onclick = () => { const p = others[+b.dataset.i]; pop.remove(); sourceFromUrl(p.url, { name: p.name, icon: p.icon }, null, { all: true }); });
      obox.querySelectorAll('.as-src-ic').forEach(img => img.onerror = () => { img.style.visibility = 'hidden'; });
      placePop(pop, btn.getBoundingClientRect());
    });
    // #558: ONE "Import all" covering both lists. It used to live inside the
    // platforms box and count only those — so a release with 1 platform and 2
    // registered providers offered no "all" at all, and one with 2 platforms and
    // a provider offered an "all" that silently skipped the provider. It now
    // agrees with the toolbar button's "(N)", which always counted both.
    const allWrap = pop.querySelector('.as-src-allwrap');
    if (allWrap) allSources().then(all => {
      if (!allWrap.isConnected || all.total < 2) return;
      allWrap.innerHTML = `<button class="as-btn as-src-all">⬇ Import all ${all.total} sources</button>`;
      allWrap.querySelector('.as-src-all').onclick = () => { pop.remove(); sourceFromAll(all); };
      placePop(pop, btn.getBoundingClientRect());
    });
    const off = e => { if (!pop.contains(e.target) && e.target !== btn) { pop.remove(); document.removeEventListener('mousedown', off); } };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
  }

  let _dropZone = IS_ADD;   // #361: on the direct /add-(cover|event)-art page, open the drop zone straight away
  function toggleDropZone() { _dropZone = !_dropZone; render(); if (_dropZone) root.querySelector('.as-dropzone')?.scrollIntoView({ block: 'nearest' }); }
  // Reveal the drop zone automatically when files are dragged onto the page, so you don't
  // have to click "Add image" first; the whole gallery then accepts the drop (the browser
  // won't navigate to the file). Internal reorder drags carry no Files, so they're ignored;
  // the zone auto-hides after a drop or when the drag leaves the window.
  let _autoDz = false;
  // #396 a drag that STARTS inside this page — MB's full-screen cover viewer, our own gallery
  // thumbnails, a reorder — is not an upload; dropping it (even a tiny nudge) must NOT re-add the
  // image. `dragstart` only fires for in-page drags (OS-file drags and an image dragged from
  // ANOTHER tab don't fire it here), so it's a reliable "this drag is internal" flag. dragend
  // always fires at the end of a drag (success or cancel), so it self-clears.
  let _internalDrag = false;
  window.addEventListener('dragstart', () => { _internalDrag = true; }, true);
  window.addEventListener('dragend', () => { _internalDrag = false; }, true);
  // a drag we accept: local files, OR an image dragged from another tab/page (a URL — #331).
  // #916 not while Art Station is switched off: these capture-phase listeners would swallow the
  // drop before MusicBrainz's own drop zone, then shown, ever saw it.
  const isFileDrag = e => { if (QUIET || _showOrig || (_embedded && !root.isConnected)) return false; try { const t = [...((e.dataTransfer && e.dataTransfer.types) || [])]; return t.includes('Files') || t.includes('text/uri-list'); } catch (x) { return false; } };
  window.addEventListener('dragover', e => {
    if (_internalDrag || !isFileDrag(e)) return;
    e.preventDefault();
    if (_grp) { grpDropOver(e); return; }   // a release set's: onto the release under the pointer (a rail row or a section)
    if (!_dropZone) { _dropZone = true; _autoDz = true; render(); root.querySelector('.as-dropzone')?.scrollIntoView({ block: 'nearest' }); }
  });
  window.addEventListener('drop', async e => {
    if (_internalDrag || !isFileDrag(e)) return;
    e.preventDefault(); e.stopPropagation();   // stage every file drop here (a near-miss outside the zone still works); also stops the zone's own ondrop double-adding
    _autoDz = false;
    root.querySelector('.as-dropzone')?.classList.remove('over');
    if (_grp) { await grpDrop(e); return; }
    const added = await addFromDrop(e.dataTransfer);
    if (!added) { _dropZone = false; render(); }
  }, true);
  window.addEventListener('dragleave', e => { if (_autoDz && !e.relatedTarget) { _dropZone = false; _autoDz = false; render(); } });
  let _newSeq = 0;
  function newItem(f, meta) {
    let types = (meta && meta.types && meta.types.length) ? meta.types.slice() : [];
    let comment = (meta && meta.comment) || '';
    // #604: a cover unpacked from an Art Station archive already carries its exact types +
    // comment (read back from its #244 name) — "none" means untyped, so don't re-guess it
    if (!types.length && !(meta && meta.exactName) && (SETTINGS.autoType || SETTINGS.autoComment)) {   // #243/#244 guess type + comment from the file name
      const p = parseName(f.name);
      if (SETTINGS.autoType) types = p.types;
      if (SETTINGS.autoComment && !comment && p.comment) comment = p.comment;
    }
    return { id: 'new-' + Math.random().toString(36).slice(2, 8), types, comment, order: 0, w: 0, h: 0,
      bytes: f.size, fmt: ((meta && meta.convFrom) ? meta.convFrom + '→' : '') + (fileFormat(f.type) || fileFormat(f.name)), _del: false, _new: true, _pdf: f.type === 'application/pdf', _file: URL.createObjectURL(f), _fileObj: f,
      _provider: (meta && meta.provider) || '', _provIcon: (meta && meta.provIcon) || '', _provUrl: (meta && meta.provUrl) || '',   // #249 where this image was sourced (shown until committed)
      _seq: ++_newSeq,   // arrival order: a source's first image is its front (sourceBest)
      _provImageUrl: (meta && meta.provImageUrl) || '',   // #260 direct image URL when the provider exposes one (e.g. Discogs)
      _provMaxFrom: (meta && meta.provMaxFrom) || '',   // #717 the image URL the store gave, when a bigger version of it was taken
      _seedSrc: (meta && meta.seedSrc) || '', _seedTypes: (meta && meta.seedTypes) ? meta.seedTypes.slice() : null,   // #248 native-uploader row + last types synced from it
      _seedBlobSrc: (meta && meta.seedBlobSrc) || '',   // #253 the row's current blob URL (changes when an integration swaps in a bigger image)
      _contentKey: (meta && meta.contentKey) || '',     // #253 image-content fingerprint, to drop duplicate sourced/seeded covers
      // #248 (vzell) original file name for a locally-picked/dropped upload — shown in the
      // thumb tooltip. Sourced/seeded covers carry a synthetic File name, so skip those
      // (they show their provider/source via provBadge instead). Disk path isn't recoverable.
      _uploadName: (meta && (meta.provider || meta.seedSrc)) ? '' : ((f && f.name) || ''),
      _origTypes: [], _origComment: '', _origOrder: -1, ...grpTag() };
  }
  // #262 AS doesn't import a source's per-cover types (dropped as unreliable, #253), so
  // imports arrive untyped. Front is by far the most common, so optionally type the FIRST
  // imported cover Front. Only touches a cover with no type yet (a file-name type wins), and
  // in "when none exists" mode only when no Front is already present (existing or staged) —
  // which is the safe default: it can't create a duplicate Front. "always" can (see #262).
  function maybeAutoFront(news) {
    if (!SETTINGS.autoFront || !news.length) return;
    const first = news.find(it => !it.types.length);   // first untyped cover of this import
    if (!first) return;
    if (SETTINGS.autoFrontMode !== 'always' && MODEL.some(it => !it._del && it.types.includes('Front') && (!_grp || it._rel === first._rel))) return;   // a Front already exists (a release set's: on that release)
    first.types = ['Front'];
  }
  // #781 the Cover Art Archive takes only JPEG / PNG / GIF / PDF. Anything else the
  // browser can decode (WebP, AVIF, BMP; TIFF only in Safari) is re-encoded on a canvas
  // while it's staged, so preview, dims, rotate, download and the upload MIME all see the
  // CAA file. Lossy sources (lossy WebP, AVIF) → JPEG, unless they're transparent — as PNG
  // they'd grow several times for nothing; lossless WebP, BMP, TIFF and anything with
  // alpha → PNG. Colour profile / EXIF are lost, as with rotate.
  // Returns { f, from } (from = the source format when converted), or null if undecodable.
  const CAA_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
  function webpIsLossy(b) {   // walk the RIFF chunks: VP8 = lossy, VP8L = lossless; VP8X carries the alpha flag
    const tag = o => String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3]);
    if (b.length < 16 || tag(0) !== 'RIFF' || tag(8) !== 'WEBP') return false;
    let alpha = false;
    for (let o = 12; o + 8 <= b.length;) {
      const t = tag(o), n = b[o + 4] | (b[o + 5] << 8) | (b[o + 6] << 16) | (b[o + 7] << 24);
      if (t === 'VP8X') alpha = !!(b[o + 8] & 0x10);
      else if (t === 'ALPH') alpha = true;
      else if (t === 'VP8L') return false;
      else if (t === 'VP8 ') return !alpha;
      o += 8 + n + (n & 1);
    }
    return false;
  }
  async function toCaaFile(f) {
    if (CAA_TYPES.includes(f.type)) return { f };
    const from = fileFormat(f.type) || fileFormat(f.name) || 'image';
    let bmp; try { bmp = await createImageBitmap(f); } catch (e) { asLog.warn(`${f.name || from} can't be decoded — skipped (the Cover Art Archive takes JPEG/PNG/GIF/PDF)`); return null; }
    try {
      const cv = document.createElement('canvas'); cv.width = bmp.width; cv.height = bmp.height;
      const ctx = cv.getContext('2d'); ctx.drawImage(bmp, 0, 0);
      let type = 'image/png';
      if (from === 'WEBP') { if (webpIsLossy(new Uint8Array(await f.arrayBuffer()))) type = 'image/jpeg'; }
      else if (from === 'AVIF') {   // AVIF's alpha is buried in its boxes: look at the pixels instead
        const px = ctx.getImageData(0, 0, cv.width, cv.height).data; let alpha = false;
        for (let i = 3; i < px.length; i += 4) if (px[i] < 255) { alpha = true; break; }
        if (!alpha) type = 'image/jpeg';
      }
      const out = await new Promise(res => cv.toBlob(res, type, type === 'image/jpeg' ? 0.95 : undefined));
      if (!out) { asLog.warn(`${f.name || from}: conversion failed — skipped`); return null; }
      const ext = type === 'image/jpeg' ? 'jpg' : 'png';
      const name = ((f.name || 'image').replace(/\.[^./]*$/, '') || 'image') + '.' + ext;
      asLog.info(`Converted ${f.name || from} from ${from} to ${fileFormat(type)} (${fmtSize(f.size)} → ${fmtSize(out.size)})`);
      return { f: new File([out], name, { type }), from };
    } finally { bmp.close && bmp.close(); }
  }
  // metas (optional) carries per-file { types, comment } — used when sourcing covers
  // that already know their type/comment (e.g. a store import, #242)
  async function addFiles(files, metas) {
    const conv = await Promise.all([...files].map(async (f, i) => {
      if (!(f.type.startsWith('image/') || f.type === 'application/pdf')) return null;
      const c = await toCaaFile(f); if (!c) return null;
      return { f: c.f, meta: c.from ? Object.assign({}, metas && metas[i], { convFrom: c.from }) : (metas && metas[i]) };
    }));
    const news = conv.filter(Boolean).map(x => newItem(x.f, x.meta));
    if (!news.length) return;
    maybeAutoFront(news);   // #262 type the first untyped imported cover Front (per setting), before they're inserted
    // New covers go before the existing/published ones (majkinetor: they were landing last). WHERE among
    // the staged-new they land depends on the source (#370):
    //  • a batch harvested from the native add rows (other integrations) can arrive across several passes (an
    //    image not decodable yet is deferred to a later pass), so it APPENDS after covers already staged —
    //    keeping the import's source order instead of reversing.
    //  • a manually-added cover (drop, URL, MH / other provider) is the NEWEST deliberate add, so it LEADS.
    const rest = MODEL.slice().sort((a, b) => a.order - b.order);
    const stagedNew = rest.filter(m => m._new), published = rest.filter(m => !m._new);
    const isSeedBatch = news.some(n => n._seedSrc);
    MODEL = isSeedBatch ? [...stagedNew, ...news, ...published] : [...news, ...stagedNew, ...published];
    MODEL.forEach((it, i) => it.order = i);
    news.forEach(measure);   // fill in each new cover's resolution from its local file
    _dropZone = false; render();
  }
  // #253 a content fingerprint so the same image isn't staged twice. Sourcing
  // (stores/MH/providers) and the add-page harvest can surface the SAME cover more
  // than once — an integration re-fires as it maximises, a provider may return dups, etc.
  async function fileKey(file) {
    try {
      const buf = await file.arrayBuffer();
      const h = await crypto.subtle.digest('SHA-1', buf);
      return file.size + ':' + [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) { return 'sz' + file.size; }   // fallback: byte length only
  }
  // stage files, skipping any whose content already exists as a staged NEW cover
  // (or repeats within this batch). Returns how many were actually added.
  async function addFilesDeduped(files, metas) {
    const have = new Set(MODEL.filter(m => m._new && !m._del && m._contentKey).map(m => m._contentKey));
    const outF = [], outM = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i]; if (!(f.type.startsWith('image/') || f.type === 'application/pdf')) continue;
      const k = await fileKey(f);
      if (have.has(k)) continue;
      have.add(k);
      outF.push(f); outM.push(Object.assign({}, metas && metas[i], { contentKey: k }));
    }
    if (outF.length) await addFiles(outF, outM);
    return outF.length;
  }
  // #243 a drop can include whole FOLDERS — recurse the directory entries to collect every
  // file. webkitGetAsEntry() must be read synchronously while the drop event is live.
  // #359: dropped/browsed folders upload recursively, but BOUNDED — one level of
  // subdirectories deep (the given dir + its immediate subfolders) and at most
  // DIR_MAX_FILES image/PDF files, so a stray huge tree can't stage thousands. Loose
  // files dropped directly are kept as-is (type-filtered downstream by addFiles).
  const DIR_MAX_DEPTH = 1, DIR_MAX_FILES = 100;
  const DIR_ACCEPT_RE = /\.(jpe?g|png|gif|webp|avif|bmp|tiff?|pdf)$/i;   // #781 WebP / AVIF / BMP / TIFF are converted when staged
  let _dropTruncated = false;
  function filesFromDrop(dt) {
    const entries = [...(dt.items || [])].map(i => i.webkitGetAsEntry && i.webkitGetAsEntry()).filter(Boolean);
    if (!entries.some(e => e.isDirectory)) return Promise.resolve([...(dt.files || [])]);
    const out = []; _dropTruncated = false;
    // walk a directory: collect its image/PDF files, descend into subdirs only while
    // within DIR_MAX_DEPTH, and stop once DIR_MAX_FILES is reached.
    const walk = (entry, depth) => new Promise(res => {
      if (out.length >= DIR_MAX_FILES) { _dropTruncated = true; return res(); }
      if (entry.isFile) {
        if (!DIR_ACCEPT_RE.test(entry.name)) return res();   // inside a folder → only CAA image/PDF types
        entry.file(f => { if (out.length < DIR_MAX_FILES) out.push(f); else _dropTruncated = true; res(); }, () => res());
        return;
      }
      if (!entry.isDirectory) return res();
      const rd = entry.createReader();
      const readBatch = () => rd.readEntries(async ents => {
        if (!ents.length || out.length >= DIR_MAX_FILES) return res();
        if (depth >= DIR_MAX_DEPTH && ents.some(e => e.isDirectory)) _dropTruncated = true;   // deeper levels skipped
        const next = ents.filter(e => e.isFile || depth < DIR_MAX_DEPTH);
        await Promise.all(next.map(e => walk(e, e.isDirectory ? depth + 1 : depth)));
        readBatch();
      }, () => res());
      readBatch();
    });
    // top-level dropped FILES kept as-is; dropped DIRECTORIES walked with the bounds above.
    return Promise.all(entries.map(e => e.isFile
      ? new Promise(r => e.file(f => { out.push(f); r(); }, () => r()))
      : walk(e, 0)
    )).then(() => out);
  }
  // #331: an image dragged from another tab/page arrives as a URL, not a File. Pull it out
  // of the drop (uri-list → <img src> in the HTML → a plain-text URL).
  function urlFromDrop(dt) {
    try {
      const uri = (dt.getData('text/uri-list') || '').split(/\r?\n/).map(s => s.trim()).find(s => s && !s.startsWith('#'));
      if (uri) return uri;
      const m = (dt.getData('text/html') || '').match(/<img[^>]+src\s*=\s*["']([^"']+)["']/i);
      if (m) return m[1];
      const txt = (dt.getData('text/plain') || '').trim();
      if (/^https?:\/\//i.test(txt)) return txt;
    } catch (e) {}
    return null;
  }
  // Fetch a dropped image URL (CORS-free via fetchBytes/GM) and wrap it as a File. Sniffs the
  // bytes for a CAA-accepted type (JPEG/PNG/GIF/PDF) or WebP / AVIF / BMP / TIFF (converted when staged, #781); warns + skips anything else.
  async function fileFromUrl(url) {
    asLog.info('Fetching dropped image…');
    const bytes = await fetchBytes(url);
    const hex = [...bytes.slice(0, 4)].map(b => b.toString(16).padStart(2, '0')).join('');
    let type, ext;
    if (hex.startsWith('ffd8ff')) { type = 'image/jpeg'; ext = 'jpg'; }
    else if (hex.startsWith('89504e47')) { type = 'image/png'; ext = 'png'; }
    else if (hex.startsWith('47494638')) { type = 'image/gif'; ext = 'gif'; }
    else if (hex.startsWith('25504446')) { type = 'application/pdf'; ext = 'pdf'; }
    else if (hex.startsWith('52494646') && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP') { type = 'image/webp'; ext = 'webp'; }
    else if (/^ftypavi[fs]$/.test(String.fromCharCode(...bytes.slice(4, 12)))) { type = 'image/avif'; ext = 'avif'; }
    else if (hex.startsWith('424d')) { type = 'image/bmp'; ext = 'bmp'; }
    else if (hex === '49492a00' || hex === '4d4d002a') { type = 'image/tiff'; ext = 'tif'; }
    else { asLog.warn(`Dropped image isn't JPEG/PNG/GIF/PDF, or WebP/AVIF/BMP/TIFF to convert — skipped: ${url.slice(0, 90)}`); return null; }
    let name = ''; try { name = decodeURIComponent(new URL(url).pathname.split('/').pop() || ''); } catch (e) {}
    if (!/\.(jpe?g|png|gif|webp|avif|bmp|tiff?|pdf)$/i.test(name)) name = (name.replace(/\.[^./]*$/, '') || 'dropped-image') + '.' + ext;
    return new File([bytes], name, { type });
  }
  // #604: a dropped / picked .zip is unpacked in the browser and its covers staged as if
  // its folder had been dropped — so an Art Station download (#240) can be dragged
  // straight from the browser's download bar onto another release, no unpacking.
  // Reads the central directory (found via the end-of-central-directory record), and
  // supports the two methods that occur in practice: stored (0 — what #240 writes;
  // covers are already compressed) and deflate (8 — OS / zip tools, via the built-in
  // DecompressionStream). Same bounds as a folder drop: CAA types only, one level of
  // subfolders deep, at most DIR_MAX_FILES. Encrypted, ZIP64 and other methods are
  // skipped and reported rather than guessed at.
  const isZipFile = f => !!f && (/\.zip$/i.test(f.name || '') || /^application\/(?:x-)?zip(?:-compressed)?$/i.test(f.type || ''));
  const MIME_BY_EXT = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif', bmp: 'image/bmp', tif: 'image/tiff', tiff: 'image/tiff', pdf: 'application/pdf' };
  const AS_MANIFEST_RE = /Report created with \[Art Station\]/;
  // exact types + comment from a #244 download name ("03 front,sticker a comment.jpg").
  // Unlike parseName, the "none" placeholder means untyped and KEEPS the comment after it.
  function parseDownloadName(name) {
    const base = String(name || '').replace(/\.[a-z0-9]+$/i, '').replace(/^\s*\d+\s+/, '').trim();
    const sp = base.search(/\s/);
    const head = sp < 0 ? base : base.slice(0, sp), tail = sp < 0 ? '' : base.slice(sp + 1).trim();
    if (head.toLowerCase() === 'none') return { types: [], comment: tail };
    const p = parseName(name);
    return { types: p.types, comment: p.comment };
  }
  async function inflateRaw(bytes) {
    if (typeof DecompressionStream !== 'function') throw new Error('this browser cannot decompress ZIP entries (no DecompressionStream)');
    const out = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
    return new Uint8Array(out);
  }
  async function filesFromZip(zip) {
    const t0 = Date.now();
    const buf = new Uint8Array(await zip.arrayBuffer()), dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    const res = { files: [], metas: [], skipped: [], truncated: false, fromAS: false };
    let eocd = -1;
    for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 0xFFFF); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error('not a ZIP archive (no end-of-central-directory record)');
    const count = dv.getUint16(eocd + 10, true), cdOff = dv.getUint32(eocd + 16, true);
    if (count === 0xFFFF || cdOff === 0xFFFFFFFF) throw new Error('ZIP64 archives are not supported');
    const dec = new TextDecoder();   // #240 writes UTF-8 names; so do current OS/zip tools
    const ents = [];
    for (let n = 0, p = cdOff; n < count; n++) {
      if (p + 46 > buf.length || dv.getUint32(p, true) !== 0x02014b50) throw new Error(`corrupt central directory at entry ${n + 1}/${count}`);
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
      ents.push({ name: dec.decode(buf.subarray(p + 46, p + 46 + nl)), flags: dv.getUint16(p + 8, true), method: dv.getUint16(p + 10, true),
        csize: dv.getUint32(p + 20, true), usize: dv.getUint32(p + 24, true), lho: dv.getUint32(p + 42, true) });
      p += 46 + nl + xl + cl;
    }
    asLog.debug(`Zip ${zip.name}: ${ents.length} entr${ents.length === 1 ? 'y' : 'ies'} — ${ents.map(e => `${e.name} (m${e.method}, ${e.usize}b)`).join(', ').slice(0, 1500)}`);
    const dataOf = async e => {
      if (e.flags & 1) throw new Error('encrypted');
      if (e.csize === 0xFFFFFFFF || e.usize === 0xFFFFFFFF) throw new Error('ZIP64 entry');
      if (dv.getUint32(e.lho, true) !== 0x04034b50) throw new Error('bad local header');
      const start = e.lho + 30 + dv.getUint16(e.lho + 26, true) + dv.getUint16(e.lho + 28, true);
      const raw = buf.subarray(start, start + e.csize);
      if (e.method === 0) return raw;
      if (e.method === 8) return inflateRaw(raw);
      throw new Error('unsupported compression method ' + e.method);
    };
    // Art Station's own archive → its README.md manifest says so; its names are then exact
    const readme = ents.find(e => /^readme\.md$/i.test(e.name));
    if (readme) { try { res.fromAS = AS_MANIFEST_RE.test(dec.decode(await dataOf(readme))); } catch (e) { asLog.debug(`Zip: README.md unreadable — ${e.message || e}`); } }
    const cand = ents.filter(e => !e.name.endsWith('/') && !/(^|\/)__MACOSX\//.test(e.name) && !/(^|\/)\./.test(e.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));   // #244 "NN …" names → cover order
    // zipping a folder wraps every entry in that folder's name ("Album/cover.jpg"); the zip
    // then stands for that folder, so measure depth from inside it — exactly as a drop of
    // the "Album" folder itself would (its "scans/" is one level deep, not two)
    const tops = new Set(cand.map(e => e.name.includes('/') ? e.name.split('/')[0] : ''));
    const wrap = (tops.size === 1 && !tops.has('')) ? 1 : 0;
    if (wrap) asLog.debug(`Zip: everything is inside "${[...tops][0]}/" — depth counted from there`);
    for (const e of cand) {
      const base = e.name.split('/').pop(), depth = e.name.split('/').length - 1 - wrap;
      if (e === readme) continue;
      if (!DIR_ACCEPT_RE.test(base)) { res.skipped.push(`${e.name} (not an image or PDF)`); continue; }
      if (depth > DIR_MAX_DEPTH) { res.truncated = true; asLog.debug(`Zip: ${e.name} is ${depth} folders deep — skipped`); continue; }
      if (res.files.length >= DIR_MAX_FILES) { res.truncated = true; continue; }
      let data; try { data = await dataOf(e); } catch (err) { res.skipped.push(`${e.name} (${err.message || err})`); continue; }
      const ext = base.split('.').pop().toLowerCase();
      res.files.push(new File([data], base, { type: MIME_BY_EXT[ext] }));
      res.metas.push(res.fromAS ? Object.assign({ exactName: true }, parseDownloadName(base)) : undefined);
    }
    asLog.info(`Zip ${zip.name}: ${res.files.length} cover${res.files.length === 1 ? '' : 's'} unpacked in ${Date.now() - t0}ms${res.fromAS ? ' — Art Station archive, types + comments from file names' : ''}${res.skipped.length ? `, ${res.skipped.length} skipped` : ''}${res.truncated ? ', capped' : ''}`);
    res.skipped.forEach(x => asLog.warn('Zip: skipped ' + x));
    if (res.fromAS) res.files.forEach((f, i) => asLog.debug(`Zip: ${f.name} → types=[${res.metas[i].types.join(', ')}] comment="${res.metas[i].comment}"`));
    return res;
  }
  // expand any .zip among the files into its covers (loose files pass through unchanged)
  async function expandZips(files) {
    const out = { files: [], metas: [], zips: 0 };
    for (const f of files) {
      if (!isZipFile(f)) { out.files.push(f); out.metas.push(undefined); continue; }
      out.zips++;
      try {
        const z = await filesFromZip(f);
        out.files.push(...z.files); out.metas.push(...z.metas);
        const notes = [];
        if (z.skipped.length) notes.push(`${z.skipped.length} file${z.skipped.length === 1 ? '' : 's'} skipped (see Log)`);
        if (z.truncated) notes.push(`capped: first ${DIR_MAX_FILES} images, one level of subfolders deep`);
        toast(z.files.length
          ? `Unpacked ${z.files.length} ${z.files.length === 1 ? ITEM : ITEMS} from ${f.name}${notes.length ? ' — ' + notes.join('; ') : ''}`
          : `No JPEG / PNG / GIF / PDF images in ${f.name}${notes.length ? ' — ' + notes.join('; ') : ''}`, notes.length || !z.files.length ? 8000 : 4000);
      } catch (e) { logErr(`Zip: ${f.name}`, e); toast(`Couldn't read ${f.name}: ${e.message || e}`, 8000); }
    }
    return out;
  }
  // Unified drop ingest: local files if present, else fetch a dropped image URL. Returns true
  // when something was staged.
  async function addFromDrop(dt) {
    const dropped = await filesFromDrop(dt);
    if (dropped && dropped.length) {
      const { files, metas, zips } = await expandZips(dropped);   // #604 a .zip → its covers
      if (files.length) await addFiles(files, metas);
      if (_dropTruncated) toast(`Folder upload capped: first ${DIR_MAX_FILES} images, one level of subfolders deep`, 6000);
      return files.length > 0 || !zips;
    }
    const url = urlFromDrop(dt); if (!url) return false;
    try { const f = await fileFromUrl(url); if (f) { await addFiles([f], [{ provImageUrl: url, provUrl: url }]); return true; } }
    catch (e) { asLog.err('Drop fetch failed: ' + (e.message || e)); }
    return false;
  }
  function pickFiles() {
    // Only the types MusicBrainz / the Cover Art Archive accept — `image/*` was too
    // broad (it offered formats the browser can't decode). JPEG · PNG · GIF · PDF, plus WebP / AVIF / BMP / TIFF, converted when staged (#781).
    // #604 plus a .zip of them (e.g. an Art Station download), unpacked in the browser
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/jpeg,image/png,image/gif,image/webp,image/avif,image/bmp,image/tiff,.tif,.tiff,application/pdf,.zip,application/zip'; inp.multiple = true;
    inp.onchange = async () => { const { files, metas } = await expandZips([...inp.files]); if (files.length) await addFiles(files, metas); };
    inp.click();
  }
  // #359: pick a FOLDER → upload its image/PDF files one level of subfolders deep, capped
  // at DIR_MAX_FILES (webkitRelativePath is "folder/[sub/]file", so depth = segments − 2).
  function pickFolder() {
    const inp = document.createElement('input'); inp.type = 'file'; inp.webkitdirectory = true; inp.multiple = true;
    inp.onchange = () => {
      const imgs = [...inp.files].filter(f => DIR_ACCEPT_RE.test(f.name));
      const inDepth = imgs.filter(f => (f.webkitRelativePath.split('/').length - 2) <= DIR_MAX_DEPTH);
      let files = inDepth, truncated = imgs.length > inDepth.length;   // deeper files skipped
      if (inDepth.length > DIR_MAX_FILES) { files = inDepth.slice(0, DIR_MAX_FILES); truncated = true; }
      if (files.length) addFiles(files);
      if (truncated) toast(`Folder upload capped: first ${DIR_MAX_FILES} images, one level of subfolders deep`, 6000);
      else if (!files.length) toast('No JPEG / PNG / GIF / PDF images in that folder (first level)', 5000);
    };
    inp.click();
  }
  // ── Phase 2a: apply staged changes as real MB edits (form-replay) ─────────────
  let R = ENT.base;            // /release/<mbid> | /event/<gid> (let: mbu-art-mount moves it to another release)
  const ART = ENT.art;         // cover-art | event-art — the MB endpoint + form-field suffix
  // credit the tool in every edit note (user's note first, then the attribution)
  const editNote = m => [m.note && m.note.trim(), ATTRIBUTION].filter(Boolean).join('\n\n');
  // #260 a sourced cover records where it came from in ITS OWN add edit note. The commit
  // note is shared across all ops, so this per-cover provenance is appended only to that
  // upload (sourced covers carry _provider/_provUrl; local uploads have neither → nothing added).
  const sourceLine = it => {
    if (!it) return '';
    const who = (it._provider && String(it._provider).trim()) || '';
    const page = (it._provUrl && String(it._provUrl).trim()) || '';
    const img = (it._provImageUrl && String(it._provImageUrl).trim()) || '';
    const main = page || img;
    if (!who && !main) return '';
    let s = `Cover art sourced from ${who || 'an external provider'}`;
    if (main) s += ` — ${main}`;
    if (img && img !== main) s += `\nImage: ${img}`;   // #260 the direct image URL, when distinct from the page
    const from = (it._provMaxFrom && String(it._provMaxFrom).trim()) || '';
    if (from && from !== img) s += `\nMaximised from: ${from}`;   // #717 what the store offered
    return s;
  };
  // #667 the best-cover pick says so in its note
  const bestLine = it => (it && it._bestOf > 1) ? `Art Station chose this as the best of ${it._bestOf} imported covers (highest resolution, then smallest file): ${it.w}×${it.h}${it.bytes ? ', ' + fmtBytes(it.bytes) : ''}` : '';
  // #678 a cover rotated from an existing one records, in its own add edit note, that it
  // replaces the original (the angle stays accurate through repeated rotations — see _rotDeg)
  // #1121 a trimmed copy (_trim) says so too, alone or after the rotation.
  const xformDesc = (it, tail) => [(it._rotDeg || !(it._trim || it._crop)) ? `rotated ${it._rotDeg || 90}°` : '', it._trim ? tail : '', it._crop ? 'cropped' : ''].filter(Boolean).join(' and ');
  const rotLine = it => (it && it._rotatedFrom) ? `${xformDesc(it, 'margins trimmed').replace(/^./, c => c.toUpperCase())} from this release's existing image ${it._rotatedFrom} (which this edit replaces)` : '';
  const editNoteFor = (m, it) => [m.note && m.note.trim(), sourceLine(it), bestLine(it), rotLine(it), ATTRIBUTION].filter(Boolean).join('\n\n');
  // #819 the new cover that takes a removed one's place: its rotated copy (#678), or the best front Mission Control
  // put in for the smaller one (#784)
  const replacementOf = old => MODEL.find(x => x._new && !x._del && !x._sourcing && (x._rotatedFrom === old.id || (x === _mcBest && _mcReplaced === old)));
  // #819 a removal that a new cover replaces says by what, in its own edit note. The uploads register before the
  // removes run, so the new image's id is known; the dry run shows a stand-in for it.
  const replacedLine = (old, dry) => {
    const nu = replacementOf(old);
    if (!nu) return '';
    const id = nu._signed ? nu._signed.image_id : (dry ? '‹image_id›' : null);
    if (id == null) return '';
    const size = it => [it.w && it.h ? `${it.w}×${it.h}` : '', it.bytes ? fmtBytes(it.bytes) : ''].filter(Boolean).join(', ');
    const how = nu._rotatedFrom === old.id ? `, this image ${xformDesc(nu, 'with its margins trimmed')}` : '';
    const who = (nu._provider && String(nu._provider).trim()) || '', page = (nu._provUrl && String(nu._provUrl).trim()) || '';
    const from = !how && (who || page) ? ` from ${who || 'an external provider'}${page ? ': ' + page : ''}` : '';
    const was = size(old);
    const edit = nu._editId ? `${location.origin}/edit/${nu._editId}` : (dry ? '‹edit›' : '');
    return `Replaced by ${imgUrl(id)}${size(nu) ? ` (${size(nu)})` : ''}${how}${from}${edit ? `\nAdded in ${edit}` : ''}${was ? `\nThis image: ${was}` : ''}`;
  };
  // test hook only (#717): the staged sourced covers, with the source lines their edit notes get
  if (mbuTestHooks()) (window.__asTest || (window.__asTest = {})).staged = () => MODEL.filter(x => x._new && !x._sourcing).map(x => ({
    provider: x._provider || '', provUrl: x._provUrl || '', provImageUrl: x._provImageUrl || '', provMaxFrom: x._provMaxFrom || '',
    types: x.types, comment: x.comment, w: x.w, h: x.h, note: sourceLine(x), seedNote: _seedNote }));
  async function getPostForm(url) {
    // through the gate: a plain fetch got MusicBrainz's browser check instead of the form, "no POST form"
    // a busy server (5xx, 429) or a dropped connection gets two more tries, 2 s and 6 s apart
    let html;
    for (let attempt = 1; ; attempt++) {
      let r = null, err = null;
      try { r = await mbnFetch(url, { credentials: 'same-origin' }); } catch (e) { err = e; }
      if (r && r.ok) { html = await r.text(); break; }
      // what MusicBrainz answered, so a failing form read shows where it went (a 404 on an image that is there)
      if (r) asLog('warn', `Form read: GET ${url} → ${r.status}${r.redirected ? ', redirected to ' + r.url : r.url && !r.url.endsWith(url) ? ', answered by ' + r.url : ''}, try ${attempt}`);
      else asLog('warn', `Form read: GET ${url} → ${(err && (err.name + ': ' + err.message)) || 'no answer'}, try ${attempt}`);
      const again = err ? err.name !== 'AbortError' : r.status >= 500 || r.status === 429;
      if (!again || attempt >= 3) throw err || new Error(`GET ${r.status} ${url}`);
      await new Promise(res => setTimeout(res, attempt === 1 ? 2000 : 6000));
    }
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const form = [...doc.querySelectorAll('form')].find(f => (f.getAttribute('method') || '').toUpperCase() === 'POST');
    if (!form) throw new Error('no POST form at ' + url);
    form._action = new URL(form.getAttribute('action') || url, location.origin + url).href;
    return form;
  }
  // carry every hidden field (csrf/nonce/etc.) verbatim — that's the point of form-replay
  function copyHidden(form, params, skip) {
    form.querySelectorAll('input[type=hidden]').forEach(h => { if (h.name && !(skip && skip.test(h.name))) params.append(h.name, h.value); });
  }
  function typeMapOf(form, prefix) {
    const m = {};
    // the label as MB shows it, then (#721) the English name by type id, so a translated
    // label ("Vorderseite") still maps, and an id → name lookup ends on the English one
    const learnt = {};
    form.querySelectorAll(`input[name="${prefix}.type_id"]`).forEach(cb => {
      const l = cb.closest('label'); const n = (l ? l.textContent : '').trim(); if (n) m[n] = cb.value;
      const en = TYPE_BY_ID[cb.value];
      if (en) { m[en] = cb.value; if (n && n !== en) learnt[n] = en; }
    });
    learnTypeNames(learnt);
    return m;
  }
  // #721 translated type name → English, per MB interface language, as MB's forms show them
  // (the add page's uploader, the edit forms a commit reads); no request of its own.
  const typeNamesKey = () => 'artstation:typeNames:' + (document.documentElement.lang || 'en');
  let _typeNames = null;
  function loadTypeNames() {
    if (!_typeNames) { try { _typeNames = JSON.parse(gmLoad(typeNamesKey()) || '{}'); } catch (e) { _typeNames = {}; } }
    return _typeNames;
  }
  function learnTypeNames(learnt) {
    const known = loadTypeNames();
    if (!Object.keys(learnt).some(k => known[k] !== learnt[k])) return;
    Object.assign(known, learnt); gmSave(typeNamesKey(), JSON.stringify(known));
  }
  async function buildEdit(it, meta) {   // retype / comment on an existing cover
    let form;   // _R: a release group's image, on its release; a 404: the release no longer has it
    try { form = await getPostForm(`${it._R || R}/edit-${ART}/${it.id}`); }
    catch (e) { if (/404/.test(String((e && e.message) || e))) { asLog('warn', `Edit: the form of image ${it.id} on ${it._R || R} answers 404; left as not on the release`); return { noop: true, note: 'not on the release any more' }; } throw e; }
    const p = new URLSearchParams(); copyHidden(form, p);
    const tm = typeMapOf(form, `edit-${ART}`);
    // #721 types untouched (only the comment changed): send the ones the form has checked,
    // so a type Art Station couldn't name is never dropped by a comment edit
    if (it.types.join('|') === it._origTypes.join('|')) form.querySelectorAll(`input[name="edit-${ART}.type_id"]:checked`).forEach(cb => p.append(`edit-${ART}.type_id`, cb.value));
    else it.types.forEach(t => { if (tm[t]) p.append(`edit-${ART}.type_id`, tm[t]); });
    p.append(`edit-${ART}.comment`, it.comment);
    p.append(`edit-${ART}.edit_note`, editNote(meta));
    if (meta.votable) p.append(`edit-${ART}.make_votable`, '1');
    return { method: 'POST', url: form._action, body: p };
  }
  async function buildRemove(it, meta) {
    // #264 if the cover is already gone (e.g. removed in a prior edit but lingering in a
    // stale CAA listing), the remove form 404s — treat that as "already removed", not an error.
    let form;
    try { form = await getPostForm(`${it._R || R}/remove-${ART}/${it.id}`); }
    catch (e) { if (/\b404\b/.test(String((e && e.message) || e))) return { noop: true, note: 'already removed (not on the release)' }; throw e; }
    const p = new URLSearchParams(); copyHidden(form, p);
    p.append('confirm.edit_note', [meta.note && meta.note.trim(), replacedLine(it, meta.dry), ATTRIBUTION].filter(Boolean).join('\n\n'));   // #819
    if (meta.votable) p.append('confirm.make_votable', '1');
    return { method: 'POST', url: form._action, body: p };
  }
  // Phase 2b: upload a new image. (1) sign via MB, (2) POST file to archive.org, (3) register.
  // The sign endpoint reserves an image_id/nonce per call and fetches an S3 policy from the
  // Internet Archive, so concurrent calls for the same release RACE and 500 — committing 6
  // covers, only the 1st succeeded and the rest failed "sign 500". So serialise signing
  // through a gate (the slow S3 PUT still overlaps) and retry transient 5xx/429 (IA flakes).
  let _signGate = Promise.resolve();
  async function signUploadRaw(mime, ctl, rel) {   // rel: a release set's image goes to its own release
    for (let attempt = 1; ; attempt++) {
      if (ctl && ctl.aborted) throw new Error('cancelled');
      const r = await mbnFetch(`/ws/js/${ART}-upload/${rel || MBID}?mime_type=${encodeURIComponent(mime || 'image/jpeg')}`, { credentials: 'same-origin', signal: ctl && ctl.ac.signal });
      if (r.ok) return r.json();   // { action, image_id, formdata, nonce }
      if (attempt >= 4 || ![429, 500, 502, 503, 504].includes(r.status)) throw new Error('sign ' + r.status);
      asLog.debug(`Upload: sign got ${r.status}, retrying (${attempt}/3)`);
      await new Promise(res => setTimeout(res, 500 * attempt + Math.floor(Math.random() * 400)));   // backoff + jitter
    }
  }
  function signUpload(mime, ctl, rel) {
    const run = () => signUploadRaw(mime, ctl, rel);
    const p = _signGate.then(run, run);   // one sign at a time, regardless of prior failures
    _signGate = p.catch(() => {});
    return p;
  }
  const _addForm = new Map();   // per release: a release set's adds go to several
  // a failed read is dropped, not kept: kept, it failed every later add and every repeat until a reload
  const addForm = (base = R) => { if (!_addForm.has(base)) _addForm.set(base, getPostForm(`${base}/add-${ART}`).catch(e => { _addForm.delete(base); throw e; })); return _addForm.get(base); };
  // step 1: sign (serialised by the gate above) then PUT the file to archive.org. Stores
  // the signed upload on the item; the slow PUT is the part that overlaps across items.
  async function uploadStep(it, onProgress, ctl) {
    if (ctl && ctl.aborted) throw new Error('cancelled');
    const mime = (it._fileObj && it._fileObj.type) || 'image/jpeg';
    const signed = await signUpload(mime, ctl, it._rel);
    if (ctl && ctl.aborted) throw new Error('cancelled');
    const fd = new FormData();
    Object.entries(signed.formdata).forEach(([k, v]) => fd.append(k, v));
    fd.append('file', it._fileObj, (it._fileObj && it._fileObj.name) || String(signed.image_id));
    // XHR (not fetch) so we get upload progress + a timeout — a big cover used to
    // sit silently with no feedback, and a stalled POST would hang forever. #240/#235
    // The live xhr is registered on ctl so Cancel can abort an in-flight upload.
    await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', signed.action);
      mbnXhr(xhr, signed.action, 'POST', undefined, { entity: ENT.kind });
      // #560: configurable, because a 50–100MB PDF booklet against a slow
      // Internet Archive outlasted the old hardcoded 5 minutes and failed here
      // while the native uploader (which sets no timeout at all) got through.
      xhr.timeout = uploadTimeoutMs();
      if (ctl) ctl.xhrs.add(xhr);
      const done = () => { if (ctl) ctl.xhrs.delete(xhr); };
      xhr.upload.onprogress = e => { if (e.lengthComputable && onProgress) onProgress(e.loaded, e.total); };
      xhr.onload = () => { done(); (xhr.status >= 200 && xhr.status < 300) ? resolve() : reject(new Error('IA upload ' + xhr.status)); };
      xhr.onerror = () => { done(); reject(new Error('IA upload network error')); };
      // #560: name the limit and where to change it — "timed out" alone gave no
      // hint that this is a setting, and the fix (a bigger number) is one click away.
      xhr.ontimeout = () => { done(); reject(new Error(`IA upload timed out after ${Math.round(uploadTimeoutMs() / 60000)} min — raise "Upload timeout" in setup (⚙︎) if the Internet Archive is slow`)); };
      xhr.onabort = () => { done(); reject(new Error('cancelled')); };
      xhr.send(fd);
    });
    it._signed = signed;
  }
  // step 2: register on MB. Runs beside the other uploads (#362), one POST at a time (#819) — the per-upload `position`
  // only groups the batch, so the trailing reorder edit is what sets the final order (see buildReorder / runAdds).
  async function registerStep(it, meta, ctl) {
    const form = await addForm(it._R || R);
    const tm = typeMapOf(form, `add-${ART}`);
    const typeIds = it.types.map(t => tm[t]).filter(Boolean);
    const mime = (it._fileObj && it._fileObj.type) || 'image/jpeg';
    const p = new URLSearchParams(); copyHidden(form, p, /\.(nonce|position|id|type_id|comment|mime_type)$/);
    p.append(`add-${ART}.id`, it._signed.image_id);
    p.append(`add-${ART}.position`, String(it.order + 1));
    p.append(`add-${ART}.nonce`, it._signed.nonce);
    p.append(`add-${ART}.mime_type`, mime);   // required Select (MB Form::Role::AddArt)
    typeIds.forEach(id => p.append(`add-${ART}.type_id`, id));
    p.append(`add-${ART}.comment`, it.comment);
    p.append(`add-${ART}.edit_note`, editNoteFor(meta, it));   // #260 include this cover's source, if any
    if (meta.votable) p.append(`add-${ART}.make_votable`, '1');
    // #819: one register at a time: the page MusicBrainz redirects to carries the session's "your edit (#N) has been
    // entered" banner, which a register beside it could take. The uploads before it still overlap.
    const run = () => registerPost(it, p, ctl);
    const done = _regGate.then(run, run);
    _regGate = done.catch(() => {});
    return done;
  }
  let _regGate = Promise.resolve();
  async function registerPost(it, p, ctl) {
    // #772: through the gate, which passes MusicBrainz's browser check and asks again
    const add = await mbnFetch(`${it._R || R}/add-${ART}`, { method: 'POST', body: p, credentials: 'same-origin', signal: ctl && ctl.ac.signal }, { log: (l, m) => asLog[l === 'warn' ? 'warn' : 'info'](m) });
    if (!add || !add.ok) throw new Error('add ' + (add ? add.status : 'failed'));
    // #772: a saved edit redirects to the cover-art page; the form again (an error) or the browser check
    // is a 200 too, which counted as entered while nothing was
    if (!add.redirected || /\/add-[a-z-]+$/.test(new URL(add.url).pathname)) {
      const why = await formError(add);
      asLog.warn(`Upload: MusicBrainz didn't save the edit (HTTP ${add.status}, ${add.url})${why ? ': ' + why : ''}`);
      throw new Error("MusicBrainz didn't save the edit" + (why ? ': ' + why : ''));
    }
    // #819 the add's edit, from that banner's link, for the note of the removal it replaces
    try {
      const doc = new DOMParser().parseFromString(await add.text(), 'text/html');
      const m = [...doc.querySelectorAll('.banner.flash a[href]')].map(a => (a.getAttribute('href') || '').match(/\/edit\/(\d+)\/?$/)).find(Boolean);
      it._editId = m ? m[1] : null;
      asLog.debug(`Upload: edit ${it._editId ? '#' + it._editId : 'number not on the page'}`);
    } catch (e) { it._editId = null; }
  }
  // why MusicBrainz answered an edit's POST with a page instead of a redirect: the browser check, or the form again
  // with its errors
  async function formError(r) {
    try {
      const html = await r.text();
      if (/<title>\s*Verifying your browser\s*<\/title>/i.test(html)) return 'MusicBrainz asked to verify the browser';
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return [...doc.querySelectorAll('#page .error, #page ul.errors li')].map(e => e.textContent.trim()).filter(Boolean).join(' · ').slice(0, 300);
    } catch (e) { return ''; }
  }
  async function runAdd(it, meta, dry, report) {   // dry-run summary only (live uses runAdds)
    const mime = (it._fileObj && it._fileObj.type) || 'image/jpeg';
    const form = await addForm(it._R || R);
    const typeIds = it.types.map(t => typeMapOf(form, `add-${ART}`)[t]).filter(Boolean);
    report(`1. GET /ws/js/${ART}-upload/${it._rel || MBID}?mime_type=${mime}  → {action,image_id,formdata,nonce}\n`
      + `2. POST ‹signed archive.org action›  multipart: ‹policy,signature,key,AWSAccessKeyId…› + file (${(it._fileObj && it._fileObj.name) || 'file'}, ${(it._fileObj && it._fileObj.size) || '?'}b)\n`
      + `3. POST ${it._R || R}/add-${ART}\n   add-${ART}.id=‹image_id›\n   add-${ART}.position=${it.order + 1}\n   add-${ART}.nonce=‹nonce›\n   add-${ART}.mime_type=${mime}\n`
      + `   add-${ART}.type_id=${typeIds.join(',') || '(none)'}\n   add-${ART}.comment=${it.comment}\n   add-${ART}.edit_note=${editNoteFor(meta, it).replace(/\n+/g, ' / ')}`
      + (meta.votable ? `\n   add-${ART}.make_votable=1` : ''));
  }
  async function buildReorder(meta, rel) {     // single edit: full ordered artwork list (rel: one release of a release group's)
    const base = rel ? '/release/' + rel : R, mine = it => !rel || it._rel === rel;
    // #821: with only the cover that replaces a removed one (an auto-edit removal, already done) there is nothing to order
    const one = { noop: true, note: `only one ${ITEM} left: nothing to order` };
    let form;
    try { form = await getPostForm(`${base}/reorder-${ART}`); }
    catch (e) { if (MODEL.filter(it => mine(it) && !it._del && !it._sourcing).length < 2) { asLog.info(`Reorder: no form (${e && e.message}), and only one ${ITEM} stays: skipped`); return one; } throw e; }
    const p = new URLSearchParams(); copyHidden(form, p, /\.artwork\./);
    // #261 the full final order — NEW covers included by their post-upload image_id (runs
    // after the uploads register). MB's add `position` only places the whole upload as a
    // group, so without this the relative order of multiple new covers (or a new cover
    // slotted among existing ones) isn't preserved.
    const seq = MODEL.filter(it => mine(it) && !it._del && !it._sourcing).sort((a, b) => a.order - b.order);
    let ids = seq.map(it => it._new ? (it._signed && it._signed.image_id) : it.id).filter(Boolean).map(String);   // a new cover whose upload failed is left out
    // #784: every image the form lists goes in, the ones the gallery drops (a removal still open for votes) last:
    // MusicBrainz takes no reorder that leaves one out, nor one naming an image it no longer has (removed just now,
    // or gone from a listing the archive hasn't rewritten yet)
    const has = [...form.querySelectorAll('input[name$=".id"]')].filter(h => /\.artwork\.\d+\.id$/.test(h.name) && h.value).map(h => String(h.value));
    if (has.length) {
      const gone = ids.filter(id => !has.includes(id));
      if (gone.length) { asLog.info(`Reorder: ${gone.join(', ')} no longer on the release, left out`); ids = ids.filter(id => has.includes(id)); }
      has.forEach(id => { if (!ids.includes(id)) ids.push(id); });
    }
    asLog.info(`Reorder: ${ids.join(', ')}`);
    if (ids.length < 2) return one;
    ids.forEach((id, n) => {
      p.append(`reorder-${ART}.artwork.${n}.id`, id);
      p.append(`reorder-${ART}.artwork.${n}.position`, String(n + 1));
    });
    p.append(`reorder-${ART}.edit_note`, editNote(meta));
    if (meta.votable) p.append(`reorder-${ART}.make_votable`, '1');
    return { method: 'POST', url: form._action, body: p };
  }
  // ordered work list (uploads are Phase 2b): remove → retype/comment → reorder
  function buildPlan() {
    if (_grp) return grpPlan();
    const plan = [];
    MODEL.filter(it => it._new && !it._del && !it._sourcing).forEach(it => plan.push({ label: `Add ${it.types[0] || 'new image'}${it.comment ? ` “${it.comment}”` : ''} (upload)`, kind: 'add', it, run: (m, dry, report) => runAdd(it, m, dry, report) }));
    MODEL.filter(it => it._del && !it._new).forEach(it => plan.push({ label: `Remove ${it.types[0] || ITEM}`, id: it.id, kind: 'remove', build: m => buildRemove(it, m) }));
    MODEL.filter(it => !it._del && !it._new && (it.comment !== it._origComment || it.types.join('|') !== it._origTypes.join('|')))
      .forEach(it => {
        // readable description of what changed on this cover (the panel list now
        // doubles as the "pending operations" view — #234)
        const ch = [];
        if (it.types.join('|') !== it._origTypes.join('|')) ch.push(`type → ${it.types.join(', ') || '(none)'}`);
        if (it.comment !== it._origComment) ch.push(`comment → ${it.comment ? `“${it.comment}”` : '(cleared)'}`);
        plan.push({ label: `Edit ${it._origTypes[0] || ITEM}: ${ch.join(', ')}`, id: it.id, kind: 'edit', build: m => buildEdit(it, m) });
      });
    const ex = MODEL.filter(it => !it._del && !it._new);
    const now = ex.slice().sort((a, b) => a.order - b.order).map(it => it.id).join(',');
    const orig = ex.slice().sort((a, b) => a._origOrder - b._origOrder).map(it => it.id).join(',');
    // #261 reorder when the existing order changed OR new covers were uploaded among
    // others (their order isn't honoured by the per-upload position alone). Needs ≥2 covers.
    // #821: a cover being removed counts too: while its removal is open for votes it stays first, and an upload
    // that replaces it went in last (buildReorder puts it after the rest)
    const all = MODEL.filter(it => !it._del && !it._sourcing);
    const stay = MODEL.filter(it => !it._sourcing && (!it._del || !it._new));
    const reorderNeeded = stay.length >= 2 && (now !== orig || all.some(it => it._new));
    if (reorderNeeded) plan.push({ label: 'Reorder ' + ITEMS, kind: 'reorder', build: m => buildReorder(m) });
    return plan;
  }

  // #493: right-click "Enter edit" still OPENS the review dialog (so the plan is visible,
  // same as a normal left-click) but starts the run automatically instead of waiting for a
  // "Run" click — for a single-image digital-provider upload there's nothing to actually
  // decide, just cut the extra click. `immediate` defers the auto-run past the next paint
  // (double rAF) so the dialog genuinely renders open first, rather than firing in the same
  // synchronous tick and never visibly appearing before the run's own DOM updates take over.
  /* #595 (vzell): "by dragging and releasing the resize handler with the mouse
     the dialog closes immediately as soon as releasing the mouse."

     A `click` whose mousedown and mouseup have DIFFERENT targets is dispatched on
     their nearest COMMON ANCESTOR. Drag the box's resize corner and the pointer
     ends up over the backdrop, so the pair is (box, overlay) and the click is
     dispatched on the overlay — `e.target === ov` was true for a gesture that
     began inside the dialog. The same thing happens selecting text in the edit
     note and releasing past the edge, which threw the note away without a word.

     Requiring the gesture to have STARTED on the backdrop is what separates
     "clicked outside" from "finished a drag outside". `extra` is an additional
     guard evaluated at click time (a run in flight, an open popover, …). */
  /* #595, second half (vzell): "When then clicking the 'Enter edit' button again,
     it starts with the original size again." Every open rebuilds the dialog, so a
     resize lasted exactly as long as that one dialog — and for someone who makes
     it large every time ("personal habit"), that is a resize per open forever.

     Remembered per dialog kind, the same way Fusion persists its own window
     (ResizeObserver → GM storage). Sizes are clamped to the viewport on restore,
     so a size saved on a big monitor cannot leave the dialog larger than the
     screen it is reopened on. */
  const AS_DLG_SIZE_KEY = 'artstation:dialogSize';
  function asDlgSizes() { try { return JSON.parse(gmLoad(AS_DLG_SIZE_KEY) || '{}') || {}; } catch (e) { return {}; } }
  /* #668 the commit dialog's operations went to two columns, which need its new wider
     default. A size saved before that (#595) would keep reopening it in one cramped
     column, so ("ignore any saved size", majkinetor) a saved size without the `m`
     mark is ignored and the default applies; resizes from now on are remembered.
     The mark went to 669 when Mission Control's frame was found saving its own clamped
     width (majkinetor: "my enter edit on regular AS was wider before this"): a frame
     narrower than the saved size restored a smaller width, and the next change of the
     box's size saved that as if it had been resized by hand. Sizes saved before are
     ignored once, and the frame now never saves. */
  const DLG_MIG = 669;
  function rememberDialogSize(box, kind) {
    let saved = asDlgSizes()[kind];
    if (saved && saved.m !== DLG_MIG) { asLog.debug(`Dialog ${kind}: ignoring a size saved before #668 (${saved.w}x${saved.h})`); saved = null; }
    if (saved && saved.w > 0 && saved.h > 0) {
      box.style.width = Math.min(saved.w, Math.round(window.innerWidth * 0.94)) + 'px';
      box.style.height = Math.min(saved.h, Math.round(window.innerHeight * 0.88)) + 'px';
    }
    // Mission Control's frame is narrower than the page: it uses a saved size but never saves one
    if (MC_FRAME) return;
    // only a size the resizer set is saved, never the one restored (or clamped) above
    const set = { w: parseFloat(box.style.width) || 0, h: parseFloat(box.style.height) || 0 };
    // The observer fires once on observe() with the CURRENT size; that would
    // write back whatever was just restored, which is harmless, but it would
    // also persist the default size for a dialog nobody ever resized. Skip the
    // first callback so only a real resize is recorded.
    let first = true;
    try {
      new ResizeObserver(() => {
        if (first) { first = false; return; }
        if (!box.isConnected) return;
        // ⚠ what the UA resizer writes to style.width is a CONTENT-box value —
        // .as-cm-box is content-box and carries 18px/20px padding. Storing
        // offsetWidth (which includes that padding) and assigning it back to
        // style.width grew the dialog by 40x36px on every reopen. Measured.
        // Reading back the resizer's own inline values needs no box-model
        // arithmetic and cannot drift if the padding or box-sizing changes.
        const w = parseFloat(box.style.width), h = parseFloat(box.style.height);
        if (!(w > 0) || !(h > 0) || (w === set.w && h === set.h)) return;
        set.w = w; set.h = h;
        const all = asDlgSizes();
        all[kind] = { w: Math.round(w), h: Math.round(h), m: DLG_MIG };
        gmSave(AS_DLG_SIZE_KEY, JSON.stringify(all));
      }).observe(box);
    } catch (e) { /* no ResizeObserver — the dialog just won't remember its size */ }
  }
  function onBackdropClick(ov, run, extra) {
    ov.addEventListener('mousedown', e => { ov._downOnBackdrop = (e.target === ov); });
    ov.addEventListener('click', e => {
      const fromBackdrop = ov._downOnBackdrop; ov._downOnBackdrop = false;
      if (e.target !== ov || !fromBackdrop) return;
      if (extra && !extra()) return;
      run();
    });
  }
  function enterEdit(immediate, opt) {
    document.getElementById('as-commit')?.remove();
    const group = !!_grp, plan = buildPlan();
    const ov = document.createElement('div'); ov.id = 'as-commit';
    /* #668 (majkinetor): "Edit note dominates enter edit so we can't really see most
       of the individual progress." The note is rarely changed but often holds a
       long block from a sourcing script, so it now opens COLLAPSED to a one-line
       summary (line count + first line) and expands on click. Each operation row
       carries the cover it acts on and its progress bar under the label, and Dry
       run moved off the footer into the Submit button's menu. */
    const opThumb = o => o.kind === 'reorder' ? '<span class="as-cm-thi">⇅</span>'
      : o.it && o.it._file ? `<img alt="" data-alt="" src="${esc(o.it._file)}">`
      : o.id ? `<img alt="" data-alt="${esc(imgUrl(o.id))}" src="${esc(thumb(o.id, 250))}">` : '<span class="as-cm-thi">🖼</span>';
    ov.innerHTML = `<div class="as-cm-box">
      <div class="as-cm-h"><span class="as-cm-h-t" data-tip="Each change is applied as a MusicBrainz edit">Apply ${plan.length} change${plan.length===1?'':'s'}</span><a class="as-cm-hist" href="${ART_EDITS_URL}" target="_blank" rel="noopener noreferrer" data-tip="Your ${ENT.noun} edits on MusicBrainz">🕓 My edits</a><button type="button" class="as-cm-x" data-tip="Close\nDuring a run, it cancels the run">✕</button></div>
      <div class="as-cm-prog" hidden><div class="as-cm-prog-track"><div class="as-cm-prog-fill"></div></div><span class="as-cm-prog-txt"></span></div>
      <div class="as-cm-list">${plan.map((o, i) => `<div class="as-cm-op" data-i="${i}"><div class="as-cm-line"><span class="as-cm-st">○</span><span class="as-cm-th">${opThumb(o)}</span><div class="as-cm-main"><div class="as-cm-ttl"><span class="as-cm-lb">${esc(o.what || o.label)}</span>${o.id ? ` <span class="as-cm-id">#${esc(o.id)}</span>` : ''}${o.skip ? `<span class="as-cm-skip">${esc(o.skip)}</span>` : ''}</div>${o.rel ? `<div class="as-cm-rel" title="${esc(o.rel)}">${esc(o.rel)}</div>` : ''}<span class="as-cm-bar"><span class="as-cm-bfill"></span></span></div></div><div class="as-cm-payload"></div></div>`).join('')}</div>
      <div class="as-cm-nb">
        <div class="as-cm-ns" role="button" tabindex="0" data-tip="The edit note added to each edit\nClick: show or hide it"><span class="as-cm-ni">📝</span><b>Note</b><span class="as-cm-nl"></span><span class="as-cm-np"></span><span class="as-cm-nc">▸</span></div>
        <div class="as-cm-nbody"><textarea class="as-cm-note edit-note" rows="2" placeholder="optional edit note shown on each edit"></textarea></div>
      </div>
      <div class="as-cm-f"><label class="as-cm-chk"><input type="checkbox" class="as-cm-vote"> Make votable</label><span class="as-sp"></span><button class="as-btn as-cm-cancel">Cancel</button><span class="as-cm-split"><button class="as-btn as-cm-go">Submit edits</button><button type="button" class="as-btn as-cm-more" data-tip="More ways to run">▾</button><div class="as-cm-menu" hidden><button type="button" class="as-cm-mi as-cm-dryrun" data-tip="Show what each edit would send, without submitting anything">👁 Dry run</button></div></span></div>
      <div class="as-cm-ar"></div>
    </div>`;
    document.body.appendChild(ov); mbuPinOverlay(ov);
    // a cover whose CAA thumbnail isn't generated yet falls back to the original, then to nothing
    ov.querySelectorAll('.as-cm-th img').forEach(img => img.addEventListener('error', () => {
      const alt = img.dataset.alt; img.dataset.alt = '';
      if (alt) img.src = alt; else img.replaceWith(Object.assign(document.createElement('span'), { className: 'as-cm-thi', textContent: '🖼' }));
    }));
    const noteEl = ov.querySelector('.as-cm-note'), nb = ov.querySelector('.as-cm-nb');
    if (_seedNote && !group) noteEl.value = _seedNote;   // #248/#364 carry over a seeded edit note (the native add page's)
    const paintNote = () => {
      const v = noteEl.value.trim(), lines = v ? v.split('\n').length : 0;
      ov.querySelector('.as-cm-nl').textContent = lines ? `${lines} line${lines === 1 ? '' : 's'}` : 'empty';
      ov.querySelector('.as-cm-np').textContent = v ? v.split('\n').find(l => l.trim()).trim().replace(/^https?:\/\/(www\.)?/, '') : 'click to add one';
    };
    const toggleNote = open => {
      open = open == null ? !nb.classList.contains('open') : open;
      nb.classList.toggle('open', open);
      ov.querySelector('.as-cm-nc').textContent = open ? '▾' : '▸';
      if (open) noteEl.focus();
      asLog.debug(`Commit: edit note ${open ? 'expanded' : 'collapsed'} (${noteEl.value.length} chars)`);
    };
    noteEl.addEventListener('input', paintNote); paintNote();
    const ns = ov.querySelector('.as-cm-ns');
    ns.onclick = () => toggleNote();
    ns.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleNote(); } };
    const closeMenu = installCommitMenu(ov);
    // backdrop click closes — but NOT while a live run is in flight (#269): that
    // path bypassed the abort, orphaning the in-flight edits. During a run the only
    // exits are Cancel (aborts) or Close (after it finishes).
    onBackdropClick(ov, () => { arStop(ov); ov.remove(); }, () => !ov._running);   // #595
    /* #1127 (majkinetor): the commit dialog sizes itself to its changes each time it opens and
       no longer remembers a size: one image in a 980px box looked odd. The list gets exactly
       the 300px columns it needs, up to three and as many as the screen holds, and the box
       is 40px wider for the list's padding, border and scrollbar. The first version summed
       the parts exactly, came out short, and dropped to two columns ("it needs to accommodate
       3 covers"). 480px keeps the header and the footer on one line. */
    { const box = ov.querySelector('.as-cm-box');
      const cols = Math.max(1, Math.min(3, plan.length, Math.floor((window.innerWidth * 0.94 - 80) / 308)));
      // no inline column count: the CSS auto-fill reflows the cards when the box is resized
      const maxW = Math.round(window.innerWidth * 0.94);
      box.style.width = Math.min(Math.max(cols * 308 + 40, 640), maxW) + 'px';
      /* majkinetor: the arithmetic above guessed the list's padding, border and scrollbar,
         and three columns still came out one short (two cards and an empty strip). Measure
         the list as laid out and widen or narrow the box by exactly what its columns lack. */
      const list = ov.querySelector('.as-cm-list');
      if (list) {
        const cs = getComputedStyle(list);
        /* clientWidth is rounded: at 150% zoom Firefox reported 916 for a 915.3px list, the
           check passed, and the third column still wrapped. Measure fractions, keep 20px spare
           for rounding and a classic scrollbar, including when the list later grows. */
        const inner = list.getBoundingClientRect().width - parseFloat(cs.borderLeftWidth) - parseFloat(cs.borderRightWidth)
          - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const need = cols * 300 + (cols - 1) * 8 + 20;
        if (Math.abs(inner - need) > 0.5) box.style.width = Math.min(Math.max(Math.ceil(parseFloat(box.style.width) + need - inner), 640), maxW) + 'px';
      } }
    ov.querySelector('.as-cm-cancel').onclick = () => { arStop(ov); ov.remove(); };
    // #668 the ✕ is the Cancel/Close button's twin: mid-run it aborts (the dialog stays
    // up to show what was cancelled), otherwise it closes. A dry run has nothing to abort.
    ov.querySelector('.as-cm-x').onclick = () => {
      const c = ov.querySelector('.as-cm-cancel');
      if (ov._running && !c.disabled) c.click(); else if (!ov._running) { arStop(ov); ov.remove(); }
    };
    const goBtn = ov.querySelector('.as-cm-go');
    const go = dry => {
      closeMenu();
      asLog.debug(`Commit: ${dry ? 'dry run' : 'submit'} of ${plan.length} operation(s), note ${noteEl.value.length} chars`);
      runPlan(ov, plan, { note: noteEl.value, votable: ov.querySelector('.as-cm-vote').checked, dry, group });
    };
    goBtn.onclick = () => go(false);
    ov.querySelector('.as-cm-dryrun').onclick = () => go(true);
    if (immediate) requestAnimationFrame(() => requestAnimationFrame(() => go(false)));   // let the dialog actually paint first
  }
  // #668 the Submit button's ▾ menu (Dry run). Dismissed by an outside press, and
  // that press's trailing click is swallowed so it can't also hit what's underneath
  // (#305). Returns closeMenu(), which reports whether a menu was actually open.
  function installCommitMenu(ov) {
    const more = ov.querySelector('.as-cm-more'), menu = ov.querySelector('.as-cm-menu');
    const close = () => { if (menu.hidden) return false; menu.hidden = true; more.classList.remove('on'); return true; };
    more.onclick = e => { e.stopPropagation(); if (!close()) { menu.hidden = false; more.classList.add('on'); asLog.debug('Commit: run menu opened'); } };
    ov.addEventListener('pointerdown', e => {
      if (menu.hidden || e.target.closest('.as-cm-menu, .as-cm-more')) return;
      close();
      const swallow = ev => { ev.stopPropagation(); ev.preventDefault(); };
      ov.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => ov.removeEventListener('click', swallow, { capture: true }), 400);
    }, true);
    ov.addEventListener('keydown', e => { if (e.key === 'Escape' && close()) e.stopPropagation(); });
    return close;
  }
  // #278: per-row progress bar pinned on the right of each op row. `pct` null →
  // leave the width; `state` colours it (busy=indeterminate sweep, ''=in-progress
  // accent, done=green, dry=muted, err=red, cancel=grey).
  function setRowBar(row, pct, state) {
    if (!row) return;
    const bar = row.querySelector('.as-cm-bar'); if (!bar) return;
    bar.classList.add('on');
    bar.classList.remove('busy', 'done', 'dry', 'err', 'cancel');
    if (state) bar.classList.add(state);
    if (pct != null) { const f = bar.querySelector('.as-cm-bfill'); if (f) f.style.width = Math.max(0, Math.min(100, pct)) + '%'; }
  }
  async function runOp(ov, op, meta, ctl) {
    const row = ov.querySelector(`.as-cm-op[data-i="${op._i}"]`);
    const st = row.querySelector('.as-cm-st'), pay = row.querySelector('.as-cm-payload');
    if (op.skip) { st.textContent = '⏭'; return; }
    if (ctl && ctl.aborted) { st.textContent = '⛔'; setRowBar(row, 100, 'cancel'); return; }
    st.textContent = '⏳'; setRowBar(row, null, 'busy');
    if (!meta.dry && !op.run) asLog.info(`${op.label} — applying…`);   // make each commit operation visible as it runs
    try {
      if (op.run) {                         // multi-step op (uploads) reports its own payload
        await op.run(meta, meta.dry, txt => { pay.textContent = txt; });
        st.textContent = meta.dry ? '👁' : '✅'; if (meta.dry) row.classList.add('dry');
        setRowBar(row, 100, meta.dry ? 'dry' : 'done');
      } else {
        const req = await op.build(meta);
        if (req && req.noop) { st.textContent = '✅'; pay.textContent = req.note || 'nothing to do'; setRowBar(row, 100, 'done'); return; }   // #264 already-done op (e.g. removing a cover that's already gone)
        if (meta.dry) {
          st.textContent = '👁'; row.classList.add('dry');
          pay.textContent = `${req.method} ${req.url}\n${decodeURIComponent(req.body.toString()).replace(/\+/g, ' ').replace(/&/g, '\n  ')}`;
          setRowBar(row, 100, 'dry');
        } else {
          const r = await mbnFetch(req.url, { method: 'POST', body: req.body, credentials: 'same-origin', signal: ctl && ctl.ac.signal }, { log: (l, m) => asLog[l === 'warn' ? 'warn' : 'info'](m) });
          if (!r || !r.ok) throw new Error('HTTP ' + (r ? r.status : 'failed'));
          // #784: an edit is entered when MusicBrainz redirects away from its form; the form again (200) carries its
          // error, which was counted as done, and the reorder after Mission Control's uploads never went in
          if (!r.redirected || new URL(r.url).pathname === new URL(req.url, location.href).pathname) { const why = await formError(r); asLog.warn(`Edit: MusicBrainz didn't save ${op.label} (${r.url})${why ? ': ' + why : ''}`); throw new Error("MusicBrainz didn't save the edit" + (why ? ': ' + why : '')); }
          st.textContent = '✅'; setRowBar(row, 100, 'done');
          asLog.ok(`Edit: ${op.label}`);
        }
      }
    } catch (e) {
      const cancelled = ctl && ctl.aborted;
      st.textContent = cancelled ? '⛔' : '❌'; pay.textContent = String(e && e.message || e);
      setRowBar(row, 100, cancelled ? 'cancel' : 'err');
      if (!cancelled) { row.classList.add('err'); op._err = true; logErr(`Edit: ${op.label}`, e); }   // #275: flag for the Repeat retry
    }
  }
  // bounded-concurrency map
  async function pool(items, conc, fn) {
    let i = 0;
    const worker = async () => { while (i < items.length) { const k = i++; await fn(items[k]); } };
    await Promise.all(Array.from({ length: Math.min(conc, items.length || 1) }, worker));
  }
  const runPool = (ops, conc, ov, meta, ctl) => pool(ops, conc, op => runOp(ov, op, meta, ctl));
  // adds: upload to archive.org AND register on MB in PARALLEL, per image. Position is not relied on here
  // (MB's add `position` only places the whole upload as one group) — the trailing reorder edit is what
  // establishes the final order, so register order no longer matters. (#362)
  async function runAdds(ov, addOps, meta, ctl) {
    if (meta.dry || !addOps.length) return runPool(addOps, meta.dry ? 8 : 1, ov, meta, ctl);
    const rowOf = op => ov.querySelector(`.as-cm-op[data-i="${op._i}"]`);
    const setSt = (op, s) => { rowOf(op).querySelector('.as-cm-st').textContent = s; };
    const fail = (op, e) => { const row = rowOf(op); row.querySelector('.as-cm-st').textContent = '❌'; row.querySelector('.as-cm-payload').textContent = String(e && e.message || e); row.classList.add('err'); op._err = true; setRowBar(row, 100, 'err'); logErr(`Upload: ${op.label}`, e); };
    const stop = (op) => { setSt(op, '⛔'); op._err = true; setRowBar(rowOf(op), 100, 'cancel'); };
    addOps.forEach(op => { setSt(op, '⏳'); setRowBar(rowOf(op), null, 'busy'); });
    // #698: bytes per upload, for the upload rate on the overall bar (see upRateText)
    const up = ctl.up = { t0: performance.now(), tEnd: 0, over: false, size: {}, sent: {}, samples: [] };
    addOps.forEach(op => { up.size[op._i] = (op.it && op.it._fileObj && op.it._fileObj.size) || 0; });
    await pool(addOps, 4, async op => {
      if (ctl && ctl.aborted) return stop(op);
      // #278: the live upload % drives the per-row bar (was a cramped inline "⏫94%")
      const sz = (op.it && op.it._fileObj && op.it._fileObj.size) ? ` (${fmtBytes(op.it._fileObj.size)})` : '';
      asLog.info(`Upload: ${op.label}${sz} — uploading to archive.org…`);
      try {
        const t0 = performance.now();
        await uploadStep(op.it, (l, t) => { up.sent[op._i] = l; up.size[op._i] = t; setSt(op, '⏫'); setRowBar(rowOf(op), l / t * 100, ''); }, ctl);
        up.sent[op._i] = up.size[op._i]; up.tEnd = performance.now();
        const sec = (up.tEnd - t0) / 1000;
        setSt(op, '⏫'); setRowBar(rowOf(op), 100, ''); asLog.debug(`Upload: ${op.label} — uploaded ${fmtBytes(up.size[op._i])} in ${sec.toFixed(1)} s (${fmtBytes(Math.round(up.size[op._i] / Math.max(sec, 0.001)))}/s), registering`);
        if (ctl && ctl.aborted) return stop(op);
        await registerStep(op.it, meta, ctl);
        setSt(op, '✅'); setRowBar(rowOf(op), 100, 'done'); asLog.ok(`Upload: ${op.label} — registered on MusicBrainz ✓`);
      } catch (e) { (ctl && ctl.aborted) ? stop(op) : fail(op, e); }
    });  // parallel upload+register w/ progress (abortable via ctl); order fixed by the reorder edit below
    up.over = true;
  }
  /* #698 (majkinetor): "Show real time upload rate in Enter Edit screen." The bytes the
     uploads have sent and their rate, on the overall bar: live over the last 3 seconds
     while any upload runs (all of them together, up to 4 in parallel), then the
     average from the first byte to the last upload's end. Read on the bar's 150 ms
     tick; nothing when the run has no uploads. */
  function upRateText(up) {
    if (!up) return '';
    let sent = 0, size = 0;
    for (const k in up.size) { size += up.size[k]; sent += up.sent[k] || 0; }
    const now = performance.now();
    const rate = b => fmtBytes(Math.round(b)) + '/s';
    if (up.over || (sent >= size && up.tEnd)) return sent && up.tEnd ? ` · ↑ ${fmtBytes(sent)} at ${rate(sent / Math.max((up.tEnd - up.t0) / 1000, 0.001))}` : '';
    up.samples.push([now, sent]);
    while (up.samples.length > 2 && now - up.samples[0][0] > 3000) up.samples.shift();
    const [t0, b0] = up.samples[0];
    return ` · ↑ ${fmtBytes(sent)} / ${fmtBytes(size)}` + (now - t0 >= 500 ? ` · ${rate((sent - b0) / ((now - t0) / 1000))}` : '');
  }
  async function runPlan(ov, plan, meta, opsToRun) {
    const goBtn = ov.querySelector('.as-cm-go'), cancelBtn = ov.querySelector('.as-cm-cancel');
    goBtn.disabled = true;
    // #811: a live run reloads the page when it's clean, so this page's log is kept, named after the release
    // a release group's run too, named after the group (its page doesn't reload, but it is left)
    if (!meta.dry) { LOG.keep(); const t = (meta.group ? ((GV.d && GV.d.name) || 'Release group') + ' (release group)' : releaseInfo().title || '').trim(); if (t) LOG.name(t); }
    // #668 the ▾ (Dry run) is off while anything runs, and gone for good once a live
    // run has started — from then on the main button is Repeat / Done, not a choice.
    const moreBtn = ov.querySelector('.as-cm-more');
    if (moreBtn) { moreBtn.disabled = true; if (!meta.dry) ov.querySelector('.as-cm-split').classList.add('live'); }
    // #275: `opsToRun` set → Repeat run (just the failed ops). Keep the original
    // `_i` row mapping; reset each retried row's ❌/error back to pending first.
    const isRepeat = !!opsToRun;
    let ops = opsToRun || plan;
    // #362 register runs in parallel, so ORDER is set by the trailing reorder edit — a repeat that retries
    // any upload must re-run the reorder too (it re-reads the now-succeeded image ids). Pull the plan's
    // reorder op into this run if a retried add isn't already accompanied by it.
    if (isRepeat && ops.some(o => o.kind === 'add')) {
      const ro = plan.find(o => o.kind === 'reorder');
      if (ro && !ops.includes(ro)) ops = ops.concat(ro);
    }
    if (!isRepeat) plan.forEach((op, i) => { op._i = i; });
    else ops.forEach(op => {
      op._err = false;
      const row = ov.querySelector(`.as-cm-op[data-i="${op._i}"]`);
      if (row) { row.classList.remove('err'); const st = row.querySelector('.as-cm-st'); if (st) st.textContent = '○'; const pl = row.querySelector('.as-cm-payload'); if (pl) pl.textContent = ''; }
    });
    // ctl carries the abort flag + the live xhrs/fetch-signal so Cancel works mid-run
    const ctl = { aborted: false, xhrs: new Set(), ac: new AbortController() };
    // #269 while a live run is in flight: block accidental backdrop dismissal (see
    // enterEdit) AND warn before the page is unloaded, so edits can't be silently
    // orphaned by clicking out or navigating away. Both are cleared the moment the
    // run finishes — the unload guard BEFORE the clean-run auto-reload below, or it
    // would block its own reload.
    let unloadGuard = null;
    if (!meta.dry) {
      ov._running = true;
      unloadGuard = e => { e.preventDefault(); e.returnValue = ''; return ''; };
      window.addEventListener('beforeunload', unloadGuard);
    }
    const endRun = () => { ov._running = false; if (unloadGuard) { window.removeEventListener('beforeunload', unloadGuard); unloadGuard = null; } };
    if (meta.dry) { cancelBtn.disabled = true; }
    else {
      cancelBtn.disabled = false; cancelBtn.textContent = 'Cancel';
      cancelBtn.onclick = () => {                 // abort in-flight uploads + skip the rest
        if (ctl.aborted) { ov.remove(); return; }
        ctl.aborted = true;
        try { ctl.ac.abort(); } catch (e) {}
        ctl.xhrs.forEach(x => { try { x.abort(); } catch (e) {} });
        cancelBtn.textContent = 'Cancelling…'; cancelBtn.disabled = true;
      };
    }
    const CONC = meta.dry ? 8 : 4;   // modest concurrency live to stay friendly to MB
    // #278: overall progress — a big batch buries "how much is left" in a long scroll,
    // so show a header bar + "done / total" that ticks as each op reaches a terminal
    // state. Polled (not threaded through every status-set site) so the count is robust.
    const prog = ov.querySelector('.as-cm-prog');
    const progFill = prog.querySelector('.as-cm-prog-fill'), progTxt = prog.querySelector('.as-cm-prog-txt');
    /* #566 (majkinetor, "progress bar was glitchy"): this counted over `ops`,
       which on a REPEAT is only the failed subset — his shot reads "2 / 2 · 100%"
       above a list of five rows, three of them already green. The bar belongs to
       the commit, so count the whole plan; a retried row is reset to pending
       first (see above), so it climbs back through the same numbers. */
    const tickOverall = () => {
      let done = 0;
      for (const op of plan) { const r = ov.querySelector(`.as-cm-op[data-i="${op._i}"]`); const s = r ? r.querySelector('.as-cm-st').textContent : ''; if ('✅👁❌⛔⏭'.includes(s)) done++; }
      const total = plan.length, pct = total ? Math.round(done / total * 100) : 100;
      progFill.style.width = pct + '%';
      progTxt.textContent = `${done} / ${total} · ${pct}%${upRateText(ctl.up)}`;
    };
    prog.hidden = false; tickOverall();
    if (ov._ar) ov._ar.running = true;   // #566 — no schedule may fire while a run is in flight
    const progTimer = setInterval(tickOverall, 150);
    if (!meta.dry) asLog.info(`Commit: ${isRepeat ? 'retrying' : 'applying'} ${ops.length} edit${ops.length === 1 ? '' : 's'}${meta.votable ? ' (votable)' : ''}`);
    // uploads + register run in parallel; edits/removes parallel; the reorder edit runs LAST and sets order.
    try {
      await runAdds(ov, ops.filter(o => o.kind === 'add'), meta, ctl);
      if (!ctl.aborted) await runPool(ops.filter(o => o.kind === 'edit' || o.kind === 'remove'), CONC, ov, meta, ctl);
      if (!ctl.aborted) await runPool(ops.filter(o => o.kind === 'reorder'), 1, ov, meta, ctl);
    } finally {
      clearInterval(progTimer); tickOverall();   // settle the overall bar on the final tally
      if (ov._ar) ov._ar.running = false;   // #566
      endRun();   // run finished/failed — re-allow backdrop close and drop the unload guard (before any auto-reload)
    }
    cancelBtn.disabled = false;
    cancelBtn.textContent = 'Close';
    cancelBtn.onclick = () => { arStop(ov); ov.remove(); };
    if (ctl.aborted) {   // mark any not-yet-started ops as cancelled, leave the modal up
      ov.querySelectorAll('.as-cm-op').forEach(r => { const s = r.querySelector('.as-cm-st'); if (s.textContent === '○' || s.textContent === '⏳') { s.textContent = '⛔'; setRowBar(r, 100, 'cancel'); } });
      tickOverall();
      asLog.warn('Commit: cancelled by user');
      goBtn.textContent = 'Cancelled'; goBtn.disabled = true;
      if (_mcCommitDone) { _mcCommitDone({ ok: false, errs: 0, total: ops.length, cancelled: true }); _mcCommitDone = null; }
      return;
    }
    if (!meta.dry) {
      const b = ov.querySelector('.as-cm-go');
      const errs = ov.querySelectorAll('.as-cm-op.err').length;
      asLog[errs ? 'warn' : 'ok'](`Commit: finished — ${errs ? `${errs} failed of ${ops.length}` : `all ${ops.length} succeeded`}`);
      if (meta.group) gvAfterRun(plan, meta);
      if (_mcCommitDone) {   // #680: Mission Control's frame reports back, and doesn't reload
        const report = extra => {
          if (!_mcCommitDone) return;
          const n = ov.querySelectorAll('.as-cm-op.err').length;
          _mcCommitDone(Object.assign({ ok: !n, errs: n, total: ops.length, error: n ? [...ov.querySelectorAll('.as-cm-op.err .as-cm-payload')].map(x => x.textContent.trim()).filter(Boolean).join(' | ').slice(0, 300) : '' }, extra || {}));
          _mcCommitDone = null;
        };
        // #741: a failed operation is repeated as on the cover-art page (auto-repeat, its window and attempts),
        // each attempt told to Mission Control; it hears the outcome once it is clean or auto-repeat gives up,
        // with retry: true, so it can offer to try again
        // a clean run closes the dialog: the frame would otherwise stay over the whole window with it (#784)
        if (!errs || !SETTINGS.autoRepeat) { report(errs ? { retry: true } : null); if (!errs) ov.remove(); return; }
        ov._arGiveUp = (why, extra) => report(Object.assign({ retry: true, gaveUp: why }, extra));
        mcFramePost({ type: 'progress', note: `${errs} failed: repeating` });
        const againMc = () => { mcFramePost({ type: 'progress', note: `repeating ${arErrs(ov)} failed` }); runPlan(ov, plan, meta, plan.filter(o => o._err)); };
        // Mission Control's "Repeat now": as the page's own Repeat button, drop the wait and go, the schedule carries on
        _mcRepeatNow = () => { if (!ov._ar) return; arCancelPending(ov); againMc(); };
        arSchedule(ov, againMc);
        return;
      }
      if (!errs) {
        // #234: clean run → the gallery shows the new state, in place (refreshArt) after a brief pause so the
        // ✅s are visible first. #248 on the add page there's no gallery to refresh: land on the cover-art
        // tab so the freshly-uploaded covers show in the normal gallery.
        b.textContent = meta.group ? 'Done' : IS_ADD ? 'Done — opening cover art…' : 'Done — refreshing…'; b.disabled = true;
        b.classList.remove('as-cm-repeat');   // clear the error styling if a repeat just went clean
        setTimeout(() => { if (meta.group) { arStop(ov); ov.remove(); } else if (IS_ADD) location.href = `${ENT.base}/${ENT.art}`; else { arStop(ov); ov.remove(); refreshArt(); } }, 900);
      } else {
        // #275: something failed — offer to RE-RUN just the failed ops in place
        // (uploads / comment / type changes are expensive to redo by hand, so
        // don't force a full reload that throws the staged work away). Reddish to
        // signal the error state.
        b.textContent = `Repeat (${errs} failed)`; b.disabled = false;
        b.classList.add('as-cm-repeat');
        const again = () => runPlan(ov, plan, meta, plan.filter(o => o._err));
        /* #566: a manual press cancels the WAIT and goes now — it used to call
           arStop, which marks the schedule abandoned, so one manual Repeat killed
           auto-repeat for the rest of the window ("it just stopped after that
           retry"). The budget and the attempt count carry on from where they were. */
        b.onclick = () => { arCancelPending(ov); again(); };
        // #566: do it by itself when asked to. State lives on the overlay so it
        // survives the recursion through runPlan, and the countdown is torn down
        // by arStop from Cancel/Close as well as from a manual Repeat.
        if (SETTINGS.autoRepeat) arSchedule(ov, again);
      }
    }
    else { ov.querySelector('.as-cm-go').disabled = false; if (moreBtn) moreBtn.disabled = false; }
  }

  // ── #566 auto-repeat of failed operations ────────────────────────────────────
  // The state hangs off the overlay because runPlan recurses into itself for a
  // repeat: a module-level counter would be shared by two commit windows and
  // would not reset when one is closed.
  function arTeardown(ov) {
    const st = ov && ov._ar; if (!st) return;
    clearTimeout(st.timer); clearInterval(st.tick);
    st.timer = st.tick = null;
    st.gen++;   // anything still holding an older gen is now inert
  }
  // Cancel / Close: give up on auto-repeat entirely.
  function arStop(ov) {
    if (!ov || !ov._ar) return;
    arTeardown(ov);
    ov._ar.abandoned = true;
    // #827: closed while a repeat waits: Mission Control still waits for the outcome, so it hears "cancelled" now
    if (ov._arGiveUp) {
      const giveUp = ov._arGiveUp;
      ov._arGiveUp = null;
      asLog.warn('Commit: auto-repeat cancelled by user; telling Mission Control');
      giveUp(null, { cancelled: true });
    }
    const el = ov.querySelector('.as-cm-ar');
    // #566 follow-up: emptied and made invisible, never removed from the layout —
    // its row is reserved so the buttons above it cannot move.
    if (el) { el.className = 'as-cm-ar'; el.textContent = ''; }
  }
  /* #566 — a manual Repeat: drop the pending wait, keep the schedule. Distinct
     from arStop, and that distinction is the bug he reported: the button used to
     abandon the schedule, so pressing it once meant no further attempts and no
     countdown for the rest of the window. */
  function arCancelPending(ov) {
    if (!ov || !ov._ar) return;
    arTeardown(ov);
    const el = ov.querySelector('.as-cm-ar');
    if (el) { el.className = 'as-cm-ar'; el.textContent = ''; }
  }
  function arNote(ov, text, cls) {
    const el = ov.querySelector('.as-cm-ar'); if (!el) return;
    el.className = 'as-cm-ar on' + (cls ? ' ' + cls : '');
    el.textContent = text;
  }
  /* How many ops are failing RIGHT NOW. Read off the rows, never captured: the old
     countdown closed over the count from when it was scheduled, which is why his
     shot shows "3 failing" beside a button reading "Repeat (1 failed)". */
  const arErrs = ov => ov.querySelectorAll('.as-cm-op.err').length;
  function arSchedule(ov, again) {
    const st = ov._ar || (ov._ar = { n: 0, t0: Date.now(), abandoned: false, gen: 0, timer: null, tick: null, running: false });
    if (st.abandoned) return;
    arTeardown(ov);                  // one owner: drop whatever was pending
    const gen = st.gen;              // …and let only this generation act
    const budgetMs = arMinutes() * 60000, maxTries = arTimes();
    const usedMs = Date.now() - st.t0;
    // Both limits, whichever comes first — and the NEXT attempt has to fit inside
    // the window, otherwise it is scheduled only to be cut off mid-flight.
    if (st.n >= maxTries || usedMs >= budgetMs) {
      const why = st.n >= maxTries ? `${st.n} attempt${st.n === 1 ? '' : 's'}` : `${fmtDur(usedMs)} of ${arMinutes()}m`;
      arNote(ov, `Auto-repeat gave up after ${why} — ${arErrs(ov)} still failing. Press Repeat to keep trying.`, 'as-cm-ar-done');
      asLog.warn(`Commit: auto-repeat gave up after ${why} — ${arErrs(ov)} still failing`);
      if (ov._arGiveUp) { const f = ov._arGiveUp; ov._arGiveUp = null; f(why); }   // #741: Mission Control's frame reports now
      return;
    }
    st.n++;
    const delay = arDelayMs(st.n);
    if (MC_FRAME) mcFramePost({ type: 'progress', note: `${arErrs(ov)} failed: repeating in ${Math.round(delay / 1000)} s (attempt ${st.n} of ${maxTries})`, repeat: true });   // #741
    const at = Date.now() + delay;
    const fire = () => {
      if (st.gen !== gen || st.abandoned || !document.body.contains(ov)) return;
      /* Never start on top of a run. The old code could not express this, and a
         stale timer firing into a live run is the shape of both the glitchy bar
         and a countdown that outlives its own attempt. Re-check shortly instead. */
      if (st.running) { clearTimeout(st.timer); st.timer = setTimeout(fire, 1500); return; }
      arTeardown(ov);
      arNote(ov, `Auto-repeat: attempt ${st.n}/${maxTries} running…`);
      asLog.info(`Commit: auto-repeat attempt ${st.n}/${maxTries} (${fmtDur(Date.now() - st.t0)} of ${arMinutes()}m used) — retrying ${arErrs(ov)} failed op(s)`);
      again();
    };
    const render = () => {
      if (st.gen !== gen) return;    // a ticker from an older schedule says nothing
      const left = at - Date.now();
      /* He saw the countdown stop at "in 0s" once, with no give-up message and no
         log — a state the old code could sit in forever, since a frozen ticker and
         a timer that never fires both leave the last text on screen. Past due it
         says so, and if it STAYS past due (a throttled background tab will do it)
         the tick starts the attempt itself rather than waiting for a timer that may
         never arrive. */
      if (left <= 0) {
        arNote(ov, `Auto-repeat: attempt ${st.n}/${maxTries} due${st.running ? ' — waiting for the current run' : ' — starting…'} · ${fmtDur(Date.now() - st.t0)} of ${arMinutes()}m used · ${arErrs(ov)} failing`);
        if (!st.running && Date.now() - at > 3000) fire();
        return;
      }
      arNote(ov, `Auto-repeat: attempt ${st.n}/${maxTries} in ${fmtDur(left)} · ${fmtDur(Date.now() - st.t0)} of ${arMinutes()}m used · ${arErrs(ov)} failing`);
    };
    render();
    st.tick = setInterval(render, 1000);
    st.timer = setTimeout(fire, delay);
  }

  // ── lightbox (#230: click image → popup, ←→↑↓ navigate) ───────────────────────
  let _lb = null;          // current lightbox image id
  let _z = { s: 1, x: 0, y: 0 };   // wheel-zoom state (scale + translate)
  let _pinch = null, _pan = null;  // #251 active touch pinch-zoom / one-finger pan
  function applyZoom(img) { img.style.transform = `translate(${_z.x}px,${_z.y}px) scale(${_z.s})`; img.style.cursor = _z.s > 1 ? (SETTINGS.followPan ? 'crosshair' : 'grab') : ''; }
  function resetZoom() { _z = { s: 1, x: 0, y: 0 }; const img = document.querySelector('.as-lb-img'); if (img) applyZoom(img); }
  // keyboard zoom (↑/↓ in the lightbox) — anchored on the image centre, same step as the wheel
  function zoomKey(dir) {
    const img = document.querySelector('.as-lb-img'); if (!img) return;
    const ns = Math.min(8, Math.max(1, _z.s * (dir > 0 ? 1.2 : 1 / 1.2)));
    if (ns === _z.s) return;
    const r = ns / _z.s; _z.x *= r; _z.y *= r; _z.s = ns;
    if (ns === 1) { _z.x = 0; _z.y = 0; }
    applyZoom(img);
  }
  const visible = () => grouped().flatMap(g => g.items);   // flat, in displayed order
  // what full screen goes through: the gallery, or the row of the left-out image it shows (one store's More images)
  function lbSeq() {
    const it = byId(_lb), c = it && it._del && root && root.querySelector(`.as-card[data-id="${it.id}"], .as-drow[data-id="${it.id}"]`), row = c && c.parentElement;
    const seq = row ? [...row.children].map(x => byId(x.dataset.id)).filter(Boolean) : VIEW_ONLY ? MODEL : visible();
    return seq.filter(x => !x._pdf);   // PDFs open in a tab, not the lightbox
  }
  let _lbScroll = null;
  function openLightbox(id) {
    const it0 = byId(id);
    if (it0 && it0._pdf) { window.open(it0._img, '_blank', 'noopener'); return; }   // PDFs render in a new tab
    _lb = id; _cursorId = id; _lbEditCmt = false;
    let ov = document.getElementById('as-lb');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'as-lb';
      ov.innerHTML = `<button class="as-lb-del" data-tip="Mark for removal (Del)">${trashSvg(20)}</button>
        <div class="as-lb-top"><button class="as-lb-play" data-tip="Slideshow (P)">▶ Play</button><button class="as-lb-x" data-tip="Close (Esc)">✕</button></div>
        <button class="as-lb-nav as-lb-prev" data-tip="Previous (←)">‹</button>
        <img class="as-lb-img" alt="">
        <button class="as-lb-nav as-lb-next" data-tip="Next (→)">›</button>
        <div class="as-lb-bar"><div class="as-lb-caprow"><div class="as-lb-cap"></div>
          <div class="as-lb-dlwrap"><button class="as-lb-dl" data-tip="Download original">⬇ Download</button><button class="as-lb-dlcaret" data-tip="Other sizes">▾</button>
            <div class="as-lb-dlmenu"><button data-sz="original">Original</button><button data-sz="1200">1200 px</button><button data-sz="500">500 px</button><button data-sz="250">250 px</button></div></div>
          <div class="as-lb-rotwrap"><button class="as-lb-rot" data-deg="-90" data-tip="Rotate left 90°">↶</button><button class="as-lb-rot" data-deg="90" data-tip="Rotate right 90°">↷</button><button class="as-lb-rot as-lb-trim" data-tip="Trim margins
Crops the plain border around the cover, such as a photo's white background">✂ Trim</button><button class="as-lb-rot as-lb-crop" data-tip="Crop
Drag a rectangle over the image; what is inside it is kept
Ctrl+drag keeps the proportion">⬚ Crop</button></div>
          <div class="as-lb-cropwrap"><button class="as-lb-rot as-lb-cropok" data-tip="Keep the selection (Enter)">✓ Keep</button><button class="as-lb-rot as-lb-cropno" data-tip="Cancel (Esc)">Cancel</button></div></div>
          <div class="as-lb-cmtarea"></div></div>`;
      document.body.appendChild(ov);
      ov.querySelector('.as-lb-x').onclick = closeLightbox;
      ov.querySelector('.as-lb-del').onclick = e => { e.stopPropagation(); deleteLbCover(); };
      const dlMenu = ov.querySelector('.as-lb-dlmenu');
      let _dlJustClosed = false;
      ov.querySelector('.as-lb-dl').onclick = e => { e.stopPropagation(); dlMenu.classList.remove('open'); const it = byId(_lb); if (it) dlOne(it); };
      ov.querySelector('.as-lb-dlcaret').onclick = e => { e.stopPropagation(); dlMenu.classList.toggle('open'); };
      dlMenu.querySelectorAll('button').forEach(b => b.onclick = e => { e.stopPropagation(); dlMenu.classList.remove('open'); const it = byId(_lb); if (it) dlOne(it, b.dataset.sz); });
      ov.querySelectorAll('.as-lb-rot[data-deg]').forEach(b => b.onclick = e => { e.stopPropagation(); rotateLbCover(+b.dataset.deg); });
      ov.querySelector('.as-lb-trim').onclick = e => { e.stopPropagation(); rotateLbCover(0, true); };
      ov.querySelector('.as-lb-crop').onclick = e => { e.stopPropagation(); cropStart(); };
      ov.querySelector('.as-lb-cropok').onclick = e => { e.stopPropagation(); cropApply(); };
      ov.querySelector('.as-lb-cropno').onclick = e => { e.stopPropagation(); cropEnd(); };
      // click anywhere outside the Download control closes its size menu (capture so it
      // fires regardless of stopPropagation). _dlJustClosed bridges the mousedown→click
      // gap so a backdrop click that dismisses the menu doesn't also close the viewer.
      document.addEventListener('mousedown', e => {
        if (dlMenu.classList.contains('open') && !(e.target.closest && e.target.closest('.as-lb-dlwrap'))) {
          dlMenu.classList.remove('open'); _dlJustClosed = true; setTimeout(() => { _dlJustClosed = false; }, 0);
        }
      }, true);
      ov.querySelector('.as-lb-play').onclick = e => { e.stopPropagation(); togglePlay(); };
      ov.querySelector('.as-lb-prev').onclick = e => { e.stopPropagation(); lbNav(-1); };
      ov.querySelector('.as-lb-next').onclick = e => { e.stopPropagation(); lbNav(1); };
      // a backdrop click while a type popover is open OR the comment is focused
      // should dismiss THAT (handled by their own outside-click/blur), not close
      // the whole viewer — _popJustClosed / _lbJustBlurred bridge the mousedown→click gap
      // #595: onBackdropClick, so a drag that ENDS on the backdrop (panning a
      // zoomed image, dragging a selection out of the comment box) is not a close.
      onBackdropClick(ov, closeLightbox,
        () => !_popJustClosed && !_lbJustBlurred && !_dlJustClosed && !document.querySelector('.as-pop'));
      // wheel zooms the image toward the cursor (instead of scrolling the page behind)
      ov.addEventListener('wheel', e => {
        e.preventDefault();
        const img = ov.querySelector('.as-lb-img'); const r = img.getBoundingClientRect();
        const cx = r.left + r.width / 2 - _z.x, cy = r.top + r.height / 2 - _z.y;   // untransformed centre
        const relx = e.clientX - cx, rely = e.clientY - cy;
        const ns = Math.min(8, Math.max(1, _z.s * (e.deltaY < 0 ? 1.2 : 1 / 1.2)));
        if (ns === _z.s) return;
        _z.x = relx - ns * (relx - _z.x) / _z.s; _z.y = rely - ns * (rely - _z.y) / _z.s; _z.s = ns;
        if (ns === 1) { _z.x = 0; _z.y = 0; }
        applyZoom(img);
      }, { passive: false });
      // drag to pan when zoomed (skipped when follow-pan is on — mousemove handles it)
      ov.querySelector('.as-lb-img').addEventListener('mousedown', e => {
        if (SETTINGS.followPan || _z.s <= 1) return; e.preventDefault();
        const sx = e.clientX, sy = e.clientY, ox = _z.x, oy = _z.y, img = e.currentTarget;
        const mv = ev => { _z.x = ox + (ev.clientX - sx); _z.y = oy + (ev.clientY - sy); applyZoom(img); };
        const up = () => { document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up); };
        document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
      });
      // #323 follow-pan: when zoomed, moving the mouse over the image pans the view
      // (cursor position maps across the image's extent). Default on; only over the
      // image itself, so the bars/buttons stay usable.
      ov.addEventListener('mousemove', e => {
        if (!SETTINGS.followPan || _z.s <= 1) return;
        const img = ov.querySelector('.as-lb-img'); if (!img || e.target !== img) return;
        const r = img.getBoundingClientRect();
        const w0 = r.width / _z.s, h0 = r.height / _z.s; if (!w0 || !h0) return;
        const cx = r.left + r.width / 2 - _z.x, cy = r.top + r.height / 2 - _z.y;   // pan-invariant centre
        const clamp = v => v < -1 ? -1 : v > 1 ? 1 : v;
        const fx = clamp((e.clientX - cx) / (w0 / 2)), fy = clamp((e.clientY - cy) / (h0 / 2));
        _z.x = -fx * (_z.s - 1) * (w0 / 2); _z.y = -fy * (_z.s - 1) * (h0 / 2);
        applyZoom(img);
      });
      // #251 mobile: just the full image — swipe left/right to navigate, swipe down
      // to close, tap toggles the controls; pinch to zoom, one finger to pan, tap to
      // reset. (hidden chrome by default on a touch screen.)
      ov.classList.toggle('as-lb-touch', matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window);
      let tsx = 0, tsy = 0, tmoved = false, tmulti = false;
      ov.addEventListener('touchstart', e => { tmulti = e.touches.length > 1; if (tmulti) return; tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; tmoved = false; }, { passive: true });
      ov.addEventListener('touchmove', e => { if (tmulti || e.touches.length > 1) { tmulti = true; return; } if (Math.hypot(e.touches[0].clientX - tsx, e.touches[0].clientY - tsy) > 8) tmoved = true; }, { passive: true });
      ov.addEventListener('touchend', e => {
        if (tmulti) return;                               // a pinch/2-finger gesture, not a swipe
        if (_z.s > 1) { if (!tmoved && !_pinch) resetZoom(); return; }   // zoomed: tap → fit, else pan handled it
        const t = e.changedTouches[0], dx = t.clientX - tsx, dy = t.clientY - tsy;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { lbNav(dx < 0 ? 1 : -1); return; }
        if (dy > 80 && dy > Math.abs(dx) * 1.3) { closeLightbox(); return; }
        if (!tmoved) ov.classList.toggle('as-lb-chrome');   // tap toggles the controls
      }, { passive: true });
      // pinch-zoom toward the pinch midpoint (mirrors the wheel zoom), one-finger pan when zoomed
      const limg = ov.querySelector('.as-lb-img');
      const tdist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      limg.addEventListener('touchstart', e => {
        if (e.touches.length === 2) { e.preventDefault(); const m = { x: (e.touches[0].clientX + e.touches[1].clientX) / 2, y: (e.touches[0].clientY + e.touches[1].clientY) / 2 }; _pinch = { d0: tdist(e.touches[0], e.touches[1]), s0: _z.s, x0: _z.x, y0: _z.y, m }; _pan = null; }
        else if (e.touches.length === 1 && _z.s > 1) { _pan = { x: e.touches[0].clientX, y: e.touches[0].clientY, x0: _z.x, y0: _z.y }; }
      }, { passive: false });
      limg.addEventListener('touchmove', e => {
        if (_pinch && e.touches.length === 2) {
          e.preventDefault();
          const ns = Math.min(8, Math.max(1, _pinch.s0 * tdist(e.touches[0], e.touches[1]) / _pinch.d0));
          const r = limg.getBoundingClientRect(), cx = r.left + r.width / 2 - _z.x, cy = r.top + r.height / 2 - _z.y;
          const relx = _pinch.m.x - cx, rely = _pinch.m.y - cy;
          _z.x = relx - ns * (relx - _pinch.x0) / _pinch.s0; _z.y = rely - ns * (rely - _pinch.y0) / _pinch.s0; _z.s = ns;
          if (ns === 1) { _z.x = 0; _z.y = 0; }
          applyZoom(limg);
        } else if (_pan && e.touches.length === 1 && _z.s > 1) {
          e.preventDefault();
          _z.x = _pan.x0 + (e.touches[0].clientX - _pan.x); _z.y = _pan.y0 + (e.touches[0].clientY - _pan.y); applyZoom(limg);
        }
      }, { passive: false });
      limg.addEventListener('touchend', e => { if (e.touches.length < 2) _pinch = null; if (e.touches.length === 0) _pan = null; }, { passive: false });
    }
    resetZoom();   // a fresh open starts un-zoomed; ←/→ navigation keeps the zoom
    ov.classList.remove('as-lb-chrome');   // #251 touch: start as just-the-image, tap to reveal controls
    paintLightbox();
    preloadNeighbors();
    ov.style.display = 'flex';
    if (!document.body.classList.contains('as-lb-open')) _lbScroll = [scrollX, scrollY];   // on a phone the class pins the page, which scrolls it to the top: put it back on close
    document.body.classList.add('as-lb-open');   // #678 shift toasts clear of the viewer's footer bar
  }
  // prefetch the adjacent covers' 1200px so arrow-nav is instant
  const _preloaded = new Set();
  function preloadNeighbors() {
    const seq = lbSeq();
    const i = seq.findIndex(it => String(it.id) === String(_lb));
    if (i < 0 || !seq.length) return;
    [1, 2, -1, -2].forEach(d => {        // prefetch 2 covers each way so nav stays instant
      const it = seq[(i + d + seq.length) % seq.length];
      if (it && !it._new && !_preloaded.has(it.id)) {
        _preloaded.add(it.id); const im = new Image();
        if (it._img) im.onerror = () => { it._noThumb = true; im.onerror = null; im.src = it._img; };   // no thumbnail: the viewer goes straight to the original
        im.src = it._noThumb && it._img || thumb(it.id, 1200);
      }
    });
  }
  function paintLightbox() {
    const ov = document.getElementById('as-lb'); if (!ov) return;
    const it = byId(_lb); if (!it) return;
    const img = ov.querySelector('.as-lb-img');
    const src = it._new ? it._file : thumb(it.id, 1200);
    // NOTE: no resetZoom here — the zoom level is kept while navigating ←/→ (#234);
    // it's reset only on a fresh open (openLightbox) and on close.
    ov.classList.remove('na');
    // the next image loads off screen and replaces the shown one only once it has: the frame never goes empty
    // and the footer doesn't jump. The shown one dims if the wait is noticeable. On a fresh open there is
    // nothing shown, so the frame stays hidden until the image is in.
    const tok = img._tok = {}, showing = img.getAttribute('src') && img.naturalWidth && !img.classList.contains('loading');
    img.onload = img.onerror = null;
    const dim = showing ? setTimeout(() => { if (img._tok === tok) img.classList.add('pending'); }, 150) : 0;
    if (!showing) img.classList.add('loading');
    const done = () => { clearTimeout(dim); img.classList.remove('loading', 'pending'); };
    const load = (u, alt) => {
      const p = new Image();
      p.onload = () => { if (img._tok !== tok) return; img.src = u; done(); ov.classList.remove('na'); if (_z.s > 1) applyZoom(img); };
      p.onerror = () => {
        if (img._tok !== tok) return;
        // thumbnails aren't generated yet (pending / just uploaded) — show the original,
        // which MB serves before the thumbs exist (its "original" link). #230
        if (alt && alt !== u) { it._noThumb = true; load(alt, null); return; }
        done(); img.removeAttribute('src'); ov.classList.add('na');
      };
      p.src = u;
    };
    load(it._new ? src : (it._noThumb && it._img) || src, it._new ? null : it._img);
    if (VIEW_ONLY && !it.w && !it._sizing && !it._pdf && it._img) {   // no card measured it: the original's own size
      it._sizing = true;
      const m = new Image();
      m.onload = () => { it.w = m.naturalWidth; it.h = m.naturalHeight; if (byId(_lb) === it) paintLightbox(); };
      m.src = it._img;
    }
    const dims = [[it.bytes ? fmtSize(it.bytes) : '', it.fmt || ''].filter(Boolean).join(' '), it.w && it.h ? `${it.w} × ${it.h}` + (isUp(it) ? ` → ≈${it._realW} × ${it._realH}${it._upOf ? `, same picture as ${it._upOf.provider} ${it._upOf.w} × ${it._upOf.h}` : ''}` : '') : ''].filter(Boolean).join(' · ');   // #972 its real size; #380-followup show file size in full screen too, like the card; its file type always, whatever the card's option
    const cap = ov.querySelector('.as-lb-cap');
    // type is a clickable chip (same picker as the grid pills) so it can be set full-screen
    // the store it came from, as on the card (#249)
    const prov = it._new && it._provIcon ? `<span class="as-lb-prov" data-tip="${esc(`Sourced from ${it._provider || 'provider'}` + (it._provUrl ? `
${it._provUrl}
Click: copy the link` : ''))}"><img src="${esc(it._provIcon)}" alt="">${it._provider ? esc(it._provider) : ''}</span>` : '';
    cap.innerHTML = `${prov}${VIEW_ONLY ? (it.types.length ? `<span class="as-lb-dim">${esc(it.types.join(', '))}</span>` : '') : `<button class="as-lb-type${it.types.length ? '' : ' as-type-add'}" data-tip="Set the ${ITEM} type">${it.types.length ? esc(it.types.join(', ')) : '＋ type'}</button>`}${dims ? `<span class="as-lb-dim">${esc(dims)}</span>` : ''}${rmOpenChip(it)}`;   // #787: its removal open for votes, as on the card
    if (!VIEW_ONLY) cap.querySelector('.as-lb-type').onclick = e => {
      e.stopPropagation();
      openTypePopFor(byId(_lb), e.currentTarget, () => { _lbDirty = true; paintLightbox(); });
    };
    const pimg = cap.querySelector('.as-lb-prov img'); if (pimg) pimg.onerror = () => pimg.remove();   // a missing favicon: the name alone
    const pchip = cap.querySelector('.as-lb-prov'); if (pchip && it._provUrl) pchip.onclick = e => { e.stopPropagation(); copyProvUrl(it); };
    paintCmtArea(ov, it);
  }
  let _lbEditCmt = false;
  let _lbJustBlurred = false;   // bridges the mousedown-blur → click gap so defocusing the comment doesn't also close the viewer
  function paintCmtArea(ov, it) {
    const area = ov.querySelector('.as-lb-cmtarea'); if (!area) return;
    if (VIEW_ONLY && it._relId) { area.innerHTML = `<div class="as-lb-cmt-text" style="cursor:default"><a class="as-lb-rel" href="/release/${esc(it._relId)}/cover-art" target="_blank" rel="noopener" data-tip="Open this release's artwork in a new tab">${esc(it._relLab || it._relId)}</a>${it._relCmt ? ' · ' + esc(it._relCmt) : ''}</div>`; area.querySelector('a').onclick = e => e.stopPropagation(); return; }
    if (VIEW_ONLY) { area.innerHTML = it.comment ? `<div class="as-lb-cmt-text" style="cursor:default">${esc(it.comment)}</div>` : ''; return; }
    if (_lbEditCmt) {
      area.innerHTML = `<input class="as-lb-cmt" placeholder="comment…" spellcheck="false" list="as-cmt-presets">`;
      const inp = area.querySelector('.as-lb-cmt'); inp.value = it.comment || '';
      inp.oninput = () => { const cur = byId(_lb); if (cur) { cur.comment = inp.value; _lbDirty = true; } };
      inp.onblur = () => { _lbEditCmt = false; _lbJustBlurred = true; setTimeout(() => { _lbJustBlurred = false; }, 0); paintCmtArea(ov, byId(_lb)); };
      // Enter saves and advances to the next image, keeping its comment open for editing.
      inp.onkeydown = e => {
        if (e.key === 'Escape') { e.preventDefault(); inp.blur(); return; }
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const cur = byId(_lb); if (cur) { cur.comment = inp.value; _lbDirty = true; }
        inp.onblur = null;   // we drive the transition — don't let the stale blur cancel edit mode
        lbNav(1, true);
      };
      inp.focus();
    } else if (it.comment) {
      // not editing: show the comment as plain centered text (no input box), like the gallery
      area.innerHTML = `<div class="as-lb-cmt-text" data-tip="${esc(it.comment + '\nClick: edit the comment')}">${esc(it.comment)}</div>`;
      area.querySelector('.as-lb-cmt-text').onclick = () => { _lbEditCmt = true; paintCmtArea(ov, byId(_lb)); };
    } else {
      area.innerHTML = `<button class="as-lb-cmtadd" data-tip="Add a comment">✎ comment</button>`;
      area.querySelector('.as-lb-cmtadd').onclick = () => { _lbEditCmt = true; paintCmtArea(ov, byId(_lb)); };
    }
  }
  let _lbDirty = false, _gvRestore = null;   // #1116 the group viewer puts the gallery back on close
  function closeLightbox() {
    cropEnd(); stopPlay(); resetZoom(); _lb = null;
    const ov = document.getElementById('as-lb'); if (ov) ov.style.display = 'none';
    const lim = ov && ov.querySelector('.as-lb-img'); if (lim) { lim._tok = null; lim.removeAttribute('src'); lim.classList.remove('pending'); }   // the next open doesn't start on this image
    document.body.classList.remove('as-lb-open');
    if (_lbScroll) { scrollTo(_lbScroll[0], _lbScroll[1]); _lbScroll = null; }
    const dm = ov && ov.querySelector('.as-lb-dlmenu'); if (dm) dm.classList.remove('open');   // don't reopen with the menu still showing
    if (_gvRestore) { const f = _gvRestore; _gvRestore = null; _lbDirty = false; f(); }
    if (_lbDirty) { _lbDirty = false; render(); }   // reflect comment edits in the grid
  }
  let _play = null;
  function updatePlayBtn() { const b = document.querySelector('.as-lb-play'); if (b) b.textContent = _play ? '⏸ Pause' : '▶ Play'; }
  function stopPlay() { if (_play) { clearInterval(_play); _play = null; updatePlayBtn(); } }
  function togglePlay() { if (_play) stopPlay(); else { _play = setInterval(() => lbNav(1), 3000); updatePlayBtn(); } }
  function lbNav(d, keepEdit) {
    cropEnd();
    document.querySelectorAll('.as-pop').forEach(p => p.remove());   // a dangling type pop must not survive a cover change (incl. slideshow)
    const seq = lbSeq();
    if (!seq.length) return;
    let i = seq.findIndex(it => String(it.id) === String(_lb));
    if (i < 0) i = 0;
    i = (i + d + seq.length) % seq.length;
    // keepEdit (Enter in the comment field) carries edit-mode to the next image
    _lb = seq[i].id; _cursorId = _lb; _lbEditCmt = !!keepEdit; paintLightbox(); markCursor(true); preloadNeighbors();
  }
  // Del in full-screen view → mark the current cover for removal (same as the grid's
  // delete: _del moves it to "Marked for removal", undoable there), then advance to
  // the next cover — or close the lightbox if that was the last one.
  function deleteLbCover() {
    if (VIEW_ONLY) return;
    const it = byId(_lb); if (!it) return;
    if (it._rmOpen) { toast(`Its removal is open for votes already (edit #${it._rmOpen.edit})`); return; }   // #787
    const seq = visible().filter(x => !x._pdf);
    const i = seq.findIndex(x => String(x.id) === String(_lb));
    it._del = true; it._sel = false; _lbDirty = true;
    toast(`“${(it.types && it.types[0]) || ITEM}” marked for removal — undo in the grid`);
    const rest = visible().filter(x => !x._pdf);   // recomputed without the just-deleted cover
    if (!rest.length) { closeLightbox(); return; }
    const nx = rest[Math.min(i, rest.length - 1)];
    resetZoom();
    _lb = nx.id; _cursorId = nx.id; _lbEditCmt = false; paintLightbox(); markCursor(true); preloadNeighbors();
  }

  // ── rotate (#678) ─────────────────────────────────────────────────────────────
  // Rotate an image blob by a right angle (CW degrees) on a canvas and re-encode.
  // Anything that isn't JPEG re-encodes losslessly as PNG; JPEG is recompressed at
  // high quality — a truly lossless right-angle JPEG rotation would need a block-level
  // transform, out of scope here. Returns { blob, type, swap } (swap = dims transposed).
  async function rotateImageBlob(blob, deg) {
    const rot = ((deg % 360) + 360) % 360;
    const bmp = await createImageBitmap(blob);
    try {
      const swap = rot === 90 || rot === 270, w = bmp.width, h = bmp.height;
      const cv = document.createElement('canvas');
      cv.width = swap ? h : w; cv.height = swap ? w : h;
      const ctx = cv.getContext('2d');
      ctx.translate(cv.width / 2, cv.height / 2);
      ctx.rotate(rot * Math.PI / 180);
      ctx.drawImage(bmp, -w / 2, -h / 2);
      const type = blob.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
      const out = await new Promise(res => cv.toBlob(res, type, type === 'image/jpeg' ? 0.95 : undefined));
      return out ? { blob: out, type: out.type || type, swap } : null;
    } finally { bmp.close && bmp.close(); }
  }
  // #1121 trim a cover's plain margins (a photo of a CD on a white table, a scan with a border):
  // each edge's colour is the median of its outermost line, and a line is margin while at
  // most 2% of its pixels differ from that colour by more than TRIM_TOL in any channel,
  // which lets JPEG noise and dust through. Returns { blob, type, w, h }, or { none: true }
  // when there is nothing to trim or the rest would be under a tenth of the image.
  const TRIM_TOL = 40, TRIM_MISS = 0.02;
  async function trimImageBlob(blob) {
    const bmp = await createImageBitmap(blob);
    try {
      const W = bmp.width, H = bmp.height;
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.drawImage(bmp, 0, 0);
      const d = ctx.getImageData(0, 0, W, H).data;
      const px = (x, y) => (y * W + x) * 4;
      const median = a => a.sort((p, q) => p - q)[a.length >> 1];
      const refOf = pts => [0, 1, 2].map(c => median(pts.map(o => d[o + c])));
      const line = (horiz, k, from, to) => { const o = []; for (let i = from; i < to; i++) o.push(horiz ? px(i, k) : px(k, i)); return o; };
      const isMargin = (offs, ref) => {
        let miss = 0; const max = offs.length * TRIM_MISS;
        for (const o of offs) {
          if (Math.abs(d[o] - ref[0]) > TRIM_TOL || Math.abs(d[o + 1] - ref[1]) > TRIM_TOL || Math.abs(d[o + 2] - ref[2]) > TRIM_TOL) { if (++miss > max) return false; }
        }
        return true;
      };
      let top = 0, bot = H, left = 0, right = W;
      const rT = refOf(line(true, 0, 0, W)), rB = refOf(line(true, H - 1, 0, W));
      while (top < bot - 1 && isMargin(line(true, top, 0, W), rT)) top++;
      while (bot - 1 > top && isMargin(line(true, bot - 1, 0, W), rB)) bot--;
      const rL = refOf(line(false, 0, top, bot)), rR = refOf(line(false, W - 1, top, bot));
      while (left < right - 1 && isMargin(line(false, left, top, bot), rL)) left++;
      while (right - 1 > left && isMargin(line(false, right - 1, top, bot), rR)) right--;
      const w = right - left, h = bot - top;
      if ((w === W && h === H) || w < W / 10 || h < H / 10) return { none: true };
      const out = document.createElement('canvas'); out.width = w; out.height = h;
      out.getContext('2d').drawImage(cv, left, top, w, h, 0, 0, w, h);
      const type = blob.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
      const b = await new Promise(res => out.toBlob(res, type, type === 'image/jpeg' ? 0.95 : undefined));
      return b ? { blob: b, type: b.type || type, w, h } : null;
    } finally { bmp.close && bmp.close(); }
  }
  // crop to a rectangle given in fractions of the image (x, y, w, h in 0..1)
  async function cropImageBlob(blob, f) {
    const bmp = await createImageBitmap(blob);
    try {
      const W = bmp.width, H = bmp.height;
      const left = Math.max(0, Math.round(f.x * W)), top = Math.max(0, Math.round(f.y * H));
      const w = Math.min(W - left, Math.round(f.w * W)), h = Math.min(H - top, Math.round(f.h * H));
      if (w < 8 || h < 8 || (w === W && h === H)) return { none: true };
      const out = document.createElement('canvas'); out.width = w; out.height = h;
      out.getContext('2d').drawImage(bmp, left, top, w, h, 0, 0, w, h);
      const type = blob.type === 'image/jpeg' ? 'image/jpeg' : 'image/png';
      const b = await new Promise(res => out.toBlob(res, type, type === 'image/jpeg' ? 0.95 : undefined));
      return b ? { blob: b, type: b.type || type, w, h } : null;
    } finally { bmp.close && bmp.close(); }
  }
  // crop mode: a layer over the lightbox image with a selection box. Drag outside the box draws
  // a new one, drag inside moves it, a corner handle or an edge resizes it. _crop.r is in fractions of the image.
  let _crop = null;
  function cropStart() {
    if (VIEW_ONLY || _rotBusy || _crop) return;
    const it = byId(_lb), ov = document.getElementById('as-lb'), img = ov && ov.querySelector('.as-lb-img');
    if (!it || it._pdf || it._sourcing || !img || !img.naturalWidth) return;
    stopPlay(); resetZoom();
    const lay = document.createElement('div'); lay.className = 'as-crop';
    lay.innerHTML = '<div class="as-crop-box"><b data-h="n"></b><b data-h="s"></b><b data-h="w"></b><b data-h="e"></b><i data-h="nw"></i><i data-h="ne"></i><i data-h="sw"></i><i data-h="se"></i></div>';
    ov.appendChild(lay); ov.classList.add('as-lb-cropping');
    _crop = { lay, img, r: { x: 0.05, y: 0.05, w: 0.9, h: 0.9 } };
    const place = () => {
      if (!_crop) return;
      const b = img.getBoundingClientRect(), r = _crop.r, box = lay.firstChild;
      Object.assign(lay.style, { left: b.left + 'px', top: b.top + 'px', width: b.width + 'px', height: b.height + 'px' });
      Object.assign(box.style, { left: r.x * 100 + '%', top: r.y * 100 + '%', width: r.w * 100 + '%', height: r.h * 100 + '%' });
    };
    _crop.place = place; place();
    _crop.onResize = () => place(); window.addEventListener('resize', _crop.onResize);
    const cl = v => Math.max(0, Math.min(1, v));
    lay.addEventListener('wheel', e => { e.preventDefault(); e.stopPropagation(); }, { passive: false });
    ['click', 'mouseup'].forEach(n => lay.addEventListener(n, e => e.stopPropagation()));
    lay.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      const b = lay.getBoundingClientRect(), at = ev => [cl((ev.clientX - b.left) / b.width), cl((ev.clientY - b.top) / b.height)];
      const [px, py] = at(e), r0 = Object.assign({}, _crop.r), h = e.target.dataset && e.target.dataset.h;
      const inBox = px > r0.x && px < r0.x + r0.w && py > r0.y && py < r0.y + r0.h;
      const mode = h || (inBox ? 'move' : 'new');
      // the fixed corner while resizing or drawing
      const ax = mode === 'new' ? px : /w/.test(mode) ? r0.x + r0.w : r0.x, ay = mode === 'new' ? py : /n/.test(mode) ? r0.y + r0.h : r0.y;
      lay.setPointerCapture(e.pointerId);
      const mv = ev => {
        const [x, y] = at(ev);
        if (mode === 'move') {
          _crop.r = { x: cl(Math.min(r0.x + x - px, 1 - r0.w)), y: cl(Math.min(r0.y + y - py, 1 - r0.h)), w: r0.w, h: r0.h };
        } else if (mode.length === 1 && mode !== 'new') {
          // an edge moves one side only
          _crop.r = /[ns]/.test(mode)
            ? { x: r0.x, w: r0.w, y: Math.min(ay, y), h: Math.abs(y - ay) }
            : { y: r0.y, h: r0.h, x: Math.min(ax, x), w: Math.abs(x - ax) };
        } else if (ev.ctrlKey || ev.metaKey) {
          // Ctrl keeps the proportion: the box's own for a corner, a square for a new box (in pixels, not fractions)
          const R = mode === 'new' || !r0.h ? 1 : (r0.w * b.width) / (r0.h * b.height);
          const sx = x < ax ? -1 : 1, sy = y < ay ? -1 : 1;
          let pw = Math.abs(x - ax) * b.width, ph = Math.abs(y - ay) * b.height;
          if (pw / R > ph) ph = pw / R; else pw = ph * R;
          const k = Math.min(1, ((sx < 0 ? ax : 1 - ax) * b.width) / (pw || 1), ((sy < 0 ? ay : 1 - ay) * b.height) / (ph || 1));
          const w = pw * k / b.width, h = ph * k / b.height;
          _crop.r = { x: sx < 0 ? ax - w : ax, y: sy < 0 ? ay - h : ay, w, h };
        } else {
          _crop.r = { x: Math.min(ax, x), y: Math.min(ay, y), w: Math.abs(x - ax), h: Math.abs(y - ay) };
        }
        place();
      };
      const up = () => { lay.removeEventListener('pointermove', mv); lay.removeEventListener('pointerup', up); lay.removeEventListener('pointercancel', up); };
      lay.addEventListener('pointermove', mv); lay.addEventListener('pointerup', up); lay.addEventListener('pointercancel', up);
    });
  }
  function cropEnd() {
    if (!_crop) return;
    window.removeEventListener('resize', _crop.onResize);
    _crop.lay.remove(); _crop = null;
    const ov = document.getElementById('as-lb'); if (ov) ov.classList.remove('as-lb-cropping');
  }
  function cropApply() {
    if (!_crop) return;
    const r = _crop.r; cropEnd();
    if (r.w < 0.01 || r.h < 0.01) { toast('Drag a rectangle over the part to keep'); return; }
    rotateLbCover(0, false, r);
  }
  let _rotBusy = false;
  // trim: crop the margins (trimImageBlob) instead of rotating by deg
  // an archive image the page's fetch can't read: the extension follows the redirect; where it ends on this site
  // (the sandbox's archive sends its images to test.musicbrainz.org, which answers the extension with a page, not the
  // image), the page reads that address itself, with the login
  function artBlob(url) {
    const gx = mbnGmFn((typeof GM !== 'undefined' && GM.xmlHttpRequest && GM.xmlHttpRequest.bind(GM)) || (typeof GM_xmlhttpRequest !== 'undefined' && GM_xmlhttpRequest) || null);
    if (!gx) return gmFetch(url);
    return new Promise((ok, no) => gx({ method: 'GET', url, responseType: 'blob', timeout: 180000,
      onload: async r => {
        const fin = r.finalUrl || url, blob = r.response, img = blob && /^image\//i.test(blob.type || '');
        if (r.status >= 200 && r.status < 300 && img) return ok(blob);
        let here = false; try { here = new URL(fin).origin === location.origin; } catch (e) {}
        asLog('warn', `Image read: ${url} → ${r.status} ${(blob && blob.type) || 'no type'} at ${fin}${here ? ', reading it from this site' : ''}`);
        if (!here) return no(new Error(`HTTP ${r.status}, ${(blob && blob.type) || 'no type'} at ${fin}`));
        try { const p = await fetch(fin, { credentials: 'same-origin' }); if (!p.ok) throw new Error('HTTP ' + p.status + ' at ' + fin); const b = await p.blob(); if (!/^image\//i.test(b.type)) throw new Error(`${b.type || 'no type'}, not an image, at ${fin}`); ok(b); } catch (e) { no(e); }
      },
      onerror: () => no(new Error('network error')), ontimeout: () => no(new Error('timed out')) }));
  }
  async function rotateLbCover(deg, trim, crop) {
    const what = crop ? 'Crop' : trim ? 'Trim' : 'Rotate';
    if (VIEW_ONLY) return;
    if (_rotBusy) return;
    const it = byId(_lb); if (!it || it._pdf || it._sourcing) return;
    const ov = document.getElementById('as-lb');
    _rotBusy = true; if (ov) ov.classList.add('as-lb-rotbusy');
    asLog.info(`${what}: ${it._new ? 'new' : 'existing #' + it.id}${trim || crop ? '' : ` by ${deg}°`} (${it._new ? 'in place' : 'replace'})`);
    try {
      // source pixels: a staged new cover already holds its blob; an existing cover is
      // fetched full-resolution from CAA (same CORS path Download uses)
      // upgrade http→https so fetching an existing original isn't blocked as mixed content
      const srcUrl = (it._new ? it._file : (it._img || imgUrl(it.id))).replace(/^http:\/\//i, 'https://');
      const srcBlob = (it._new && it._fileObj) ? it._fileObj
        : await mbnLog(srcUrl).then(r => { if (!r.ok) throw new Error('fetch ' + r.status); return r.blob(); })
          // the archive's redirect to archive.org can lack CORS for a page's fetch (an <img> needs none): the extension's request then
          .catch(e => { asLog('warn', `${what}: ${srcUrl} not read by the page (${(e && e.message) || e}), reading it through the extension`); return artBlob(srcUrl); });
      const r = crop ? await cropImageBlob(srcBlob, crop) : trim ? await trimImageBlob(srcBlob) : await rotateImageBlob(srcBlob, deg);
      if (!r) { toast(`${what} failed — the image could not be re-encoded`); return; }
      if (r.none) { toast(crop ? 'The selection is the whole image' : 'No plain margin to trim'); return; }
      // the new size: the trimmed one, or the old one turned
      const dims = (ow, oh) => (trim || crop) ? [r.w, r.h] : (ow && oh) ? (r.swap ? [oh, ow] : [ow, oh]) : null;
      const ow = it.w, oh = it.h, ext = r.type === 'image/png' ? 'png' : 'jpg';
      if (it._new) {
        // #678 rotate the staged blob in place — nothing was ever on the release, so no replace
        try { URL.revokeObjectURL(it._file); } catch (e) {}
        const name = (it._fileObj && it._fileObj.name) || ('image.' + ext);
        it._file = URL.createObjectURL(r.blob);
        it._fileObj = new File([r.blob], name, { type: r.type });
        it.bytes = r.blob.size; it.fmt = fileFormat(r.type) || it.fmt;
        it._contentKey = await fileKey(it._fileObj);
        if (it._rotatedFrom) {   // #678 further changes to a staged replacement keep its note accurate
          if (crop) it._crop = true; else if (trim) it._trim = true; else it._rotDeg = (((it._rotDeg || 0) + deg) % 360 + 360) % 360;
        }
        const nd = dims(ow, oh);
        if (nd) { it.w = nd[0]; it.h = nd[1]; } else { it.w = 0; it.h = 0; measure(it); }
        _imgCache.delete(String(it.id));
        resetZoom(); paintLightbox();
      } else {
        // #678 existing published cover: CAA images are immutable, so stage the rotated copy
        // as a NEW cover in the same slot (keeping its types + comment) and mark the original removed
        const file = new File([r.blob], `${it.id}-${crop ? 'crop' : trim ? 'trim' : 'rot'}.${ext}`, { type: r.type });
        const nu = newItem(file, { types: it.types.slice(), comment: it.comment, exactName: true });
        nu._contentKey = await fileKey(file);
        nu._rotatedFrom = it.id; nu._rotDeg = ((deg % 360) + 360) % 360; if (trim) nu._trim = true; if (crop) nu._crop = true;
        const nd = dims(ow, oh);
        if (nd) { nu.w = nd[0]; nu.h = nd[1]; }
        it._del = true; it._sel = false;
        const rest = MODEL.slice().sort((a, b) => a.order - b.order);
        rest.splice(rest.indexOf(it) + 1, 0, nu);
        MODEL = rest; MODEL.forEach((m, i) => m.order = i);
        if (!nd) measure(nu);
        _lb = nu.id; _cursorId = nu.id; resetZoom(); paintLightbox();
        toast(`${crop ? 'Cropped' : trim ? 'Trimmed' : 'Rotated'} — staged as a replacement; the original is marked for removal`);
      }
      render();
    } catch (e) {
      logErr(`${what} failed`, e); toast(`${what} failed — see the log`);
    } finally {
      _rotBusy = false; if (ov) ov.classList.remove('as-lb-rotbusy');
    }
  }

  // ── keyboard cursor (arrows select / move; Enter opens lightbox) ──────────────
  let _cursorId = null;
  function markCursor(scroll) {
    root.querySelectorAll('.as-card.as-cursor').forEach(c => c.classList.remove('as-cursor'));
    if (!_cursorId) return;
    const c = root.querySelector(`.as-card[data-id="${CSS.escape(String(_cursorId))}"]`);
    if (c) { c.classList.add('as-cursor'); if (scroll) c.scrollIntoView({ block: 'nearest' }); }
  }
  function moveCursor(dx, dy) {
    const cards = [...root.querySelectorAll('.as-card:not(.del)')];
    if (!cards.length) return;
    let cur = cards.find(c => c.dataset.id === String(_cursorId)) || cards[0];
    if (!_cursorId) { _cursorId = cur.dataset.id; markCursor(true); return; }
    const r0 = cur.getBoundingClientRect();
    let best = null, bestD = Infinity;
    for (const c of cards) {
      if (c === cur) continue;
      const r = c.getBoundingClientRect();
      const ddx = (r.left + r.width / 2) - (r0.left + r0.width / 2);
      const ddy = (r.top + r.height / 2) - (r0.top + r0.height / 2);
      if (dx > 0 && ddx <= 4) continue; if (dx < 0 && ddx >= -4) continue;
      if (dy > 0 && ddy <= 4) continue; if (dy < 0 && ddy >= -4) continue;
      // penalise off-axis drift so motion stays mostly in the requested direction
      const d = (dx ? Math.abs(ddx) + Math.abs(ddy) * 3 : Math.abs(ddy) + Math.abs(ddx) * 3);
      if (d < bestD) { bestD = d; best = c; }
    }
    if (best) { _cursorId = best.dataset.id; markCursor(true); }
  }
  /* #554 (majkinetor: "there is a second click again" / "That '&Paste' button
     should go away"). A real paste GESTURE carries its data with no permission
     and therefore no Chrome chip — so copy a URL, press Ctrl+V anywhere on the
     gallery, and it imports. That is one keystroke and no button at all, which
     is fewer steps than the flow he was objecting to rather than more.
     Ignored while typing somewhere, and while a lightbox or a popover has the
     page, so it can never eat a paste meant for a comment box or the URL input
     (which has its own handler). */
  document.addEventListener('paste', e => {
    if (QUIET || _grp) return;
    try {
      const t = e.target;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
      if (_lb) return;
      /* A popover no longer swallows the paste: the URL box that used to catch
         it inside the source panel is gone, so Ctrl+V has to work there too. */
      if (!document.getElementById('as-root')) return;   // not on a gallery page
      const txt = ((e.clipboardData && e.clipboardData.getData('text')) || '').trim();
      if (!/^https?:\/\/\S+$/i.test(txt)) return;
      e.preventDefault();
      document.querySelectorAll('.as-pop').forEach(p => p.remove());
      asLog.info('Pasted a URL onto the gallery — importing ' + txt);
      sourceFromUrl(txt);
    } catch (err) { asLog.debug('paste handler: ' + (err && err.message)); }
  });
  // The full view's keys are its own: they are taken before any page listener runs, so Event Horizon's player
  // shortcuts (Left/Right seek, P plays, Esc leaves the full player), which skip a key already taken, stay out.
  // The handler below then acts on them as before.
  const LB_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Escape', 'Enter', 'Delete', 'Backspace', 'p', 'P', 'd', 'D']);
  window.addEventListener('keydown', e => {
    if (!_lb || e.ctrlKey || e.altKey || e.metaKey || !LB_KEYS.has(e.key)) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    e.preventDefault();
  }, true);
  document.addEventListener('keydown', e => {
    if (SETTINGS_ONLY || ((VIEW_ONLY || (_embedded && !root.isConnected) || (_grp && !root.offsetParent)) && !_lb)) return;   // embedded: only while Event Horizon shows the art page
    const t = e.target;
    // a popover (type picker / bulk pop) is open → Escape dismisses IT first
    // (wherever focus is), and other keys are swallowed so navigation/zoom/delete
    // don't act behind it. Mirrors the backdrop-click behaviour.
    if (document.querySelector('.as-pop')) {
      if (e.key === 'Escape') { e.preventDefault(); document.querySelectorAll('.as-pop').forEach(p => p.remove()); }
      else if (!(t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) e.preventDefault();
      return;
    }
    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if (_lb && _crop) {   // crop mode: Enter keeps the selection, Esc cancels, other keys do nothing
      e.preventDefault();
      if (e.key === 'Escape') cropEnd(); else if (e.key === 'Enter') cropApply();
      return;
    }
    if (_lb) {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); lbNav(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); lbNav(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); zoomKey(1); }     // ↑ zoom in
      else if (e.key === 'ArrowDown') { e.preventDefault(); zoomKey(-1); }  // ↓ zoom out
      else if (e.key === 'p' || e.key === 'P') { e.preventDefault(); togglePlay(); }
      else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteLbCover(); }
      else if (e.key === 'Enter' && !VIEW_ONLY) { e.preventDefault(); _lbEditCmt = true; paintCmtArea(document.getElementById('as-lb'), byId(_lb)); }   // start editing the comment
      else if (e.key === 'd' || e.key === 'D') { e.preventDefault(); const it = byId(_lb); if (it) dlOne(it); }   // download original
      return;
    }
    if (_grp && !_lb && (e.key === 'j' || e.key === 'k') && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); grpStep(e.key === 'j' ? 1 : -1); return; }   // a release set's next / previous release
    if (!root.isConnected || !root.querySelector('.as-card')) return;
    const map = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (map[e.key]) { e.preventDefault(); moveCursor(map[e.key][0], map[e.key][1]); }
    else if (e.key === 'Enter' && _cursorId) { e.preventDefault(); openLightbox(_cursorId); }
    else if (e.key === ' ' && _cursorId) { e.preventDefault(); const it = byId(_cursorId); if (it && !it._del) { it._sel = !it._sel; render(); } }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && MODEL.some(it => it._sel && !it._del && !it._rmOpen)) {   // a selection → Del marks every selected cover, like the toolbar's Delete
      e.preventDefault();
      let n = 0; MODEL.forEach(it => { if (it._sel && !it._del && !it._rmOpen) { it._del = true; it._sel = false; n++; } });
      asLog.info(`Del key: marked ${n} ${n === 1 ? ITEM : ITEMS} for removal`); render();
    }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && _cursorId) {   // mark the focused cover for removal (mirrors the viewer's Del)
      e.preventDefault();
      const it = byId(_cursorId); if (!it || it._del) return;
      if (it._rmOpen) { toast(`Its removal is open for votes already (edit #${it._rmOpen.edit})`); return; }   // #787
      const cards = [...root.querySelectorAll('.as-card:not(.del)')];
      const i = cards.findIndex(c => c.dataset.id === String(_cursorId));
      it._del = true; it._sel = false;
      // advance the cursor to the next remaining cover so Del can be pressed repeatedly
      const rest = cards.filter(c => c.dataset.id !== String(_cursorId));
      _cursorId = rest.length ? rest[Math.min(i, rest.length - 1)].dataset.id : null;
      render();
    }
  });

  function openBulkTypePop(btn) {
    document.querySelectorAll('.as-pop').forEach(p => p.remove());
    const sel = MODEL.filter(it => it._sel && !it._del); if (!sel.length) return;
    const pop = document.createElement('div'); pop.className = 'as-pop';
    pop.innerHTML = `<div class="as-pop-h">Set type on ${sel.length} ${ITEM}${sel.length===1?'':'s'}</div>`
      + `<div class="as-type-grid">${ALL_TYPES.map(t => `<label data-tip="Right-click: replace with only this type"><input type="checkbox" value="${esc(t)}"> ${esc(t)}</label>`).join('')}</div>`
      + `<div class="as-pop-f"><button class="as-btn as-pop-apply">Apply (replace)</button><button class="as-btn as-pop-add">Add</button></div>`;
    document.body.appendChild(pop);
    placePop(pop, btn.getBoundingClientRect());
    const picked = () => ALL_TYPES.filter(t => pop.querySelector(`input[value="${CSS.escape(t)}"]`).checked);
    const lbl = n => `${n} ${n === 1 ? ITEM : ITEMS}`;
    const replace = ts => { sel.forEach(it => it.types = ts.slice()); asLog.info(`Batch: set type [${ts.join(', ') || 'none'}] on ${lbl(sel.length)}`); if (SETTINGS.clearSelAfterOp) sel.forEach(it => it._sel = false); pop.remove(); render(); };   // #277
    pop.querySelector('.as-pop-apply').onclick = () => replace(picked());
    pop.querySelector('.as-pop-add').onclick = () => { const ts = picked(); sel.forEach(it => it.types = [...new Set([...it.types, ...ts])]); asLog.info(`Batch: added type [${ts.join(', ') || 'none'}] to ${lbl(sel.length)}`); if (SETTINGS.clearSelAfterOp) sel.forEach(it => it._sel = false); pop.remove(); render(); };   // #277
    // right-click a type → replace all selected with ONLY that type and close
    pop.querySelectorAll('.as-type-grid label').forEach(lab => lab.oncontextmenu = e => {
      e.preventDefault(); e.stopPropagation(); document.removeEventListener('mousedown', off); replace([lab.querySelector('input').value]);
    });
    const off = e => { if (!pop.contains(e.target)) { pop.remove(); document.removeEventListener('mousedown', off); } };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
  }

  // #236: set one comment on every selected cover at once. Pre-fills the shared
  // comment if they already agree; Apply writes it, Clear blanks them all.
  // Reverse-image search one cover for a higher-res copy. Per-card (the 🔍 on each
  // tile) so it's unambiguously one image; a still-local NEW file has no public URL
  // to search by. Each engine opens pre-loaded with that URL — no download + drop.
  function openImageSearchPop(btn, it) {
    document.querySelectorAll('.as-pop').forEach(p => p.remove());
    const url = it && searchUrlFor(it);   // CAA original, or a sourced new cover's provider URL
    if (!url) { toast(it && it._new ? 'Reverse search needs a public image URL — this one is a local file (source it from a URL instead)' : 'Reverse search needs a published image'); return; }
    const pop = document.createElement('div'); pop.className = 'as-pop as-search-pop';
    // latest (main-branch) install link for the companion — never a feature branch
    const COMPANION_URL = 'https://raw.githubusercontent.com/majkinetor/musicbrainz-userscripts/main/userscripts/art_station/as_picker/as_picker.user.js';
    pop.innerHTML = `<div class="as-pop-h">Search for a higher-res copy<button class="as-search-all" type="button" data-tip="Open every engine in its own tab">Open all</button></div>`
      + IMG_SEARCH_ENGINES.map((e, i) => `<button class="as-btn as-search-eng" data-i="${i}">${esc(e.name)}</button>`).join('')
      + `<div class="as-search-foot">Requires the <a href="${COMPANION_URL}" target="_blank" rel="noopener">Art Station Picker</a> script for click-capture.</div>`;
    document.body.appendChild(pop);
    placePop(pop, btn.getBoundingClientRect());
    // mb_as_pick=<MBID> activates the picker companion (as_picker.user.js, if installed): it
    // lets you click the higher-res image anywhere and sends it back here. The value is THIS
    // release's MBID so the companion tags each pick with it — a pick stays destined for this
    // release even if this tab is closed, so it can't leak onto some other release's cover-art
    // page. Harmless if the companion isn't installed (engines ignore the unknown query param).
    // NB: a *query* param, not a #hash — Yandex's SPA blanks on an unexpected hash, not a param.
    const openEng = eng => {
      asLog.info(`Search: ${eng.name} ← ${it.types && it.types.length ? it.types.join('/') : ITEM} ${it.id}`);
      window.open(eng.u(url) + '&mb_as_pick=' + MBID, '_blank', 'noopener,noreferrer');
    };
    pop.querySelectorAll('.as-search-eng').forEach(b => b.onclick = () => { openEng(IMG_SEARCH_ENGINES[+b.dataset.i]); pop.remove(); });
    const allBtn = pop.querySelector('.as-search-all');
    if (allBtn) allBtn.onclick = () => { IMG_SEARCH_ENGINES.forEach(openEng); pop.remove(); };   // each in its own tab (the browser may ask to allow multiple popups the first time)
    const off = e => { if (!pop.contains(e.target) && e.target !== btn && !btn.contains(e.target)) { pop.remove(); document.removeEventListener('mousedown', off); } };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
  }

  // #796 the release's title, artist and tracklist for the AI scan's prompt: one ws/2
  // read per page, on the first scan (the cover-art page shows no tracklist)
  let _aiRel = null;
  function aiRelease() {
    if (_aiRel) return _aiRel;
    const ri = releaseInfo();
    const base = { title: ri.title, artist: ri.artists.map(a => a.name).join(', '), url: ri.url, tracks: [] };
    _aiRel = (async () => {
      try {
        const r = await mbnFetch(`${location.origin}/ws/2/release/${MBID}?inc=recordings+artist-credits&fmt=json`, { headers: { Accept: 'application/json' } },
          { log: (l, m) => asLog[l === 'warn' ? 'warn' : 'info'](m) });
        if (!r || !r.ok) throw new Error(r ? 'HTTP ' + r.status : 'no answer');
        const j = await r.json();
        const media = j.media || [];
        const ac = (j['artist-credit'] || []).map(c => (c.name || (c.artist && c.artist.name) || '') + (c.joinphrase || '')).join('');
        return { ...base, title: j.title || base.title, artist: ac || base.artist,
          tracks: media.flatMap((m, mi) => (m.tracks || []).map(t => ({ pos: (media.length > 1 && /^\d+$/.test(t.number) ? (mi + 1) + '.' : '') + t.number, title: t.title }))) };
      } catch (e) { asLog.warn(`AI scan: no tracklist (${e.message})`); _aiRel = null; return base; }
    })();
    return _aiRel;
  }
  // the image as PNG (all a clipboard takes), at most 2400 px on its long side: enough
  // for small print, and within what the chats accept
  async function aiScanImage(it) {
    const src = (it._new ? it._file : (it._img || imgUrl(it.id))).replace(/^http:\/\//i, 'https://');
    const blob = (it._new && it._fileObj) ? it._fileObj
      : await mbnLog(src).then(r => r.ok ? r.blob() : Promise.reject(new Error('HTTP ' + r.status))).catch(() => gmFetch(src));
    const bmp = await createImageBitmap(blob);
    const k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    try { bmp.close(); } catch (e) {}
    return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('no PNG')), 'image/png'));
  }
  const _aiPrep = new Map();   // cover id -> Promise<{ png, prompt }>, started as the menu opens
  function aiScanPrep(it) {
    if (!_aiPrep.has(it.id)) _aiPrep.set(it.id, Promise.all([aiScanImage(it), aiRelease()])
      .then(([png, rel]) => ({ png, prompt: aiScanPrompt(it, rel) }))
      .catch(e => { _aiPrep.delete(it.id); throw e; }));
    return _aiPrep.get(it.id);
  }
  // Clipboard first, while this page has the focus, then the chat's tab (a click's
  // activation outlasts the short wait for the prepared image)
  async function aiScan(it, prov) {
    if (!it) return;
    let prep;
    try { prep = await aiScanPrep(it); }
    catch (e) { asLog.warn(`AI scan: image not read (${e.message})`); toast('AI scan: the image could not be read'); return; }
    const items = { 'image/png': prep.png };
    if (!prov.u) items['text/plain'] = new Blob([prep.prompt], { type: 'text/plain' });
    try { await navigator.clipboard.write([new ClipboardItem(items)]); }
    catch (e) { asLog.warn(`AI scan: clipboard refused (${e.message})`); toast('AI scan: the browser refused the clipboard'); return; }
    gmSave('aiScanLast', prov.name);
    asLog.info(`AI scan: ${prov.name} ← ${it.types && it.types.length ? it.types.join('/') : ITEM} ${it.id}`);
    window.open(prov.u ? prov.u(prep.prompt) : prov.home, '_blank', 'noopener,noreferrer');
    toast(prov.u ? 'Image copied: press Ctrl+V in the chat, then Enter' : 'Image and prompt copied: press Ctrl+V in the chat, then Enter', 6000);
  }
  function openAiScanPop(btn, it) {
    document.querySelectorAll('.as-pop').forEach(p => p.remove());
    if (!it) return;
    aiScanPrep(it).catch(() => {});   // the image and the tracklist load while a provider is picked
    const last = gmLoad('aiScanLast');
    const order = AI_PROVIDERS.slice().sort((a, b) => (b.name === last) - (a.name === last));
    const ico = p => `<img class="as-ai-ic" src="${esc(provIconUrl(p.dom))}" alt="" width="16" height="16">`;
    const pop = document.createElement('div'); pop.className = 'as-pop as-search-pop as-ai-pop';
    pop.innerHTML = `<div class="as-pop-h">Scan the credits with<button class="as-search-all as-ai-copy" type="button" data-tip="Copy only the prompt\nFor another AI, or to paste it by hand">Copy prompt</button></div>`
      + order.map(p => `<button class="as-btn as-search-eng${p.name === last ? ' as-ai-last' : ''}" data-n="${esc(p.name)}">${ico(p)}${esc(p.name)}</button>`).join('')
      + `<div class="as-search-foot">Paste the answer into the <a href="${AI_PARSER_DOC}" target="_blank" rel="noopener">Text parser</a>.</div>`;
    document.body.appendChild(pop);
    pop.querySelectorAll('.as-ai-ic').forEach(img => img.onerror = () => { img.style.visibility = 'hidden'; });   // a missing favicon (no inline handler: CSP)
    placePop(pop, btn.getBoundingClientRect());
    pop.querySelectorAll('.as-search-eng').forEach(b => b.onclick = () => { pop.remove(); aiScan(it, AI_PROVIDERS.find(p => p.name === b.dataset.n)); });
    pop.querySelector('.as-ai-copy').onclick = async () => {
      pop.remove();
      try { const prep = await aiScanPrep(it); await navigator.clipboard.writeText(prep.prompt); toast('Prompt copied'); }
      catch (e) { toast('AI scan: the prompt could not be copied'); }
    };
    const off = e => { if (!pop.contains(e.target) && e.target !== btn && !btn.contains(e.target)) { pop.remove(); document.removeEventListener('mousedown', off); } };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
  }

  function openBulkCommentPop(btn) {
    document.querySelectorAll('.as-pop').forEach(p => p.remove());
    const sel = MODEL.filter(it => it._sel && !it._del); if (!sel.length) return;
    const common = sel.every(it => it.comment === sel[0].comment) ? sel[0].comment : '';
    const pop = document.createElement('div'); pop.className = 'as-pop as-cmt-pop';
    pop.innerHTML = `<div class="as-pop-h">Comment on ${sel.length} ${ITEM}${sel.length===1?'':'s'}</div>`
      + `<input class="as-bulk-cmt" placeholder="comment…" spellcheck="false" list="as-cmt-presets" value="${esc(common)}">`
      + `<div class="as-pop-f"><button class="as-btn as-pop-apply">Apply</button><button class="as-btn as-bulk-cmt-clr">Clear</button></div>`;
    document.body.appendChild(pop);
    placePop(pop, btn.getBoundingClientRect());
    const inp = pop.querySelector('.as-bulk-cmt'); inp.focus(); inp.select();
    const apply = v => { sel.forEach(it => it.comment = v); asLog.info(`Batch: ${v ? `set comment “${v}”` : 'cleared comment'} on ${sel.length} ${sel.length === 1 ? ITEM : ITEMS}`); if (SETTINGS.clearSelAfterOp) sel.forEach(it => it._sel = false); pop.remove(); render(); };   // #277
    pop.querySelector('.as-pop-apply').onclick = () => apply(inp.value);
    pop.querySelector('.as-bulk-cmt-clr').onclick = () => apply('');
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); apply(inp.value); } else if (e.key === 'Escape') { e.preventDefault(); pop.remove(); } };
    const off = e => { if (!pop.contains(e.target) && e.target !== btn) { pop.remove(); document.removeEventListener('mousedown', off); } };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
  }

  // ── #239 postable report (Markdown / HTML) of the selected covers ─────────────
  // release artist(s) + title, linked, parsed from the page header
  function releaseInfo() {
    const title = (PAGE_DOC.querySelector('h1 bdi') || PAGE_DOC.querySelector('h1'))?.textContent?.trim() || 'release';
    const sub = PAGE_DOC.querySelector('p.subheader') || PAGE_DOC.querySelector('.subheader');
    const artists = sub ? [...sub.querySelectorAll('a[href*="/artist/"]')]
      .filter(a => !/\/create(\?|$)/.test(a.getAttribute('href')))
      .map(a => ({ name: a.textContent.trim(), url: location.origin + a.getAttribute('href').split(/[?#]/)[0] })) : [];
    return { title, url: `${location.origin}${ENT.base}`, artists };   // #623 X2: this server, not always production
  }
  const pad2 = n => String(n).padStart(2, '0');
  // the logged-in MB user, for the export manifest ("Exported by"). Read the name from
  // the /user/<name> href — the link text may be a label like "Profile".
  function mbUser() {
    for (const a of document.querySelectorAll('a[href^="/user/"]')) {
      const m = (a.getAttribute('href') || '').match(/^\/user\/([^/?#]+)\/?$/);
      if (m) return decodeURIComponent(m[1]);
    }
    return '';
  }
  // #244 a README.md / manifest for the download archive (and a Report type): release
  // header, export metadata, and the artwork list linking each type-named file to its original.
  // shared rows for the "Detailed table" layout / archive manifest
  function manifestRows(sel) {
    const ord = sel.slice().sort((a, b) => a.order - b.order);
    const pad = Math.max(2, String(Math.max(0, ...ord.map(it => it.order + 1))).length);
    return ord.map(it => ({
      pos: pad2(it.order + 1),
      name: downloadName(it, it.order + 1, dlExt(it), pad).replace(/^\d+\s+/, ''),   // drop the position — the Position column already has it
      orig: dlUrl(it), res: (it.w && it.h) ? `${it.w} × ${it.h}` : '', size: it.bytes ? fmtSize(it.bytes) : '',
    }));
  }
  function manifestHead() {
    const info = releaseInfo();
    const d = new Date(), date = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    return { info, date, by: mbUser() };
  }
  // #244 markdown manifest (README.md in the archive + the Markdown "Detailed table" report)
  function manifestMd(sel, failed) {
    const { info, date, by } = manifestHead();
    const artists = info.artists.length ? info.artists.map(a => `[${a.name}](${a.url})`).join(', ') : 'Unknown artist';
    const out = [`# ${artists} - [${info.title}](${info.url})`, '', `- **Export date:** ${date}`];
    if (by) out.push(`- **Exported by:** ${by}`);
    // #274: if any cover couldn't be downloaded, flag it loudly at the top of the
    // manifest so an incomplete archive is never mistaken for a complete one.
    if (failed && failed.length) {
      out.push('', `> ⚠ **${failed.length} file${failed.length === 1 ? '' : 's'} could not be downloaded** and ${failed.length === 1 ? 'is' : 'are'} **missing** from this archive — re-download to get ${failed.length === 1 ? 'it' : 'them'}:`, '', ...failed.map(f => `> - ${f}`));
    }
    out.push('', '## Artwork', '', '| Position | Cover | Resolution | Size |', '| --- | --- | --- | --- |');
    manifestRows(sel).forEach(r => out.push(`| ${r.pos} | [${r.name}](${r.orig}) | ${r.res} | ${r.size} |`));
    out.push('', `*Report created with [Art Station](${SCRIPT_URL})${_gm ? ' v' + _gm.version : ''}*`);
    return out.join('\n') + '\n';
  }
  function manifestHtml(sel) {
    const { info, date, by } = manifestHead();
    const artists = info.artists.length ? info.artists.map(a => `<a href="${a.url}">${esc(a.name)}</a>`).join(', ') : 'Unknown artist';
    const out = [`<h3>${artists} - <a href="${info.url}">${esc(info.title)}</a></h3>`,
      `<p><strong>Export date:</strong> ${date}${by ? `<br><strong>Exported by:</strong> ${esc(by)}` : ''}</p>`,
      '<table><thead><tr><th>Position</th><th>Cover</th><th>Resolution</th><th>Size</th></tr></thead><tbody>'];
    manifestRows(sel).forEach(r => out.push(`<tr><td>${r.pos}</td><td><a href="${r.orig}">${esc(r.name)}</a></td><td>${esc(r.res)}</td><td>${esc(r.size)}</td></tr>`));
    out.push('</tbody></table>', `<p><em>Report created with <a href="${SCRIPT_URL}">Art Station</a>${_gm ? ' v' + esc(_gm.version) : ''}</em></p>`);
    return out.join('\n');
  }
  // ensure resolution (loads originals) + byte sizes are known before a manifest is built
  async function ensureMeasured(sel) {
    await loadSizes();
    await pool(sel.filter(it => !it.w && !it._pdf), 4, it => new Promise(res => {
      const src = it._new ? it._file : imgUrl(it.id); if (!src) return res();
      const img = new Image(); img.onload = () => { it.w = img.naturalWidth; it.h = img.naturalHeight; res(); }; img.onerror = () => res(); img.src = src;
    }));
  }
  function buildReport(opts) {
    const info = releaseInfo();
    const sel = MODEL.filter(it => it._sel && !it._del && !it._new).slice().sort(sortFn);
    if (opts.layout === 'detailed') return opts.format === 'html' ? manifestHtml(sel) : manifestMd(sel);   // #244 table w/ position, type-name, resolution, size
    const sz = opts.size, W = sz === 'original' ? null : sz;
    const url = it => `${CAA}/${it.id}${sz === 'original' ? '' : '-' + sz}.jpg`;
    const alt = it => (it.types[0] || (IS_EVENT ? 'event art' : ITEM)).toLowerCase();
    const cap = it => [it.types.join(', ') || 'no type', it.comment].filter(Boolean).join(' — ');
    const out = [];
    if (opts.format === 'html') {
      const artists = info.artists.length ? info.artists.map(a => `<a href="${a.url}">${esc(a.name)}</a>`).join(', ') : 'Unknown artist';
      out.push(`<h3>${artists} - <a href="${info.url}">${esc(info.title)}</a></h3>`, '');
      if (opts.layout === 'captioned') sel.forEach(it => out.push(`<p><img src="${url(it)}" alt="${esc(alt(it))}"${W ? ` width="${W}"` : ''}><br><em>${esc(cap(it))}</em></p>`));
      else out.push(sel.map(it => `<img src="${url(it)}" alt="${esc(alt(it))}"${W ? ` width="${W}"` : ''}>`).join(' '));
    } else {
      const artists = info.artists.length ? info.artists.map(a => `[${a.name}](${a.url})`).join(', ') : 'Unknown artist';
      out.push(`### ${artists} - [${info.title}](${info.url})`, '');
      if (opts.layout === 'captioned') sel.forEach(it => out.push(`**${cap(it)}**  `, `![${alt(it)}](${url(it)})`, ''));
      else out.push(sel.map(it => `![${alt(it)}](${url(it)})`).join(' '));
    }
    return out.join('\n');
  }
  function openReport() {
    const sel = MODEL.filter(it => it._sel && !it._del && !it._new);
    const omitted = MODEL.filter(it => it._sel && it._new && !it._del && !it._sourcing).length;
    document.getElementById('as-report')?.remove();
    const ov = document.createElement('div'); ov.id = 'as-report';
    ov.innerHTML = `<div class="as-cm-box as-rp-box">
      <div class="as-cm-h">Report — ${sel.length} ${ITEM}${sel.length===1?'':'s'}</div>
      <div class="as-rp-opts">
        <label>Format <select class="as-rp-fmt"><option value="markdown">Markdown</option><option value="html">HTML</option></select></label>
        <label>Image size <select class="as-rp-size"><option>250</option><option>500</option><option>1200</option><option value="original">original</option></select></label>
        <label>Layout <select class="as-rp-layout"><option value="inline">Inline images</option><option value="captioned">With types &amp; comments</option><option value="detailed">Detailed table</option></select></label>
      </div>
      <textarea class="as-rp-out" rows="9" spellcheck="false" readonly></textarea>
      <div class="as-cm-f"><span class="as-rp-note">${omitted ? `${omitted} unsaved upload${omitted===1?'':'s'} omitted (no CAA URL yet)` : ''}</span><span class="as-sp"></span><button class="as-btn as-rp-copy">📋 Copy</button><button class="as-btn as-cm-cancel">Close</button></div>
    </div>`;
    document.body.appendChild(ov); mbuPinOverlay(ov);
    mbuControls(ov);
    const close = () => { ov.remove(); maybeClearSel(); };   // #277: report counts as "using" the selection → clear on close
    // #595: same box (.as-cm-box is resize:both) and a textarea people select
    // out of — the report dialog had the identical closes-on-drag-release bug.
    onBackdropClick(ov, close);
    rememberDialogSize(ov.querySelector('.as-cm-box'), 'report');   // #595
    ov.querySelector('.as-cm-cancel').onclick = close;
    const ta = ov.querySelector('.as-rp-out');
    const regen = async () => {
      const opts = { format: ov.querySelector('.as-rp-fmt').value, size: ov.querySelector('.as-rp-size').value, layout: ov.querySelector('.as-rp-layout').value };
      if (opts.layout === 'detailed') { ta.value = 'Measuring resolutions…'; await ensureMeasured(sel); }   // load dimensions for the table
      ta.value = buildReport(opts);
    };
    ov.querySelectorAll('select').forEach(s => s.onchange = regen);
    ov.querySelector('.as-rp-copy').onclick = async () => {
      ta.select(); try { await navigator.clipboard.writeText(ta.value); } catch (e) { document.execCommand('copy'); }
      asLog.info(`Batch: copied ${ov.querySelector('.as-rp-fmt').value} report — ${sel.length} ${sel.length === 1 ? ITEM : ITEMS} (${ov.querySelector('.as-rp-layout').value})`);
      const b = ov.querySelector('.as-rp-copy'); b.textContent = '✓ Copied'; setTimeout(() => { b.textContent = '📋 Copy'; }, 1200);
    };
    regen();
  }

  // ── styles ───────────────────────────────────────────────────────────────────
  // The shared design tokens (#562). Values live in dev/tokens/design-tokens.mjs and are
  // inlined here by dev/tokens/sync-tokens.mjs — edit them THERE, never in this block.
  // Every script that adopts them declares the same :root rule, so when several
  // run on one page (or all of them do, via String Theory) the duplicates are
  // identical and the last one simply wins.
  // <ST-TOKENS> — generated by dev/tokens/sync-tokens.mjs from dev/tokens/design-tokens.mjs — DO NOT EDIT
  const MBU_TOKENS = ':root{--mbu-bg:var(--background, #fff);--mbu-bg-raised:#faf9fe;--mbu-bg-raised:color-mix(in srgb, var(--mbu-bg) 96%, var(--mbu-accent));--mbu-bg-sunken:#f4f2f9;--mbu-bg-sunken:color-mix(in srgb, var(--mbu-bg) 94%, var(--mbu-text));--mbu-bg-hover:#f3eefe;--mbu-bg-hover:color-mix(in srgb, var(--mbu-bg) 91%, var(--mbu-accent));--mbu-text:var(--text, #222);--mbu-text-dim:#555;--mbu-text-dim:color-mix(in srgb, var(--mbu-text) 78%, var(--mbu-bg));--mbu-text-weak:#999;--mbu-text-weak:color-mix(in srgb, var(--mbu-text) 52%, var(--mbu-bg));--mbu-text-on-accent:#fff;--mbu-border:var(--border, #cfc6e6);--mbu-border-soft:#e2dcef;--mbu-border-soft:color-mix(in srgb, var(--mbu-border) 60%, var(--mbu-bg));--mbu-border-strong:#9a8ccb;--mbu-border-strong:color-mix(in srgb, var(--mbu-border) 70%, var(--mbu-text));--mbu-divider:#eee;--mbu-divider:color-mix(in srgb, var(--mbu-bg) 92%, var(--mbu-text));--mbu-accent:#5f3ec0;--mbu-accent-hover:#4e329f;--mbu-accent-deep:#3b2c70;--mbu-accent-soft:#ece4ff;--mbu-accent-soft:color-mix(in srgb, var(--mbu-bg) 86%, var(--mbu-accent));--mbu-row-mark:#ece4ff;--mbu-row-mark:var(--row-mark, color-mix(in srgb, var(--mbu-bg) 86%, var(--mbu-accent)));--mbu-accent-fg:#fff;--mbu-accent-text:#5f3ec0;--mbu-accent-deep-text:#3b2c70;--mbu-ok:#1f9d6b;--mbu-ok:color-mix(in srgb, #1f9d6b 78%, var(--mbu-text));--mbu-ok-bg:#eef7f1;--mbu-ok-bg:color-mix(in srgb, var(--mbu-bg) 88%, var(--mbu-ok));--mbu-ok-border:#9bd3b6;--mbu-warn:#a05a00;--mbu-warn:color-mix(in srgb, #b4791f 78%, var(--mbu-text));--mbu-warn-bg:#fff7e6;--mbu-warn-bg:color-mix(in srgb, var(--mbu-bg) 88%, var(--mbu-warn));--mbu-warn-border:#f0c877;--mbu-error:#c0392b;--mbu-error:color-mix(in srgb, #d0473a 78%, var(--mbu-text));--mbu-error-bg:#fdecec;--mbu-error-bg:color-mix(in srgb, var(--mbu-bg) 90%, var(--mbu-error));--mbu-error-border:#e2a1a1;--mbu-info:#2f7fbf;--mbu-info:color-mix(in srgb, #3f8fd0 78%, var(--mbu-text));--mbu-info-bg:#eef4fb;--mbu-info-bg:color-mix(in srgb, var(--mbu-bg) 90%, var(--mbu-info));--mbu-info-border:#a9c8e6;--mbu-font:-apple-system,Segoe UI,Roboto,Arial,sans-serif;--mbu-font-mono:ui-monospace,SFMono-Regular,Consolas,Menlo,monospace;--mbu-fs:14px;--mbu-fs-sm:12px;--mbu-fs-xs:11px;--mbu-radius:6px;--mbu-radius-lg:10px;--mbu-shadow:0 1px 5px rgba(60,40,110,.07);--mbu-shadow-lg:0 8px 30px rgba(40,20,80,.3);--mbu-z-panel:30;--mbu-z-pop:99998;--mbu-z-modal:2147483000;--mbu-z-modal-panel:2147483001;--mbu-z-tip:2147483647}:root[data-mbu-theme="dark"]{--mbu-bg:#1e1b24;--mbu-text:#e9e5f2;--mbu-border:#3b3548;--mbu-accent-text:#b9a7f0;--mbu-accent-deep-text:#a493e0}:root[data-mbu-theme="dark"][data-mbu-seed="theme"]{--mbu-bg:var(--background, #1e1b24);--mbu-text:var(--text, #e9e5f2);--mbu-border:var(--border, #3b3548)}';
  // </ST-TOKENS>

  // The shared UI components (#563). Definitions live in dev/ui/ui-components.mjs
  // and are inlined here by dev/ui/sync-ui.mjs — edit them THERE, never here.
  // <ST-UI> — generated by dev/ui/sync-ui.mjs from dev/ui/ui-components.mjs — DO NOT EDIT
  const MBU_UI_CSS = '.mbu-help{display:inline-grid;place-items:center;width:26px;height:26px;padding:0;border:0;border-radius:50%;background:none;color:var(--mbu-text-weak);text-decoration:none;line-height:1}.mbu-help svg{width:18px;height:18px;display:block}.mbu-help:hover{color:var(--mbu-accent-text,var(--mbu-accent));background:none;text-decoration:none}h4>.mbu-help,.mbu-cfg-h>.mbu-help{margin-left:8px;flex:0 0 auto;font-weight:normal}#mbu-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:var(--mbu-z-tip);background:var(--mbu-accent-deep);color:var(--mbu-text-on-accent);padding:10px 16px;border-radius:9px;font:13px/1.35 var(--mbu-font);box-shadow:var(--mbu-shadow-lg);opacity:0;transition:opacity .2s;pointer-events:none;max-width:80vw;text-align:center;white-space:pre-wrap}#mbu-toast.mbu-toast-on{opacity:1;pointer-events:auto;cursor:pointer;animation:mbu-toast-life var(--mbu-toast-ms,3s) linear forwards}@keyframes mbu-toast-life{0%,94%{opacity:1;visibility:visible}100%{opacity:0;visibility:hidden}}#mbu-toast .mbu-toast-btn{width:auto;margin-left:10px;padding:2px 9px;border:1px solid currentColor;border-radius:5px;background:transparent;color:inherit;font:inherit;cursor:pointer}#mbu-toast .mbu-toast-btn:hover{background:rgba(255,255,255,.18)}#mbu-toast.mbu-toast-ok{background:var(--mbu-ok)}#mbu-toast.mbu-toast-warn{background:var(--mbu-warn)}#mbu-toast.mbu-toast-error{background:var(--mbu-error)}.mbu-cfg-drag .mbu-cfg-h{cursor:move;user-select:none}.mbu-cfg-h{display:flex;align-items:center;gap:8px;margin:0 0 10px;padding:0 0 9px;border-bottom:1px solid var(--mbu-border-soft);font:600 15px/1.3 var(--mbu-font);color:var(--mbu-text)}.mbu-cfg-ic{flex:0 0 auto;display:inline-flex;align-items:center;width:22px;height:22px}.mbu-cfg-ic img,.mbu-cfg-ic svg{width:22px;height:22px;object-fit:contain;display:block}.mbu-cfg-name{flex:0 0 auto;font-weight:700;color:var(--mbu-accent-text)}.mbu-cfg-ver{flex:0 0 auto;font:400 11px var(--mbu-font);color:var(--mbu-text-weak);white-space:nowrap}.mbu-cfg-sp{flex:1 1 auto;min-width:8px}.mbu-cfg-h>.mbu-cfg-x{margin-left:2px;padding:0}.mbu-cfg-x svg{width:18px;height:18px;display:block}.mbu-cfg-log{flex:0 0 auto;width:auto;font:400 12px var(--mbu-font);color:var(--mbu-accent-text);cursor:pointer;background:none;border:1px solid transparent;border-radius:var(--mbu-radius);padding:1px 8px;line-height:1.6}.mbu-cfg-log:hover{background:var(--mbu-bg-hover);border-color:var(--mbu-border)}#mbu-logpop{position:fixed;top:74px;left:50%;transform:translateX(-50%);z-index:var(--mbu-z-modal);display:flex;flex-direction:column;width:min(860px,94vw);max-height:72vh;background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:11px;box-shadow:var(--mbu-shadow-lg);font:13px var(--mbu-font);color:var(--mbu-text);overflow:hidden}.mbu-logpop-h{display:flex;align-items:center;gap:8px;padding:10px 13px;border-bottom:1px solid var(--mbu-border-soft);color:var(--mbu-accent-text);cursor:move;user-select:none}.mbu-logpop-sp{margin-left:auto}.mbu-logpop-hclear,.mbu-logpop-clear,.mbu-logpop-copy,.mbu-logpop-x,.mbu-logpop-min,.mbu-logpop-full{width:auto;font-size:12px;color:var(--mbu-accent-text);background:var(--mbu-bg-hover);border:1px solid var(--mbu-border);border-radius:5px;padding:2px 9px;cursor:pointer;font-family:inherit}.mbu-logpop-hclear:hover,.mbu-logpop-clear:hover,.mbu-logpop-copy:hover,.mbu-logpop-x:hover,.mbu-logpop-min:hover,.mbu-logpop-full:hover{background:var(--mbu-accent-soft)}#mbu-logpop.min .mbu-log-list,#mbu-logpop.min .mbu-log-f,#mbu-logpop.min .mbu-logpop-clear,#mbu-logpop.min .mbu-logpop-copy,#mbu-logpop.min .mbu-logpop-x,#mbu-logpop.min .mbu-logpop-full{display:none}#mbu-logpop.min{max-height:none;width:auto!important;height:auto!important}#mbu-logpop.sized{max-height:none}.mbu-logpop-grip{position:absolute;right:0;bottom:0;width:16px;height:16px;cursor:nwse-resize;opacity:.6;background:linear-gradient(135deg,transparent 55%,var(--mbu-border-strong) 55%,var(--mbu-border-strong) 62%,transparent 62%,transparent 75%,var(--mbu-border-strong) 75%,var(--mbu-border-strong) 82%,transparent 82%)}.mbu-logpop-grip:hover{opacity:1}#mbu-logpop.min .mbu-logpop-grip,#mbu-logpop.full .mbu-logpop-grip{display:none}#mbu-logpop.full{top:0!important;left:0!important;right:0!important;bottom:0!important;border-radius:0;border:0;width:auto!important;height:auto!important;max-height:none;transform:none!important}#mbu-logpop.full .mbu-logpop-h{cursor:default}#mbu-logpop.min .mbu-logpop-sp{display:none}.mbu-log-badge{color:var(--mbu-border-strong);font-size:11px}.mbu-logemb{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--mbu-bg);font:13px var(--mbu-font);color:var(--mbu-text)}.mbu-logemb .mbu-logpop-h{cursor:default;padding:7px 10px}.mbu-logemb .mbu-logpop-h>.mbu-log-q{flex-basis:160px;margin-left:0}.mbu-logemb .mbu-logpop-h>.mbu-log-ses{flex-basis:240px}.mbu-logpop-h{flex-wrap:nowrap}.mbu-logpop-h>*{flex-shrink:0;white-space:nowrap}.mbu-logpop-h>.mbu-log-q{flex-shrink:1;min-width:60px}.mbu-logpop-h>.mbu-log-ses{flex-shrink:1;min-width:90px}.mbu-logpop-h>.mbu-logpop-sp{flex:1 1 0;min-width:0}.mbu-logpop .mbu-log-ses{flex:0 1 260px;min-width:120px;max-width:100%}.mbu-logpop-hclear:disabled{opacity:.5;cursor:default}.mbu-log-dbg{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--mbu-text);cursor:pointer;white-space:nowrap}.mbu-log-dbg input{margin:0}#mbu-logpop.min .mbu-log-dbg{display:none}.mbu-log-past .mbu-logpop-clear{display:none}#mbu-logpop.min .mbu-log-ses,#mbu-logpop.min .mbu-logpop-hclear{display:none}@media (max-width:600px){#mbu-logpop,#mbu-logpop.full{top:0!important;left:0!important;right:0!important;bottom:0!important;width:auto!important;height:auto!important;max-height:none;transform:none!important;border-radius:0;border:0}#mbu-logpop .mbu-logpop-full,#mbu-logpop .mbu-logpop-min,#mbu-logpop .mbu-logpop-grip,.mbu-logpop-h>.mbu-logpop-sp{display:none}.mbu-logpop-h{flex-wrap:wrap;gap:8px;cursor:default}#mbu-logpop .mbu-logpop-h{position:relative;padding-right:52px}.mbu-logpop-h>.mbu-log-q,.mbu-logpop-h>.mbu-log-ses{order:5;flex:1 1 120px;margin-left:0;min-height:30px;box-sizing:border-box}.mbu-logpop-h>button{min-height:30px}#mbu-logpop .mbu-logpop-x{position:absolute;top:8px;right:10px;min-width:34px;min-height:30px;font-size:15px}}.mbu-logpop .mbu-log-q{flex:0 1 200px;min-width:80px;margin-left:6px;font:12px var(--mbu-font);padding:2px 8px;border:1px solid var(--mbu-border);border-radius:5px;cursor:text}#mbu-logpop.min .mbu-log-q{display:none}.mbu-logpop .mbu-log-li.mbu-log-nq{display:none}.mbu-log-list{flex:1 1 auto;overflow:auto;overscroll-behavior:contain;padding:9px 13px;display:flex;flex-direction:column;gap:3px}.mbu-log-li{display:flex;gap:9px;white-space:pre-wrap;word-break:break-word}.mbu-log-pre .mbu-log-m{white-space:pre;font:12px/1.35 ui-monospace,Consolas,monospace;word-break:normal}.mbu-log-t{color:var(--mbu-text-weak);flex:0 0 auto;font-variant-numeric:tabular-nums}.mbu-log-c{color:var(--mbu-text-weak);flex:0 0 auto}.mbu-log-list:not(.mbu-log-cats) .mbu-log-c{display:none}.mbu-log-list.mbu-log-cats{display:grid;grid-template-columns:auto auto minmax(0,1fr);gap:3px 9px;align-content:start}.mbu-log-cats .mbu-log-li{display:contents}.mbu-log-cats .mbu-log-empty{grid-column:1/-1}.mbu-log-f{display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px;padding:5px 13px;border-bottom:1px solid var(--mbu-border-soft);font-size:11px}.mbu-log-f[hidden]{display:none}.mbu-log-fg{display:contents}.mbu-log-fs{width:1px;height:12px;background:var(--mbu-border);margin:0 6px}@media (max-width:600px){.mbu-log-f{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}.mbu-log-f .mbu-log-fb,.mbu-log-fs{flex-shrink:0;white-space:nowrap}.mbu-log-list.mbu-log-cats{grid-template-columns:auto minmax(0,1fr);row-gap:0}.mbu-log-cats .mbu-log-m{grid-column:1/-1;margin-bottom:5px}.mbu-log-list:not(.mbu-log-cats) .mbu-log-li{flex-wrap:wrap;gap:0 9px}.mbu-log-list:not(.mbu-log-cats) .mbu-log-m{flex-basis:100%}}.mbu-logpop .mbu-log-fb{width:auto;font:inherit;color:var(--mbu-text-weak);background:none;border:1px solid transparent;border-radius:5px;padding:0 6px;line-height:1.6;cursor:pointer}.mbu-logpop .mbu-log-fb:hover{color:var(--mbu-text);border-color:var(--mbu-border)}.mbu-logpop .mbu-log-fb.on{color:var(--mbu-accent-text);background:var(--mbu-accent-soft);border-color:var(--mbu-border)}.mbu-logpop .mbu-log-fb[data-sev=error]{color:var(--mbu-error)}.mbu-logpop .mbu-log-fb[data-sev=warn]{color:var(--mbu-warn)}.mbu-logpop .mbu-log-fb[data-sev=info]{color:var(--mbu-text-dim)}.mbu-logpop .mbu-log-fb[data-sev].on{background:var(--mbu-bg-hover);border-color:currentColor;font-weight:600}.mbu-logpop .mbu-log-fb[data-cat]{border-color:var(--mbu-border-soft);background:var(--mbu-bg-raised);border-radius:999px;padding:0 8px}.mbu-logpop .mbu-log-fb[data-cat].on{color:var(--mbu-accent-text);background:var(--mbu-accent-soft);border-color:var(--mbu-accent)}.mbu-log-m{flex:1 1 auto;color:var(--mbu-text-dim)}.mbu-logpop .mbu-log-m a{color:var(--mbu-accent-text)}.mbu-log-ok .mbu-log-m{color:var(--mbu-ok)}.mbu-log-warn .mbu-log-m{color:var(--mbu-warn)}.mbu-log-error .mbu-log-m{color:var(--mbu-error)}.mbu-log-debug>*{opacity:.85}.mbu-log-debug .mbu-log-m{color:var(--mbu-text-weak)}.mbu-log-empty{color:var(--mbu-text-weak)}.mbu-ov{position:fixed;inset:0;z-index:var(--mbu-z-modal);background:rgba(15,12,28,.45);display:flex;align-items:center;justify-content:center;padding:24px}.mbu-ov-panel{background:var(--mbu-bg);color:var(--mbu-text);border-radius:var(--mbu-radius-lg);box-shadow:var(--mbu-shadow-lg);max-width:94vw;max-height:88vh;display:flex;flex-direction:column;overflow:hidden}.mbu-ov-h{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--mbu-border-soft);font-weight:700}.mbu-ov-h .mbu-ov-title{flex:1 1 auto;min-width:0}.mbu-ov-x{flex:0 0 auto;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;font-size:15px;line-height:1;cursor:pointer;color:var(--mbu-text-dim);background:none;border:none;border-radius:var(--mbu-radius)}.mbu-ov-x:hover{background:var(--mbu-bg-hover);color:var(--mbu-text)}.mbu-ov-body{flex:1 1 auto;overflow:auto;scrollbar-gutter:stable;padding:14px 16px}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu),:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) :where(*){scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) ::placeholder{color:var(--mbu-text-weak);opacity:1;font-style:italic}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu){color:var(--mbu-text)}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) :is(table,td,th,div,span,label)[style*=background]{color:var(--mbu-text)}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) input:not(:where([type=checkbox],[type=radio],[type=range],[type=color],[type=file])),:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) textarea,:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) select{background:var(--mbu-bg-sunken);color:var(--mbu-text);border-color:var(--mbu-border)}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) input:focus-visible,:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) textarea:focus-visible,:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) select:focus-visible{outline:2px solid var(--mbu-accent);outline-offset:1px}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) :where(input[type=checkbox],input[type=radio],input[type=range]){accent-color:var(--mbu-accent)}:root[data-mbu-theme=dark] :where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu){color-scheme:dark;--invert-value:none;--invert:none}:where(.mbu-ov,.mbu-ui,#mbu-logpop,.mbu-logemb,.discogs-bar,.discogs-review-panel-li,#as-root,#as-setup,.as-pop,#as-switch-wrap,#ii-btn,.fs-launch,#tc-bar,#tc-nav-bar,#tc-settings,#tc-anno-wrap,.tc-panel,.tc-toolcfg,.tc-acpop,.tc-recpop,.tc-lppop,.tc-tpppop,.tc-tpp-mpop,.tc-anno-help-pop,.tc-mirror,.tc-addrow,.tc-medopts,.tc-tools,#tc-recwrap,#tc-ri-toolbar,.tc-fmt-flat,.gt-toolbar,.gt-cons,.gt-menu,.gt-pop,.gt-cfg-pop,.gt-wm-pop,#ii-modal,#ii-sxpanel,#mb-pc-panel,#mb-provider-modal-card,.fs-cons,#fs-settings,.fs-overlay,.mmth-pop,.mmth-cfg,.mmth-side,.mmth-pinbar,.mmthf-pop,.mmthf-bar,#falcon-panel,#falcon-launcher,#falcon-item-popup,#falcon-add-page,.falcon-bar,.falcon-addmenu) button{background-color:var(--mbu-bg-raised);color:var(--mbu-text);border-color:var(--mbu-border)}.mbu-compact .mbu-bt{display:none}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input){-webkit-appearance:none;-moz-appearance:none;appearance:none;width:18px;height:18px;margin:0;border:none;border-radius:3px;cursor:pointer;background:transparent url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%20fill=%27%23888%27%3E%3Crect%20x=%271%27%20y=%273.5%27%20width=%2710%27%20height=%279%27%20rx=%271.5%27/%3E%3Cpath%20d=%27M11.5%207L15%204.8v6.4L11.5%209z%27/%3E%3C/svg%3E") center/13px no-repeat;opacity:.45;box-shadow:none;flex:0 0 auto;vertical-align:middle}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input):hover{opacity:1}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input):checked{opacity:1;background-color:var(--mbu-accent);background-image:url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%20fill=%27%23fff%27%3E%3Crect%20x=%271%27%20y=%273.5%27%20width=%2710%27%20height=%279%27%20rx=%271.5%27/%3E%3Cpath%20d=%27M11.5%207L15%204.8v6.4L11.5%209z%27/%3E%3C/svg%3E")}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input):focus-visible{outline:1px solid var(--mbu-accent);outline-offset:1px}:is(.mbu-video,body.tc-ri-on #external-links-editor tr.relationship-item .attribute-container input):disabled{cursor:default;opacity:.3}select.mbu-select:not(#mbu-0):not(#mbu-1){filter:none!important;-webkit-appearance:none;-moz-appearance:none;appearance:none;box-sizing:border-box;height:22px;max-width:100%;margin:0 2px;padding:0 26px 0 12px;border:1px solid var(--mbu-border);border-radius:20px;outline-offset:1px;background-color:transparent;background-image:linear-gradient(45deg,transparent 50%,var(--mbu-text-weak) 50%),linear-gradient(135deg,var(--mbu-text-weak) 50%,transparent 50%);background-position:calc(100% - 13px) 50%,calc(100% - 8px) 50%;background-size:5px 5px;background-repeat:no-repeat;color:var(--mbu-text);font:600 12px var(--mbu-font);line-height:20px;cursor:pointer;vertical-align:middle}select.mbu-select:not(#mbu-0):not(#mbu-1):hover{border-color:var(--mbu-accent)}select.mbu-select:not(#mbu-0):not(#mbu-1):disabled{opacity:.45;cursor:default;border-color:var(--mbu-border)}select.mbu-select:not(#mbu-0):not(#mbu-1) option{background:var(--mbu-bg);color:var(--mbu-text);font-weight:400}.mbu-step:not(#mbu-0):not(#mbu-1){display:inline-flex;align-items:center;box-sizing:border-box;height:22px;margin:0 2px;padding:0;border:1px solid var(--mbu-border);border-radius:20px;background:transparent;vertical-align:middle;white-space:nowrap;flex:0 0 auto}.mbu-step:not(#mbu-0):not(#mbu-1):hover,.mbu-step:not(#mbu-0):not(#mbu-1):focus-within{border-color:var(--mbu-accent)}.mbu-step:not(#mbu-0):not(#mbu-1)>button{all:unset;box-sizing:border-box;width:20px;height:20px;text-align:center;font:600 13px/20px var(--mbu-font);color:var(--mbu-text-weak);cursor:pointer;user-select:none}.mbu-step:not(#mbu-0):not(#mbu-1)>button:hover{color:var(--mbu-accent)}.mbu-step:not(#mbu-0):not(#mbu-1)>input{all:unset;box-sizing:content-box;min-width:2ch;height:20px;padding:0 1px;font:600 12px/20px var(--mbu-font);color:var(--mbu-text);text-align:center;-moz-appearance:textfield;appearance:textfield;cursor:text}.mbu-step:not(#mbu-0):not(#mbu-1)>input::-webkit-inner-spin-button,.mbu-step:not(#mbu-0):not(#mbu-1)>input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.mbu-step:not(#mbu-0):not(#mbu-1):has(>input:disabled){opacity:.45;border-color:var(--mbu-border)}.mbu-step:not(#mbu-0):not(#mbu-1):has(>input:disabled)>button{cursor:default;color:var(--mbu-text-weak)}';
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
  function mbuDock() {
      var root = document.documentElement, eh = root.hasAttribute('data-mbu-dock');
      var on = eh || root.hasAttribute('data-mbu-st');
      var btn = document.getElementById('mbu-dock');
      var els = Array.prototype.slice.call(document.querySelectorAll('[data-mb-corner="br"]'))
          .filter(function (el) { return el.id !== 'mbu-dock' && el.dataset.mbCornerDock !== 'no'; });
      if (!document.getElementById('mbu-dock-css')) {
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
          root.appendChild(css);
      }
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
      var ID_RE = /^\d{14}-\d+$/, sid = '', kept = false, sname = '', savedName = '', seq = 0, pTimer = 0, lastSaved = '';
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
              if (sname && savedName !== sname) { store.set(hp + sid + ':name', sname); savedName = sname; }
          } catch (e) { /* not stored */ }
      }
      var persist = function () { if (H && kept && !pTimer) pTimer = setTimeout(flush, 100); };
      function keepNow() {
          if (!H || !sid || kept) return;
          kept = true;
          // H.auto (#890): a kept session the script didn't name is named after the page
          if (H.auto && !sname) { try { var t = String(document.title || '').split(' - MusicBrainz')[0].trim(); if (t) sname = t; } catch (e) { /* no title */ } }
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
          sid = newId(); kept = false; sname = ''; savedName = ''; lastSaved = '';
          reset();
      }
      function resume(id) {
          var entries = loadSession(id);
          if (!entries) return false;
          flush();
          reset();
          sid = id; kept = true; sname = savedName = store.get(hp + id + ':name') || '';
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
          var setFull = function (f) {
              pop.classList.toggle('full', f);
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
          name: function (text) { if (H && text && !sname) { sname = String(text); if (kept) store.set(hp + sid + ':name', sname); } },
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
          if (opts.ignore && e.target.closest && e.target.closest(opts.ignore)) return;
          finish();
          // swallow the click this mousedown will produce, once
          var eat = function (ev) { ev.stopPropagation(); ev.preventDefault(); document.removeEventListener('click', eat, true); };
          document.addEventListener('click', eat, true);
          setTimeout(function () { document.removeEventListener('click', eat, true); }, 400);
      };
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
          try { close(); } catch (err) { /* a throwing closer must not leave listeners behind */ }
      }
      document.addEventListener('mousedown', onDown, true);
      document.addEventListener('keydown', onKey, true);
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
      var r = a.getBoundingClientRect();
      if (!r.width && !r.height && a.firstElementChild) r = a.firstElementChild.getBoundingClientRect();
      t.style.left = '0px'; t.style.top = '0px';
      var w = t.offsetWidth, h = t.offsetHeight, vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight, gap = 8, m = 6;
      t.classList.remove('mbu-tip-l', 'mbu-tip-r');
      // beside it, for an element whose own popup opens above or below (a volume slider): the other side when one has no room, else above or below
      if (place === 'left' || place === 'right') {
          var fitL = r.left - gap - w >= m, fitR = r.right + gap + w <= vw - m;
          var side = place === 'left' ? (fitL ? 'l' : fitR ? 'r' : '') : (fitR ? 'r' : fitL ? 'l' : '');
          if (side) {
              var cy = r.top + r.height / 2, y = Math.max(m, Math.min(vh - h - m, Math.round(cy - h / 2)));
              t.style.left = Math.round(side === 'l' ? r.left - gap - w : r.right + gap) + 'px';
              t.style.top = y + 'px';
              t.style.setProperty('--mbu-tip-ay', Math.max(12, Math.min(h - 12, Math.round(cy - y))) + 'px');
              t.classList.remove('mbu-tip-up');
              t.classList.add('mbu-tip-' + side);
              return;
          }
      }
      var below = place !== 'above';
      if (below && r.bottom + gap + h > vh - m && r.top - gap - h >= m) below = false;
      else if (!below && r.top - gap - h < m && r.bottom + gap + h <= vh - m) below = true;
      var top = below ? r.bottom + gap : r.top - gap - h;
      // a wide element (a row, a long field): the arrow points where the pointer is
      var cx = r.left + r.width / 2;
      if (r.width > 220 && _mbuTip.mx >= r.left && _mbuTip.mx <= r.right) cx = _mbuTip.mx;
      var left = Math.max(m, Math.min(vw - w - m, Math.round(cx - w / 2)));
      t.style.left = left + 'px';
      t.style.top = Math.max(m, Math.round(top)) + 'px';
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

  const css = MBU_TOKENS + MBU_UI_CSS + `
  /* --as-acc / --as-warn are kept as aliases so the ~34 call sites that already
     used them don't all have to churn; both now resolve through the shared set.
     Note --as-warn was never a warning colour — it is the destructive red, which
     is precisely the drift #562 is about, so it points at --mbu-error. */
  :root{ --as-tile:${SETTINGS.tile}px; --as-acc:var(--mbu-accent); --as-warn:var(--mbu-error); }
  /* the sticky toolbar grows a line when a selection adds the bulk-action buttons;
     scroll-anchoring would then nudge the page on every right-click select. Disable
     anchoring so the scrollbar stays put (Art Station owns this page's scroll). */
  html{overflow-anchor:none}
  /* a release group's gallery fills in the size lines of hundreds of cards, above the view too (a line can wrap):
     anchoring keeps the view still while they grow */
  html[data-as-grp]{overflow-anchor:auto}
  #as-root{font:14px/1.4 var(--mbu-font);color:var(--mbu-text);margin:0 0 18px}
  .as-ia{margin:0 0 8px;padding:9px 13px;border-radius:8px;font-size:13px;line-height:1.45;border:1px solid}
  .as-ia-warn{background:var(--mbu-warn-bg);border-color:var(--mbu-warn-border);color:var(--mbu-warn)}
  .as-ia-dark{background:var(--mbu-error-bg);border-color:var(--mbu-error-border);color:var(--mbu-error);font-weight:600}
  .as-darkened .as-add,.as-darkened .as-mh,.as-darkened .as-src,.as-darkened .as-commit,.as-darkened .as-tbtn,.as-darkened .as-bk-rm{opacity:.4;pointer-events:none}
  .as-bar{position:sticky;top:0;z-index:var(--mbu-z-panel);display:flex;align-items:center;gap:8px 11px;padding:8px 12px;background:var(--mbu-bg);border:1px solid var(--mbu-border-soft);border-radius:9px;box-shadow:var(--mbu-shadow);flex-wrap:wrap;margin-bottom:6px}
  .as-bar>*{flex:0 0 auto}
  /* "Original" (Apollo-style switch): hide the whole Art Station UI, MB's native page shows through */
  #as-root.as-orig{display:none}
  /* #784: in Mission Control's card, the gallery alone: MusicBrainz's page around it, the corner launcher and Enter edit go */
  html.as-embed,html.as-embed body{margin:0!important;padding:0!important;min-width:0!important;background:var(--mbu-bg)!important}
  /* only the page clips, not the body: the type pills hang below the last row of cards by a transform, outside the body's box */
  html.as-embed{overflow:hidden!important}html.as-embed body{overflow:visible!important}
  html.as-embed .as-embed-hide,html.as-embed #as-switch,html.as-embed #as-switch-wrap,html.as-embed #as-root .as-commit{display:none!important}
  html.as-embed .as-embed-keep{display:block!important;margin:0!important;padding:0!important;float:none!important;width:auto!important;min-width:0!important;max-width:none!important;border:0!important;box-shadow:none!important}
  html.as-embed #as-root{margin:0!important;padding:6px 10px 8px}
  html.as-embed .as-bar{position:static}
  :is(.as-sec-more,.as-sec-more+.as-sec-hint)+.as-grid .as-card.del,:is(.as-sec-more,.as-sec-more+.as-sec-hint)+.as-dlist .as-drow.del{opacity:1}
  :is(.as-sec-more,.as-sec-more+.as-sec-hint)+.as-grid .as-card.del .as-thumb img{filter:none}
  :is(.as-sec-more,.as-sec-more+.as-sec-hint)+.as-grid .as-card .as-undo{opacity:0}:is(.as-sec-more,.as-sec-more+.as-sec-hint)+.as-grid .as-card:hover .as-undo,:is(.as-sec-more,.as-sec-more+.as-sec-hint)+.as-grid .as-undo:focus-visible{opacity:1}
  .as-mcdup{position:absolute;left:34px;bottom:6px;max-width:calc(100% - 68px);font:600 10px var(--mbu-font);color:var(--mbu-warn);background:var(--mbu-bg);border:1px solid var(--mbu-warn-border);border-radius:4px;padding:0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:4}
  /* #695: a round icon like every other corner launcher (Falcon, Fusion); in colour while Art Station shows, monochrome while off */
  #as-switch{position:fixed;bottom:14px;right:14px;z-index:var(--mbu-z-pop);width:40px;height:40px;border-radius:50%;border:none;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;background:transparent;box-shadow:none;opacity:.85;transition:background .15s,transform .1s,opacity .15s}
  #as-switch:hover{opacity:1;transform:scale(1.08)}
  #as-switch.on{opacity:1}
  #as-switch:not(.on) img{filter:grayscale(1);opacity:.55}
  #as-switch img{width:34px;height:34px;display:block;pointer-events:none}
  #as-setup{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2147483001;width:max-content;min-width:320px;max-width:92vw;max-height:88vh;overflow:auto;background:var(--mbu-bg);border:1px solid var(--mbu-accent);border-radius:var(--mbu-radius-lg);box-shadow:0 8px 28px rgba(40,20,80,.32);font:13px Arial;color:var(--mbu-text)}   /* above the corner launchers (2147483000), like Fusion's settings: Falcon's icon showed through */
  #as-setup>.mbu-cfg-h{margin:0;padding:10px 12px 9px}   /* the panel has no padding of its own, so the shared header needs it */
  /* #283 activity-log popup */
  /* floating, movable, NON-modal window (no backdrop) */
  .as-setup-x{border:none;background:none;color:var(--mbu-text-weak);font-size:14px;cursor:pointer;padding:0 2px}
  .as-setup-x:hover{color:var(--mbu-text-dim)}
  .as-setup-body{padding:11px 12px;display:flex;flex-direction:column;gap:11px}   /* #262 a bit more breathing room between options */
  .as-setup-info{margin:0 0 10px;color:var(--mbu-text-dim);font-size:12px;line-height:1.45}
  .as-setup-opt{display:flex;gap:8px;align-items:center;cursor:pointer;white-space:nowrap;line-height:1.4}
  .as-setup-opt input{margin:0}
  .as-setup-optlbl{display:inline-flex;gap:8px;align-items:center;cursor:pointer}   /* #262 label wraps only checkbox+text so the mode select stays independent */
  .as-setup-num{cursor:default}   /* #560 a number box, not a clickable checkbox row */
  .as-ctl{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--mbu-text-dim);white-space:nowrap}
  .as-size{display:inline-flex;border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);overflow:hidden;flex:none}
  .as-size button{display:flex;align-items:center;background:var(--mbu-bg);color:var(--mbu-text-dim);border:0;border-right:1px solid var(--mbu-border);padding:5px 8px;cursor:pointer}
  .as-size button:last-child{border-right:0}
  .as-size button:hover{color:var(--mbu-text)}
  .as-size button.on{background:var(--as-acc);color:#fff}
  #as-root select,.as-btn{font-size:13px;font-family:inherit;border:1px solid var(--mbu-border);background:var(--mbu-bg);border-radius:var(--mbu-radius);padding:4px 9px;color:var(--mbu-text);cursor:pointer;white-space:nowrap}
  .as-btn{display:inline-flex;align-items:center;gap:5px}
  /* #234: compact toolbar — hide button labels (keep icons + tooltips) when it would otherwise wrap */
  
  /* #493: :not(:disabled) — a disabled .as-commit (white text, unconditional) hovered with
     the plain rule below got a pale lavender background under its own white text, unreadable */
  .as-btn:hover:not(:disabled){background:var(--mbu-bg-raised)}
  /* accent (white-on-purple) buttons must darken on hover, not lighten — else the white text vanishes */
  .as-commit:hover:not(:disabled),.as-pop-apply:hover:not(:disabled),.as-cm-go:hover:not(:disabled){background:var(--mbu-accent-hover);color:var(--mbu-text-on-accent);border-color:var(--mbu-accent-hover)}
  /* #275: the Repeat (failed) button is red to signal the error state */
  .as-cm-go.as-cm-repeat{background:#d9463f;border-color:var(--mbu-error);color:var(--mbu-text-on-accent)}
  .as-cm-go.as-cm-repeat:hover:not(:disabled){background:#c43c36;border-color:var(--mbu-error)}
  .as-add{font-weight:600;color:var(--mbu-accent-text)}
  .as-mh{padding:3px 7px}
  .as-mh-ic{display:block;background:#80a32b;padding:2px;border-radius:5px;width:14px;height:14px}   /* green chip so the white MH icon shows; sized so it doesn't out-tall the text buttons */
  .as-asback{font-weight:700;color:var(--mbu-accent-text);background:var(--mbu-bg-hover);border-color:var(--mbu-accent)}
  .as-dl{border-color:var(--mbu-border);color:var(--mbu-ok)}
  .as-sp{flex:1 1 auto}
  .as-commit{margin-left:auto}   /* push Enter edit to the far right of the toolbar */
  .as-staged{font-size:12px;color:var(--mbu-warn);background:var(--mbu-warn-bg);border-color:var(--mbu-warn);white-space:nowrap}
  .as-staged:hover{background:var(--mbu-warn-bg)}
  .as-op{padding:4px 8px;border-radius:5px;font-size:12.5px;color:var(--mbu-text);white-space:nowrap}
  .as-op:hover{background:var(--mbu-bg-hover)}
  .as-staged-pop{min-width:230px;max-width:420px}
  .as-dropzone{border:2px dashed var(--mbu-accent);border-radius:11px;background:var(--mbu-bg-raised);padding:24px;text-align:center;cursor:pointer;margin-bottom:12px;transition:.1s}
  .as-dropzone.over{background:var(--mbu-accent-soft);border-color:var(--as-acc)}
  .as-dz-in{font-weight:600;font-size:15px;color:var(--mbu-accent-text);display:flex;flex-direction:column;gap:4px}
  .as-dz-in span{font-weight:400;font-size:12px;color:var(--mbu-accent-text)}
  .as-commit{background:var(--as-acc);color:var(--mbu-text-on-accent);border-color:var(--as-acc);font-weight:600}
  .as-commit:disabled{opacity:.45;cursor:default}
  .as-sec{margin:14px 0 4px;display:flex;align-items:center;gap:8px}
  #as-root .as-more-all{padding:2px 9px;font-size:12px}
  .as-sec h3{margin:0;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--mbu-accent-text)}
  .as-sec-del h3{color:var(--as-warn)}
  .as-sec-hint{margin:-2px 0 6px;font-size:12px;color:var(--mbu-text-weak)}
  .as-cnt{font-size:12px;color:var(--mbu-accent-text)}
  .as-line{flex:1;height:1px;background:var(--mbu-bg-hover)}
  .as-grid{display:flex;flex-wrap:wrap;gap:24px 14px}
  /* #238 Detailed view: list rows — image + id on the left, all types & full comment on the right */
  .as-dlist{display:flex;flex-direction:column;gap:10px;container-type:inline-size}
  .as-drow{display:flex;gap:16px;align-items:flex-start;border:1px solid var(--mbu-border-soft);border-radius:9px;padding:10px 12px;background:var(--mbu-bg);position:relative}
  .as-drow.new{background:repeating-linear-gradient(45deg,var(--mbu-ok-bg),var(--mbu-ok-bg) 11px,var(--mbu-bg-sunken) 11px,var(--mbu-bg-sunken) 22px);border-color:var(--mbu-ok-border);border-style:dashed}
  .as-drow.pending{background:var(--mbu-warn-bg);border-color:var(--mbu-warn)}
  .as-drow.sel{outline:2px solid var(--as-acc);outline-offset:-1px;background:var(--mbu-bg-raised);box-shadow:inset 4px 0 0 var(--as-acc)}
  .as-dsel{flex:0 0 auto;width:18px;height:18px;margin:4px 2px 0 2px;accent-color:var(--as-acc);cursor:pointer}
  .as-dleft{flex:0 0 auto;width:128px;text-align:center}
  .as-dthumb{position:relative;width:128px;height:128px;border-radius:7px;overflow:hidden;background:var(--mbu-bg-sunken);cursor:zoom-in;display:block}
  .as-dthumb img{width:100%;height:100%;object-fit:contain;display:block}
  .as-dthumb.na img{display:none}
  .as-dthumb.na::after{content:'not on CAA yet';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--mbu-accent-text);font-size:11px;font-weight:600;text-align:center;padding:0 8px}
  .as-dthumb.na.as-na-new::after{content:'preview unavailable'}
  .as-dcap{font-size:11px;font-weight:600;color:var(--mbu-accent-text);margin-top:5px;white-space:nowrap}
  .as-did{font-size:11px;color:var(--mbu-accent-text);font-variant-numeric:tabular-nums;word-break:break-all;line-height:1.3;margin-top:1px}
  .as-dmeta{flex:1 1 auto;min-width:0}
  .as-dlbl{font-weight:700;color:var(--mbu-accent-text);font-size:12px;margin:0 0 4px}
  /* a marked-for-removal detail row: greyed image + a "keep" (undo) button, no editing */
  .as-drow.del{opacity:.75;background:var(--mbu-bg-raised);border-color:var(--mbu-error)}
  .as-drow.del .as-dthumb img{filter:grayscale(1) brightness(.85)}
  .as-dsel-x{flex:0 0 auto;width:18px;text-align:center;color:var(--mbu-error);font-weight:700;margin-top:2px}
  .as-dmeta-del{display:flex;align-items:center;justify-content:space-between;gap:12px}
  .as-ddel-lbl{color:var(--mbu-error);font-size:13px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .as-dtypes{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:3px 12px;margin:0 0 10px}
  .as-dtypes label{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--mbu-text);cursor:pointer}
  .as-dtypes input{accent-color:var(--as-acc)}
  .as-dcmt{width:100%;box-sizing:border-box;font-size:13px;font-family:inherit;border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);padding:6px 9px;background:var(--mbu-bg-raised);color:var(--mbu-text)}
  .as-dcmt:focus{outline:2px solid var(--as-acc);outline-offset:-1px;background:var(--mbu-bg)}
  /* a narrow list (a phone): the types go under the image, two or three to a line, not one long column beside it */
  @container (max-width: 460px) {
    .as-drow{flex-wrap:wrap;gap:8px 12px;padding:10px}
    .as-drow>.as-dmeta{flex:1 1 100%}
    .as-drow>.as-dmeta-del{flex-wrap:wrap}
    .as-dtypes{grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:2px 10px}
    .as-dtypes label{min-height:28px}
  }
  /* compact group rows: label column + cards beside it */
  .as-grow{display:flex;align-items:flex-start;gap:16px;padding:12px 0;border-top:1px solid var(--mbu-accent)}
  .as-grow:first-of-type{border-top:none}
  .as-glabel{flex:0 0 104px;position:sticky;top:58px;padding-top:2px}
  .as-gl-name{display:block;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--mbu-accent-text);word-break:break-word}
  .as-gl-cnt{font-size:11px;color:var(--mbu-accent-text)}
  .as-grow .as-grid{flex:1}
  .as-card{width:var(--as-tile);display:flex;flex-direction:column;background:var(--mbu-bg);border:1px solid var(--mbu-border-soft);border-radius:9px;overflow:visible;position:relative;transition:.1s}
  .as-card[draggable=true]{cursor:grab}
  .as-card:hover{box-shadow:0 3px 12px rgba(60,40,110,.15);border-color:var(--mbu-accent)}
  .as-card.as-dragging{opacity:.4}
  .as-card.as-drop{outline:2px dashed var(--as-acc);outline-offset:-2px}
  .as-card.del .as-thumb img{filter:grayscale(1) brightness(.82)}
  .as-card.del{opacity:.7}
  .as-sec-new h3{color:var(--mbu-ok)}
  .as-card.new{background:repeating-linear-gradient(45deg,var(--mbu-ok-bg),var(--mbu-ok-bg) 11px,var(--mbu-bg-sunken) 11px,var(--mbu-bg-sunken) 22px);border-color:var(--mbu-ok-border);border-style:dashed}
  .as-card.pending{background:var(--mbu-warn-bg);border-color:var(--mbu-warn)}
  .as-card.as-sourcing{border-style:dashed}
  .as-srcing-thumb{width:100%;aspect-ratio:1;border-radius:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:11px;color:var(--mbu-ok)}
  .as-spinner{width:30px;height:30px;border:3px solid var(--mbu-ok-bg);border-top-color:var(--mbu-ok);border-radius:50%;animation:as-spin .8s linear infinite}
  @keyframes as-spin{to{transform:rotate(360deg)}}
  .as-loading{display:flex;align-items:center;justify-content:center;gap:12px;padding:48px 0;color:var(--mbu-text-dim);font:600 13px Arial}
  .as-srcing-lbl{font:600 12px Arial;color:var(--mbu-ok)}
  .as-upprog{position:absolute;left:0;right:0;bottom:0;z-index:6;display:flex;flex-direction:column;gap:5px;padding:7px 9px 8px;background:var(--mbu-bg);border-top:1px solid var(--mbu-border-soft);pointer-events:none}
  .as-upprog-lbl{font:600 12px Arial;color:var(--mbu-accent-text)}
  .as-upprog-bar{display:block;height:4px;border-radius:2px;background:var(--mbu-bg-sunken);overflow:hidden}
  .as-upprog-bar i{display:block;height:100%;background:var(--mbu-accent);transition:width .2s}
  .as-btn.as-up.on{border-color:var(--mbu-accent);color:var(--mbu-accent-text)}
  .as-pdfban{position:absolute;right:6px;top:6px;z-index:4;background:#7a3a8f;color:var(--mbu-text-on-accent);font:700 10px/1 Arial;letter-spacing:.5px;padding:3px 7px;border-radius:var(--mbu-radius);box-shadow:0 1px 3px rgba(0,0,0,.25);pointer-events:none}
  .as-newban{position:absolute;top:8px;right:-26px;transform:rotate(45deg);background:#1f9d6b;color:var(--mbu-text-on-accent);font:700 10px Arial;letter-spacing:1px;padding:2px 26px;z-index:5;box-shadow:0 1px 3px rgba(0,0,0,.3);pointer-events:none}
  /* #249 provider favicon chip, bottom-left of a newly-sourced cover */
  .as-prov{position:absolute;left:8px;bottom:8px;z-index:5;width:28px;height:28px;background:none;opacity:.9;filter:drop-shadow(0 0 1px #111) drop-shadow(0 0 1px #111);transition:opacity .15s,transform .15s;display:flex;align-items:center;justify-content:center;overflow:visible;cursor:copy}
  .as-prov img{width:26px;height:26px;display:block;object-fit:contain;border-radius:4px;filter:drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff)}.as-prov:hover{opacity:1;transform:scale(1.1)}
  .as-lb-prov{display:inline-flex;align-items:center;gap:7px;color:#eee;cursor:copy}
  .as-lb-prov img{width:26px;height:26px;border-radius:4px;object-fit:contain}
  .as-dthumb .as-prov{left:5px;bottom:5px;width:22px;height:22px}
  .as-dthumb .as-prov img{width:20px;height:20px}
  /* majkinetor, again: "it still happens that borders are junky", "mostly visible
     on smaller sizes". The selection ring was fixed earlier (c5cf0aed) but the
     base geometry never was: the card is border-radius 9px over a 1px border, so
     the INSIDE of that border curves at 9 − 1 = 8px, while this sat in it at 9px.
     A corner rounded harder than the hole it sits in leaves a sliver of card
     background showing at each top corner — a fixed ~1px, so the smaller the
     tile the larger a share of the corner it is, which is exactly where he sees
     it. Concentric radii: inner = outer − border width. */
  .as-thumb{position:relative;display:block;width:100%;aspect-ratio:1;background:var(--mbu-bg-sunken);cursor:zoom-in;border-radius:8px 8px 0 0;overflow:hidden}
  .as-thumb img{width:100%;height:100%;object-fit:contain;display:block}
  .as-thumb.na{display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--mbu-bg),var(--mbu-bg-raised))}
  .as-thumb.na img{display:none}
  .as-thumb.na::after{content:'Not on the Cover Art Archive yet';text-align:center;color:var(--mbu-accent-text);font-size:12px;font-weight:600;line-height:1.45;padding:0 16px}
  .as-thumb.na.as-na-new::after{content:'Preview unavailable — the image couldn’t be decoded'}   /* #250 a staged blob that won't render (no CAA fallback) */
  /* #592 follow-up (majkinetor: "still happens", at small tile sizes). This was
     'flex-wrap:nowrap;white-space:nowrap' to stop the two halves wrapping to a
     second line — but that only moved the problem: on a small tile "329Kb
     1245 × 1121" is wider than the card, so instead of wrapping it ran PAST the
     right border and under the next card, which is the border looking broken.
     Measured at --as-tile:120px: .as-dim overflowed the card's inner edge by
     11.7px (scrollWidth 132 vs clientWidth 120); at 175px it fitted, which is
     why it only showed on smaller sizes.
     So: the two spans may wrap between themselves again — which is what
     dimHtml's separate spans were always for — while each stays unbroken
     internally, so a resolution never splits mid-value. The grid row is
     align-items:stretch, so a card that grows a line lifts its whole row
     instead of being clipped. */
  .as-dim{font-size:12px;font-weight:600;color:var(--mbu-accent-text);flex:0 1 auto;min-width:0;margin-left:auto;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0 7px}
  .as-dim-sz,.as-dim-px{white-space:nowrap}
  .as-dim-up{color:var(--mbu-warn)}
  .as-tbtn{position:absolute;top:6px;right:6px;border:none;border-radius:var(--mbu-radius);background:rgba(255,255,255,.92);cursor:pointer;font-size:14px;line-height:1;padding:4px 7px;color:var(--mbu-text-dim);box-shadow:0 1px 3px rgba(0,0,0,.2);opacity:0;transition:.1s}
  .as-card:hover .as-tbtn{opacity:1}
  /* the NEW ribbon owns the top-right corner: what else sits there moves left of it, above it */
  .as-tbtn,.as-pdfban{z-index:6}
  .as-card.new .as-tbtn,.as-card.new .as-pdfban,.as-dthumb .as-newban~.as-pdfban{right:44px}
  /* #787 marked for removal: in its place, grey on red, a REMOVE ribbon and its type struck through; a removal open
     for votes: a red dashed border and a chip linking to the edit */
  .as-card.rm,.as-drow.rm{background:color-mix(in srgb,var(--mbu-bg) 75%,var(--mbu-error));border-color:var(--mbu-error-border);opacity:1}
  .as-card.rm .as-thumb img,.as-drow.rm .as-dthumb img{filter:grayscale(1);opacity:.55}
  .as-card.rm .as-type,.as-drow.rm .as-ddel-lbl{text-decoration:line-through;color:var(--mbu-error);border-color:var(--mbu-error-border)}
  .as-drow.rm .as-dthumb .as-newban~.as-pdfban{right:44px}
  .as-card.rm .as-undo{right:auto;left:6px}   /* ↺ keep where ✓ only this sits, clear of the REMOVE ribbon */
  .as-rmone{top:auto;bottom:6px;width:26px;height:26px;padding:0;box-sizing:border-box;border-radius:50%;color:var(--mbu-error);border:1.5px solid var(--mbu-error);background:var(--mbu-bg);font:700 13px/1 var(--mbu-font);display:flex;align-items:center;justify-content:center}
  .as-card.new .as-rmone{right:6px}
  .as-rmone:hover{background:var(--mbu-error);color:var(--mbu-text-on-accent)}
  .as-rmban{background:var(--mbu-error);top:13px;right:-34px;padding:2px 30px;letter-spacing:.5px}   /* longer than NEW: further in, or the corner cuts its R */
  .as-card.rmopen{border:1.5px dashed var(--mbu-error);background:color-mix(in srgb,var(--mbu-bg) 75%,var(--mbu-error))}
  .as-card.rm .as-foot,.as-card.rmopen .as-foot{background:transparent}
  .as-rmopen{position:absolute;left:6px;bottom:6px;z-index:5;background:var(--mbu-bg);border:1.5px solid var(--mbu-error);font:700 11px var(--mbu-font);border-radius:4px;padding:1px 6px;text-decoration:none;white-space:nowrap;box-shadow:0 1px 3px rgba(0,0,0,.35)}
  /* MusicBrainz's a:visited (0,1,1) outranked the chip's colour once its edit was opened */
  /* a light chip with red text reads on any cover and in both themes; the id outranks MusicBrainz's and a theme's link colours */
  #as-root a.as-rmopen,#as-root a.as-rmopen:link,#as-root a.as-rmopen:visited,#as-root a.as-rmopen:hover,#as-lb a.as-rmopen,#as-lb a.as-rmopen:link,#as-lb a.as-rmopen:visited,#as-lb a.as-rmopen:hover{color:var(--mbu-error)!important}
  a.as-rmopen:hover{text-decoration:underline}
  .as-only{position:absolute;top:6px;left:6px;z-index:6;border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);background:color-mix(in srgb,var(--mbu-bg) 65%,transparent);color:var(--mbu-accent-text);cursor:pointer;font:600 12px/1 var(--mbu-font);padding:5px 8px;box-shadow:0 1px 3px rgba(0,0,0,.25);opacity:0;transition:opacity .1s}
  .as-card:hover .as-only,.as-only:focus-visible{opacity:1}
  .as-only:hover{background:var(--mbu-bg-hover);border-color:var(--mbu-accent)}
  .as-rm:hover{background:var(--as-warn);color:var(--mbu-text-on-accent)}
  .as-undo{opacity:1;background:var(--mbu-bg);color:var(--mbu-accent-text);font-size:12px;font-weight:600}
  /* #234: footer (mockup) — row 1: comment (left) · dimensions+size (right); row 2: centered type pill on a divider */
  /* majkinetor: "AS border still looks junky, especially with selection". This
     line separates the artwork from the footer, and it was drawn in the ACCENT at
     full strength — a saturated purple rule across every card, cutting through
     the orange of a pending one and competing with the selection ring it sits
     inside. A divider should read as a divider; --mbu-divider is the token for
     exactly that and follows the theme. */
  .as-foot{flex:1 0 auto;padding:5px 8px 0;display:flex;flex-direction:column;gap:6px;border-top:1px solid var(--mbu-divider)}
  .as-foot-row{display:flex;align-items:center;gap:6px;min-height:17px}
  .as-foot-cmt{flex:0 1 auto;min-width:0;display:flex;align-items:center;overflow:hidden}
  .as-foot-cmt.as-cmt-collapsed{display:none}
  .as-cmt-text{font-size:11px;font-family:inherit;color:var(--mbu-accent-deep-text);line-height:1.3;cursor:text;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
  .as-cmt-text:hover{color:var(--mbu-accent-text)}
  .as-foot-type{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:7px;transform:translateY(50%);position:relative;z-index:1}
  .as-card.sel .as-foot-type{padding-right:20px}
  .as-type{font-size:11px;font-weight:700;color:var(--mbu-accent-deep-text);background:var(--mbu-bg-sunken);border:1px solid var(--mbu-accent);border-radius:20px;padding:2px 13px;cursor:pointer;max-width:90%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .as-type:hover{background:var(--mbu-bg-hover)}
  .as-type-add{color:var(--mbu-accent-text);background:var(--mbu-bg);border-style:dashed;font-weight:600;opacity:.5}
  .as-card:hover .as-type-add{opacity:1}
  .as-cmt{font-size:11px;font-family:inherit;border:1px solid var(--mbu-border-soft);border-radius:var(--mbu-radius);padding:2px 6px;color:var(--mbu-text);background:var(--mbu-bg-raised);width:100%}
  .as-pencil{font-size:11px;font-family:inherit;border:1px dashed var(--mbu-accent);background:var(--mbu-bg);color:var(--mbu-accent-text);border-radius:var(--mbu-radius);padding:0 7px;cursor:pointer;opacity:0;transition:.1s}
  .as-card:hover .as-pencil{opacity:1}
  .as-pencil:hover{background:var(--mbu-bg-raised);color:var(--mbu-accent-text)}
  /* flat reverse-image-search magnifier — in the comment row, after the comment/pencil,
     revealed on card hover. The dim's nowrap (above) keeps the resolution from wrapping. */
  .as-fsearch{display:inline-flex;align-items:center;color:var(--mbu-accent-text);background:none;border:none;cursor:pointer;padding:0 2px;flex:none;line-height:0;opacity:0;transition:opacity .1s}
  .as-card:hover .as-fsearch{opacity:.85}
  .as-fsearch:hover{opacity:1;color:var(--mbu-accent-text)}
  .as-fai{display:inline-flex;align-items:center;color:var(--mbu-accent-text);background:none;border:none;cursor:pointer;padding:0 2px;flex:none;font-size:13px;line-height:1;opacity:0;transition:opacity .1s}
  .as-card:hover .as-fai{opacity:.85}
  .as-fai:hover{opacity:1}
  .as-ai-pop .as-ai-last{font-weight:600}
  .as-ai-pop .as-ai-ic{width:16px;height:16px;vertical-align:-3px;margin-right:8px;border-radius:3px}
  /* selection + keyboard cursor */
  /* Selection used to be a 3px outline at offset -1px sitting ON TOP of the
     card's own 1px border: two rounded edges of different radii, a hairline of
     the old border still showing through at the corners, and the ring biting
     into the artwork. A box-shadow spread is concentric with the border-radius
     by definition, so the ring is one clean rounded edge OUTSIDE the card rather
     than a second one drawn over it. The border simply takes the accent colour. */
  .as-card.sel{border-color:var(--as-acc);box-shadow:0 0 0 2px var(--as-acc),0 3px 14px rgba(95,62,192,.3)}
  .as-selmark{position:absolute;right:7px;bottom:7px;width:21px;height:21px;line-height:21px;text-align:center;background:var(--as-acc);color:var(--mbu-text-on-accent);border-radius:50%;font-size:12px;font-weight:700;box-shadow:0 1px 4px rgba(0,0,0,.35);z-index:6;display:none}
  .as-card.sel .as-selmark{display:block}
  .as-card.sel .as-cmt{padding-right:28px}
  .as-card.as-cursor{box-shadow:0 0 0 2px #2a6,0 3px 14px rgba(40,160,100,.28)}
  /* bulk bar */
  /* #234: center selection cluster in the main toolbar */
  .as-selbox{display:flex;align-items:center;gap:8px;flex:0 1 auto;justify-content:center}
  .as-selcnt{font-size:13px;font-weight:700;color:var(--mbu-accent-text);white-space:nowrap}
  .as-selcnt.none{font-weight:400;color:var(--mbu-accent-text)}
  .as-ic{font-size:14px;line-height:1;font-family:inherit;border:1px solid var(--mbu-border);background:var(--mbu-bg);border-radius:var(--mbu-radius);padding:3px 9px;color:var(--mbu-accent-deep-text);cursor:pointer}
  .as-ic:hover{background:var(--mbu-bg-raised)}
  .as-ic:disabled{opacity:.4;cursor:default}
  .as-selall{color:var(--mbu-ok)}
  .as-bk-rm{border-color:var(--mbu-error);color:var(--as-warn)}
  .as-view{font-weight:600}
  .as-selback,.as-selmore{display:none}
  .as-more-pop button{display:block;width:100%;text-align:left;border:0;background:none;color:inherit;font:inherit;padding:9px 10px;border-radius:5px;cursor:pointer}
  .as-more-pop button:hover{background:var(--mbu-bg-hover)}
  .as-dragwarn{font-size:13px;color:var(--mbu-warn);background:var(--mbu-warn-bg);border:1px solid var(--mbu-warn);border-radius:var(--mbu-radius);padding:3px 7px;line-height:1;cursor:help}
  .as-pop-note{color:var(--mbu-accent-text);font-size:11px}
  .as-pop{position:absolute;z-index:calc(var(--mbu-z-modal) + 1);background:var(--mbu-bg);border:1px solid var(--mbu-accent);border-radius:8px;box-shadow:0 6px 22px rgba(60,40,110,.22);padding:6px;min-width:150px;max-height:340px;overflow:auto;font-size:13px}   /* z above the lightbox (the modal layer, over a pinned dock window) so the type picker shows over it */
  .as-type-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
  .as-pop label{display:flex;align-items:center;gap:7px;padding:3px 6px;border-radius:5px;cursor:pointer}
  .as-pop label:hover{background:var(--mbu-bg-hover)}.as-pop input{accent-color:var(--as-acc)}
  .as-pop-h{font-weight:600;color:var(--mbu-accent-text);padding:3px 6px 6px;border-bottom:1px solid var(--mbu-divider);margin-bottom:4px}
  .as-pop-f{display:flex;gap:6px;padding:6px 4px 2px;border-top:1px solid var(--mbu-divider);margin-top:4px;position:sticky;bottom:0;background:var(--mbu-bg)}
  .as-pop-apply{background:var(--as-acc);color:var(--mbu-text-on-accent);border-color:var(--as-acc)}
  .as-cmt-pop{min-width:220px}
  .as-search-pop{display:flex;flex-direction:column;gap:2px;min-width:160px}
  .as-search-pop .as-search-eng{display:block;width:100%;text-align:left;border:1px solid transparent;background:none}   /* borderless until hover (transparent border keeps it from shifting) */
  .as-search-pop .as-search-eng:hover{border-color:var(--mbu-border)}
  .as-search-pop .as-pop-h{display:flex;align-items:baseline;justify-content:space-between;gap:14px}   /* title left, "Open all" right (#open-all-in-title) */
  .as-search-pop .as-search-all{flex:none;font-weight:600;font-size:13px;font-family:inherit;color:var(--mbu-accent-text);background:none;border:none;cursor:pointer;padding:0}
  .as-search-pop .as-search-all:hover{text-decoration:underline}
  .as-search-pop .as-search-foot{margin-top:6px;padding:7px 6px 2px;border-top:1px solid var(--mbu-divider);font-size:11px;line-height:1.45;color:var(--mbu-accent-text)}
  .as-search-pop .as-search-foot a{color:var(--mbu-accent-text);font-weight:600;text-decoration:none}
  .as-search-pop .as-search-foot a:hover{text-decoration:underline}
  /* grow to fit all providers when the screen allows; no horizontal bar, and hide the
     vertical scrollbar chrome (still wheel-scrollable on a very short screen) */
  .as-src-pop{min-width:min(340px,calc(100vw - 16px));max-width:calc(100vw - 16px);width:max-content;max-height:calc(100vh - 20px);overflow-x:hidden;scrollbar-width:none}
  .as-src-pop::-webkit-scrollbar{display:none}
  .as-src-prov{display:flex;flex-direction:column;gap:5px;margin:6px 0 2px}
  .as-src-custom{display:flex;flex-direction:column;gap:5px}   /* #250 stacked custom-provider buttons */
  .as-src-allwrap{display:flex;flex-direction:column;gap:5px}   /* #558 "Import all" moved out of .as-src-prov so it can span both lists */
  .as-src-custom:not(:empty){margin:6px 0 2px}
  .as-src-other{display:flex;flex-direction:column;gap:5px}
  .as-src-other:not(:empty){margin:6px 0 2px}
  .as-src-other .as-src-other-b{font-weight:400}
  .as-src-prov-b{justify-content:flex-start;font-weight:600;color:var(--mbu-accent-deep-text);gap:8px}
  .as-src-all{justify-content:center;font-weight:700;color:var(--mbu-text-on-accent);background:var(--as-acc);border-color:var(--as-acc);margin-top:3px}
  /* #502 (chaban-mb): the generic .as-btn:hover:not(:disabled) rule (#493) has
     the SAME specificity (one class + two pseudo-classes) as a bare
     .as-src-all:hover — a tie that source order alone happened to resolve
     correctly for .as-commit's own :hover:not(:disabled) rule (see below) but
     NOT for this one, since it never had the :not(:disabled) to match. Its
     pale lavender hover background then won outright, leaving this button's
     white text unreadable on it — same failure mode as #493, different
     button. Matching :not(:disabled) restores the tie (already positioned
     after the generic rule, so it wins it) instead of just losing outright. */
  .as-src-all:hover:not(:disabled){background:var(--mbu-accent-hover);border-color:var(--mbu-accent-hover)}
  .as-src-ic{width:16px;height:16px;object-fit:contain;flex:0 0 auto}
  .as-src-n{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--mbu-accent);color:var(--mbu-text-on-accent);font:600 11px/1 var(--mbu-font);font-variant-numeric:tabular-nums}
  .as-src-n:empty{display:none}
  .as-src-pg{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:18px;height:18px;padding:0 5px;border-radius:9px;border:1px solid var(--mbu-accent);color:var(--mbu-accent-text);font:600 11px/1 var(--mbu-font);font-variant-numeric:tabular-nums}
  .as-src-pg:empty{display:none}
  .as-src-hd{display:flex;align-items:center;justify-content:space-between;gap:8px}
  .as-src-hd.open .as-src-htxt{display:none}   /* input fills the whole title when unrolled */
  .as-src-urlwrap{display:inline-flex;align-items:center;flex:none;min-width:0}
  .as-src-hd.open .as-src-urlwrap{flex:1 1 auto}
  .as-src-url-btn{font-weight:600;font-size:13px;font-family:inherit;color:var(--mbu-accent-text);background:none;border:none;cursor:pointer;padding:0;white-space:nowrap}
  .as-src-url-btn:hover{text-decoration:underline}
  .as-src-hd.open .as-src-url-btn{display:none}
  .as-src-url-inp{display:none}
  .as-src-hd.open .as-src-url-inp{display:inline-block;width:100%;box-sizing:border-box;padding:4px 7px;border:1px solid var(--mbu-border);border-radius:5px;font-size:12px;font-family:inherit}
  .as-bulk-cmt{width:100%;box-sizing:border-box;font-size:13px;font-family:inherit;border:1px solid var(--mbu-accent);border-radius:var(--mbu-radius);padding:5px 8px;margin:2px 0 2px;background:var(--mbu-bg-raised);color:var(--mbu-text)}
  /* lightbox */
  #as-lb{display:none;position:fixed;inset:0;z-index:var(--mbu-z-modal);background:rgba(15,12,28,.92);align-items:center;justify-content:center;flex-direction:column;padding:30px}
  /* #678 (majkinetor): the viewer's footer bar sits where a bottom toast lands — while the
     viewer is open, raise the toast to the top so it doesn't cover Download/Rotate. */
  body.as-lb-open #mbu-toast{bottom:auto;top:20px}
  /* #564 (majkinetor: "AS dark gallery mode buttons top right not visible … image
     type (front) hardly visible … and download btn"). kellnerd's dark userstyle
     applies filter:var(--invert-value) to every <button> on the page, and the
     lightbox chrome is nothing BUT buttons — Play, ✕, the type chip, Download and
     its caret — all authored light-on-dark for this always-dark overlay. Inverted,
     they come out near-black on a near-black backdrop, which is invisible and
     which no computed-style check can see (the filter is applied at paint time).
     #as-lb is deliberately NOT in the shared ROOTS list that neutralises this
     elsewhere: those rules also hand the container the THEME's text colour, and
     this surface is dark in both themes, so it would go dark-on-dark in the light
     theme instead. It cancels the filter itself, and nothing else. */
  #as-lb{--invert-value:none;--invert:none}
  .as-lb-img{max-width:92vw;max-height:84vh;object-fit:contain;box-shadow:0 8px 40px rgba(0,0,0,.6);border-radius:4px;background:var(--mbu-bg)}
  .as-lb-img.loading{visibility:hidden}
  .as-lb-img{transition:opacity .15s}
  .as-lb-img.pending{opacity:.35}
  #as-lb.na .as-lb-img{display:none}
  #as-lb.na::after{content:'Image not available, please try again later';color:var(--mbu-error);font-style:italic;font-size:16px}
  /* z-index keeps BOTH arrows above the image: applyZoom always sets a transform
     on .as-lb-img (a stacking context), so without this the prev arrow — a DOM
     sibling BEFORE the image — gets painted over while next (after it) stays on top. */
  .as-lb-nav{position:fixed;top:50%;transform:translateY(-50%);z-index:2;font-size:42px;line-height:1;color:var(--mbu-text-on-accent);background:transparent;border:none;border-radius:50%;width:54px;height:54px;cursor:pointer}
  .as-lb-nav:hover{background:rgba(255,255,255,.25)}
  .as-lb-prev{left:18px}.as-lb-next{right:18px}
  .as-lb-top{position:fixed;top:16px;right:20px;display:flex;gap:10px;align-items:center}
  .as-lb-x,.as-lb-play{font-size:15px;color:var(--mbu-text-on-accent);background:transparent;border:none;border-radius:8px;height:42px;cursor:pointer;font-weight:600}
  .as-lb-x{width:42px;font-size:24px}.as-lb-play{padding:0 14px}
  .as-lb-x:hover,.as-lb-play:hover{background:rgba(255,255,255,.25)}
  /* lightbox actions: Delete top-left, Download (size menu) top-centre. No z-index, so a
     ZOOMED image paints over them — same as Play/✕. The download wrapper lifts only while
     its menu is open so the menu stays usable. */
  .as-lb-del{display:flex;align-items:center;justify-content:center;position:fixed;top:16px;left:20px;font-size:18px;line-height:1;color:var(--mbu-text-on-accent);background:transparent;border:none;border-radius:8px;height:42px;width:46px;cursor:pointer}
  .as-lb-del:hover{background:var(--as-warn)}
  #as-lb.as-lb-ro .as-lb-del,#as-lb.as-lb-ro .as-lb-rotwrap{display:none}
  /* Download moved into the bottom bar (right of the resolution): at the top it
     was painted over by the image even at 0 zoom. In-flow now; its size menu
     opens UPWARD so it doesn't fall off the bottom edge. */
  .as-lb-dlwrap{position:relative;display:inline-flex;align-items:center}
  .as-lb-dlwrap:has(.as-lb-dlmenu.open){z-index:3}
  .as-lb-dl,.as-lb-dlcaret{font:600 13px Arial;color:var(--mbu-text-on-accent);background:rgba(255,255,255,.08);border:1px solid transparent;height:34px;cursor:pointer}
  .as-lb-dl{padding:0 14px;border-radius:8px 0 0 8px;border-right:none}
  .as-lb-dlcaret{padding:0 11px;border-radius:0 8px 8px 0;font-size:12px}
  .as-lb-dl:hover,.as-lb-dlcaret:hover{background:rgba(255,255,255,.25)}
  .as-lb-dlwrap:hover .as-lb-dl,.as-lb-dlwrap:hover .as-lb-dlcaret{border-color:rgba(255,255,255,.28)}   /* border only while hovering the Download control */
  .as-lb-dlmenu{position:absolute;bottom:40px;left:0;min-width:130px;background:var(--mbu-bg);border-radius:8px;box-shadow:0 6px 22px rgba(0,0,0,.4);padding:5px;display:none;flex-direction:column}
  .as-lb-dlmenu.open{display:flex}
  .as-lb-dlmenu button{text-align:left;background:none;border:none;color:var(--mbu-text);font:13px Arial;padding:7px 10px;border-radius:var(--mbu-radius);cursor:pointer}
  .as-lb-dlmenu button:hover{background:var(--mbu-bg-hover);color:var(--mbu-accent-text)}
  .as-lb-rotwrap{display:inline-flex;align-items:center;gap:1px}
  .as-lb-rot{font:600 17px Arial;line-height:1;color:var(--mbu-text-on-accent);background:rgba(255,255,255,.08);border:1px solid transparent;height:34px;min-width:40px;cursor:pointer;border-radius:0}
  .as-lb-rotwrap .as-lb-rot:first-child{border-radius:8px 0 0 8px}
  .as-lb-rotwrap .as-lb-rot:last-child{border-radius:0 8px 8px 0}
  .as-lb-rot:hover{background:rgba(255,255,255,.25)}
  .as-lb-rotwrap:hover .as-lb-rot{border-color:rgba(255,255,255,.28)}
  .as-lb-rotbusy .as-lb-rot{pointer-events:none;opacity:.45}
  .as-lb-rot.as-lb-trim,.as-lb-rot.as-lb-crop,.as-lb-cropwrap .as-lb-rot{font-size:13px;padding:0 10px}
  .as-lb-cropwrap{display:none;align-items:center;gap:1px}
  .as-lb-cropwrap .as-lb-rot:first-child{border-radius:8px 0 0 8px;background:var(--mbu-accent,#3b82f6)}
  .as-lb-cropwrap .as-lb-rot:last-child{border-radius:0 8px 8px 0}
  #as-lb.as-lb-cropping .as-lb-cropwrap{display:inline-flex}
  #as-lb.as-lb-cropping :is(.as-lb-rotwrap,.as-lb-dlwrap,.as-lb-nav,.as-lb-del,.as-lb-play){display:none}
  .as-crop{position:fixed;z-index:5;cursor:crosshair;overflow:hidden;touch-action:none}
  .as-crop-box{position:absolute;outline:1px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.6),0 0 0 9999px rgba(0,0,0,.55);cursor:move}
  .as-crop-box i{position:absolute;width:14px;height:14px;background:#fff;border:1px solid rgba(0,0,0,.6);border-radius:2px}
  .as-crop-box i[data-h=nw]{left:-7px;top:-7px;cursor:nwse-resize}.as-crop-box i[data-h=se]{right:-7px;bottom:-7px;cursor:nwse-resize}
  .as-crop-box i[data-h=ne]{right:-7px;top:-7px;cursor:nesw-resize}.as-crop-box i[data-h=sw]{left:-7px;bottom:-7px;cursor:nesw-resize}
  .as-crop-box b{position:absolute}
  .as-crop-box b::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;border:1px solid rgba(0,0,0,.6);border-radius:2px;pointer-events:none}
  .as-crop-box b[data-h=n],.as-crop-box b[data-h=s]{left:7px;right:7px;height:14px;cursor:ns-resize}
  .as-crop-box b[data-h=n]{top:-7px}.as-crop-box b[data-h=s]{bottom:-7px}
  .as-crop-box b[data-h=n]::after,.as-crop-box b[data-h=s]::after{width:22px;height:6px}
  .as-crop-box b[data-h=w],.as-crop-box b[data-h=e]{top:7px;bottom:7px;width:14px;cursor:ew-resize}
  .as-crop-box b[data-h=w]{left:-7px}.as-crop-box b[data-h=e]{right:-7px}
  .as-crop-box b[data-h=w]::after,.as-crop-box b[data-h=e]::after{width:6px;height:22px}
  /* z-index:2 keeps the footer above a ZOOMED image — the image's transform makes a
     stacking context that would otherwise paint over the bar (it sits below in flow). */
  .as-lb-bar{margin-top:3px;display:flex;flex-direction:column;align-items:center;gap:8px;width:max-content;min-width:min(560px,84vw);max-width:84vw;position:relative;z-index:2;padding:11px 16px;border-radius:13px;box-sizing:content-box}   /* the focused bar's padding always: focusing it (the type picker, the comment) must not move the cover */
  /* while editing (focused), give the bar a readable dark backdrop — otherwise the comment
     field / type chip are invisible over a light image */
  .as-lb-bar:focus-within{background:rgba(15,12,28,.88);box-shadow:0 6px 24px rgba(0,0,0,.5)}
  .as-lb-bar:focus-within .as-lb-cmt{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.5)}
  .as-lb-caprow{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap}
  .as-lb-cap{color:#eee;font-size:13px;text-align:center;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
  .as-lb-type{font-weight:700;font-size:12px;font-family:inherit;color:#e7dffb;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);border-radius:20px;padding:3px 14px;cursor:pointer}
  .as-lb-type:hover{background:rgba(255,255,255,.2);color:var(--mbu-text-on-accent)}
  .as-lb-type.as-type-add{font-weight:600;border-style:dashed;color:rgba(255,255,255,.6)}
  .as-lb-dim{color:var(--mbu-text-weak)}
  #as-lb .as-rmopen{position:static;font-size:12px;padding:3px 10px}
  .as-lb-cmtarea{width:0;min-width:100%;display:flex;justify-content:center;align-items:center;min-height:34px}   /* one height for the ✎ button, the text and the input */
  .as-lb-cmt{width:100%;font-size:13px;font-family:inherit;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:var(--mbu-text-on-accent);border-radius:7px;padding:7px 11px;text-align:center}
  .as-lb-rel{color:inherit;text-decoration:underline;text-decoration-color:rgba(255,255,255,.4);text-underline-offset:3px}.as-lb-rel:hover{text-decoration-color:currentColor}
  .as-lb-cmt-text{font-size:14px;font-family:inherit;color:var(--mbu-text-on-accent);text-align:center;line-height:1.4;padding:4px 8px;cursor:text;max-width:100%;word-break:break-word}
  .as-lb-cmt-text:hover{color:#e7dffb}
  .as-lb-cmt::placeholder{color:rgba(255,255,255,.45)}
  .as-lb-cmt:focus{outline:none;border-color:rgba(255,255,255,.55);background:rgba(255,255,255,.14)}
  .as-lb-cmtadd{font-size:12px;font-family:inherit;color:rgba(255,255,255,.6);background:transparent;border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:4px 13px;cursor:pointer}
  .as-lb-cmtadd:hover{color:var(--mbu-text-on-accent);border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.1)}
  /* #251 touch viewer: show only the full image; tap reveals the controls, swipe navigates */
  #as-lb.as-lb-touch .as-lb-img{max-width:100vw;max-height:100vh;border-radius:0}
  #as-lb.as-lb-touch .as-lb-nav{display:none}
  #as-lb.as-lb-touch .as-lb-del,#as-lb.as-lb-touch .as-lb-dlwrap,#as-lb.as-lb-touch .as-lb-top,#as-lb.as-lb-touch .as-lb-bar{opacity:0;pointer-events:none;transition:opacity .15s}
  #as-lb.as-lb-touch.as-lb-chrome .as-lb-del,#as-lb.as-lb-touch.as-lb-chrome .as-lb-dlwrap,#as-lb.as-lb-touch.as-lb-chrome .as-lb-top,#as-lb.as-lb-touch.as-lb-chrome .as-lb-bar{opacity:1;pointer-events:auto}
  .as-ghost{border-radius:9px;background:var(--mbu-bg)}
  /* a phone: MusicBrainz's page is 780px wide (its body's min-width), wider than the screen;
     Art Station keeps to the screen (16px each side, as MusicBrainz's content starts), so its
     toolbar and covers need no scroll to the side */
  @media (max-width: 760px) {
    #as-root{max-width:calc(100vw - 32px)}
    /* two covers to a row at the most: the tile size shrinks to fit, a smaller one is kept */
    #as-root .as-card{width:min(var(--as-tile), calc(50vw - 32px))}
    /* the full-screen view (fixed, inset 0) took the page's width and sat half off the screen:
       pinning the page while it is open brings the viewport back to the screen */
    body.as-lb-open{position:fixed;inset:0;overflow:hidden}
  }
  /* #251 bigger tap targets on a touch screen (≈44px), incl. the full-screen controls */
  @media (pointer: coarse) {
    #as-root .as-btn,#as-root .as-ic,#as-root select{min-height:40px;padding-top:8px;padding-bottom:8px}
    #as-root .as-type,#as-root .as-type-add{padding-top:7px;padding-bottom:7px}
    #as-root .as-pencil{min-height:34px;padding:0 12px}
    #as-root .as-tbtn{opacity:1;padding:8px 11px}
    /* the card's round trash keeps its own size: the padding above squeezed its icon to nothing */
    #as-root .as-rmone{width:36px;height:36px;padding:0}#as-root .as-rmone svg{flex:none}
    #as-root .as-only{opacity:1;padding:8px 11px}
    .as-lb-x,.as-lb-play,.as-lb-del,.as-lb-dl,.as-lb-dlcaret,.as-lb-rot{min-width:46px;min-height:46px;font-size:18px}
    .as-lb-cmtadd,.as-lb-type{min-height:40px;padding:9px 16px}
    .as-lb-dlmenu button{padding:12px 14px}
  }
  /* a phone: a compact toolbar, so it pins without eating the screen (taps still ≈34px) */
  @media (max-width: 760px) {
    #as-root .as-bar{gap:5px;padding:5px 6px;border-radius:8px}
    #as-root .as-bar .as-btn,#as-root .as-bar .as-ic,#as-root .as-bar select{min-height:34px;padding:4px 5px;font-size:13px}
    #as-root .as-bar .as-size button{padding:4px 6px}
    #as-root .as-bar .as-selcnt.none{display:none}
    #as-root .as-bar .as-size{display:none}
    #as-root .as-bar>.as-commit{order:1;margin-left:auto}#as-root .as-bar>.as-selbox{order:2}
    #as-root .as-bar .as-selbox{flex-wrap:wrap;justify-content:flex-start;gap:5px;min-width:0;max-width:100%}
    #as-root .as-bar :is(.as-btn:not(.as-commit),.as-ic,select){border-color:transparent;background:none}
    #as-root .as-bar :is(.as-btn:not(.as-commit),.as-ic,select):hover:not(:disabled){border-color:var(--mbu-border)}
    /* one row: icons only, View an icon with its caret */
    #as-root .as-bar{flex-wrap:nowrap;box-sizing:border-box;max-width:100%;gap:1px;padding:4px}
    #as-root .as-bar>*{flex-shrink:1;min-width:0}
    #as-root .as-bar .mbu-bt,#as-root .as-bar .as-selclr{display:none}
    /* with a selection the whole bar becomes the selection bar: ← count Type ✎ ⬇ 📋 🗑 ⋯ */
    #as-root .as-bar.as-hassel{background:var(--mbu-accent-bg,color-mix(in srgb,var(--mbu-accent) 14%,var(--mbu-bg)))}
    #as-root .as-bar.as-hassel>:not(.as-selbox){display:none}
    #as-root .as-bar.as-hassel .as-selbox{flex:1;flex-wrap:nowrap;order:0}
    #as-root .as-bar .as-selbox .as-selall{display:none}
    #as-root .as-bar:not(.as-hassel) .as-selbox{display:none}
    #as-root .as-bar .as-selback,#as-root .as-bar .as-selmore{display:inline-flex}
    #as-root .as-bar .as-selmore{margin-left:auto}
    #as-root .as-bar .as-selw,#as-root .as-bar .as-bk-report{display:none}
    #as-root .as-bar.as-hassel .as-selbox{gap:2px;min-width:0}
    #as-root .as-bar.as-hassel .as-selbox>*{padding-left:5px;padding-right:5px}
  }
  /* a phone: the full-screen view's footer is one compact strip, not a stack of big buttons */
  @media (max-width: 760px) {
    .as-lb-bar{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:4px 6px;min-width:0;max-width:calc(100vw - 16px);padding:5px 6px;border-radius:9px;box-sizing:border-box}
    .as-lb-bar *{font-size:12px}
    .as-lb-bar>*{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 6px}
    #as-lb .as-lb-dl,#as-lb .as-lb-dlcaret,#as-lb .as-lb-rot{min-width:32px;min-height:30px;height:30px;font-size:13px}
    #as-lb .as-lb-dl{padding:0 8px}#as-lb .as-lb-dlcaret{padding:0 6px}
    #as-lb .as-lb-type,#as-lb .as-lb-cmtadd{min-height:28px;padding:3px 10px}
  }
  @media (min-width: 761px) {
    .as-more-rep{display:none}
  }
  /* commit panel */
  #as-commit,#as-report{position:fixed;inset:0;z-index:var(--mbu-z-modal);background:rgba(15,12,28,.45);display:flex;align-items:center;justify-content:center;padding:24px}
  .as-rp-opts{display:flex;flex-wrap:wrap;gap:8px 18px;margin-bottom:10px}
  .as-rp-opts label{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--mbu-text-dim)}
  .as-rp-out{font:12px/1.45 ui-monospace,Consolas,monospace;border:1px solid var(--mbu-border);border-radius:7px;padding:9px 11px;resize:vertical;background:var(--mbu-bg-raised);color:var(--mbu-text);white-space:pre;overflow:auto}
  .as-rp-note{font-size:12px;color:var(--mbu-warn)}
  .as-rp-copy{font-weight:600;color:var(--mbu-accent-text)}
  /* #473 (vzell, big screens): the box is a flex column with .as-cm-list already
     flex:1 1 auto + min-height:0 + overflow:auto (below), so it was already set up
     to grow into extra room cleanly — just needed resize turned on. overflow:hidden
     here is what CSS resize requires (any value other than visible), and min-*
     keeps it from being dragged down to something unusable. */
  .as-cm-box{background:var(--mbu-bg);border-radius:12px;box-shadow:0 12px 50px rgba(0,0,0,.4);width:min(680px,94vw);container-type:inline-size;max-width:94vw;min-width:360px;max-height:88vh;min-height:220px;display:flex;flex-direction:column;padding:18px 20px;font:14px/1.4 var(--mbu-font);color:var(--mbu-text);resize:both;overflow:hidden}
  .as-cm-h{font-size:16px;font-weight:700;color:var(--mbu-accent-deep-text);margin-bottom:12px;display:flex;align-items:center;gap:12px}
  .as-cm-h-t{flex:1;min-width:0}
  .as-cm-hist{flex:none;font-size:13px;font-weight:600;color:var(--mbu-accent-text);text-decoration:none!important;white-space:nowrap;padding:4px 12px;border:1px solid transparent;border-radius:8px;background:transparent}
  .as-cm-hist:hover,.as-cm-hist:focus-visible{text-decoration:none!important;border-color:var(--mbu-accent)}
  .as-cm-row{display:flex;flex-direction:column;gap:5px;margin-bottom:10px;font-size:13px;color:var(--mbu-text-dim)}
  .as-cm-hint{font-size:11px;color:var(--mbu-accent-text);font-weight:400}
  .as-cm-note{font-size:13px;font-family:inherit;border:1px solid var(--mbu-border);border-radius:7px;padding:6px 9px;resize:vertical;width:100%;box-sizing:border-box;display:block;margin:0}
  /* #668 the note opens collapsed to a one-line summary; .open shows the field */
  .as-cm-nb{flex:none;border:1px solid var(--mbu-divider);border-radius:8px;background:var(--mbu-bg-raised);margin-bottom:12px}
  .as-cm-ns{display:flex;align-items:center;gap:8px;padding:6px 8px 6px 12px;cursor:pointer;user-select:none;min-height:30px}
  .as-cm-ns:hover{background:var(--mbu-bg-hover);border-radius:8px}
  .as-cm-ns:focus-visible{outline:2px solid var(--as-acc);outline-offset:-2px}
  .as-cm-ni{flex:none}
  .as-cm-ns b{flex:none;color:var(--mbu-text)}
  .as-cm-nl{flex:none;font-size:11.5px;color:var(--mbu-accent-text);background:var(--mbu-bg-sunken);border-radius:var(--mbu-radius-lg);padding:1px 8px;font-variant-numeric:tabular-nums}
  .as-cm-np{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mbu-text-dim);font-size:13px}
  .as-cm-nc{flex:none;color:var(--mbu-text-dim);padding:2px 8px;font-size:15px;line-height:1}
  .as-cm-nbody{display:none;padding:0 8px 8px}
  .as-cm-nb.open .as-cm-nbody{display:block}
  .as-cm-nb.open .as-cm-np{visibility:hidden}
  /* #263 if Mammoth is installed it auto-enhances the .edit-note field (saved notes / history
     panel), which sits below the operations list. It wraps the textarea in .mmth-wrap + a
     300px side panel; the 680px modal fits that — give the wrap the note's bottom margin and
     full width. Hide Mammoth's WIDTH splitter in the modal: it overhangs a shorter panel, and
     stretching the panel to size-match the field feeds Mammoth's height observer into a
     runaway (infinite growth, #245). The field stays HEIGHT-resizable via its own corner grip. */
  #as-commit .mmth-wrap{margin:0;max-width:none}
  #as-commit .mmth-vsep{display:none}
  .as-cm-chk{display:flex;align-items:center;gap:6px;cursor:pointer;color:var(--mbu-text-dim)}
  .as-cm-opts{flex-direction:row;gap:18px;flex-wrap:wrap}
  .as-cm-opts label{display:flex;align-items:center;gap:6px;cursor:pointer;color:var(--mbu-text)}
  .as-cm-split{position:relative;display:inline-flex}
  .as-cm-split .as-cm-go{border-top-right-radius:0;border-bottom-right-radius:0}
  /* #668 ▾ gets a real hit area (no tiny carets, #419) */
  .as-cm-more{min-width:30px;padding:0 9px;border-top-left-radius:0;border-bottom-left-radius:0;border-left:1px solid rgba(0,0,0,.25);background:var(--as-acc);color:var(--mbu-text-on-accent);border-color:var(--as-acc);font-size:15px;line-height:1}
  .as-cm-more:hover:not(:disabled),.as-cm-more.on{background:var(--mbu-accent-hover);border-color:var(--mbu-accent-hover)}
  .as-cm-more:disabled{opacity:.5}
  .as-cm-split.live .as-cm-more{display:none}
  .as-cm-split.live .as-cm-go{border-radius:var(--mbu-radius)}
  .as-cm-menu{position:absolute;right:0;bottom:calc(100% + 6px);z-index:5;min-width:170px;background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:8px;box-shadow:0 6px 22px rgba(0,0,0,.3);padding:4px}
  .as-cm-mi{display:block;width:100%;text-align:left;background:none;border:0;border-radius:6px;padding:7px 10px;font:inherit;font-size:13px;color:var(--mbu-warn);cursor:pointer;white-space:nowrap}
  .as-cm-mi:hover{background:var(--mbu-bg-hover)}
  .as-cm-x{flex:none;background:none;border:0;color:var(--mbu-text-dim);font-size:18px;line-height:1;cursor:pointer;padding:4px 6px;border-radius:6px}
  .as-cm-x:hover{color:var(--mbu-text);background:var(--mbu-bg-hover)}
  .as-cm-list{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent;border:1px solid var(--mbu-divider);border-radius:8px;padding:6px;margin:4px 0 12px;background:var(--mbu-bg-raised);flex:1 1 auto;min-height:0}   /* #263 flex so the note + buttons below stay pinned and the list scrolls */
  .as-cm-op{padding:5px 6px;border-radius:var(--mbu-radius);font-size:13px;min-width:0}
  /* #668 second variant (majkinetor): two columns of rows in a wider dialog, so a batch
     shows twice as many covers and a failed row's error has room. Narrowed below
     ~640px (a resize, or a small screen) it is one column again. */
  #as-commit .as-cm-box{width:min(980px,94vw);min-height:0}   /* #668 room for two columns; the report dialog keeps 680 */
  /* a phone: the commit and report windows fit the screen (they kept a 360px minimum and a
     remembered desktop size, and ran off its right edge) */
  @media (max-width: 760px) {
    #as-commit,#as-report{padding:8px}
    #as-commit .as-cm-chk:has(.as-cm-vote){display:none}
    #as-commit .as-cm-box,#as-report .as-cm-box{box-sizing:border-box;width:calc(100vw - 16px)!important;max-width:calc(100vw - 16px);min-width:0;height:auto!important;max-height:calc(100vh - 16px);padding:12px;resize:none}
    .as-cm-box *{min-width:0}
    .as-cm-h,.as-cm-box [class*="-foot"],.as-cm-box [class*="-btns"]{flex-wrap:wrap}
  }
  /* majkinetor: as many fixed 300px columns as fit; they do not stretch, and a label wraps to two lines */
  .as-cm-list{display:grid;grid-template-columns:repeat(auto-fill,300px);justify-content:start;align-content:start;column-gap:8px}
  .as-cm-op.dry{background:var(--mbu-bg-hover)}.as-cm-op.err{background:var(--mbu-bg-hover)}
  .as-cm-line{display:flex;align-items:center;gap:10px}
  /* #668 cover thumbnail per row, label above its own full-width progress bar */
  .as-cm-th{flex:none;width:44px;height:44px;border:1px solid var(--mbu-border);border-radius:6px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:var(--mbu-bg-sunken)}
  .as-cm-th img{width:100%;height:100%;object-fit:cover;display:block}
  .as-cm-thi{font-size:18px;color:var(--mbu-text-dim)}
  .as-cm-main{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:5px}
  .as-cm-ttl{display:flex;align-items:center;gap:6px;min-width:0}
  .as-cm-st{display:inline-block;min-width:18px;white-space:nowrap;text-align:center;flex:none}
  .as-cm-rel{font-size:11.5px;color:var(--mbu-text-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
  .as-cm-lb{flex:0 1 auto;min-width:0;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.25;overflow-wrap:anywhere}
  .as-cm-skip{font-size:11px;color:var(--mbu-text-weak);margin-left:6px;background:var(--mbu-bg-sunken);border-radius:var(--mbu-radius-lg);padding:1px 7px;flex:none}
  .as-cm-payload{white-space:pre-wrap;font:11px/1.4 ui-monospace,Consolas,monospace;color:var(--mbu-text-dim);margin:4px 0 2px 82px;display:none}
  .as-cm-op.dry .as-cm-payload,.as-cm-op.err .as-cm-payload{display:block}
  /* #278 per-row progress bar (right side, was empty) */
  .as-cm-bar{display:block;width:100%;height:5px;border-radius:5px;background:var(--mbu-bg-hover);overflow:hidden;position:relative;visibility:hidden}   /* #668 reserved, so rows don't jump when it appears */
  .as-cm-bar.on{visibility:visible}
  .as-cm-bfill{display:block;height:100%;width:0;background:var(--as-acc);border-radius:5px;transition:width .15s linear}
  .as-cm-bar.done .as-cm-bfill{background:#2e9b57}
  .as-cm-bar.dry .as-cm-bfill{background:var(--mbu-bg-hover)}
  .as-cm-bar.err .as-cm-bfill{background:var(--as-warn)}
  .as-cm-bar.cancel .as-cm-bfill{background:var(--mbu-bg-sunken)}
  .as-cm-bar.busy .as-cm-bfill{position:absolute;width:40%;left:0;animation:as-cm-ind 1.1s ease-in-out infinite}
  @keyframes as-cm-ind{0%{left:-40%}100%{left:100%}}
  /* #278 overall progress (header) */
  .as-cm-prog{display:flex;align-items:center;gap:10px;margin:-2px 0 12px}
  .as-cm-prog-track{flex:1 1 auto;height:8px;border-radius:var(--mbu-radius);background:var(--mbu-bg-hover);overflow:hidden}
  .as-cm-prog-fill{height:100%;width:0;background:var(--as-acc);border-radius:var(--mbu-radius);transition:width .2s linear}
  .as-cm-prog-txt{flex:none;font-size:12px;font-weight:600;color:var(--mbu-accent-text);font-variant-numeric:tabular-nums;white-space:nowrap}
  .as-cm-f{display:flex;align-items:center;gap:8px}
  .as-cm-id{color:var(--mbu-accent-text);font-size:12px;font-variant-numeric:tabular-nums;flex:none}
  .as-cm-go{background:var(--as-acc);color:var(--mbu-text-on-accent);border-color:var(--as-acc);font-weight:600}
  .as-cm-go:disabled{opacity:.5}
  /* #566 follow-up: this used to sit inside .as-cm-f, where it competed with the
     buttons for width — it was clipped to "1 fail…" and squeezed the checkbox
     labels onto two lines, moving the buttons under the pointer. Its own row
     below them instead: full width, free to wrap, and no longer part of any
     layout the buttons depend on.
     Its row is ALWAYS in the layout — hidden by visibility, not by display —
     because appearing at all would otherwise grow the box, and a centred dialog
     that grows moves its buttons up by half the difference. Which is the very
     complaint. So one line is reserved and the buttons never shift. */
  .as-cm-ar{visibility:hidden;margin-top:8px;min-height:17px;font-size:11.5px;line-height:1.45;color:var(--mbu-warn)}
  .as-cm-ar.on{visibility:visible;padding-top:0}
  .as-cm-ar-done{color:var(--mbu-error)}
  .as-cm-note2{font-size:11px;color:var(--mbu-accent-text);margin-top:8px;text-align:center}
  /* #1116 a release group's gallery, in Event Horizon's Artwork tab */
  .as-gv{font-family:var(--mbu-font);color:var(--mbu-text);margin-top:10px}
  .as-gv-bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}
  /* pinned as Art Station's toolbar is, under Event Horizon's pinned header (--eh-pin-h); while editing, that toolbar pins under it */
  /* one above Art Station's toolbar, which pins below it: Jump to's menu opens over that toolbar */
  .as-gv-head{position:sticky;top:var(--eh-pin-h,0px);transition:top .18s;z-index:calc(var(--mbu-z-panel) + 1);background:var(--mbu-bg);padding:6px 0 4px}
  .as-gv.editing #as-root .as-bar{top:calc(var(--eh-pin-h,0px) + var(--as-gv-headh,0px) - 1px);transition:top .18s;box-shadow:0 -12px 0 var(--mbu-bg),var(--mbu-shadow)}
  /* Jump to: the sections, for a group of many releases */
  .as-gv-toc{position:relative}
  .as-gv-menu.as-gv-tocm{left:0;right:auto;width:max-content;min-width:240px;max-width:min(460px,calc(100vw - 32px));max-height:60vh;overflow:hidden auto;scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}
  .as-gv-menu.as-gv-tocm button{display:flex;gap:12px;align-items:baseline}
  .as-gv-tocm button span:first-child{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .as-gv-tocm button span+span{color:var(--mbu-text-dim);font-size:11.5px}
  .as-gv.editing .as-gv-head{padding-bottom:8px}
  .as-gv-lbl{font-size:12px;color:var(--mbu-text-dim)}
  .as-gv-seg{display:inline-flex;border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);overflow:hidden}
  .as-gv-seg button{font:12px var(--mbu-font);padding:4px 10px;border:0;background:transparent;color:var(--mbu-text);cursor:pointer}
  .as-gv-seg button+button{border-left:1px solid var(--mbu-border)}
  .as-gv-seg button.on{background:var(--mbu-accent);color:var(--mbu-text-on-accent)}
  .as-gv-chip,.as-gv-seg button{display:inline-flex;align-items:center;gap:5px}
  .as-gv-bar.mbu-compact :is(.as-gv-l,.as-gv-lbl){display:none}
  .as-gv-bar.mbu-compact :is(.as-gv-chip,.as-gv-seg button,.as-gv-dl){padding:4px 8px}
  .as-gv-chip{font:12px var(--mbu-font);padding:4px 10px;border:1px solid var(--mbu-border);border-radius:999px;background:transparent;color:var(--mbu-text);cursor:pointer}
  .as-gv-chip.on{border-color:var(--mbu-accent);background:var(--mbu-accent);color:var(--mbu-text-on-accent)}
  .as-gv-seg button:not(.on):hover,.as-gv-chip:not(.on):hover{background:var(--mbu-bg-hover)}
  .as-gv-sp{flex:1}
  .as-gv-dlw{position:relative}
  .as-gv-dl{display:inline-flex;align-items:center;gap:5px;font:12px var(--mbu-font);padding:4px 10px;border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);background:transparent;color:var(--mbu-text);cursor:pointer}
  .as-gv-dl:hover:not([disabled]){background:var(--mbu-bg-hover)}
  .as-gv-dl[disabled]{opacity:.5;cursor:default}
  .as-gv-menu{display:none;position:absolute;right:0;top:calc(100% + 4px);z-index:20;min-width:190px;background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);padding:4px 0}
  .as-gv-menu.open{display:block}
  .as-gv-menu button{display:block;width:100%;text-align:left;font:12.5px var(--mbu-font);padding:6px 12px;border:0;background:transparent;color:var(--mbu-text);cursor:pointer}
  .as-gv-menu button:hover:not([disabled]){background:var(--mbu-bg-hover)}
  .as-gv-menu button[disabled]{color:var(--mbu-text-weak);cursor:default}
  .as-gv-note{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0 2px;font-size:12px;color:var(--mbu-text-dim)}
  .as-gv-pause{display:inline-flex;align-items:center;gap:4px;font:12px var(--mbu-font);padding:2px 8px;border:1px solid var(--mbu-border);border-radius:var(--mbu-radius);background:transparent;color:var(--mbu-text);cursor:pointer}
  .as-gv-pause:hover{background:var(--mbu-bg-hover)}
  .as-gv-dlnote{color:var(--mbu-accent-text)}
  .as-gv-sec{margin-top:14px}
  .as-gv-sec+.as-gv-sec{margin-top:22px;padding-top:12px;border-top:1px solid var(--mbu-border)}
  .as-gv-sec h3{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font:600 14px var(--mbu-font);margin:0 0 8px;color:var(--mbu-text)}
  .as-gv-sec h3 svg{flex:none;color:var(--mbu-text-dim)}
  .as-gv-sec h3 .as-gv-sub{font:400 12.5px var(--mbu-font);color:var(--mbu-text-dim)}
  .as-gv-sec h3 .as-gv-cnt{font:600 11px var(--mbu-font);padding:1px 7px;border-radius:999px;background:var(--mbu-bg-hover);color:var(--mbu-text-dim)}
  .as-gv-sec h3 .as-gv-edit{display:inline-flex;padding:3px;border-radius:4px;color:var(--mbu-text-dim);text-decoration:none}
  .as-gv-sec h3 .as-gv-edit svg{color:inherit}
  .as-gv-sec h3 .as-gv-edit:hover{color:var(--mbu-text);background:var(--mbu-bg-hover)}
  .as-gv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(var(--as-gv-tile,140px),calc(50vw - 32px)),1fr));gap:10px}
  .as-gv .as-size button{background:transparent}
  .as-gv-t{margin:0;cursor:pointer;min-width:0}
  .as-gv-im{position:relative;aspect-ratio:1;background:var(--mbu-bg-sunken);border:2px solid transparent;border-radius:var(--mbu-radius);overflow:hidden;display:flex;align-items:center;justify-content:center}
  .as-gv-t:hover .as-gv-im{border-color:var(--mbu-border)}
  .as-gv-t.on .as-gv-im{border-color:var(--mbu-accent)}
  .as-gv-im img{width:100%;height:100%;object-fit:contain;display:block}
  .as-gv-t.gone .as-gv-im img{display:none}
  .as-gv-t.gone .as-gv-im::after,.as-thumb.na.as-gone::after{content:'Not on the release';text-align:center;color:var(--mbu-text-dim);font:600 12px var(--mbu-font);padding:0 12px}
  .as-gv-stk .as-gv-im{box-shadow:none;border-bottom:4px double var(--mbu-border)}
  .as-gv-doc{display:flex;flex-direction:column;align-items:center;gap:2px;color:var(--mbu-text-dim);font:600 11px var(--mbu-font)}
  .as-gv-rm{color:var(--mbu-error)}
  .as-gv-n{position:absolute;right:4px;top:4px;font:600 11px var(--mbu-font);padding:1px 6px;border-radius:999px;background:rgba(0,0,0,.65);color:#fff}
  .as-gv-t.on .as-gv-im{box-shadow:0 0 0 2px var(--mbu-accent),0 3px 14px rgba(95,62,192,.3)}
  .as-gv-t .as-selmark{background:var(--mbu-accent)}
  .as-gv-t.on .as-selmark{display:block}
  .as-gv-t figcaption{font-size:11.5px;line-height:1.35;color:var(--mbu-text-dim);margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .as-gv-edc{display:inline-flex;align-items:center;gap:5px}
  /* #1116 editing: Art Station's gallery over the group's images, without what adds, sources or changes the files */
  /* #1191 All adds by dropping on a release (its section or rail row); One adds as a release's gallery does */
  [data-as-grp]:not([data-as-one]) #as-root :is(.as-add,.as-mh,.as-src,.as-up,.as-only,.as-fai),[data-as-grp] #as-root :is(.as-bk-dl,.as-bk-report),[data-as-grp] .as-more-rep,[data-as-grp]:not([data-as-one]) #as-lb .as-lb-rotwrap{display:none!important}
  .as-gv.editing .as-gv-as{display:grid;grid-template-columns:min(var(--as-rail-w,380px),45vw) minmax(0,1fr);gap:16px;align-items:start}
  .as-rr-grip{position:absolute;top:0;bottom:0;right:-6px;width:11px;cursor:col-resize;z-index:2;touch-action:none}
  .as-rr-grip:hover,.as-rr-grip.on{background:linear-gradient(var(--mbu-accent),var(--mbu-accent)) center/2px 100% no-repeat}
  .as-gv-rail{position:sticky;top:calc(var(--eh-pin-h,0px) + var(--as-gv-headh,0px) + 4px);max-height:calc(100vh - var(--eh-pin-h,0px) - var(--as-gv-headh,0px) - 16px);display:flex;flex-direction:column;min-width:0;font:12.5px var(--mbu-font);color:var(--mbu-text);border-right:1px solid var(--mbu-border);padding-right:10px}
  .as-rr-f{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 6px}
  .as-rr-f button{display:inline-flex;align-items:center;gap:5px;font:12px var(--mbu-font);padding:3px 9px;border:1px solid var(--mbu-border);border-radius:999px;background:transparent;color:var(--mbu-text);cursor:pointer}
  .as-rr-f button b{font-weight:600;color:var(--mbu-text-dim)}
  .as-rr-f button.on{border-color:var(--mbu-accent);background:var(--mbu-accent);color:var(--mbu-text-on-accent)}
  .as-rr-f button.on b{color:inherit}
  .as-rr-f button:not(.on):hover{background:var(--mbu-bg-hover)}
  .as-rr-l{flex:1;min-height:0;overflow:hidden auto;scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}
  .as-rr{display:flex;align-items:center;gap:8px;padding:4px 6px;border:1px dashed transparent;border-radius:var(--mbu-radius);cursor:pointer;box-shadow:inset 3px 0 0 transparent}
  .as-rr:hover{background:var(--mbu-bg-hover)}
  .as-rr.on{background:var(--mbu-bg-hover)}
  .as-rr.on b{color:var(--mbu-accent-text)}
  .as-rr.vis{box-shadow:inset 3px 0 0 var(--mbu-accent)}
  .as-rr.as-grp-over{border-color:var(--mbu-accent)}
  .as-rr-th{flex:none;width:38px;height:38px;display:flex;align-items:center;justify-content:center;background:var(--mbu-bg-sunken);border-radius:3px;overflow:hidden}
  .as-rr-th img{width:100%;height:100%;object-fit:contain;display:block}
  .as-rr-no{font:600 8.5px var(--mbu-font);color:var(--mbu-text-weak);text-align:center;line-height:1.1;text-transform:uppercase}
  .as-rr-t{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}
  .as-rr-t b,.as-rr-t span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .as-rr-t b{font-weight:600}
  .as-rr-t span{font-size:11.5px;color:var(--mbu-text-dim)}
  .as-rr-m{flex:none;display:flex;align-items:center;gap:2px}
  .as-rr-m i{font:600 10px var(--mbu-font);font-style:normal;width:13px;text-align:center;color:var(--mbu-text-weak);opacity:.5}
  .as-rr-m i.on{color:var(--mbu-accent-text);opacity:1}
  .as-rr-n{font:600 11px var(--mbu-font);color:var(--mbu-text-dim);min-width:16px;text-align:right;margin-left:3px}
  .as-rr-st{font:600 10.5px var(--mbu-font);padding:0 6px;border-radius:999px;background:var(--mbu-accent);color:var(--mbu-text-on-accent);margin-left:4px}
  .as-rr-none{padding:10px 6px;color:var(--mbu-text-dim)}
  .as-grp-empty{margin:0 0 10px;padding:16px;border:1px dashed var(--mbu-border);border-radius:var(--mbu-radius);color:var(--mbu-text-dim);font:12.5px var(--mbu-font);text-align:center}
  #as-root .as-fronts{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px 12px;margin:6px 0 18px}
  #as-root .as-fr{margin:0;min-width:0}
  #as-root .as-fr-im{position:relative;aspect-ratio:1;border-radius:var(--mbu-radius);overflow:hidden;background:var(--mbu-bg-sunken);display:flex;align-items:center;justify-content:center;border:2px solid transparent}
  #as-root .as-fr-im>img:first-child{width:100%;height:100%;object-fit:contain;display:block}
  #as-root .as-fr.st .as-fr-im{border-color:var(--mbu-accent);cursor:pointer}
  #as-root .as-fr.none .as-fr-im{border:1px dashed var(--mbu-border)}
  #as-root .as-fr-old{position:absolute;right:6px;bottom:6px;width:32%;aspect-ratio:1;object-fit:contain;background:var(--mbu-bg-sunken);border:1px solid var(--mbu-border);border-radius:4px}
  #as-root .as-fr-tag{position:absolute;left:6px;top:6px;font:600 10.5px var(--mbu-font);padding:1px 7px;border-radius:999px;background:var(--mbu-accent);color:var(--mbu-text-on-accent)}
  #as-root .as-fr-tag.dr{background:var(--mbu-bg-sunken);color:var(--mbu-text-dim);border:1px solid var(--mbu-border)}
  #as-root .as-fr.st[data-frid]:hover .as-fr-tag::after{content:' · click: drop'}
  #as-root .as-fr figcaption{display:flex;flex-direction:column;gap:1px;padding:5px 2px 0;font:12px var(--mbu-font);min-width:0}
  #as-root .as-fr figcaption b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #as-root .as-fr figcaption span{color:var(--mbu-text-dim);font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #as-root :is(.as-grid,.as-dlist,.as-grp-empty).as-grp-over{outline:2px dashed var(--mbu-accent);outline-offset:3px}
  @media (max-width:760px){.as-gv.editing .as-gv-as{grid-template-columns:minmax(0,1fr)}.as-rr-grip{display:none}.as-gv-rail{position:static;max-height:40vh;border-right:0;border-bottom:1px solid var(--mbu-border);padding:0 0 8px}}
  .as-relban{position:absolute;left:4px;top:4px;z-index:4;max-width:calc(100% - 8px);padding:1px 6px;border-radius:999px;background:rgba(0,0,0,.65);color:#fff;font:600 11px var(--mbu-font);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none}
  .as-dlist .as-relban{position:static;display:inline-block;margin-right:6px;vertical-align:middle}
  .as-gv.editing .as-gv-head .as-size,.as-gv.editing .as-gv-dlw,.as-gv.editing .as-gv-note{display:none}
  .as-gv-as:empty{display:none}
  `;
  // an id keeps it on where another script turns MusicBrainz's own sheets off (Event Horizon)
  const st = document.createElement('style'); st.id = 'as-css'; st.textContent = css; appendEl(st);
  // #851: String Theory's settings open these settings on any page, whether this script runs here or not
  document.addEventListener('mbu-open-settings', e => { if (e.detail === 'art_station' && !e.defaultPrevented) { e.preventDefault(); const asS = document.getElementById('as-setup'); if (asS) asS.remove(); else openSetup(); } });
  if (SETTINGS_ONLY) { const asS = document.getElementById('as-setup'); if (asS) asS.remove(); else openSetup(); return; }
  // another script's images in the full-screen viewer, see DEVELOP.md
  document.addEventListener('mbu-gallery-open', e => {
    if (e.defaultPrevented) return;
    let d = null; try { d = JSON.parse(e.detail); } catch (x) { return; }
    if (!d || !d.release || !Array.isArray(d.images) || !d.images.length) return;
    if (!VIEW_ONLY) { if (!IS_EVENT && d.release === MBID && byId(d.start)) { e.preventDefault(); openLightbox(d.start); } return; }   // this release's own gallery, with all its tools
    e.preventDefault();
    CAA = CAA_ORIGIN + '/release/' + d.release;
    MODEL = d.images.map((x, i) => ({ id: x.id, types: x.types || [], comment: x.comment || '', order: i, _img: x.image, _pdf: /\.pdf$/i.test(x.image || '') }));
    openLightbox(byId(d.start) ? d.start : MODEL[0].id);
    const ov = document.getElementById('as-lb'); if (ov) ov.classList.add('as-lb-ro');
  });
  // Event Horizon's in-tab art page asks for the gallery (mbu-art-mount, detail {release}), see DEVELOP.md. On the
  // cover-art page itself it is already there, and Event Horizon moves it. Anywhere else the gallery starts here, in
  // Event Horizon's #as-slot, from the cover-art page read by a fetch (the one refreshArt makes), so going to the art
  // loads no page and Event Horizon's player plays on. Left to a page load: an event's art, and another release while
  // this one has changes staged.
  // Declared above the return below: a gallery embedded from a page without one (the overview) reads them too
  let _seedNote = '';   // #248 an edit note an integration pre-filled on the native add page → moved to our commit panel
  let _harvesting = false, _harvestPending = false, _rowSeq = 0;   // #253, see harvestSeeds
  let _embedOk = false, _embedBusy = false;   // the last embedded gallery loaded / is loading; a failed one is started again on the next visit
  document.addEventListener('mbu-art-mount', e => {
    if (e.defaultPrevented || IS_EVENT) return;
    let d = null; try { d = JSON.parse(e.detail); } catch (x) { return; }
    const id = d && d.release; if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return;
    if (_grp) { if (opsCount()) { asLog.info('Embed: a release group\'s changes staged, the page loads'); return; } grpExit(true); }   // the release group's gallery gives the gallery back
    if (!VIEW_ONLY && !_embedded) { asLog.info(`Embed: asked for ${id} on ${id === MBID ? 'its own' : 'another'} cover-art page`); if (id === MBID) e.preventDefault(); return; }
    if (_embedded && id === MBID && (_embedOk || _embedBusy)) { e.preventDefault(); const slot = document.getElementById('as-slot'); asLog.info(`Embed: shown again (${_embedOk ? 'loaded' : 'loading'}, ${MODEL.length} images, slot ${slot ? 'yes' : 'no'}, gallery ${root.parentNode === slot ? 'already in it' : 'moved in'})`); if (slot && root.parentNode !== slot) slot.appendChild(root); return; }
    if (_embedded && opsCount()) { asLog.info('Embed: changes staged, the page loads'); return; }
    asLog.info(`Embed: starts ${id}${_embedded ? ' (was ' + MBID + ', ' + (_embedOk ? 'loaded' : 'failed') + ')' : ''}`);
    e.preventDefault();
    embedArt(id);
  });
  async function embedArt(id) {
    _embedOk = false; _embedBusy = true;
    try { await embedArtIn(id); if (id === MBID) _embedOk = true; }
    catch (x) { asLog.error('Showing the art in Event Horizon failed, loading its page: ' + ((x && x.stack) || (x && x.message) || x)); if (id === MBID) location.assign(`${ENT.base}/${ENT.art}`); }
    finally { if (id === MBID) _embedBusy = false; }
  }
  async function embedArtIn(id) {
    if (_lb) closeLightbox();
    MODEL.forEach(it => { if (it._file) try { URL.revokeObjectURL(it._file); } catch (x) {} });
    MBID = id; ENT = entOf(id); R = ENT.base; CAA = ENT.archive;
    VIEW_ONLY = QUIET = false; _embedded = true; _showOrig = false;   // not saved: the setting is the cover-art page's
    _urlRels = _urlRelsInflight = _provLinks = _aiRel = null; PAGE_DOC = document.implementation.createHTMLDocument('');   // no links of the last release until this one's page is read _iaDark = _iaDown = ''; _caaDarkened = false;
    MODEL = []; _mounted = false; _loadingArt = true;
    render(); applyOriginal();   // the loader in the slot at once
    let doc = null;
    try {
      const r = await mbnFetch(`${ENT.base}/${ENT.art}`, { credentials: 'same-origin' }, { log: (l, m) => asLog[l === 'warn' ? 'warn' : 'info'](m) });
      asLog.info(`Embed: cover-art page read: ${r ? r.status : 'no answer'}`);
      if (r && r.ok) doc = new DOMParser().parseFromString(await r.text(), 'text/html');
    } catch (x) { asLog.info('Embed: reading the cover-art page failed: ' + ((x && x.message) || x)); }
    if (id !== MBID) { asLog.info('Embed: another release was asked for meanwhile'); return; }
    if (!doc) { location.assign(`${ENT.base}/${ENT.art}`); return; }
    PAGE_DOC = doc; exposeApi();
    await loadArt(doc);
    const slot = document.getElementById('as-slot');
    asLog.info(`Embed: done, ${MODEL.length} images, gallery ${!root.isConnected ? 'detached' : slot && slot.contains(root) ? 'in the slot' : 'outside the slot'}, ${root.querySelectorAll('.as-card').length} cards`);
  }

  // ── #1116 a release group's artwork, read-only, in Event Horizon's Artwork tab (#as-gslot) ─────────────
  // Event Horizon reads every release's listing and hashes the images; each step it sends the whole snapshot
  // (mbu-art-group), and this draws it: look-alikes of a type merged across releases, booklets one stack per
  // release, grouped by type, release or not at all. See DEVELOP.md.
  const GV = { rm: new Map(), rmRg: '', dims: new Map(), d: null, by: 'release', merge: true, book: false, pdf: false, sel: new Set(), el: null, dl: '', menu: false, html: '',
    edit: false,   // editing: Art Station's own gallery over every release's images (grpEnter)
    view: 'all', rf: 'all', sheet: 'sections' };   // #1191 editing shows One release or All; the rail's filter
  const GV_BOOK = ['Booklet', 'Liner', 'Poster'];
  const GV_ORDER = ['Front', 'Back', 'Booklet', 'Medium', 'Tray', 'Obi', 'Spine', 'Track', 'Liner', 'Sticker', 'Poster', 'Panel', 'Top', 'Bottom', 'Matrix/Runout', 'Watermark', 'Raw/Unedited', 'Other', 'PDF'];
  const gvHam = (a, b, at = 0) => { let n = 0; for (let i = at; i < at + 16; i++) { let x = parseInt(a[i], 16) ^ parseInt(b[i], 16); while (x) { n += x & 1; x >>= 1; } } return n; };
  // look-alikes: the whole image's difference hash close, or the average hash of its middle (Event Horizon sends
  // both, 32 hex digits): two scans of one cover cropped differently are far apart in the first, close in the second
  const gvLike = (a, b) => gvHam(a, b) <= 10 || (a.length >= 32 && b.length >= 32 && gvHam(a, b, 16) <= 8);
  const gvRelLabel = r => [r.date, r.country, r.catno].filter(Boolean).join(' ') || r.rel || r.id;
  // a release's format, as Event Horizon draws it (its kind: disc, vinyl, digital, cassette, reel, usb, other)
  const GV_FMT = {
    digital: '<path d="M8 25h16a6 6 0 0 0 .8-11.95A9 9 0 0 0 7.4 15.2 5 5 0 0 0 8 25z"/>',
    vinyl: '<circle cx="14" cy="17" r="11.5"/><circle cx="14" cy="17" r="7.5" stroke-width="1.5"/><circle cx="14" cy="17" r="3.2" fill="currentColor"/><path d="M28 3v11l-6 6"/><circle cx="28" cy="3.5" r=".6" fill="currentColor"/>',
    cassette: '<rect x="3" y="7" width="26" height="18" rx="2.5"/><circle cx="11" cy="15" r="2.6"/><circle cx="21" cy="15" r="2.6"/><path d="M11 12.4h10M9 25l2-4h10l2 4"/>',
    reel: '<circle cx="9" cy="12" r="6.5"/><circle cx="23" cy="12" r="6.5"/><circle cx="9" cy="12" r="1.6" fill="currentColor"/><circle cx="23" cy="12" r="1.6" fill="currentColor"/><path d="M9 18.5l3 8.5h8l3-8.5"/>',
    usb: '<rect x="10" y="12" width="12" height="17" rx="2.5"/><path d="M12 12V4h8v8"/><path d="M14.5 7.5h0M17.5 7.5h0" stroke-width="2.4"/>',
    other: '<rect x="4" y="4" width="24" height="24" rx="5"/><path d="M11 16h0M16 16h0M21 16h0" stroke-width="3"/>',
    disc: '<circle cx="16" cy="16" r="13"/><circle cx="16" cy="16" r="3.5"/><path d="M16 7a9 9 0 0 1 9 9" opacity=".55"/>',
  };
  const gvFmt = k => GV_FMT[k] ? `<svg width="18" height="18" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${GV_FMT[k]}</svg>` : '';
  const GV_SVG = {
    pdf: '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><path d="M8.5 15h7M8.5 18h5"/></svg>',
    dl: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>',
    type: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor"/></svg>',
    release: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/></svg>',
    none: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/></svg>',
    merge: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    book: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h14v-4"/></svg>',
    doc: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  };
  // every image of every read release, in release order
  function gvItems(d) {
    const out = [];
    for (const r of d.releases || []) {
      for (const im of r.images || []) {
        const types = im.types || [], comment = im.comment || '';
        const t0 = types[0] || 'Other', image = im.image || '', th = im.thumbnails || {};
        out.push({ key: r.id + ':' + im.id, id: String(im.id), r, types, t0, comment,
          image, thumb: th['500'] || th.large || th['250'] || image,
          pdf: /\.pdf$/i.test(image), book: GV_BOOK.includes(t0), hash: (d.hashes || {})[im.id] || '' });
      }
    }
    return out;
  }
  // ── editing the whole group: Art Station's own gallery (MODEL, its toolbar, the commit window) over every release's
  // images, each knowing its release (_rel, _R); types, comments and removals in any grouping, the order grouped by release
  const grpSig = d => (d.releases || []).map(r => r.id + ':' + (r.images || []).map(i => `${i.id}/${(i.types || []).join(',')}/${i.comment || ''}`).join(';')).join('|');
  // MODEL from Event Horizon's snapshot. What a run put in (_grp.done) is kept on top until the archive, which lags,
  // shows it too
  // #787 the group's removals open for votes, one read of its open-edits page: marked on the tiles and the cards
  async function gvLoadRm() {
    const rg = GV.d && GV.d.rg; if (!rg) return;
    GV.rmRg = rg;
    let l = null; try { l = await readOpenRemovals('/release-group/' + rg); } catch (e) { asLog.debug('Open removals: ' + (e && e.message)); }
    if (!l || !GV.d || GV.d.rg !== rg) return;
    GV.rm = new Map(l.map(x => [x.rid + ':' + x.id, { edit: x.edit, until: x.until }]));
    if (l.length) asLog.info(`Open removals: ${l.length} image${l.length === 1 ? '' : 's'} in the group with a remove edit open for votes`);
    GV.html = ''; gvRender();
    if (_grp) {
      MODEL.forEach(it => { const o = GV.rm.get(it._rel + ':' + it.id); it._rmOpen = o; if (o && it._del && !it._mcOffer) it._del = false; });
      render();
    }
  }
  function grpModel() {
    const d = GV.d, done = _grp.done, sel = new Set(MODEL.filter(x => x._sel).map(x => x.id)), out = [];
    const was = new Map(MODEL.map(x => [String(x.id), x]));   // what is measured stays measured
    _grp.rels = new Map(); _gvCaa = new Map();
    for (const r of d.releases || []) {
      const ids = (r.images || []).map(i => String(i.id));
      for (const [id, rid] of [...done.rm]) if (rid === r.id && !ids.includes(id)) done.rm.delete(id);
      let ims = (r.images || []).filter(i => done.rm.get(String(i.id)) !== r.id);
      _grp.rels.set(r.id, r);   // an empty release too: something can be added to it
      const now = ims.map(i => String(i.id)), ord = done.ord.get(r.id);
      if (ord) {
        if (ord.filter(id => now.includes(id)).join('|') === now.join('|')) done.ord.delete(r.id);
        else ims = ims.slice().sort((a, b) => ord.indexOf(String(a.id)) - ord.indexOf(String(b.id)));
      }
      for (const im of ims) {
        const id = String(im.id), e = done.ed.get(id), image = im.image || '';
        let types = (im.types || []).slice(), comment = im.comment || '';
        if (e) { if (e.types.join('|') === types.join('|') && e.comment === comment) done.ed.delete(id); else { types = e.types.slice(); comment = e.comment; } }
        // the archive the listing names (the sandbox's differs from production's), from a thumbnail's or the image's URL
        const th = im.thumbnails || {}, u = th['250'] || th.small || image;
        _gvCaa.set(id, /\/release\/[0-9a-f-]{36}\/[^/]+$/i.test(u) ? u.replace(/\/[^/]+$/, '').replace(/^http:/, 'https:') : CAA_ORIGIN + '/release/' + r.id);
        const p = was.get(id) || {};
        out.push({ id, types, comment, order: out.length, w: p.w || 0, h: p.h || 0, _noDim: p._noDim, bytes: SIZES.get(id) || 0, fmt: FORMATS.get(id) || fileFormat(image), _del: false, _new: false, _pending: false,
          _pdf: /\.pdf(\?|$)/i.test(image), _img: image, _origTypes: types.slice(), _origComment: comment, _origOrder: out.length,
          _rel: r.id, _R: '/release/' + r.id, _relLabel: gvRelLabel(r), _sel: sel.has(id), _rmOpen: GV.rm.get(r.id + ':' + id) });
      }
      // what a run uploaded, until the listing names it
      for (const [id, it] of [...done.add]) {
        if (it._rel !== r.id) continue;
        if (ids.includes(id)) { done.add.delete(id); continue; }
        it.order = out.length; out.push(it);
      }
    }
    if (!_grp.rels.has(_grp.cur)) _grp.cur = (d.releases || [])[0] ? d.releases[0].id : '';
    MODEL = out; _grp.sig = grpSig(d);   // measured as the cards come into view (grpMeasure): there are many originals
    asLog.debug(`Group gallery: ${MODEL.length} images on ${_grp.rels.size} releases in the gallery`);
  }
  // ── #1191 a release set: the rail of its releases, One (a release's gallery) / All (every release in one scroll),
  // adding to any release. Each image knows its release (_rel, _R); the toolbar's adding works on _grp.cur.
  const grpRel = rid => (_grp && _grp.rels.get(rid)) || null;
  // a new image's release: a drop's target, else the release the gallery shows or the rail has focused
  function grpTag() {
    if (!_grp) return {};
    const rid = _grp.to || _grp.cur, r = grpRel(rid);
    return { _rel: rid, _R: '/release/' + rid, _relLabel: r ? gvRelLabel(r) : rid };
  }
  // the release the toolbar's adding (sources, picker, drop zone) works on, as an embedded release's is set
  function grpUse(rid) {
    if (!_grp || !rid) return;
    _grp.cur = rid;
    if (rid === MBID) return;
    MBID = rid; ENT = entOf(rid); R = ENT.base; CAA = ENT.archive;
    _urlRels = _grp.links.get(rid) || null; _urlRelsInflight = _provLinks = _aiRel = null;
    asLog.debug(`Release set: adding goes to ${rid}${_urlRels ? `, ${_urlRels.length} link(s) known` : ''}`);
  }
  // every release's links, one ws/2 read per 100 releases when the set opens (approved, #1191): sourcing on a
  // release then needs no request of its own
  async function grpLinks() {
    const g = _grp; if (!g || g.linksRead || !GV.d || !GV.d.rg) return;
    g.linksRead = true;
    const log = (lv, m) => asLog[lv === 'warn' ? 'warn' : 'info'](m);
    for (let off = 0, total = 1; _grp === g && off < total;) {
      const label = `/ws/2/release?release-group=${GV.d.rg}&inc=url-rels&offset=${off}`;
      let j = null;
      try { const r = await mbnFetch(`${location.origin}/ws/2/release?release-group=${GV.d.rg}&inc=url-rels&limit=100&offset=${off}&fmt=json`, { headers: { Accept: 'application/json' } }, { label, log }); j = r && r.ok ? await r.json() : null; }
      catch (e) { asLog.debug(`Release set: links not read: ${(e && e.message) || e}`); }
      if (!j) { asLog.warn(`Release set: the releases' links could not be read (offset ${off}); each release reads its own when sourced`); break; }
      const rs = j.releases || [];
      total = j['release-count'] || 0;
      for (const rel of rs) g.links.set(rel.id, [...new Set((rel.relations || []).filter(x => !x.ended).map(x => x.url && x.url.resource).filter(Boolean))]);
      if (!rs.length) break;
      off += rs.length;
    }
    if (_grp !== g) return;
    asLog.info(`Release set: links of ${g.links.size} release${g.links.size === 1 ? '' : 's'} read`);
    if (!_urlRels && g.links.has(MBID)) { _urlRels = g.links.get(MBID); _provLinks = null; }
    render();
  }
  // a run's upload becomes an image of its release, kept until the listing names it
  function grpAdded(it) {
    const id = it && it._signed && String(it._signed.image_id); if (!id || !_grp) return;
    const img = _imgCache.get(String(it.id)); if (img) { _imgCache.delete(String(it.id)); _imgCache.set(id, img); }
    Object.assign(it, { id, _new: false, _pending: true, _img: it._file, _origTypes: it.types.slice(), _origComment: it.comment, _origOrder: it.order });
    if (_gvCaa) _gvCaa.set(id, CAA_ORIGIN + '/release/' + it._rel);
    _grp.done.add.set(id, it);
  }
  // a drop: onto the release under the pointer (a rail row, a section), else the one the gallery works on
  const grpDropRel = e => { const t = e.target && e.target.closest && e.target.closest('[data-grprel]'); return t ? t.dataset.grprel : ''; };
  function grpDropOver(e) {
    const rid = grpDropRel(e);
    document.querySelectorAll('.as-grp-over').forEach(x => { if (x.dataset.grprel !== rid) x.classList.remove('as-grp-over'); });
    if (rid) document.querySelectorAll(`[data-grprel="${rid}"]`).forEach(x => x.classList.add('as-grp-over'));
    else if (!_dropZone && GV.view === 'one') { _dropZone = true; _autoDz = true; render(); }
  }
  async function grpDrop(e) {
    document.querySelectorAll('.as-grp-over').forEach(x => x.classList.remove('as-grp-over'));
    const rid = grpDropRel(e) || _grp.cur, r = grpRel(rid);
    _grp.to = rid;
    let n = 0;
    try { n = await addFromDrop(e.dataTransfer); }   // read at once: a drop's files are gone after the event
    finally { if (_grp) _grp.to = ''; }
    asLog.info(`Release set: drop on ${r ? gvRelLabel(r) : rid}: ${n ? 'staged' : 'nothing staged'}`);
    if (!n) { _dropZone = false; render(); }
  }
  // One: the release's gallery alone; All: every release in one scroll, the rail its table of contents
  function grpView(v, rid) {
    if (!_grp) return;
    if (rid) grpUse(rid);
    const was = GV.view;
    GV.view = v; GV.bar = null; _cursorId = null;
    document.documentElement.toggleAttribute('data-as-one', v === 'one');
    asLog.info(`Release set: ${v === 'one' ? 'One, ' + _grp.cur : 'All'}`);
    gvRender(); render();
    if (v === 'all' && rid) grpJumpRel(rid);
    else if (v === 'one' && (was !== 'one' || rid)) { const top = GV.el.getBoundingClientRect().top; if (top < 0) window.scrollBy(0, top - grpPin()); }
  }
  const grpPin = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--eh-pin-h')) || 0;
  function grpJumpRel(rid) {
    const sec = root.querySelector(`.as-sec[data-grprel="${rid}"],.as-fr[data-grprel="${rid}"]`); if (!sec) return;
    const head = GV.el.querySelector('.as-gv-head'), bar = root.querySelector('.as-bar');
    const over = grpPin() + (head ? head.offsetHeight : 0) + (bar ? bar.offsetHeight : 0);
    window.scrollTo(0, Math.max(0, window.scrollY + sec.getBoundingClientRect().top - over - 8));
    _grp.spy = rid; grpSpyPaint();
  }
  // j / k: the next / previous release the rail lists
  function grpStep(d) {
    const rows = [...((GV.el && GV.el.querySelectorAll('.as-rr[data-grprel]')) || [])].map(x => x.dataset.grprel); if (!rows.length) return;
    const at = GV.view === 'all' && _grp.spy ? _grp.spy : _grp.cur;
    const rid = rows[Math.max(0, Math.min(rows.length - 1, rows.indexOf(at) + d))];
    if (GV.view === 'one') grpView('one', rid); else { grpUse(rid); grpRail(); grpJumpRel(rid); }
    const row = GV.el.querySelector(`.as-rr[data-grprel="${rid}"]`); if (row) row.scrollIntoView({ block: 'nearest' });
  }
  // what the rail shows of a release: its front (staged or current), the types it has, what is staged on it
  function grpInfo(rid, staged) {
    const its = MODEL.filter(x => x._rel === rid && !x._del && !x._sourcing).sort((a, b) => a.order - b.order);
    const has = t => its.some(x => x.types.includes(t));
    const front = its.find(x => x.types.includes('Front')) || null;
    return { n: its.filter(x => !x._new).length, front, has, staged: staged.get(rid) || 0 };
  }
  const GRP_RF = [['all', 'All', 'Every release of the set'], ['nofront', 'No front', 'Releases with no Front image, staged or on the release'], ['staged', 'Staged', 'Releases with changes waiting for Enter edit']];
  const GRP_PASS = { all: () => true, nofront: x => !x.i.front, staged: x => x.i.staged > 0 };
  // All's filters while editing: booklet pages, PDFs (#1191)
  const grpFlt = () => GV.view === 'all' && GV.sheet !== 'fronts' && (GV.book || GV.pdf) ? it => (GV.book && it.types.includes('Booklet')) || (GV.pdf && !!it._pdf) : null;
  // All's own part of the bar: Sections or Fronts, and on Sections the booklet / PDF filters
  function grpAllBar(chip) {
    const live = MODEL.filter(x => !x._del && !x._sourcing), nb = live.filter(x => x.types.includes('Booklet')).length, np = live.filter(x => x._pdf).length;
    const sh = GV.sheet === 'fronts' ? 'fronts' : 'sections';
    return `<div class="as-gv-seg">${[['sections', 'Sections', "Each release's images"], ['fronts', 'Fronts', 'A front per release, staged or current']].map(([v, l, tip]) => `<button type="button" data-gvsheet="${v}" aria-pressed="${sh === v}" class="${sh === v ? 'on' : ''}" data-tip="${tip}">${l}</button>`).join('')}</div>`
      + (sh === 'sections' ? chip('book', 'book', 'Booklets only', nb, 'Booklet pages only') + (np ? chip('pdf', 'doc', 'PDF', np, 'PDF booklets only') : '') : '');
  }
  // All's Fronts: a tile per release the rail lists, with its staged or current front. A staged front has the one it
  // replaces in its corner and is dropped with a click; a double-click opens the release in One
  function grpFronts() {
    const staged = new Map(); for (const o of grpPlan()) staged.set(o._rid, (staged.get(o._rid) || 0) + 1);
    const f = GRP_PASS[GV.rf] ? GV.rf : 'all';
    const rels = (GV.d.releases || []).filter(r => _grp.rels.has(r.id)).map(r => ({ r, i: grpInfo(r.id, staged) })).filter(GRP_PASS[f]);
    if (!rels.length) return '<div class="as-grp-empty">No release in this list</div>';
    const src = it => it._new ? it._file : it._pending && it._img ? it._img : thumb(it.id, 500);
    const tile = ({ r, i }) => {
      const fr = i.front, rid = r.id;
      const st = !!fr && (fr._new || !(fr._origTypes || []).includes('Front'));
      const old = st ? MODEL.find(x => x._rel === rid && !x._new && x !== fr && (x._origTypes || []).includes('Front')) : null;
      const dropped = !st && MODEL.some(x => x._rel === rid && x._new && x._del && !x._sourcing && x.types.includes('Front'));
      const sub = [fr && fr.w ? `${fr.w}×${fr.h}` : '', fr && fr._new && fr._provider ? fr._provider : '', r.format].filter(Boolean).join(' · ');
      return `<figure class="as-fr${st ? ' st' : ''}${fr ? '' : ' none'}" data-grprel="${esc(rid)}"${fr ? ` data-frid="${esc(fr.id)}"` : ''}>
        <div class="as-fr-im">${fr ? `<img alt="" loading="lazy" draggable="false" src="${esc(src(fr))}">` : '<span class="as-rr-no">no front</span>'}${old ? `<img class="as-fr-old" alt="" loading="lazy" draggable="false" src="${esc(src(old))}">` : ''}${st ? `<span class="as-fr-tag">${fr._new ? 'staged' : 'made front'}</span>` : dropped ? '<span class="as-fr-tag dr">dropped</span>' : ''}</div>
        <figcaption><b>${esc(gvRelLabel(r))}</b><span>${esc(sub || ' ')}</span></figcaption></figure>`;
    };
    return `<div class="as-fronts">${rels.map(tile).join('')}</div>`;
  }
  // a click on a staged front drops it, unless a second click makes it a double-click (One)
  function grpFrontsWire() {
    const g = root.querySelector('.as-fronts'); if (!g) return;
    let t0 = 0;
    g.addEventListener('click', e => {
      const t = e.target.closest('.as-fr.st[data-frid]'); if (!t || e.detail > 1) { clearTimeout(t0); return; }
      clearTimeout(t0);
      t0 = setTimeout(() => {
        const it = byId(t.dataset.frid); if (!it || !it._new) return;
        it._del = true; it._sel = false; asLog.info(`Release set: the staged front on ${t.dataset.grprel} dropped`); render();
      }, 260);
    });
    g.addEventListener('dblclick', e => { clearTimeout(t0); const t = e.target.closest('.as-fr[data-grprel]'); if (t) grpView('one', t.dataset.grprel); });
  }
  function grpRail() {
    const host = GV.el && GV.el.querySelector('.as-gv-as'); if (!host) return;
    let el = host.querySelector(':scope > .as-gv-rail');
    if (!_grp) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.className = 'as-gv-rail'; host.prepend(el); grpRailWire(el); }
    else if (el !== host.firstElementChild) host.prepend(el);
    const staged = new Map(); for (const o of grpPlan()) staged.set(o._rid, (staged.get(o._rid) || 0) + 1);
    const rels = (GV.d.releases || []).filter(r => _grp.rels.has(r.id)).map(r => ({ r, i: grpInfo(r.id, staged) }));
    const pass = GRP_PASS;
    const f = pass[GV.rf] ? GV.rf : 'all', shown = rels.filter(pass[f]);
    const th = it => !it ? '<span class="as-rr-no">no front</span>' : `<img alt="" loading="lazy" src="${esc(it._new ? it._file : it._pending && it._img ? it._img : thumb(it.id, 250))}">`;
    const mk = (i, t, l) => `<i class="${i.has(t) ? 'on' : ''}" title="${t}${i.has(t) ? '' : ': none'}">${l}</i>`;
    const row = ({ r, i }) => `<div class="as-rr${r.id === _grp.cur ? ' on' : ''}${r.id === _grp.spy && GV.view === 'all' ? ' vis' : ''}" data-grprel="${esc(r.id)}">
      <span class="as-rr-th">${th(i.front)}</span><span class="as-rr-t"><b>${esc(gvRelLabel(r))}</b><span>${esc([r.format, r.label].filter(Boolean).join(' · ') || (r.rel && r.rel !== gvRelLabel(r) ? r.rel : ''))}</span></span>
      <span class="as-rr-m">${mk(i, 'Front', 'F')}${mk(i, 'Back', 'B')}${mk(i, 'Medium', 'M')}<span class="as-rr-n">${i.n}</span>${i.staged ? `<span class="as-rr-st" title="${i.staged} change${i.staged === 1 ? '' : 's'} staged">${i.staged}</span>` : ''}</span></div>`;
    const list = el.querySelector('.as-rr-l'), y = list ? list.scrollTop : 0;
    GV.el.style.setProperty('--as-rail-w', grpRailW() + 'px');
    el.innerHTML = `<div class="as-rr-grip" data-tip="Drag: the rail's width
Double-click: back to the default"></div><div class="as-rr-f">${GRP_RF.map(([v, l, tip]) => `<button type="button" data-grprf="${v}" class="${f === v ? 'on' : ''}" aria-pressed="${f === v}" data-tip="${tip}">${l}<b>${rels.filter(pass[v]).length}</b></button>`).join('')}</div>
      <div class="as-rr-l">${shown.map(row).join('') || '<div class="as-rr-none">No release here</div>'}</div>`;
    el.querySelector('.as-rr-l').scrollTop = y;
  }
  // the rail's width, dragged on its edge and kept (#1191)
  const GRP_RAIL_W = [200, 640];
  const grpRailW = () => Math.max(GRP_RAIL_W[0], Math.min(GRP_RAIL_W[1], +SETTINGS.railW || 380));
  function grpRailWire(el) {
    el.addEventListener('pointerdown', e => {
      const g = e.target.closest('.as-rr-grip'); if (!g || e.button !== 0) return;
      e.preventDefault(); g.setPointerCapture(e.pointerId); g.classList.add('on');
      const x0 = e.clientX, w0 = grpRailW();
      const mv = ev => { SETTINGS.railW = Math.max(GRP_RAIL_W[0], Math.min(GRP_RAIL_W[1], Math.round(w0 + ev.clientX - x0))); GV.el.style.setProperty('--as-rail-w', SETTINGS.railW + 'px'); };
      const up = () => { g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); g.classList.remove('on'); save(); asLog.debug(`Release set: rail ${SETTINGS.railW}px`); };
      g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
    });
    el.addEventListener('dblclick', e => { if (!e.target.closest('.as-rr-grip')) return; SETTINGS.railW = 380; GV.el.style.setProperty('--as-rail-w', '380px'); save(); });
    el.addEventListener('click', e => {
      const fb = e.target.closest('[data-grprf]');
      if (fb) { GV.rf = fb.dataset.grprf; asLog.debug(`Release set: rail shows ${GV.rf}`); if (GV.view === 'all' && GV.sheet === 'fronts') render(); else grpRail(); return; }
      const row = e.target.closest('.as-rr[data-grprel]'); if (!row || !_grp) return;
      const rid = row.dataset.grprel;
      if (GV.view === 'one') { if (rid !== _grp.cur) grpView('one', rid); }
      else { grpUse(rid); grpRail(); grpJumpRel(rid); }
    });
    el.addEventListener('dblclick', e => { const row = e.target.closest('.as-rr[data-grprel]'); if (row && _grp) grpView('one', row.dataset.grprel); });
  }
  // All: the row of the section at the top of the view is marked
  function grpSpyPaint() { if (GV.el) GV.el.querySelectorAll('.as-rr[data-grprel]').forEach(x => x.classList.toggle('vis', GV.view === 'all' && x.dataset.grprel === (_grp && _grp.spy))); }
  let _grpSpyT = 0;
  window.addEventListener('scroll', () => {
    if (!_grp || GV.view !== 'all' || _grpSpyT) return;
    _grpSpyT = requestAnimationFrame(() => {
      _grpSpyT = 0;
      if (!_grp || !root.isConnected) return;
      const head = GV.el && GV.el.querySelector('.as-gv-head'), bar = root.querySelector('.as-bar');
      const line = grpPin() + (head ? head.offsetHeight : 0) + (bar ? bar.offsetHeight : 0) + 24;
      let cur = '';
      for (const s of root.querySelectorAll('.as-sec[data-grprel],.as-fr[data-grprel]')) { if (s.getBoundingClientRect().top <= line) cur = s.dataset.grprel; else break; }
      if (!cur) { const f = root.querySelector('.as-sec[data-grprel],.as-fr[data-grprel]'); cur = f ? f.dataset.grprel : ''; }
      if (cur !== _grp.spy) {
        _grp.spy = cur; grpSpyPaint();
        const row = GV.el.querySelector(`.as-rr[data-grprel="${cur}"]`), l = row && row.closest('.as-rr-l');
        if (row && l) { const a = row.offsetTop - l.offsetTop, b = a + row.offsetHeight; if (a < l.scrollTop || b > l.scrollTop + l.clientHeight) l.scrollTop = a - l.clientHeight / 3; }
      }
    });
  }, { passive: true });
  // the image at the top of the view, below the pinned bars, so Edit and back keep it in place
  function grpTop() {
    const head = GV.el && GV.el.querySelector('.as-gv-head'), bar = GV.edit && root.isConnected && root.querySelector('.as-bar');
    return Math.max(head ? head.getBoundingClientRect().bottom : 0, bar ? bar.getBoundingClientRect().bottom : 0);
  }
  function grpAnchor(sel) {
    const top = grpTop();
    const els = [...document.querySelectorAll(sel)].filter(e => e.offsetParent);
    const e = els.find(x => x.getBoundingClientRect().top >= top - 1) || els.find(x => x.getBoundingClientRect().bottom > top);
    return e && { id: e.dataset.gvid || e.dataset.id, y: e.getBoundingClientRect().top };
  }
  function grpRestore(a, sel, again = true) {
    if (!a) return;
    if (again) requestAnimationFrame(() => grpRestore(a, sel, false));   // once more when the layout has settled
    const e = [...document.querySelectorAll(sel)].find(x => (x.dataset.gvid || x.dataset.id) === String(a.id) && x.offsetParent);
    if (!e) { asLog.debug(`Group gallery: image ${a.id} not in the new view, scroll left as is`); return; }
    window.scrollBy(0, e.getBoundingClientRect().top - Math.max(a.y, grpTop() + 4));   // not under a bar that wasn't there
  }
  const GRP_READ = '.as-gv-body .as-gv-t[data-gvid]', GRP_EDIT = '.as-gv-as #as-root .as-card[data-id]';
  function grpEnter() {
    if (!GV.d || _grp) return;
    if (_embedded && opsCount()) { toast(`The release's gallery has changes staged: submit or drop them first`, 8000); return; }
    if (_lb) closeLightbox();
    const at = grpAnchor(GRP_READ);
    _grp = { done: { rm: new Map(), ed: new Map(), ord: new Map(), add: new Map() }, rels: new Map(), sig: '', sized: new Set(), cur: '', links: new Map(), linksRead: false,
      was: { MBID, ENT, R, CAA, MODEL, VIEW_ONLY, QUIET, _embedded, _mounted, PAGE_DOC, _dropZone, _loadingArt } };
    VIEW_ONLY = QUIET = _embedded = _dropZone = _loadingArt = false;
    PAGE_DOC = document.implementation.createHTMLDocument('');
    MODEL = [];
    document.documentElement.setAttribute('data-as-grp', '');
    document.documentElement.toggleAttribute('data-as-one', GV.view === 'one');
    grpModel();
    grpUse(_grp.cur);
    GV.edit = true; GV.menu = GV.toc = false;
    asLog.info(`Group gallery: editing on, ${MODEL.length} images`);
    gvRender(); render(); grpRestore(at, GRP_EDIT); grpSizes(); grpLinks();
    if (GV.rmRg !== GV.d.rg) gvLoadRm();   // #787, so a removal open for votes isn't entered again (read with the group)
  }
  // false when the person keeps their staged changes
  function grpExit(force) {
    if (!_grp) return true;
    const n = opsCount();
    if (n && !force && !confirm(`Drop ${n} unsubmitted change${n === 1 ? '' : 's'}?`)) return false;
    if (_lb) closeLightbox();
    const at = grpAnchor(GRP_EDIT);
    document.querySelectorAll('.as-pop').forEach(p => p.remove());
    for (const it of MODEL) _imgCache.delete(String(it.id));   // the group's image nodes
    MODEL.forEach(it => { if (it._file && it._new) try { URL.revokeObjectURL(it._file); } catch (x) {} });
    ({ MBID, ENT, R, CAA, MODEL, VIEW_ONLY, QUIET, _embedded, _mounted, PAGE_DOC, _dropZone, _loadingArt } = _grp.was);
    _urlRels = _urlRelsInflight = _provLinks = _aiRel = null;   // the set's last release's links
    document.documentElement.removeAttribute('data-as-one');
    grpUnwatch();
    _grp = null; _gvCaa = null; _cursorId = null;
    document.documentElement.removeAttribute('data-as-grp');
    root.remove();
    GV.edit = false; GV.bar = null; GV.html = '';
    asLog.info(`Group gallery: editing off${n ? `, ${n} change${n === 1 ? '' : 's'} dropped` : ''}`);
    gvRender(); grpRestore(at, GRP_READ);
    if (_embedded && document.getElementById('as-slot')) render();   // the release's gallery goes back to its slot
    return true;
  }
  // the size line under each card, as on a release's page: the dimensions from the original, read as the card comes
  // into view and stays there (a group has hundreds; a card scrolled past isn't read), and the file sizes from one archive.org read per release
  let _grpIO = null;
  const _grpDwell = new Map(), GRP_DWELL = 500;   // ms a card must stay in view before its original is read
  function grpUnwatch() { if (_grpIO) _grpIO.disconnect(); _grpDwell.forEach(clearTimeout); _grpDwell.clear(); }
  function grpMeasure() {
    if (!_grpIO) _grpIO = new IntersectionObserver(es => {
      for (const e of es) {
        const c = e.target;
        if (!e.isIntersecting) { clearTimeout(_grpDwell.get(c)); _grpDwell.delete(c); continue; }
        if (_grpDwell.has(c)) continue;
        _grpDwell.set(c, setTimeout(() => {
          _grpDwell.delete(c);
          if (!_grpIO || !c.isConnected) return;
          _grpIO.unobserve(c); const it = byId(c.dataset.id); if (it && !it.w) measure(it);
        }, GRP_DWELL));
      }
    });
    grpUnwatch();
    root.querySelectorAll('.as-card[data-id]').forEach(c => { const it = byId(c.dataset.id); if (it && !it.w && !it._noDim && !it._pdf) _grpIO.observe(c); });
  }
  async function grpSizes() {
    const g = _grp; if (!g) return;
    const rels = [...g.rels.keys()].filter(r => !g.sized.has(r)); let i = 0;
    rels.forEach(r => g.sized.add(r));
    const one = async () => {
      for (let rid; _grp === g && (rid = rels[i++]);) {
        try {
          const j = await mbnLog(`https://archive.org/metadata/mbid-${rid}`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) }, { entity: 'release' }).then(r => r.ok ? r.json() : null);
          for (const f of (j && j.files) || []) {
            if (f.source !== 'original' || !f.size) continue;
            const m = String(f.name).match(/-(\d+)\.[a-z0-9]+$/i);
            if (m) { SIZES.set(m[1], +f.size); if (fileFormat(f.name)) FORMATS.set(m[1], fileFormat(f.name)); }
          }
          if (_grp !== g) return;
          MODEL.filter(it => it._rel === rid).forEach(it => { const b = SIZES.get(String(it.id)), t = FORMATS.get(String(it.id)); if (t) it.fmt = t; if (b) it.bytes = b; if (b || t) refreshDim(it); });
        } catch (e) { asLog.debug(`Group gallery: archive.org sizes of ${rid} unavailable: ${(e && e.message) || e}`); }
      }
    };
    await Promise.all([one(), one(), one()]);
    if (_grp === g && rels.length) asLog.debug(`Group gallery: file sizes of ${rels.length} release${rels.length === 1 ? '' : 's'} read`);
  }
  // a new snapshot: the gallery reads it when nothing is staged (else it would undo the person's work)
  function grpSnapshot() {
    if (!_grp) return;
    if (grpSig(GV.d) !== _grp.sig && !opsCount()) { grpModel(); render(); grpSizes(); return; }
    const host = GV.el && GV.el.querySelector('.as-gv-as'); if (host && root.parentNode !== host) render();
  }
  // removals, edits, and a reorder per release whose order changed; each label says the release
  function grpPlan() {
    const plan = [];
    // uploads, each to its own release (a set's empty releases too)
    for (const it of MODEL.filter(x => x._new && !x._del && !x._sourcing)) {
      const what = `Add ${it.types[0] || 'new image'}${it.comment ? ` “${it.comment}”` : ''}`;
      plan.push({ label: `${it._relLabel}: ${what} (upload)`, what, rel: it._relLabel, kind: 'add', it, _it: it, _rid: it._rel, run: (m, dry, report) => runAdd(it, m, dry, report) });
    }
    for (const it of MODEL.filter(x => x._del && !x._new)) plan.push({ label: `${it._relLabel}: Remove ${it._origTypes[0] || ITEM}`, what: `Remove ${it._origTypes[0] || ITEM}`, rel: it._relLabel, id: it.id, kind: 'remove', _it: it, _rid: it._rel, build: m => buildRemove(it, m) });
    for (const it of MODEL.filter(x => !x._del && !x._new && (x.comment !== x._origComment || x.types.join('|') !== x._origTypes.join('|')))) {
      const ch = [];
      if (it.types.join('|') !== it._origTypes.join('|')) ch.push(`type → ${it.types.join(', ') || '(none)'}`);
      if (it.comment !== it._origComment) ch.push(`comment → ${it.comment ? `“${it.comment}”` : '(cleared)'}`);
      plan.push({ label: `${it._relLabel}: Edit ${it._origTypes[0] || ITEM}: ${ch.join(', ')}`, what: `Edit ${it._origTypes[0] || ITEM}: ${ch.join(', ')}`, rel: it._relLabel, id: it.id, kind: 'edit', _it: it, _rid: it._rel, build: m => buildEdit(it, m) });
    }
    for (const r of _grp.rels.values()) {
      const ex = MODEL.filter(it => it._rel === r.id && !it._del && !it._new), all = MODEL.filter(it => it._rel === r.id && !it._del && !it._sourcing);
      if (all.length < 2) continue;
      const now = ex.slice().sort((a, b) => a.order - b.order).map(it => it.id).join(','), orig = ex.slice().sort((a, b) => a._origOrder - b._origOrder).map(it => it.id).join(',');
      if (now !== orig || all.some(it => it._new)) plan.push({ label: `${gvRelLabel(r)}: Reorder ${ITEMS}`, what: `Reorder ${ITEMS}`, rel: gvRelLabel(r), kind: 'reorder', _rid: r.id, build: m => buildReorder(m, r.id) });
    }
    return plan;
  }
  if (mbuTestHooks()) (window.__asTest || (window.__asTest = {})).grp = { plan: () => _grp ? grpPlan().map(o => ({ kind: o.kind, rid: o._rid })) : null, cur: () => _grp ? _grp.cur : null, mbid: () => MBID, links: () => _grp ? _grp.links.size : -1 };   // test hook only (#1191)
  // after a live run: what went in becomes the gallery's own (kept over the archive until it catches up), and Event
  // Horizon reads those releases again
  function gvAfterRun(plan, meta) {
    if (meta.dry || !_grp) return;
    const rels = new Set(), done = _grp.done;
    for (const o of plan) {
      if (o._err || !o._rid) continue;
      rels.add(o._rid);
      if (o.kind === 'add') grpAdded(o._it);
      else if (o.kind === 'remove') { done.rm.set(String(o.id), o._rid); MODEL = MODEL.filter(x => x !== o._it); }
      else if (o.kind === 'edit') { const it = o._it; it._origTypes = it.types.slice(); it._origComment = it.comment; done.ed.set(String(it.id), { types: it.types.slice(), comment: it.comment }); }
      else if (o.kind === 'reorder') {
        const seq = MODEL.filter(it => it._rel === o._rid).sort((a, b) => a.order - b.order);
        seq.forEach(it => { it._origOrder = it.order; });
        done.ord.set(o._rid, seq.filter(it => !it._del).map(it => String(it.id)));
      }
    }
    asLog.info(`Group gallery: committed on ${rels.size} release${rels.size === 1 ? '' : 's'}, reading them again`);
    gvLoadRm();
    render();
    for (const rid of rels) document.dispatchEvent(new CustomEvent('mbu-art-group-edit', { detail: JSON.stringify({ rg: GV.d.rg, release: rid, now: true }) }));
  }
  // tiles: look-alikes of a type merged (when on), booklet pages one stack per release, PDFs alone
  function gvTiles(d) {
    const items = gvItems(d), tiles = [], stacks = new Map(), byType = new Map();
    // grouped by release, each release keeps its own images: look-alikes merge only within one
    const mk = it => GV.by === 'release' ? it.r.id + '|' + it.t0 : it.t0;
    for (const it of items) {
      if (it.pdf) { tiles.push({ key: it.key, kind: 'pdf', t0: 'PDF', items: [it] }); continue; }
      if (it.book) {
        let st = stacks.get(it.r.id);
        if (!st) { st = { key: 'bk:' + it.r.id, kind: 'stack', t0: 'Booklet', items: [] }; stacks.set(it.r.id, st); tiles.push(st); }
        st.items.push(it); continue;
      }
      let t = null;
      if (GV.merge && it.hash) { const ts = byType.get(mk(it)) || []; t = ts.find(x => x.items.some(y => y.hash && gvLike(y.hash, it.hash))) || null; }
      if (t) { t.items.push(it); continue; }
      t = { key: it.key, kind: 'img', t0: it.t0, items: [it] };
      tiles.push(t);
      if (!byType.has(mk(it))) byType.set(mk(it), []);
      byType.get(mk(it)).push(t);
    }
    for (const t of tiles) t.n = new Set(t.items.map(x => x.r.id)).size;
    const area = it => { const z = GV.dims.get(it.id); return z ? z.w * z.h : 0; };
    for (const t of tiles) if (t.kind === 'img' && t.items.length > 1) t.items = t.items.map((x, i) => [x, i]).sort((a, b) => area(b[0]) - area(a[0]) || a[1] - b[1]).map(a => a[0]);
    tiles.cut = tiles.reduce((a, t) => a + (t.kind === 'img' ? t.items.length - 1 : 0), 0);   // images folded into another
    return { items, tiles };
  }
  const gvShown = tiles => (GV.book || GV.pdf) ? tiles.filter(t => (GV.book && t.kind === 'stack') || (GV.pdf && t.kind === 'pdf')) : tiles;
  function gvSections(tiles) {
    if (GV.by === 'none') return [{ name: '', tiles }];
    if (GV.by === 'release') {
      const m = new Map();
      for (const r of GV.d.releases || []) if (r.images && r.images.length) m.set(r.id, { id: r.id, name: gvRelLabel(r), icon: gvFmt(r.kind), sub: r.format || r.label ? [r.format, r.label].filter(Boolean).join(' · ') : (r.rel && gvRelLabel(r) !== r.rel ? r.rel : ''), tiles: [] });
      for (const t of tiles) { const sec = m.get(t.items[0].r.id); if (sec) sec.tiles.push(t); }
      return [...m.values()].filter(x => x.tiles.length);
    }
    const m = new Map();
    for (const t of tiles) { if (!m.has(t.t0)) m.set(t.t0, { name: t.t0, tiles: [] }); m.get(t.t0).tiles.push(t); }
    const rank = n => { const i = GV_ORDER.indexOf(n); return i < 0 ? GV_ORDER.length - 1.5 : i; };
    return [...m.values()].sort((a, b) => rank(a.name) - rank(b.name));
  }
  const gvRmChip = t => {
    const o = t.items.map(it => GV.rm.get(it.r.id + ':' + it.id)).filter(Boolean);
    if (!o.length) return '';
    const d = Math.min(...o.map(x => Math.ceil((x.until - Date.now()) / 86400000)));
    const left = isNaN(d) ? '' : d <= 0 ? ' · closing' : ` · ${d} day${d === 1 ? '' : 's'}`;
    return `<span class="as-rmopen as-gv-rm" data-tip="${o.length === t.items.length ? '' : `${o.length} of ${t.items.length}: `}a removal open for votes${o.length === 1 ? `, edit #${esc(o[0].edit)}` : ''}">${o.length > 1 ? o.length + ' removals' : 'removal'} open${left}</span>`;
  };
  // Merge off: Event Horizon stops hashing look-alikes until it is on again
  const gvHashTell = () => { if (GV.d && GV.d.rg) document.dispatchEvent(new CustomEvent('mbu-art-group-pause', { detail: JSON.stringify({ rg: GV.d.rg, nohash: !GV.merge }) })); };
  function gvTileHtml(t, si) {
    const it = t.items[0];
    // a PDF booklet's page count, when its comment gives one ("12 pages"), marked as a stack's is
    const pdfPages = t.kind === 'pdf' && +((String(it.comment || '').match(/\b(\d{1,4})\s*(?:pages?|pp\.?)(?![a-z])/i) || [])[1]) || 0;
    const cap = t.kind === 'stack' ? (GV.by === 'release' ? 'Booklet' : `${gvRelLabel(it.r)} · ${t.items.length} page${t.items.length === 1 ? "" : "s"}`)
      : GV.by === 'type' ? (t.n > 1 ? `${t.n} releases` : gvRelLabel(it.r)) + (it.comment ? ' · ' + it.comment : '')
      : it.types.join(', ') + (it.comment ? ' · ' + it.comment : '');
    const pic = t.kind === 'pdf' ? `<span class="as-gv-doc">${GV_SVG.pdf}<b>PDF</b></span>` : `<img loading="lazy" draggable="false" alt="" src="${esc(it.thumb)}"${it.pdf || it.thumb === it.image ? '' : ` data-full="${esc(it.image)}"`}>`;
    return `<figure class="as-gv-t${t.kind === 'stack' ? ' stk' : ''}" data-gvk="${esc(t.key)}" data-gvid="${esc(it.id)}" data-gvs="${si}">
      <div class="as-gv-im">${pic}${t.n > 1 ? `<span class="as-gv-n">×${t.n}</span>` : ''}${t.kind === 'stack' ? `<span class="as-gv-n">${t.items.length} page${t.items.length === 1 ? "" : "s"}</span>` : ''}${pdfPages ? `<span class="as-gv-n">${pdfPages} page${pdfPages === 1 ? '' : 's'}</span>` : ''}<span class="as-selmark">✓</span>${gvRmChip(t)}</div>
      <figcaption>${esc(cap)}</figcaption></figure>`;
  }
  function gvNote(d, all, tiles) {
    const p = d.progress || {}, live = !d.wait && (p.read < p.total || (!p.hashed && GV.merge));
    const btn = live && (p.busy || p.paused) ? `<button type="button" class="as-gv-pause" data-gvpause>${p.paused ? GV_SVG.play + ' Resume' : GV_SVG.pause + ' Pause'}</button>` : '';
    const nRel = (d.releases || []).filter(r => r.images && r.images.length).length;
    const txt = d.wait ? 'Reading the releases…'
      : p.read < p.total ? `Reading ${p.read} of ${p.total} releases${p.paused ? ' · paused' : ''}`
      : !p.hashed && GV.merge ? `Merging look-alikes${p.ht ? ` ${p.hn || 0}/${p.ht}` : '…'}${p.paused ? ' · paused' : ''}`
      : !all.length ? 'No release in this group has artwork.'
      : `${all.length} image${all.length === 1 ? '' : 's'} on ${nRel} release${nRel === 1 ? '' : 's'}${!GV.merge ? '' : !tiles.cut ? ' · no look-alikes' : ` · ${tiles.cut} look-alike${tiles.cut === 1 ? '' : 's'} merged`}`;
    return `<span class="as-gv-txt">${esc(txt)}</span>${btn}${GV.dl ? `<span class="as-gv-dlnote">${esc(GV.dl)}</span>` : ''}`;
  }
  function gvRender() {
    const d = GV.d, el = GV.el; if (!d || !el) return;
    const { items, tiles } = gvTiles(d), shown = gvShown(tiles), secs = gvSections(shown), p = d.progress || {};
    GV.secs = secs;
    for (const k of [...GV.sel]) if (!tiles.some(t => t.key === k)) GV.sel.delete(k);
    const L = t => `<span class="as-gv-l">${t}</span>`;   // a label: hidden when the bar would wrap (gvFitHead)
    const seg = (v, l) => `<button type="button" data-gvby="${v}" aria-pressed="${GV.by === v}" class="${GV.by === v ? 'on' : ''}" data-tip="Group by ${l.toLowerCase()}">${GV_SVG[v]}${L(l)}</button>`;
    const chip = (k, ico, l, n, tip) => `<button type="button" class="as-gv-chip${GV[k] ? ' on' : ''}" data-gvchip="${k}" aria-pressed="${GV[k]}" data-tip="${tip}">${GV_SVG[ico]}${L(l)}${n ? `<span>${n}</span>` : ''}</button>`;
    const nb = tiles.filter(t => t.kind === 'stack').length, np = tiles.filter(t => t.kind === 'pdf').length;
    const bar = `<div class="as-gv-bar"><span class="as-gv-lbl">Group by</span><div class="as-gv-seg">${seg('release', 'Release')}${seg('type', 'Type')}${seg('none', 'None')}</div>${GV.by === 'none' || GV.edit ? '' : `<div class="as-gv-toc"><button type="button" class="as-gv-chip${GV.toc ? ' on' : ''}" data-gvtoc aria-expanded="${!!GV.toc}" data-tip="Jump to a ${GV.by === 'release' ? 'release' : 'type'}">${GV_TOC_SVG}${L('Jump to')}</button><div class="as-gv-menu as-gv-tocm${GV.toc ? ' open' : ''}"></div></div>`}
      ${GV.edit ? '' : chip('merge', 'merge', 'Merge look-alikes', 0, `Merge look-alikes
Copies of one image across releases show as one`) + chip('book', 'book', 'Booklets only', nb, 'Booklets only')}${np && !GV.edit ? chip('pdf', 'doc', 'PDF', np, 'PDF booklets only') : ''}
      <button type="button" class="as-gv-chip as-gv-edc${GV.edit ? ' on' : ''}" data-gvedmode aria-pressed="${GV.edit}"${GV.edit || (!d.wait && !(p.read < p.total)) ? '' : ' disabled'} data-tip="${GV.edit ? `Stop editing
Staged changes are dropped (it asks first)` : `Edit every release's art here, in Art Station's gallery
Types, comments and removals in any grouping; the order grouped by release`}">${GV_SVG.edit}${L('Edit')}</button>${GV.edit ? `<div class="as-gv-seg">${[['one', 'One', 'A single release, with adding: drop, picker, sources\nj / k: the next / previous release'], ['all', 'All', 'Every release in one scroll; the rail jumps to one\nDouble-click a rail row: that release alone']].map(([v, l, tip]) => `<button type="button" data-gvview="${v}" aria-pressed="${GV.view === v}" class="${GV.view === v ? 'on' : ''}" data-tip="${tip}">${l}</button>`).join('')}</div>` : ''}${GV.edit && _grp && GV.view === 'all' ? grpAllBar(chip) : ''}
      <span class="as-gv-sp"></span><span class="as-size" data-tip="${SIZE_TIP}">${TILE_SIZES.map(([n], i) => `<button type="button" data-gvsize="${i}" class="${i === tileIdx() ? 'on' : ''}" aria-label="${n}">${tileIcon(i)}</button>`).join('')}</span><div class="as-gv-dlw"><button type="button" class="as-gv-dl" data-gvdl${items.length ? '' : ' disabled'}>${GV_SVG.dl}${L('Download zip')}</button>
      <div class="as-gv-menu${GV.menu ? ' open' : ''}"><button type="button" data-gvzip="sel"${GV.sel.size ? '' : ' disabled'}>Selected (${GV.sel.size})</button><button type="button" data-gvzip="big">Largest of each (${shown.length})</button><button type="button" data-gvzip="all">Everything (${items.length})</button></div></div></div>
      <div class="as-gv-note">${gvNote(d, items, tiles)}</div>`;
    const body = secs.map((sec, si) => `<section class="as-gv-sec">${sec.name ? `<h3>${sec.icon || ''}<span>${esc(sec.name)}</span>${sec.sub ? `<span class="as-gv-sub">${esc(sec.sub)}</span>` : ''}<span class="as-gv-cnt">${sec.tiles.length}</span>${sec.id ? `<a class="as-gv-edit" href="/release/${esc(sec.id)}/cover-art" target="_blank" rel="noopener" data-gvedit="${esc(sec.id)}" data-tip="Edit this release's art
In a new tab; this view reads it again when you come back">${GV_SVG.edit}</a>` : ''}</h3>` : ''}<div class="as-gv-grid">${sec.tiles.map(t => gvTileHtml(t, si)).join('')}</div></section>`).join('');
    // the bar and the tiles are written apart: a progress note or the menu never redraws the images
    // .as-gv-as holds Art Station's gallery while editing (grpEnter), in place of the tiles
    if (!el.firstChild) el.innerHTML = '<div class="as-gv-head"></div><div class="as-gv-as"></div><div class="as-gv-body"></div>';
    if (!GV.headRO && window.ResizeObserver) { GV.headRO = new ResizeObserver(() => el.style.setProperty('--as-gv-headh', el.querySelector('.as-gv-head').getBoundingClientRect().height + 'px')); GV.headRO.observe(el.querySelector('.as-gv-head')); }
    if (bar !== GV.bar) { GV.bar = bar; el.querySelector('.as-gv-head').innerHTML = bar; gvFitHead(); }
    el.classList.toggle('editing', GV.edit);
    el.querySelector('.as-gv-body').hidden = GV.edit;
    if (!GV.edit && body !== GV.html) { GV.html = body; el.querySelector('.as-gv-body').innerHTML = body; }
    gvSelPaint();
    if (GV.toc) gvTocFill();
    if (GV.merge) gvDimsRead(tiles);
  }
  // a merged tile shows its largest copy: each copy's dimensions from the first bytes of its original (a stream
  // cancelled once the header is read, not the whole file), three at a time
  let gvDimsBusy = false;
  // test hook: each merged tile's copies as shown, with their sizes
  if (mbuTestHooks()) (window.__asTest || (window.__asTest = {})).gvMerged = () => GV.d ? gvTiles(GV.d).tiles.filter(t => t.kind === 'img' && t.items.length > 1).map(t => t.items.map(x => GV.dims.get(x.id) || null)) : [];
  async function gvDimsRead(tiles) {
    const want = tiles.filter(t => t.kind === 'img' && t.items.length > 1).flatMap(t => t.items).filter(it => !GV.dims.has(it.id) && !it.pdf);
    if (gvDimsBusy || !want.length) return;
    gvDimsBusy = true; let i = 0, got = 0;
    const one = async () => {
      for (let it; (it = want[i++]);) {
        GV.dims.set(it.id, null);   // tried
        try {
          const r = await fetch(it.image, { signal: AbortSignal.timeout(20000) });
          if (!r.ok || !r.body) throw new Error('HTTP ' + r.status);
          const rd = r.body.getReader(), parts = []; let n = 0, z = null;
          while (n < 262144) {
            const { done, value } = await rd.read(); if (done) break;
            parts.push(value); n += value.length;
            const b = new Uint8Array(n); let o = 0; for (const p of parts) { b.set(p, o); o += p.length; }
            z = ImageMaximizer.dimensions(b.buffer);
            if (z && z.width) break;
          }
          rd.cancel().catch(() => {});
          if (z && z.width) { GV.dims.set(it.id, { w: z.width, h: z.height }); got++; }
        } catch (e) { asLog.debug(`Group gallery: size of ${it.id} unknown: ${(e && e.message) || e}`); }
      }
    };
    await Promise.all([one(), one(), one()]);
    gvDimsBusy = false;
    asLog.debug(`Group gallery: read the size of ${got} of ${want.length} merged copies`);
    if (got) gvRender();
  }
  // icons only when the labels would wrap the bar, as Art Station's toolbar does (a phone)
  function gvFitHead() { const b = GV.el && GV.el.querySelector('.as-gv-bar'); if (b) mbuFitToolbar(b, { spacer: '.as-gv-sp', gap: 8, pad: 0 }); }
  const GV_TOC_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/></svg>';
  // the sections on screen, read view or Art Station's while editing, with their names and counts
  function gvTocTargets() {
    if (!GV.el) return [];
    if (GV.edit) return [...root.querySelectorAll('.as-sec, .as-grow')].filter(e => e.offsetParent).map(e => ({ e,
      name: (e.querySelector('h3, .as-gl-name') || {}).textContent || '', n: (e.querySelector('.as-cnt, .as-gl-cnt') || {}).textContent || '' }));
    return [...GV.el.querySelectorAll('.as-gv-body .as-gv-sec')].filter(e => e.querySelector('h3')).map(e => ({ e,
      name: [...e.querySelectorAll('h3 > span')].filter(s => !s.matches('.as-gv-cnt')).map(s => s.textContent).join(' · '), n: (e.querySelector('.as-gv-cnt') || {}).textContent || '' }));
  }
  function gvTocFill() {
    const m = GV.el && GV.el.querySelector('.as-gv-tocm'); if (!m) return;
    const ts = gvTocTargets();
    m.innerHTML = ts.length ? ts.map((t, i) => `<button type="button" data-gvjump="${i}" title="${esc(t.name)}"><span>${esc(t.name)}</span><span>${esc(t.n)}</span></button>`).join('') : '<button type="button" disabled>Nothing to jump to</button>';
  }
  // a section's heading just under the pinned bars (Event Horizon's, the gallery's, Art Station's toolbar while editing)
  function gvJump(i) {
    const t = gvTocTargets()[i]; if (!t) return;
    const pin = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--eh-pin-h')) || 0;
    const head = GV.el.querySelector('.as-gv-head'), bar = GV.edit && root.querySelector('.as-bar');
    const over = pin + (head ? head.offsetHeight : 0) + (bar ? bar.offsetHeight : 0);
    window.scrollTo(0, Math.max(0, window.scrollY + t.e.getBoundingClientRect().top - over - 8));
    asLog.debug(`Group gallery: jumped to ${t.name}`);
  }
  const gvSelPaint = () => { if (GV.el) for (const f of GV.el.querySelectorAll('[data-gvk]')) f.classList.toggle('on', GV.sel.has(f.dataset.gvk)); };
  const gvTile = k => { for (const sec of GV.secs || []) { const t = sec.tiles.find(x => x.key === k); if (t) return t; } return null; };
  // the full-screen viewer over a section's tiles (a stack: its pages); the gallery it lent is put back on close
  function gvOpen(t, si) {
    const it = t.items[0];
    if (t.kind === 'pdf') { window.open(it.image, '_blank', 'noopener'); return; }
    const seq = t.kind === 'stack' ? t.items : (GV.secs[si] || { tiles: [t] }).tiles.filter(x => x.kind === 'img').map(x => x.items[0]);
    if (_lb) closeLightbox();
    const was = { MODEL, CAA, VIEW_ONLY, QUIET }, ov0 = document.getElementById('as-lb'), ro = !!(ov0 && ov0.classList.contains('as-lb-ro'));
    VIEW_ONLY = QUIET = true;
    _gvCaa = new Map(seq.map(x => [x.id, CAA_ORIGIN + '/release/' + x.r.id]));
    CAA = CAA_ORIGIN + '/release/' + it.r.id;
    MODEL = seq.map((x, i) => ({ id: x.id, types: x.types, comment: [gvRelLabel(x.r), x.comment].filter(Boolean).join(' · '), _relId: x.r.id, _relLab: gvRelLabel(x.r), _relCmt: x.comment || '', order: i, _img: x.image, _pdf: false }));
    _gvRestore = () => { MODEL = was.MODEL; CAA = was.CAA; VIEW_ONLY = was.VIEW_ONLY; QUIET = was.QUIET; _gvCaa = null; const ov = document.getElementById('as-lb'); if (ov && !ro) ov.classList.remove('as-lb-ro'); };
    asLog.info(`Group gallery: viewer on ${it.id} of ${it.r.id}, ${seq.length} in the row`);
    openLightbox(it.id);
    const ov = document.getElementById('as-lb'); if (ov) ov.classList.add('as-lb-ro');
  }
  // the zip: a folder per release ("1984 JP CP35-3017/booklet-03.jpg")
  async function gvZip(how) {
    const d = GV.d; if (!d || GV.dl) return;
    const { items, tiles } = gvTiles(d), shown = gvShown(tiles);
    let pick;   // [{it, alts}] alts: copies whose largest is kept
    if (how === 'all') pick = items.map(it => ({ it, alts: [it] }));
    else {
      const ts = how === 'sel' ? tiles.filter(t => GV.sel.has(t.key)) : shown;
      pick = ts.flatMap(t => t.kind === 'img' ? [{ it: t.items[0], alts: how === 'big' ? t.items : [t.items[0]] }] : t.items.map(it => ({ it, alts: [it] })));
    }
    if (!pick.length) return;
    const folders = new Map(), usedF = new Set(), cnt = new Map();
    const folder = r => { if (folders.has(r.id)) return folders.get(r.id);
      const b = (gvRelLabel(r) || r.id).replace(/[<>:"|?*\\/]/g, '_').replace(/\s+/g, ' ').trim().slice(0, 80) || r.id;
      let f = b, n = 2; while (usedF.has(f.toLowerCase())) f = `${b} (${n++})`; usedF.add(f.toLowerCase()); folders.set(r.id, f); return f; };
    const ext = u => ((u || '').match(/\.(jpe?g|png|gif|pdf|webp)(?:$|\?)/i) || ['', 'jpg'])[1].toLowerCase().replace('jpeg', 'jpg');
    const total = pick.reduce((a, p) => a + p.alts.length, 0);
    let done = 0, idx = 0; const out = new Array(pick.length).fill(null), failed = [];
    const note = () => { GV.dl = `Downloading ${done} of ${total}`; gvRender(); };
    asLog.info(`Group gallery: zip "${how}", ${pick.length} files from ${total} copies`);
    note();
    const worker = async () => {
      for (let i; (i = idx++) < pick.length;) {
        const p = pick[i]; let best = null, from = p.it;
        for (const a of p.alts) {
          try { const b = await fetchBytes(a.image); if (!best || b.length > best.length) { best = b; from = a; } }
          catch (e) { logErr(`Group zip: ${a.image}`, e); }
          done++; note();
        }
        if (!best) { failed.push(p.it.image); continue; }
        out[i] = { from, data: best };
      }
    };
    try { await Promise.all(Array.from({ length: Math.min(4, pick.length) }, worker)); }
    finally { GV.dl = ''; }
    // named as a release's own download names them ("NN types comment"), NN its place in that release
    const files = out.filter(Boolean).map(o => {
      const r = o.from.r, ims = r.images || [], pos = ims.findIndex(im => String(im.id) === o.from.id) + 1 || ims.length + 1;
      let name = `${folder(r)}/${downloadName(o.from, pos, ext(o.from.image), Math.max(2, String(ims.length).length))}`;
      const b = name.replace(/\.[^.]+$/, ''), e = name.slice(b.length); let n = 2;
      while (cnt.has(name.toLowerCase())) name = `${b} (${n++})${e}`;
      cnt.set(name.toLowerCase(), 1);
      return { name, data: o.data };
    });
    gvRender();
    if (!files.length) { toast('Download failed: no image could be fetched. Try again.', 10000); return; }
    const zipName = ((d.name || d.rg) + ' artwork').replace(/[<>:"|?*\\/]/g, '_').trim() + '.zip';
    const obj = URL.createObjectURL(makeZip(files));
    const a = document.createElement('a'); a.href = obj; a.download = zipName;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(obj), 8000);
    asLog.ok(`Group gallery: saved ${zipName}, ${files.length} files · ${fmtBytes(files.reduce((x, f) => x + f.data.length, 0))}${failed.length ? `, ${failed.length} dropped` : ''}`);
    if (failed.length) toast(`${failed.length} image${failed.length === 1 ? '' : 's'} could not be fetched and ${failed.length === 1 ? 'is' : 'are'} not in the zip`, 8000);
  }
  // the thumbnail size is Art Station's own (the same setting, buttons and gestures as its gallery)
  let gvSzT = null;
  function gvSize(px, keep) {
    SETTINGS.tile = Math.max(120, Math.min(340, px));
    if (GV.el) {
      GV.el.style.setProperty('--as-gv-tile', SETTINGS.tile + 'px');
      const cur = tileIdx(); GV.el.querySelectorAll('[data-gvsize]').forEach((b, i) => b.classList.toggle('on', i === cur));
    }
    GV.bar = null;   // the bar's buttons are drawn with the size marked
    clearTimeout(gvSzT); if (!keep) gvSzT = setTimeout(() => { save(); asLog.debug(`Group gallery: tile ${SETTINGS.tile}px`); }, 250);
  }
  function gvMount(slot) {
    const el = document.createElement('div'); el.className = 'as-gv';
    // a tile whose thumbnail fails shows the original; when that fails too, the release no longer has the image (a
    // listing the archive hasn't rewritten yet still names it)
    el.addEventListener('error', e => {
      const img = e.target; if (!(img instanceof HTMLImageElement) || !img.closest('.as-gv-im')) return;
      if (img.dataset.full && img.getAttribute('src') !== img.dataset.full) { img.src = img.dataset.full; return; }
      const t = img.closest('.as-gv-t'); if (t && !t.classList.contains('gone')) { t.classList.add('gone'); asLog.debug(`Group gallery: image ${t.dataset.gvid} not in the archive, not on its release any more`); }
    }, true);
    el.style.setProperty('--as-gv-tile', SETTINGS.tile + 'px');
    // the pencil opens the release in a new tab (its link does that); Event Horizon is told, to read it again on return
    const edited = e => { const a = e.target.closest('[data-gvedit]'); if (a && GV.d && (e.type === 'click' || e.button === 1)) document.dispatchEvent(new CustomEvent('mbu-art-group-edit', { detail: JSON.stringify({ rg: GV.d.rg, release: a.dataset.gvedit }) })); return !!a; };
    el.addEventListener('auxclick', edited);
    el.addEventListener('click', e => {
      if (edited(e)) return;
      const b = e.target.closest('button');
      if (b && el.contains(b)) {
        if (b.dataset.gvsize) { gvSize(TILE_SIZES[+b.dataset.gvsize][1]); return; }
        if (b.dataset.gvby) { GV.by = b.dataset.gvby; gvRender(); if (_grp) render(); return; }
        if (b.dataset.gvview) { if (_grp && b.dataset.gvview !== GV.view) grpView(b.dataset.gvview, GV.view === 'all' && _grp.spy ? _grp.spy : _grp.cur); return; }
        if (b.dataset.gvchip) { const k = b.dataset.gvchip; GV[k] = !GV[k]; if (k === 'merge') gvHashTell(); gvRender(); if (GV.edit) render(); return; }
        if (b.dataset.gvsheet) { GV.sheet = b.dataset.gvsheet; GV.bar = null; asLog.info(`Release set: All shows ${GV.sheet}`); gvRender(); render(); return; }
        if ('gvedmode' in b.dataset) { if (GV.edit) grpExit(); else grpEnter(); return; }
        if ('gvpause' in b.dataset) { const p = (GV.d && GV.d.progress) || {}; document.dispatchEvent(new CustomEvent('mbu-art-group-pause', { detail: JSON.stringify({ rg: GV.d.rg, paused: !p.paused }) })); return; }
        if ('gvdl' in b.dataset) { GV.menu = !GV.menu; GV.toc = false; gvRender(); return; }
        if ('gvtoc' in b.dataset) { GV.toc = !GV.toc; GV.menu = false; gvRender(); return; }
        if (b.dataset.gvjump) { GV.toc = false; gvRender(); gvJump(+b.dataset.gvjump); return; }
        if (b.dataset.gvzip) { GV.menu = false; gvZip(b.dataset.gvzip); return; }
      }
      const f = e.target.closest('[data-gvk]');
      if (f) { const t = gvTile(f.dataset.gvk); if (t) gvOpen(t, +f.dataset.gvs); }
    });
    let paint = null, painted = [], rmb = false;   // right-drag: the state the first tile took, given to every tile passed over
    // the wheel over the size buttons, or anywhere with the right button held, sizes the thumbnails; a right-drag
    // that turns into that gives back the tiles it selected on the way
    el.addEventListener('wheel', e => {
      if (GV.edit) return;   // Art Station's gallery sizes its own
      const over = e.target.closest('.as-size');
      if (!over && !rmb) return;
      e.preventDefault();
      if (over) { over.removeAttribute('data-tip'); mbuTipHide(true); }
      if (paint !== null) { for (const k of painted) setSel(k, !paint); paint = null; painted = []; }
      gvSize(SETTINGS.tile + (e.deltaY < 0 ? 25 : -25));
    }, { passive: false });
    el.addEventListener('mouseleave', () => { const s = el.querySelector('.as-size'); if (s) s.setAttribute('data-tip', SIZE_TIP); });
    // only the tile's mark and the menu's count change: redrawing would reload every cover
    const setSel = (k, v) => {
      if (GV.sel.has(k) === v) return; if (v) GV.sel.add(k); else GV.sel.delete(k);
      const f = el.querySelector(`[data-gvk="${CSS.escape(k)}"]`); if (f) f.classList.toggle('on', v);
      const b = el.querySelector('[data-gvzip="sel"]'); if (b) { b.textContent = `Selected (${GV.sel.size})`; b.disabled = !GV.sel.size; }
      GV.bar = null;
    };
    el.addEventListener('contextmenu', e => { if (e.target.closest('[data-gvk]')) e.preventDefault(); });
    el.addEventListener('contextmenu', e => { if (rmb) e.preventDefault(); });
    el.addEventListener('mousedown', e => {
      if (e.button === 2) rmb = true;
      const f = e.button === 2 && e.target.closest('[data-gvk]'); if (!f) return;
      e.preventDefault(); paint = !GV.sel.has(f.dataset.gvk); painted = []; if (!GV.sel.has(f.dataset.gvk) === paint) painted.push(f.dataset.gvk); setSel(f.dataset.gvk, paint);
    });
    el.addEventListener('mouseover', e => {
      if (paint === null) return; if (!(e.buttons & 2)) { paint = null; return; }
      const f = e.target.closest('[data-gvk]'); if (f && GV.sel.has(f.dataset.gvk) !== paint) { painted.push(f.dataset.gvk); setSel(f.dataset.gvk, paint); }
    });
    document.addEventListener('mouseup', e => { if (e.button === 2) { paint = null; rmb = false; } });
    window.addEventListener('blur', () => { rmb = false; });
    document.addEventListener('mousedown', e => {
      if (GV.menu && !e.target.closest('.as-gv-dlw')) { GV.menu = false; gvRender(); }
      if (GV.toc && !e.target.closest('.as-gv-toc')) { GV.toc = false; gvRender(); }
    });
    // the toolbar pins under the bar, whose height changes as it wraps
    let fitW = 0;
    const ro = new ResizeObserver(() => { if (el.clientWidth !== fitW) { fitW = el.clientWidth; gvFitHead(); } const h = el.querySelector('.as-gv-head'); if (h) el.style.setProperty('--as-gv-headh', h.getBoundingClientRect().height + 'px'); });
    ro.observe(el);
    slot.append(el);
    return el;
  }
  document.addEventListener('mbu-art-group', e => {
    if (e.defaultPrevented) return;
    let d = null; try { d = JSON.parse(e.detail); } catch (x) { return; }
    const slot = document.getElementById('as-gslot');
    if (!d || !d.rg || !slot) return;
    e.preventDefault();
    if (!GV.d || GV.d.rg !== d.rg) { if (_grp) grpExit(true); GV.sel.clear(); GV.menu = false; GV.rm = new Map(); asLog.info(`Group gallery: ${d.rg}`); }
    const newRg = !GV.d || GV.d.rg !== d.rg;
    GV.d = d;
    if (newRg && !GV.merge) gvHashTell();
    if (!GV.el || GV.el.parentNode !== slot) { GV.el = gvMount(slot); GV.html = GV.bar = ''; }
    gvRender();
    if (GV.rmRg !== d.rg) gvLoadRm();
    if (_grp) grpSnapshot();
  });
  document.dispatchEvent(new CustomEvent('mbu-art-group-ask'));   // Event Horizon got there first: it sends the snapshot again
  if (VIEW_ONLY) return;

  // ── #248 add page: harvest images seeded into the native uploader ───────────────
  // Another integration may drop images into MB's add-cover-art uploader. We read each
  // preview row's blob and stage it as a NEW cover. Runs on load and via an observer
  // because such a seed is async (the integration fetches after the page settles).
  // NOTE: we deliberately do NOT scrape the row's type/comment checkboxes — an
  // integration may set them via Knockout and re-render rows, so the checked state is
  // only momentarily readable and racing it was unreliable (#253). Types are set
  // instead from the file-name option or in AS itself.
  // harvest is idempotent + re-runnable: a NEW row is staged; a row we've already
  // staged has its type/comment SYNCED if the integration set them after the image
  // appeared — but only while the user hasn't edited that cover.
  // #253 harvest keys on the uploader ROW (tagged once), NOT the blob URL: an
  // integration may maximise the preview in place — the blob URL changes — so blob-keying re-staged
  // the SAME image on every pass (multiple identical covers from one seed). Reentrancy
  // is guarded with a trailing re-run so overlapping passes can't double-add either.
  async function harvestSeeds() {
    if (_harvesting) { _harvestPending = true; return; }
    _harvesting = true; _harvestPending = false;
    try {
      const form = document.getElementById('add-' + ART); if (!form) return;
      const en = form.querySelector('textarea.edit-note, textarea[name*="edit_note"]');   // capture a seeded edit note
      if (en && en.value && en.value.trim()) _seedNote = en.value.trim();
      const rows = [...form.querySelectorAll('tr')].filter(tr => tr.querySelector('img.uploader-preview-image, img[src^="blob:"]'));
      const files = [], metas = []; let dirty = false;
      for (const tr of rows) {
        const img = tr.querySelector('img.uploader-preview-image, img[src^="blob:"]');
        const src = img && (img.src || img.getAttribute('src'));
        if (!src || !/^blob:/i.test(src)) continue;
        const rowId = tr.dataset.asRow;
        if (rowId) {   // this row is already staged — swap in a maximised image, never re-add
          const existing = MODEL.find(m => m._seedSrc === rowId);
          if (!existing || existing._del) continue;
          if (src !== existing._seedBlobSrc) {   // maximised in place → replace the staged blob with the bigger one
            let blob; try { blob = await mbnLog(src).then(r => r.ok ? r.blob() : null); } catch (e) { blob = null; }
            const c = blob ? await toCaaFile(new File([blob], (existing._fileObj && existing._fileObj.name) || 'seed.jpg', { type: (blob.type && blob.type.startsWith('image/')) ? blob.type : 'image/jpeg' })) : null;   // #781
            if (c) {
              blob = c.f;
              try { URL.revokeObjectURL(existing._file); } catch (e) {}
              existing._file = URL.createObjectURL(blob);
              existing._fileObj = c.f;
              if (c.from) existing.fmt = c.from + '→' + fileFormat(c.f.type);
              existing._seedBlobSrc = src; existing.bytes = blob.size; existing.w = 0; existing.h = 0; existing._contentKey = await fileKey(existing._fileObj);
              _imgCache.delete(String(existing.id)); measure(existing); dirty = true;
            }
          }
          continue;
        }
        let blob; try { blob = await mbnLog(src).then(r => r.ok ? r.blob() : null); } catch (e) { blob = null; }
        if (!blob) continue;   // not decodable yet — a later pass will pick it up
        const id = 'srow' + (++_rowSeq);
        tr.dataset.asRow = id;   // tag BEFORE staging so a racing pass sees it taken
        const mime = (blob.type && blob.type.startsWith('image/')) ? blob.type : 'image/jpeg';
        const ext = (mime.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
        files.push(new File([blob], `seed-${Date.now()}-${files.length}.${ext}`, { type: mime }));
        metas.push({ seedSrc: id, seedBlobSrc: src });   // #253 image only — types are set via the file-name option or in AS, not scraped from the rows' transient checkboxes
      }
      const added = files.length ? await addFilesDeduped(files, metas) : 0;
      if (added) toast(`Imported ${added} pre-added ${added > 1 ? ITEMS : ITEM} ✓`);
      else if (dirty) { refreshStaged(); render(); }
    } finally {
      _harvesting = false;
      if (_harvestPending) { _harvestPending = false; harvestSeeds(); }
    }
  }
  // #717 seeding links: other tools (Harmony, a-tisket, …) open the add page with
  // x_seed.image.<n>.url / .types / .comment (and x_seed.origin) — the parameters
  // Enhanced Cover Art Uploads defined. MusicBrainz itself ignores them, so Art Station
  // reads them and sources each URL like a pasted one. The types are MB type ids,
  // mapped to names through the add form's own checkboxes.
  function seedFromParams() {
    const q = new URLSearchParams(location.search);
    const byN = new Map();
    for (const [k, v] of q) {
      const m = k.match(/^x_seed\.image\.(\d+)\.(url|types|comment)$/); if (!m) continue;
      const e = byN.get(+m[1]) || { url: '', types: [], comment: null };
      if (m[2] === 'url') e.url = v.trim(); else if (m[2] === 'types') e.types.push(...v.split(',')); else e.comment = v;
      byN.set(+m[1], e);
    }
    const seeds = [...byN.entries()].sort((x, y) => x[0] - y[0]).map(x => x[1]).filter(e => /^https?:\/\//i.test(e.url));
    if (!seeds.length) return;
    const form = document.getElementById('add-' + ART);
    const idToName = {};
    if (form) for (const [name, id] of Object.entries(typeMapOf(form, `add-${ART}`))) idToName[id] = name;
    const origin = q.get('x_seed.origin') || '';
    asLog.info(`Seeded: ${seeds.length} image URL(s)${origin ? ' from ' + origin : ''}`);
    if (origin && !_seedNote) _seedNote = 'Seeded from ' + origin;   // where the link came from, in the commit note
    seeds.forEach(e => {
      const types = e.types.map(t => String(t).trim()).filter(Boolean).map(t => idToName[t] || (ALL_TYPES.includes(t) ? t : '')).filter(Boolean);
      sourceFromUrl(e.url, null, { types: e.types.length ? types : null, comment: e.comment });
    });
  }
  function initAdd() {
    if (!IS_ADD) return;
    const form = document.getElementById('add-' + ART);
    if (!form) {   // uploader not in the DOM yet — wait for it
      const o = new MutationObserver(() => { if (document.getElementById('add-' + ART)) { o.disconnect(); initAdd(); } });
      o.observe(document.documentElement, { childList: true, subtree: true });
      return;
    }
    let t; const soon = () => { clearTimeout(t); t = setTimeout(harvestSeeds, 250); };
    typeMapOf(form, `add-${ART}`);   // #721 learn this language's type names for the gallery
    seedFromParams();
    harvestSeeds();
    // a new row, a maximised image (src swap), or a type/comment change all re-harvest.
    new MutationObserver(soon).observe(form, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
    form.addEventListener('change', soon);
    form.addEventListener('input', soon);
    // MB applies seeded types/comments by setting the checkbox `checked` PROPERTY (no
    // change event) a beat after the image, so neither the observer nor the listeners
    // fire — poll-resync for a while so the per-row type/comment still gets picked up. #253
    let polls = 0;
    const poll = setInterval(() => { if (++polls > 24 || !document.getElementById('as-root')) { clearInterval(poll); return; } harvestSeeds(); }, 800);
    window.addEventListener('beforeunload', () => clearInterval(poll));
  }

  // we run at document-start; wait for #content before mounting the gallery.
  // #1046: MB answers an unknown mbid with its "not found" page under the same path; it has no
  // entity header, so there is nothing to show art for and the gallery stays out.
  const boot = () => {
    if (!document.querySelector('.releaseheader, .eventheader')) { console.info('[Art Station] no ' + ENT.kind + ' on this page (not found), not mounting'); return; }
    loadArt().then(initAdd).then(mcSeeded);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
