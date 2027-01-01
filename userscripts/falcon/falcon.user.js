// ==UserScript==
// @name         Falcon
// @namespace    https://github.com/majkinetor/musicbrainz-userscripts
// @version      2027.01.01.133406
// @description  Edit a BATCH of MusicBrainz artists/labels/recordings at once — add external links, ISRCs, names, aliases, disambiguations and cover art — no popup-per-entity, no tab churn. A small pool of persistent worker iframes churns through a queue, each submitting its own edit and moving straight to the next entity. Paste a list, hand it a queue via a `?falcon=` URL param, or click "Send to Falcon" on a Harmony actions page to import its suggestions directly.
// @author       majkinetor
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+Cjx0aXRsZT5GYWxjb248L3RpdGxlPgo8Y2lyY2xlIGN4PSI2NCIgY3k9IjY0IiByPSI1OCIgZmlsbD0iI2Y2ZWZlMiIgc3Ryb2tlPSIjMWIyYTRhIiBzdHJva2Utd2lkdGg9IjYiLz48cGF0aCBkPSJNMTA1LjYgNDAuMCBBNDggNDggMCAwIDEgMTA1LjYgODguMCIgc3Ryb2tlPSIjZDYyODI4IiBzdHJva2Utd2lkdGg9IjciIGZpbGw9Im5vbmUiLz4KPGcgc3Ryb2tlPSIjMWIyYTRhIiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxwYXRoIGQ9Ik0yMC43IDg5LjAgTDI5LjQgODQuMCIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTE0LjMgNjkuMiBMMjQuMiA2OC4yIiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNMTYuNCA0OC41IEwyNi4wIDUxLjYiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik0yNi44IDMwLjUgTDM0LjMgMzcuMiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTQzLjcgMTguMyBMNDcuNyAyNy41IiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNNjQuMCAxNC4wIEw2NC4wIDI0LjAiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik04NC4zIDE4LjMgTDgwLjMgMjcuNSIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTEwMS4yIDMwLjUgTDkzLjcgMzcuMiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTExMS42IDQ4LjUgTDEwMi4wIDUxLjYiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik0xMTMuNyA2OS4yIEwxMDMuOCA2OC4yIiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNMTA3LjMgODkuMCBMOTguNiA4NC4wIiBzdHJva2Utd2lkdGg9IjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjQgOTQpIHJvdGF0ZSgwKSBzY2FsZSgwLjE2KSB0cmFuc2xhdGUoLTY0IC02NCkiPjxwYXRoIGQ9Ik02NCAyNiBDNjcgMjYgNzAgMzAgNzAgMzYgQzcyIDQwIDc0IDQyIDc2IDQ0IEM5MiA0MiAxMDggMzYgMTI0IDM0IEMxMTIgNDQgOTYgNTQgNzggNjIgQzc2IDY4IDc0IDc0IDc0IDgwIEw4MCAxMDAgQzc0IDEwNCA2OCAxMDQgNjQgMTA0IFoiIGZpbGw9IiM0YTVhNzgiLz48cGF0aCBkPSJNNjQgMjYgQzY3IDI2IDcwIDMwIDcwIDM2IEM3MiA0MCA3NCA0MiA3NiA0NCBDOTIgNDIgMTA4IDM2IDEyNCAzNCBDMTEyIDQ0IDk2IDU0IDc4IDYyIEM3NiA2OCA3NCA3NCA3NCA4MCBMODAgMTAwIEM3NCAxMDQgNjggMTA0IDY0IDEwNCBaIiBmaWxsPSIjNGE1YTc4IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMjggMCkgc2NhbGUoLTEgMSkiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjQgNjQpIHJvdGF0ZSgxMTIpIj48cGF0aCBkPSJNMCAtNDYgTDQgMCBMLTQgMFoiIGZpbGw9IiMxYjJhNGEiLz48L2c+CjxjaXJjbGUgY3g9IjY0IiBjeT0iNjQiIHI9IjciIGZpbGw9IiMxYjJhNGEiLz4KPC9zdmc+Cg==
// @homepageURL  https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/falcon/README.md
// @match        https://*.musicbrainz.org/*
// @match        https://harmony.pulsewidth.org.uk/*
// @match        https://harmony.mybrainz.dev/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        unsafeWindow
// @connect      *
// @noframes
// ==/UserScript==
(function () {
  'use strict';
  // one copy per page: with String Theory and a standalone install both on, the newer one runs (#653)
  const SETTINGS_ONLY = typeof MBU_SETTINGS_ONLY !== 'undefined' && !!MBU_SETTINGS_ONLY;   // #851: String Theory started this copy only to open its settings
  if (!SETTINGS_ONLY && !mbuClaim('falcon', 'Falcon')) { falconHandOver(); return; }
  /* A copy that stands down still owns its GM storage, which no other copy can read: a
     "Send to Falcon" batch the OTHER copy wrote on Harmony is keyed there. The two copies
     are picked per site (the claim's note is per-origin localStorage), so Harmony's copy
     and MusicBrainz's need not be the same one — and the running copy then found no batch
     ("neither valid base64 JSON nor a known pending token"). That is what the rename to
     plain "Falcon" did: a manager installs a renamed script as a second script. So the copy
     that stands down hands the batch over through the page, which every sandbox shares:
     an attribute for a copy that starts later, an event for one already waiting. */
  function falconHandOver() {
    try {
      const token = new URLSearchParams(location.search).get('falcon');
      if (!token) return;
      const json = GM_getValue('falcon:pending:' + token, null);
      if (json == null) return;
      const note = GM_getValue('falcon:pendingNote:' + token, null);
      try { GM_deleteValue('falcon:pending:' + token); GM_deleteValue('falcon:pendingNote:' + token); } catch (e) {}
      const detail = JSON.stringify({ token, json, note });
      document.documentElement.setAttribute('data-falcon-handover', detail);
      document.dispatchEvent(new CustomEvent('falcon:handover', { detail }));
    } catch (e) { /* nothing to hand over */ }
  }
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
  mbnReasons((u, m) => /^https?:\/\/(127\.0\.0\.1|localhost)[:/]/.test(u) ? 'Picard'
      : /\/ws\/js\/cover-art-upload\//.test(u) ? 'upload sign'
      : /archive\.org/.test(u) ? 'upload'
      : /\/add-cover-art/.test(u) ? (m === 'POST' ? 'add cover' : 'cover form')
      : /\/add-alias/.test(u) ? (m === 'POST' ? 'add alias' : 'alias form')
      : /\/tags\/upvote/.test(u) ? 'tags'
      : /\/ws\/js\/entity\//.test(u) ? 'label'
      : /musicbrainz\.org/.test(u) ? undefined
      : 'image');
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
  const VERSION = '?';   // GM_info carries the real one; every script manager provides it (a hard-coded copy only ever went stale)
  const scriptVersion = () => { try { return GM_info.script.version || VERSION; } catch (e) { return VERSION; } };
  const NAME = 'Falcon';

  // The shared design tokens (#562). Definitions live in dev/tokens/design-tokens.mjs
  // and are inlined here by dev/tokens/sync-tokens.mjs — edit them THERE, never here.
  // <ST-TOKENS> — generated by dev/tokens/sync-tokens.mjs from dev/tokens/design-tokens.mjs — DO NOT EDIT
  const MBU_TOKENS = ':root{--mbu-bg:var(--background, #fff);--mbu-bg-raised:#faf9fe;--mbu-bg-raised:color-mix(in srgb, var(--mbu-bg) 96%, var(--mbu-accent));--mbu-bg-sunken:#f4f2f9;--mbu-bg-sunken:color-mix(in srgb, var(--mbu-bg) 94%, var(--mbu-text));--mbu-bg-hover:#f3eefe;--mbu-bg-hover:color-mix(in srgb, var(--mbu-bg) 91%, var(--mbu-accent));--mbu-text:var(--text, #222);--mbu-text-dim:#555;--mbu-text-dim:color-mix(in srgb, var(--mbu-text) 78%, var(--mbu-bg));--mbu-text-weak:#999;--mbu-text-weak:color-mix(in srgb, var(--mbu-text) 52%, var(--mbu-bg));--mbu-text-on-accent:#fff;--mbu-border:var(--border, #cfc6e6);--mbu-border-soft:#e2dcef;--mbu-border-soft:color-mix(in srgb, var(--mbu-border) 60%, var(--mbu-bg));--mbu-border-strong:#9a8ccb;--mbu-border-strong:color-mix(in srgb, var(--mbu-border) 70%, var(--mbu-text));--mbu-divider:#eee;--mbu-divider:color-mix(in srgb, var(--mbu-bg) 92%, var(--mbu-text));--mbu-accent:#5f3ec0;--mbu-accent-hover:#4e329f;--mbu-accent-deep:#3b2c70;--mbu-accent-soft:#ece4ff;--mbu-accent-soft:color-mix(in srgb, var(--mbu-bg) 86%, var(--mbu-accent));--mbu-row-mark:#ece4ff;--mbu-row-mark:var(--row-mark, color-mix(in srgb, var(--mbu-bg) 86%, var(--mbu-accent)));--mbu-accent-fg:#fff;--mbu-accent-text:#5f3ec0;--mbu-accent-deep-text:#3b2c70;--mbu-ok:#1f9d6b;--mbu-ok:color-mix(in srgb, #1f9d6b 78%, var(--mbu-text));--mbu-ok-bg:#eef7f1;--mbu-ok-bg:color-mix(in srgb, var(--mbu-bg) 88%, var(--mbu-ok));--mbu-ok-border:#9bd3b6;--mbu-warn:#a05a00;--mbu-warn:color-mix(in srgb, #b4791f 78%, var(--mbu-text));--mbu-warn-bg:#fff7e6;--mbu-warn-bg:color-mix(in srgb, var(--mbu-bg) 88%, var(--mbu-warn));--mbu-warn-border:#f0c877;--mbu-error:#c0392b;--mbu-error:color-mix(in srgb, #d0473a 78%, var(--mbu-text));--mbu-error-bg:#fdecec;--mbu-error-bg:color-mix(in srgb, var(--mbu-bg) 90%, var(--mbu-error));--mbu-error-border:#e2a1a1;--mbu-info:#2f7fbf;--mbu-info:color-mix(in srgb, #3f8fd0 78%, var(--mbu-text));--mbu-info-bg:#eef4fb;--mbu-info-bg:color-mix(in srgb, var(--mbu-bg) 90%, var(--mbu-info));--mbu-info-border:#a9c8e6;--mbu-font:-apple-system,Segoe UI,Roboto,Arial,sans-serif;--mbu-font-mono:ui-monospace,SFMono-Regular,Consolas,Menlo,monospace;--mbu-fs:14px;--mbu-fs-sm:12px;--mbu-fs-xs:11px;--mbu-radius:6px;--mbu-radius-lg:10px;--mbu-shadow:0 1px 5px rgba(60,40,110,.07);--mbu-shadow-lg:0 8px 30px rgba(40,20,80,.3);--mbu-z-panel:30;--mbu-z-pop:99998;--mbu-z-modal:2147483000;--mbu-z-modal-panel:2147483001;--mbu-z-tip:2147483647}:root[data-mbu-theme="dark"]{--mbu-bg:#1e1b24;--mbu-text:#e9e5f2;--mbu-border:#3b3548;--mbu-accent-text:#b9a7f0;--mbu-accent-deep-text:#a493e0}:root[data-mbu-theme="dark"][data-mbu-seed="theme"]{--mbu-bg:var(--background, #1e1b24);--mbu-text:var(--text, #e9e5f2);--mbu-border:var(--border, #3b3548)}';
  // </ST-TOKENS>

  // The shared UI components (#563). Definitions live in dev/ui/ui-components.mjs
  // and are inlined here by dev/ui/sync-ui.mjs — edit them THERE, never here.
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

  const MB_ORIGIN = location.origin;
  // the ACTUAL MusicBrainz origin — used to build the outbound url when this script
  // is running ON Harmony (there, MB_ORIGIN above is Harmony's own origin, not MB's).
  //
  // ⚠ This must follow whichever MusicBrainz server the panel is open on, not be
  // pinned to production. @match covers *.musicbrainz.org, which includes
  // test.musicbrainz.org and beta — and a hardcoded production target meant a
  // batch queued while testing on the SANDBOX would build its edit urls against
  // the LIVE site and quietly edit real data. Workers are same-origin iframes, so
  // a cross-origin target could not work anyway. Only fall back to production for
  // the one case the comment above describes: running on Harmony, where the
  // current origin genuinely isn't MusicBrainz.
  const MB_TARGET = /(^|\.)musicbrainz\.org$/i.test(location.hostname) ? location.origin : 'https://musicbrainz.org';
  // #799: harmony.mybrainz.dev is another instance of the same Harmony
  const ON_HARMONY = /^harmony\.(pulsewidth\.org\.uk|mybrainz\.dev)$/i.test(location.hostname);
  const HELP_URL = 'https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/falcon/README.md';
  // the corner launcher, the panel header and the Harmony button all wear
  // the script's own icon (the same picture as @icon)
  const ICON_URL = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+Cjx0aXRsZT5GYWxjb248L3RpdGxlPgo8Y2lyY2xlIGN4PSI2NCIgY3k9IjY0IiByPSI1OCIgZmlsbD0iI2Y2ZWZlMiIgc3Ryb2tlPSIjMWIyYTRhIiBzdHJva2Utd2lkdGg9IjYiLz48cGF0aCBkPSJNMTA1LjYgNDAuMCBBNDggNDggMCAwIDEgMTA1LjYgODguMCIgc3Ryb2tlPSIjZDYyODI4IiBzdHJva2Utd2lkdGg9IjciIGZpbGw9Im5vbmUiLz4KPGcgc3Ryb2tlPSIjMWIyYTRhIiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxwYXRoIGQ9Ik0yMC43IDg5LjAgTDI5LjQgODQuMCIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTE0LjMgNjkuMiBMMjQuMiA2OC4yIiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNMTYuNCA0OC41IEwyNi4wIDUxLjYiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik0yNi44IDMwLjUgTDM0LjMgMzcuMiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTQzLjcgMTguMyBMNDcuNyAyNy41IiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNNjQuMCAxNC4wIEw2NC4wIDI0LjAiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik04NC4zIDE4LjMgTDgwLjMgMjcuNSIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTEwMS4yIDMwLjUgTDkzLjcgMzcuMiIgc3Ryb2tlLXdpZHRoPSIzIi8+PHBhdGggZD0iTTExMS42IDQ4LjUgTDEwMi4wIDUxLjYiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik0xMTMuNyA2OS4yIEwxMDMuOCA2OC4yIiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNMTA3LjMgODkuMCBMOTguNiA4NC4wIiBzdHJva2Utd2lkdGg9IjMiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjQgOTQpIHJvdGF0ZSgwKSBzY2FsZSgwLjE2KSB0cmFuc2xhdGUoLTY0IC02NCkiPjxwYXRoIGQ9Ik02NCAyNiBDNjcgMjYgNzAgMzAgNzAgMzYgQzcyIDQwIDc0IDQyIDc2IDQ0IEM5MiA0MiAxMDggMzYgMTI0IDM0IEMxMTIgNDQgOTYgNTQgNzggNjIgQzc2IDY4IDc0IDc0IDc0IDgwIEw4MCAxMDAgQzc0IDEwNCA2OCAxMDQgNjQgMTA0IFoiIGZpbGw9IiM0YTVhNzgiLz48cGF0aCBkPSJNNjQgMjYgQzY3IDI2IDcwIDMwIDcwIDM2IEM3MiA0MCA3NCA0MiA3NiA0NCBDOTIgNDIgMTA4IDM2IDEyNCAzNCBDMTEyIDQ0IDk2IDU0IDc4IDYyIEM3NiA2OCA3NCA3NCA3NCA4MCBMODAgMTAwIEM3NCAxMDQgNjggMTA0IDY0IDEwNCBaIiBmaWxsPSIjNGE1YTc4IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMjggMCkgc2NhbGUoLTEgMSkiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjQgNjQpIHJvdGF0ZSgxMTIpIj48cGF0aCBkPSJNMCAtNDYgTDQgMCBMLTQgMFoiIGZpbGw9IiMxYjJhNGEiLz48L2c+CjxjaXJjbGUgY3g9IjY0IiBjeT0iNjQiIHI9IjciIGZpbGw9IiMxYjJhNGEiLz4KPC9zdmc+Cg==';
  const ICON = `<img src="${ICON_URL}" alt="" width="20" height="20" style="display:block">`;

  // mbRestackCorner, the #468 corner slots, is in the ST-UI block (dev/ui/ui-components.mjs).

  /* ── settings ────────────────────────────────────────────────────────── */
  const cfg = {
    // Default 5, from majkinetor measuring a real batch: 1.8s/item at 5 workers
    // vs 2.3s at 3. Above that the gain flattens and MB gets a rougher ride, so
    // the cap stays at 6.
    get workers() { const n = Number(GM_getValue('falcon:workers', 5)); return Math.max(1, Math.min(6, isFinite(n) ? n : 5)); },
    set workers(n) { GM_setValue('falcon:workers', Math.max(1, Math.min(6, Number(n) || 5))); },
    // #467 (majkinetor): "Add worker window size so I can see better what is
    // wrong [with] multiple windows" — the default thumbnail is too small to
    // read a validation message, so make it adjustable and remember it. Card
    // height tracks width at 4:5.
    get workerSize() { const n = Number(GM_getValue('falcon:workerSize', 260)); return Math.max(200, Math.min(900, isFinite(n) ? n : 260)); },
    set workerSize(n) { GM_setValue('falcon:workerSize', Math.max(200, Math.min(900, Number(n) || 260))); },
    // #508 (majkinetor): "Options" screen additions.
    get hideLauncher() { return GM_getValue('falcon:hideLauncher', false) === true; },
    // #663: the queue's layout, 'list' (a labelled form per open row) or 'grid' (one line per row)
    // #663: the locale a typed alias gets when it carries no @locale of its own ('' = none)
    get aliasLang() { return String(GM_getValue('falcon:aliasLang', '') || ''); },
    set aliasLang(v) { GM_setValue('falcon:aliasLang', String(v || '').trim()); },
    // #1226: the type Paste MBIDs picked last
    get pasteMbidType() { return String(GM_getValue('falcon:pasteMbidType', 'release') || 'release'); },
    set pasteMbidType(v) { GM_setValue('falcon:pasteMbidType', String(v || 'release')); },
    // #1236: the language Translate asks for, and the AI chat used last
    get translateLang() { return String(GM_getValue('falcon:translateLang', 'en') || 'en'); },
    set translateLang(v) { GM_setValue('falcon:translateLang', String(v || 'en')); },
    get aiLast() { return String(GM_getValue('falcon:aiLast', '') || ''); },
    set aiLast(v) { GM_setValue('falcon:aiLast', String(v || '')); },
    get queueView() { return GM_getValue('falcon:queueView', 'list') === 'grid' ? 'grid' : 'list'; },
    set queueView(v) { GM_setValue('falcon:queueView', v === 'grid' ? 'grid' : 'list'); },
    set hideLauncher(v) { GM_setValue('falcon:hideLauncher', !!v); },
    // 2026-10-11 (majkinetor): this and the three Harmony automations below are on by default.
    get coverOnlyIfNone() { return GM_getValue('falcon:coverOnlyIfNone', true) === true; },
    set coverOnlyIfNone(v) { GM_setValue('falcon:coverOnlyIfNone', !!v); },
    // #537 (majkinetor): "I think this is all very complicated and is not
    // something Falcon should do. Add an option to not process Harmony covers."
    // Cover art is the one payload Falcon cannot get exactly right on its own:
    // Harmony gives the image URL the provider's own API returns, which is
    // often not the largest that provider will serve, and reaching the bigger
    // one means owning per-provider URL rules (see the issue). With this on,
    // Falcon leaves covers alone entirely and you use ECAU or Art Station for
    // them; everything else in a Harmony batch still goes through as usual.
    get skipHarmonyCovers() { return GM_getValue('falcon:skipHarmonyCovers', false) === true; },
    set skipHarmonyCovers(v) { GM_setValue('falcon:skipHarmonyCovers', !!v); },
    // #508 follow-up (majkinetor): "Auto start Harmony import"; on by default since 2026-10-11.
    get autoStartHarmonyImport() { return GM_getValue('falcon:autoStartHarmonyImport', true) === true; },
    set autoStartHarmonyImport(v) { GM_setValue('falcon:autoStartHarmonyImport', !!v); },
    // #829 (majkinetor): "add number of seconds to auto start just like with MC and
    // make it 10 by default". The countdown runs on Start, where a click cancels it;
    // 5 to 60 in steps of 5, as Mission Control's Execute countdown.
    get autoStartDelayS() { const n = Math.round(Number(GM_getValue('falcon:autoStartDelayS', 10))); return Math.max(5, Math.min(60, isFinite(n) ? n : 10)); },
    set autoStartDelayS(v) { const n = Math.round(Number(v)); GM_setValue('falcon:autoStartDelayS', Math.max(5, Math.min(60, isFinite(n) && n ? n : 10))); },
    // #557 (majkinetor): "Current auto start works on MB side. Let's have another
    // option 'Auto send' in Harmony category. Having both enabled would
    // automatically finish everything after successful Harmony import." This is
    // the HARMONY half — it presses "Send to Falcon" for you; autoStartHarmonyImport
    // above is the MB half that then starts the queue.
    get autoSendFromHarmony() { return GM_getValue('falcon:autoSendFromHarmony', true) === true; },
    set autoSendFromHarmony(v) { GM_setValue('falcon:autoSendFromHarmony', !!v); },
    // How long the cancel window lasts before an auto-send fires. Not exposed in
    // the options UI — it exists so the send is interruptible, not to be tuned.
    get autoSendDelayMs() { const n = Number(GM_getValue('falcon:autoSendDelayMs', 4000)); return Math.max(0, Math.min(30000, isFinite(n) ? n : 4000)); },
    set autoSendDelayMs(v) { GM_setValue('falcon:autoSendDelayMs', Math.max(0, Math.min(30000, Number(v) || 0))); },
    // #590: no option. majkinetor, after trying the first cut: "lets just look
    // for MB errors (without an option) and send at the end whatever is there."
    // Not in the options UI, same reasoning as autoSendDelayMs: this bounds the
    // retry so it can't become a loop against MusicBrainz, it is not a knob.
    get harmonyReloadMax() { const n = Number(GM_getValue('falcon:harmonyReloadMax', 5)); return Math.max(0, Math.min(20, isFinite(n) ? n : 5)); },
    set harmonyReloadMax(v) { GM_setValue('falcon:harmonyReloadMax', Math.max(0, Math.min(20, Number(v) || 0))); },
    // #588 (chaban-mb / majkinetor): "add new Harmony option: Reload release page
    // after import without errors." chaban runs Falcon fully automatic, so all he
    // ever sees is a drained queue over a stale release view. majkinetor's own
    // ruling on #588 was that a blanket standard is wrong (PC restarts because
    // Scout must see it; Falcon doesn't because you want the queue's results) —
    // hence an option (on by default since 2026-10-11), and the run log survives the reload
    // regardless since #512 put sessions in localStorage.
    get reloadReleaseAfterImport() { return GM_getValue('falcon:reloadReleaseAfterImport', true) === true; },
    set reloadReleaseAfterImport(v) { GM_setValue('falcon:reloadReleaseAfterImport', !!v); },
    // #508 follow-up (majkinetor): "Open from Harmony in new tab (on by
    // default)... Implement 'Off' option that doesn't open new tab but
    // opens MB in existing one" — the existing one being the Harmony tab
    // itself, navigated away to MB instead of window.open()'d elsewhere.
    get openHarmonyInNewTab() { return GM_getValue('falcon:openHarmonyInNewTab', true) === true; },
    set openHarmonyInNewTab(v) { GM_setValue('falcon:openHarmonyInNewTab', !!v); },
    // #578. This started life as "add ?tport= or not" and is now narrower:
    // ?tport= is always added (see picardParam), so the tagger button is always
    // there to click; this governs only whether Falcon ALSO calls Picard by
    // itself when a run finishes — "[x] Automatically send to Picard using port
    // [8000]". Off by default, since an unattended hand-over to a program that
    // may not be running is not a sensible default.
    //
    // The storage key still says sendToPicard rather than autoSendToPicard: it
    // is the same setting doing the same job for the same people, and renaming
    // it would silently reset it for anyone who has already ticked the box.
    get sendToPicard() { return GM_getValue('falcon:sendToPicard', false) === true; },
    set sendToPicard(v) { GM_setValue('falcon:sendToPicard', !!v); },
  };

  /* ── the log: the shared activity log (#705), mounted in the panel's Log tab ── */
  // #467 (majkinetor, emphatically: "I DON'T WANT LOGS FROM OTHER RUNS. I WANT YOU TO
  // KEEP THE WINDOW OPEN AND HAVE A SINGLE LOG OF THAT SESSION"), #512 ("keep
  // configurable number of last runs in local storage so those can be selected and
  // loaded by datetime") and #593 ("it is missing starting lines"): each run has its
  // own log, written to localStorage within 100 ms of each line (a crashed or
  // navigated tab keeps it; GM storage wasn't flushed on the way out), the last N runs
  // kept, and a long run keeps its start and end and drops the middle. #705 moved
  // those rules into the shared log's history; Falcon decides when a run starts
  // (newSession), that it is worth keeping (once its workers start: "We should have
  // only processing logs"), and when a navigation carries one on (the reattach below).
  const LOG_PERSIST_MAX = 400, LOG_PERSIST_HEAD = 140;
  // #811: the last 10 runs, as in every script on the shared log's history; the count was a
  // setting (falcon:logHistoryCount) until then, and its stored value goes
  const LOG_HISTORY_KEEP = 10;
  try { GM_deleteValue('falcon:logHistoryCount'); } catch (e) {}
  const LS = (() => { try { return window.localStorage; } catch (e) { return null; } })();
  const LS_PREFIX = 'falcon:session:';
  // a session id is its start, YYYYMMDDHHMMSS-N; falcon:session:current and :midrun
  // share the prefix, so a key counts only when the rest looks like an id
  const SESSION_ID_RE = /^\d{14}-\d+$/;
  // #1168: the sessions are in the log's store (IndexedDB), not in localStorage
  function listSessionKeys() {
    const st = Log && Log.store;
    if (!st) return [];
    return st.keys().filter(k => k.startsWith(LS_PREFIX) && SESSION_ID_RE.test(k.slice(LS_PREFIX.length)))
      .map(k => k.slice(LS_PREFIX.length)).sort();   // the id's own YYYYMMDDHHMMSS-N prefix sorts chronologically as a string
  }
  // a run stored before #705 is lines of text: "[hh:mm:ss] LEVEL [w1] message", the time in UTC
  function parseStoredLine(line, day) {
    const m = /^\[(\d\d):(\d\d):(\d\d)\] (\w+)\s+(?:\[(w\d+|w\?)\] )?([\s\S]*)$/.exec(line);
    if (!m) { const d = /^\[--:--:--\] (\w+)\s+([\s\S]*)$/.exec(line); return d ? { sev: d[1].toLowerCase(), msg: d[2] } : null; }
    const t = day ? new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), +m[1], +m[2], +m[3])) : null;
    return { t, sev: m[4].toLowerCase(), cat: m[5] || '', msg: m[6], pre: m[6].includes('\n') };
  }
  const Log = mbuLog({
    name: NAME, version: scriptVersion, header: 'Falcon — activity log', key: 'falcon:logwin',
    subtitle: () => { try { return Log.storedName(Log.sessionId()) || ''; } catch (e) { return ''; } },
    history: { prefix: LS_PREFIX, lines: LOG_PERSIST_MAX, head: LOG_PERSIST_HEAD, parse: parseStoredLine, nameOf: extractReleaseName },
  });
  // #512 follow-up (majkinetor): "Logs sometimes do not have a name although in log it
  // is present" — the release name has its own small key, never trimmed with the log
  function sessionNameKey(id) { return LS_PREFIX + id + ':name'; }
  function noteSessionReleaseName(name) { if (name) Log.name(name); }
  // #671: the name a JSON model gives its batch (its root `name`), for a queue with no release
  // in it to name the session after — Platform Check's artists and labels, say
  let _batchName = '';
  function deleteSessionData(id) { Log.forget(id); }
  function loadSessionLines(id) { return Log.load(id); }
  // the name key, else mined from the log of a session stored before that key existed
  function sessionReleaseName(id) {
    try { const n = Log.storedName(id); if (n) return n; } catch (e) {}
    return extractReleaseName(Log.load(id) || []);
  }
  function pruneOldSessions() {
    const ids = listSessionKeys();
    const excess = ids.length - LOG_HISTORY_KEEP;
    if (excess > 0) ids.slice(0, excess).forEach(deleteSessionData);
  }
  // #512 follow-up (majkinetor: "I got bunch of historic logs without any processing...
  // We should have only processing logs"). A run is kept once it logs "starting N
  // worker(s)"; this catches a session stored before #705 that never got that far.
  function sessionHasRealWork(entries) {
    return entries.some(e => /^starting \d+ worker/.test(e.msg));
  }
  function newSession(reason) {
    const prevId = Log.last();
    if (prevId && prevId !== Log.sessionId()) {
      const prev = Log.load(prevId);
      if (prev && !sessionHasRealWork(prev)) deleteSessionData(prevId);
    }
    Log.session();
    /* #593 (majkinetor): "It didn't have a name (just date) while release name
       is resolved." A Harmony seed starts a session at boot, the release name
       arrives a moment later, and then Start begins the run's own session. The
       queue survives across the two, so carry the name over. */
    try {
      const rel = queue.find(i => i.entityType === 'release' && i.name);
      if (rel) noteSessionReleaseName(rel.name);
      else if (_batchName && queue.length) noteSessionReleaseName(_batchName);
    } catch (e) {}
    log('info', `=== session ${Log.sessionId()} started (${reason}) ===`);
    log('info', mbuStartupInfo('Falcon'));
  }
  // carry on a run's log after a navigation, but ONLY when a run was still going when
  // the tab unloaded (#512 follow-up, majkinetor: "I reload the MB page and expect
  // empty log, but I get this" — a finished run's log)
  try {
    const cur = Log.last();
    if (cur && LS && LS.getItem('falcon:session:midrun') === '1') Log.resume(cur);
  } catch (e) {}
  const writeLogNow = () => Log.flush();
  // every unload notes, synchronously, whether a run was still going, so the next load
  // carries its log on. #858 (majkinetor): only a run cut short gets a line, once, as a
  // warning; the old "THIS TAB IS BEING UNLOADED" errors read as Falcon's own in reports,
  // but the line is what showed Mission Control's reload killing the run
  let unloadNoted = false;
  function noteUnload() {
    try {
      // `running`, not a queued item: a seeded-but-never-Started item sits in 'queued'
      // forever, but nothing was in progress, so it must not reattach
      try { if (LS) LS.setItem('falcon:session:midrun', running ? '1' : '0'); } catch (e) {}
      if (running && !unloadNoted) { unloadNoted = true; Log.add('warn', `the page went away mid-run (reload or navigation from ${location.href}): the run stopped`); }
      Log.flush();
    } catch (e) {}
  }
  try {
    window.addEventListener('pagehide', noteUnload);
    window.addEventListener('beforeunload', noteUnload);
  } catch (e) {}

  // a worker's lines start "[w1] …" and the run summary "[run] …": that becomes the line's
  // category (#705), a filter chip in the Log tab; a message of several lines (the summary) is kept as written
  function log(level, msg) {
    const text = String(msg), m = /^\[(w\d+|w\?|run)\] /.exec(text);
    const L = m ? Log.cat(m[1]) : Log, body = m ? text.slice(m[0].length) : text;
    if (level === 'info' && body.includes('\n')) L.pre(body); else L.add(level, body);
    try { (console[level] || console.log).call(console, '[Falcon]', msg); } catch (e) {}
  }
  // #467 (majkinetor: "it was slow and UI was frozen after some time"): every
  // log line used to re-render the whole log pane synchronously (join of up to
  // 1500 lines + textContent + scroll), and every queue mutation re-rendered
  // the entire queue list. Under 3 concurrent workers that's a lot of layout
  // thrash on the SAME main thread the worker iframes are competing for.
  // Coalesce instead: mark what's dirty and repaint once per animation frame.
  let _dirty = {}, _rafPending = false;
  function scheduleRender(what) {
    _dirty[what] = true;
    if (_rafPending) return;
    _rafPending = true;
    requestAnimationFrame(() => {
      _rafPending = false;
      const d = _dirty; _dirty = {};
      if (d.queue) renderQueue();
      if (d.workers) renderWorkerLayout();
    });
  }
  // #467 (majkinetor, discussion #459): "some workers still randomly do not
  // submit stuff for the unknown reason" — intermittent and not reproducible
  // locally, so every step of a worker's run is traced at debug level, tagged
  // with WHICH worker (they run concurrently, so untagged lines interleave into
  // an unreadable mess). The goal is that a single real run's log says exactly
  // where a worker stopped short, without needing a live repro.
  // #705: the switch is the shared log's own (majkinetor: "component should have its own UI
  // for that"), off by default; a setting made with Falcon's old switch carries over once
  try { const was = GM_getValue('falcon:debug', null); if (was !== null) { Log.setDebug(was === true); GM_deleteValue('falcon:debug'); } } catch (e) {}
  const debugOn = () => Log.debugOn();
  function dbg(tag, msg) { if (debugOn()) log('debug', `${tag} ${msg}`); }

  /* ── queue item shape: {id, entityType, mbid, urls: [{url,linkTypeId}], note,
     disambiguation, isrcs, video, source, aliases: [{name, locale, type,
     primary, sortName, begin, end, ended}], cover: [{url, comment, type, candidates:
     [{provider,url,width?,height?,size?}]}], coverExistingCount, urlResults,
     status, error} ── entityType is one of artist/label/recording/release/
     release_group. Field usage by type (#496 — the rest are always present on
     the item internally for simplicity, but only these are ever read/rendered):
       - urls[]: all types (release_group and release included, #495)
       - isrcs[]: recording only
       - aliases[]: all types (#535) — each entry is one MB edit, submitted
         through /<entity>/<mbid>/add-alias rather than the entity's own edit
         form (see submitAlias). `type` is the alias type's NAME as MB spells
         it for that entity ("Recording name", "Search hint", "Legal name" on
         artists) and is resolved against the form's own <select>.
       - video: recording only (#534) — boolean, MB's Video checkbox. Only ever
         seeded when TRUE: leaving it out preserves an existing flag, so false
         means "don't touch", not "clear it". Falcon never unsets it on MB.
       - disambiguation: all five types (#533; MB's own form field for this is
         internally called `comment`, but Falcon's own field is named for what
         it actually is — #496: "don't use `comment` for two unrelated things").
         A release's is typed into MB's Knockout editor rather than seeded.
       - cover[]: release only — an ARRAY (a release can carry more than one
         cover image; Falcon today only ever populates one entry from Harmony,
         but the shape supports more so a future batch/JSON import can add
         several at once, #496). Each entry's own `comment` is THAT image's
         upload comment (e.g. "page 1"), unrelated to `disambiguation`. `type`
         is the MB cover-art type (front/back/booklet/…), default 'front'.
         `url` is auto-picked by pickBestCover, always user-editable.
         coverExistingCount (item-level, not per-cover-entry — it's a fact
         about the RELEASE, not about any one image being added) is set by
         checkExistingCoverArt. A release item can have urls[] AND cover[] at
         once (independent MB edits on the same entity — see workerLoop's
         `needsCover` handling and runCoverItem's `priorLinks` merge) or
         either alone.
     A release_group/release/artist/label/recording item with urls[] goes
     through the normal iframe/form worker path; a release's cover goes
     through runCoverItem's upload-API path instead — never both through the
     same mechanism. #467 (majkinetor): the same entity can carry
     several URLs — group those into ONE item/one edit-page visit rather than
     revisiting the same mbid N times (both unsafe — two workers must never load
     the same entity's /edit at once — and wasteful). Grouping happens at add-time
     (see addToQueue); nextQueued() additionally refuses to hand out a queued item
     whose entity is already 'active' in another worker, so a later-added item for
     the same entity can never race the one already in flight.
     `linkTypeId` is optional — when present (e.g. from Harmony, which already
     knows exactly which relationship type it wants) it's used to set the type
     select if MB renders one instead of auto-classifying; when absent MB's own
     classifier decides, same as before. The SAME url can legitimately appear
     twice with two different linkTypeId values (Harmony does this for e.g. a
     Bandcamp track that's both "stream for free" and "purchase for download") —
     handled by fillAndSubmit via MB's own "Add another relationship" row rather
     than re-typing the url, so dedup below is keyed on (url, linkTypeId), not url
     alone. */
  let queue = [];
  let _idSeq = 0;
  let running = false;
  // review-UX state (#467): which rows are checked (for bulk remove) / expanded
  // (showing their full url list) — kept outside `queue` itself since it's pure
  // display state, survives across renderQueue() calls (a full innerHTML replace).
  let _selectedIds = new Set();
  let _expandedIds = new Set();
  // #497 (majkinetor): per-entity-type processing toggle, shown as chips in
  // the queue toolbar ("artist 5", "release 7", ...). All ON by default —
  // turning one off excludes every QUEUED item of that type from the run
  // (nextQueued skips them) without removing them from the queue; an
  // already-active/done/failed item is untouched by toggling since this only
  // gates what a worker picks up NEXT, not history.
  let _disabledTypes = new Set();
  // #513 (majkinetor): "Its still not easily seeable that there were issues.
  // Lets add some chip with results in appropriate color if there are
  // issues... Make the chip clickable to filter in just those results." —
  // null shows everything; a status string shows only rows in that status.
  let _statusFilter = null;
  // #494: 'release' can carry BOTH a urls[] link (via the normal iframe/form
  // pipeline, like every other type — #495) AND a cover (via the upload API,
  // never the form; see runCoverItem) — a release item's worker turn runs
  // whichever of those it actually has. 'release_group' (#495) is a plain
  // urls[]-only type, same pipeline as artist/label/recording, no special
  // casing — MB's URL path for it is 'release-group' (hyphen) even though the
  // internal entityType value and seed-param prefix use 'release_group'
  // (underscore, matching MB's own `edit-release_group.` seed params); see
  // entityUrlSegment.
  const ENTITY_RE = /^(artist|label|recording|release|release_group)$/;
  const MBID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  // #713: a release item's barcode, digits only ('' for none)
  // #919: zeros alone (000000000000, Discogs' placeholder) are no barcode
  // #1225: `none` marks a release as having no barcode
  const barcodeOf = v => { if (/^\s*none\s*$/i.test(String(v == null ? '' : v))) return 'none'; const d = String(v == null ? '' : v).replace(/\D/g, ''); return /[1-9]/.test(d) ? d : ''; };
  // #727: a release item's labels: [{ mbid, name, catno, add }], a catalog number for a label the release has, or
  // (add) a label to add, with its catalog number if any
  const catnosOf = v => (Array.isArray(v) ? v : []).filter(l => l && MBID_RE.test(String(l.mbid || '')) && (String(l.catno || '').trim() || l.add === true))
    .map(l => ({ mbid: String(l.mbid), name: String(l.name || ''), catno: String(l.catno || '').trim(), ...(l.add === true ? { add: true } : {}) }));
  // #783: a release item's release event, for a release that has none: { date: { year, month, day }, country } (an ISO
  // code; the editor knows a country by its area id, and only [Worldwide]'s is known here), or null
  const AREA_IDS = { XW: '240' };
  const eventOf = v => {
    const d = v && typeof v === 'object' && v.date || {}, year = parseInt(d.year, 10);
    if (!year) return null;
    const country = String(v.country || '').toUpperCase();
    return { date: { year, month: parseInt(d.month, 10) || null, day: parseInt(d.day, 10) || null }, country: /^[A-Z]{2}$/.test(country) ? country : null };
  };
  // #783: a release item's track changes: [{ medium, position, title?, ms?, recording?, was? }], medium and position
  // from 1. `was` holds what the track had when the change was made ({ title?, ms? }, ms null for none): a track that
  // holds something else by now is left alone. Without it the change is made whatever the track holds. `recording`
  // also gives the recording the new title. The older `lengths` ([{ medium, position, ms }]) are lengths for tracks
  // that have none.
  const tracksOf = (v, lengths) => (Array.isArray(v) ? v : []).concat((Array.isArray(lengths) ? lengths : []).map(l => l && ({ medium: l.medium, position: l.position, ms: l.ms, was: { ms: null } })))
    .filter(t => t && +t.medium > 0 && +t.position > 0 && ((typeof t.title === 'string' && t.title.trim()) || +t.ms > 0))
    .map(t => {
      const o = { medium: +t.medium, position: +t.position };
      if (typeof t.title === 'string' && t.title.trim()) { o.title = t.title.trim(); if (t.recording === true) o.recording = true; }
      if (+t.ms > 0) o.ms = Math.round(+t.ms);
      const w = t.was && typeof t.was === 'object' ? t.was : null;
      if (w) {
        o.was = {};
        if ('title' in w && o.title) o.was.title = String(w.title || '');
        if ('ms' in w && o.ms) o.was.ms = +w.ms > 0 ? Math.round(+w.ms) : null;
        if (!Object.keys(o.was).length) delete o.was;
      }
      return o;
    })
    .filter((t, i, a) => a.findIndex(x => x.medium === t.medium && x.position === t.position) === i);
  const eventText = e => [e.date.year, e.date.month, e.date.day].filter(Boolean).map((x, i) => i ? String(x).padStart(2, '0') : x).join('-') + (e.country ? ' ' + e.country : '');
  // a length as MusicBrainz writes it (m:ss, h:mm:ss) and back to ms; null when it isn't one
  const lenText = ms => { const t = Math.round(ms / 1000), h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), x = String(t % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  const lenMs = v => { const m = String(v || '').trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{2})$/); return m ? ((+(m[1] || 0) * 60 + +m[2]) * 60 + +m[3]) * 1000 || null : null; };
  // #783: a recording item's length, in ms, or null
  const lengthOf = v => (+v > 0 ? Math.round(+v) : null);
  // #783: the panel's fields: the event as "2014-02-20 XW", the track changes as `1.2 "New title" +rec 5:02; 1.3 6:58`
  // (medium.position, a quoted title, +rec for the recording's title too, a length); `was` is kept from the item
  const parseEvent = v => { const m = String(v || '').trim().match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?(?:\s+([A-Za-z]{2}))?$/); return m ? eventOf({ date: { year: m[1], month: m[2], day: m[3] }, country: m[4] }) : null; };
  const tracksText = ts => (ts || []).map(t => `${t.medium}.${t.position}` + (t.title ? ` "${t.title.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"` + (t.recording ? ' +rec' : '') : '') + (t.ms ? ` ${lenText(t.ms)}` : '')).join('; ');
  const parseTracks = (v, old) => {
    const parts = [], s = String(v || '');
    let cur = '', q = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (q && c === '\\') { cur += c + (s[i + 1] || ''); i++; continue; }
      if (c === '"') q = !q;
      if (c === ';' && !q) { parts.push(cur); cur = ''; continue; }
      cur += c;
    }
    parts.push(cur);
    const out = [];
    for (const part of parts.map(x => x.trim()).filter(Boolean)) {
      const m = part.match(/^(\d+)\.(\d+)(?:\s+"((?:[^"\\]|\\.)*)")?(\s+\+rec)?(?:\s+(\S+))?$/);
      if (!m || (m[4] && m[3] == null)) return null;
      const ms = m[5] ? lenMs(m[5]) : null;
      if (m[5] && !ms) return null;
      const title = m[3] != null ? m[3].replace(/\\(.)/g, '$1').trim() : '';
      if (!title && !ms) return null;
      const t = { medium: +m[1], position: +m[2] };
      if (title) { t.title = title; if (m[4]) t.recording = true; }
      if (ms) t.ms = ms;
      const o = (old || []).find(x => x.medium === t.medium && x.position === t.position);
      if (o && o.was) { const w = {}; if ('title' in o.was && t.title) w.title = o.was.title; if ('ms' in o.was && t.ms) w.ms = o.was.ms; if (Object.keys(w).length) t.was = w; }
      out.push(t);
    }
    return out;
  };
  // #496: MB's own cover-art type vocabulary — same list as Art Station's
  // COVER_TYPES (art_station.user.js), kept identical so a type picked here
  // maps onto the exact same label MB's own add-cover-art form shows.
  const COVER_TYPES = ['Front', 'Back', 'Booklet', 'Medium', 'Tray', 'Obi', 'Spine', 'Track', 'Liner', 'Sticker', 'Poster', 'Watermark', 'Raw/Unedited', 'Matrix/Runout', 'Top', 'Bottom', 'Panel', 'Other'];
  const newCoverEntry = (url, candidates) => ({ url: url || '', comment: '', type: 'Front', candidates: candidates || [] });
  // #496: accepts the current array shape, the pre-#496 single-object shape
  // ({url, candidates}), and the even older bare top-level `coverCandidates`
  // — so a JSON file exported before this change still imports cleanly.
  function normalizeCoverForImport(r) {
    if (Array.isArray(r.cover)) return r.cover.filter(c => c && typeof c === 'object').map(c => ({
      url: String(c.url || ''), comment: String(c.comment || ''), type: String(c.type || 'Front'),
      candidates: Array.isArray(c.candidates) ? c.candidates : [],
    }));
    if (r.cover && typeof r.cover === 'object') return [{
      url: String(r.cover.url || ''), comment: String(r.comment || ''), type: 'Front',
      candidates: Array.isArray(r.cover.candidates) ? r.cover.candidates : [],
    }];
    if (Array.isArray(r.coverCandidates) && r.coverCandidates.length) return [newCoverEntry('', r.coverCandidates)];
    return [];
  }

  function normalizeEntityType(raw) {
    const t = String(raw || 'artist').trim().toLowerCase().replace(/-/g, '_');
    return ENTITY_RE.test(t) ? t : 'artist';
  }
  // MB's own URL path segment for an entity type — every type matches its
  // entityType verbatim except release_group, whose real path is
  // 'release-group' (hyphen) while the internal value/seed-param prefix stays
  // 'release_group' (underscore, MB's own inconsistency — verified live).
  function entityUrlSegment(entityType) { return entityType === 'release_group' ? 'release-group' : entityType; }
  // #533 (majkinetor): "We currently support Disambiguation for recordings.
  // Lets complete it for other entities." — then: "Release also has
  // disambiguation attribute. A field in 'Additional Information'. Not sure if
  // there is an API or form must be driven."
  //
  // Every MB entity has one, and Falcon now sets all five. They take two
  // different routes, because the release editor is not a form like the others:
  const DISAMBIGUATABLE = new Set(['artist', 'label', 'recording', 'release_group', 'release']);
  // …four are plain server-rendered forms, seeded straight from the url like
  // every other field here…
  const COMMENT_SEEDS = new Set(['artist', 'label', 'recording', 'release_group']);
  // #571 (majkinetor): "We should be able to change the name of the entity."
  //
  // Renaming splits exactly the same way disambiguation does, for exactly the
  // same reason — four server-rendered forms take `edit-<type>.name=` from the
  // query string, and the release editor is a Knockout app that ignores it, so
  // that one gets typed into (setReleaseName).
  //
  // The item field is `rename`, NOT `name`: `name` already means the entity's
  // CURRENT display name throughout the queue, the JSON model and the
  // `?falcon=` param. Overloading it would make an existing exported file with
  // names in it silently rename every entity in the queue on re-import.
  // #663: the names of MB's url link types, so a queued link reads "free streaming"
  // rather than "type 194". A static copy of /ws/js/type-info/link_type (url types
  // only); an id missing from it still shows as "type N".
  const URL_LINK_TYPES = {"72":"production","73":"get the music","74":"purchase for download","75":"download for free","76":"discogs","77":"amazon asin","78":"cover art link","79":"purchase for mail-order","82":"other databases","83":"IMDB samples","85":"free streaming","86":"vgmdb","88":"discography","89":"wikipedia","90":"discogs","93":"lyrics","94":"review","96":"other databases","97":"IMDb","171":"discography","172":"fanpage","173":"image","174":"purevolume","175":"purchase for mail-order","176":"purchase for download","177":"download for free","178":"IMDb","179":"wikipedia","180":"discogs","182":"biography","183":"official homepage","184":"discography page","185":"online community","187":"get the music","188":"other databases","189":"myspace","190":"BBC Music page","191":"vgmdb","192":"social network","193":"youtube","194":"free streaming","197":"lyrics","199":"blog","210":"vgmdb","211":"history site","212":"catalog site","213":"logo","214":"fanpage","215":"myspace","216":"wikipedia","217":"discogs","218":"social network","219":"official site","221":"online data","222":"other databases","224":"blog","225":"youtube","254":"purchase for download","255":"download for free","256":"production","257":"get the music","258":"IMDB samples","268":"free streaming","271":"lyrics","273":"other databases","274":"download for free","279":"wikipedia","280":"secondhandsongs","283":"allmusic","284":"allmusic","285":"allmusic","286":"allmusic","287":"official homepage","288":"discography entry","289":"songfacts","290":"soundcloud","291":"soundcloud","301":"license","302":"license","303":"video channel","304":"video channel","306":"other databases","307":"secondhandsongs","308":"secondhandsongs","310":"VIAF","311":"VIAF","312":"VIAF","313":"IMDb","351":"wikidata","352":"wikidata","353":"wikidata","354":"wikidata","355":"wikipedia","358":"wikidata","363":"official homepage","396":"image","429":"social network","462":"myspace","495":"video channel","528":"youtube","561":"other databases","594":"wikidata","595":"wikipedia","627":"blog","660":"online data","705":"discogs","706":"IMDb","707":"interview","713":"geonames","718":"bandcamp","719":"bandcamp","729":"show notes","730":"other databases","731":"wikipedia","732":"image","733":"wikidata","734":"information page","744":"wikipedia","745":"official homepage","746":"other databases","747":"discogs","749":"wikidata","753":"other databases","754":"IMSLP","755":"allmusic","782":"official homepage","783":"social network","784":"social network","785":"songkick","786":"songkick","787":"songkick","788":"vgmdb","789":"wikipedia","790":"wikidata","791":"youtube","792":"youtube","803":"other databases","804":"video channel","805":"video channel","808":"poster","811":"setlistfm","816":"setlistfm","817":"setlistfm","837":"last.fm","838":"last.fm","839":"last.fm","840":"last.fm","841":"online data","842":"review","843":"IMDb","850":"BookBrainz","851":"BookBrainz","852":"BookBrainz","853":"BookBrainz","854":"BookBrainz","860":"bandsintown","861":"bandsintown","862":"bandsintown","870":"soundcloud","897":"patronage","898":"patronage","899":"patronage","900":"patronage","901":"patronage","902":"crowdfunding","903":"crowdfunding","904":"crowdfunding","905":"crowdfunding","906":"crowdfunding","907":"crowdfunding","908":"crowdfunding","909":"crowdfunding","910":"crowdfunding","911":"get the score","912":"purchase for download","913":"purchase for mail-order","915":"podcast feed","919":"CD Baby","920":"VIAF","921":"work list entry","934":"geonames","938":"setlistfm","939":"license","940":"soundcloud","957":"get the music","958":"download for free","959":"purchase for download","960":"purchase for mail-order","971":"discogs","976":"secondhandsongs","977":"secondhandsongs","978":"streaming","979":"streaming","980":"streaming","981":"CPDL","982":"lyrics","984":"history site","992":"vgmdb","997":"free streaming","1001":"VIAF","1005":"streaming","1013":"vgmdb","1080":"youtube music","1083":"schedule","1086":"other databases","1087":"wikidata","1089":"discogs","1091":"get the music","1092":"bandcamp","1093":"allmusic","1130":"apple music","1131":"apple music","1167":"BookBrainz","1169":"discography entry","1188":"fanpage","1189":"fanpage","1190":"fanpage","1191":"fanpage","1192":"art gallery","1193":"ticketing","1194":"ticketing","1195":"ticketing","1196":"ticketing","1197":"ticketing","1254":"purchase artwork","1275":"discogs","1288":"logo","1289":"IMDb","1301":"fanpage","1302":"schedule"};
  const linkTypeName = id => URL_LINK_TYPES[id] || `type ${id}`;
  // #663: the url link types each entity can take (MusicBrainz's, current ones only), for the link editor's type picker
  const URL_TYPES_BY_ENTITY = {"release":"72,73,74,75,76,77,79,82,85,86,288,301,308,729,755,850,906,980","release_group":"88,89,90,93,94,96,97,284,287,353,853,907","artist":"171,172,173,174,175,176,177,178,179,180,182,183,184,185,187,188,189,191,192,193,194,197,199,283,291,303,307,310,352,707,718,754,785,816,840,841,852,862,897,902,919,978,981,1080,1131","label":"210,211,212,213,214,215,216,217,218,219,221,222,224,225,290,304,311,313,354,719,838,851,899,903,957,958,959,960,977,982,997,1005,1130","recording":"254,255,256,257,258,268,285,302,306,905,976,979","work":"271,273,274,279,280,286,289,312,351,843,854,908,911,912,913,921,939,992","area":"355,358,713,730","place":"363,396,429,462,495,528,561,594,595,627,660,705,706,787,817,861,900,909,920,934,940,984,1013","instrument":"732,733,734,753","series":"744,745,746,747,749,784,792,805,870,901,910,915,938,1001,1083","event":"782,783,786,788,789,790,791,803,804,808,811,839,842,860,898,904","genre":"1086,1087,1089,1091,1092,1093"};
  const urlTypesFor = entityType => (URL_TYPES_BY_ENTITY[entityType] || '').split(',').filter(Boolean)
    .sort((a, b) => linkTypeName(a).localeCompare(linkTypeName(b)));
  // "open.spotify.com" -> "Spotify": the registrable name, for the service tag
  function linkService(url) {
    try {
      const parts = new URL(url).hostname.replace(/^www\./, '').split('.');
      const n = parts.length > 2 && /^(co|com|org|net)$/.test(parts[parts.length - 2]) ? parts[parts.length - 3] : parts[parts.length - 2] || parts[0];
      return n.charAt(0).toUpperCase() + n.slice(1);
    } catch (e) { return ''; }
  }
  const RENAMEABLE = new Set(['artist', 'label', 'recording', 'release_group', 'release']);
  const NAME_SEEDS = new Set(['artist', 'label', 'recording', 'release_group']);
  // …and `release` is the odd one out. Its editor is a Knockout APP: the server
  // only hands seeded data to it on /release/add, so on /release/<mbid>/edit
  // both `edit-release.comment=` and `comment=` are ignored outright (verified
  // on the sandbox — the box stays empty and no edit is staged). Its state is
  // reachable though, so the field gets typed into instead; see
  // setReleaseComment. Note this is specific to the KO-owned fields: the
  // external-links section on the same page is a separate component that DOES
  // read `edit-release.url.N.text` from the query string, which is why seeded
  // release urls have always worked.
  // accepts: "<mbid>,<url>" · "<mbid> <url>" · "<entityType>:<mbid>,<url>" ·
  // or a full MB entity URL in place of the bare mbid.
  function parseLine(line) {
    const s = line.trim();
    if (!s || s.startsWith('#')) return null;
    let entityType = 'artist';
    let rest = s;
    const etm = rest.match(/^(artist|label|recording|release|release[_-]group)\s*:\s*(.+)$/i);
    if (etm) { entityType = normalizeEntityType(etm[1]); rest = etm[2]; }
    const parts = rest.split(/[,\s]+/).filter(Boolean);
    if (parts.length < 2) return null;
    let [entityPart, ...urlParts] = parts;
    const url = urlParts.join(' ');
    const um = entityPart.match(/musicbrainz\.org\/(artist|label|recording|release|release-group)\/([0-9a-f-]{36})/i);
    let mbid = entityPart;
    if (um) { entityType = normalizeEntityType(um[1]); mbid = um[2]; }
    if (!MBID_RE.test(mbid) || !/^https?:\/\//i.test(url)) return null;
    return { entityType, mbid: mbid.toLowerCase(), url, linkTypeId: null };
  }
  function parsePaste(text) {
    return String(text || '').split('\n').map(parseLine).filter(Boolean);
  }
  // Shared MB API throttle for name lookups (majkinetor, #467: "fetch them in
  // paralel with rate limit protection as usual (retry after etc, see how CH
  // does it") — mirrors Credit Hoarder's api-mb.js pattern: up to MAX_CONCURRENT
  // requests in flight with NO artificial per-request gap (a strict serial
  // 1.1s-apart queue was tried first and was simply too slow for a big batch),
  // and on an actual 429/503 every in-flight request cooperatively backs off
  // until a shared `pauseUntil` timestamp elapses (from the Retry-After header,
  // or exponential backoff if MB didn't send one).
  // #633: the pacing and the hold are now the shared request gate's (the ST-NET block),
  // one budget for every script and tab on the origin. This keeps its queue, so a run
  // can still drop the pending name lookups, and a priority entry still goes first.
  const gateLog = (lv, m) => log(lv === 'warn' ? 'warn' : 'info', m);
  const mbThrottle = (() => {
    const MAX_CONCURRENT = 4;
    let running = 0;
    const queue = [];
    function drain() {
      while (running < MAX_CONCURRENT && queue.length) {
        running++;
        const item = queue.shift();
        run(item).finally(() => { running--; drain(); });
      }
    }
    async function run(item) {
      const id = mbnRid();   // one request, every try: the Gate log groups them by it
      for (let attempt = 0; attempt <= item.retries; attempt++) {
        const label = item.url.split('/ws/2/').pop();
        const at = { u: item.url.replace(/^https?:\/\/[^/]+/, '').slice(0, 300), m: 'GET', reason: mbnReasonOf(item.url, 'GET') };   // for the network log
        await mbnSlot(Object.assign({ background: !item.priority, label, log: gateLog, id }, at));
        try {
          const res = await mbnWsFetch(item.url, { headers: { Accept: 'application/json' } });
          // #546: a backoff must never be silent, or a run patiently waiting out MusicBrainz
          // looks like one that hung; the gate logs every hold it starts.
          if ((await mbnAnswer(res.status, n => res.headers.get(n), Object.assign({ log: gateLog, label, background: !item.priority, id }, at))).throttled) {
            log('warn', `MusicBrainz returned ${res.status} — retrying after the hold (attempt ${attempt + 1} of ${item.retries + 1})`);
            continue;
          }
          if (!res.ok) { item.resolve(null); return; }
          item.resolve(await res.json());
          return;
        } catch (e) {
          mbnTrace({ e: 'error', l: label, b: +!item.priority, id: id, err: String((e && e.message) || e).slice(0, 80) });
          if (attempt === item.retries) { item.resolve(null); return; }
          await wait(500);
        }
      }
      item.resolve(null);
    }
    return {
      // #494 follow-up (majkinetor, live: a duplicate-cover-art warning took
      // ~20s to appear on a batch with a full recording list ahead of it —
      // "It should be prioritized"): `priority` jumps the FRONT of this
      // FIFO queue rather than the back, for the (rare) callers whose result
      // is actionable, not cosmetic like a name lookup.
      fetchJson: (url, retries, priority) => new Promise(resolve => { const entry = { url, retries: retries == null ? 3 : retries, resolve, priority: !!priority }; priority ? queue.unshift(entry) : queue.push(entry); drain(); }),
      // Drop everything not yet started, resolving each caller with null. Used
      // when a run begins: a backlog of cosmetic name lookups must not spend the
      // rate-limit budget the workers need. In-flight requests are left to
      // finish — there are at most MAX_CONCURRENT of them and aborting mid-flight
      // buys nothing.
      cancelPending() { const n = queue.length; queue.splice(0).forEach(item => item.resolve(null)); return n; },
      pendingCount: () => queue.length,
    };
  })();
  // resolves an entity's real name/title for display, instead of a truncated mbid —
  // same-origin fetch to MB's own public API (no GM_xmlhttpRequest needed; Falcon's
  // panel only ever renders on musicbrainz.org itself), through the throttle above.
  // Cached per entity since the same mbid can appear across several queue items.
  const _nameCache = new Map();
  // ⚠ Name lookups YIELD to a run (majkinetor: "any ongoing scanning for names
  // should probably be stopped on starting the queue so not to slow it down or
  // induce rate limit that would influence workers").
  //
  // They are cosmetic — a row shows `recording/2aa5e6cc` until its title lands —
  // but they are not free: a big paste queues one /ws/2 call per entity, and
  // MusicBrainz rate-limits per IP, so a backlog still in flight when Start is
  // pressed competes with the workers' own edit-page loads for the same budget.
  // A 503 there is not cosmetic at all; it fails the item.
  //
  // So a run suspends them: new lookups return immediately, and the throttle's
  // whole pending backlog is dropped rather than deferred (those requests would
  // otherwise still fire, just later, which is the same problem moved). Rows
  // keep whatever label they already have.
  let _namesSuspended = false;
  function suspendNameLookups() {
    _namesSuspended = true;
    const dropped = mbThrottle.cancelPending();
    if (dropped) dbg('[names]', `dropped ${dropped} pending name lookup(s) so they don't compete with the workers`);
  }
  function resumeNameLookups() { _namesSuspended = false; }
  // #509 follow-up (majkinetor): "I don't think its working, although not
  // sure. Lets add debug log for track fetching - list entity mbid and if
  // name is fetched or passed." — every entity's name resolution logs which
  // path it took (Harmony-scraped and passed straight through, vs. an MB API
  // fetch) so it's actually verifiable from the Log tab instead of assumed.
  async function fetchEntityName(entityType, mbid) {
    const key = entityType + ':' + mbid;
    if (_nameCache.has(key)) { dbg('[names]', `${key} — cached: "${_nameCache.get(key)}"`); return _nameCache.get(key); }
    if (_namesSuspended) { dbg('[names]', `${key} — fetch skipped, lookups suspended (a run is active)`); return null; }
    dbg('[names]', `${key} — fetching from MB (no name passed from source)`);
    const j = await mbThrottle.fetchJson(`${MB_ORIGIN}/ws/2/${entityUrlSegment(entityType)}/${mbid}?fmt=json`);
    const name = j ? (j.title || j.name || null) : null;   // recordings/releases/RGs: title; artist/label: name
    if (name) _nameCache.set(key, name);
    dbg('[names]', `${key} — fetched: ${name ? `"${name}"` : 'null (MB lookup failed or returned no name)'}`);
    return name;
  }
  // #858: what an item brings, for the worker's first log line
  function itemChanges(item) {
    const out = [];
    (item.urls || []).forEach(u => out.push(`link ${u.url}${u.linkTypeId ? ` (${linkTypeName(u.linkTypeId)})` : ''}`));
    if ((item.rename || '').trim()) out.push(`name "${item.rename}"`);
    if ((item.disambiguation || '').trim()) out.push(`disambiguation "${item.disambiguation}"`);
    if (item.barcode) out.push(item.barcode === 'none' ? 'no barcode' : `barcode ${item.barcode}`);
    if ((item.labels || []).length) out.push(`${item.labels.length} label(s)/catalog number(s)`);
    if (item.event) out.push('release event');
    if ((item.tracks || []).length) out.push(`${item.tracks.length} track(s)`);
    const isrcs = (item.isrcs || []).filter(Boolean);
    if (isrcs.length) out.push(`ISRC ${isrcs.join(', ')}`);
    if (item.video) out.push('video');
    if (item.length) out.push(`length ${item.length} ms`);
    const aliases = (item.aliases || []).filter(a => a && String(a.name || '').trim());
    if (aliases.length) out.push(`${aliases.length} alias(es)`);
    const tags = tagsOf(item.tags);
    if (tags.length) out.push(`tags ${tags.join(', ')}`);
    const covers = (item.cover || []).filter(c => c.url || (c.candidates || []).length);
    if (covers.length) out.push(`${covers.length} cover(s)`);
    return out.join(' · ') || 'nothing';
  }
  function entityLabel(item) { return item.name || `${item.entityType}/${item.mbid.slice(0, 8)}`; }
  // #509 follow-up (majkinetor, live: several items stayed nameless
  // permanently — "when name is null, it blocks from fetching it"). Root
  // cause: suspendNameLookups()'s cancelPending() resolves every not-yet-
  // STARTED cosmetic name lookup with null so it doesn't compete with the
  // workers' rate-limit budget — correct while a run is active, but nothing
  // ever gave a cancelled item a second try afterwards, so a lookup that
  // lost that race stayed null forever even once the budget was free again.
  // Sweep every still-nameless item once the suspension actually lifts
  // (run finishes or is stopped) — same shape as importQueueJson's own
  // post-import sweep, just re-triggerable instead of one-shot.
  function resolveMissingNames() {
    queue.filter(i => !i.name && i.status === 'queued').forEach(i => {
      fetchEntityName(i.entityType, i.mbid).then(n => { if (n) { i.name = n; scheduleRender('queue'); if (i.entityType === 'release') noteSessionReleaseName(n); } });
    });
  }
  // merges each parsed {entityType,mbid,url,linkTypeId,note?} into an existing
  // STILL-QUEUED item for the same entity (never merges into an active/done/failed
  // one — that item has already been claimed or finished), else creates a new item.
  function addToQueue(parsed) {
    let merged = 0, added = 0;
    parsed.forEach(p => {
      // #494/#495: a cover-shaped tuple (coverCandidates, no url — only ever
      // 'release', from Harmony's cover scraper) merges into/creates a release
      // item's `cover`, entirely separately from urls[] — a release item can
      // have BOTH a cover AND urls (added via the generic path just below,
      // same as any other type), landing in the same item since both paths
      // dedup on (entityType, mbid) identically.
      // #537: with "Ignore Harmony cover art" on, a cover payload is dropped
      // here as well as at send time — an older Harmony tab (or a hand-made
      // ?falcon= url) can still carry one, and the option should hold.
      if (p.entityType === 'release' && p.coverCandidates && cfg.skipHarmonyCovers) {
        log('info', `ignoring cover art for release ${p.mbid} — "Ignore Harmony cover art" is on`);
        return;   // this is a forEach callback, not a loop
      }
      if (p.entityType === 'release' && p.coverCandidates) {
        const existingRel = queue.find(i => i.status === 'queued' && i.entityType === 'release' && i.mbid === p.mbid);
        if (existingRel) {
          if (p.source && !existingRel.source) existingRel.source = p.source;
          if (!existingRel.cover.length) existingRel.cover.push(newCoverEntry());
          const entry = existingRel.cover[0];
          const before = entry.candidates.length;
          p.coverCandidates.forEach(c => { if (!entry.candidates.some(x => x.url === c.url || x.original === c.url)) entry.candidates.push(c); });
          if (entry.candidates.length > before) existingRel._coverPickPromise = trackSettling(pickBestCover(existingRel));
          if (existingRel.coverExistingCount == null) existingRel._coverCheckPromise = checkExistingCoverArt(existingRel);
          merged++;
          return;
        }
        const relItem = { id: 'f' + (++_idSeq), entityType: 'release', mbid: p.mbid, urls: [], note: p.note || '', source: p.source || '', disambiguation: '', rename: '', isrcs: [], video: false, aliases: [], cover: [newCoverEntry('', p.coverCandidates)], coverExistingCount: null, name: null, urlResults: null, status: 'queued', error: '' };
        queue.push(relItem);
        fetchEntityName('release', p.mbid).then(name => { if (name) { relItem.name = name; renderQueue(); noteSessionReleaseName(name); } });
        relItem._coverPickPromise = trackSettling(pickBestCover(relItem));
        relItem._coverCheckPromise = checkExistingCoverArt(relItem);
        added++;
        return;
      }
      // #500 (majkinetor): a release whose recordings have NO external links
      // at all (only a cover + ISRCs) left scrapeHarmonyActions with zero
      // recording tuples to zip isrcs onto — dropped silently, since Falcon
      // had no independent view of the tracklist to place them on otherwise.
      // This tuple carries no mbid/url of its own yet — resolveIsrcFallback
      // fetches the release's actual tracklist and re-enters addToQueue with
      // real per-recording isrc tuples once it has one, same
      // queue-first-resolve-after shape as #494's cover candidates.
      if (p.entityType === 'recording' && p.pendingIsrcs) {
        trackSettling(resolveIsrcFallback(p.pendingIsrcs.mbid, p.pendingIsrcs.isrcs, p.pendingIsrcs.note));
        return;
      }
      const existing = queue.find(i => i.status === 'queued' && i.entityType === p.entityType && i.mbid === p.mbid);
      const linkTypeId = p.linkTypeId || null;
      if (existing) {
        // #500: a url-less tuple (isrc-only fallback resolution) has nothing
        // to add to urls[] — only #474's comment/isrc fields.
        if (p.url && !existing.urls.some(u => u.url === p.url && u.linkTypeId === linkTypeId)) { existing.urls.push({ url: p.url, linkTypeId }); merged++; }
        if (p.note && !existing.note) existing.note = p.note;
        // #474: disambiguation + ISRC — recording-only, additive (a later tuple
        // for the same mbid shouldn't clobber a disambiguation/isrc it already has).
        if (p.disambiguation && !existing.disambiguation) existing.disambiguation = p.disambiguation;
        if (p.isrc && !(existing.isrcs || []).includes(p.isrc)) (existing.isrcs = existing.isrcs || []).push(p.isrc);
        // #509: a name Harmony already resolved beats a later async MB lookup.
        if (p.name && !existing.name) { existing.name = p.name; if (existing.entityType === 'release') noteSessionReleaseName(p.name); }
        return;
      }
      const item = { id: 'f' + (++_idSeq), entityType: p.entityType, mbid: p.mbid, urls: p.url ? [{ url: p.url, linkTypeId }] : [], note: p.note || '', disambiguation: p.disambiguation || '', rename: p.rename || '', isrcs: p.isrc ? [p.isrc] : [], video: p.video === true, aliases: normalizeAliases(p.aliases), cover: [], coverExistingCount: null, name: p.name || null, urlResults: null, status: 'queued', error: '' };
      queue.push(item);
      // #509 (majkinetor): "Since Harmony already resolves names, we could
      // just fetch and use them instead of bombing MB." scrapeHarmonyActions
      // already scraped the name straight off Harmony's own page — only
      // fall back to Falcon's own MB lookup when a tuple didn't carry one
      // (paste, `?falcon=` URL, JSON import without a name field).
      if (p.name) { dbg('[names]', `${p.entityType}:${p.mbid} — passed from source: "${p.name}"`); if (p.entityType === 'release') noteSessionReleaseName(p.name); }
      else fetchEntityName(p.entityType, p.mbid).then(name => { if (name) { item.name = name; renderQueue(); if (p.entityType === 'release') noteSessionReleaseName(name); } });
      added++;
    });
    // #508 follow-up: anything newly queued while a run is already active
    // (ISRC fallback resolving late, a mid-run import, ...) should get
    // picked up by a full worker fleet, not whatever's left running.
    if (added > 0) topUpWorkers();
    return { merged, added };
  }
  /* ── #532: add the current release's entities to the queue ────────────────
     (majkinetor) "When falcon is started on release page, it is empty. We
     could have an Add button that can add related entities so we could edit
     supported fields. I am interested in recordings disambiguation now. It
     could also serve as a way to produce JSON that person can fill up later."

     So this is deliberately NOT an import of things to submit — it seeds the
     queue with the release's own entities as EMPTY, editable rows. Fill in a
     disambiguation (or ISRC, or url) on the ones you care about and press
     Start; rows still carrying nothing are skipped rather than failed (see
     the no-work guard in workerLoop), which is what makes "add now, fill in
     later" and "export as JSON, fill it in, re-import" both work. */
  const RELEASE_PATH_RE = /\/release\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
  const RG_PATH_RE = /\/release-group\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
  const SERIES_PATH_RE = /\/series\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
  const LABEL_PATH_RE = /\/label\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
  // What can this page offer? release-group pages have no tracklist of their own.
  function pageEntityContext() {
    if (ON_HARMONY) return null;
    const rg = location.pathname.match(RG_PATH_RE);
    if (rg) return { kind: 'release-group', mbid: rg[1] };
    const rel = location.pathname.match(RELEASE_PATH_RE);
    if (rel) return { kind: 'release', mbid: rel[1] };
    // #572 (majkinetor): "Falcon should be able to seed from RG and release
    // series." A series page is the natural place to start a bulk rename — the
    // whole point of the issue is conforming the names of everything in one.
    const ser = location.pathname.match(SERIES_PATH_RE);
    if (ser) return { kind: 'series', mbid: ser[1] };
    const label = location.pathname.match(LABEL_PATH_RE);
    if (label) return { kind: 'label', mbid: label[1] };
    return null;
  }
  // #572: a series' contents are RELATIONSHIPS, not a browsable collection —
  // there is no /ws/2/release-group?series=… endpoint — so one lookup with the
  // relationship includes returns the whole membership in a single request.
  // `ordering-key` is the series' own ordering, which is the order a human sees
  // on the page, so rows arrive in that order rather than MB's relation order.
  async function fetchSeriesMembers(mbid) {
    const url = `${MB_ORIGIN}/ws/2/series/${mbid}?inc=release-group-rels+release-rels&fmt=json`;
    const j = await mbThrottle.fetchJson(url, undefined, true);
    const members = [];
    for (const rel of (j && j.relations) || []) {
      const tt = rel['target-type'];
      if (tt !== 'release_group' && tt !== 'release') continue;
      const tgt = rel[tt];
      if (!tgt || !tgt.id) continue;
      members.push({
        entityType: tt, mbid: tgt.id, name: tgt.title || tgt.name || null,
        orderingKey: Number(rel['ordering-key']) || 0,
      });
    }
    members.sort((a, b) => a.orderingKey - b.orderingKey);
    return { name: (j && j.name) || '', type: (j && j.type) || '', members };
  }
  // The release groups behind a list of releases. There is no browse endpoint
  // for this either, so it is one lookup per release — deliberately opt-in in
  // the menu, and noisy in the log, because 40 releases is 40 round trips.
  async function fetchReleaseGroupsOf(releases) {
    const out = [];
    const seen = new Set();
    for (let i = 0; i < releases.length; i++) {
      const j = await mbThrottle.fetchJson(`${MB_ORIGIN}/ws/2/release/${releases[i].mbid}?inc=release-groups&fmt=json`, undefined, true);
      const rg = j && j['release-group'];
      if (rg && rg.id && !seen.has(rg.id)) { seen.add(rg.id); out.push({ entityType: 'release_group', mbid: rg.id, name: rg.title || null, note: '' }); }
      if ((i + 1) % 10 === 0) log('info', `…read the release group of ${i + 1}/${releases.length} release(s)`);
    }
    return out;
  }
  // One request covers every type offered below.
  async function fetchReleaseGraph(mbid) {
    const url = `${MB_ORIGIN}/ws/2/release/${mbid}?inc=recordings+artist-credits+labels+release-groups+media&fmt=json`;
    return await mbThrottle.fetchJson(url, undefined, true);
  }
  // #533 follow-up (majkinetor): "Add from group should have releases" — on a
  // release-group page the menu only ever offered the group itself.
  // ⚠ BROWSE, not search. `/ws/2/release?release-group=<mbid>` pages
  // deterministically; the indexed-search equivalent (`query=rgid:`) drops and
  // repeats rows across pages — measured elsewhere in this repo at 310 hits for
  // 224 distinct releases, with 86 never returned at all. A missing release
  // here would look like the group simply not having it.
  async function fetchGroupReleases(rgMbid) {
    const out = [];
    const seen = new Set();
    for (let offset = 0; offset < 5000; offset += 100) {
      const url = `${MB_ORIGIN}/ws/2/release?release-group=${rgMbid}&limit=100&offset=${offset}&fmt=json`;
      const j = await mbThrottle.fetchJson(url, undefined, true);
      const batch = (j && j.releases) || [];
      // #546: a group with several hundred releases is several requests deep
      // with nothing said in between.
      if (offset > 0 || batch.length >= 100) log('info', `…read ${out.length + batch.length} release(s) so far from this group`);
      for (const r of batch) {
        if (!r.id || seen.has(r.id)) continue;
        seen.add(r.id);
        out.push({ entityType: 'release', mbid: r.id, name: r.title || null, note: '' });
      }
      const total = j && j['release-count'];
      if (!batch.length || (total != null && out.length >= total)) break;
    }
    return out;
  }
  // Browse the label's releases, including their groups in the same response.
  async function fetchLabelReleases(mbid, want) {
    const out = [], seen = new Set();
    const push = (entityType, entity) => {
      if (!entity || !entity.id || seen.has(entityType + ':' + entity.id)) return;
      seen.add(entityType + ':' + entity.id);
      out.push({ entityType, mbid: entity.id, name: entity.title || null, note: '' });
    };
    for (let offset = 0; ; offset += 100) {
      const url = `${MB_ORIGIN}/ws/2/release?label=${mbid}&inc=release-groups&limit=100&offset=${offset}&fmt=json`;
      const j = await mbThrottle.fetchJson(url, undefined, true);
      if (!j || !Array.isArray(j.releases)) throw new Error('MusicBrainz did not return the release list');
      const batch = j.releases;
      for (const release of batch) {
        if (want.release) push('release', release);
        if (want.release_group) push('release_group', release['release-group']);
      }
      if (offset || batch.length === 100) log('info', `…read ${offset + batch.length} release(s) from this label`);
      if (!batch.length || (j['release-count'] != null ? offset + batch.length >= j['release-count'] : batch.length < 100)) break;
    }
    return out;
  }
  // Turn that graph into addToQueue tuples for the chosen types. Names come
  // straight from the response so no row needs a follow-up name lookup (#509).
  function releaseGraphTuples(j, want, note) {
    const out = [];
    const seen = new Set();
    const push = (entityType, mbid, name) => {
      if (!mbid) return;
      const k = entityType + ':' + mbid; if (seen.has(k)) return; seen.add(k);
      out.push({ entityType, mbid, name: name || null, note });
    };
    if (want.recording) for (const m of (j.media || [])) for (const t of (m.tracks || [])) {
      const r = t.recording; if (r) push('recording', r.id, r.title || t.title);
    }
    if (want.release) push('release', j.id, j.title);
    if (want.release_group && j['release-group']) push('release_group', j['release-group'].id, j['release-group'].title);
    if (want.artist) {
      for (const ac of (j['artist-credit'] || [])) if (ac.artist) push('artist', ac.artist.id, ac.artist.name);
      for (const m of (j.media || [])) for (const t of (m.tracks || [])) {
        for (const ac of ((t.recording && t.recording['artist-credit']) || t['artist-credit'] || [])) if (ac.artist) push('artist', ac.artist.id, ac.artist.name);
      }
    }
    if (want.label) for (const li of (j['label-info'] || [])) if (li.label) push('label', li.label.id, li.label.name);
    return out;
  }
  // #500: fetches the release's real tracklist (recording mbids in track
  // order) and places each Nth ISRC onto the Nth recording — the same
  // positional convention scrapeHarmonyActions already uses when it DOES
  // have link-tuples to zip onto, just resolved from MB's own API instead of
  // scraped anchors when there are none.
  async function resolveIsrcFallback(releaseMbid, isrcs, note) {
    const j = await mbThrottle.fetchJson(`${MB_ORIGIN}/ws/2/release/${releaseMbid}?inc=recordings&fmt=json`, undefined, true);
    // ⚠ A failed lookup must not become "no ISRCs" — say so loudly. Silently
    // dropping them is how a batch looks finished while half its data never
    // left (#530/#531 are the same bug class).
    if (!j || !Array.isArray(j.media)) {
      log('error', `ISRCs: could not read ${releaseMbid}'s tracklist from MusicBrainz — ${isrcs.filter(Boolean).length} ISRC(s) were NOT queued. Reload and send again.`);
      return;
    }
    const recMbids = [];
    for (const m of j.media) for (const t of (m.tracks || [])) recMbids.push(t.recording && t.recording.id);
    const tuples = [];
    const orphans = [];
    isrcs.forEach((isrc, i) => {
      if (!isrc) return;
      if (recMbids[i]) tuples.push({ entityType: 'recording', mbid: recMbids[i], note, isrc });
      else orphans.push(`isrc${i + 1}=${isrc}`);
    });
    // #540: MagicISRC numbers isrcN by track position, so a count mismatch means
    // the tracklist changed since Harmony read it. Placing "as many as fit"
    // would be exactly the misalignment this whole change exists to prevent.
    if (orphans.length) {
      log('warn', `ISRCs: MusicBrainz shows ${recMbids.length} track(s) but Harmony sent ${isrcs.length} ISRC(s) — ${orphans.length} had no track to sit on and were dropped rather than guessed at (${orphans.join(', ')}). Has the tracklist changed?`);
    }
    if (!tuples.length) { log('warn', `ISRCs: none of ${releaseMbid}'s ISRCs could be matched to a track position`); return; }
    const res = addToQueue(tuples);
    log('info', `ISRCs: placed ${res.added + res.merged} on ${releaseMbid}'s tracklist by track position (isrc1 → track 1, …)`);
  }
  // Reads what the Export button writes, and is deliberately forgiving about the
  // shape: the wrapper object `{items:[...]}`, or a bare array of items, or a
  // bare array of the flat `{mbid,url,linkTypeId}` rows that `?falcon=` and
  // Harmony use — someone hand-writing a queue shouldn't have to guess which.
  //
  // An imported item keeps its STATUS. Re-importing a finished run therefore
  // shows what already happened rather than silently re-queueing committed
  // edits; only rows that are still `queued` will be picked up by a worker. That
  // makes "export a failed run, fix the bad urls, import, Start" work without
  // duplicating everything that already succeeded.
  // opts.merge (#671): an item for an entity already queued adds its links to that item instead
  // of queueing it twice — a batch handed over again (another script, ?falcon=) would otherwise
  // run each entity once per send. A file Import restores a saved queue as it was, so it doesn't.
  function importQueueJson(text, sourceName, opts) {
    let data;
    try { data = JSON.parse(text); } catch (e) { log('error', `${sourceName || 'import'}: not valid JSON — ${e.message}`); return { added: 0, merged: 0 }; }
    const rows = Array.isArray(data) ? data : (data && Array.isArray(data.items) ? data.items : null);
    // #573: a root-level `note` is the batch note for the whole file. Per-item
    // `note` is untouched and still means that one edit's own note.
    if (data && !Array.isArray(data) && typeof data.note === 'string') {
      setBatchNote(data.note);
      syncBatchNoteUi(true);
      if (batchNote()) log('info', `batch edit note set from ${sourceName || 'import'}: ${JSON.stringify(batchNote())}`);
    }
    if (data && !Array.isArray(data) && typeof data.name === 'string' && data.name.trim()) {
      _batchName = data.name.trim();
      noteSessionReleaseName(_batchName);
      log('info', `batch name from ${sourceName || 'import'}: ${JSON.stringify(_batchName)}`);
    }
    if (!rows) { log('error', `${sourceName || 'import'}: no items found (expected {"items":[…]} or an array)`); return { added: 0, merged: 0 }; }

    let added = 0, merged = 0, skipped = 0;
    const flat = [];
    rows.forEach(r => {
      if (!r || typeof r !== 'object' || !MBID_RE.test(String(r.mbid || ''))) { skipped++; return; }
      const type = normalizeEntityType(r.entityType);
      // #494: a release row has no urls[] at all — its payload is r.cover.
      const coverArr = type === 'release' ? normalizeCoverForImport(r) : [];
      const hasCover = coverArr.some(c => c.url || (c.candidates && c.candidates.length));
      // ⚠ Work out what this row actually CARRIES before deciding how to read
      // it. This gate used to be `Array.isArray(r.urls) || hasCover`, which
      // silently rejected any hand-written row that simply had no "urls" key —
      // including the alias example shipped in examples/aliases.json ("added 0
      // item(s), skipped 2 unusable row(s)"). urls is optional now; a row is
      // importable if it carries any payload Falcon knows how to submit.
      const hasMeta = (DISAMBIGUATABLE.has(type) && !!(r.disambiguation || r.comment))
        || (RENAMEABLE.has(type) && !!r.rename)
        || (type === 'release' && !!barcodeOf(r.barcode))
        || (type === 'release' && catnosOf(r.labels).length > 0)
        || (type === 'release' && !!eventOf(r.event))
        || (type === 'release' && tracksOf(r.tracks, r.lengths).length > 0)
        || (type === 'recording' && Array.isArray(r.isrcs) && r.isrcs.some(Boolean))
        || (type === 'recording' && r.video === true)
        || (type === 'recording' && !!lengthOf(r.length))
        || normalizeAliases(r.aliases).length > 0
        || tagsOf(r.tags).length > 0;
      if (Array.isArray(r.urls) || hasCover || hasMeta) {
        // full item: reinstate it whole, status and all
        const urls = Array.isArray(r.urls) ? r.urls.filter(u => u && u.url).map(u => ({ url: String(u.url), linkTypeId: u.linkTypeId || null })) : [];
        // #474/#533: a row carrying only a disambiguation/isrc/video/alias (no
        // urls at all) is a legitimate item — hasMeta above is what decides
        // that, per type: disambiguation on any of the five, ISRC and video on
        // recordings, aliases on everything. (r.comment accepted too —
        // pre-#496 exports used that field name.) A row with none of it is the
        // only kind that gets rejected.
        if (!urls.length && !hasMeta && !hasCover) { skipped++; return; }
        const reItem = {
          id: 'f' + (++_idSeq), entityType: type, mbid: r.mbid, urls,
          note: r.note || '', disambiguation: r.disambiguation || r.comment || '',
          rename: RENAMEABLE.has(type) ? String(r.rename || '') : '',
          barcode: type === 'release' ? barcodeOf(r.barcode) : '',
          labels: type === 'release' ? catnosOf(r.labels) : [],
          event: type === 'release' ? eventOf(r.event) : null,
          tracks: type === 'release' ? tracksOf(r.tracks, r.lengths) : [],
          isrcs: Array.isArray(r.isrcs) ? r.isrcs.filter(Boolean).map(String) : [],
          video: type === 'recording' && r.video === true,
          length: type === 'recording' ? lengthOf(r.length) : null,
          aliases: normalizeAliases(r.aliases),
          tags: tagsOf(r.tags),
          source: typeof r.source === 'string' ? r.source : '',
          cover: coverArr, coverExistingCount: null,
          name: r.name || null, urlResults: r.urlResults || null,
          status: ['done', 'failed', 'partial', 'skipped', 'manual'].includes(r.status) ? r.status : 'queued',
          error: r.error || '',
        };
        const same = opts && opts.merge && reItem.status === 'queued' && queue.find(i => i.status === 'queued' && i.entityType === type && i.mbid === r.mbid);
        if (same) {
          const before = same.urls.length;
          urls.forEach(u => { if (!same.urls.some(x => x.url === u.url && x.linkTypeId === u.linkTypeId)) same.urls.push(u); });
          if (reItem.name && !same.name) same.name = reItem.name;
          if (reItem.barcode && !same.barcode) same.barcode = reItem.barcode;
          reItem.labels.forEach(l => { same.labels = same.labels || []; if (!same.labels.some(x => x.mbid === l.mbid)) same.labels.push(l); });
          if (reItem.event && !same.event) same.event = reItem.event;
          reItem.tracks.forEach(l => { same.tracks = same.tracks || []; if (!same.tracks.some(x => x.medium === l.medium && x.position === l.position)) same.tracks.push(l); });
          const newAliases = reItem.aliases.filter(a => !isDuplicateAlias(a, same.aliases || []));
          same.aliases = [...(same.aliases || []), ...newAliases];
          if (reItem.note && !String(same.note || '').includes(reItem.note)) same.note = [same.note, reItem.note].filter(Boolean).join('\n');
          merged += same.urls.length - before + newAliases.length;
          dbg('[import]', `${type}:${r.mbid} is queued already — ${same.urls.length - before} new url(s) and ${newAliases.length} new alias(es) merged into it`);
          return;
        }
        queue.push(reItem);
        if (hasCover && reItem.status === 'queued') reItem._coverCheckPromise = checkExistingCoverArt(reItem);
        added++;
      } else if (r.url) {
        flat.push({ entityType: type, mbid: r.mbid, url: String(r.url), linkTypeId: r.linkTypeId || null, note: r.note || '', disambiguation: r.disambiguation || r.comment || '', rename: r.rename || '', isrc: r.isrc || (Array.isArray(r.isrcs) ? r.isrcs[0] : null) || null, name: r.name || null });
      } else skipped++;
    });
    if (flat.length) { const res = addToQueue(flat); added += res.added; merged += res.merged; }

    renderQueue();
    // names for anything that arrived without one — unless a run is under way,
    // in which case these would compete with the workers for MB's rate limit
    // (fetchEntityName's own _namesSuspended check still applies here).
    resolveMissingNames();
    log('info', `${sourceName || 'import'}: added ${added} item(s)`
      + (merged ? `, merged ${merged} url(s) and alias(es)` : '')
      + (skipped ? `, skipped ${skipped} unusable row(s)` : ''));
    return { added, merged, skipped };
  }

  /* ── #1236: translate the titles with an AI chat ─────────────────────────
     Falcon calls no AI itself: it writes a prompt from what MusicBrainz has (the release, and
     the tracklists of its group's other releases), opens it in the chat picked, and reads
     the answer back as queue JSON on Ctrl+V. The result is aliases only: the titles stay
     as printed. The chats are the shared block's (dev/ai/ai-chat.mjs). */
  // <ST-AI> — generated by dev/ai/sync-ai.mjs from dev/ai/ai-chat.mjs — DO NOT EDIT
  const MBAI_CHATS = [{"name":"ChatGPT","dom":"chatgpt.com","q":"https://chatgpt.com/?q=","home":"https://chatgpt.com/","max":30000},{"name":"Claude","dom":"claude.ai","q":"https://claude.ai/new?q=","home":"https://claude.ai/new","max":14000},{"name":"Gemini","dom":"gemini.google.com","q":"","home":"https://gemini.google.com/app","max":0},{"name":"Perplexity","dom":"perplexity.ai","q":"https://www.perplexity.ai/search?q=","home":"https://www.perplexity.ai/","max":14000},{"name":"Grok","dom":"grok.com","q":"https://grok.com/?q=","home":"https://grok.com/","max":6000},{"name":"Copilot","dom":"copilot.microsoft.com","q":"https://copilot.microsoft.com/?q=","home":"https://copilot.microsoft.com/","max":14000}];
  function mbaiChat(name) { return MBAI_CHATS.find(p => p.name === name) || null; }
  function mbaiTarget(chat, prompt) {
      const url = chat.q ? chat.q + encodeURIComponent(prompt) : '';
      return url && url.length <= chat.max ? { url, inLink: true } : { url: chat.home, inLink: false };
  }
  function mbaiRows(last, c, icon, esc) {
      return MBAI_CHATS.slice().sort((a, b) => (b.name === last) - (a.name === last))
          .map(p => `<button type="button" class="${c.row}${p.name === last ? ' ' + c.last : ''}" data-n="${esc(p.name)}"><img class="${c.icon}" src="${esc(icon(p.dom))}" alt="" width="16" height="16">${esc(p.name)}</button>`).join('');
  }
  // </ST-AI>
  const TR_ALIAS_TYPE = { recording: 'Recording name', release: 'Release name', release_group: 'Release group name' };
  const TR_MAX_LISTS = 10, TR_MAX_READS = 5;   // other tracklists in the prompt; requests for a big group
  // 'en', 'pt_BR' → the language's English name; '' when it isn't one
  function langName(loc) {
    const tag = String(loc || '').trim().replace('_', '-');
    if (!/^[a-z]{2,3}(-[a-z0-9]{2,4})?$/i.test(tag)) return '';
    try { const n = new Intl.DisplayNames(['en'], { type: 'language', fallback: 'none' }).of(tag); return n || ''; } catch (e) { return ''; }
  }
  function normLocale(v) {
    const [l, r] = String(v || '').trim().split(/[-_]/);
    return (l || '').toLowerCase() + (r ? '_' + (r.length === 4 ? r[0].toUpperCase() + r.slice(1).toLowerCase() : r.toUpperCase()) : '');
  }
  const baseLang = v => { try { return Intl.getCanonicalLocales(String(v || '').replace('_', '-'))[0].split('-')[0]; } catch (e) { return ''; } };   // MusicBrainz's own 'jpn' → 'ja'
  // An alias answers for a language when it is that locale's, or either one is the plain language
  function aliasInLang(a, lang) {
    const l = normLocale(a.locale);
    if (!l || /search hint/i.test(a.type || '') || baseLang(l) !== baseLang(lang)) return false;
    return l === lang || !l.includes('_') || !lang.includes('_');
  }
  const trLen = ms => ms ? `${Math.floor(Math.round(ms / 1000) / 60)}:${String(Math.round(ms / 1000) % 60).padStart(2, '0')}` : '';
  const trTracks = rel => (rel.media || []).flatMap((m, mi) => [...(m.pregap ? [m.pregap] : []), ...(m.tracks || []), ...(m['data-tracks'] || [])]
    .filter(t => t && t.recording).map(t => ({ pos: `${m.position || mi + 1}.${t.position}`, title: t.title, rec: t.recording, len: trLen(t.length || t.recording.length) })));
  const trLinks = rel => [...new Set((rel.relations || []).map(r => r.url && r.url.resource).filter(Boolean))];

  // The release with its aliases and links, then its group's releases with their tracklists.
  // The group failing leaves a prompt without them, said in it and in the log.
  async function readForTranslation(mbid) {
    const rel = await mbThrottle.fetchJson(`${MB_ORIGIN}/ws/2/release/${mbid}?inc=recordings+artist-credits+labels+release-groups+media+aliases+url-rels&fmt=json`, undefined, true);
    if (!rel || !rel.id) throw new Error('MusicBrainz did not return the release');
    const rg = rel['release-group'], others = [], seen = new Set([rel.id]);
    let missing = '';
    try {
      // with recordings asked for, a page holds fewer releases than its limit: step by what came
      for (let offset = 0, n = 0; rg; n++) {
        if (n === TR_MAX_READS) { missing = 'the group has more releases than were read'; break; }
        const j = await mbThrottle.fetchJson(`${MB_ORIGIN}/ws/2/release?release-group=${rg.id}&inc=recordings+media+url-rels&limit=100&offset=${offset}&fmt=json`, undefined, true);
        if (!j || !Array.isArray(j.releases)) throw new Error('no answer');
        j.releases.forEach(r => { if (!seen.has(r.id)) { seen.add(r.id); others.push(r); } });
        offset += j.releases.length;
        if (!j.releases.length || offset >= (j['release-count'] || 0)) break;
      }
    } catch (e) { missing = 'MusicBrainz did not return all of them'; log('warn', `translate: the other releases of the group could not be read — ${e.message || e}`); }
    dbg('[translate]', `${rel.title}: ${trTracks(rel).length} track(s), ${others.length} other release(s) in the group${missing ? ` (${missing})` : ''}`);
    return { rel, others, missing };
  }

  // What still needs a title in the language: [{ entityType, mbid, title, pos, len }]
  function titlesToTranslate(data, lang) {
    const { rel } = data, rg = rel['release-group'], out = [], seen = new Set();
    const add = (entityType, e, pos, len) => {
      if (!e || seen.has(e.id)) return;
      seen.add(e.id);
      if ((e.aliases || []).some(a => aliasInLang(a, lang))) return;
      out.push({ entityType, mbid: e.id, title: e.title, pos: pos || '', len: len || '' });
    };
    add('release_group', rg); add('release', rel);
    trTracks(rel).forEach(t => add('recording', t.rec, t.pos, t.len));
    return out;
  }

  // The other tracklists worth sending: those with other titles than ours, each once, the language's own first
  function otherTracklists(data, lang) {
    const key = r => [r.title, ...trTracks(r).map(t => t.title)].join('\n');
    const seen = new Set([key(data.rel)]), out = [];
    const rank = r => {
      const t = r['text-representation'] || {}, l = baseLang(t.language);
      return l && l === baseLang(lang) ? 0 : !l ? 1 : 2;
    };
    data.others.slice().sort((a, b) => rank(a) - rank(b)).forEach(r => {
      if (!trTracks(r).length || seen.has(key(r))) return;
      seen.add(key(r)); out.push(r);
    });
    return out;
  }

  function translatePrompt(data, lang) {
    const { rel, missing } = data, L = langName(lang), items = titlesToTranslate(data, lang);
    const artist = (rel['artist-credit'] || []).map(c => (c.name || '') + (c.joinphrase || '')).join('');
    const url = id => `https://musicbrainz.org/release/${id}`;
    const facts = [
      ...(rel['label-info'] || []).map(l => [l.label && l.label.name, l['catalog-number']].filter(Boolean).join(' ')).filter(Boolean),
      rel.barcode && `barcode ${rel.barcode}`, [rel.country, rel.date].filter(Boolean).join(' '),
    ].filter(Boolean).join(', ');
    const links = trLinks(rel), own = new Map();
    trTracks(rel).forEach(t => { if (!own.has(t.rec.id)) own.set(t.rec.id, t.pos); });
    const lists = otherTracklists(data, lang), sent = lists.slice(0, TR_MAX_LISTS);
    const item = (entityType, type) => ({ entityType, mbid: '<mbid from the list>', name: '<current title>', note: `${L} title: official, https://…`,
      aliases: [{ name: '<translated title>', locale: lang, type, primary: true }] });
    const shape = { translate: rel.id, note: '', items: [item('release', 'Release name'), item('recording', 'Recording name')] };
    return [
      `Find the ${L} titles of this music release (the release itself, its release group and its tracks) and return them as JSON for a MusicBrainz tool.`,
      '',
      `Release: "${rel.title}"${artist ? ` by ${artist}` : ''}, ${url(rel.id)}`,
      ...(facts ? [`Label, catalog number, barcode, country and date: ${facts}`] : []),
      ...(links.length ? [`Links: ${links.join(' ')}`] : []),
      '',
      'For each title below use the first source that has it:',
      `1. OFFICIAL: published by the artist, label or distributor. Search the web: their sites and shops, Bandcamp, the ${L} storefronts of Apple Music and other stores (look up the same album there), the official YouTube channel, scans of the booklet or obi. VGMdb, Discogs, wikis, fan and lyrics sites are not official; use them only to find an official source.`,
      `2. MUSICBRAINZ: the other releases listed below, then any other MusicBrainz release of the same album or with the same song. For the release and release group, the title of another release of the album. For a track, match by "same recording" first, then by meaning, position and length; the order and the number of tracks may differ. A romanized tracklist is not a translation: skip it.`,
      '3. AI: your own translation, only when 1 and 2 have nothing.',
      '',
      'Rules:',
      '- Decide title by title; one release may mix sources.',
      `- Never claim a source you did not open. If you can't browse the web, skip 1 and say so in the root "note".`,
      `- Copy an official or MusicBrainz title as it is there, even when it isn't literal. If the official ${L} title is a romanized one, use it.`,
      `- Your own translation is short and natural, as an album or song title, in ${L} title capitalization. Keep names, and keep parts such as (Instrumental), (Live) or (feat. X) in the same place. Use the artist and the album's or song's theme to settle an ambiguous title.`,
      `- Leave out a title that is already in ${L}.`,
      '- Copy each mbid exactly. Never add, change or guess one.',
      '',
      'Answer with one JSON code block and nothing else, in this shape:',
      JSON.stringify(shape, null, 1),
      '- "translate": as it is above.',
      '- "type": "Recording name" for a recording, "Release name" for a release, "Release group name" for a release_group.',
      `- item "note": "${L} title: official, <page URL>", or "${L} title: from https://musicbrainz.org/release/<mbid>", or "${L} title: AI translation, no official title found".`,
      '- "primary": true for sources 1 and 2, false for 3.',
      '',
      'Titles to translate (entityType | mbid | position | length | title):',
      ...items.map(i => [i.entityType, i.mbid, i.pos, i.len, i.title].join(' | ')),
      '',
      ...(sent.length ? ['Other releases in this release group:'] : ['No other release in this release group has other titles.']),
      ...sent.flatMap(r => {
        const t = r['text-representation'] || {}, ln = t.language ? langName(baseLang(t.language)) || t.language : '';
        const li = trLinks(r);
        return [
          [`"${r.title}"`, [ln, t.script].filter(Boolean).join('/'), r.status, [r.country, r.date].filter(Boolean).join(' '), url(r.id)].filter(Boolean).join(', '),
          ...(li.length ? [`Links: ${li.join(' ')}`] : []),
          ...trTracks(r).map(x => [x.pos, x.len, x.title].join(' | ') + (own.has(x.rec.id) ? ` | same recording as ${own.get(x.rec.id)}` : '')), '',
        ];
      }),
      ...(missing || lists.length > sent.length ? [`This list of releases is not complete${missing ? `: ${missing}` : ''}. The rest: https://musicbrainz.org/release-group/${(rel['release-group'] || {}).id}`] : []),
    ].join('\n').trim();
  }

  // What was asked, kept over reloads: the answer is checked against it (the last 10 releases)
  function translateRequests() { try { return JSON.parse(GM_getValue('falcon:translateReq', '{}')) || {}; } catch (e) { return {}; } }
  function rememberTranslateRequest(mbid, lang, items) {
    const all = translateRequests();
    delete all[mbid];
    all[mbid] = { lang, items: Object.fromEntries(items.map(i => [i.mbid, [i.entityType, i.title]])) };
    Object.keys(all).slice(0, -10).forEach(k => delete all[k]);
    GM_setValue('falcon:translateReq', JSON.stringify(all));
  }

  // An answer to one of our prompts, as queue rows. Only what was asked for gets through, and
  // only as aliases in the language asked for: a chat can invent an MBID or add a field.
  function readTranslation(data) {
    if (!data || Array.isArray(data) || !data.translate) return null;
    const req = translateRequests()[String(data.translate).toLowerCase()];
    if (!req) { log('warn', 'translation: this browser did not ask for it, so its MBIDs are not checked'); return null; }
    let out = 0;
    const drop = why => { out++; log('warn', `translation: left out ${why}`); };
    const items = [];
    data.items.forEach(r => {
      const id = String((r && r.mbid) || '').trim().toLowerCase(), asked = req.items[id];
      if (!asked) { drop(`${id || 'a row without an MBID'} (${JSON.stringify((r && r.name) || '')}) — it was not in the request`); return; }
      const [entityType, title] = asked;
      const ai = /AI translation/i.test(r.note || '');
      const aliases = normalizeAliases(r.aliases).filter(a => {
        if (a.name !== title) return true;
        drop(`"${title}" — it is the current title`); return false;
      }).map(a => ({ name: a.name, locale: req.lang, type: TR_ALIAS_TYPE[entityType], primary: a.primary && !ai }));
      if (aliases.length) items.push({ entityType, mbid: id, name: title, note: String(r.note || '').trim(), aliases });
      else if (!normalizeAliases(r.aliases).length) drop(`"${title}" — no translation in the answer`);
    });
    if (typeof data.note === 'string' && data.note.trim()) log('info', `translation: the chat's note: ${data.note.trim()}`);   // a remark to you, not an edit note
    return { items, out };
  }

  // A queue's JSON out of a text: the whole of it, a code block in it, or from its first bracket to its last
  function queueJsonIn(text) {
    const t = String(text || '').trim(), tries = [t];
    for (const m of t.matchAll(/```[^\n]*\n([\s\S]*?)```/g)) tries.push(m[1]);
    const cut = (a, b) => { const i = t.indexOf(a), j = t.lastIndexOf(b); if (i >= 0 && j > i) tries.push(t.slice(i, j + 1)); };
    cut('{', '}'); cut('[', ']');
    for (const s of tries) {
      let d; try { d = JSON.parse(s); } catch (e) { continue; }
      if (d && Array.isArray(d.items)) return { json: s, data: d };
      if (Array.isArray(d) && (s === t || d.some(r => r && r.mbid))) return { json: s, data: d };
    }
    return null;
  }
  function importQueueText(text, source) {
    const q = queueJsonIn(text);
    if (!q) return false;
    const tr = readTranslation(q.data);
    if (!tr) { importQueueJson(q.json, source); return true; }
    const n = tr.items.length;
    if (n) importQueueJson(JSON.stringify({ items: tr.items }), 'translation', { merge: true });
    mbuToast(`${n} translated title${n === 1 ? '' : 's'} queued${tr.out ? `, ${tr.out} left out: see the Log` : ''}`, { ms: 5000, kind: tr.out || !n ? 'warn' : 'ok' });
    return true;
  }

  // `?falcon=` accepts TWO schemes:
  //   1. base64(JSON) directly in the URL — the documented contract for any external
  //      script: the JSON model, as Import reads it (#671).
  //   2. a short random TOKEN keyed into GM storage (`falcon:pending:<token>`) — used
  //      by the Harmony bridge itself (see ensureHarmonyButton below), since GM
  //      storage is shared across every tab this SAME script runs in regardless of
  //      domain. This is what lets a batch include recordings again: no JSON ever
  //      has to fit in a URL, so there's no length ceiling to hit (#467's
  //      PR_END_OF_FILE_ERROR was hitting exactly that ceiling on the base64 scheme).
  //      A different script can't use this scheme — GM storage isn't shared BETWEEN
  //      different userscripts, only within one script's own tabs — hence keeping
  //      scheme 1 as the general contract.
  function tryDecodeBase64Json(raw) {
    // fatal: bytes that are not UTF-8 throw, as decodeURIComponent(escape(…)) did
    let text; try { text = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(raw), c => c.charCodeAt(0))); } catch (e) { return null; }
    try { JSON.parse(text); return text; } catch (e) { return null; }
  }
  function parseUrlParam() {
    const raw = new URLSearchParams(location.search).get('falcon');
    if (!raw) return null;
    let json = tryDecodeBase64Json(raw);
    // #508 (majkinetor): "Auto start Harmony import" needs to tell a Harmony-
    // sourced seed (the GM-storage token scheme — see the comment above) apart
    // from the general `?falcon=` contract any other script/user can construct
    // (base64 JSON directly in the URL) — auto-starting on an arbitrary
    // external payload isn't what was asked for.
    let fromHarmony = false, note = null;
    if (json == null) {
      const stored = GM_getValue('falcon:pending:' + raw, null);
      if (stored != null) {
        json = stored; fromHarmony = true;
        // #590: the "this batch may be short, and why" note the Harmony side
        // left with the payload, applied to every edit of the run (#573).
        note = GM_getValue('falcon:pendingNote:' + raw, null);
        try { GM_deleteValue('falcon:pending:' + raw); GM_deleteValue('falcon:pendingNote:' + raw); } catch (e) {}
      }
    }
    if (json == null) {
      const h = handedOver(raw);
      if (h) { log('info', 'the batch was written by another installed copy of Falcon, which handed it over'); return decodeSeed(h.json, true, h.note); }
      // A token another copy may still hand over (it starts after this one): boot waits for it.
      if (PENDING_TOKEN_RE.test(raw)) return { awaitToken: raw };
      log('warn', 'falcon= param present but neither valid base64 JSON nor a known pending token');
      return null;
    }
    return decodeSeed(json, fromHarmony, note);
  }
  const PENDING_TOKEN_RE = /^h[0-9a-z]{6,}$/;
  // A batch a copy that stood down handed over (falconHandOver), for this token only.
  function handedOver(token, detail) {
    try {
      const o = JSON.parse(detail || document.documentElement.getAttribute('data-falcon-handover') || 'null');
      if (!o || o.token !== token || typeof o.json !== 'string') return null;
      document.documentElement.removeAttribute('data-falcon-handover');
      return o;
    } catch (e) { return null; }
  }
  // The warning when no copy had the batch, naming the likely reason when there is a second copy.
  function tokenLost() {
    const other = document.documentElement.getAttribute('data-mbu-run-falcon-off');
    log('warn', 'falcon= param present but neither valid base64 JSON nor a known pending token'
      + (other ? ' — Falcon is installed twice, and the batch was most likely written by the other copy, which is too old to hand it over. Remove the older copy in your userscript manager (it may still be called "Falcon — bulk MusicBrainz link editor") and send from Harmony again.'
        : ' — the batch was already taken (this tab was reloaded or reopened), or it was written by another installed copy of Falcon.'));
  }
  function decodeSeed(json, fromHarmony, note) {
    if (note) { setBatchNote(note); log('warn', `Harmony note carried over to this batch's edit note: ${note}`); }
    try {
      const arr = JSON.parse(json);
      // #671: a base64 payload is the JSON model, read as Import reads a file: everything a
      // row can carry, the note too. The flat one-link rows below are Harmony's token only.
      if (!fromHarmony) return { importText: json };
      if (!Array.isArray(arr)) return null;
      const out = arr.map(it => {
        // #494/#495: a cover-shaped tuple (coverCandidates, no url — only
        // ever 'release') is kept separate from a normal url tuple, which
        // works the same for 'release'/'release_group' as every other type.
        if (normalizeEntityType(it.entityType) === 'release' && Array.isArray(it.coverCandidates)) {
          return {
            entityType: 'release', mbid: String(it.mbid || '').toLowerCase(),
            coverCandidates: it.coverCandidates.filter(c => c && c.url).map(c => ({ provider: String(c.provider || ''), url: String(c.url), width: Number(c.width) || undefined, height: Number(c.height) || undefined, size: Number(c.size) || undefined })),
          };
        }
        // #500: an isrc-only fallback tuple carries no url/mbid of its own —
        // just the release it needs to resolve a tracklist from.
        if (it.pendingIsrcs && it.pendingIsrcs.mbid) {
          return {
            entityType: 'recording',
            pendingIsrcs: {
              mbid: String(it.pendingIsrcs.mbid).toLowerCase(),
              isrcs: Array.isArray(it.pendingIsrcs.isrcs) ? it.pendingIsrcs.isrcs.map(x => String(x || '')) : [],
              note: it.pendingIsrcs.note ? String(it.pendingIsrcs.note) : '',
            },
          };
        }
        // #509 (majkinetor, live): the token round-trip (harmonyBtn.onclick's
        // GM_setValue -> this parse, on the NEW tab) was dropping `name`
        // entirely — scrapeHarmonyActions() scraped it correctly, but it
        // never survived to reach addToQueue(), so EVERY Harmony import fell
        // back to an MB lookup regardless of whether the scrape succeeded.
        return { entityType: normalizeEntityType(it.entityType), mbid: String(it.mbid || '').toLowerCase(), url: String(it.url || ''), linkTypeId: it.linkTypeId ? String(it.linkTypeId) : null, note: it.note ? String(it.note) : '', isrc: it.isrc ? String(it.isrc) : null, name: it.name ? String(it.name) : null };
      }).filter(it => it.coverCandidates ? (MBID_RE.test(it.mbid) && it.coverCandidates.length)
        : it.pendingIsrcs ? (MBID_RE.test(it.pendingIsrcs.mbid) && it.pendingIsrcs.isrcs.some(Boolean))
        : (MBID_RE.test(it.mbid) && /^https?:\/\//i.test(it.url)));
      out.fromHarmony = fromHarmony;
      return out;
    } catch (e) { log('warn', 'falcon= payload not valid JSON: ' + e.message); return null; }
  }
  // Parses one Harmony "Link external IDs" href — a standard MB seed URL:
  // https://musicbrainz.org/<artist|label|recording|release|release-group>/<mbid>/edit
  //   ?edit-<type>.url.0.text=<url>&edit-<type>.url.0.link_type_id=<id>
  //   &edit-<type>.url.1.text=...&edit-<type>.url.1.link_type_id=...
  //   &edit-<type>.edit_note=<text>
  // Returns a FLAT array of {entityType,mbid,url,linkTypeId,note} tuples (one per
  // url.N) ready for addToQueue, or [] if href isn't a recognized seed URL.
  // Harmony itself doesn't offer release/release-group "Link external IDs"
  // actions yet (#495) — this just keeps the parser consistent/ready for when
  // it does; release/RG links are queued via paste or `?falcon=` JSON for now.
  function parseHarmonySeedUrl(href) {
    let u; try { u = new URL(href, MB_ORIGIN); } catch (e) { return []; }
    const m = u.pathname.match(/^\/(artist|label|recording|release|release-group)\/([0-9a-f-]{36})\/edit\/?$/i);
    if (!m) return [];
    const entityType = normalizeEntityType(m[1]);   // 'release-group' -> 'release_group'
    const mbid = m[2].toLowerCase();
    const prefix = `edit-${entityType}.`;
    const note = u.searchParams.get(prefix + 'edit_note') || '';
    const byIndex = {};
    for (const [key, val] of u.searchParams) {
      if (!key.startsWith(prefix + 'url.')) continue;
      const km = key.slice((prefix + 'url.').length).match(/^(\d+)\.(text|link_type_id)$/);
      if (!km) continue;
      (byIndex[km[1]] || (byIndex[km[1]] = {}))[km[2]] = val;
    }
    return Object.values(byIndex).filter(e => e.text).map(e => ({ entityType, mbid, url: e.text, linkTypeId: e.link_type_id || null, note }));
  }
  function encodeFalconPayload(tuples) {
    const json = JSON.stringify(tuples.map(t => ({ entityType: t.entityType, mbid: t.mbid, url: t.url, linkTypeId: t.linkTypeId || undefined, note: t.note || undefined, isrc: t.isrc || undefined, name: t.name || undefined })));
    let bin = ''; for (const b of new TextEncoder().encode(json)) bin += String.fromCharCode(b);   // UTF-8 bytes, one char each, for btoa
    return btoa(bin);
  }

  /* ── Harmony bridge (#467, #459) ─────────────────────────────────────────
     Running ON a Harmony actions page: every "Link external IDs" action IS
     already a standard MB seed url (parseHarmonySeedUrl handles it) — scrape
     them all, combine into one queue, and open MB with it in a new tab
     instead of Harmony's own tab-per-entity popups. Harmony's actions render
     asynchronously (client-rendered), so the button's count is kept live by
     a short polling loop that settles once the count stops changing.
     Recordings ARE included again (majkinetor, #467) — a real release's
     recording actions vastly outnumber its artist/label ones (86 total, 80
     recordings, measured live), and packing all of them into a base64
     query-string payload blew past ~32,000 characters, past what MB's
     front-end accepts (Firefox surfaced that as a bare PR_END_OF_FILE_ERROR
     instead of a clean "414 URI Too Long"). The GM-storage-token scheme (see
     parseUrlParam) sidesteps that entirely — nothing goes in the URL but a
     short random token. */
  // #474 (majkinetor): "ISRC should be fetched on Harmony side too when
  // present." Checked a real Harmony actions page live — ISRCs are NOT in the
  // recording "Link external IDs" hrefs at all; they live in one separate
  // "Open with MagicISRC" action per release, handing off to a third-party
  // tool: `?isrc1=...&isrc2=...&musicbrainzid=<release>`, positional to track
  // order. Falcon has no independent view of the release's tracklist (it only
  // knows what scrapeHarmonyActions finds), so the match is positional: the
  // Nth distinct recording mbid to appear among the "Link external IDs"
  // anchors gets isrcN. This assumes every track has at least one link action
  // — true of every real Harmony page seen so far, but a track with zero
  // links would shift every isrc after it. majkinetor is testing this by hand.
  function harmonyMagicIsrcHref() {
    const a = [...document.querySelectorAll('a')].find(x => /open with magicisrc/i.test(x.textContent || ''));
    return a && a.getAttribute('href');
  }
  function scrapeHarmonyIsrcs() {
    const href = harmonyMagicIsrcHref();
    if (!href) return [];
    let u; try { u = new URL(href, location.href); } catch (e) { return []; }
    const out = [];
    for (const [k, v] of u.searchParams) {
      const m = k.match(/^isrc(\d+)$/i);
      if (m && v) out[+m[1] - 1] = v;
    }
    return out;
  }
  // #500 (majkinetor): "Harmony ISRC sending does not work when there are no
  // links" — a release whose recordings have zero "Link external IDs"
  // actions (only a cover + ISRCs) leaves scrapeHarmonyActions with nothing
  // to zip isrcs onto at all, so they were dropped entirely rather than
  // shifted. The SAME MagicISRC href already carries the release's own mbid
  // (`musicbrainzid`) and a ready-made edit note (`edit-note`) — enough to
  // resolve the real tracklist later (see resolveIsrcFallback) instead of
  // relying on scraped anchors that don't exist here.
  function harmonyIsrcFallback() {
    const href = harmonyMagicIsrcHref();
    if (!href) return null;
    let u; try { u = new URL(href, location.href); } catch (e) { return null; }
    const mbid = u.searchParams.get('musicbrainzid');
    if (!mbid || !MBID_RE.test(mbid)) return null;
    const isrcs = scrapeHarmonyIsrcs();
    if (!isrcs.some(Boolean)) return null;
    return { mbid: mbid.toLowerCase(), isrcs, note: u.searchParams.get('edit-note') || '' };
  }
  // #509 (majkinetor): "Since Harmony already resolves names, we could just
  // fetch and use them instead of bombing MB." Each action row already shows
  // the resolved entity as one more icon+name pill alongside the provider
  // icons — <a href="https://musicbrainz.org/<type>/<mbid>"><span
  // class="musicbrainz">…</span>Dusk</a>, the plain entity page (no query
  // string), distinct from the "Link external IDs" anchor's own seed-edit
  // href. Scraping that name here means addToQueue can skip its own
  // fetchEntityName() MB round-trip entirely for Harmony-sourced items.
  function harmonyRowName(actionAnchor) {
    const row = actionAnchor.closest('.action') || actionAnchor.parentElement;
    if (!row) return null;
    const mbLink = [...row.querySelectorAll('a[href]')].find(a => new RegExp(`^${MB_TARGET.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/(artist|label|recording|release|release-group)/[0-9a-f-]{36}$`, 'i').test(a.getAttribute('href') || ''));
    const name = mbLink && (mbLink.textContent || '').trim();
    return name || null;
  }
  function scrapeHarmonyActions() {
    const anchors = [...document.querySelectorAll('a')].filter(a => /link external ids/i.test(a.textContent || ''));
    const tuples = [];
    anchors.forEach(a => {
      const href = a.getAttribute('href'); if (!href) return;
      const name = harmonyRowName(a);
      parseHarmonySeedUrl(href).forEach(t => { if (name) t.name = name; tuples.push(t); });
    });
    // ⚠ #540: ISRCs are deliberately NOT attached here any more. They used to be
    // zipped positionally onto the recordings found among these anchors — the
    // Nth distinct recording got isrcN — and the comment above harmonyIsrcHref
    // called out the assumption that every track has at least one link action.
    // That assumption is false in the single most common re-run case: Harmony
    // stops offering a "Link external IDs" action once the link exists, so on a
    // second pass over a partly-finished release the earlier tracks drop out of
    // this list and EVERY later ISRC shifts up by however many are missing.
    //
    // Reported on the MetaBrainz forum ("if it's a big album and some of the
    // submissions failed halfway through and you restart it, some links and
    // ISRCs will be attached to the wrong recordings") and confirmed on
    // majkinetor's release 216a51c7: GBNRN1543507 is isrc7 and landed on track
    // 10's recording — a 3-position shift, i.e. three earlier tracks no longer
    // had an action. MagicISRC numbers isrcN by TRACK position, so the only
    // sound mapping is against the real tracklist: see resolveIsrcFallback,
    // which is now the single path for ISRCs rather than a fallback.
    return tuples;
  }
  // #494: Harmony sometimes annotates a cover figure's caption with a plain
  // "WxH, SIZE unit, FORMAT" label (e.g. "1200×1200, 703.99 kB, JPEG" — seen
  // verbatim in the issue's own example HTML) alongside "Type: front Source:
  // X". Parsing it lets pickBestCover skip a network fetch entirely for that
  // candidate. It is NOT reliably present (live testing this session — both a
  // clean fetch and majkinetor's own logged-out browser — only ever showed
  // "Type: front Source: X", no size caption), so this is an optimization,
  // never a requirement: candidates missing it fall back to fetch+measure.
  function parseCoverCaptionMeta(figure) {
    const labels = [...figure.querySelectorAll('figcaption .label')].map(el => (el.textContent || '').trim());
    for (const t of labels) {
      const m = t.match(/^(\d+)\s*[×x]\s*(\d+)\s*,\s*([\d.]+)\s*(B|kB|MB)\b/i);
      if (!m) continue;
      const unit = m[4].toLowerCase();
      const mult = unit === 'mb' ? 1000 * 1000 : unit === 'kb' ? 1000 : 1;
      return { width: +m[1], height: +m[2], size: Math.round(parseFloat(m[3]) * mult) };
    }
    return null;
  }
  // Collects one candidate per non-Discogs cover figure — the direct <a href>
  // (Harmony's own best copy per provider), not the smaller thumbnail <img
  // src>. Best-across-providers is picked later by pickBestCover.
  function scrapeHarmonyCover() {
    const mbLink = [...document.querySelectorAll('a')].find(a => /^open in musicbrainz$/i.test((a.textContent || '').trim()));
    const href = mbLink && mbLink.getAttribute('href');
    const m = href && href.match(/musicbrainz\.org\/release\/([0-9a-f-]{36})/i);
    if (!m) return null;
    const mbid = m[1].toLowerCase();
    const candidates = [...document.querySelectorAll('figure.cover-image[data-provider]')]
      .filter(f => (f.getAttribute('data-provider') || '').toLowerCase() !== 'discogs')
      .map(f => {
        const a = f.querySelector('a[href]');
        if (!a) return null;
        return { provider: f.getAttribute('data-provider') || '', url: a.getAttribute('href'), ...(parseCoverCaptionMeta(f) || {}) };
      })
      .filter(Boolean);
    return candidates.length ? { mbid, coverCandidates: candidates } : null;
  }
  // #719: the shared maximizer (Art Station's, #717) turns each suggested cover into the
  // store's largest version — a Deezer 1000x1000 into its 4000x0, a Bandcamp _10 into _0.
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
              const gallery = (html.match(/id="cover_gallery"[\s\S]*?(?=<div id="(?!cover|thumb)|$)/) || [''])[0];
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
       *  image or PDF URL is itself. */
      async find(url, opts) {
          opts = opts || {};
          const u = new URL(url);
          const p = ImageMaximizer.PLATFORMS.find(x => x.host.test(u.hostname));
          // an image URL is an image even on a store's host (Beatport's geo-media, say), not a page
          // and so is a PDF (a booklet): read as a page it would give nothing (#1238)
          if (ImageMaximizer.looksLikeImage(u.href) || /\.pdf$/i.test(u.pathname)) {
              return [{ url: u.href, types: [], comment: '', page: '' }];
          }
          let list;
          if (p && !opts.all) {
              this._log('debug', `${p.name}: reading ${u.href}`);
              list = await p.find.call(this, u);
          } else {
              // unknown host: an image or a PDF answers as one, a page by its og:image
              const r = await this._get(u.href, 'text');
              if (/^(image\/|application\/pdf)/i.test(r.contentType || '')) return [{ url: u.href, types: [], comment: '', page: '' }];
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
  const IMGMAX = new ImageMaximizer({
    request: (url, o) => ImageMaximizer.gmRequest(mbnGmFn(GM_xmlhttpRequest), 30000)(url, o),   // looked up per call, as gmFetch does; the gate's log shows it
    log: (level, msg) => dbg('[cover]', 'maximizer: ' + msg),
  });
  // The largest version of one cover URL: { blob, url, width, height, size, original }.
  // `original` is the URL asked for when the maximizer swapped it, else ''. Throws when
  // nothing answers with an image. Dimensions come from the header; the bitmap is the
  // fallback for a format the header parser doesn't know, and 0×0 when that fails too
  // (the upload goes on; MusicBrainz judges the file).
  async function fetchLargestCover(url) {
    const r = await IMGMAX.fetchLargest(url);
    if (!r) throw new Error('no image could be downloaded');
    let { width, height } = r;
    if (!width || !height) {
      try {
        const bitmap = await createImageBitmap(r.blob);
        width = bitmap.width; height = bitmap.height;
        if (bitmap.close) bitmap.close();
      } catch (e) { width = height = 0; }
    }
    return { blob: r.blob, url: r.url, width, height, size: r.blob.size, original: r.url !== url ? url : '' };
  }
  // Cross-origin image fetch as a Blob. Cover candidates live on arbitrary
  // provider CDNs (Deezer, Spotify, Qobuz, Apple, Tidal, ...), not
  // musicbrainz.org/harmony.pulsewidth.org.uk, so a plain fetch() would hit
  // page CORS — GM_xmlhttpRequest bypasses it. Same helper (and same need) as
  // Art Station's gmFetch (art_station.user.js).
  function gmFetch(url) {
    return new Promise((resolve, reject) => {
      mbnGm({
        method: 'GET', url, responseType: 'blob', timeout: 30000,
        onload: r => { (r.status >= 200 && r.status < 300 && r.response) ? resolve(r.response) : reject(new Error('fetch ' + r.status)); },
        onerror: () => reject(new Error('network error')),
        ontimeout: () => reject(new Error('timed out')),
      });
    });
  }
  // #494: picks the release's best cover — highest resolution, then lowest
  // size. Runs AFTER the item is already queued (fire-and-forget, mirroring
  // fetchEntityName's post-add enrichment at addToQueue) rather than before
  // Harmony's window.open(), since an await there risks the popup being
  // blocked.
  //
  // ⚠ EVERY candidate is measured. This used to trust Harmony's caption
  // metadata whenever it was present and only measure the rest — and the
  // caption is not describing the linked image. Measured on majkinetor's own
  // export (release c5e238d3, "CHROME"), three of four were wrong:
  //
  //     provider   caption            actual image
  //     Spotify    2000x2000 790KB    640x640    72KB
  //     Deezer     1200x1200 727KB    1000x1000 115KB
  //     iTunes     3000x3000 5.58MB   3000x3000 5.7MB   (the only honest one)
  //     Tidal      3000x3000 2.56MB   1280x1280 191KB
  //
  // Tidal's fake 3000x3000 tied with iTunes on area and won the smaller-size
  // tie-break, so Falcon uploaded a 1280px image while a real 3000px one was
  // sitting in the list — the "it added lower res" both majkinetor and chaban
  // reported. The caption is now only a fallback for a candidate that cannot be
  // fetched at all, and the measured numbers are written back onto the
  // candidate so the row's provider chips stop advertising fiction.
  async function pickBestCover(item) {
    // #496: cover[] is an array, but Falcon only ever auto-picks for the
    // first entry — the one entry Harmony's candidates land in today.
    const entry = item.cover && item.cover[0];
    const candidates = (entry && entry.candidates) || [];
    if (!candidates.length) return;
    let best = null;
    const consider = (c, width, height, size) => {
      const area = width * height;
      if (!best || area > best.area || (area === best.area && size < best.size)) best = { url: c.url, provider: c.provider, area, size, width, height };
    };
    for (const c of candidates) {
      try {
        const m = await fetchLargestCover(c.url);
        if (!m.width || !m.height) throw new Error('not a readable image');
        if (m.original) {
          // #719: a bigger version answered; it replaces the suggestion, which the
          // edit note still names ("Maximised from")
          log('info', `cover: ${c.provider} maximised to ${m.width}×${m.height} — ${m.url}`);
          c.original = c.original || c.url; c.url = m.url;
          c.width = c.height = c.size = undefined;   // the caption described the small one
        }
        if (c.width && c.height && (c.width !== m.width || c.height !== m.height)) {
          log('warn', `cover: ${c.provider} advertised ${c.width}×${c.height} but the image is ${m.width}×${m.height} — using the real size`);
        }
        c.width = m.width; c.height = m.height; c.size = m.size;
        dbg('[cover]', `${item.mbid}: ${c.provider} measured ${m.width}×${m.height}, ${(m.size / 1024).toFixed(0)}KB`);
        consider(c, m.width, m.height, m.size);
      } catch (e) {
        dbg('[cover]', `${item.mbid}: ${c.provider} candidate failed to measure — ${e.message}`);
        // Only now is the caption worth anything: it is all we have. Flagged,
        // because a wrong number here can still win the pick.
        if (c.width && c.height && c.size) {
          dbg('[cover]', `${item.mbid}: falling back to ${c.provider}'s advertised ${c.width}×${c.height} (unverified)`);
          consider(c, c.width, c.height, c.size);
        }
      }
    }
    if (!best) return;
    entry.url = best.url;
    log('info', `cover: picked ${best.provider} — ${best.width}×${best.height}, ${(best.size / 1024).toFixed(0)}KB (best of ${candidates.length} measured candidate(s))`);
    scheduleRender('queue');
  }
  // #494 follow-up (majkinetor): "Harmony always presents cover art even if
  // it is already present on MB... adding cover is not idempotent. We could
  // at minimum show if release has any covers as a warning." Originally
  // called the Cover Art Archive's own API directly, but that's a genuine
  // cross-origin request and it started failing outright live ("Failed to
  // fetch" — a real userscript-manager sandbox is more restrictive here than
  // a plain devtools fetch, unlike Falcon's other cross-origin need which
  // goes through GM_xmlhttpRequest for exactly this reason). MB's own WS2
  // release endpoint already reports the same information same-origin —
  // `cover-art-archive.count` — so use that instead: no cross-origin call at
  // all, through the same throttle every other MB lookup here uses. Same
  // fire-and-forget-after-queuing shape as pickBestCover; sets
  // item.coverExistingCount (null while unknown, 0 once confirmed there's
  // nothing there) for renderRowDetail to warn on — item-level, not per-cover-
  // entry, since it's a fact about the RELEASE, not about any one image
  // being added (#496).
  async function checkExistingCoverArt(item) {
    // priority: this is actionable safety info, not cosmetic like a name
    // lookup — it shouldn't sit behind a whole batch's worth of those.
    const j = await mbThrottle.fetchJson(`${MB_ORIGIN}/ws/2/release/${item.mbid}?fmt=json`, undefined, true);
    if (!j) { dbg('[cover]', `${item.mbid}: existing-cover-art check failed (no response)`); return; }   // transient — leave unknown rather than assert "none"
    item.coverExistingCount = (j['cover-art-archive'] && j['cover-art-archive'].count) || 0;
    dbg('[cover]', `${item.mbid}: ${item.coverExistingCount} existing cover image(s) per MB's own cover-art-archive field`);
    scheduleRender('queue');
  }
  function makePendingToken() {
    return 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }
  // #498 (chaban-mb via majkinetor): after a release is added to MB FROM
  // Harmony, Harmony's own actions page carries that release's mbid right in
  // its query string (`?...&release_mbid=<mbid>`) — landing Falcon's panel on
  // that release's own page instead of MB's bare homepage skips a manual
  // navigation. The target is the plain release page, NOT its relationship
  // editor (chaban-mb's own correction: provider links Harmony doesn't cover,
  // tagging, and adding to a collection all happen from there, none of it
  // from inside the relationship editor — matching what MB's native
  // post-creation redirect already does without Harmony's "Redirect to
  // Release Actions" setting turned on).
  // The MBID Harmony assigns once the release actually exists in MusicBrainz —
  // i.e. the marker of a COMPLETED import, which is what #557's auto send gates on.
  //
  // ⚠ It is not always a bare MBID. On a real actions page the parameter holds the
  // whole release URL:
  //   ?release_mbid=https%3A%2F%2Fmusicbrainz.org%2Frelease%2F20b03c7d-…
  // and MBID_RE is anchored, so that form always failed the test and the send fell
  // back to seeding musicbrainz.org's HOME page instead of the release (measured on
  // the shipped build: it opened `https://musicbrainz.org/?falcon=<token>`). Accept
  // either shape — a bare MBID, or an MBID embedded in a /release/<mbid> URL.
  // #578: ?tport= is what makes MusicBrainz render the green tagger button, which
  // hands the release to Picard listening on that port. The whole feature is this
  // one parameter on the URL "Send to Falcon" already opens. Its own function so
  // the suffix — including the empty one — can be asserted directly rather than
  // inferred from a URL built on someone else's site.
  // #578 (majkinetor, round 3): "Add `tport` regardless of option (possible
  // since we have default value for port)." So the parameter is always there and
  // MusicBrainz always offers its tagger button; the option below governs only
  // whether Falcon ALSO hands the release over by itself when a run finishes.
  // That is what lets Jormangeud turn the automatic send off and still import by
  // hand, from the same one control.
  // Picard's default browser-integration port
  const PICARD_PORT = 8000;
  function picardParam() { return `&tport=${PICARD_PORT}`; }
  function harmonyReleaseMbid() {
    const v = new URLSearchParams(location.search).get('release_mbid');
    if (!v) return null;
    if (MBID_RE.test(v)) return v.toLowerCase();
    const m = v.match(/\/release\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i);
    return m ? m[1].toLowerCase() : null;
  }
  let harmonyBtn = null;
  // #557: the body of the button's click, lifted out so the auto-send can take
  // exactly the same path — one implementation, no drift between "you clicked
  // it" and "Falcon clicked it for you".
  async function sendToFalcon(auto) {
    /* #590, second cut. The first one stood down on an errored page; majkinetor
     * tried it and ruled the other way: "we should certainly submit at the end
     * with whatever comes through after all repeats are exhausted. Falcon is
     * idempotent in any case, so half input is still better than no input."
     *
     * So nothing here refuses any more. The reload has already had its bounded
     * go at the MusicBrainz errors by the time this runs; whatever the page has
     * now is what gets sent, and the reason it may be short travels with the
     * batch as its edit note rather than being lost in a console line. */
    const errSt = onHarmonyActionsPage() ? harmonyErrorState() : null;
    const partialWhy = errSt && errSt.bad ? harmonyErrorSummary(errSt) : '';
    if (partialWhy) harmonyLog(`${auto ? 'auto ' : ''}send: sending a possibly incomplete batch — ${partialWhy}`);
    let found = scrapeHarmonyActions();
    if (found.some(t => !t.name)) {
      // #509 follow-up (majkinetor, live: a saved copy of the exact page
      // scraped 75/75 tuples WITH names when replayed offline — proving the
      // scraper itself is correct — but his real click got 0/12 named).
      // Harmony renders each row's icon+name pill via its OWN async
      // per-entity MB-match lookup, separate from (and slower than) the
      // action list itself — on a small batch it's usually done by the time
      // anyone clicks; on a 76-item release it visibly wasn't. Rather than
      // hope the user waits, give Harmony's own resolution a bounded second
      // chance right at click time if the FIRST scrape came back with any
      // gaps — cheap compared to the MB fallback lookups it avoids.
      const lbl = document.getElementById('falcon-harmony-lbl');
      const prevLbl = lbl ? lbl.textContent : '';
      if (lbl) lbl.textContent = 'Resolving names…';
      const deadline = Date.now() + 5000;
      while (Date.now() < deadline && found.some(t => !t.name)) {
        await wait(400);
        found = scrapeHarmonyActions();
      }
      if (lbl) lbl.textContent = prevLbl;
    }
    // #537: nothing to send, and nothing to count on the button either.
    const foundCover = cfg.skipHarmonyCovers ? null : scrapeHarmonyCover();
    const foundIsrcFallback = harmonyIsrcFallback();   // #540: always, see scrapeHarmonyActions
    if (!found.length && !foundCover && !foundIsrcFallback) {
      // #557: an auto-send must never raise a modal on a page nobody asked it
      // to act on — it just stands down. A real click still gets told why.
      if (auto) { harmonyLog('auto send: nothing to send on this page — standing down'); return false; }
      alert(`${NAME}: no "Link external IDs" actions, cover art, or ISRCs found on this page.`);
      return false;
    }
    const token = makePendingToken();
    const payload = found.map(t => ({ entityType: t.entityType, mbid: t.mbid, url: t.url, linkTypeId: t.linkTypeId || undefined, note: t.note || undefined, isrc: t.isrc || undefined, name: t.name || undefined }));
    // #536 follow-up (majkinetor): "edit note should probably show that it
    // was from harmony page". Nothing downstream knew where a batch came
    // from, so the cover note could name the image's provider but not the
    // page that proposed it. Harmony's Release Actions url IS that page.
    if (foundCover) payload.push({ entityType: 'release', mbid: foundCover.mbid, coverCandidates: foundCover.coverCandidates, source: location.href });
    if (foundIsrcFallback) payload.push({ entityType: 'recording', pendingIsrcs: foundIsrcFallback });
    GM_setValue('falcon:pending:' + token, JSON.stringify(payload));
    /* #590 (majkinetor): "Falcon could add this partial info in its edit note
       for the batch." Carried alongside the payload rather than inside it —
       parseUrlParam requires the payload to be a bare array, and widening that
       contract for one string would touch every producer of it. */
    if (partialWhy) {
      GM_setValue('falcon:pendingNote:' + token, `${partialWhy}. These links may therefore be incomplete; Falcon is idempotent, so re-running over this release later will fill in the rest.`);
    }
    const relMbid = harmonyReleaseMbid();
    const tport = picardParam();   // #578
    const target = relMbid ? `${MB_TARGET}/release/${relMbid}?falcon=${token}${tport}` : `${MB_TARGET}/?falcon=${token}${tport}`;
    // #578: name the Picard decision in the log. majkinetor reported it "not
    // working" and there was no way to tell from the log whether the option had
    // reached this page at all — which is most of the diagnosis.
    harmonyLog(`${auto ? 'auto ' : ''}send: ${payload.length} item(s) → ${target}`
      + ` · Picard: tport=${PICARD_PORT}, auto-send ${cfg.sendToPicard ? 'on' : 'off'}`
      + (relMbid ? '' : ' (no release mbid on this page, so MusicBrainz has nothing to tag)'));
    if (cfg.openHarmonyInNewTab) openMbTab(target, auto);
    else location.href = target;
    return true;
  }
  // #557: an AUTO send happens outside a user gesture, and every browser popup
  // blocker rejects window.open there — the batch would be written to GM storage
  // and then silently go nowhere. GM_openInTab is not subject to the blocker, so
  // prefer it; fall back to window.open (fine for a real click), and if that is
  // blocked too, navigate this tab rather than lose the send.
  function openMbTab(target, auto) {
    if (typeof GM_openInTab === 'function') {
      try { GM_openInTab(target, { active: true, insert: true, setParent: true }); return; }
      catch (e) { harmonyLog('GM_openInTab failed (' + e.message + ') — falling back to window.open'); }
    }
    let w = null;
    try { w = window.open(target, '_blank'); } catch (e) { w = null; }
    if (w) return;
    harmonyLog(auto
      ? 'the popup blocker refused a new tab for an automatic send — navigating this tab instead'
      : 'window.open was blocked — navigating this tab instead');
    location.href = target;
  }
  // Falcon's panel (and its log) live on the MusicBrainz side; on Harmony there
  // is nothing but this button, so say it where it can actually be seen. #557
  function harmonyLog(msg) { try { console.info(`[${NAME}] ${msg}`); } catch (e) {} }
  function ensureHarmonyButton() {
    const items = scrapeHarmonyActions();
    const cover = cfg.skipHarmonyCovers ? null : scrapeHarmonyCover();   // #537
    // #500: the isrc fallback only matters when there are no recording
    // tuples for scrapeHarmonyActions to have already zipped isrcs onto.
    // #540: no longer conditional on there being no recording actions — the
    // tracklist is the only trustworthy source of "which track is isrcN".
    const isrcFallback = harmonyIsrcFallback();
    const total = items.length + (cover ? 1 : 0) + (isrcFallback ? isrcFallback.isrcs.filter(Boolean).length : 0);
    if (!harmonyBtn) {
      harmonyBtn = document.createElement('button');
      harmonyBtn.type = 'button'; harmonyBtn.id = 'falcon-harmony-btn';
      harmonyBtn.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:2147483646;padding:10px 16px;border-radius:20px;border:none;cursor:pointer;background:#1b2a4a;color:#fff;font:bold 13px Arial;box-shadow:0 3px 12px rgba(0,0,0,.3);display:flex;align-items:center;gap:8px;transition:opacity .15s';
      harmonyBtn.innerHTML = `<span style="display:flex;color:var(--mbu-warn)">${ICON}</span><span id="falcon-harmony-lbl"></span>`;
      // While an auto-send is counting down the button is the CANCEL — clicking
      // it stops the countdown and leaves you exactly where you were, rather
      // than sending twice. Otherwise it is the ordinary manual send. #557
      harmonyBtn.onclick = () => {
        // #590: whichever countdown is running, the click stops it — and stops
        // there. Only a click on a settled button sends.
        if (cancelHarmonyReload('cancelled — you clicked the button')) return;
        if (cancelAutoSend('cancelled — you clicked the button')) return;
        sendToFalcon(false);
      };
      // #829 (majkinetor): "add the rclick to open settings as usual" — the same
      // as every corner launcher's (#695). It stops a running countdown first: you
      // came to change how Falcon behaves here, so it shouldn't send meanwhile.
      harmonyBtn.oncontextmenu = e => {
        e.preventDefault();
        cancelHarmonyReload('cancelled — you opened the settings');
        cancelAutoSend('cancelled — you opened the settings');
        showPanel(); setTab('options');
      };
      document.body.appendChild(harmonyBtn);
    }
    const lbl = document.getElementById('falcon-harmony-lbl');
    if (_autoSendTimer || _reloadTimer) return;   // a countdown owns the label while it runs
    /* #590 second cut: the button still SENDS — it just says the batch may be
       short, so a partial import is a visible choice rather than a surprise.
       The tooltip carries the detail; the same wording goes on the edit note. */
    const err = onHarmonyActionsPage() ? harmonyErrorState() : null;
    if (err && err.bad && total) {
      lbl.textContent = `Send ${total} to Falcon (partial)`;
      harmonyBtn.style.opacity = '1';
      harmonyBtn.dataset.tip = '⚠ ' + harmonyErrorSummary(err) + '\nSending anyway: Falcon can run the same import again later to top up a partial one.\nRight-click: settings';
      return;
    }
    lbl.textContent = total ? `Send ${total} to Falcon` : 'No Falcon actions found yet…';
    harmonyBtn.style.opacity = total ? '1' : '.6';
    harmonyBtn.dataset.tip = total ? `Open MusicBrainz with ${total} item${total === 1 ? '' : 's'} queued in Falcon\nRight-click: settings` : 'Waiting for Harmony to show its actions…\nRight-click: settings';
  }
  /* ── #557: auto send ─────────────────────────────────────────────────────
   * "Let's have another option 'Auto send' in Harmony category. Having both
   * enabled would automatically finish everything after successful Harmony
   * import." So: press "Send to Falcon" without being asked, and let the MB
   * side's existing "Auto start import" carry it the rest of the way.
   *
   * Three things it deliberately will NOT do:
   *   • fire on any Harmony page that isn't a completed import. A release_mbid
   *     in the query string is exactly that signal — it is the MBID Harmony
   *     assigns once the release is actually in MusicBrainz, so no MBID means
   *     no successful import and nothing to send anywhere.
   *   • fire before the action list has settled. Harmony renders its actions
   *     client-side, so an early send would ship a partial batch — the boot
   *     poller already waits for three unchanged reads, and this hangs off it.
   *   • fire more than once per page load.
   * And it counts down visibly first, because with "Open in new tab" OFF a
   * send NAVIGATES this tab away from Harmony — that should never happen
   * without a beat in which to stop it. Clicking the button cancels.
   */
  let _autoSendTimer = null, _autoSendDone = false;
  function cancelAutoSend(why) {
    if (!_autoSendTimer) return false;
    clearInterval(_autoSendTimer); _autoSendTimer = null;
    harmonyLog('auto send ' + why);
    ensureHarmonyButton();   // repaint the ordinary label
    return true;
  }
  function maybeAutoSend() {
    if (_autoSendDone || _autoSendTimer) return;
    if (!cfg.autoSendFromHarmony) return;
    if (!harmonyReleaseMbid()) { harmonyLog('auto send: no release_mbid on this page — not a completed import, standing down'); _autoSendDone = true; return; }
    if (_reloadTimer) return;   // #590: a reload is already armed — let it happen
    const items = scrapeHarmonyActions();
    const cover = cfg.skipHarmonyCovers ? null : scrapeHarmonyCover();
    const isrcFallback = harmonyIsrcFallback();
    const total = items.length + (cover ? 1 : 0) + (isrcFallback ? isrcFallback.isrcs.filter(Boolean).length : 0);
    /* #590: "nothing left to send" was being logged for shape A too, where the
       truth is the opposite — Harmony never managed to load the release, so
       there is everything left to do and this tab is about to look finished.
       An errored page with actions on it still sends (see sendToFalcon); only a
       page with genuinely nothing on it stands down, and it now says which of
       the two it is. */
    const errSt = harmonyErrorState();
    if (!total) {
      harmonyLog(errSt.bad
        ? `auto send: nothing on this page to send — ${harmonyErrorSummary(errSt)}`
        : 'auto send: the import succeeded but there is nothing left to send');
      _autoSendDone = true; return;
    }
    _autoSendDone = true;
    let left = Math.ceil(cfg.autoSendDelayMs / 1000);
    const lbl = document.getElementById('falcon-harmony-lbl');
    // #829: the countdown owned the label, and nothing gave it back once the batch
    // had gone: "Auto-sending 12 in 1… (click to cancel)" stayed on after MusicBrainz opened
    const sendAndRepaint = () => sendToFalcon(true).finally(ensureHarmonyButton);
    const paint = () => {
      if (lbl) lbl.textContent = `Auto-sending ${total} in ${left}… (click to cancel)`;
      if (harmonyBtn) { harmonyBtn.style.opacity = '1'; harmonyBtn.dataset.tip = 'Falcon sends this batch by itself\nClick: cancel\nRight-click: settings'; }
    };
    harmonyLog(`auto send: ${total} item(s) in ${left}s — click the button to cancel`);
    paint();
    _autoSendTimer = setInterval(() => {
      if (--left > 0) return paint();
      clearInterval(_autoSendTimer); _autoSendTimer = null;
      sendAndRepaint();
    }, 1000);
    if (left <= 0) { clearInterval(_autoSendTimer); _autoSendTimer = null; sendAndRepaint(); }
  }

  /* ── #590: a Harmony page that errored ───────────────────────────────────
   * chaban-mb: "Harmony release actions page is often missing recording, artist,
   * label links when an error occurs. However Falcon ignores this in 'Auto send'
   * mode leading to incomplete entries."
   *
   * Read off Harmony's own source (routes/release/actions.tsx) rather than off
   * the rendered page, because this is THREE different failures wearing one
   * error box — everything the route does sits in a single try, so where the
   * throw lands decides what survives:
   *
   *   A  MB.lookup / getMergedRelease threw → `release` is undefined, so
   *      allArtists and allRecordings are empty, so LinkWithMusicBrainz returns
   *      null for every type and ISRCSubmission returns null. An error box over
   *      the bare MBID form, and not one action. This is the issue's screenshot.
   *      Falcon's auto-send today sees total === 0 and logs "the import
   *      succeeded but there is nothing left to send" — wrong, and
   *      indistinguishable from a release that genuinely had nothing to do.
   *   B  one of the artist/recording/label browse calls threw → `release` IS
   *      set, so the sections render, but UNFILTERED: Harmony can no longer tell
   *      which links MusicBrainz already has, and says so itself, per type
   *      ("Already existing … could not be checked"). ISRCSubmission with an
   *      empty recordingsCache calls every ISRC new. Falcon sends duplicates —
   *      not destructive (MB rejects them) but it buries what was really new.
   *   C  one provider's lookup failed and the merge succeeded without it. The
   *      page looks complete and the actions are genuinely incomplete — the
   *      failed provider's links are simply absent. THIS is the "incomplete
   *      entries" of the title, and nothing in the action list reveals it.
   *
   * So `.message.error` is the right trigger (chaban's recommendation, and the
   * only thing that covers all three) — but never on its own, because of the
   * deny-list below.
   */
  // Reloading these can never help: the input is wrong, or the thing asked for
  // is not there. Note the POLARITY — this is not an allow-list of errors worth
  // retrying (Harmony surfaces far too many strings for that to stay correct);
  // an error nobody has seen before still gets its bounded retry, and only the
  // known-hopeless ones are excluded. That degrades safely when Harmony adds one.
  const HARMONY_PERMANENT_RE = /(is not a valid mbid|does not contain a valid release mbid|invalid mbid|release not found|^\s*not found\s*$|no provider supports|no release lookups have been queued|can only be used once per lookup|could not determine the musicbrainz release mbid)/i;
  // Errors that mean "the server wants less traffic, not the same traffic
  // again" — a rate limit, a full queue, or a 503 "currently busy". Not all of
  // them are rate limits (MusicBrainz's busy message is plain overload), but the
  // right response to every one of them is the same: start the backoff further
  // out. Named for what it decides rather than for one of its members, because
  // calling the set "rate limit" is what made this ambiguous in the first place.
  const HARMONY_SLOW_DOWN_RE = /(rate limit|too many requests queued|currently busy|429)/i;
  // Harmony marks the shape-B case itself, in LinkWithMusicBrainz — verbatim.
  const HARMONY_UNCHECKED_RE = /Already existing (\w+) links on MusicBrainz could not be checked/;
  // MessageBox renders <span class="provider"> for a ProviderError and nothing
  // else, so no chip means the error came from the MusicBrainz API calls
  // themselves. MusicBrainz is also one of Harmony's own providers, so a chip
  // naming it is still a MusicBrainz error.
  const isMbErrorBox = b => !b.provider || /^musicbrainz$/i.test(b.provider);
  function harmonyErrorState() {
    const main = document.querySelector('main') || document.body;
    const boxes = [...main.querySelectorAll('.message.error')].map(b => ({
      text: ((b.querySelector('.markdown') || b.querySelector('p') || b).textContent || '').trim(),
      // MessageBox only renders <span class="provider"> for a ProviderError —
      // its presence is the strongest signal available for shape C.
      provider: ((b.querySelector('.provider') || {}).textContent || '').replace(/:\s*$/, '').trim() || null,
      // chaban's harmony-beatport-recovery deliberately mimics Harmony's markup,
      // so its errors match too. Kept, not filtered: a rate-limited recovery is
      // worth a reload just the same. This only ATTRIBUTES it, so that if a loop
      // ever does happen the log names which script's box caused it.
      from: b.id === 'hbr-beatport-message' ? 'beatport-recovery' : 'harmony',
    }));
    // ⚠ NOT a trigger, only a classifier. Harmony deliberately SKIPS the label
    // browse when no label has external IDs ("save pointless API call"), so the
    // label flavour of this warning appears with nothing whatsoever wrong.
    const uncheckedTypes = [...new Set([...main.querySelectorAll('.message.warning')]
      .map(w => (HARMONY_UNCHECKED_RE.exec(w.textContent || '') || [])[1])
      .filter(Boolean))];
    /* ⚠ Only a MusicBrainz error is worth reloading for, and this is the line
       that decides which is which. majkinetor, after running the first cut:
       "'Beatport: Failed to extract embedded JSON' is a showstopper for me, and
       it seems to never resolve, so it blocks all other providers that did. It
       blocked 6 providers that did have data… lets just look for MB errors."

       MessageBox renders <span class="provider"> for a ProviderError and for
       nothing else, so an error with no provider chip came from the MusicBrainz
       API calls themselves. The MusicBrainz provider is also a provider in
       Harmony's own lookup, so a chip reading "MusicBrainz" counts too. */
    const mbErrors = boxes.filter(isMbErrorBox);
    const providerErrors = boxes.filter(b => !isMbErrorBox(b));
    const slowDown = mbErrors.some(b => HARMONY_SLOW_DOWN_RE.test(b.text));
    return {
      boxes,
      mbErrors,
      providerErrors,
      uncheckedTypes,
      slowDown,
      // <h2 class="release-title"> is only rendered when `release` merged, which
      // is precisely the A/not-A distinction.
      hasRelease: !!document.querySelector('h2.release-title'),
      providers: [...new Set(providerErrors.map(b => b.provider).filter(Boolean))],
      // "permanent" only ever decides whether to RELOAD, so it is about the
      // MusicBrainz errors alone.
      permanent: mbErrors.length > 0 && mbErrors.every(b => HARMONY_PERMANENT_RE.test(b.text)),
      get bad() { return boxes.length > 0; },
      get mbBad() { return mbErrors.length > 0; },
      get shape() { return !boxes.length ? 'clean' : !this.hasRelease ? 'A' : uncheckedTypes.length ? 'B' : 'C'; },
    };
  }
  /* A one-line human summary — used on the button, in the log, and as the batch
     edit note, so all three say the same thing. majkinetor: "Falcon could add
     this partial info in its edit note for the batch." */
  function harmonyErrorSummary(st) {
    if (!st.bad) return '';
    const bits = [];
    if (st.mbErrors.length) {
      bits.push(st.shape === 'A' ? 'MusicBrainz could not be read at all, so this page has no actions'
        : st.uncheckedTypes.length ? `existing ${st.uncheckedTypes.join('/')} links could not be checked against MusicBrainz, so these actions are unfiltered`
          : `MusicBrainz returned an error (${st.mbErrors[0].text.replace(/\s+/g, ' ').slice(0, 80)})`);
    }
    if (st.providerErrors.length) {
      bits.push(`${st.providers.join(', ')} failed, so whatever ${st.providers.length === 1 ? 'it' : 'they'} would have contributed is missing`);
    }
    return 'Harmony reported an error — ' + bits.join('; ');
  }
  function onHarmonyActionsPage() {
    return ON_HARMONY && /\/release\/actions\/?$/.test(location.pathname) && !!harmonyReleaseMbid();
  }
  // Per-TAB, which is exactly the lifetime wanted: it survives the reloads it is
  // counting, and a second tab on the same release does not inherit a count.
  function harmonyReloadKey() { return 'falcon:harmonyReload:' + (harmonyReleaseMbid() || location.search); }
  function harmonyReloadCount() { try { return Number(sessionStorage.getItem(harmonyReloadKey())) || 0; } catch (e) { return 0; } }
  function setHarmonyReloadCount(n) {
    try { if (n) sessionStorage.setItem(harmonyReloadKey(), String(n)); else sessionStorage.removeItem(harmonyReloadKey()); } catch (e) {}
  }
  // 5s → 60s (15s → 60s when rate-limited), capped, plus up to a second of
  // jitter so several tabs erroring on the same MusicBrainz hiccup don't all
  // come back at the same instant.
  function harmonyReloadDelayMs(attempt, slowDown) {
    const base = slowDown ? 15000 : 5000;
    return Math.min(60000, base * Math.pow(2, Math.max(0, attempt - 1))) + Math.floor(Math.random() * 1000);
  }
  let _reloadTimer = null, _reloadCancelled = false;
  function cancelHarmonyReload(why) {
    if (!_reloadTimer) return false;
    clearInterval(_reloadTimer); _reloadTimer = null;
    _reloadCancelled = true;   // sticky for this page load — one refusal is enough
    harmonyLog('reload on error ' + why);
    ensureHarmonyButton();
    return true;
  }
  /* Returns true when a reload is armed (the caller should not bother scraping).
   * Deliberately called at BOOT, ahead of the settle poller: Harmony renders
   * these boxes server-side, so they are in the first byte of HTML — waiting for
   * three unchanged action counts and then a 4s send countdown only delays a
   * page that was never going to be worth reading. */
  function maybeReloadOnError() {
    if (!onHarmonyActionsPage()) return false;
    const st = harmonyErrorState();
    st.boxes.forEach(b => harmonyLog(`${isMbErrorBox(b) ? 'MusicBrainz' : 'provider'} error (${b.from}${b.provider ? ', ' + b.provider : ''}): ${b.text.replace(/\s+/g, ' ').slice(0, 300)}`));
    if (!st.mbBad) {
      // A clean MusicBrainz load ends the retry series, so a flaky moment can
      // never accumulate a count across successful imports.
      if (harmonyReloadCount()) { harmonyLog(`MusicBrainz came back cleanly after ${harmonyReloadCount()} reload(s)`); setHarmonyReloadCount(0); }
      /* ⚠ A PROVIDER error is deliberately not reloaded for. majkinetor hit
         exactly this: "'Beatport: Failed to extract embedded JSON'… seems to
         never resolve, so it blocks all other providers that did. It blocked 6
         providers that did have data." Reloading cannot fix a provider whose
         page Harmony can't parse, and the six that worked are worth sending. */
      if (st.providerErrors.length) harmonyLog(`${st.providers.join(', ')} failed, but MusicBrainz itself is fine — reloading would not bring them back, so this sends as it is`);
      return false;
    }
    const why = harmonyErrorSummary(st);
    harmonyLog(`${why} [shape ${st.shape}]`);
    if (st.permanent) { harmonyLog('every MusicBrainz error on this page is permanent — reloading it could never help, so it will not be reloaded'); return false; }
    const n = harmonyReloadCount() + 1;
    if (n > cfg.harmonyReloadMax) {
      /* majkinetor: "we should certainly submit at the end with whatever comes
         through after all repeats are exhausted. Falcon is idempotent in any
         case, so half input is still better than no input." So the retries stop
         and the send goes ahead — carrying the reason in the batch edit note. */
      harmonyLog(`gave up after ${cfg.harmonyReloadMax} reload(s) — sending whatever this page does have, since a partial import beats none`);
      return false;
    }
    if (_reloadCancelled || _reloadTimer) return true;
    let left = Math.ceil(harmonyReloadDelayMs(n, st.slowDown) / 1000);
    harmonyLog(`reloading in ${left}s — attempt ${n}/${cfg.harmonyReloadMax}${st.slowDown ? ' (the server asked for less traffic, so backing off further)' : ''}. Click the button to cancel.`);
    const paint = () => {
      const lbl = document.getElementById('falcon-harmony-lbl');
      if (lbl) lbl.textContent = `Harmony errored — reloading in ${left}… (click to cancel)`;
      if (harmonyBtn) { harmonyBtn.style.opacity = '1'; harmonyBtn.dataset.tip = '⚠ ' + why + '\nFalcon loads the page again.\nClick: cancel\nRight-click: settings'; }
    };
    paint();
    _reloadTimer = setInterval(() => {
      if (--left > 0) return paint();
      clearInterval(_reloadTimer); _reloadTimer = null;
      setHarmonyReloadCount(n);
      // ⚠ location.reload(), NEVER a rebuilt URL. The query string carries the
      // whole lookup state Harmony reads back out of it (providers, regions,
      // gtin, snapshotMaxTimestamp — see extractReleaseLookupState); anything
      // reconstructed here would quietly perform a DIFFERENT lookup.
      location.reload();
    }, 1000);
    return true;
  }

  /* ── waiters (mirrors Platform Check's pcWait/pcWaitFor, retargeted at a frame doc) ── */
  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }
  function waitFor(predicate, timeoutMs) {
    timeoutMs = timeoutMs || 10000;
    return new Promise(resolve => {
      const start = Date.now();
      const tick = () => {
        let v; try { v = predicate(); } catch (e) { v = null; }
        if (v) return resolve(v);
        if (Date.now() - start >= timeoutMs) return resolve(null);
        setTimeout(tick, 150);
      };
      tick();
    });
  }
  // accepts EITHER a worker <iframe> element OR a plain window handle (from
  // window.open — used by the "open in a real tab" manual-review path, #467) —
  // same-origin either way, so fillAndSubmit's own logic never needs to know which.
  function frameDoc(target) { try { return ('contentDocument' in target) ? target.contentDocument : (target.document || null); } catch (e) { return null; } }
  // ⚠ NEVER NAVIGATE THROUGH THE WINDOW THIS RETURNS.
  // It is deliberately allowed to be the current window — fillAndSubmit is also
  // driven directly against the page you're on (the "open in a real tab" path,
  // and several tests). That makes it fine for reading and for filling, and
  // categorically unsafe for navigating: under a userscript manager's Xray
  // wrappers these handles are not always what they look like, and a navigation
  // meant for a worker frame taking the whole tab — panel, workers and queue
  // with it — is exactly how #467 lost a run. Navigate iframes via `.src`, which
  // can only ever move the element it belongs to.
  function frameWin(target) { try { return ('contentWindow' in target) ? target.contentWindow : target; } catch (e) { return null; } }

  // ⚠ #556: identify the field STRUCTURALLY, never by its placeholder text.
  // Apollo Editor rewrites MusicBrainz's "Add another link" to "Paste one or more
  // links" (its multi-link paste hint) and re-applies it from a MutationObserver,
  // and Apollo has no @noframes — so it runs inside Falcon's edit iframes too.
  // Platform Check carried the identical lookup and that is what #556 turned out
  // to be: the field was there all along under a different label. Fixed in both.
  function findAddLinkInput(doc) {
    const ed = doc.getElementById('external-links-editor');
    if (ed) {
      const empty = [...ed.querySelectorAll('input[type="url"]')].filter(i => !i.value);
      if (empty.length) return empty[empty.length - 1];
    }
    const all = [...doc.querySelectorAll('input[type="text"], input[type="url"], input:not([type])')];
    const RE = /^(?:add (?:another )?link|add another url|paste one or more links)$/i;
    return all.find(i => RE.test((i.placeholder || '').trim()) && !i.value)
      || all.find(i => RE.test((i.placeholder || '').trim())) || null;
  }
  function findSubmitButton(doc) {
    return doc.querySelector('button.submit.positive')
      || [...doc.querySelectorAll('button')].find(b => /enter edit/i.test(b.textContent || ''));
  }
  // #467 (majkinetor): when a url is rejected, MB almost always renders the REAL reason
  // right on the page (e.g. "This URL is not allowed for artists.", "This relationship
  // already exists.") — scrape it instead of guessing. Falls back to a generic message
  // only when MB genuinely didn't show one.
  // #759: only what MB actually shows. The release editor keeps every validation message
  // it has in the page, hidden until it applies, so a scrape of all of them read as a wall of
  // "A release title is required. / You must select an artist… / Tracks are required…" on a
  // release that was fine. A message on another of its tabs still counts: it is real, only
  // out of view.
  function shownOnPage(el) {
    const win = el.ownerDocument?.defaultView;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (n.classList.contains('ui-tabs-panel')) return true;
      const st = win?.getComputedStyle(n);
      if (st && (st.display === 'none' || st.visibility === 'hidden')) return false;
    }
    return true;
  }
  function findFieldError(doc) {
    const texts = [...doc.querySelectorAll('.error, .field-error')].filter(shownOnPage).map(el => (el.textContent || '').trim()).filter(Boolean);
    return texts.length ? [...new Set(texts)].join(' / ') : null;
  }
  // #514 (majkinetor): a field change (ISRC, disambiguation) Falcon can't
  // always tell already matches what's stored — unlike a relationship row,
  // there's no clean "pending" DOM state to diff against beforehand — so
  // Falcon submits it, and MB's OWN server-side validation catches the
  // redundant edit and re-renders /edit with this banner instead of
  // committing. Lives in `.banner.warning-header`, not `.error`/
  // `.field-error` — findFieldError() doesn't see it at all.
  function findNoChangesWarning(doc) {
    const texts = [...doc.querySelectorAll('.banner.warning-header, .banner')].map(el => (el.textContent || '').trim());
    return texts.some(t => /does not make any changes/i.test(t));
  }
  function setEditNote(doc, win, text) {
    const ta = doc.querySelector('textarea.edit-note, textarea[name="edit-note"], textarea[name="edit_note"], #id-edit-note, .edit-note textarea');
    if (!ta) return false;
    try {
      const setVal = Object.getOwnPropertyDescriptor(win.HTMLTextAreaElement.prototype, 'value').set;
      const existing = (ta.value || '').trim();
      setVal.call(ta, existing ? existing + '\n' + text : text);
      ta.dispatchEvent(new win.Event('input', { bubbles: true }));
      ta.dispatchEvent(new win.Event('change', { bubbles: true }));
      return true;
    } catch (e) { return false; }
  }
  // #533 follow-up: the release's disambiguation ("Additional information" →
  // Disambiguation on the Release information tab). Seeding can't reach it (see
  // DISAMBIGUATABLE), so type it the way a human would: native value setter +
  // real input/change events. Deliberately DOM-driven rather than poking
  // MB.releaseEditor's observable directly — the observable lives in the page's
  // realm, which a userscript sandbox sees through an Xray wrapper in Firefox,
  // and the KO `value` binding picks a typed change up anyway.
  //
  // The read-back afterwards is the part that matters: if MB ever renames the
  // field, this returns false and the caller reports the item as failed instead
  // of quietly submitting a form with nothing in it.
  // MB.releaseEditor lives in the PAGE's realm. Falcon is a @grant-ed userscript,
  // so in Firefox the sandbox sees the iframe's window through an Xray wrapper
  // and `win.MB` reads as undefined — `.wrappedJSObject` is what gets past it.
  // Only ever used to CHECK the editor's state, never as the write path.
  function releaseEditorApi(win) {
    try {
      const w = (win && win.wrappedJSObject) || win;
      const re = w && w.MB && w.MB.releaseEditor;
      return (re && re.rootField && typeof re.rootField.release === 'function') ? re : null;
    } catch (e) { return null; }
  }
  // ⚠ The release editor boots asynchronously: the input exists in the markup
  // well before Knockout binds to it, and binding OVERWRITES whatever is in the
  // box with the model's value. Typing too early therefore looks like it worked
  // (the field reads back correctly) and is then silently wiped a moment later —
  // which is exactly what happened on the first cut of this: Falcon submitted a
  // form with no change on it, MB created no edit, and the item still reported
  // 'done'. So wait for the editor, and re-read after a beat to be sure the
  // value survived binding.
  // #571 generalised this from the disambiguation-only version: renaming a
  // release hits exactly the same wall (KO app, seeds ignored) and needs
  // exactly the same care, so both go through one implementation rather than
  // a near-copy that could drift on only one side.
  //   field = { sel, ko, label }  — DOM selector, observable name, human noun
  async function setReleaseField(iframe, value, field) {
    const ready = await waitFor(() => {
      const d = frameDoc(iframe); if (!d) return null;
      const el = d.querySelector(field.sel);
      if (!el) return null;
      const api = releaseEditorApi(frameWin(iframe));
      // when the API is reachable, insist the release itself is loaded;
      // otherwise fall back to MB's own submit button existing, which the
      // editor only renders once it has built its tabs
      if (api) { try { return api.rootField.release() ? true : null; } catch (e) { return null; } }
      return d.querySelector('#enter-edit') ? true : null;
    }, 20000);
    const doc = frameDoc(iframe), win = frameWin(iframe);
    const input = doc && doc.querySelector(field.sel);
    if (!ready || !input) return { ok: false, why: `the release editor never finished loading its ${field.label} field` };
    if ((input.value || '').trim() === String(value).trim()) return { ok: true, unchanged: true, before: input.value || '' };
    const before = input.value || '';
    const type = () => {
      const setVal = Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, 'value').set;
      setVal.call(input, value);
      input.dispatchEvent(new win.Event('input', { bubbles: true }));
      input.dispatchEvent(new win.Event('change', { bubbles: true }));
    };
    try {
      type();
      await wait(500);
      if (input.value !== value) { type(); await wait(700); }   // bound late and wiped it — type again
    } catch (e) { return { ok: false, why: `could not write the field — ${e.message || e}` }; }
    if (input.value !== value) return { ok: false, why: `the field did not keep the value (reads ${JSON.stringify(input.value)})`, before };
    // The field holding the text is not proof the editor noticed. Where the API
    // is reachable, ask it what it will actually submit.
    const api = releaseEditorApi(win);
    if (api) {
      let staged = null, ko = null;
      try { ko = api.rootField.release()[field.ko](); } catch (e) {}
      try { staged = api.allEdits().length; } catch (e) {}
      if (ko !== null && ko !== value) return { ok: false, why: `the release editor's own state still reads ${JSON.stringify(ko)} — the typed value did not reach it`, before };
      if (staged === 0) return { ok: false, why: 'MusicBrainz staged no edit for this change', before };
      return { ok: true, before, after: input.value, staged };
    }
    return { ok: true, before, after: input.value, staged: null };
  }
  const setReleaseComment = (iframe, value) =>
    setReleaseField(iframe, value, { sel: '#release-editor #comment, #comment', ko: 'comment', label: 'disambiguation' });
  // The release editor's title box. Selector is deliberately broader than the
  // comment one: `#name` is a likelier id for MB to reuse elsewhere on the page,
  // so scope to the editor first and only then fall back.
  const setReleaseName = (iframe, value) =>
    setReleaseField(iframe, value, { sel: '#release-editor #name, #release-editor input[name="name"], #name', ko: 'name', label: 'name' });
  // #713: a release item's barcode, typed into the Barcode field. "This release does not have a
  // barcode" disables the field, so it is unticked first. Like the fields above, the editor binds
  // late and resets an early write (the box ticked again, the field emptied), so this waits for
  // the editor, then keeps the barcode there until it holds. A release that has another barcode
  // by now is left alone: { ok: false, other }.
  async function setReleaseBarcode(iframe, value) {
    const digits = v => String(v || '').replace(/\D/g, '');
    const bc = digits(value);
    if (value === 'none') return setReleaseNoBarcode(iframe);
    const ready = await waitFor(() => {
      const d = frameDoc(iframe); if (!d || !d.getElementById('barcode')) return null;
      const api = releaseEditorApi(frameWin(iframe));
      if (api) { try { return api.rootField.release() ? true : null; } catch (e) { return null; } }
      return d.querySelector('#enter-edit') ? true : null;
    }, 20000);
    const doc = frameDoc(iframe), win = frameWin(iframe);
    if (!ready || !doc) return { ok: false, why: 'the release editor never finished loading its barcode field' };
    await wait(300);
    const read = () => ({ input: doc.getElementById('barcode'), none: doc.getElementById('no-barcode') });
    const first = read(), before = digits(first.input.value);
    if (before && before !== bc) return { ok: false, other: before, why: `the release has barcode ${before} by now — ${bc} left out` };
    if (before === bc && !(first.none && first.none.checked)) return { ok: true, unchanged: true, before };
    const setVal = Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, 'value').set;
    const t0 = Date.now();
    let since = 0;
    try {
      while (Date.now() - t0 < 15000) {
        const { input, none } = read(), cur = digits(input.value);
        if (cur && cur !== bc) return { ok: false, other: cur, why: `the release has barcode ${cur} by now — ${bc} left out` };
        if (cur === bc && !(none && none.checked) && !input.disabled) {
          if (!since) since = Date.now();
          else if (Date.now() - since >= 1200) break;
        } else {
          since = 0;
          if (none && none.checked) none.click();
          input.focus();
          setVal.call(input, bc);
          input.dispatchEvent(new win.Event('input', { bubbles: true }));
          input.dispatchEvent(new win.Event('change', { bubbles: true }));
          input.blur();
        }
        await wait(150);
      }
    } catch (e) { return { ok: false, why: `could not write the barcode — ${e.message || e}` }; }
    if (!since) return { ok: false, why: 'the barcode field kept resetting', before };
    const api = releaseEditorApi(win);
    if (api) {
      let ko = null, staged = null;
      try { ko = digits(api.rootField.release().barcode.value()); } catch (e) {}
      try { staged = api.allEdits().length; } catch (e) {}
      if (ko !== null && ko !== bc) return { ok: false, why: `the release editor's own barcode still reads ${JSON.stringify(ko)}`, before };
      if (staged === 0) return { ok: false, why: 'MusicBrainz staged no edit for this barcode', before };
      return { ok: true, before, after: bc, staged };
    }
    return { ok: true, before, after: bc, staged: null };
  }
  // #1225: "This release does not have a barcode", ticked for a release that has no barcode. One that
  // has a barcode keeps it ({ ok: false, other }); one already marked as having none is unchanged.
  // The editor ticks the box back off over an early click, so it is clicked until it holds.
  async function setReleaseNoBarcode(iframe) {
    const digits = v => String(v || '').replace(/\D/g, '');
    const ready = await waitFor(() => {
      const d = frameDoc(iframe); if (!d || !d.getElementById('no-barcode')) return null;
      const api = releaseEditorApi(frameWin(iframe));
      if (api) { try { return api.rootField.release() ? true : null; } catch (e) { return null; } }
      return d.querySelector('#enter-edit') ? true : null;
    }, 20000);
    const doc = frameDoc(iframe), win = frameWin(iframe);
    if (!ready || !doc) return { ok: false, why: 'the release editor never finished loading its barcode field' };
    await wait(300);
    const read = () => ({ input: doc.getElementById('barcode'), none: doc.getElementById('no-barcode') });
    const first = read(), before = digits(first.input && first.input.value);
    if (before) return { ok: false, other: before, why: `the release has barcode ${before} — "no barcode" left out` };
    if (first.none.checked) return { ok: true, unchanged: true, before: 'none' };
    const t0 = Date.now();
    let since = 0;
    try {
      while (Date.now() - t0 < 15000) {
        const { input, none } = read(), cur = digits(input && input.value);
        if (cur) return { ok: false, other: cur, why: `the release has barcode ${cur} by now — "no barcode" left out` };
        if (none.checked) {
          if (!since) since = Date.now();
          else if (Date.now() - since >= 1200) break;
        } else { since = 0; none.click(); }
        await wait(150);
      }
    } catch (e) { return { ok: false, why: `could not tick "no barcode" — ${e.message || e}` }; }
    if (!since) return { ok: false, why: 'the "no barcode" box kept unticking' };
    const api = releaseEditorApi(win);
    if (api) {
      let ko = null, staged = null;
      try { ko = api.rootField.release().barcode.value(); } catch (e) {}
      try { staged = api.allEdits().length; } catch (e) {}
      if (ko != null && ko !== '') return { ok: false, why: `the release editor's own barcode still reads ${JSON.stringify(ko)}` };
      if (staged === 0) return { ok: false, why: 'MusicBrainz staged no edit for "no barcode"' };
      return { ok: true, before: '', after: 'none', staged };
    }
    return { ok: true, before: '', after: 'none', staged: null };
  }
  // #727: catalog numbers, each into the release label row of its label (by MBID) in the KO model, where
  // the editor keeps it (release().labels()[i].catalogNumber). Only an empty one is filled: a row that has
  // this catalog number already is unchanged, one with another is left alone. A label the release hasn't
  // is added only when asked (add): into the empty row the editor shows, else a new one (addReleaseLabel),
  // as the label's full entity (/ws/js/entity), which the editor needs to save it. { ok, set, unchanged, failed: [why], staged }
  async function setReleaseCatnos(iframe, labels) {
    const ready = await waitFor(() => {
      const api = releaseEditorApi(frameWin(iframe));
      try { return api && api.rootField.release() && frameDoc(iframe).getElementById('catno-0') ? api : null; } catch (e) { return null; }
    }, 20000);
    if (!ready) return { ok: false, set: 0, unchanged: 0, failed: ['the release editor never finished loading its labels'] };
    await wait(300);
    const norm = c => String(c || '').trim().toLowerCase();
    let set = 0, unchanged = 0; const failed = [];
    const rows = () => { try { return ready.rootField.release().labels() || []; } catch (e) { return []; } };
    const rowOf = mbid => rows().find(r => { try { const l = r.label(); return l && l.gid === mbid; } catch (e) { return false; } });
    for (const l of labels) {
      let row = rowOf(l.mbid);
      if (!row && l.add) {
        try {
          const r = await mbnFetch(`${MB_ORIGIN}/ws/js/entity/${l.mbid}`, { credentials: 'same-origin' });
          const text = r && r.ok ? await r.text() : null;
          if (!text || !/"gid"/.test(text)) throw new Error(`MusicBrainz answered ${r ? r.status : 'nothing'} for the label`);
          const w = (frameWin(iframe).wrappedJSObject) || frameWin(iframe), rel = ready.rootField.release();
          row = rows().find(x => { try { const e = x.label(); return !(e && (e.gid || e.name)) && !String(x.catalogNumber() || '').trim(); } catch (e) { return false; } });
          if (!row) { ready.addReleaseLabel(rel); row = rows()[rows().length - 1]; }
          row.label(w.MB.entity(w.JSON.parse(text), 'label'));
          if (!rowOf(l.mbid)) throw new Error('the editor did not take the label');
          if (!l.catno) set++;   // with a catalog number, it counts once, below
          if (!l.catno) continue;
        } catch (e) { failed.push(`could not add the label ${l.name || l.mbid} — ${e.message || e}`); continue; }
      }
      if (!row) { failed.push(`the release has no label ${l.name || l.mbid} by now — cat. no. ${l.catno} left out`); continue; }
      if (!l.catno) { unchanged++; continue; }
      const cur = String(row.catalogNumber() || '').trim();
      if (norm(cur) === norm(l.catno)) { unchanged++; continue; }
      if (cur) { failed.push(`${l.name || l.mbid} has cat. no. ${cur} by now — ${l.catno} left out`); continue; }
      try { row.catalogNumber(l.catno); set++; } catch (e) { failed.push(`could not write cat. no. ${l.catno} — ${e.message || e}`); }
    }
    // the editor binds late: read it back after a beat, as the fields above do
    if (set) {
      await wait(1200);
      for (const l of labels) {
        const row = rowOf(l.mbid);
        if (!l.catno || failed.some(f => f.includes(l.mbid) || f.includes(l.name || '\0'))) continue;
        if (!row) { set--; failed.push(`the label ${l.name || l.mbid} didn't hold in the release editor`); }
        else if (norm(row.catalogNumber()) !== norm(l.catno) && !failed.some(f => f.includes(l.catno))) { set--; failed.push(`cat. no. ${l.catno} didn't hold in the release editor`); }
      }
    }
    let staged = null;
    try { staged = ready.allEdits().length; } catch (e) {}
    if (set && staged === 0) return { ok: false, set: 0, unchanged, failed: failed.concat('MusicBrainz staged no edit for the catalog numbers'), staged };
    return { ok: !failed.length, set, unchanged, failed, staged };
  }
  // #783: a release event for a release that has none, in the KO model (release().events()): into the empty event the
  // editor shows, else a new one (addReleaseEvent). The date as strings (a number trips MB's "four digits" check); the
  // country by its area id, when known (AREA_IDS), else left empty. A release with an event by now is left alone.
  // { ok, why, staged, country }
  async function setReleaseEvent(iframe, ev) {
    const ready = await waitFor(() => {
      const api = releaseEditorApi(frameWin(iframe));
      try { return api && api.rootField.release() ? api : null; } catch (e) { return null; }
    }, 20000);
    if (!ready) return { ok: false, why: 'the release editor never finished loading its release events' };
    await wait(300);
    const u = o => (typeof o === 'function' ? o() : o);
    const rel = ready.rootField.release();
    const evs = () => { try { return rel.events() || []; } catch (e) { return []; } };
    const empty = e => { try { return !u(e.date.year) && !u(e.date.month) && !u(e.date.day) && !u(e.countryID); } catch (x) { return false; } };
    const has = evs().filter(e => !empty(e)).length;
    if (has) return { ok: false, why: `the release has ${has} release event(s) by now — ${eventText(ev)} left out` };
    const country = ev.country ? AREA_IDS[ev.country] || null : null;
    let row = evs().find(empty);
    try {
      if (!row) { ready.addReleaseEvent(rel); row = evs()[evs().length - 1]; }
      row.date.year(String(ev.date.year));
      row.date.month(ev.date.month ? String(ev.date.month) : '');
      row.date.day(ev.date.day ? String(ev.date.day) : '');
      if (country) row.countryID(country);
    } catch (e) { return { ok: false, why: `could not write the release event — ${e.message || e}` }; }
    await wait(1200);
    if (!evs().some(e => String(u(e.date.year)) === String(ev.date.year))) return { ok: false, why: 'the release event didn\'t hold in the release editor' };
    let staged = null;
    try { staged = ready.allEdits().length; } catch (e) {}
    if (staged === 0) return { ok: false, why: 'MusicBrainz staged no edit for the release event', staged };
    return { ok: true, staged, country: country ? ev.country : null };
  }
  // #783: track changes, each into its track: the title (mediums()[m].tracks()[t].name, and updateRecordingTitle for
  // the recording's too) and the length (formattedLength). A collapsed medium is loaded first (MB loads its tracks on
  // demand); a medium with a disc ID has its lengths locked, and a track that holds something other than `was` by now
  // is left alone. A title or length that isn't "similar" to the track's old one makes MB drop the track's recording
  // (recordingAssociation's watchTrackForChanges), which leaves the form unsubmittable ("All tracks require an
  // associated recording"); the track gets it back, as the editor's "Reuse previous recordings" does.
  // { ok, set, unchanged, failed: [why], staged }
  async function setTracks(iframe, changes) {
    const ready = await waitFor(() => {
      const api = releaseEditorApi(frameWin(iframe));
      try { return api && api.rootField.release() && api.rootField.release().mediums().length ? api : null; } catch (e) { return null; }
    }, 20000);
    if (!ready) return { ok: false, set: 0, unchanged: 0, failed: ['the release editor never finished loading its tracklist'] };
    await wait(300);
    const meds = ready.rootField.release().mediums();
    const loaded = m => { try { return typeof m.loaded === 'function' ? !!m.loaded() : true; } catch (e) { return true; } };
    const need = [...new Set(changes.map(l => l.medium))].map(i => meds[i - 1]).filter(m => m && !loaded(m));
    need.forEach(m => { try { m.loadTracks(); } catch (e) {} });
    if (need.length) await waitFor(() => (need.every(loaded) ? true : null), 30000);
    const fmt = ms => { const s = Math.round(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
    const trackOf = l => { const m = meds[l.medium - 1]; try { return m && loaded(m) ? (m.tracks() || [])[l.position - 1] || null : null; } catch (e) { return null; } };
    let set = 0, unchanged = 0; const failed = [], wrote = [], recs = new Map();
    const sameLen = (a, b) => (!a && !b) || (!!a && !!b && Math.abs(a - b) < 1000);
    for (const l of changes) {
      const m = meds[l.medium - 1], t = trackOf(l), at = `track ${l.medium}.${l.position}`, was = l.was || {};
      if (!t) { failed.push(`${at} isn't in the release editor`); continue; }
      let rec = null;
      try { rec = t.recording(); } catch (e) {}
      if (rec) recs.set(t, rec);
      if (l.title) {
        const cur = String(t.name() || '');
        if (cur === l.title) { unchanged++; if (l.recording) try { t.updateRecordingTitle(true); } catch (e) {} }
        else if ('title' in was && cur !== was.title) failed.push(`${at} is titled "${cur}" by now — "${l.title}" left out`);
        else try { t.name(l.title); if (l.recording) t.updateRecordingTitle(true); set++; wrote.push({ l, what: 'title' }); } catch (e) { failed.push(`could not write the title of ${at} — ${e.message || e}`); }
      }
      if (l.ms) {
        let toc = false;
        try { toc = !!(m.hasToc && m.hasToc()); } catch (e) {}
        const cur = t.length() || null;
        if (sameLen(cur, l.ms)) unchanged++;
        else if (toc) failed.push(`medium ${l.medium} has a disc ID: its lengths are locked — the length of ${at} left out`);
        else if ('ms' in was && !sameLen(cur, was.ms)) failed.push(`${at} has length ${cur ? fmt(cur) : 'none'} by now — ${fmt(l.ms)} left out`);
        else try { t.formattedLength(fmt(l.ms)); if (!sameLen(t.length(), l.ms)) t.length(l.ms); set++; wrote.push({ l, what: 'length' }); } catch (e) { failed.push(`could not write the length of ${at} — ${e.message || e}`); }
      }
    }
    if (set) {
      await wait(1200);
      let back = 0;
      for (const [t, rec] of recs) { try { if (t.recording() !== rec) { t.recording(rec); back++; } } catch (e) {} }
      if (back) { dbg('[tracks]', `${back} track(s) given back the recording MusicBrainz dropped on the change`); await wait(300); }
      for (const { l, what } of wrote) {
        const t = trackOf(l), held = t && (what === 'title' ? String(t.name() || '') === l.title : sameLen(t.length(), l.ms));
        if (!held) { set--; failed.push(`the ${what} of track ${l.medium}.${l.position} didn't hold in the release editor`); }
      }
    }
    let staged = null;
    try { staged = ready.allEdits().length; } catch (e) {}
    if (set && staged === 0) return { ok: false, set: 0, unchanged, failed: failed.concat('MusicBrainz staged no edit for the track changes'), staged };
    return { ok: !failed.length, set, unchanged, failed, staged };
  }
  // #495: the release editor's own "Enter edit" button lives inside its
  // jQuery-UI-tabs "Edit note" panel (display:none until that tab is
  // active) — a bare element.click() on the tab link does nothing (jQuery UI
  // binds its handler expecting a real event), so dispatch a genuine
  // MouseEvent instead, exactly as a real click would arrive. No-op (returns
  // false) on any page that isn't actually tabbed this way.
  function activateReleaseEditNoteTab(doc) {
    const nav = doc.querySelector('#release-editor .ui-tabs-nav, #release-editor ul.ui-tabs-nav');
    const a = nav && [...nav.querySelectorAll('a')].find(x => (x.getAttribute('href') || '') === '#edit-note');
    if (!a) return false;
    a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: doc.defaultView }));
    return true;
  }
  // harmonyNote is deliberately NOT re-inserted here: buildSeedEditUrl already
  // put it in the page's edit_note query param, so MB's own rendering has
  // already seeded it into the textarea by the time this runs — pushing it
  // again duplicated the line (#475: "the edit notes repeat the line
  // 'Matched recording while importing ... with Harmony'").
  // #573 (majkinetor): "When I rename several entities, I want to put an
  // additional message on why that is done, visible on all edits."
  //
  // One note for the whole batch, appended to every edit the run produces —
  // form edits, aliases and cover art alike. Deliberately NOT persisted across
  // reloads: a reason left over from an earlier batch, silently attaching
  // itself to unrelated edits, is a worse failure than retyping it.
  let _batchNote = '';
  const batchNote = () => String(_batchNote || '').trim();
  const setBatchNote = v => { _batchNote = String(v || ''); };
  // Appends the batch note to an already-composed note, keeping it as its own
  // paragraph so it reads as the human message rather than part of Falcon's
  // own boilerplate.
  const withBatchNote = text => {
    const b = batchNote();
    return b ? [text, b].filter(Boolean).join(String.fromCharCode(10, 10)) : text;
  };
  // the name from GM_info: String Theory's bundle gives it a trailing * (run from the bundle)
  const FALCON_SIGNATURE = () => `${(() => { try { return GM_info.script.name || NAME; } catch (e) { return NAME; } })()} v${scriptVersion()} by majkinetor - ${HELP_URL}`;
  const editNoteText = (results) => {
    // #737: a count, not a list of the links: MB copies this note onto each
    // link's edit, which shows its own url, so a list repeated on every edit.
    const added = results.filter(r => r.ok).length;
    const lines = [FALCON_SIGNATURE()];
    // #571/#573: a rename or disambiguation carries no urls; only claim to
    // have added links when we did.
    if (added) lines.push('', 'Bulk-added ' + added + ' link' + (added === 1 ? '' : 's') + ' via the Falcon queue');
    // The batch note is added HERE rather than in the seed url: setEditNote
    // appends to whatever seeding already put in the box, and this runs for
    // every type including release, whose KO editor ignores seeded fields.
    // Doing both is how #475 ended up with duplicated lines.
    return withBatchNote(lines.join(String.fromCharCode(10)));
  };

  // MB shows the relationship type as a plain read-only label when there's only one
  // valid type for that url (nothing to set), or a <select class="link-type"> when
  // ambiguous (e.g. Bandcamp: streaming vs purchase). When Harmony hands us an
  // explicit linkTypeId, honor it whenever a select is actually present.
  async function setRowLinkType(iframe, row, linkTypeId) {
    if (!linkTypeId) return null;
    const typeRow = row.nextElementSibling;
    const select = typeRow?.classList?.contains('relationship-item') ? typeRow.querySelector('select.link-type') : null;
    if (!select) return null;   // unambiguous — MB already resolved it, nothing to override
    if (![...select.options].some(o => o.value === String(linkTypeId))) return false;
    const w = frameWin(iframe);
    const setSel = Object.getOwnPropertyDescriptor(w.HTMLSelectElement.prototype, 'value').set;
    setSel.call(select, String(linkTypeId));
    select.dispatchEvent(new w.Event('change', { bubbles: true }));
    return true;
  }
  // Harmony sometimes wants TWO relationship types on the IDENTICAL url (e.g. a
  // Bandcamp track as both "stream for free" and "purchase for download") — MB
  // supports this via the row's own "Add another relationship" control, not by
  // re-typing the url again (that wouldn't create a second row at all).
  async function addSecondRelationshipType(iframe, row, linkTypeId) {
    if (!linkTypeId) return false;
    const typeRow = row.nextElementSibling;
    if (!typeRow || !typeRow.classList?.contains('relationship-item')) return false;
    const addRow = typeRow.nextElementSibling;
    const addBtn = addRow?.classList?.contains('add-relationship') ? addRow.querySelector('button.add-item') : null;
    if (!addBtn) return false;
    addBtn.click();
    const newSelect = await waitFor(() => {
      const s = typeRow.nextElementSibling;
      if (!s || !s.classList?.contains('relationship-item')) return null;
      const sel = s.querySelector('select.link-type');
      return (sel && !sel.value) ? sel : null;
    }, 3000);
    if (!newSelect || ![...newSelect.options].some(o => o.value === String(linkTypeId))) return false;
    const w = frameWin(iframe);
    const setSel = Object.getOwnPropertyDescriptor(w.HTMLSelectElement.prototype, 'value').set;
    setSel.call(newSelect, String(linkTypeId));
    newSelect.dispatchEvent(new w.Event('change', { bubbles: true }));
    return true;
  }

  // fill every URL in item.urls (one "Add another link" round-trip each, or a second
  // relationship type on an already-present url) then submit ONCE for the whole
  // group, all directly against the iframe's OWN document/window (same-origin — no
  // postMessage needed, see #467). A url that MB rejects (e.g. already present)
  // doesn't abort the rest — it's recorded in the returned per-url results and the
  // others still go in. Only truly infra-level failures (no submit button, never
  // redirected) throw; "nothing to submit" is signalled via `committed: false`, not
  // a throw, since it isn't necessarily an error (every url in the group may simply
  // already be on the entity).
  // #467 (majkinetor): after a url row exists (whether just typed, or already
  // pre-filled by MB's own seed-url params — see buildSeedEditUrl/workerLoop),
  // this is the shared "is it actually usable" check: a genuinely-duplicate url
  // MB rejected (real .error/.field-error text) or a REQUIRED relationship-type
  // <select> still sitting blank because Falcon had no linkTypeId to give it —
  // either one, left in place, invalidates the WHOLE form's submit button, not
  // just this row. Removes the row and returns a clear, actionable reason;
  // returns null when the row is fine as-is.
  // Finds the row for a url, in EITHER state MB can leave it in:
  //  - resolved: an <a href> link row (typed-and-classified, or seeded and
  //    successfully auto-classified)
  //  - unresolved: still an editable <input> holding the url text, which is
  //    what a SEEDED url MB couldn't classify looks like (confirmed live: a
  //    bandcamp track seeded onto a recording renders as an input row with a
  //    blank required select and NO href). Matching only on `a[href]` missed
  //    these entirely — the blank select then silently disabled submit for the
  //    whole group while Falcon re-typed a duplicate of the same url.
  // #759: MB cleans a url as it seeds or takes it, so its row can show a shorter form than
  // the one Falcon asked for: Apple Music drops the name (…/us/album/demonic-single/6821820610
  // shows as …/us/album/6821820610), and tracking parameters, www and a trailing slash go.
  // `shown` is the same link when it is `asked` with only parts left out: the same host, the
  // same last path segment (the id), its path segments in the asked one's in order, and its
  // query a subset of the asked one's.
  function sameLink(shown, asked) {
    if (!shown || !asked) return false;
    if (shown === asked) return true;
    let a, b;
    try { a = new URL(shown); b = new URL(asked); } catch (e) { return false; }
    const host = u => u.hostname.toLowerCase().replace(/^www\./, '');
    if (host(a) !== host(b)) return false;
    const segs = u => u.pathname.split('/').filter(Boolean);
    const sa = segs(a), sb = segs(b);
    if (sa[sa.length - 1] !== sb[sb.length - 1]) return false;
    let i = 0;
    for (const x of sb) if (i < sa.length && sa[i] === x) i++;
    if (i < sa.length) return false;
    for (const [k, v] of a.searchParams) if (b.searchParams.get(k) !== v) return false;
    return true;
  }
  const rowHref = tr => tr.querySelector('a[href]')?.getAttribute('href') || '';
  const rowInput = tr => tr.querySelector('input')?.value || '';
  const rowIsUrl = (tr, url) => sameLink(rowHref(tr), url) || sameLink(rowInput(tr), url);
  function findRowForUrl(doc, url) {
    if (!doc) return null;
    const rows = [...doc.querySelectorAll('tr.external-link-item')];
    return rows.find(tr => sameLink(rowHref(tr), url))
      || rows.find(tr => sameLink(rowInput(tr), url))
      || null;
  }
  // Both states at once, for a url that can legitimately have TWO rows: when a
  // url is ALREADY on the entity and we also seed it, MB keeps the existing
  // resolved row AND adds our seeded copy as a separate unresolved input row.
  // That extra row's blank required select disables submit for the whole group,
  // so it has to be found and dropped even though the "real" row looks fine.
  function findRowsForUrl(doc, url) {
    const rows = doc ? [...doc.querySelectorAll('tr.external-link-item')] : [];
    const match = rows.filter(tr => rowIsUrl(tr, url));
    return {
      resolved: match.find(tr => !!tr.querySelector('a[href]')) || null,
      unresolved: match.filter(tr => !tr.querySelector('a[href]') && !!tr.querySelector('input')),
    };
  }
  // Every relationship-type row hanging off `url`'s row(s) — MB renders one
  // `tr.relationship-item` per type directly after the `tr.external-link-item`
  // it belongs to. Used to tell whether a type Falcon wants is ALREADY on the
  // page (seeded by MB itself) before reaching for the DOM-poking fallback.
  function typeRowsForUrl(doc, url) {
    const rows = doc ? [...doc.querySelectorAll('tr.external-link-item')] : [];
    const owners = rows.filter(tr => rowIsUrl(tr, url));
    const out = [];
    owners.forEach(owner => {
      let n = owner.nextElementSibling;
      while (n && n.classList?.contains('relationship-item')) { out.push(n); n = n.nextElementSibling; }
    });
    return out;
  }
  const hasTypeForUrl = (doc, url, linkTypeId) => typeRowsForUrl(doc, url)
    .some(tr => tr.querySelector('select.link-type')?.value === String(linkTypeId));
  // Final safety net before submit. Seeding a url that's ALREADY on the entity
  // makes MB attach a SECOND, blank relationship row under that url's existing
  // row (its own dual-relationship mechanism) rather than adding a new url row
  // — confirmed live. That blank required select disables submit for the WHOLE
  // form, and it isn't reachable by url lookup (the row carries no href of its
  // own), so per-url checks can't see it. Sweeps every still-blank type select,
  // removes its relationship row, and reports which url it belonged to (found
  // by walking back to the owning external-link-item).
  function sweepBlankTypeRows(doc) {
    if (!doc) return [];
    const dropped = [];
    [...doc.querySelectorAll('select.link-type')].filter(s => !s.value).forEach(sel => {
      const relRow = sel.closest('tr');
      if (!relRow) return;
      let owner = relRow.previousElementSibling;
      while (owner && !owner.classList.contains('external-link-item')) owner = owner.previousElementSibling;
      const url = owner?.querySelector('a[href]')?.getAttribute('href') || owner?.querySelector('input')?.value || null;
      const removeBtn = relRow.querySelector('button.remove-item') || relRow.querySelector('button.remove-button');
      if (removeBtn) { removeBtn.click(); dropped.push(url); }
    });
    return dropped;
  }
  // ⚠ NEVER remove a row that represents a PRE-EXISTING relationship.
  // #467: checkRowUsable used to click "remove" on any row MB complained about
  // — but when the complaint is "This relationship already exists", that row is
  // REAL EXISTING DATA, and removing it stages a DELETION. Caught live on
  // majkinetor's failing recording: a re-run over an already-imported entity had
  // three `.rel-remove` markers staged against its qobuz relationship. It never
  // reached the server (those runs all timed out), but a submit would have
  // destroyed existing links. MB marks rows WE added with `rel-add`, so only
  // those are ours to take back; anything unmarked pre-dates us — report the
  // url as failed and leave the row strictly alone.
  function isOurs(row) {
    if (!row) return false;
    if (row.querySelector('.rel-add') || /\brel-add\b/.test(row.className)) return true;
    const next = row.nextElementSibling;
    return !!(next && next.classList?.contains('relationship-item') && next.querySelector('.rel-add'));
  }
  function removeIfOurs(row) {
    if (!isOurs(row)) return false;
    row.querySelector('button.remove-item')?.click();
    return true;
  }
  function checkRowUsable(doc, row, linkTypeId) {
    const typeRow = row.nextElementSibling;
    // scoped to just THIS row + its own type-row sibling — a real entity can
    // easily carry OTHER, unrelated .error/.field-error text elsewhere on the
    // page (e.g. from a genuinely pre-existing relationship that has nothing
    // to do with what was just seeded); a page-wide findFieldError() scrape
    // here misattributed those to whichever url happened to be checked next.
    const scope = [row, typeRow].filter(Boolean);
    const errAlready = scope.map(el => [...el.querySelectorAll('.error, .field-error')].map(e => (e.textContent || '').trim()).filter(Boolean).join(' / ')).filter(Boolean).join(' / ');
    // a blank REQUIRED type select is checked FIRST: MB's own text for it
    // ("Please select a link type...") says what's wrong but not what to do
    // about it, so this reports the actionable version instead. Any OTHER MB
    // error (duplicate link, url not allowed for this entity type...) is
    // reported verbatim below — MB says it better than a guess would.
    const ambiguousSelect = typeRow?.classList?.contains('relationship-item') ? typeRow.querySelector('select.link-type') : null;
    if (!linkTypeId && ambiguousSelect && !ambiguousSelect.value) {
      removeIfOurs(row);
      const choices = [...ambiguousSelect.options].map(o => (o.textContent || '').trim()).filter(Boolean).join(', ');
      return `MusicBrainz has no default relationship type for this url here, so one has to be picked${choices ? ` (${choices})` : ''}; use ⇗ "open in tab" to add it by hand`;
    }
    if (errAlready) { removeIfOurs(row); return errAlready; }
    return null;
  }
  // Every external link present BEFORE Falcon touches the form. Falcon only
  // ever adds, so every one of these must still be there at submit time. This
  // is checked structurally — by url — independently of MB's rel-* classes, so
  // the protection can't be silently defeated by a markup change on MB's side.
  // #769: the snapshot is taken once MB has rendered the seeded rows, so a link Falcon itself
  // seeded is left out of it; taking one of those back (already there in another form, a row MB
  // can't use) is not a lost link. A row is ours only when every relationship under it is new:
  // a link the entity had, even one that gets a second type from us, stays protected.
  function isSeededOnly(tr) {
    if (/\brel-add\b/.test(tr.className) || tr.querySelector(':scope > td .rel-add')) return true;
    const rels = [];
    for (let n = tr.nextElementSibling; n && n.classList.contains('relationship-item'); n = n.nextElementSibling) rels.push(n);
    return rels.length > 0 && rels.every(r => /\brel-add\b/.test(r.className) || r.querySelector('.rel-add'));
  }
  function snapshotExistingUrls(doc) {
    if (!doc) return [];
    return [...doc.querySelectorAll('tr.external-link-item')]
      .filter(tr => !isSeededOnly(tr))
      .map(tr => tr.querySelector('a[href]')?.getAttribute('href'))
      .filter(Boolean);
  }
  // #671: one platform page under any of its url forms — MusicBrainz keeps a Qobuz or Apple
  // Music link with whatever locale it was entered in (gb-en, us-en, /gb/, /us/; open.qobuz.com),
  // so an exact-url check misses the page already being there. null: no known equivalence.
  function platformPageKey(url) {
    let u;
    try { u = new URL(url); } catch (e) { return null; }
    const h = u.hostname.replace(/^www\./, ''), p = u.pathname;
    let m;
    if (/(^|\.)qobuz\.com$/.test(h) && (m = p.match(/\/(interpreter|artist|label)\/(?:.*\/)?(\d+)\/?$/))) return `qobuz:${m[1] === 'label' ? 'label' : 'artist'}:${m[2]}`;
    // itunes.apple.com is the legacy form: MusicBrainz takes the music.apple.com link beside it, so it is its own key
    if (/^(music|itunes|geo\.music)\.apple\.com$/.test(h) && (m = p.match(/\/(artist|label)\/(?:[^/]*\/)?(?:id)?(\d+)\/?$/))) return `${h === 'itunes.apple.com' ? 'itunes' : 'apple'}:${m[1]}:${m[2]}`;
    if (/(^|\.)deezer\.com$/.test(h) && (m = p.match(/\/(artist|label)\/(\d+)\/?$/))) return `deezer:${m[1]}:${m[2]}`;
    return null;
  }
  // A link already on the entity (not one Falcon seeded) that is the same platform page as
  // `url` in another form; its href, or null
  function equivalentExistingUrl(doc, url) {
    const key = platformPageKey(url);
    if (!key || !doc) return null;
    for (const tr of doc.querySelectorAll('tr.external-link-item')) {
      const href = tr.querySelector('a[href]')?.getAttribute('href') || '';
      if (href && href !== url && !isOurs(tr) && platformPageKey(href) === key) return href;
    }
    return null;
  }
  async function fillAndSubmit(iframe, item, opts) {
    const skipSubmit = !!(opts && opts.skipSubmit);
    const tag = (opts && opts.tag) || '[w?]';
    const baseline = (opts && opts.baseline) || snapshotExistingUrls(frameDoc(iframe));
    const results = [];
    dbg(tag, `fillAndSubmit start — ${item.urls.length} url(s), skipSubmit=${skipSubmit}, ${baseline.length} pre-existing link(s) to preserve`);
    const tFillStart = Date.now();
    // workerLoop navigates straight to buildSeedEditUrl(item) — MB's own seed-url
    // params (the same ones Harmony uses) pre-fill the FIRST occurrence of each
    // distinct url as the page renders, no typing needed at all (majkinetor,
    // #467: "why you didn't use URL params... it should basically be instant").
    // MB collapses a REPEAT occurrence of the identical url text into that same
    // one row, though, so a dual-relationship-type group (the same url twice
    // with two different linkTypeIds) still needs its second occurrence added
    // by hand via "Add another relationship" — occurrence-tracked below.
    const seen = new Map();
    for (const { url, linkTypeId } of item.urls) {
      const occurrence = seen.get(url) || 0;
      seen.set(url, occurrence + 1);
      try {
        const doc0 = frameDoc(iframe);
        // #671: the same page is already on the entity under another locale or form — adding
        // this one would only duplicate it, so take back what was seeded for it
        const same = occurrence === 0 ? equivalentExistingUrl(doc0, url) : null;
        if (same) {
          const { resolved: sr, unresolved: su } = findRowsForUrl(doc0, url);
          [sr, ...su].filter(Boolean).forEach(removeIfOurs);
          await wait(150);
          dbg(tag, `url[0] ${url} — the same page is already on the entity as ${same}; not added`);
          results.push({ url, ok: false, present: true, error: `already on MusicBrainz as ${same}` });
          continue;
        }
        const existingRow = findRowForUrl(doc0, url);
        dbg(tag, `url[${occurrence}] ${url} (type=${linkTypeId || 'auto'}) — preexisting row: ${existingRow ? (existingRow.querySelector('a[href]') ? 'resolved' : 'unresolved-input') : 'none'}`);
        if (existingRow && occurrence > 0) {
          // Normal (seeded) path: buildSeedEditUrl gave this url+type its own
          // slot, so MB has already rendered the second type and there is
          // nothing to do. Only a non-seeded caller (fillAndSubmit driven
          // directly, as the tests do) still needs the click-and-poke fallback.
          if (linkTypeId && hasTypeForUrl(doc0, url, linkTypeId)) {
            dbg(tag, `  repeat occurrence -> type ${linkTypeId} already seeded by MB, nothing to do`);
            results.push({ url, ok: true });
            continue;
          }
          const added = await addSecondRelationshipType(iframe, existingRow, linkTypeId);
          dbg(tag, `  repeat occurrence -> addSecondRelationshipType = ${added}`);
          results.push({ url, ok: added, error: added ? undefined : (linkTypeId ? 'could not add a second relationship type — this url is already present' : 'this url is already present') });
          continue;
        }
        if (existingRow) {
          // First occurrence, row(s) already present — seeded by us, or
          // genuinely already on the entity before Falcon touched it, or BOTH
          // (in which case MB keeps the pre-existing resolved row and adds our
          // seeded copy as a separate unresolved one).
          const { resolved, unresolved } = findRowsForUrl(doc0, url);
          dbg(tag, `  rows: resolved=${!!resolved} unresolved=${unresolved.length}`);
          if (resolved && unresolved.length) {
            // the url was already on this entity — our seeded duplicate is just
            // dead weight whose blank select would block the whole submit.
            unresolved.forEach(removeIfOurs);
            await wait(150);
            dbg(tag, `  already on entity -> dropped ${unresolved.length} seeded duplicate row(s)`);
            results.push({ url, ok: false, present: true, error: 'this url is already present on the entity' });
            continue;
          }
          const target = resolved || unresolved[0] || existingRow;
          // applying a known linkTypeId also RESOLVES a row MB left unclassified;
          // without one, checkRowUsable decides whether the row is committable
          // as-is and removes+reports it when it isn't, so one bad row can't
          // silently disable submit for the entire group.
          // Only type a row WE added. Re-typing a PRE-EXISTING relationship
          // would rewrite curated data — caught live: a re-run was staging a
          // rel-edit that changed an existing qobuz 'license' relationship to
          // the type Harmony suggested. Falcon adds links; it doesn't
          // reinterpret ones an editor already classified.
          if (linkTypeId && isOurs(target)) {
            const set = await setRowLinkType(iframe, target, linkTypeId);
            dbg(tag, `  setRowLinkType(${linkTypeId}) = ${set}`);
          } else if (linkTypeId) {
            dbg(tag, `  leaving type alone — this relationship already existed before Falcon touched it`);
          }
          const reason = checkRowUsable(doc0, target, linkTypeId);
          dbg(tag, `  checkRowUsable -> ${reason ? 'REJECT: ' + reason : 'ok'}`);
          if (reason) { results.push({ url, ok: false, error: reason }); continue; }
          results.push({ url, ok: true });
          continue;
        }
        // not pre-filled at all — type it, which runs MB's own url classifier.
        dbg(tag, '  not seeded — falling back to typing it');
        const input = await waitFor(() => frameDoc(iframe) && findAddLinkInput(frameDoc(iframe)), 12000);
        if (!input) { dbg(tag, '  no "Add another link" input appeared within 12s'); results.push({ url, ok: false, error: 'no "Add another link" input ever appeared' }); continue; }
        const w2 = frameWin(iframe);
        const setVal = Object.getOwnPropertyDescriptor(w2.HTMLInputElement.prototype, 'value').set;
        input.focus();
        setVal.call(input, url);
        input.dispatchEvent(new w2.Event('input', { bubbles: true }));
        input.dispatchEvent(new w2.Event('change', { bubbles: true }));
        input.dispatchEvent(new w2.KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true }));
        input.dispatchEvent(new w2.KeyboardEvent('keyup', { key: 'Enter', code: 'Enter', bubbles: true }));
        input.blur();
        const row = await waitFor(() => {
          const dd = frameDoc(iframe); if (!dd) return null;
          const r = [...dd.querySelectorAll('tr.external-link-item')].find(tr => sameLink(rowHref(tr), url));
          return r || null;
        }, 8000);
        if (!row) {
          const mbError = findFieldError(frameDoc(iframe));
          dbg(tag, `  typed row never appeared within 8s — MB said: ${mbError || '(nothing)'}`);
          results.push({ url, ok: false, error: mbError || 'URL row never appeared after Enter (MB gave no specific reason)' });
          continue;
        }
        if (linkTypeId) await setRowLinkType(iframe, row, linkTypeId);
        const reason = checkRowUsable(frameDoc(iframe), row, linkTypeId);
        dbg(tag, `  typed ok, checkRowUsable -> ${reason ? 'REJECT: ' + reason : 'ok'}`);
        if (reason) { results.push({ url, ok: false, error: reason }); continue; }
        results.push({ url, ok: true });
      } catch (e) { dbg(tag, `  threw: ${e.message || e}`); results.push({ url, ok: false, error: e.message || String(e) }); }
    }
    // any type select still blank at this point would silently disable submit
    // for the whole form — drop those rows and demote the urls they belonged to
    // (see sweepBlankTypeRows) so the rest of the group can still commit.
    const swept = sweepBlankTypeRows(frameDoc(iframe));
    if (swept.length) {
      await wait(200);
      dbg(tag, `blank-select sweep removed ${swept.length} row(s): ${JSON.stringify(swept)}`);
      swept.forEach(sweptUrl => {
        const hit = results.find(r => r.ok && (sweptUrl === null || sameLink(sweptUrl, r.url)));
        // #671: MusicBrainz offers a blank second type only on a url the entity already has
        // (the seed folded into its existing row), so this one is there already: nothing to do
        if (hit) { hit.ok = false; hit.present = true; hit.error = 'this url is already present on the entity'; }
      });
    }
    dbg(tag, `per-url outcome: ${JSON.stringify(results.map(r => ({ u: r.url.slice(-40), ok: r.ok, e: r.error })))}`);
    // #474: a recording queued with a comment/isrc (with or without urls) has
    // something to submit even when no url in this group committed — MB's
    // comment field and its ISRC list are plain fields with no .rel-add-style
    // "this changed" marker at all (checked MB's own source: comment is a bare
    // <input>, ISRC is a React FormRowTextList whose rows look identical
    // whether seeded or pre-existing), so there's no reliable way to tell
    // "genuinely new" from "already there" without an extra fetch per item.
    // Trusting the sender here matches majkinetor's own scoping for this
    // feature ("sender is responsible for filling it") — Falcon doesn't try
    // to be clever about it, same as it doesn't verify a url is really new
    // before offering to add it.
    // #495 (majkinetor, live: a release item whose url got rejected still
    // attempted to submit — "worker now has to set links for the submit
    // button to appear" turned out to be the actual signal: MB's release
    // editor gets stuck showing fabricated new-release validation errors
    // specifically when asked to submit a form with NOTHING genuinely
    // changed on it). `comment`/`isrcs` are only ever seeded into the form
    // for entityType 'recording' (see buildSeedEditUrl) — a release item's
    // `comment` means its cover-art image comment (#494), never submitted
    // here at all, so it must not count as "something to submit" for THIS
    // form.
    // A release's disambiguation is the one field that is not already in the
    // page by the time we get here (it can't be seeded), so type it now —
    // before the has-anything-changed checks below, which must see it.
    // #1225: release fields that already read what was asked: up to date, like a url already there (#671)
    let fieldsHeld = 0;
    let releaseCommentSet = false;
    if (item.entityType === 'release' && (item.disambiguation || '').trim()) {
      const r = await setReleaseComment(iframe, item.disambiguation.trim());
      releaseCommentSet = !!r.ok;
      if (r.ok && r.unchanged) fieldsHeld++;
      if (r.ok && r.unchanged) dbg(tag, `disambiguation already reads ${JSON.stringify(r.before)} — nothing to change`);
      else if (r.ok) dbg(tag, `disambiguation typed into the release editor: ${JSON.stringify(r.before)} → ${JSON.stringify(r.after)}${r.staged != null ? ` (MB staged ${r.staged} edit(s))` : ''}`);
      else dbg(tag, `DISAMBIGUATION NOT SET — ${r.why}`);
      if (!r.ok) results.push({ url: '(disambiguation)', ok: false, error: r.why });
      // "already reads that" is not a change; let the no-op path below catch it
      // rather than submitting a form MB will reject as changing nothing.
      if (r.unchanged) releaseCommentSet = false;
    }
    // #571: a release rename is in the same boat as its disambiguation — the KO
    // editor ignores the seed, so it has to be typed in here, before the
    // has-anything-changed checks below can see it.
    let releaseNameSet = false;
    if (item.entityType === 'release' && (item.rename || '').trim()) {
      const r = await setReleaseName(iframe, item.rename.trim());
      releaseNameSet = !!r.ok;
      if (r.ok && r.unchanged) fieldsHeld++;
      if (r.ok && r.unchanged) dbg(tag, `name already reads ${JSON.stringify(r.before)} — nothing to change`);
      else if (r.ok) dbg(tag, `name typed into the release editor: ${JSON.stringify(r.before)} → ${JSON.stringify(r.after)}${r.staged != null ? ` (MB staged ${r.staged} edit(s))` : ''}`);
      else dbg(tag, `NAME NOT SET — ${r.why}`);
      if (!r.ok) results.push({ url: '(name)', ok: false, error: r.why });
      if (r.unchanged) releaseNameSet = false;
    }
    // #713: the barcode, the same way: typed in here, where the KO editor keeps it
    let releaseBarcodeSet = false;
    if (item.entityType === 'release' && item.barcode) {
      const r = await setReleaseBarcode(iframe, item.barcode);
      releaseBarcodeSet = !!r.ok && !r.unchanged;
      if (r.ok && r.unchanged) fieldsHeld++;
      if (r.ok && r.unchanged) dbg(tag, `barcode already reads ${r.before === 'none' ? '"no barcode"' : r.before} — nothing to change`);
      else if (r.ok && r.after === 'none') log('info', `${tag} "This release does not have a barcode" ticked in the release editor${r.staged != null ? ` (MB staged ${r.staged} edit(s))` : ''}`);
      else if (r.ok) log('info', `${tag} barcode typed into the release editor: ${r.before || '(none)'} → ${r.after}${r.staged != null ? ` (MB staged ${r.staged} edit(s))` : ''}`);
      else log('warn', `${tag} BARCODE NOT SET — ${r.why}`);
      if (!r.ok) results.push({ url: '(barcode)', ok: false, error: r.why });
    }
    // #727: catalog numbers, into the release's own label rows
    let releaseCatnosSet = false;
    if (item.entityType === 'release' && (item.labels || []).length) {
      const r = await setReleaseCatnos(iframe, item.labels);
      releaseCatnosSet = r.set > 0;
      if (r.set) log('info', `${tag} ${r.set} label(s) or catalog number(s) filled in the release editor: ${item.labels.map(l => `${l.add ? '+' : ''}${l.name || l.mbid} ${l.catno}`).join(', ')}${r.staged != null ? ` (MB staged ${r.staged} edit(s))` : ''}`);
      fieldsHeld += r.unchanged || 0;
      if (r.unchanged) dbg(tag, `${r.unchanged} catalog number(s) already there — nothing to change`);
      r.failed.forEach(why => { log('warn', `${tag} CATALOG NUMBER NOT SET — ${why}`); results.push({ url: '(catalog number)', ok: false, error: why }); });
    }
    // #783: a recording's length: seeded, but MusicBrainz takes it only for a recording without tracks (otherwise its
    // form has no length field, and the seed is dropped)
    let recordingLengthSet = false;
    if (item.entityType === 'recording' && item.length) {
      const inp = frameDoc(iframe)?.querySelector('input[name="edit-recording.length"]');
      const why = !inp || inp.disabled ? 'MusicBrainz takes this recording\'s length from its tracks: its form has no length to set' :lenMs(inp.value) == null || Math.abs(lenMs(inp.value) - item.length) >= 1000 ? `the length field reads ${JSON.stringify(inp.value)}, not ${lenText(item.length)}` : '';
      recordingLengthSet = !why;
      if (why) { log('warn', `${tag} LENGTH NOT SET — ${why}`); results.push({ url: '(length)', ok: false, error: why }); }
      else dbg(tag, `length seeded: ${inp.value}`);
    }
    // #783: a release event, for a release that has none, and the track changes
    let releaseEventSet = false;
    if (item.entityType === 'release' && item.event) {
      const r = await setReleaseEvent(iframe, item.event);
      releaseEventSet = !!r.ok;
      if (r.ok) log('info', `${tag} release event entered in the release editor: ${eventText(item.event)}${item.event.country && !r.country ? ` (country ${item.event.country} left empty: Falcon knows no area for it)` : ''}${r.staged != null ? ` (MB staged ${r.staged} edit(s))` : ''}`);
      else { log('warn', `${tag} RELEASE EVENT NOT SET — ${r.why}`); results.push({ url: '(release event)', ok: false, error: r.why }); }
    }
    let trackChangesSet = false;
    if (item.entityType === 'release' && (item.tracks || []).length) {
      const r = await setTracks(iframe, item.tracks);
      trackChangesSet = r.set > 0;
      if (r.set) log('info', `${tag} ${r.set} track title(s) and length(s) entered in the release editor${r.staged != null ? ` (MB staged ${r.staged} edit(s))` : ''}`);
      fieldsHeld += r.unchanged || 0;
      if (r.unchanged) dbg(tag, `${r.unchanged} track title(s) and length(s) already there — nothing to change`);
      r.failed.forEach(why => { log('warn', `${tag} TRACK NOT CHANGED — ${why}`); results.push({ url: '(track)', ok: false, error: why }); });
    }
    const hasFieldChange = !!(
      (COMMENT_SEEDS.has(item.entityType) && item.disambiguation)
      || releaseCommentSet
      || (NAME_SEEDS.has(item.entityType) && item.rename)
      || releaseNameSet
      || releaseBarcodeSet
      || releaseCatnosSet
      || releaseEventSet
      || trackChangesSet
      || (item.entityType === 'recording' && item.isrcs && item.isrcs.length)
      || (item.entityType === 'recording' && item.video)
      || recordingLengthSet
    );
    // #671: every url already on the entity — the state asked for holds, nothing to submit
    if (!hasFieldChange && (results.length || fieldsHeld) && results.every(r => r.present)) { dbg(tag, `NOT SUBMITTING — everything asked for is already on the entity (${results.length} url(s), ${fieldsHeld} field(s))`); return { committed: false, results, noop: true, held: fieldsHeld, fillMs: Date.now() - tFillStart }; }
    if (!results.some(r => r.ok) && !hasFieldChange) { dbg(tag, 'NOT SUBMITTING — no url in this group ended up committable, and no disambiguation/isrc queued'); return { committed: false, results, fillMs: Date.now() - tFillStart }; }
    // #467 (majkinetor, "still fails if not shown" — actually nothing to do with
    // visibility): when every url is ALREADY on the entity with the right type,
    // nothing changed and MB has no edit to create. It leaves "Enter edit"
    // enabled regardless, so clicking it silently does nothing and Falcon sat
    // out the full 50s before reporting "never redirected" — on a batch that was
    // in fact already up to date. MB marks pending changes on the rows
    // themselves, so ask it directly rather than submitting into the void.
    // Verified live on his exact failing recording: 0 markers, submit enabled,
    // click does nothing.
    // ⚠ Falcon only ever ADDS links. A staged removal means something went
    // wrong on our side (see isOurs/removeIfOurs) and submitting would destroy
    // existing data, so refuse outright rather than risk it — a failed item is
    // recoverable, a deleted relationship is not.
    // Two independent checks, because this is the one failure mode that
    // destroys data rather than merely failing:
    //   1. MB's own marker for a staged removal.
    //   2. Structural — did any link that existed before we started disappear?
    //      Survives MB renaming its CSS classes, which check 1 would not.
    const doomed = (frameDoc(iframe)?.querySelectorAll('.rel-remove') || []).length;
    const nowUrls = new Set(snapshotExistingUrls(frameDoc(iframe)));
    const vanished = baseline.filter(u => !nowUrls.has(u));
    if (doomed || vanished.length) {
      const why = doomed
        ? `${doomed} relationship removal(s) staged`
        : `${vanished.length} pre-existing link(s) vanished from the form: ${vanished.slice(0, 3).join(', ')}`;
      dbg(tag, `REFUSING TO SUBMIT — ${why}. Falcon only ever adds links, so this form is not safe to commit.`);
      return {
        committed: false,
        results: results.map(r => r.ok ? { ...r, ok: false, error: `not submitted — ${why}; Falcon never removes links, so it refused to commit this form` } : r),
        fillMs: Date.now() - tFillStart,
      };
    }
    const pending = (frameDoc(iframe)?.querySelectorAll('.rel-add, .rel-edit') || []).length;
    if (!pending && !hasFieldChange) {
      dbg(tag, 'NOT SUBMITTING — MB shows no pending change; every url is already on the entity with this type');
      return { committed: false, results, noop: true, fillMs: Date.now() - tFillStart };
    }
    dbg(tag, `${pending} pending relationship change(s) staged` + (hasFieldChange ? ' + disambiguation/isrc queued' : ''));
    const d2 = frameDoc(iframe), w2 = frameWin(iframe);
    const noteSet = setEditNote(d2, w2, editNoteText(results));
    dbg(tag, `edit note set = ${noteSet}`);
    // #495: unlike artist/label/recording's single-purpose edit page, the
    // release editor is tabbed (Release information / Tracklist / Recordings
    // / Edit note) and keeps its own "Enter edit" button (#enter-edit) inside
    // the Edit note tab panel, display:none until that tab is genuinely
    // activated — verified live: a bare .click() doesn't trigger jQuery UI's
    // tab handler, but dispatching a real MouseEvent on the tab's own <a
    // href="#edit-note"> does. Filling the External Links section above
    // happens on the default-active Information tab regardless, so this only
    // needs to run once, right before we go looking for the submit button.
    if (item.entityType === 'release') activateReleaseEditNoteTab(d2);
    await wait(150);
    // manual-review path (openInTab, #467): fill the form and stop here — a human
    // reviews and clicks "Enter edit" themselves, exactly like a Harmony tab.
    if (skipSubmit) return { committed: false, results, manual: true, fillMs: Date.now() - tFillStart };
    const btn = findSubmitButton(frameDoc(iframe));
    if (!btn) { dbg(tag, 'NOT SUBMITTING — no submit button found on the page'); throw new Error('no submit button found'); }
    if (btn.disabled) {
      const reason = findFieldError(frameDoc(iframe));
      const blanks = [...(frameDoc(iframe)?.querySelectorAll('select.link-type') || [])].filter(s => !s.value).length;
      dbg(tag, `NOT SUBMITTING — submit disabled; page errors: ${reason || '(none)'}; still-blank type selects: ${blanks}`);
      // #495 (majkinetor, live on both test.musicbrainz.org and production): a
      // known MusicBrainz client bug — the release editor's own validation
      // can report "a release title is required" etc. on an EXISTING release
      // that plainly has one (checked live: window.MB.releaseEditor's actual
      // data model has the real title/tracklist at the same moment the
      // validator claims none of it exists — a genuine MB-side state
      // disconnect, not bad data). Not something Falcon can route around
      // reliably (no interaction reproducibly clears it), so just name it
      // plainly instead of leaving a wall of "add a medium"/"track titles
      // required" text that reads like this release is actually broken.
      const knownBug = item.entityType === 'release' && /a release title is required/i.test(reason || '');
      const note = knownBug ? ' (this looks like a known MusicBrainz client bug on an otherwise-fine release, not bad data — retry, or use ⇗ to finish it by hand)' : '';
      throw new Error((reason ? `submit button disabled — ${reason}` : 'submit button disabled (form invalid?)') + note);
    }
    // #467 (majkinetor): "One didn't pass, there was nothing in worker that was
    // regarded as error and Enter button was enabled, with all links and types
    // set." A valid form with an enabled button that still never submits points
    // at the CLICK, not validation — and MB's editor is React: setting the edit
    // note just above re-renders, which can DETACH the button node found
    // earlier. Clicking a detached node silently does nothing, and the only
    // symptom is the 25s "never redirected" timeout on a form that looks
    // perfectly fine. So: re-query the button immediately before every click,
    // never reuse a stale reference, and if the page hasn't moved shortly after
    // a click, re-query and try again (falling back to submitting the form
    // directly) rather than waiting out the whole timeout on one lost click.
    // ⚠ Retry timing is load-bearing. A real submit on a busy MB routinely takes
    // 2-7s (measured on majkinetor's own runs: 2366 / 2390 / 3872 / 6392 /
    // 6557ms). An earlier version gave the FIRST attempt only a 4s window and
    // then clicked again — which fired a second submit while the first was
    // still in flight, and double-submitting this form leaves it wedged on
    // /edit. That made things strictly worse: entire batches of 3 failed
    // together, every time, until the queue thinned out. So the first click now
    // gets the FULL patient wait, exactly as it did before retries existed;
    // re-clicking only happens after the page has demonstrably gone nowhere for
    // that whole time, when nothing can still be in flight to disturb.
    const tSubmit = Date.now();
    const fillMs = tSubmit - tFillStart;
    const MAX_CLICKS = 2;
    const pageLeft = () => {
      const w = frameWin(iframe); if (!w) return null;
      try { return /\/edit(?:[?#]|$)/.test(w.location.pathname) ? null : true; } catch (e) { return null; }
    };
    // #514 (majkinetor): a field-change edit (ISRC/disambiguation) that
    // exactly matches what's already stored gets rejected server-side with
    // a "does not make any changes" banner — MB re-renders /edit itself
    // rather than redirecting away, so plain pageLeft() polling would sit
    // through the full 25s timeout waiting for a navigation that was never
    // coming, then get classified as a hard failure. Poll for the banner
    // too, so this resolves as fast as the redirect case does.
    const noChangesShown = () => {
      const d = frameDoc(iframe); if (!d) return null;
      try { return findNoChangesWarning(d) ? true : null; } catch (e) { return null; }
    };
    let left = null, noChanges = false;
    for (let attempt = 1; attempt <= MAX_CLICKS && !left && !noChanges; attempt++) {
      const doc = frameDoc(iframe);
      const fresh = findSubmitButton(doc);
      if (!fresh) { dbg(tag, `submit attempt ${attempt}: button vanished from the page`); break; }
      if (fresh.disabled) { dbg(tag, `submit attempt ${attempt}: button went disabled — ${findFieldError(doc) || '(no message)'}`); break; }
      dbg(tag, `submit attempt ${attempt}: clicking${fresh !== btn ? ' (button node was replaced since it was first found)' : ''}`);
      let saved = null;
      try { saved = logFrameNav(iframe, frameWin(iframe).location.href, 'POST', 'Page/Save'); } catch (e) {}
      fresh.click();
      await waitFor(() => pageLeft() || noChangesShown(), 25000);
      left = pageLeft();
      noChanges = !left && !!noChangesShown();
      // MusicBrainz answered the save: the frame is on the entity's page now, or on the edit page again
      // with its "no changes" banner. The log's row ends here and not on the frame's next load, which never
      // comes when the worker's next item replaces the frame before that page finishes ("page left" for a save that landed)
      if ((left || noChanges) && saved) saved(200);
      if (!left && !noChanges) dbg(tag, `submit attempt ${attempt}: page still on /edit after 25s`);
    }
    if (noChanges) {
      dbg(tag, `MB says this submit changes nothing — treating as already up to date, not a failure`);
      return { committed: false, results, noop: true, fillMs, submitMs: Date.now() - tSubmit };
    }
    if (!left) {
      let where = '(unreadable)', pageErrs = '(unreadable)', btnState = '(unreadable)';
      try {
        const w = frameWin(iframe), d = frameDoc(iframe);
        where = w.location.href;
        pageErrs = findFieldError(d) || '(none)';
        const b = findSubmitButton(d);
        btnState = b ? `found, disabled=${b.disabled}` : 'gone';
      } catch (e) {}
      dbg(tag, `SUBMIT DID NOT LAND — ${Date.now() - tSubmit}ms, ${MAX_CLICKS} attempt(s); button: ${btnState}; MB errors: ${pageErrs}; frame url: ${where}`);
      throw new Error(`never redirected off /edit after submit${pageErrs && pageErrs !== '(none)' ? ' — MB says: ' + pageErrs : ''}`);
    }
    dbg(tag, `submit landed in ${Date.now() - tSubmit}ms`);
    try { localStorage.setItem('mbLastWrite', String(Date.now())); } catch (e) {}   // #938: tell other scripts an edit just went in
    return { committed: true, results, fillMs, submitMs: Date.now() - tSubmit };
  }

  // never hand out a queued item for an entity that's ALREADY being worked on by
  // another iframe — closes the race a later-added item for the same mbid would
  // otherwise open (grouping at add-time only covers items still queued at that
  // moment; this covers the rest).
  function nextQueued() {
    const activeKeys = new Set(queue.filter(i => i.status === 'active').map(i => i.entityType + ':' + i.mbid));
    // #497: a toggled-off type's queued items sit out this run entirely —
    // still in the queue, just never handed to a worker while off.
    return queue.find(i => i.status === 'queued' && !_disabledTypes.has(i.entityType) && !activeKeys.has(i.entityType + ':' + i.mbid));
  }
  // #730: MusicBrainz's special-purpose entities — Various Artists, [anonymous], [data], [dialogue],
  // [no artist], [traditional], [unknown] and the label [no label]. Since MBS-14146 (musicbrainz-server
  // #3626) a regular editor can't edit any of them: the edit page never loads. The list is MusicBrainz's
  // own, root/static/scripts/common/constants.js (SPECIAL_ARTIST_GIDS, NOLABEL_GID).
  const SPECIAL_PURPOSE = new Set([
    '89ad4ac3-39f7-470e-963a-56509c546377', 'f731ccc4-e22a-43af-a747-64213329e088', '33cf029c-63b0-41a0-9855-be2a3665fb3b',
    '314e1c25-dde7-4e4d-b2f4-0a7b9f7c56dc', 'eec63d3c-3b81-4ad4-b1e4-7c147d4d2b61', '9be7f096-97ec-4615-8957-8d40b5dcbc41',
    '125ec42a-7229-4250-afc5-e057484327fe', '157afde4-4bf5-4039-8ad2-5a15acc85176',
  ]);
  const isSpecialPurpose = (type, mbid) => (type === 'artist' || type === 'label') && SPECIAL_PURPOSE.has(String(mbid || '').toLowerCase());
  function editUrl(item) { return `${MB_ORIGIN}/${entityUrlSegment(item.entityType)}/${item.mbid}/edit`; }
  // Same seed-url format Harmony itself uses (parseHarmonySeedUrl above decodes
  // exactly this) — MB's OWN edit-page JS reads these query params and pre-fills
  // the form NATIVELY as it renders, including auto-resolving an ambiguous
  // relationship-type <select> to the seeded linkTypeId. majkinetor, #467: "why
  // you didn't use URL params as usual so MB will set it immediately... it
  // should basically be instant, just like when opened from Harmony" — measured
  // live: ~2-3s (page load only) vs 10+s for typing simulation. One real
  // limitation, also confirmed live: MB collapses a DUPLICATE url TEXT into a
  // single row, so the same url seeded twice with two different linkTypeIds
  // (Harmony's dual-relationship case) only keeps the first — deduped here,
  // rare enough for a manual-review tab that the human can add the second by
  // hand if they need it (they're already there reviewing).
  // #1042: link types MusicBrainz leaves blank but that have one obvious answer.
  // A Bandcamp track page on a release gets no type from MB (only an album page
  // does), so Falcon gives it the pair MB picks for an album: purchase for
  // download (74) + free streaming (85). Expands an untyped url into both, once.
  const DEFAULT_URL_TYPES = [
    { entity: 'release', re: /^https?:\/\/[^/]+\.bandcamp\.com\/track\//i, types: ['74', '85'] },
  ];
  function applyDefaultLinkTypes(item) {
    const out = [];
    let changed = false;
    for (const u of item.urls || []) {
      const rule = !u.linkTypeId && DEFAULT_URL_TYPES.find(r => r.entity === item.entityType && r.re.test(u.url));
      if (!rule) { out.push(u); continue; }
      changed = true;
      rule.types.forEach(t => { if (!out.some(x => x.url === u.url && x.linkTypeId === t) && !item.urls.some(x => x.url === u.url && x.linkTypeId === t)) out.push({ url: u.url, linkTypeId: t }); });
      dbg('[types]', `${u.url} — no type given; using ${rule.types.map(linkTypeName).join(' + ')}`);
    }
    if (changed) item.urls = out;
  }
  // A worker's iframe loads the edit page and posts the form: page loads, not fetch
  // calls, so the network log sees them only from here. Each ends on the frame's next load, or when
  // the caller ends it with the function returned (a status)
  function logFrameNav(iframe, url, method, reason) {
    let ok = null, t = 0;
    const done = st => { if (!ok) return; const g = ok; ok = null; clearTimeout(t); iframe.removeEventListener('load', onLoad); g({ status: st }); };
    const onLoad = () => done(200);
    mbnLog(url, { method }, { reason, send: () => new Promise(r => { ok = r; }) }).catch(() => {});
    iframe.addEventListener('load', onLoad);
    t = setTimeout(() => done(0), 60000);
    return done;
  }
  function buildSeedEditUrl(item) {
    applyDefaultLinkTypes(item);
    // ⚠ MB's form prefix uses the URL segment, not Falcon's internal type name:
    // a release group's fields are `edit-release-group.*` (hyphen), NOT
    // `edit-release_group.*`. Verified on the sandbox while doing #533 —
    // seeding the underscore form leaves the field EMPTY, the hyphen form fills
    // it. This was silently breaking every seeded release-group url too (#495),
    // not just the disambiguation this comment was added for.
    const prefix = `edit-${entityUrlSegment(item.entityType)}.`;
    const params = new URLSearchParams();
    // ⚠ Dedupe on url + link type, NOT on url alone. The same url under two
    // different link types is a legitimate pair (a Bandcamp track that is both
    // "stream for free" and "purchase for download"), and MB seeds it natively:
    // two indexed slots with the same text and different link_type_id produce
    // two relationships as the page renders. Collapsing them to one slot here
    // was what forced the old "click MB's Add-another-relationship button and
    // poke the new select" path — and THAT is what froze Firefox for 30-46s at
    // a stretch (#467), because a same-origin iframe shares the parent's main
    // thread, so MB's re-render storm on an already-rendered row blocked the
    // whole tab. Seeded up front, the identical batch runs ~4s/item, no stalls.
    const seen = new Set();
    let idx = 0;
    item.urls.forEach(u => {
      const key = `${u.url} ${u.linkTypeId || ''}`;
      if (seen.has(key)) return;
      seen.add(key);
      params.set(`${prefix}url.${idx}.text`, u.url);
      if (u.linkTypeId) params.set(`${prefix}url.${idx}.link_type_id`, u.linkTypeId);
      idx++;
    });
    // #474: disambiguation + ISRC — recording-only fields, seeded the exact
    // same way as everything else here (checked MB's own Form/Recording.pm:
    // MB's own field is internally called `comment` — Falcon's own field is
    // named `disambiguation` instead, #496, but the wire param name below is
    // MB's, not ours — and `isrcs` is a repeatable field keyed by index, same
    // pattern as url.N above).
    // release is absent from COMMENT_SEEDS on purpose — its KO editor ignores
    // the param (see DISAMBIGUATABLE); setReleaseComment types it in instead.
    if (COMMENT_SEEDS.has(item.entityType) && item.disambiguation) params.set(`${prefix}comment`, item.disambiguation);
    // #571: same story as `comment` above — MB's own wire param is `name`, and
    // release is absent from NAME_SEEDS because its KO editor ignores it
    // (setReleaseName types it in instead).
    if (NAME_SEEDS.has(item.entityType) && item.rename) params.set(`${prefix}name`, item.rename);
    if (item.entityType === 'recording') {
      (item.isrcs || []).forEach((code, i) => params.set(`${prefix}isrcs.${i}.value`, code));
      // #534: MB's Video checkbox — `edit-recording.video=1` ticks it as the
      // page renders, same as every other seeded field (verified on the
      // sandbox). Only ever seeded when asked for: an UNSEEDED video param
      // leaves an already-video recording ticked (also verified), so Falcon's
      // other recording edits can never silently clear the flag.
      if (item.video) params.set(`${prefix}video`, '1');
      // #783: a length, in ms (the form takes m:ss too); MusicBrainz locks it when the recording's tracks give one
      if (item.length) params.set(`${prefix}length`, String(item.length));
    }
    if (item.note) params.set(`${prefix}edit_note`, item.note);
    return `${MB_TARGET}/${entityUrlSegment(item.entityType)}/${item.mbid}/edit?${params.toString()}`;
  }

  // "open in a real tab" (majkinetor, #467): same reason Harmony itself opens a
  // tab per entity — a human can inspect, fix, and commit by hand. Navigates
  // straight to the seed url above rather than opening a blank edit page and
  // simulating typing — MB fills+resolves everything on its own as the page
  // renders, so there's nothing left for Falcon to do once the tab is open.
  // window.open must be the very first thing that runs (no preceding await) or
  // popup blockers treat it as not user-triggered.
  function openInTab(item) {
    // #494: release items have no edit-relationships form to seed — the
    // closest manual fallback is MB's own add-cover-art page (no seeding
    // possible there either, it's a plain upload form).
    // #1042: only when there are no links to seed — a release with links opens its edit page, seeded below.
    if (item.entityType === 'release' && !(item.urls || []).length) {
      const tab = window.open(`${MB_ORIGIN}/release/${item.mbid}/add-cover-art`, '_blank');
      if (!tab) { log('error', `${item.mbid}: popup blocked — allow popups for this site to use "open in tab"`); return; }
      item.status = 'manual'; item.error = ''; renderQueue();
      log('info', `${entityLabel(item)} — opened MusicBrainz's add-cover-art page in a new tab for manual completion`);
      return;
    }
    const seedUrl = buildSeedEditUrl(item);
    const tab = window.open(seedUrl, '_blank');
    if (!tab) { log('error', `${item.mbid}: popup blocked — allow popups for this site to use "open in tab"`); return; }
    item.status = 'manual'; item.error = ''; renderQueue();
    const uniqueUrls = new Set(item.urls.map(u => u.url)).size;
    const dropped = item.urls.length - uniqueUrls;
    const droppedNote = dropped ? ` (${dropped} duplicate-url/second-type entr${dropped === 1 ? 'y' : 'ies'} couldn't be seeded — add by hand if needed)` : '';
    log('info', `${entityLabel(item)} — opened in a new tab, pre-filled instantly via MB's own seed-url params (${item.urls.length} link(s))${droppedNote}`);
  }

  // #467 (majkinetor, production hang): a MB edit form with typed-but-unsubmitted
  // changes registers a STICKY "unsaved changes" flag (addEventListener('beforeunload'))
  // — even removing the offending row afterward doesn't clear it (verified live).
  // Reassigning .src on that SAME iframe then triggers a native "leave site?" confirm
  // dialog, which — being a real modal — freezes the WHOLE TAB until a human dismisses
  // it. That's why every item now gets a genuinely FRESH iframe (see workerLoop) —
  // removing the old element outright, rather than reassigning .src, sidesteps the
  // dialog regardless of whether the previous page was dirty.
  // #467 follow-up (majkinetor: "the UI was unresponsive... full session"): a run
  // with NO failures at all still went unresponsive over several minutes — pointing
  // at leftover background activity (MB's own client JS: polling/retry timers) from
  // EACH earlier document not being fully torn down by a plain .src reassignment,
  // compounding across a long session. Always creating a fresh iframe per item (see
  // workerLoop) is the fix for that — a run no longer reassigns .src on one iframe
  // across many sequential items, so nothing compounds. A single RETIRED card's one
  // remaining iframe is bounded (that card processes nothing further), so — per
  // majkinetor: "I want to have worker visible there, in its active state" — it's
  // kept alive and inspectable rather than discarded. The error also gets its own
  // banner right in the card (not just a hover tooltip), so it's visible once zoomed.
  function retireCard(card, reason) {
    card.dataset.retired = '1';
    card.style.opacity = '.55';
    const lbl = card.querySelector('.falcon-worker-lbl');
    if (lbl) lbl.textContent = (lbl.textContent || '') + ' — stopped';
    card.dataset.tip = 'This worker hit a problem and was retired\nIt stays here so you can look at it.' + (reason ? '\n⚠ ' + reason : '');
    const banner = card.querySelector('.falcon-worker-errbanner');
    if (banner && reason) { banner.textContent = reason; banner.style.display = 'block'; }
  }
  function spawnWorkerCard() {
    const strip = document.getElementById('falcon-workers'); if (!strip) return null;
    const idx = workerCards.length;
    const card = document.createElement('div');
    card.className = 'falcon-worker-card';
    card.dataset.idle = '1';
    card.style.cssText = `border:1px solid var(--mbu-border);border-radius:4px;overflow:hidden;display:flex;flex-direction:column;flex:0 0 auto;width:${cfg.workerSize}px;height:${Math.round(cfg.workerSize * 0.8)}px;`;
    card.innerHTML = `
      <div style="display:flex;align-items:center;gap:4px;padding:3px 6px;background:var(--mbu-bg-raised);color:var(--mbu-text);border-bottom:1px solid var(--mbu-border);font-size:10px">
        <span class="falcon-worker-lbl" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--mbu-text-dim)">idle</span>
        <button type="button" class="falcon-worker-zoom" data-tip="Maximize this worker" style="border:none;background:none;cursor:pointer;font-size:12px;padding:0 2px">⛶</button>
      </div>
      <div class="falcon-worker-errbanner" style="display:none;padding:4px 6px;background:var(--mbu-error-bg);color:var(--mbu-error);font-size:10px;white-space:pre-wrap;border-bottom:1px solid var(--mbu-error)"></div>
      <div class="falcon-worker-body" style="flex:1;position:relative;"></div>`;
    card.querySelector('.falcon-worker-zoom').onclick = () => { _zoomedWorker = _zoomedWorker === idx ? null : idx; renderWorkerLayout(); };
    strip.appendChild(card);
    workerCards.push(card);
    renderWorkerLayout();
    return card;
  }
  // MB's own pages aren't responsive down to a worker card's small width — loaded
  // at 260px wide, real content renders far outside that narrow viewport and
  // never becomes visible at all, showing as a blank white box (majkinetor,
  // #467, confirmed live: DOM had real, visible content, it was just laid out
  // off-screen). Fix: render the iframe at MB's normal desktop width, then
  // CSS-scale the whole thing down to exactly fill the card — MB always lays
  // out the page the way it was actually designed to, and the card just shows a
  // shrunk, still-legible thumbnail of it.
  const IFRAME_NATIVE_W = 980;
  // low-level: given a target visible area (w x h), render the iframe at MB's
  // natural desktop width and CSS-scale it down/up to exactly fill that area.
  // Shared by worker cards AND the item popup (which reparents a card's LIVE
  // iframe into itself, majkinetor: "I want to have worker visible there, in
  // its active state" — a fresh reload would lose the exact failure state).
  function sizeIframeFor(iframe, w, h) {
    if (!iframe || !w || h <= 0) return;
    const scale = w / IFRAME_NATIVE_W;
    iframe.style.width = IFRAME_NATIVE_W + 'px';
    iframe.style.height = Math.round(h / scale) + 'px';
    iframe.style.transform = `scale(${scale})`;
  }
  function applyIframeScale(card) {
    const body = card.querySelector('.falcon-worker-body');
    const iframe = body?.querySelector('iframe');
    if (!body || !iframe) return;
    // body.clientHeight is unreliable here — observed reading 0 even once the
    // card itself was fully laid out (flex:1 child of a column flex container
    // whose own height came from a plain inline style; some engines don't
    // settle its cross-size on the first pass). card's OWN clientWidth/Height
    // are solid, so derive the body's actual area from those instead of
    // trusting the (buggy) computed height on the flex child itself.
    const header = card.children[0];
    const banner = card.querySelector('.falcon-worker-errbanner');
    const bannerH = (banner && getComputedStyle(banner).display !== 'none') ? banner.clientHeight : 0;
    const w = card.clientWidth;
    const h = card.clientHeight - (header ? header.clientHeight : 0) - bannerH;
    sizeIframeFor(iframe, w, h);
  }
  function newIframeIn(card) {
    const body = card.querySelector('.falcon-worker-body');
    const old = body.querySelector('iframe');
    if (old) old.remove();
    const f = document.createElement('iframe');
    f.className = 'falcon-worker'; f.style.cssText = 'position:absolute;top:0;left:0;border:none;background:var(--mbu-bg);transform-origin:0 0;';
    body.appendChild(f);
    applyIframeScale(card);
    return f;
  }

  // #494: release cover art has no MB edit-relationships form to seed, so it
  // never goes through the iframe/form pipeline — ported from Art Station's
  // proven sign -> upload -> register cover-art API flow
  // (art_station.user.js): GET /ws/js/cover-art-upload/<mbid> reserves an
  // image_id/nonce + an archive.org presigned upload target, POST the file
  // bytes there, then POST the release's own add-cover-art form with that
  // id/nonce (scraped fresh for its CSRF/type_id fields, same as Art
  // Station's getPostForm/copyHidden/typeMapOf).
  //
  // #495: a release item can ALSO carry urls[] now (added through the normal
  // iframe/form path, same as any other type) — two unrelated MB edits on the
  // same entity. `priorLinks` ({status,error}) is passed when that path
  // already ran on this SAME item; omitted entirely for the cover-only case
  // (#494's original shape), so existing callers/tests are unaffected.
  // A registered image mime type from its URL extension — used when
  // blob.type doesn't look trustworthy (see below).
  function mimeFromUrl(url) {
    const ext = (String(url).split(/[?#]/)[0].match(/\.([a-z0-9]+)$/i) || [])[1];
    return { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp' }[(ext || '').toLowerCase()] || null;
  }
  // #496: uploads ONE cover[] entry (sign -> upload -> register). `position`
  // is this entry's 1-based slot within THIS run (entries submit as separate
  // add-cover-art POSTs — MB has no batch-upload endpoint — so each needs its
  // own position; existing gallery art isn't touched either way).
  async function uploadOneCover(item, entry, tag, position) {
    if (!entry.url) throw new Error('no cover image URL yet (still resolving, or none found on this release)');
    // majkinetor (#494 follow-up, live failure — "sign 400", "since we have
    // candidates, maybe we should go with the next one"): try the picked
    // candidate first, then fall through the rest (original scrape order)
    // on any fetch/sign failure, instead of failing the whole item outright
    // over one bad candidate.
    // #719: each URL goes through the maximizer, so a cover typed in or queued from a
    // JSON file is uploaded at its largest too; a candidate's own suggestion is the last
    // resort when its maximised URL stops answering.
    // #1073: the picked image is downloaded a second time here, and one failed request
    // (a 6 MB iTunes 3000×3000 timing out) used to drop to Harmony's first candidate, a
    // 1400px Spotify, while the note still said "the largest". Now the pick gets a
    // second try, the fallbacks go largest first, and a fallback is logged and noted.
    const cands = entry.candidates || [];
    const pickedUrl = entry.url;
    const picked = cands.find(c => c.url === pickedUrl || c.original === pickedUrl) || null;
    const area = c => (c.width || 0) * (c.height || 0);
    const rest = cands.filter(c => c !== picked).sort((a, b) => area(b) - area(a));
    const order = [pickedUrl, pickedUrl, ...(picked ? [picked.url, picked.original] : []), ...rest.flatMap(c => [c.url, c.original])]
      .filter((u, i, arr) => u && (arr.indexOf(u) === i || (i === 1 && u === pickedUrl)));
    let blob, mime, signed, lastErr = null, pickErr = null;
    entry.fallback = null;
    for (const [i, asked] of order.entries()) {
      try {
        const retry = i === 1 && asked === pickedUrl;
        if (retry) log('warn', `${tag} release ${item.mbid} — the picked cover failed (${(lastErr && lastErr.message) || lastErr}), trying it once more`);
        else if (asked !== pickedUrl) log('warn', `${tag} release ${item.mbid} — fetching a fallback cover: ${asked}`);
        else log('info', `${tag} release ${item.mbid} — fetching cover image`);
        const got = await fetchLargestCover(asked);
        const url = got.url;
        blob = got.blob;
        if (got.original) log('info', `${tag} release ${item.mbid} — maximised ${got.original} → ${url}`);
        // GM_xmlhttpRequest doesn't always populate blob.type reliably from
        // the response's real Content-Type (seen live: a 400 from the sign
        // endpoint, which rejects an unrecognized mime_type) — trust it
        // only when it actually looks like an image mime, else sniff from
        // the URL's own extension.
        mime = /^image\//.test(blob.type) ? blob.type : (mimeFromUrl(url) || 'image/jpeg');
        log('info', `${tag} release ${item.mbid} — signing upload (${mime})`);
        const signRes = await mbnFetch(`${MB_ORIGIN}/ws/js/cover-art-upload/${item.mbid}?mime_type=${encodeURIComponent(mime)}`, { credentials: 'same-origin' });
        if (!signRes.ok) throw new Error('sign ' + signRes.status);
        signed = await signRes.json();   // {action, image_id, formdata, nonce}
        const cand = cands.find(c => c.url === asked || c.original === asked);
        if (asked !== pickedUrl) {
          // the pick's own unmaximised copy counts as a fallback too: the note must not claim its size
          entry.fallback = { provider: picked ? picked.provider : '', width: picked && picked.width, height: picked && picked.height, reason: String((pickErr && pickErr.message) || pickErr || 'failed') };
          log('warn', `${tag} release ${item.mbid} — uploading the fallback ${(cand && cand.provider) || asked} instead of the picked ${entry.fallback.provider || pickedUrl} (${entry.fallback.reason})`);
        }
        entry.original = got.original || (cand && cand.original) || '';
        entry.url = url;
        break;
      } catch (e) {
        lastErr = e;
        if (asked === pickedUrl) pickErr = e;
        log('warn', `${tag} release ${item.mbid} — cover ${asked} failed: ${e.message || e}`);
      }
    }
    if (!signed) throw lastErr || new Error('no cover candidate could be fetched/signed');

    // what MusicBrainz is actually about to receive — the edit note quotes this
    // rather than any provider-supplied number
    const actual = { size: blob.size, width: 0, height: 0 };
    try {
      const bmp = await createImageBitmap(blob);
      actual.width = bmp.width; actual.height = bmp.height;
      if (bmp.close) bmp.close();
    } catch (e) { dbg(tag, `release ${item.mbid}: could not measure the fetched image — ${e.message || e}`); }
    log('info', `${tag} release ${item.mbid} — uploading (${(blob.size / 1024).toFixed(0)} KB${actual.width ? `, ${actual.width}×${actual.height}` : ''})`);
    const fd = new FormData();
    Object.entries(signed.formdata).forEach(([k, v]) => fd.append(k, v));
    fd.append('file', blob, 'cover.' + (mime.split('/')[1] || 'jpg'));
    await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', signed.action);
      mbnXhr(xhr, signed.action, 'POST');
      xhr.timeout = 300000;
      xhr.onload = () => (xhr.status >= 200 && xhr.status < 300) ? resolve() : reject(new Error('upload ' + xhr.status));
      xhr.onerror = () => reject(new Error('upload network error'));
      xhr.ontimeout = () => reject(new Error('upload timed out'));
      xhr.send(fd);
    });

    log('info', `${tag} release ${item.mbid} — registering (${entry.type})`);
    const addUrl = `${MB_ORIGIN}/release/${item.mbid}/add-cover-art`;
    const formHtml = await mbnFetch(addUrl, { credentials: 'same-origin' }).then(r => { if (!r.ok) throw new Error('GET add-cover-art ' + r.status); return r.text(); });
    const formDoc = new DOMParser().parseFromString(formHtml, 'text/html');
    const form = [...formDoc.querySelectorAll('form')].find(f => (f.getAttribute('method') || '').toUpperCase() === 'POST');
    if (!form) throw new Error('add-cover-art form not found');
    const p = new URLSearchParams();
    form.querySelectorAll('input[type=hidden]').forEach(h => { if (h.name && !/\.(id|position|nonce|mime_type|comment|type_id)$/.test(h.name)) p.append(h.name, h.value); });
    // #496: match the entry's own `type` (default 'Front') to MB's own
    // type_id checkbox by its visible label — was hardcoded to always find
    // "front" regardless of what the row asked for.
    let typeId = null;
    // #722 by MB's type id (the checkbox's value), as MB translates the labels ("Vorderseite");
    // the label only for a name with no known id, and Front when neither finds it
    const wantType = (entry.type || 'Front').trim().toLowerCase();
    const boxes = [...form.querySelectorAll('input[name="add-cover-art.type_id"]')];
    const byId = id => (id && boxes.some(cb => cb.value === id)) ? id : null;
    typeId = byId(mbpCoverTypeId(wantType));
    if (!typeId) boxes.forEach(cb => { const l = cb.closest('label'); if (l && (l.textContent || '').trim().toLowerCase() === wantType) typeId = cb.value; });
    if (!typeId) typeId = byId(mbpCoverTypeId('Front'));
    p.append('add-cover-art.id', signed.image_id);
    p.append('add-cover-art.position', String(position));
    p.append('add-cover-art.nonce', signed.nonce);
    p.append('add-cover-art.mime_type', mime);
    if (typeId) p.append('add-cover-art.type_id', typeId);
    p.append('add-cover-art.comment', entry.comment || '');
    // Every other Falcon edit carries the "Falcon vX.Y.Z by majkinetor - <help
    // url>" signature (see editNoteText) — cover art gets it too (majkinetor,
    // #494 follow-up: "add falcon edit message as usual"), appended after
    // whatever note the item already carries (e.g. from Harmony) rather than
    // replacing it.
    p.append('add-cover-art.edit_note', coverEditNote(item, entry, actual));
    const addRes = await mbnFetch(addUrl, { method: 'POST', body: p, credentials: 'same-origin' });
    if (!addRes.ok) throw new Error('add-cover-art submit ' + addRes.status);
    try { localStorage.setItem('mbLastWrite', String(Date.now())); } catch (e) {}   // #938: tell other scripts an edit just went in
    log('info', `${tag} release ${item.mbid} — cover art added (${entry.type})`);
  }
  // ── #535 aliases ───────────────────────────────────────────────────────────
  // majkinetor: "It would be good to support at least recording aliases as
  // Picard 3 will probably use them for localization … there is an tab aliases
  // outside of normal edit. Not sure if there is API".
  //
  // There is no write API, but /<entity>/<mbid>/add-alias is a PLAIN
  // server-rendered form (`form.edit-alias`) with no CSRF token — so it can be
  // fetched, filled and POSTed directly, exactly like the add-cover-art form
  // already is. No iframe, no page load, one HTTP round trip per alias, which
  // matters because MB creates ONE EDIT PER ALIAS: "2 translations for all
  // recordings" of a 20-track release is 40 submissions.
  //
  // Field names verified live on the sandbox:
  //   edit-alias.name / .sort_name / .locale / .primary_for_locale / .type_id
  //   edit-alias.period.{begin,end}_date.{year,month,day} / .period.ended
  //   edit-alias.edit_note
  // Accepts the shorthand a hand-written JSON is likely to use: a bare string
  // ("Nazwa"), "name@locale" ("Nazwa@pl"), or the full object. Anything without
  // a name is dropped rather than silently submitted as a blank alias.
  function normalizeAliases(raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    for (const a of raw) {
      if (typeof a === 'string') {
        const m = a.match(/^(.*?)@([a-zA-Z]{2,3}(?:[_-][A-Za-z]{2,4})?)$/);
        const name = (m ? m[1] : a).trim();
        if (name) out.push({ name, locale: m ? m[2].replace('-', '_') : '', type: '', primary: false, sortName: '', begin: '', end: '', ended: false });
        continue;
      }
      if (!a || typeof a !== 'object') continue;
      const name = String(a.name || '').trim();
      if (!name) continue;
      out.push({
        name,
        locale: String(a.locale || '').trim().replace('-', '_'),
        type: a.type == null ? '' : String(a.type).trim(),
        primary: a.primary === true || a.primary_for_locale === true,
        sortName: String(a.sortName || a.sort_name || '').trim(),
        begin: String(a.begin || '').trim(), end: String(a.end || '').trim(), ended: a.ended === true,
      });
    }
    return out;
  }
  const ALIAS_TYPE_IDS = {};   // per entity type, resolved from the form itself
  // The type_id numbering differs per entity (artist has "Legal name", a
  // recording doesn't — majkinetor noted this), so never hardcode it: read the
  // <select> on the form we just fetched and match on the option's TEXT.
  function resolveAliasTypeId(doc, wanted) {
    const sel = doc.querySelector('select[name="edit-alias.type_id"]');
    if (!sel) return { id: null, why: 'this entity has no alias-type list' };
    const opts = [...sel.querySelectorAll('option')].map(o => ({ v: o.value, t: (o.textContent || '').trim() }));
    if (/^\d+$/.test(String(wanted))) {
      return opts.some(o => o.v === String(wanted)) ? { id: String(wanted) } : { id: null, why: `type id ${wanted} is not offered here` };
    }
    const want = String(wanted).trim().toLowerCase();
    const hit = opts.find(o => o.t.toLowerCase() === want) || opts.find(o => o.t.toLowerCase().startsWith(want));
    if (hit) return { id: hit.v };
    return { id: null, why: `unknown alias type ${JSON.stringify(wanted)} — this entity offers: ${opts.filter(o => o.v).map(o => o.t).join(', ')}` };
  }
  function splitDateParts(s) {
    const m = String(s || '').trim().match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?$/);
    return m ? { year: m[1], month: m[2] || '', day: m[3] || '' } : { year: '', month: '', day: '' };
  }
  // One alias → one MB edit. Returns nothing on success, throws with MB's own
  // message on failure.
  async function submitAlias(item, alias, tag) {
    const seg = entityUrlSegment(item.entityType);
    const url = `${MB_ORIGIN}/${seg}/${item.mbid}/add-alias`;
    const html = await mbnFetch(url, { credentials: 'same-origin' }).then(r => { if (!r.ok) throw new Error(`GET add-alias ${r.status}`); return r.text(); });
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const form = doc.querySelector('form.edit-alias');
    if (!form) throw new Error('MusicBrainz did not serve an alias form (are we still logged in?)');

    // start from the form's own defaults so nothing MB expects goes missing
    const p = new URLSearchParams();
    form.querySelectorAll('input, select, textarea').forEach(el => {
      if (!el.name) return;
      if (el.type === 'checkbox' || el.type === 'radio') { if (el.checked) p.set(el.name, el.value || '1'); return; }
      p.set(el.name, el.value || '');
    });
    p.set('edit-alias.name', alias.name);
    // MB pre-fills sort_name with the entity's own name; for a localised alias
    // the sensible default is the alias text itself, not the original title.
    p.set('edit-alias.sort_name', alias.sortName || alias.name);
    p.set('edit-alias.locale', alias.locale || '');
    if (alias.primary && alias.locale) p.set('edit-alias.primary_for_locale', '1'); else p.delete('edit-alias.primary_for_locale');
    if (alias.type) {
      const { id, why } = resolveAliasTypeId(doc, alias.type);
      if (!id) throw new Error(why);
      p.set('edit-alias.type_id', id);
      ALIAS_TYPE_IDS[item.entityType] = ALIAS_TYPE_IDS[item.entityType] || {};
      ALIAS_TYPE_IDS[item.entityType][String(alias.type).toLowerCase()] = id;
      // ⚠ MusicBrainz SILENTLY DISCARDS locale and primary-for-locale on a
      // "Search hint" alias — measured on the sandbox: the same POST stores
      // locale "pl" under type "Artist name" and null under "Search hint".
      // Nothing in the response says so, so without this the queue would show
      // a localised alias that MB stored as locale-less. Say it, and stop
      // sending the fields, so what's submitted matches what gets stored.
      if (/search hint/i.test(String(alias.type)) && (alias.locale || alias.primary)) {
        log('warn', `${entityLabel(item)} — alias "${alias.name}": MusicBrainz ignores locale/primary on a Search hint, so ${JSON.stringify(alias.locale || '')} will not be stored (use a "${item.entityType.replace('_', ' ')} name" alias for a localised title)`);
        p.set('edit-alias.locale', '');
        p.delete('edit-alias.primary_for_locale');
      }
    }
    const b = splitDateParts(alias.begin), e = splitDateParts(alias.end);
    p.set('edit-alias.period.begin_date.year', b.year); p.set('edit-alias.period.begin_date.month', b.month); p.set('edit-alias.period.begin_date.day', b.day);
    p.set('edit-alias.period.end_date.year', e.year); p.set('edit-alias.period.end_date.month', e.month); p.set('edit-alias.period.end_date.day', e.day);
    if (alias.ended) p.set('edit-alias.period.ended', '1'); else p.delete('edit-alias.period.ended');
    p.set('edit-alias.edit_note', withBatchNote([item.note, FALCON_SIGNATURE()].filter(Boolean).join(String.fromCharCode(10, 10))));

    dbg(tag, `alias POST ${seg}/${item.mbid}: ${JSON.stringify({ name: alias.name, locale: alias.locale || '(none)', type: alias.type || '(none)', primary: !!alias.primary })}`);
    const res = await mbnFetch(url, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: p.toString(),
    });
    if (!res.ok) throw new Error(`add-alias submit ${res.status}`);
    // MB redirects to the entity's alias tab on success and re-renders the form
    // with errors on failure — so "did we land back on the form" is the signal.
    const backHtml = await res.text();
    if (!/\/add-alias\b/.test(res.url)) { try { localStorage.setItem('mbLastWrite', String(Date.now())); } catch (e) {} return; }   // #938: tell other scripts an edit just went in
    const errDoc = new DOMParser().parseFromString(backHtml, 'text/html');
    const msg = [...errDoc.querySelectorAll('.error, .errors li, p.error')].map(n => (n.textContent || '').trim()).filter(Boolean)[0];
    throw new Error(msg || 'MusicBrainz rejected the alias without saying why');
  }
  // #535 (majkinetor): "One scary issue is that MB allows total duplicates, so
  // spamming is possible." Confirmed on the sandbox — submitting the identical
  // alias twice creates TWO of them, no error, no warning. Re-running a queue,
  // or importing the same JSON twice, would quietly litter the database.
  //
  // So Falcon checks before every item and refuses to add one MusicBrainz
  // already has. Two aliases are "the same" when the name and locale match and
  // (where a type was asked for) the type matches — MB's own notion of an
  // alias's identity.
  //
  // ⚠ A FAILED lookup must never read as "no aliases yet". That is the bug
  // class that has bitten this repo repeatedly (art_station #530, credit
  // hoarder #531): catch → empty → confident negative. mbThrottle.fetchJson
  // resolves NULL on failure, which is indistinguishable from an entity with
  // no aliases unless it is checked explicitly — so it is, and the aliases are
  // held back rather than risking the duplicates this guard exists to prevent.
  async function fetchExistingAliases(item) {
    const seg = entityUrlSegment(item.entityType);
    const j = await mbThrottle.fetchJson(`${MB_ORIGIN}/ws/2/${seg}/${item.mbid}?inc=aliases&fmt=json`, undefined, true);
    if (!j || !Array.isArray(j.aliases)) return null;    // could not ask — NOT "none"
    return j.aliases;
  }
  const aliasKey = (name, locale, type) => [String(name || '').trim(), String(locale || '').trim().toLowerCase(), String(type || '').trim().toLowerCase()].join('\x00');
  function isDuplicateAlias(alias, existing) {
    const want = String(alias.name || '').trim();
    const wantLocale = String(alias.locale || '').trim().toLowerCase();
    const wantType = String(alias.type || '').trim().toLowerCase();
    return existing.some(e => {
      if (String(e.name || '').trim() !== want) return false;
      if (String(e.locale || '').trim().toLowerCase() !== wantLocale) return false;
      // no type asked for → any type counts as already-there
      return !wantType || String(e.type || '').trim().toLowerCase() === wantType;
    });
  }
  // All of an item's aliases, in order. One failing doesn't stop the rest —
  // same contract as cover[] and urls[].
  async function runAliasItem(item, tag, card) {
    if (card) updateWorkerLabel(card, item, 'aliases');   // no card when driven directly (tests)
    let list = (item.aliases || []).filter(a => a && String(a.name || '').trim());
    const errs = [];
    let ok = 0, dupes = 0;
    // the same alias twice in one payload is a duplicate too, and cheaper to
    // catch here than after MB has created both
    const seenInBatch = new Set();
    list = list.filter(a => {
      const k = aliasKey(a.name, a.locale, a.type);
      if (seenInBatch.has(k)) { dupes++; dbg(tag, `alias "${a.name}" appears twice in this item — submitting it once`); return false; }
      seenInBatch.add(k); return true;
    });
    const existing = list.length ? await fetchExistingAliases(item) : [];
    if (existing === null) {
      const why = 'could not read the existing aliases from MusicBrainz, so these were not submitted (MB allows exact duplicates, and re-running would create them) — Retry failed to try again';
      log('warn', `${tag} ${entityLabel(item)} — ${why}`);
      item.aliasResults = { ok: 0, total: list.length, dupes, errors: list.map(a => `alias "${a.name}": ${why}`) };
      return item.aliasResults;
    }
    const before = list.length;
    list = list.filter(a => {
      if (!isDuplicateAlias(a, existing)) return true;
      dupes++;
      log('info', `${tag} ${entityLabel(item)} — alias "${a.name}"${a.locale ? ` [${a.locale}]` : ''} is already on this entity, skipping (MusicBrainz would happily add a second copy)`);
      return false;
    });
    dbg(tag, `aliases: ${before} requested, ${list.length} new, ${dupes} already present or repeated`);
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      try {
        log('info', `${tag} ${entityLabel(item)} — adding alias ${i + 1}/${list.length}: "${a.name}"${a.locale ? ` [${a.locale}]` : ''}`);
        workerPhase(card, `alias ${i + 1} of ${list.length}`);   // #547
        await submitAlias(item, a, tag);
        ok++;
      } catch (e) {
        const m = (e && e.message) || String(e);
        errs.push(`alias "${a.name}"${a.locale ? ` [${a.locale}]` : ''}: ${m}`);
        log('error', `${tag} ${entityLabel(item)} — alias "${a.name}" failed: ${m}`);
      }
    }
    item.aliasResults = { ok, total: list.length, dupes, errors: errs };
    dbg(tag, `aliases: ${ok}/${list.length} added` + (dupes ? `, ${dupes} skipped as already present` : '') + (errs.length ? ` — ${errs.join(' | ')}` : ''));
    return item.aliasResults;
  }
  // Aliases are their own MB edits, independent of the entity's form edit and
  // of the cover upload — so they fold into the row's status the same way the
  // cover does: all good keeps whatever the rest achieved, some good is
  // 'partial', none good is 'failed'.
  // #1009 tags: "assign each recording its own tag from the release page". A tag is
  // a vote, not an edit: no edit note, nothing to vote on, and voting for a tag
  // you already voted for changes nothing, so there is no duplicate check. One
  // request per entity, MusicBrainz's own tag editor's: GET
  // /<type>/<mbid>/tags/upvote?tags=a, b, answering { updates: [...] }.
  function tagsOf(v) {
    const list = Array.isArray(v) ? v : String(v || '').split(',');
    const seen = new Set();
    return list.map(t => String(t || '').trim().toLowerCase().replace(/\s+/g, ' ')).filter(t => t && !seen.has(t) && seen.add(t));
  }
  async function submitTags(item, tags) {
    const url = `${MB_ORIGIN}/${entityUrlSegment(item.entityType)}/${item.mbid}/tags/upvote?tags=${encodeURIComponent(tags.join(', '))}`;
    const res = await mbnFetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`MusicBrainz answered ${res.status}`);
    const j = await res.json().catch(() => null);
    if (!j || !Array.isArray(j.updates)) throw new Error('MusicBrainz did not confirm the tags (logged out?)');
    try { localStorage.setItem('mbLastWrite', String(Date.now())); } catch (e) {}   // #938: tell other scripts a tag vote just went in
    return j.updates;
  }
  async function runTagItem(item, tag, card) {
    const tags = tagsOf(item.tags);
    item.tagResults = null;
    if (!tags.length) return null;
    workerPhase(card, 'tags');
    try {
      log('info', `${tag} ${entityLabel(item)} — tagging: ${tags.join(', ')}`);
      const up = await submitTags(item, tags);
      dbg(tag, `tags: MusicBrainz answered ${JSON.stringify(up)}`);
      item.tagResults = { ok: 1, total: 1, dupes: 0, errors: [] };
    } catch (e) {
      const m = (e && e.message) || String(e);
      log('error', `${tag} ${entityLabel(item)} — tags failed: ${m}`);
      item.tagResults = { ok: 0, total: 1, dupes: 0, errors: [`tags: ${m}`] };
    }
    return item.tagResults;
  }
  async function runExtras(item, tag, card) {
    item.aliasResults = null;
    if ((item.aliases || []).some(a => a && String(a.name || '').trim())) await runAliasItem(item, tag, card);
    await runTagItem(item, tag, card);
  }
  // the aliases and the tag vote, folded into the row as one outcome
  function extrasOf(item) {
    const a = item.aliasResults, t = item.tagResults;
    if (!a && !t) return null;
    const z = { ok: 0, total: 0, dupes: 0, errors: [] };
    return [a || z, t || z].reduce((s, r) => ({ ok: s.ok + r.ok, total: s.total + r.total, dupes: s.dupes + r.dupes, errors: s.errors.concat(r.errors) }), z);
  }
  function aliasPrior(item) {
    const r = extrasOf(item);
    if (!r || !r.total) return undefined;
    if (!r.errors.length) return { status: 'done', error: '' };
    return { status: r.ok ? 'partial' : 'failed', error: r.errors.join(' | ') };
  }
  function finishAliasOnlyItem(item, tag) {
    const r = extrasOf(item);
    // every alias already present: the desired state holds, nothing to do —
    // 'skipped', the same way an all-links-already-there item is reported.
    if (r && !r.total && r.dupes) {
      item.status = 'skipped'; item.error = '';
      log('info', `${tag} ${entityLabel(item)} — already has all ${r.dupes} alias(es) and tag(s), nothing to add`);
      return;
    }
    if (!r || !r.total) { item.status = 'skipped'; item.error = ''; return; }
    if (!r.errors.length) { item.status = 'done'; item.error = ''; }
    else { item.status = r.ok ? 'partial' : 'failed'; item.error = r.errors.join(' | '); }
    log(r.errors.length ? 'warn' : 'info', `${tag} ${entityLabel(item)} — ${r.ok}/${r.total} alias(es) and tag votes added`);
  }
  function mergeAliasOutcome(item) {
    const r = extrasOf(item);
    if (!r || !r.total || !r.errors.length) return;
    const msg = r.errors.join(' | ');
    const restOk = item.status === 'done' || item.status === 'skipped';
    if (restOk) { item.status = r.ok ? 'partial' : 'failed'; item.error = msg; }
    else { item.status = 'failed'; item.error = [item.error, msg].filter(Boolean).join(' | '); }
  }
  // #536 (majkinetor): "Unlike Art Station or native MB cover art uploader with
  // ECAU Falcon doesn't add detailed edit note indicating source". Falcon was
  // sending its signature line and nothing else, so a reviewer had no way to
  // see where the image came from.
  //
  // Modelled on ECAU's own note (edit 151499664 on production), which reads:
  //     <source page>
  //     * <original image url>
  //     → Maximised to <url>
  //     –
  //     MB: Enhanced Cover Art Uploads … / <repo url>
  //
  // Falcon has no "maximised" step, but it does CHOOSE between providers, so
  // the note says which one won and what it beat — the part a voter cannot
  // otherwise reconstruct.
  function coverEditNote(item, entry, actual) {
    const cands = entry.candidates || [];
    const chosen = cands.find(c => c.url === entry.url || c.original === entry.url) || null;
    const dims = c => (c && c.width && c.height) ? `${c.width}×${c.height}` : '';
    const mb = n => (n && n > 0) ? `${(n / 1048576).toFixed(2)} MB` : '';
    // Prefer what was actually downloaded and uploaded over anything recorded
    // earlier — the note should describe the bytes MusicBrainz received, not a
    // provider's claim about them (see pickBestCover on how wrong those get).
    const size = mb((actual && actual.size) || (chosen && chosen.size));
    const wh = (actual && actual.width && actual.height) ? `${actual.width}×${actual.height}` : dims(chosen);
    const lines = [];
    if (item.note) lines.push(item.note);
    // ECAU leads with the page the image came from; Falcon's is Harmony's
    // Release Actions page (or whatever produced the queue). Named explicitly
    // rather than left as a bare url — "Harmony" is the useful word for a voter.
    if (item.source) {
      let where = 'Imported from';
      try { if (/(^|\.)harmony\./i.test(new URL(item.source).hostname)) where = 'Imported from Harmony'; } catch (e) {}
      lines.push(`${where}: ${item.source}`);
    }
    lines.push(`Cover art (${entry.type || 'Front'})${chosen && chosen.provider ? ` from ${chosen.provider}` : ''}`);
    lines.push(`* ${entry.url}${(wh || size) ? ` (${[wh, size].filter(Boolean).join(', ')})` : ''}`);
    const from = entry.original || (chosen && chosen.original);
    if (from && from !== entry.url) lines.push(`Maximised from: ${from}`);   // #719 what was suggested
    const others = cands.filter(c => c.url !== entry.url).map(c => `${c.provider}${dims(c) ? ` ${dims(c)}` : ''}`);
    // #1073: "the largest" only when the largest is what was uploaded
    const fb = entry.fallback;
    if (fb) lines.push(`Fallback: ${fb.provider || 'the picked image'}${dims(fb) ? ` ${dims(fb)}` : ''} was the largest but could not be fetched (${fb.reason}), so the next working candidate was used`);
    if (others.length) lines.push(`${fb ? `Candidates (${cands.length})` : `Chosen as the largest of ${cands.length} candidates`} — also offered: ${others.join(', ')}`);
    if (entry.comment) lines.push(`Image comment: ${entry.comment}`);
    lines.push('–');
    lines.push(FALCON_SIGNATURE());
    if (batchNote()) lines.push('', batchNote());
    return lines.join('\n');
  }
  async function runCoverItem(item, tag, card, priorLinks) {
    updateWorkerLabel(card, item, 'cover art');
    const tStart = Date.now();
    // #508 (majkinetor): "Add covers only when there aren't any" — an opt-in
    // safety toggle. checkExistingCoverArt() fires fire-and-forget right
    // after the item is queued and USUALLY settles well before a worker
    // reaches it — but live: majkinetor's queue reached this item before
    // the check resolved (a single-item, auto-started run leaves it no head
    // start at all), reading coverExistingCount as still null/falsy and
    // uploading a duplicate anyway. Only when the option is actually on is
    // it worth waiting on the in-flight promise the item was stamped with.
    // the pick may still be measuring candidates — never upload the wrong one
    // (or nothing at all) because we asked too early
    if (item._coverPickPromise && (item.cover || []).some(c => !c.url && (c.candidates || []).length)) {
      dbg(tag, `release ${item.mbid}: waiting for the best-cover pick to finish measuring`);
      await item._coverPickPromise.catch(() => {});
    }
    if (cfg.coverOnlyIfNone && item.coverExistingCount == null && item._coverCheckPromise) await item._coverCheckPromise;
    // Skipped, not failed: the item still counts as handled, just untouched.
    const skipCover = cfg.coverOnlyIfNone && !!item.coverExistingCount;
    if (skipCover) log('info', `${tag} release ${item.mbid} — cover art skipped (already has ${item.coverExistingCount}, "add only when there aren't any" is on)`);
    // #496: cover[] can carry more than one entry — upload each independently;
    // one failing doesn't stop the rest. Overall coverOk only if ALL succeed.
    const errs = [];
    if (!skipCover) for (let i = 0; i < item.cover.length; i++) {
      try { await uploadOneCover(item, item.cover[i], tag, i + 1); }
      catch (e) {
        const msg = e.message || String(e);
        errs.push(item.cover.length > 1 ? `${item.cover[i].type || 'Front'}: ${msg}` : msg);
        log('error', `${tag} release ${item.mbid}: cover art (${item.cover[i].type || 'Front'}) — ${msg}`);
      }
    }
    const coverError = errs.join(' | ');
    const coverOk = !coverError;
    if (priorLinks) {
      const linksOk = priorLinks.status === 'done' || priorLinks.status === 'skipped';
      if (linksOk && coverOk) { item.status = priorLinks.status; item.error = ''; }
      else if (linksOk && !coverOk) { item.status = 'partial'; item.error = `cover art: ${coverError}`; }
      else if (!linksOk && coverOk) { item.status = priorLinks.status === 'failed' ? 'partial' : priorLinks.status; item.error = priorLinks.error ? `links: ${priorLinks.error}` : ''; }
      else { item.status = 'failed'; item.error = [priorLinks.error && `links: ${priorLinks.error}`, `cover art: ${coverError}`].filter(Boolean).join(' | '); }
      dbg(tag, `release ${item.mbid} — combined outcome: links=${priorLinks.status} cover=${coverOk ? 'ok' : 'failed'} -> ${item.status}`);
    } else if (skipCover) {
      item.status = 'skipped';
      item.error = '';
    } else {
      item.status = coverOk ? 'done' : 'failed';
      item.error = coverOk ? '' : coverError;
    }
    item.timing = { worker: tag, totalMs: Date.now() - tStart };
    updateWorkerLabel(card, null);
    scheduleRender('queue');
  }
  async function workerLoop(card) {
    const tag = `[w${workerCards.indexOf(card) + 1}]`;
    while (running) {
      const item = nextQueued();
      if (!item) { dbg(tag, 'nothing left queued — going idle'); break; }
      item.status = 'active'; scheduleRender('queue');
      // #730: a special-purpose artist or label ([no label], [unknown], …) can't be edited by a
      // regular editor, so its edit page never loads: skip it plainly, not as a failure
      if (isSpecialPurpose(item.entityType, item.mbid)) {
        item.status = 'skipped';
        item.error = 'a special-purpose ' + item.entityType + ' — MusicBrainz lets only a few editors change it';
        log('info', `${tag} ${entityLabel(item)} — skipped: special-purpose ${item.entityType}, not editable`);
        renderQueue();
        continue;
      }
      // #494/#495: a release item with a cover but NO urls is cover-only —
      // skip the iframe/form pipeline entirely (nothing to seed a form with).
      // One WITH urls falls through to the normal pipeline below like any
      // other type, and picks up the cover step afterward at each exit (see
      // needsCover below) since the two are independent MB edits.
      // #532: a row seeded from the release page starts EMPTY on purpose — the
      // point is to fill in a disambiguation (or ISRC, or url) on the ones you
      // care about. Pressing Start with the rest still blank must not open an
      // edit page per untouched row and submit nothing; skip them plainly.
      // ⚠ Everything that counts as work has to be listed in BOTH places: here,
      // and in the no-form check just below. #533 was exactly this — a release
      // whose only work was a disambiguation got routed to the cover path and
      // reported 'done' having submitted nothing.
      // ⚠ Candidates count as work even with no url chosen yet: the pick is
      // asynchronous (it measures every candidate), and reading "no url" as
      // "no cover" is what made a Harmony release report "nothing filled in".
      const needsCover = item.entityType === 'release' && (item.cover || []).some(c => c.url || (c.candidates || []).length);
      // #1009: tags ride with the aliases: separate requests, run whatever the form did
      const needsAliases = (item.aliases || []).some(a => a && String(a.name || '').trim()) || tagsOf(item.tags).length > 0;
      const needsForm = !!(item.urls.length
        || (DISAMBIGUATABLE.has(item.entityType) && (item.disambiguation || '').trim())
        || (RENAMEABLE.has(item.entityType) && (item.rename || '').trim())
        || (item.entityType === 'release' && item.barcode)
        || (item.entityType === 'release' && (item.labels || []).length)
        || (item.entityType === 'release' && item.event)
        || (item.entityType === 'release' && (item.tracks || []).length)
        || (item.entityType === 'recording' && (item.isrcs || []).some(Boolean))
        || (item.entityType === 'recording' && item.video)
        || (item.entityType === 'recording' && item.length));
      if (!needsForm && !needsCover && !needsAliases) {
        item.status = 'skipped';
        item.error = 'nothing to submit yet — add a url, name, disambiguation, barcode, catalog number, release event, track length, ISRC, alias, tag or cover';
        log('info', `${tag} ${item.entityType} ${item.mbid} — skipped, nothing filled in`);
        renderQueue();
        continue;
      }
      // Nothing for the edit FORM to do: the remaining work (aliases, cover art)
      // is submitted straight to MusicBrainz, no iframe needed. #535 aliases go
      // through their own plain form POST, same as the cover upload API.
      if (!needsForm) {
        // #535 follow-up (majkinetor, on an alias-only run: "also missing
        // worker time?"): this path never touched the iframe pipeline, which is
        // where item.timing is set — so the summary showed a blank worker
        // column and dashes for every duration on a run that plainly did work.
        const tNoForm = Date.now();
        // #547: this path never touches an iframe, so without a phase its card
        // sat on whatever the previous item left there.
        updateWorkerLabel(card, item, needsAliases ? ((item.aliases || []).length ? 'aliases' : 'tags') : 'cover art');
        let aliasMs = 0;
        if (needsAliases) { const a0 = Date.now(); await runExtras(item, tag, card); aliasMs = Date.now() - a0; }
        if (needsCover) await runCoverItem(item, tag, card, aliasPrior(item));
        else finishAliasOnlyItem(item, tag);
        item.timing = { worker: tag, loadMs: 0, settleMs: 0, fillMs: 0, submitMs: 0, aliasMs, totalMs: Date.now() - tNoForm };
        renderQueue();
        continue;
      }
      // #858 (majkinetor: "w1 doesn't show in logs what is being added"): the seeded fields
      // never get a line of their own, so name everything the item brings here
      log('info', `${tag} ${item.entityType} ${item.mbid} — loading edit page: ${itemChanges(item)}`);
      // ⚠ A GENUINELY FRESH IFRAME PER ITEM. Never re-navigate one that has
      // already been used.
      //
      // Reusing it was a speed fix of mine, and it is what has been killing
      // majkinetor's tab (#467). His logs isolate it precisely: an item that
      // FAILS retires its card and the next item gets a brand-new iframe —
      // fine, every time. An item that COMMITS keeps the same card, and the
      // next navigation of that already-used iframe takes the whole tab down,
      // panel and remaining queue with it. Reproduced across two builds, once
      // via contentWindow.location.replace() and again via plain .src, so it is
      // the reuse itself and not the navigation method.
      //
      // The measurement that justified reuse (2 items: 256s -> 4.9s) was taken
      // while the dual-type SEEDING bug was still present — back then every
      // later item was also doing post-render DOM poking on MB's React tree,
      // which is what actually cost the time. With seeding fixed, a fresh iframe
      // per item measures the same as reuse, so the optimisation buys nothing
      // and costs him runs.
      const iframe = newIframeIn(card);
      card.dataset.itemId = item.id;   // lets showItemPopup find "the worker that ran this item"
      updateWorkerLabel(card, item, 'loading edit page');
      // #467 (majkinetor): navigate straight to the seed url — MB pre-fills
      // every url as the page renders, so fillAndSubmit has little or nothing
      // left to type. Measured live: ~2-3s vs 10+s for typing simulation.
      const tNav = Date.now();
      // ⚠ NAVIGATE THE IFRAME BY ASSIGNING .src, AND BY NOTHING ELSE.
      //
      // This briefly used `frameWin(iframe).location.replace(seedUrl)` to keep
      // the frame's session history at depth 1. It cost majkinetor a run: his
      // tab went away one second into item 2 — the first navigation of a REUSED
      // iframe — taking the panel, the workers and the rest of the queue with it
      // (#467: "the Falcon popup closes abruptly in the middle of the process").
      //
      // It never reproduced here, because these tests inject into the page's own
      // realm while he runs inside a userscript manager's sandbox, where
      // `contentWindow` comes back as an Xray wrapper and `w.location` cannot be
      // relied on to still mean the FRAME's location. Assigning `.src` has no
      // such ambiguity: it is a property of the element, it can only ever
      // navigate that element, and it cannot reach the top window however the
      // script is wrapped.
      //
      // The history argument was speculative anyway — the measured freeze fix
      // was seeding both link types up front, and replace() was verified NOT to
      // fix the 6-item freeze on its own. Reusing the iframe DOES stay: that one
      // is measured (2 items, 256s -> 4.9s).
      const seedUrl = buildSeedEditUrl(item);
      logFrameNav(iframe, seedUrl, 'GET', 'Page/Open');
      iframe.src = seedUrl;
      // A FRESH iframe starts on about:blank, whose readyState is already
      // 'complete' — so a bare "readyState !== 'loading'" check passes
      // INSTANTLY, against the blank document, before MB's page has loaded at
      // all. Everything downstream then races a document that's about to be
      // replaced. Require the frame to actually be ON this entity's edit page
      // (and to have rendered the links section) before believing it's loaded.
      // #495 (majkinetor, live on test.musicbrainz.org: "worker goes too fast
      // over it... didn't add link"): a bare `input` fallback (meant to catch
      // "no links yet, but the add-link input is ready") is satisfied by ANY
      // input on the page — fine on artist/recording's small single-purpose
      // form, but a release edit page has many unrelated inputs (title,
      // barcode, tracklist...) that render well before the External Links
      // section itself mounts, so this used to pass instantly and let the
      // worker start filling before there was anything to fill. Matching
      // findAddLinkInput's specific placeholder text instead of a bare
      // `input` fixes it for every type, not just release.
      // #517 follow-up (majkinetor, live, with an animated gif as proof):
      // "I clearly see worker finishing seeding in 2-3s and waiting 13s to
      // incorrectly show 'edit page never loaded'" — a real detection bug,
      // not a timing/contention issue (staggering was tried and reverted;
      // it couldn't have fixed this). None of the reasoning further down
      // (about contention needing a longer timeout) explains a page that's
      // visibly ready and submittable within seconds. Logging the actual
      // state of each sub-condition periodically while this polls, so the
      // NEXT time this happens the log itself says which check kept
      // failing instead of needing another live repro to find out.
      let _loadedPollCount = 0;
      let _sawInterstitial = false;   // #551
      const loaded = await waitFor(() => {
        _loadedPollCount++;
        const w = frameWin(iframe), doc = frameDoc(iframe);
        const diag = () => {
          if (_loadedPollCount % 20 !== 0) return;   // ~every 3s (150ms poll interval)
          let path = '(unreadable)'; try { path = w ? w.location.pathname : '(no window)'; } catch (e) { path = '(threw: ' + e.message + ')'; }
          dbg(tag, `still waiting for edit page — readyState=${doc ? doc.readyState : '(no doc)'}, path=${path}, hasExternalLinkRow=${doc ? !!doc.querySelector('tr.external-link-item') : '?'}, hasAddLinkInput=${doc ? !!findAddLinkInput(doc) : '?'}`);
        };
        if (!w || !doc || doc.readyState === 'loading') { diag(); return null; }
        // #551: a worker's iframe can be served the same challenge. It solves
        // itself and navigates on within a moment, so KEEP WAITING — but say so,
        // because otherwise this is 30 silent seconds that end in a misleading
        // "edit page never loaded" when the page was never even served.
        if (isVerifyInterstitial(doc)) { _sawInterstitial = true; if (_loadedPollCount % 20 === 1) dbg(tag, 'MusicBrainz is running its "Verifying your browser" challenge in this worker — waiting for it to clear'); return null; }
        let path = ''; try { path = w.location.pathname; } catch (e) { diag(); return null; }
        if (!path.includes(item.mbid)) { diag(); return null; }   // still about:blank / previous doc
        const ready = doc.querySelector('tr.external-link-item') || findAddLinkInput(doc);
        if (!ready) diag();
        return ready ? true : null;
      }, 30000);
      if (!loaded) {
        // #551: naming the cause matters — "never loaded" reads as a Falcon bug
        // when MusicBrainz simply never served the page in the first place.
        item.status = 'failed';
        item.error = _sawInterstitial
          ? 'MusicBrainz kept serving its "Verifying your browser" challenge instead of the edit page'
          : 'edit page never loaded';
        log('error', `${tag} ${item.mbid}: ${item.error} (waited 30s)`);
        // #495: the cover upload is a plain API call, independent of this
        // iframe — still worth attempting even though the link form never
        // loaded.
        if (needsAliases) { await runExtras(item, tag, card); mergeAliasOutcome(item); }
        if (needsCover) await runCoverItem(item, tag, card, { status: item.status, error: item.error });
        retireCard(card, item.error); scheduleRender('queue');
        const replacement = spawnWorkerCard();
        if (replacement) workerLoop(replacement);
        return;
      }
      const loadMs = Date.now() - tNav;
      dbg(tag, `edit page loaded in ${loadMs}ms`);
      workerPhase(card, 'waiting for the seeded rows');
      // MB's client JS turns the seed params into rows a moment after load.
      // A seeded url can land in EITHER shape (see findRowsForUrl): a resolved
      // <a href> row, or — when MB couldn't classify it — an editable input
      // row holding the url text. Matching only the href shape here meant every
      // unclassifiable url burned the full 8s timeout for nothing.
      const settled = await waitFor(() => {
        const doc = frameDoc(iframe); if (!doc) return null;
        const uniqueUrls = [...new Set(item.urls.map(u => u.url))];
        return uniqueUrls.every(u => !!findRowForUrl(doc, u)) ? true : null;
      }, 8000);
      const settleMs = Date.now() - tNav - loadMs;
      // snapshot the entity's links BEFORE we touch anything — the submit gate
      // compares against this to prove nothing pre-existing was lost (#467).
      const baseline = snapshotExistingUrls(frameDoc(iframe));
      dbg(tag, `seeded rows settled=${!!settled} after ${Date.now() - tNav}ms total`);
      let r = null;
      try {
        workerPhase(card, 'filling and submitting the edit');
        r = await fillAndSubmit(iframe, item, { tag, baseline });
        item.urlResults = r.results;
        // per-stage timings, kept on the item so the end-of-run summary table
        // can show where the time actually went (majkinetor, #467).
        item.timing = { worker: tag, loadMs, settleMs, fillMs: r.fillMs || 0, submitMs: r.submitMs || 0, totalMs: Date.now() - tNav };
        // a url already on the entity (#671) is nothing to do, not a failure
        const failedUrls = r.results.filter(x => !x.ok && !x.present);
        const presentUrls = r.results.filter(x => x.present);
        if (r.noop) {
          // everything was already there — the desired state holds, so this is
          // a success with nothing to do, NOT a failure.
          item.status = 'skipped';
          item.error = '';
          log('info', `${tag} ${entityLabel(item)} — already up to date, nothing to submit (${[r.results.length ? `${r.results.length} link(s)` : '', r.held ? `${r.held} field(s)` : ''].filter(Boolean).join(' and ')} already there)`);
        } else if (!r.committed) {
          item.status = 'failed';
          item.error = failedUrls.map(x => `${x.url}: ${x.error}`).join('; ') || 'MusicBrainz shows no change to submit';
          log('error', `${tag} ${item.mbid}: nothing added — ${item.error}`);
        } else if (failedUrls.length) {
          item.status = 'partial';
          item.error = failedUrls.map(x => `${x.url}: ${x.error}`).join('; ');
          log('warn', `${tag} ${item.entityType} ${item.mbid} — committed ${r.results.filter(x => x.ok).length}/${r.results.length} link(s)`);
        } else {
          item.status = 'done';
          log('info', `${tag} ${item.entityType} ${item.mbid} — committed ${r.results.filter(x => x.ok).length} link(s)` + (presentUrls.length ? `, ${presentUrls.length} already there` : ''));
        }
        presentUrls.forEach(x => log('info', `${tag} ${entityLabel(item)} — ${x.url}: ${x.error}`));
      } catch (e) {
        item.status = 'failed'; item.error = e.message || String(e);
        item.timing = { worker: tag, loadMs, settleMs, fillMs: 0, submitMs: 0, totalMs: Date.now() - tNav };
        log('error', `${tag} ${item.mbid}: ${item.error}`);
      }
      // #495: the cover upload is independent of how the link submission went
      // (or whether it ran at all) — run it and fold its outcome into
      // item.status/error before deciding whether this card can keep going.
      // #535: aliases are separate edits; run them whatever the form edit did,
      // then fold their outcome in before the cover step reads item.status.
      if (needsAliases) {
        const a0 = Date.now();
        await runExtras(item, tag, card);
        mergeAliasOutcome(item);
        if (item.timing) item.timing.aliasMs = Date.now() - a0;
      }
      if (needsCover) await runCoverItem(item, tag, card, { status: item.status, error: item.error });
      renderQueue();
      if (r && (r.committed || r.noop)) {
        // a real submit happened — or there was genuinely nothing to submit, in
        // which case the form was never dirtied either. Both leave this card
        // safe to keep going (a fresh iframe loads the NEXT item next
        // iteration, see above) rather than retiring, so you can watch one
        // worker flow through a whole run instead of every item spawning a card.
        updateWorkerLabel(card, null);
        continue;
      }
      // anything else: this card's form may still be dirty — retire it in place
      // (stays visible with its last state, per majkinetor) and hand off to a fresh
      // replacement card rather than risk the beforeunload freeze.
      retireCard(card, item.error);
      const next = spawnWorkerCard();
      if (next) workerLoop(next);
      return;
    }
    updateWorkerLabel(card, null);   // triggers its own re-render since this flips the card to idle (see above)
    // last worker out turns the jank heartbeat off — no point measuring thread
    // blocking once nothing of ours is running.
    // Last worker out. `running` used to stay true forever here, so once a run
    // drained: the button still read "■ Stop", and clicking Start again did
    // nothing at all (start() bails on `if (running) return`) — the only way to
    // run a second batch was to reload the page. Clear the flag so the panel
    // returns to a usable idle state instead of looking wedged.
    if (!queue.some(i => i.status === 'active')) {
      stopHeartbeat();
      logRunSummary();
      // #497: a queued item whose type is toggled off will never be picked up
      // (see nextQueued) — don't count it as "still to do," or a run whose
      // only leftovers are excluded types would sit forever looking active
      // with every worker actually idle.
      if (!queue.some(i => i.status === 'queued' && !_disabledTypes.has(i.entityType))) {
        running = false;
        resumeNameLookups();   // the rate-limit budget is ours again
        resolveMissingNames();   // give any cancelled-mid-run lookups a second try
        updateRunBtn();
        renderProgress();
        log('info', '=== run finished — the tab and panel stay open; the log above is this session only ===');
        sendReleaseToPicard();   // #578
        maybeClosePanelAfterRun();
        writeLogNow();
        // #588 — last, and after the log is flushed: this one can navigate.
        maybeReloadReleasePage();
      }
    }
  }

  // #578 follow-up (majkinetor): "Maybe just invoke in new tab or someting
  // http://127.0.0.1:<port>/openalbum?id=<mbid>". Appending ?tport= is proven to
  // work — a clean browser renders the tagger button for exactly the URL Falcon
  // opens (live-578-picard-harmony-proof) — but it did not appear in HIS browser,
  // and waiting for a button to be clicked was never the ask anyway: Jormangeud
  // wanted the release "brought into Picard right away". So Falcon calls Picard's
  // own endpoint and stops depending on MusicBrainz rendering anything. The
  // ?tport= parameter stays as the manual fallback; it costs nothing.
  //
  // Fired when the RUN finishes rather than when the tab opens, so Picard reads
  // the release AFTER Falcon has added its links, ISRCs and cover — otherwise it
  // would tag the version that made Falcon necessary in the first place.
  const _picardSent = new Set();
  // #671: Picard and the reload after import are Harmony options (they sit in its settings
  // group), so they follow only a queue Harmony seeded in this tab — not Import, a ?falcon=
  // link, or a batch another script (Platform Check) hands over on the page.
  let _harmonySeeded = false;
  function sendReleaseToPicard() {
    if (!cfg.sendToPicard) return;
    if (!_harmonySeeded) { log('debug', 'Picard: this queue did not come from Harmony, so nothing is sent'); return; }
    const m = /\/release\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i.exec(location.pathname);
    if (!m) { log('debug', 'Picard: this tab is not a release page, so there is nothing to hand over'); return; }
    const mbid = m[1].toLowerCase();
    // a tab can finish a run more than once (Start again, a re-seed); Picard
    // should not be poked repeatedly for the same release
    if (_picardSent.has(mbid)) { log('debug', `Picard: already sent ${mbid} from this tab`); return; }
    _picardSent.add(mbid);
    const url = `http://127.0.0.1:${PICARD_PORT}/openalbum?id=${mbid}`;
    // GM_xmlhttpRequest rather than fetch: the page is https and this is plain
    // http, and rather than rely on every browser treating 127.0.0.1 as a
    // trustworthy origin, go around it. No tab is opened either way — Picard
    // answers with a stub page nobody wants to look at.
    if (typeof GM_xmlhttpRequest === 'function') {
      log('info', `Picard: sending release ${mbid} → ${url}`);
      try {
        mbnGm({
          method: 'GET', url, timeout: 5000,
          onload: r => log(r.status >= 200 && r.status < 400 ? 'ok' : 'warn', `Picard: responded ${r.status}`),
          // by far the most likely cause, and worth saying rather than leaving a
          // bare "error" for someone to interpret
          onerror: () => log('warn', `Picard: could not be reached on port ${PICARD_PORT} — is Picard running with "Browser integration" enabled?`),
          ontimeout: () => log('warn', `Picard: timed out on port ${PICARD_PORT}`),
        });
      } catch (e) { log('warn', `Picard: send failed — ${e.message}`); }
      return;
    }
    log('info', `Picard: opening ${url} (no GM_xmlhttpRequest available)`);
    try { window.open(url, '_blank'); } catch (e) { log('warn', `Picard: send failed — ${e.message}`); }
  }

  /* ── #588: reload the release page once the run comes out clean ───────────
   * chaban-mb: "Falcon is set to fully auto for me. So all I see is an already
   * processed queue and stale release view."
   *
   * majkinetor's ruling on the issue was that standardising this across the
   * scripts is wrong because the context differs — "PC restarts as Scout must
   * see. Scout doesn't as nobody needs that info. AS does as you want to see the
   * end result. Falcon doesn't as you want to see a queue results" — and then
   * asked for it as a Harmony option here. So: opt in, off by default.
   *
   * Nothing is lost by reloading. The run's log is a #512 session in
   * localStorage, so it is still there on the Log tab afterwards; the queue is
   * in memory and is genuinely gone, which is why this only fires when every
   * item settled clean and none was left for a human to look at.
   */
  const RELOADED_KEY = 'falcon:reloadedAfterImport';
  function maybeReloadReleasePage() {
    if (!cfg.reloadReleaseAfterImport) return;
    if (!_harmonySeeded) { log('debug', 'reload after import: this queue did not come from Harmony, so the page is left as it is'); return; }
    // the release page itself only: /release/<mbid>/cover-art and the other subpages
    // matched too, and were reloaded after every clean run (#588)
    const m = /^\/release\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/?$/i.exec(location.pathname);
    if (!m) { log('debug', 'reload after import: this tab is not a release page, so there is nothing to refresh'); return; }
    // Same definition of "bad" the panel's own summary chip uses — 'skipped' is
    // a success (already up to date), not a problem.
    const bad = queue.filter(i => i.status === 'failed' || i.status === 'partial');
    if (bad.length) {
      log('info', `reload after import: ${bad.length} item(s) did not go through, so the page is left as it is — the queue is the only place those are still visible`);
      return;
    }
    // 'manual' means a tab was opened for someone to review by hand. Reloading
    // out from under that is the one way this option could lose real work.
    const manual = queue.filter(i => i.status === 'manual');
    if (manual.length) { log('info', `reload after import: ${manual.length} item(s) are waiting on a manual review — not reloading`); return; }
    if (!queue.some(i => SETTLED_STATUSES.includes(i.status))) { log('debug', 'reload after import: nothing settled in this run'); return; }
    /* Unlike #590's Harmony reload — which MUST be location.reload() because
     * Harmony reads its whole lookup state back out of the query string — this
     * one deliberately REBUILDS the url, to drop the `falcon=` token. The token
     * was consumed at boot (parseUrlParam deletes the GM value), so reloading it
     * verbatim would land on a page that logs "neither valid base64 JSON nor a
     * known pending token" every single time. `tport` is kept: that is what puts
     * MusicBrainz's own green tagger button on the page. */
    const q = new URLSearchParams(location.search);
    q.delete('falcon');
    const target = location.pathname + (q.toString() ? '?' + q : '') + location.hash;
    try { sessionStorage.setItem(RELOADED_KEY, m[1].toLowerCase()); } catch (e) {}
    log('info', `reload after import: the run finished clean — reloading ${target} so it shows what Falcon just added`);
    writeLogNow();   // the session is what survives the navigation; flush before going
    location.replace(target);
  }
  // majkinetor: "Change the background color of the Falcon icon (or equivalent)
  // on reloaded page. The point is, with many tabs open, to know which one was
  // reloaded by Falcon after success." Keyed by MBID and checked against the
  // page actually being shown, so it marks the release Falcon finished rather
  // than every page the tab visits afterwards.
  function reloadedAfterImportHere() {
    let flag = null;
    try { flag = sessionStorage.getItem(RELOADED_KEY); } catch (e) {}
    if (!flag) return false;
    const m = /\/release\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i.exec(location.pathname);
    return !!m && m[1].toLowerCase() === flag;
  }

  // #467 (majkinetor): each worker gets its own card — a small label (which entity
  // it's on right now) plus a ⛶ toggle to view just that one large, so a failure can
  // actually be read instead of squinting at a 220x160 thumbnail. Zooming one worker
  // hides the others rather than trying to fit everything in a responsive grid.
  // Cards accumulate as a visible history (retired ones dim + freeze in place, see
  // above) rather than being torn down — only ever appended, never removed/reused
  // across a Start click, so old state stays inspectable until the panel closes.
  let workerCards = [];
  let _zoomedWorker = null;   // index into workerCards, or null
  // #547 (majkinetor): "We should also remove '0 links' from workers and write
  // there whats it doing instead." A link count is the least interesting thing
  // about a running worker — and on an alias/disambiguation/cover run it was
  // always "0 link(s)", which reads as "this worker has nothing to do" while it
  // is in the middle of doing it. The header carries the live phase instead.
  function updateWorkerLabel(card, item, phase) {
    if (card.dataset.retired) return;   // don't overwrite a retired card's frozen label
    card._item = item || null;
    const lbl = card.querySelector('.falcon-worker-lbl');
    if (lbl) lbl.textContent = item ? `${entityLabel(item)} — ${phase || 'starting'}` : 'idle';
    // a freshly-spawned card starts hidden (marked idle at creation, #467's
    // hide-idle-workers), so it must re-render the moment it actually GETS an
    // item too, not just when it goes idle again — re-rendering only on the
    // rare transition (not every label update) keeps this cheap.
    const wasIdle = card.dataset.idle === '1';
    const isIdleNow = !item;
    card.dataset.idle = isIdleNow ? '1' : '';
    if (wasIdle !== isIdleNow) renderWorkerLayout();
  }
  /* #547: update only the phase, keeping whichever item the card is already on.
     Cheap enough to call from anywhere in an item's lifecycle — it touches one
     text node and never re-renders the layout. Silently does nothing on a
     retired or idle card, so a late callback from a finished item cannot
     resurrect a frozen label. */
  function workerPhase(card, text) {
    if (!card || card.dataset.retired || !card._item) return;
    const lbl = card.querySelector('.falcon-worker-lbl');
    if (lbl) lbl.textContent = `${entityLabel(card._item)} — ${text}`;
  }
  function renderWorkerLayout() {
    let anyVisible = false;
    workerCards.forEach((card, i) => {
      const zoomBtn = card.querySelector('.falcon-worker-zoom');
      // #467 (majkinetor): "hide idle workers on Workers tab" — an idle card
      // (nothing currently loaded, or the whole run finished) has nothing worth
      // looking at in the default thumbnail strip; only applies there — a
      // specifically zoomed card stays visible even if it happens to go idle.
      const isIdle = card.dataset.idle === '1';
      // Hiding a card that's mid-item is the same trap as hiding the whole pane
      // (see setTab): display:none stops its iframe rendering and its submit
      // never lands. An idle card is safe to drop out of the DOM flow; a busy
      // one gets parked off-screen instead so it keeps working while out of view.
      const hide = () => {
        if (isIdle) { card.style.display = 'none'; return; }
        card.style.cssText = card.style.cssText.replace(/position:absolute;left:-100000px;top:0;/, '');
        card.style.position = 'absolute'; card.style.left = '-100000px'; card.style.top = '0';
        card.style.display = '';
      };
      const show = (w, h) => {
        card.style.position = ''; card.style.left = ''; card.style.top = '';
        card.style.display = ''; card.style.width = w; card.style.height = h;
      };
      if (_zoomedWorker === null) {
        if (isIdle) { card.style.display = 'none'; return; }
        show(cfg.workerSize + 'px', Math.round(cfg.workerSize * 0.8) + 'px');
        if (zoomBtn) { zoomBtn.textContent = '⛶'; zoomBtn.dataset.tip = 'Maximize this worker'; }
      } else if (_zoomedWorker === i) {
        show('100%', '560px');
        if (zoomBtn) { zoomBtn.textContent = '❐'; zoomBtn.dataset.tip = 'Restore'; }
      } else {
        hide();
      }
      // a retired card normally dims to signal "done, nothing to act on" — but
      // zooming it in specifically to inspect its failure (from the queue tab's
      // status-label click, #467) should show it at full readable opacity.
      card.style.opacity = (card.dataset.retired === '1' && _zoomedWorker !== i) ? '.55' : '1';
      // only count as "visible" (for the empty-state message) when it's actually
      // on screen — an off-screen parked card is live but not something you see.
      const onScreen = card.style.display !== 'none' && card.style.position !== 'absolute';
      if (card.style.display !== 'none') applyIframeScale(card);   // card size just changed — rescale its iframe to match
      if (onScreen) anyVisible = true;
    });
    const emptyMsg = document.getElementById('falcon-workers-empty');
    if (emptyMsg) emptyMsg.style.display = anyVisible ? 'none' : 'block';
  }
  // #467 (majkinetor: "UI was frozen after some time... Notice the 30s silence
  // in log at the end"). That silence is itself the evidence: waitFor checks
  // its predicate BEFORE its deadline, so a 25s timeout that returned at 37s
  // means the main thread simply wasn't running our timers for most of that
  // stretch — i.e. a genuine freeze, not a slow server. Whether it's MB's own
  // page JS in the worker iframes or something Falcon does is the open
  // question, so measure it: a heartbeat that reports how long the thread was
  // actually blocked, right in the same log as everything else.
  let _heartbeat = null;
  function startHeartbeat() {
    if (_heartbeat) return;
    let last = Date.now();
    _heartbeat = setInterval(() => {
      const now = Date.now(), late = now - last - 500;
      last = now;
      if (late > 1500) log('warn', `UI thread was blocked for ~${(late / 1000).toFixed(1)}s (nothing could render or respond during that time)`);
    }, 500);
  }
  function stopHeartbeat() { if (_heartbeat) { clearInterval(_heartbeat); _heartbeat = null; } }

  // #467 (majkinetor): "add to falcon log table with timing data as a summary".
  // Printed once when the last worker goes idle. The point is to make WHERE the
  // time goes obvious at a glance — the run that prompted this had ~30s submits
  // purely because five workers were submitting at once (MB serialises edit
  // submissions per user), which is invisible in a stream of interleaved lines
  // but jumps out of a sorted table. Columns are the real stages: load = MB's
  // edit page arriving, settle = MB turning seed params into rows, fill = our
  // own DOM work, submit = click → redirect.
  const SETTLED_STATUSES = ['done', 'failed', 'partial', 'manual', 'skipped'];
  let _summaryPending = false, _runStartedAt = 0;
  function logRunSummary() {
    // #513 (majkinetor, live: "What about 'edit page was never loaded'"):
    // that failure sets item.status = 'failed' straight away, WITHOUT ever
    // setting item.timing (it never gets past the initial iframe-load wait)
    // — restricting to queue.filter(i => i.timing) silently dropped it (and
    // any status like it) from the table AND from the totals/byStatus
    // count. Every settled item now gets a row; ones with no timing data
    // just show dashes for the timed columns instead of vanishing.
    const rows = queue.filter(i => SETTLED_STATUSES.includes(i.status));
    if (!rows.length || _summaryPending) return;
    _summaryPending = true;
    // let any last status writes land before snapshotting
    setTimeout(() => {
      _summaryPending = false;
      const pad = (v, n, right) => { const s = String(v); return right ? s.padStart(n) : s.padEnd(n); };
      const ms = v => (v == null ? '-' : String(Math.round(v)));
      const nameW = Math.min(28, Math.max(6, ...rows.map(i => entityLabel(i).length)));
      // #535 follow-up (majkinetor): "Summary should contain alias info on
      // workers". Only shown when the run involved aliases — an ordinary link
      // run should not grow a column of dashes.
      const anyAliases = rows.some(i => (i.aliases || []).length || i.aliasResults);
      const aliasCell = i => {
        const r = i.aliasResults;
        if (!r) return (i.aliases || []).length ? '—' : '';
        const bits = [`${r.ok}/${r.total + (r.dupes || 0)}`];
        if (r.dupes) bits.push(`${r.dupes} dup`);
        if (r.errors && r.errors.length) bits.push(`${r.errors.length} err`);
        return bits.join(' ');
      };
      const head = `${pad('w', 4)} ${pad('entity', nameW)} ${pad('status', 8)} ${pad('load', 7, 1)} ${pad('settle', 7, 1)} ${pad('fill', 7, 1)} ${pad('submit', 8, 1)}`
        + (anyAliases ? ` ${pad('alias', 9, 1)} ${pad('aliasMs', 8, 1)}` : '') + ` ${pad('total', 8, 1)}`;
      const lines = [head, '-'.repeat(head.length)];
      // #512 follow-up (majkinetor, live: "add on each worker what was done
      // in this log table like I shown on w1 and w2") — same categories the
      // collapsed queue row and the aggregate "worked on" line already use,
      // per item this time so a failed batch shows what each one actually had.
      const rowBreakdown = i => [
        i.urls && i.urls.length ? `${i.urls.length} link${i.urls.length === 1 ? '' : 's'}` : '',
        i.rename ? 'rename' : '',
        i.disambiguation ? 'disambiguation' : '',
        (i.isrcs || []).length ? 'isrc' : '',
        i.cover && i.cover.some(c => c.url) ? 'cover' : '',
        (i.aliases || []).length ? `${i.aliases.length} alias${i.aliases.length === 1 ? '' : 'es'}` : '',
        tagsOf(i.tags).length ? 'tags' : '',
      ].filter(Boolean).join(', ');
      rows.forEach(i => {
        const t = i.timing || {};
        const what = rowBreakdown(i);
        lines.push(`${pad(t.worker || '', 4)} ${pad(entityLabel(i).slice(0, nameW), nameW)} ${pad(i.status, 8)} ${pad(ms(t.loadMs), 7, 1)} ${pad(ms(t.settleMs), 7, 1)} ${pad(ms(t.fillMs), 7, 1)} ${pad(ms(t.submitMs), 8, 1)}`
          + (anyAliases ? ` ${pad(aliasCell(i), 9, 1)} ${pad(ms(t.aliasMs), 8, 1)}` : '')
          + ` ${pad(ms(t.totalMs), 8, 1)}` + (what ? `  ; ${what}` : ''));
      });
      const timed = rows.filter(i => i.timing);
      const sum = k => timed.reduce((a, i) => a + (i.timing[k] || 0), 0);
      const avg = k => timed.length ? Math.round(sum(k) / timed.length) : null;
      const maxSubmit = timed.length ? Math.max(...timed.map(i => i.timing.submitMs || 0)) : 0;
      lines.push('-'.repeat(head.length));
      const aliasTotals = rows.reduce((m, i) => {
        const r = i.aliasResults; if (!r) return m;
        m.ok += r.ok; m.total += r.total + (r.dupes || 0); m.dupes += (r.dupes || 0); m.errors += (r.errors || []).length; return m;
      }, { ok: 0, total: 0, dupes: 0, errors: 0 });
      lines.push(`${pad('', 4)} ${pad(`${rows.length} item(s)`, nameW)} ${pad('avg', 8)} ${pad(ms(avg('loadMs')), 7, 1)} ${pad(ms(avg('settleMs')), 7, 1)} ${pad(ms(avg('fillMs')), 7, 1)} ${pad(ms(avg('submitMs')), 8, 1)}`
        + (anyAliases ? ` ${pad(`${aliasTotals.ok}/${aliasTotals.total}`, 9, 1)} ${pad(ms(avg('aliasMs')), 8, 1)}` : '')
        + ` ${pad(ms(avg('totalMs')), 8, 1)}`);
      const byStatus = rows.reduce((m, i) => { m[i.status] = (m[i.status] || 0) + 1; return m; }, {});
      // wall clock is NOT the sum of the item totals — workers overlap — so show
      // both: the sum is how much work happened, the wall clock is how long you
      // actually waited, and the gap between them is what concurrency bought.
      const wallMs = _runStartedAt ? Date.now() - _runStartedAt : 0;
      const fmt = m => (m >= 1000 ? (m / 1000).toFixed(1) + 's' : m + 'ms');
      // #512 (majkinetor): "in work summary at the end of the log, add what
      // was done the same as shown in collapsed queue (e.g. 2 link, isrc)" —
      // same categories the row itself shows (links / ISRC / disambiguation
      // / cover), aggregated across the whole run instead of per row.
      const totalLinks = rows.reduce((n, i) => n + (i.urls ? i.urls.length : 0), 0);
      const withIsrc = rows.filter(i => (i.isrcs || []).length).length;
      const withRename = rows.filter(i => i.rename).length;
      const withDisambiguation = rows.filter(i => i.disambiguation).length;
      const withCover = rows.filter(i => i.cover && i.cover.some(c => c.url)).length;
      const worked = [
        totalLinks ? `${totalLinks} link${totalLinks === 1 ? '' : 's'}` : '',
        withIsrc ? `isrc on ${withIsrc}` : '',
        withRename ? `rename on ${withRename}` : '',
        withDisambiguation ? `disambiguation on ${withDisambiguation}` : '',
        withCover ? `cover on ${withCover}` : '',
        aliasTotals.total ? `${aliasTotals.ok}/${aliasTotals.total} alias(es) on ${rows.filter(i => i.aliasResults).length}`
          + (aliasTotals.dupes ? ` (${aliasTotals.dupes} already present)` : '')
          + (aliasTotals.errors ? ` (${aliasTotals.errors} failed)` : '') : '',
      ].filter(Boolean).join(', ') || '—';
      log('info', `[run] run summary (all times ms)\n${lines.join('\n')}\n` +
        `total run time: ${fmt(wallMs)} wall clock` +
        (rows.length > 1 ? ` · ${fmt(sum('totalMs'))} of item work · avg ${fmt(Math.round(wallMs / rows.length))} per item` : '') + '\n' +
        `totals: ${Object.entries(byStatus).map(([k, v]) => `${v} ${k}`).join(', ')}; slowest submit ${maxSubmit}ms; ${cfg.workers} worker(s)\n` +
        `worked on: ${worked}` +
        (maxSubmit > 10000 ? `\nnote: submits this slow usually mean several workers submitted at once — MusicBrainz serialises edit submissions per user, so they queue behind each other. Fewer workers is often no slower overall.` : ''));
    }, 300);
  }
  // #476: with no authenticated session, every worker's /edit navigation gets
  // redirected to MB's login page — which, unlike the edit page itself, DOES
  // refuse to be framed, so the iframe shows browser chrome ("Firefox Can't
  // Open This Page") and each item just times out 15s later as "edit page
  // never loaded". That's true of every item in the queue at once, so check
  // once, up front, instead of letting the whole batch burn through it.
  // The panel's own tab is a normal top-level MB page (never framed), so this
  // reads the SAME login link MB's header always shows when logged out —
  // confirmed absent once logged in.
  function isLoggedIn() { return !document.querySelector('a[href^="/login?"], a[href="/login"]'); }
  /* #551 (chaban-mb): "Sometimes MusicBrainz will present a small proof-of-work
     challenge instead of the requested page. If that happens the Falcon session
     from Harmony is briefly run and after being served the requested page the
     session is 'lost', i.e. the dialog is not shown again."

     The challenge is served AT the requested URL — `?falcon=<token>` and all —
     solves a SHA-256 puzzle in JavaScript, POSTs to /__meb_verify, and only then
     hands over the real page. So Falcon booted on that interstitial, read the
     token, DELETED it (parseUrlParam consumes it deliberately, so a reload
     cannot queue the same batch twice), mounted a panel nobody ever sees, and
     was navigated away a moment later. The real page then booted with the token
     already gone — which is exactly the "session is lost" he describes.

     Recognised by two things that are in the SERVED HTML, and so already parsed
     by the time a userscript runs at document-idle: the <title>, and the
     <noscript> sentinel. The <form> and its /__meb_verify action are built by
     the challenge's own script and are not dependable.

     ⚠ Do NOT test for "/__meb_verify" appearing in an inline script. Ordinary
     MusicBrainz pages carry a beacon that posts to that same endpoint, so that
     check matches EVERY page — measured here: it fired on the release page, the
     edit page and the site root alike, which would have disabled Falcon
     everywhere. Caught only because the test asserted the absence of false
     positives as well as the presence of the fix. */
  const VERIFY_TITLE_RE = /^\s*Verifying your browser\s*$/i;
  const VERIFY_NOSCRIPT_RE = /JavaScript is required to access this page/i;
  function isVerifyInterstitial(doc) {
    const d = doc || document;
    try {
      if (VERIFY_TITLE_RE.test(d.title || '')) return true;
      return [...d.querySelectorAll('noscript')].some(n => VERIFY_NOSCRIPT_RE.test(n.textContent || ''));
    } catch (e) { return false; }   // cross-origin frame — not our problem to classify
  }
  // #517 (majkinetor, live: "Revert stagger too, it worked before without
  // it, I am not going to wait 1s between starts") — tried staggering
  // worker starts (350ms, then widened to 1000ms) to reduce main-thread/
  // network contention, but majkinetor confirmed with an actual recording
  // — worker's edit page visibly loaded and was submittable in 2-3s, yet
  // Falcon's own "is it loaded" check still sat waiting the full timeout —
  // that this is a genuine detection bug, not a timing/contention issue
  // staggering could ever fix. Reverted to spawning all N workers at once,
  // same as before any of this.
  function spawnWorkersStaggered(count) {
    for (let i = 0; i < count; i++) { const card = spawnWorkerCard(); if (card) workerLoop(card); }
  }
  // #508 follow-up (majkinetor, live: auto-started a Harmony import with 6
  // workers configured, only 1 ever ran): start()'s worker count is
  // Math.min(cfg.workers, queued-at-that-instant) — correct for a queue
  // that's fully populated before Start is pressed, but a Harmony release
  // with ISRC-only recordings (no plain external-link actions to zip them
  // onto) queues its cover/release item SYNCHRONOUSLY and its recordings
  // ASYNCHRONOUSLY (resolveIsrcFallback fetches the real tracklist first) —
  // auto-start fired in between, seeing only 1 queued item, so only 1
  // worker ever spawned for the other 11 that arrived a moment later.
  // Called from addToQueue() whenever it adds anything while a run is
  // already active, this brings the spawned count up to what the CURRENT
  // queue actually calls for, regardless of what triggered the addition
  // (ISRC fallback, a mid-run import, anything).
  // #536 follow-up (majkinetor, live log): a Harmony import auto-started, ran
  // for 534ms, reported "release … — skipped, nothing filled in", and finished
  // — while its cover pick was still measuring and its 10 ISRC-only recordings
  // had not been resolved yet. Both arrived a second later, to a run that was
  // already over. topUpWorkers only helps a run that is still going.
  //
  // So the queue now says when it is still growing/settling, and auto-start
  // waits for that instead of racing it. Measuring every cover candidate (the
  // fix for the wrong-resolution pick) made this window seconds wide; before
  // that it was often zero, which is why it took this long to show up.
  const _settling = new Set();
  function trackSettling(promise) {
    if (!promise || typeof promise.then !== 'function') return promise;
    _settling.add(promise);
    promise.catch(() => {}).finally(() => _settling.delete(promise));
    return promise;
  }
  async function whenQueueSettles(timeoutMs) {
    const deadline = Date.now() + (timeoutMs || 20000);
    while (_settling.size && Date.now() < deadline) {
      await Promise.race([
        Promise.allSettled([..._settling]),
        wait(500),
      ]);
    }
    if (_settling.size) dbg('[queue]', `${_settling.size} enrichment(s) still in flight after the settle wait — starting anyway`);
  }
  function topUpWorkers() {
    if (!running) return;
    const remaining = queue.filter(i => i.status === 'queued' && !_disabledTypes.has(i.entityType)).length;
    const target = Math.min(cfg.workers, remaining);
    const toSpawn = target - workerCards.length;
    if (toSpawn <= 0) return;
    log('info', `queue grew — topping up from ${workerCards.length} to ${target} worker(s)`);
    spawnWorkersStaggered(toSpawn);
  }
  function start() {
    if (running) return;
    if (!isLoggedIn()) {
      alert(`${NAME}: you're not logged into MusicBrainz on this tab. Log in, then reload this page and Start again — an unauthenticated run can't submit any edits.`);
      log('warn', 'refused to start — not logged into MusicBrainz');
      return;
    }
    if (!queue.some(i => i.status === 'queued')) { log('warn', 'nothing queued'); return; }
    // #497: everything queued is a toggled-off type — nothing would actually run.
    if (!queue.some(i => i.status === 'queued' && !_disabledTypes.has(i.entityType))) { log('warn', 'nothing queued that isn\'t excluded by a toggled-off type chip'); return; }
    running = true;
    if (_autoStartTimer) { clearInterval(_autoStartTimer); _autoStartTimer = null; }   // #829: started by hand or by it, the countdown is over
    _runStartedAt = Date.now();
    if (_closedClean) { _closedClean = false; removeLauncher(); }   // back to the usual icon
    ensureLauncher();   // a run started on a page without the icon gets it, the way back to the panel
    // one log per run — majkinetor: "I DON'T WANT LOGS FROM OTHER RUNS"
    newSession(`${queue.filter(i => i.status === 'queued').length} queued, ${cfg.workers} worker(s), ${location.href}`);
    // #508 follow-up (majkinetor, live: "BTW, list options in the log, I had
    // Add covers only when there aren't any enabled here") — a log dump
    // alone doesn't say which toggles were active, which matters for
    // reading a run's behavior back later (this exact bug report needed it).
    log('info', `options: hide-icon=${cfg.hideLauncher ? 'on' : 'off'}, cover-only-if-none=${cfg.coverOnlyIfNone ? 'on' : 'off'}, skip-harmony-covers=${cfg.skipHarmonyCovers ? 'on' : 'off'}, auto-send-harmony=${cfg.autoSendFromHarmony ? 'on' : 'off'}, auto-start-harmony=${cfg.autoStartHarmonyImport ? `on (${cfg.autoStartDelayS} s)` : 'off'}, picard=tport ${PICARD_PORT}, auto-send ${cfg.sendToPicard ? 'on' : 'off'}`);
    suspendNameLookups();   // cosmetic lookups must not eat the workers' rate-limit budget
    startHeartbeat();
    const need = Math.min(cfg.workers, queue.filter(i => i.status === 'queued').length);
    log('info', `starting ${need} worker(s) for ${queue.filter(i => i.status === 'queued').length} queued item(s)`);
    Log.keep();   // a run that got this far is worth reading back
    spawnWorkersStaggered(need);
    updateRunBtn();
    renderProgress();
  }
  // Asked for by the falcon:run that started this run (closeWhenDone): hide the panel when
  // every item settled as done or skipped. A failed, partial or manual one keeps it open.
  let _closeWhenDone = false, _closedClean = false;
  function maybeClosePanelAfterRun() {
    if (!_closeWhenDone) return;
    _closeWhenDone = false;
    const bad = queue.filter(i => ['failed', 'partial', 'manual'].includes(i.status)).length;
    if (bad) { log('info', `panel left open: ${bad} item(s) not fully done`); return; }
    if (panel) panel.style.display = 'none';
    _closedClean = true;
    removeLauncher(); ensureLauncher();   // rebuilt green, as after #588's reload
    log('info', 'panel closed: the run that asked for it finished with every item done');
  }
  function stop() { _closeWhenDone = false; running = false; stopHeartbeat(); resumeNameLookups(); resolveMissingNames(); log('info', 'stopping — in-flight items finish, no new ones start'); updateRunBtn(); renderProgress(); }

  /* ════════════════════════ UI ════════════════════════ */
  let launcher = null;
  // #508 (majkinetor): "Hide MB icon" — the floating corner launcher is
  // optional; the panel is still reachable via Ctrl+Alt+F either way (that
  // shortcut listener is independent of this button existing at all).
  function removeLauncher() { if (launcher) { launcher.remove(); launcher = null; } }
  // #675 (majkinetor): the launcher stands down on MusicBrainz's own release
  // editor — /release/add and /release/<mbid>/edit. That full-screen Knockout
  // app is Apollo Editor's territory, and Falcon can't act on the edit the human
  // is making there (it drives release workers inside iframes, where @noframes
  // keeps this script out), so a second corner icon beside Apollo's is only
  // clutter. The panel is still one Ctrl+Alt+F away.
  function onReleaseEditorPage(path = location.pathname) {
    return /^\/release\/(add|[0-9a-f-]{36}\/edit)\/?$/i.test(path);
  }
  // majkinetor, 2026-10-29: the icon only where Falcon can queue something from the page — the
  // overview of a release, a release group or a series (its "Add from …" menu), never an edit
  // page. Elsewhere only while a run goes or just ended clean in this tab, the way back to it.
  // The specs open the panel from the icon on any page, so under the test hooks only #675 holds.
  const LAUNCHER_PATHS = '^/(release|release-group|series|label)/[0-9a-fA-F-]{36}/?$';
  function launcherPage(path) { return new RegExp(LAUNCHER_PATHS).test(path); }
  function launcherWanted() {
    if (onReleaseEditorPage()) return false;
    if (mbuTestHooks()) return true;
    return launcherPage(location.pathname) || running || _closedClean || reloadedAfterImportHere();
  }
  function ensureLauncher() {
    if (cfg.hideLauncher || !launcherWanted()) { removeLauncher(); return; }
    if (launcher) return;
    launcher = document.createElement('button');
    launcher.type = 'button'; launcher.id = 'falcon-launcher';
    // Event Horizon moves between pages without loading them: the dock hides the icon on the others
    if (!mbuTestHooks() && !running && !_closedClean) launcher.dataset.mbCornerPaths = LAUNCHER_PATHS;
    launcher.dataset.tip = `${NAME} — bulk MusicBrainz editor\nClick / Ctrl+Alt+F: open the panel\nRight-click: settings`;
    launcher.dataset.mbCorner = 'br'; launcher.dataset.mbCornerOrder = '90'; launcher.dataset.mbCornerLabel = 'Falcon';   // lowest priority: furthest from the corner
    // #588: a page Falcon reloaded after a clean run wears a green icon instead
    // of the usual translucent one — majkinetor's ask was to be able to pick
    // that tab out of many. It is also the only visible trace that the reload
    // happened at all, since the page it lands on looks like any other.
    // The same green when the panel closed itself after a clean run (closeWhenDone), so
    // that tab stands out the same way; it lasts until the next run starts.
    const done = reloadedAfterImportHere() || _closedClean;
    const rest = done ? '1' : '.55';
    /* ⚠ Literal colours with the tokens only as an override, NOT var() alone:
       MBU_TOKENS is injected by ensurePanel(), and the launcher exists long
       before any panel does — so on a page where the panel was never opened
       every var() here resolves to nothing and the "green" icon comes out
       fully transparent. Measured exactly that way before this line said so.
       A solid fill rather than the pale --mbu-ok-bg tint, because the ask is to
       spot this tab among many at a glance. */
    launcher.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:2147483000;width:40px;height:40px;border-radius:50%;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;'
      // literal, not var(--mbu-ok): once the panel has injected the tokens, the dark
      // theme's --mbu-ok is a darker mix, and a self-closed panel's icon came out a
      // different green from a reloaded page's
      + (done ? 'background:#1f9d6b;color:#fff;box-shadow:0 0 0 2px #9bd3b6,0 2px 10px rgba(31,157,107,.45);'
        : 'background:transparent;box-shadow:none;')
      + `transition:background .15s,transform .1s;opacity:${rest}`;
    if (done) launcher.dataset.tip = `${NAME} — ${_closedClean ? 'closed itself' : 'reloaded this page'} after a clean run\nClick / Ctrl+Alt+F: the log\nRight-click: settings`;
    const img = document.createElement('img'); img.src = ICON_URL; img.alt = ''; img.style.cssText = 'width:34px;height:34px;display:block;pointer-events:none'; launcher.appendChild(img);
    launcher.onmouseenter = () => { launcher.style.transform = 'scale(1.08)'; launcher.style.opacity = '1'; };
    launcher.onmouseleave = () => { launcher.style.transform = 'scale(1)'; launcher.style.opacity = rest; };
    launcher.onclick = () => togglePanel();
    launcher.oncontextmenu = e => { e.preventDefault(); showPanel(); setTab('options'); };   // #695: right-click on every corner launcher opens its settings
    document.body.appendChild(launcher);
    mbRestackCorner('br');
  }

  let panel = null, tab = 'queue';
  // Standing rule across every script here (Art Station is the reference): a
  // toolbar's labelled buttons collapse to icon-only rather than wrapping, with
  // the tooltips carrying the meaning. Falcon needs it more than most — the
  // panel is a 460px box the user can drag-resize and maximize, so its three
  // bars go from roomy to cramped constantly.
  //
  // Widths are summed rather than read off scrollWidth: these bars use flex:1
  // spacers (the progress bar, `margin-left:auto`), which absorb the overflow
  // and make scrollWidth/offsetTop-based detection report a comfortable fit
  // right up until it wraps.
  function fitBar(bar) {
    if (!bar) return;
    bar.classList.remove('falcon-compact');            // measure with full labels
    const kids = [...bar.children];
    const gap = parseFloat(getComputedStyle(bar).gap) || 8;
    let need = gap * Math.max(0, kids.length - 1);
    kids.forEach(el => { if (!el.id || el.id !== 'falcon-progress-wrap') need += el.id === 'falcon-type-chips-in' ? el.scrollWidth : el.offsetWidth; });   // the chips shrink to fit: count what they hold
    bar.classList.toggle('falcon-compact', need > bar.clientWidth - 20);   // minus h-padding
  }
  function fitBars() {
    if (!panel) return;
    panel.querySelectorAll('.falcon-bar').forEach(fitBar);
    fitAliases();
  }
  // A closed row's aliases: those that fit whole, then +N. The first always stays, cut when it has to be.
  // All are measured before any is changed, so a long queue is laid out once.
  function fitAliases() {
    const rows = [...panel.querySelectorAll('.falcon-sals')];
    rows.forEach(r => { r.classList.remove('falcon-cut'); [...r.children].forEach(c => { c.hidden = c.className === 'falcon-sal-more'; }); });
    const GAP = 10, MORE = 26;
    rows.map(r => ({ r, w: r.clientWidth, ws: [...r.querySelectorAll('.falcon-sal')].map(a => a.offsetWidth) })).forEach(({ r, w, ws }) => {
      if (!w) return;   // hidden: fitted when shown
      const fits = k => ws.slice(0, k).reduce((a, x) => a + x + GAP, -GAP) + (k < ws.length ? GAP + MORE : 0) <= w;
      let k = ws.length;
      while (k > 1 && !fits(k)) k--;
      r.classList.toggle('falcon-cut', !fits(k));
      r.querySelectorAll('.falcon-sal').forEach((a, i) => { a.hidden = i >= k; });
      const more = r.querySelector('.falcon-sal-more');
      more.hidden = k === ws.length; more.textContent = k < ws.length ? `+${ws.length - k}` : '';
    });
  }

  function ensurePanel() {
    if (panel) return;
    const style = document.createElement('style');
    // tokens first, then the shared components, then Falcon's own rules — the
    // token block has to be in the same sheet or every var() below resolves to
    // nothing (#562)
    style.textContent = MBU_TOKENS + mbuUiCss() + [
      // #532 follow-up (majkinetor): "disamb. comment hint looks like its normal
      // text". Both meta inputs are styled identically — the ISRC one only READ
      // as a hint because it happens to be monospace, so the disambiguation one
      // looked like a value already typed in. Placeholders say so explicitly now
      // (and MusicBrainz's own page CSS was darkening the browser default).
      '#falcon-panel input::placeholder{color:var(--mbu-text-weak);font-style:italic;opacity:1}',
      '.falcon-bar.falcon-compact .falcon-bt{display:none}',
      // #663: the open tab is marked; the select-all box and the selection count head the rows
      '#falcon-hdr .falcon-tab{border-bottom:2px solid transparent!important;padding:2px 4px}',
      'html.falcon-dragging iframe{pointer-events:none!important}',   // the window's drag, over the workers
      '#falcon-hdr .falcon-tab.falcon-tab-on{border-bottom-color:var(--mbu-warn)!important;font-weight:700}',
      // #705: the shared log viewer fills the Log tab
      '#falcon-body-log>.mbu-logemb{flex:1 1 auto;min-height:0}',
      '.falcon-selhead{display:inline-flex;align-items:center;gap:6px}',
      'th.falcon-selhead{display:table-cell}',
      // the titles start where the values' text does: the cell's 4px plus the input's 7px padding and 1px border
      '.falcon-grid th:not(.falcon-selhead){padding-left:12px!important}',
      // the header icon sits over the row icons: centred, no title padding
      '.falcon-grid th.falcon-videohead{padding:6px 0!important;text-align:center}',
      '.falcon-grid th.falcon-videohead>input{margin:0!important;width:18px!important;height:18px!important;vertical-align:middle}',
      '.falcon-selhead .falcon-selcount{color:var(--mbu-warn);font-weight:700;font-size:11px}',
      '.falcon-xp{border:none;background:none!important;cursor:pointer;color:var(--mbu-text-dim);font-size:13px;line-height:1;width:20px;height:20px;padding:0;display:inline-flex;align-items:center;justify-content:center}',
      '.falcon-lbl .falcon-lplus{border:none;background:none!important;cursor:pointer;color:var(--mbu-ok);font-size:13px;line-height:1;padding:0 0 0 5px}',
      '.falcon-grid .falcon-gsum{font-size:10px;color:var(--mbu-text-weak);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.falcon-grid tr.falcon-sub>td{padding:4px 4px 8px 0!important}',
      '.falcon-grid .falcon-form{grid-template-columns:92px minmax(0,1fr);column-gap:4px;padding:2px 0 0}',
      '.falcon-grid td,.falcon-grid th{border-bottom-color:var(--mbu-border)!important}',
      '#falcon-queue-list{scrollbar-width:thin}',
      '#falcon-queue-list::-webkit-scrollbar{width:8px;height:8px}',
      '#falcon-queue-list::-webkit-scrollbar-thumb{background:var(--mbu-border);border-radius:4px}',
      '.falcon-lhead{position:sticky;top:0;z-index:1;background:var(--mbu-bg);padding:4px 0;border-bottom:1px solid var(--mbu-border)}',
      '.falcon-als{display:flex;flex-direction:column;gap:3px;min-width:0;align-items:stretch}',
      '.falcon-al{display:grid;grid-template-columns:minmax(0,1fr) 64px 18px;gap:6px;align-items:center}',
      '.falcon-al input.falcon-alias-loc{font-family:var(--mbu-font-mono);font-size:10.5px!important}',
      '.falcon-al .falcon-alias-del{border:none;background:none!important;cursor:pointer;color:var(--mbu-text-weak);padding:0}',
      '.falcon-alias-plus{align-self:flex-start;border:1px solid var(--mbu-border);background:none!important;color:var(--mbu-ok);cursor:pointer;border-radius:9px;font-size:11px;line-height:1;padding:1px 0;width:20px}',
      '.falcon-ln{grid-template-columns:minmax(0,1fr) auto 20px 18px!important}',
      '.falcon-ln a.falcon-lst{text-align:center;text-decoration:none;font-size:11px}',
      '.falcon-ln-new>input.falcon-link-new{grid-column:1 / -1}',
      '.falcon-ltb{display:inline-flex;align-items:center;padding:0 3px 0 0!important}',
      '.falcon-lt select{appearance:none;-webkit-appearance:none;border:none!important;background:transparent!important;color:inherit;font:inherit;font-size:9.5px;padding:0 0 0 6px!important;cursor:pointer;max-width:130px;min-width:0}',
      '.falcon-lt{gap:2px!important}',
      '.falcon-lt .falcon-ltb{padding:0 2px 0 0!important;flex:0 0 auto}',
      '.falcon-lt .falcon-ltb button{padding:0 1px 0 2px!important}',
      '.falcon-ltb-new{outline:1px dashed var(--mbu-ok)}',
      '.falcon-lauto{background:none!important;color:var(--mbu-text-weak)!important;font-style:italic}',
      '.falcon-link-type-add{border:1px solid var(--mbu-border);background:none!important;color:var(--mbu-ok);cursor:pointer;border-radius:9px;font-size:11px;line-height:1;padding:1px 0;width:20px}',
      '.falcon-ln input.falcon-link-url{padding:2px 6px!important;font-size:11px}',
      '.falcon-lt span button{border:none;background:none!important;color:inherit;cursor:pointer;padding:0 0 0 3px;font-size:9px;line-height:1}',
      '.falcon-ln .falcon-link-del{border:none;background:none!important;cursor:pointer;color:var(--mbu-text-weak);padding:0}',
      // #663: the open row is a labelled form (list view), or every row is one grid line
      '.falcon-form{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:5px 10px;align-items:center;padding:4px 6px 9px 30px;font-size:11px}',
      '.falcon-form>.falcon-lbl{color:var(--mbu-text-weak);text-align:right;font-size:10.5px;white-space:nowrap}',
      '.falcon-form input[type=text],.falcon-grid input[type=text]{width:100%;box-sizing:border-box;min-width:0;font-size:11px;padding:3px 7px;border:1px solid var(--mbu-border);border-radius:4px}',
      '.falcon-form input.falcon-isrc-input,.falcon-grid input.falcon-isrc-input,.falcon-form input.falcon-barcode-input,.falcon-form input.falcon-event-input,.falcon-form input.falcon-tracks-input,.falcon-form input.falcon-length-input,.falcon-grid input.falcon-length-input{font-family:var(--mbu-font-mono)}',
      '.falcon-form input.falcon-renamed{border-color:var(--mbu-accent)}',
      '.falcon-chips{display:flex;align-items:center;gap:5px;flex-wrap:wrap;min-width:0}',
      '.falcon-chips>input[type=text]{flex:1 1 140px;width:auto}',
      '.falcon-chip{display:inline-flex;align-items:center;gap:3px;background:var(--mbu-bg-raised);border:1px solid var(--mbu-border);border-radius:10px;padding:0 3px 0 7px;max-width:100%;white-space:nowrap}',
      '.falcon-chip .falcon-loc{font-size:9.5px;color:var(--mbu-text-weak)}',
      '.falcon-chip button{border:none;background:none!important;cursor:pointer;color:var(--mbu-text-weak);font-size:10px;line-height:1;padding:2px 3px}',
      '.falcon-links{display:flex;flex-direction:column;gap:2px;min-width:0}',
      '.falcon-ln{display:grid;grid-template-columns:12px 62px minmax(0,1fr) auto;gap:6px;align-items:center}',
      '.falcon-ln .falcon-svc{font-size:9.5px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--mbu-text-weak);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.falcon-ln a{color:var(--mbu-info);text-decoration:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.falcon-lt{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}',
      '.falcon-lt span{font-size:9.5px;padding:0 7px;border-radius:9px;background:var(--mbu-ok-bg);color:var(--mbu-ok);white-space:nowrap}',
      '.falcon-more{border:none;background:none!important;color:var(--mbu-accent-text);cursor:pointer;font-size:10.5px;padding:0;align-self:flex-start}',
      '.falcon-video-lbl{display:inline-flex;align-items:center;gap:6px;color:var(--mbu-text-dim);cursor:pointer}',
      // #1225: the barcode field and its none box
      '.falcon-bc{display:flex;align-items:center;gap:8px;min-width:0}.falcon-bc>input[type=text]{flex:1}',
      '.falcon-nobc-lbl{display:inline-flex;align-items:center;gap:4px;color:var(--mbu-text-dim);cursor:pointer;white-space:nowrap;font-size:11px}',
      '.falcon-grid{width:100%;border-collapse:collapse;font-size:11px;table-layout:fixed}',
      '.falcon-grid th{position:sticky;top:0;z-index:1;background:var(--mbu-bg);text-align:left;font-weight:500;font-size:9.5px;text-transform:uppercase;letter-spacing:.05em;color:var(--mbu-text-weak);padding:6px 4px;border-bottom:1px solid var(--mbu-border);white-space:nowrap}',
      '.falcon-grid td{overflow:hidden;padding:2px 4px;border-bottom:1px solid var(--mbu-border-soft);vertical-align:middle}',
      '.falcon-grid td:has(>.falcon-video-input){padding:2px 0;text-align:center;overflow:visible}',
      '.falcon-grid input.falcon-video-input{margin:0!important;flex:none;width:18px!important;height:18px!important}',   // #663: the checked Video box was clipped on its right
      '.falcon-grid input[type=text]{border-color:transparent;background:transparent!important}',
      '.falcon-grid input[type=text]:hover{border-color:var(--mbu-border)}',
      '.falcon-grid input[type=text]:focus{border-color:var(--mbu-accent);background:var(--mbu-bg-sunken)!important}',
      '.falcon-grid .falcon-chips{flex-wrap:nowrap;overflow:hidden}',
      '.falcon-grid .falcon-chips>input[type=text]{flex:1 1 70px;min-width:60px}',
      '.falcon-grid-links{border:none;background:none!important;color:var(--mbu-info);cursor:pointer;font-size:11px;padding:2px 4px;white-space:nowrap}',
      '.falcon-grid tr.falcon-sub>td{padding:4px 8px 8px 40px;background:var(--mbu-bg-sunken)}',
      '.falcon-bar button{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}',
      // Borderless (majkinetor: "its too intrusive"). A row of boxed native
      // buttons competes with the queue list, which is the actual content. The
      // affordance moves to hover, so a button still reads as a button when you
      // go for it without drawing a frame around itself the rest of the time.
      // #falcon-run keeps its solid fill — it sets background inline, which wins
      // over this, and the primary action should stay the loud one.
      // min-height matters: the native border was quietly providing 4px of the
      // hit area, so dropping it shrank these to 16px tall. Targets stay
      // generous whether or not there's a box drawn around them (#419).
      '.falcon-bar button{background:none;border:none;border-radius:4px;color:inherit;padding:3px 8px;min-height:22px}',
      '.falcon-bar button:hover:not(:disabled){background:rgba(0,0,0,.08)}',
      '.falcon-bar button:active:not(:disabled){background:rgba(0,0,0,.14)}',
      // disabled used to read as a greyed box; with no box it has to fade instead
      '.falcon-bar button:disabled,.falcon-bar button[aria-disabled="true"]{opacity:.4;cursor:default}',
      '.falcon-bar .falcon-bi{display:inline-flex;line-height:1}',
      // with the label gone the button would shrink to a sliver of glyph, so
      // give the icon-only state a real hit area (no tiny targets — #419).
      '.falcon-bar.falcon-compact button{min-width:26px;justify-content:center}',
      // #519 (majkinetor): "Just like with CH and Apollo (#412) lets have
      // progress bar flashing while operation is in process as a visual
      // marker that operation is in progress." Same pulsing-background idea
      // as #412's toolbars.
      // #519 follow-up (majkinetor, live: "It doesn't work") — the pulse was
      // on #falcon-progress-bar, the FILL, which sits at 0% width (0px, no
      // visible box at all) for as long as nothing has finished yet — a
      // filter on an invisible box is itself invisible. Moved to the TRACK
      // behind it, which is always full width regardless of progress %.
      // #546 (majkinetor): "On a release with lots of recordings, it appears
      // nothing happen when you use 'Add from release' … it takes around 20s
      // to load all. The only way to tell is that Add from release button is
      // grayed - nothing else happens, including log." A disabled button reads
      // as "not available", not as "working" — so a busy toolbar button spins.
      // The glyph is hidden with font-size:0 rather than replaced, so the
      // icon-only collapsed state (#419/toolbar rule) keeps its hit area.
      // a closed row's aliases (fitAliases)
      '.falcon-sum{flex:1;min-width:0;display:flex;align-items:baseline;gap:10px}.falcon-sum>span:not(.falcon-sals){flex:0 1 auto!important;max-width:60%}',
      '.falcon-sals{flex:1 1 0;min-width:0;display:flex;align-items:baseline;gap:10px;overflow:hidden;white-space:nowrap;color:var(--mbu-text)}.falcon-sals [hidden]{display:none}',
      '.falcon-sal{flex:0 0 auto}.falcon-sal i{font-style:normal;font-size:9.5px;color:var(--mbu-text-weak)}.falcon-sal-more{flex:0 0 auto;color:var(--mbu-text-dim)}',
      '.falcon-cut .falcon-sal{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}',
      // #1236: the Translate menu
      '.falcon-aimenu{position:fixed;z-index:2147483647;box-sizing:border-box;width:230px;background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.2);padding:8px 10px;font:12px var(--mbu-font);color:var(--mbu-text)}',
      '.falcon-ai-h{display:flex;align-items:baseline;justify-content:space-between;font-weight:600;margin-bottom:6px}',
      '.falcon-aimenu button{background:none!important;border:none;color:inherit;font:inherit;cursor:pointer;border-radius:4px}.falcon-aimenu button:disabled{opacity:.4;cursor:default}',
      '.falcon-aimenu .falcon-ai-copy{font-weight:400;font-size:11px;color:var(--mbu-accent-text);padding:2px 0}',
      '.falcon-ai-lang{display:flex;align-items:center;gap:6px;margin-bottom:6px;color:var(--mbu-text-dim)}.falcon-ai-lang input{width:6ch;box-sizing:content-box;font:inherit;padding:2px 5px;border:1px solid var(--mbu-border);border-radius:4px;background:var(--mbu-bg);color:var(--mbu-text)}',
      '.falcon-aimenu .falcon-ai-row{display:flex;align-items:center;gap:8px;width:100%;padding:5px 6px;text-align:left}.falcon-aimenu .falcon-ai-row:hover:not(:disabled){background:var(--mbu-bg-sunken)!important}.falcon-aimenu .falcon-ai-last{font-weight:600}',
      '.falcon-ai-ic{width:16px;height:16px;border-radius:3px}.falcon-ai-foot{margin-top:6px;font-size:11px;color:var(--mbu-text-weak)}',
      '@keyframes falcon-spin{to{transform:rotate(360deg)}}',
      '.falcon-bar button.falcon-busy{opacity:1;cursor:progress}',
      '.falcon-bar button.falcon-busy .falcon-bi{font-size:0;width:11px;height:11px;box-sizing:border-box;'
        + 'border:2px solid rgba(27,42,74,.25);border-top-color:#1b2a4a;border-radius:50%;animation:falcon-spin .7s linear infinite}',
      '@keyframes falcon-progress-pulse{0%,100%{background:var(--mbu-bg-sunken)}50%{background:var(--mbu-ok-bg)}}',
      '#falcon-progress-track.falcon-running{animation:falcon-progress-pulse 1.1s ease-in-out infinite}',
      // a phone: the grid keeps readable columns and scrolls sideways; bars stay inside the screen
      '@media (max-width:640px){#falcon-panel .falcon-grid{min-width:560px}#falcon-queue-list{scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}'
        + '#falcon-panel .falcon-bar{flex-wrap:wrap;row-gap:4px}#falcon-hdr{flex-wrap:wrap}#falcon-panel{resize:none!important}}',
    ].join('\n');
    document.head.appendChild(style);
    panel = document.createElement('div'); panel.id = 'falcon-panel';
    // #495 (majkinetor, live: "if I first maximize the page, it doesn't go
    // empty... in unmaximized state it is simply moved off window" —
    // reproduced: the panel's own box was rendering as short as ~170px,
    // squeezing every row onto one sliver instead of showing normally).
    // Root cause: `max-height` alone doesn't give a `display:flex` column an
    // actual height to distribute — without a real `height`, #falcon-queue-list's
    // `flex:1` has no space to grow into and the whole panel just shrinks to
    // its non-flexible children's content size, which collapses hard on a
    // smaller viewport/queue. A real `height` alongside the existing
    // `max-height` cap fixes it (viewport-capped either way, just no longer
    // degenerate on the way there).
    // #508 (majkinetor): "make window resizable" — native CSS resize (a drag
    // grip in the bottom-right corner); needs overflow != visible, which the
    // panel already has. min-width/min-height keep it from collapsing into
    // the flex column laid out below.
    // #513 (majkinetor): "Make window wider if needed to fit the chips" — the
    // header can now carry up to 4 status chips (failed/partial/manual/
    // skipped, once #513's own follow-up added skipped to the list) — even
    // 600px clipped the 4th chip against the tab buttons (measured live).
    panel.style.cssText = 'display:none;flex-direction:column;position:fixed;z-index:2147483647;left:50%;top:50%;transform:translate(-50%,-50%);width:700px;max-width:90vw;height:70vh;max-height:70vh;min-width:340px;min-height:320px;resize:both;background:var(--mbu-bg);color:var(--mbu-text);border-radius:8px;font:12px -apple-system,Segoe UI,Arial,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.28);border:1px solid var(--mbu-border);overflow:hidden';
    panel.innerHTML = `
      <div id="falcon-hdr" style="display:flex;align-items:center;gap:6px;padding:8px 10px;background:#1b2a4a;color:#fff;cursor:move;user-select:none">
        <span style="display:flex;color:var(--mbu-warn)">${ICON}</span>
        <span style="flex:0 0 auto;font-weight:700">${NAME}</span>
        <div id="falcon-status-chips" style="display:flex;gap:5px;flex:1;overflow-x:auto;overflow-y:hidden;min-width:0"></div>
        <button type="button" id="falcon-tab-queue" class="falcon-tab" style="background:none;border:none;color:#fff;cursor:pointer;font:inherit">Queue</button>
        <button type="button" id="falcon-tab-workers" class="falcon-tab" style="background:none;border:none;color:#fff;cursor:pointer;font:inherit">Workers</button>
        <button type="button" id="falcon-tab-log" class="falcon-tab" style="margin-right:14px;background:none;border:none;color:#fff;cursor:pointer;font:inherit">Log</button>
        <button type="button" id="falcon-tab-options" class="falcon-tab" data-tip="Options" style="background:none;border:none;color:#fff;cursor:pointer;font:inherit;font-size:14px">${MBU_CFG_ICON}</button>
        <button type="button" id="falcon-maximize" data-tip="Maximize" style="background:none;border:none;color:#fff;cursor:pointer;font:inherit;font-size:14px">⛶</button>
        <button type="button" id="falcon-close" style="background:none;border:none;color:#fff;cursor:pointer;font:inherit;font-size:14px">✕</button>
      </div>
      <div id="falcon-body-queue" style="padding:0;overflow:hidden;flex:1;display:flex;flex-direction:column">
        <div id="falcon-queue-toolbar" class="falcon-bar" style="display:flex;align-items:center;gap:10px;padding:6px 10px;border-bottom:1px solid var(--mbu-border);font-size:11px;color:var(--mbu-text);flex:0 0 auto">
          <button type="button" id="falcon-add-page" data-tip="Add this release's entities to the queue\nAs empty rows, to edit" style="padding:2px 8px;cursor:pointer;display:none"><span class="falcon-bi">+</span><span class="falcon-bt">Add from release</span></button>
          <button type="button" id="falcon-translate" data-tip="Translate this release's titles with an AI chat\nThe answer becomes aliases\nClick: pick the chat and the language\nRight-click: the last chat used" style="padding:2px 8px;cursor:pointer;display:none"><span class="falcon-bi">✦</span><span class="falcon-bt">Translate</span></button>
          <button type="button" id="falcon-import" data-tip="Load a queue from a JSON file
Ctrl+V: paste its JSON, anywhere in this window" style="padding:2px 8px;cursor:pointer"><span class="falcon-bi">↓</span><span class="falcon-bt">Import</span></button>
          <button type="button" id="falcon-paste-mbids" data-tip="Add entities by their MBIDs
One per line, as empty rows, to edit" style="padding:2px 8px;cursor:pointer"><span class="falcon-bi">#</span><span class="falcon-bt">Paste MBIDs</span></button>
          <button type="button" id="falcon-export" data-tip="Save the queue to a JSON file\nWith each item's outcome" style="margin-left:auto;padding:2px 8px;cursor:pointer"><span class="falcon-bi">↑</span><span class="falcon-bt">Export</span></button>
          <input type="file" id="falcon-import-file" accept="application/json,.json" style="display:none" />
        </div>
        <div id="falcon-type-chips" class="falcon-bar" style="display:flex;align-items:center;gap:6px;padding:6px 10px;border-bottom:1px solid var(--mbu-border);font-size:11px;flex:0 0 auto">
          <span id="falcon-type-chips-in" style="display:flex;gap:6px;flex-wrap:nowrap;overflow:hidden;min-width:0"></span>
          <button type="button" id="falcon-remove-selected" data-tip="Click: remove the selected rows from the queue\nRight-click: clear the queue" style="margin-left:auto;padding:2px 8px;cursor:pointer"><span class="falcon-bi">🗑</span><span class="falcon-bt">Remove selected</span></button>
          <button type="button" id="falcon-view-toggle" style="padding:2px 8px;cursor:pointer" data-tip="Switch between the list and the grid"><span class="falcon-bi">▦</span><span class="falcon-bt">Grid</span></button>
        </div>
        <div id="falcon-queue-list" style="overflow:auto;flex:1;padding:0 10px"></div>
        <div id="falcon-notepanel" style="display:none;padding:8px 10px;border-top:1px solid var(--mbu-border);background:var(--mbu-bg-sunken);flex:0 0 auto">
          <div style="display:flex;align-items:baseline;gap:8px;margin-bottom:5px">
            <span style="font-weight:600;font-size:11px;flex:0 0 auto">Batch edit note</span>
            <span style="color:var(--mbu-text-weak);font-size:10.5px;flex:1 1 auto;min-width:0">Appended to every edit this run makes &mdash; say why, so a voter can see it.</span>
          </div>
          <textarea id="falcon-note-text" rows="3" placeholder="e.g. Conforming release group titles to the series' standard"
            style="width:100%;box-sizing:border-box;font:12px var(--mbu-font);padding:5px 7px;border:1px solid var(--mbu-border);border-radius:4px;background:var(--mbu-bg);color:var(--mbu-text);resize:vertical"></textarea>
        </div>
        <div id="falcon-queue-bottom" class="falcon-bar" style="display:flex;gap:8px;align-items:center;padding:8px 10px;border-top:1px solid var(--mbu-border);flex:0 0 auto">
          <div id="falcon-progress-wrap" style="flex:1;display:flex;align-items:center;gap:6px;min-width:0">
            <div id="falcon-progress-track" style="flex:1;height:8px;background:var(--mbu-bg-sunken);border-radius:4px;overflow:hidden;min-width:40px">
              <div id="falcon-progress-bar" style="height:100%;width:0%;background:#2e9e5b;transition:width .2s"></div>
            </div>
            <span id="falcon-progress-text" style="color:var(--mbu-text-dim);font-size:10px;white-space:nowrap;flex:0 0 auto"></span>
          </div>
          <button type="button" id="falcon-note-btn" data-tip="Batch edit note\nAdded to every edit in this run" style="flex:0 0 auto;padding:4px 10px;cursor:pointer"><span class="falcon-bi">&#9998;</span><span class="falcon-bt">Note</span></button>
          <div id="falcon-run-split" style="flex:0 0 auto;display:flex;position:relative">
            <button type="button" id="falcon-run" data-tip="Start the queue" style="padding:4px 12px;font-weight:700;cursor:pointer;background:#1b2a4a;color:#fff;border:none;border-radius:4px 0 0 4px;justify-content:center"><span class="falcon-bi">▶</span><span class="falcon-bt">Start</span></button>
            <button type="button" id="falcon-run-more" data-tip="More: retry what failed" style="padding:4px 8px;cursor:pointer;background:#1b2a4a;color:#fff;border:none;border-left:1px solid rgba(255,255,255,.25);border-radius:0 4px 4px 0;font-size:10px">▾</button>
            <div id="falcon-run-menu" style="display:none;position:absolute;right:0;bottom:calc(100% + 4px);z-index:5;background:var(--mbu-bg-raised);border:1px solid var(--mbu-border);border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.25);padding:4px;min-width:150px">
              <button type="button" id="falcon-retry-failed" disabled data-tip="Queue every failed or partial item again\nFor when MusicBrainz was only slow, not when an item is really broken" style="display:flex;width:100%;gap:6px;padding:4px 8px;cursor:pointer;border:none;background:none;text-align:left;color:var(--mbu-text)"><span>↻</span><span>Retry failed</span></button>
            </div>
          </div>
        </div>
        <div id="falcon-cover-warning" style="display:none;padding:5px 10px;background:var(--mbu-warn-bg);color:var(--mbu-warn);font-size:10.5px;border-top:1px solid var(--mbu-warn);flex:0 0 auto"></div>
      </div>
      <div id="falcon-body-workers" style="position:absolute;left:-100000px;top:0;width:1200px;height:800px;overflow:auto;display:block;padding:8px 10px;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;color:var(--mbu-text-weak)">
          <span style="flex:1">Live worker iframes — each one loads an entity's edit page, fills it, submits, then moves to the next queued item.</span>
          <label style="display:flex;align-items:center;gap:5px;flex:0 0 auto" data-tip="How large each worker card is drawn\nBigger cards make it easier to read what a worker shows.">
            <span>size</span>
            <input type="range" id="falcon-worker-size" min="200" max="900" step="20" style="width:110px" />
            <span id="falcon-worker-size-val" style="width:34px;text-align:right"></span>
          </label>
        </div>
        <div id="falcon-workers" style="display:flex;gap:8px;flex-wrap:wrap"></div>
        <div id="falcon-workers-empty" style="display:none;color:var(--mbu-text-weak);padding:8px 0">No active workers right now — idle ones are hidden here. Click ▶ Start to begin.</div>
      </div>
      <div id="falcon-body-log" style="display:none;padding:0;overflow:hidden;flex:1;flex-direction:column"></div>
      <div id="falcon-body-options" style="display:none;overflow:auto;flex:1;padding:10px;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:baseline;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--mbu-border)">
          <span style="flex:1;font-weight:700;color:var(--mbu-info)">${NAME} <span style="opacity:.6;font-weight:400">v${scriptVersion()}</span></span>
          ${mbuHelpHtml('falcon')}
        </div>
        <label style="display:flex;align-items:center;gap:7px;cursor:pointer" data-tip="The floating icon in the corner\nWithout it, the panel is still there on Ctrl+Alt+F.">
          <input type="checkbox" id="falcon-opt-hide-launcher" /> <span>Hide ${NAME} icon</span>
        </label>
        <label style="display:flex;align-items:center;gap:7px;cursor:pointer" data-tip="Skip cover art on a release that has some\nHarmony offers cover art whether or not the release already has it.">
          <input type="checkbox" id="falcon-opt-cover-only-if-none" /> <span>Add covers only when there aren't any</span>
        </label>
        <!-- majkinetor: "Group harmony options under 1 section". Three of these
             only ever apply to a batch arriving from Harmony, so they read as a
             set rather than as three unrelated toggles that happen to repeat the
             word. The heading carries the context, so the labels drop it. -->
        <fieldset style="border:1px solid var(--mbu-border);border-radius:5px;margin:2px 0 0;padding:6px 10px 8px;display:flex;flex-direction:column;gap:10px">
          <legend style="padding:0 5px;font-weight:600;color:var(--mbu-info);font-size:11px">
            <a href="${ON_HARMONY ? location.origin : 'https://harmony.pulsewidth.org.uk'}/" target="_blank" rel="noopener" style="color:inherit;text-decoration:none" data-tip="Harmony — the importer these options apply to">Harmony</a>
          </legend>
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer" data-tip="Ignore the cover art Harmony offers\nHarmony's URL is what the provider's API returns, often not the largest the provider serves. If you upload covers with ECAU or Art Station, this keeps Falcon out of it.\nLinks, ISRCs, disambiguations and aliases still come through.">
            <input type="checkbox" id="falcon-opt-skip-harmony-covers" /> <span>Ignore cover art</span>
          </label>
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer" data-tip="Press Send to Falcon for you\nOnce a Harmony import finishes and its actions have settled. A short countdown shows on the button first: click it to cancel.\nWith Auto start import on too, a finished Harmony import carries straight through to a finished Falcon run.">
            <input type="checkbox" id="falcon-opt-auto-send-harmony" /> <span>Auto send</span>
          </label>
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer" data-tip="Start the queue by itself after Send to Falcon\nA countdown of these seconds runs on Start first: click it to cancel.">
            <input type="checkbox" id="falcon-opt-auto-start-harmony" /> <span>Auto start import after</span>
            <input type="number" id="falcon-opt-auto-start-delay" min="5" max="60" step="5" /> <span>seconds</span>
          </label>
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer" data-tip="Reload the release page after a clean run\nWhen a Harmony import finishes with nothing failed, the MusicBrainz page shows what Falcon added.\nThe run's log survives the reload, and Falcon's corner icon turns green on a page it reloaded, so you can tell which tab it was.">
            <input type="checkbox" id="falcon-opt-reload-after-import" /> <span>Reload release page after import without errors</span>
          </label>
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer" data-tip="Where Send to Falcon opens MusicBrainz\nOn: in a new tab\nOff: in this Harmony tab">
            <input type="checkbox" id="falcon-opt-open-new-tab" /> <span>Open in new tab</span>
          </label>
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer" data-tip="Hand the release to Picard when a run finishes\nMusicBrainz's own green tagger button is there either way (the URL carries ?tport=8000): turn this off to load only the releases you choose.\n⚠ Picard must run with Browser integration on, listening on port 8000">
            <input type="checkbox" id="falcon-opt-picard" /> <span>Automatically send to Picard</span>
          </label>
        </fieldset>
        <label style="display:flex;align-items:center;gap:7px" data-tip="How many entities are worked on at once\nEach worker is its own frame, submitting on its own.">
          <span>Workers</span> <input type="number" id="falcon-worker-count" min="1" max="6" />
        </label>
      </div>`;
    document.body.appendChild(panel);
    mbuControls(panel);   // the shared − n + steppers
    // the panel is drag-resizable as well as maximizable, so the bars have to
    // re-fit continuously, not just on the events we happen to hook.
    try { new ResizeObserver(() => fitBars()).observe(panel); } catch (e) {}
    document.getElementById('falcon-close').onclick = () => { panel.style.display = 'none'; };
    document.getElementById('falcon-maximize').onclick = toggleMaximize;
    const wIn = document.getElementById('falcon-worker-count'); wIn.value = cfg.workers;
    wIn.onchange = () => { cfg.workers = wIn.value; wIn.value = cfg.workers; };
    // ── JSON import / export ────────────────────────────────────────────────
    // (majkinetor: "lets remove + and add json import/export instead")
    //
    // The paste box this replaces only understood Falcon's own `mbid,url` line
    // format, which nothing else produces. A queue is far more useful as a file:
    // it outlives the tab, it can be prepared elsewhere, and — because the
    // export carries each item's STATUS and per-url outcome — a partly-finished
    // run can be handed to someone else, kept as a record, or re-imported to
    // retry just the parts that failed.
    //
    // parsePaste stays: the `?falcon=` url and the Harmony button still use it.
    document.getElementById('falcon-export').onclick = () => {
      if (!queue.length) { log('warn', 'nothing to export — the queue is empty'); return; }
      const payload = {
        falcon: scriptVersion(),
        exported: new Date().toISOString(),
        ...(batchNote() ? { note: batchNote() } : {}),
        items: queue.map(i => {
          const item = {
            entityType: i.entityType, mbid: i.mbid, name: i.name || null, note: i.note || '',
            urls: i.urls.map(u => ({ url: u.url, linkTypeId: u.linkTypeId || null })),
            status: i.status, error: i.error || '', urlResults: i.urlResults || null,
          };
          // #496: disambiguation (recording) and cover[] (release) are
          // type-specific — only including them where the type actually uses
          // them, same reasoning as isrcs[] just below.
          if (DISAMBIGUATABLE.has(i.entityType)) item.disambiguation = i.disambiguation || '';
          // #571: only written when it actually carries one. Exporting an empty
          // `rename` on every row would turn the export into a template that
          // looks like it renames things, and a round-trip through Export →
          // Import must never acquire an edit nobody asked for.
          if (RENAMEABLE.has(i.entityType) && (i.rename || '').trim()) item.rename = i.rename.trim();
          if (i.entityType === 'release' && i.barcode) item.barcode = i.barcode;
          if (i.entityType === 'release' && (i.labels || []).length) item.labels = i.labels.map(l => ({ mbid: l.mbid, name: l.name, catno: l.catno, ...(l.add ? { add: true } : {}) }));
          if (i.entityType === 'release' && i.event) item.event = i.event;
          if (i.entityType === 'release' && (i.tracks || []).length) item.tracks = i.tracks;
          if (i.entityType === 'recording') { item.isrcs = i.isrcs || []; item.video = i.video === true; if (i.length) item.length = i.length; }
          // #535: aliases exist on every type, so they are exported whenever
          // the item has any — and the export doubles as the JSON template.
          if (tagsOf(i.tags).length) item.tags = tagsOf(i.tags);   // #1009
          if ((i.aliases || []).length) item.aliases = i.aliases.map(a => ({ name: a.name, locale: a.locale || '', type: a.type || '', primary: !!a.primary, sortName: a.sortName || '', begin: a.begin || '', end: a.end || '', ended: !!a.ended }));
          if (i.aliasResults) item.aliasResults = i.aliasResults;
          if (i.source) item.source = i.source;
          // #494/#496: cover art is a release item's whole payload — an
          // array of {url, comment, type, candidates}, one entry per image.
          if (i.entityType === 'release') item.cover = (i.cover || []).map(c => ({ url: c.url || '', comment: c.comment || '', type: c.type || 'Front', candidates: c.candidates || [] }));
          return item;
        }),
      };
      const name = `falcon-queue-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.json`;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
      a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => { try { URL.revokeObjectURL(a.href); } catch (e) {} }, 10000);
      log('info', `exported ${queue.length} item(s) to ${name}`);
    };
    // #517 (majkinetor, live: "MB Is slowish today... is there anything to
    // be done here (like providing an option to wait more, retry/continue
    // from failed step etc.)" — proved by hand that the SAME items commit
    // fine on a second try, so the failure was transient (MB being slow),
    // not the item being broken. Re-queuing is the direct fix: reset a
    // failed/partial item back to 'queued' — same starting state a fresh
    // import would give it — so the next Start naturally picks it up again.
    document.getElementById('falcon-retry-failed').onclick = () => {
      const retryable = queue.filter(i => i.status === 'failed' || i.status === 'partial');
      if (!retryable.length) return;
      retryable.forEach(i => { i.status = 'queued'; i.error = ''; i.urlResults = null; i.timing = undefined; });
      log('info', `re-queued ${retryable.length} failed/partial item(s) for another attempt`);
      renderQueue();
    };
    // #532: only offered where there is actually something to add — a release
    // page (its tracklist, artists, labels, RG) or a release-group page.
    wireAddFromPage();
    function wireAddFromPage() {
      const btn = document.getElementById('falcon-add-page'); if (!btn) return;
      const ctx = pageEntityContext();
      btn.style.display = ctx ? '' : 'none';
      if (!ctx) { btn.onclick = null; return; }
      const bt = btn.querySelector('.falcon-bt');
      if (bt) bt.textContent = ctx.kind === 'release-group' ? 'Add from group'
        : ctx.kind === 'series' ? 'Add from series' : ctx.kind === 'label' ? 'Add from label' : 'Add from release';
      // #572: a series page cannot label its own menu until we know whether it
      // holds release groups or releases, so read it once on first open and
      // cache — the menu then names what is actually in there, with counts.
      let seriesInfo = null;
      btn.onclick = async () => {
        document.querySelectorAll('.falcon-addmenu').forEach(m => m.remove());
        if (ctx.kind === 'series' && !seriesInfo) {
          log('info', 'reading this series from MusicBrainz…');
          setBtnBusy(btn, true, { label: 'Reading…', title: 'Reading this series from MusicBrainz\nThe Log tab shows the progress' });
          try { seriesInfo = await fetchSeriesMembers(ctx.mbid); }
          catch (e) { log('error', `could not read this series — ${e.message || e}`); setBtnBusy(btn, false); return; }
          finally { setBtnBusy(btn, false); }
          if (!seriesInfo.members.length) {
            log('warn', 'this series lists no release groups or releases — nothing Falcon can queue from it');
            return;
          }
          log('info', `series "${seriesInfo.name}" (${seriesInfo.type || 'unknown type'}) — ${seriesInfo.members.length} member(s)`);
        }
        const menu = document.createElement('div');
        menu.className = 'falcon-addmenu';
        const r = btn.getBoundingClientRect();
        menu.style.cssText = `position:fixed;left:${Math.round(r.left)}px;top:${Math.round(r.bottom + 4)}px;z-index:2147483647;`
          + 'background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.2);padding:8px 10px;font-size:12px;color:var(--mbu-text);min-width:210px';
        const rgOnly = ctx.kind === 'release-group';
        const isSeries = ctx.kind === 'series';
        const seriesRgs = isSeries ? seriesInfo.members.filter(m => m.entityType === 'release_group') : [];
        const seriesRels = isSeries ? seriesInfo.members.filter(m => m.entityType === 'release') : [];
        if (isSeries) {
          menu.innerHTML =
            `<div style="font-weight:600;margin-bottom:6px">Add from series</div>`
            + `<div style="color:var(--mbu-text-weak);margin-bottom:6px;max-width:260px">${esc(seriesInfo.name || '')}</div>`
            + (seriesRgs.length
              ? `<label style="display:block;margin:3px 0"><input type="checkbox" data-w="series_rg" checked> Release groups <span style="color:var(--mbu-text-weak)">(${seriesRgs.length})</span></label>`
                + '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="series_rg_releases"> Releases <span style="color:var(--mbu-text-weak)">(all in those groups)</span></label>'
              : '')
            + (seriesRels.length
              ? `<label style="display:block;margin:3px 0"><input type="checkbox" data-w="series_release" checked> Releases <span style="color:var(--mbu-text-weak)">(${seriesRels.length})</span></label>`
                + '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="series_release_rg"> Release groups <span style="color:var(--mbu-text-weak)">(of those releases, one request each)</span></label>'
              : '')
            + '<div style="margin-top:8px;display:flex;gap:6px;justify-content:flex-end">'
            + '<button type="button" data-a="cancel" style="padding:2px 8px;cursor:pointer">Cancel</button>'
            + '<button type="button" data-a="ok" style="padding:2px 10px;cursor:pointer;font-weight:600">Add</button></div>';
        } else if (ctx.kind === 'label') menu.innerHTML =
          '<div style="font-weight:600;margin-bottom:6px">Add from label</div>'
          + '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="release" checked> Releases</label>'
          + '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="release_group" checked> Release groups</label>'
          + '<div style="margin-top:8px;display:flex;gap:6px;justify-content:flex-end">'
          + '<button type="button" data-a="cancel" style="padding:2px 8px;cursor:pointer">Cancel</button>'
          + '<button type="button" data-a="ok" style="padding:2px 10px;cursor:pointer;font-weight:600">Add</button></div>';
        else menu.innerHTML =
          '<div style="font-weight:600;margin-bottom:6px">Add to queue</div>'
          + (rgOnly ? '' : '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="recording" checked> Recordings <span style="color:var(--mbu-text-weak)">(tracklist)</span></label>')
          + (rgOnly
            ? '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="release"> Releases <span style="color:var(--mbu-text-weak)">(all in this group)</span></label>'
            : '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="release"> This release</label>')
          + '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="release_group"' + (rgOnly ? ' checked' : '') + '> Release group</label>'
          + (rgOnly ? '' : '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="artist"> Artists</label>')
          + (rgOnly ? '' : '<label style="display:block;margin:3px 0"><input type="checkbox" data-w="label"> Labels</label>')
          + '<div style="margin-top:8px;display:flex;gap:6px;justify-content:flex-end">'
          + '<button type="button" data-a="cancel" style="padding:2px 8px;cursor:pointer">Cancel</button>'
          + '<button type="button" data-a="ok" style="padding:2px 10px;cursor:pointer;font-weight:600">Add</button></div>';
        document.body.appendChild(menu);
        const close = () => { menu.remove(); document.removeEventListener('mousedown', off, true); };
        const off = e => { if (!menu.contains(e.target) && e.target !== btn) close(); };
        setTimeout(() => document.addEventListener('mousedown', off, true), 0);
        menu.querySelector('[data-a="cancel"]').onclick = close;
        menu.querySelector('[data-a="ok"]').onclick = async () => {
          const want = {};
          menu.querySelectorAll('input[data-w]').forEach(cb => { want[cb.dataset.w] = cb.checked; });
          close();
          if (ctx.kind === 'label') {
            if (!want.release && !want.release_group) { log('warn', 'nothing selected — tick at least one box'); return; }
            log('info', 'reading this label’s releases from MusicBrainz…');
            setBtnBusy(btn, true, { label: 'Reading…' });
            const waiting = beginWait('this label');
            try {
              const tuples = await fetchLabelReleases(ctx.mbid, want);
              if (!tuples.length) { log('warn', 'this label lists no releases'); return; }
              const res = addToQueue(tuples);
              log('info', `added ${res.added} row(s) from this label` + (res.merged ? ` — ${res.merged} merged into rows already queued` : ''));
              renderQueue();
            } catch (e) { log('error', `could not read this label — ${e.message || e}`); }
            finally { waiting.done(); setBtnBusy(btn, false); }
            return;
          }
          // #546 (majkinetor): "The only way to tell is that Add from release
          // button is grayed - nothing else happens, including log." Measured
          // on his own release (e70b4221, 47 tracks): the ONE
          // /ws/2/release?inc=recordings+artist-credits+labels+release-groups
          // +media request took 20-45s against production MusicBrainz, while
          // building the rows from the answer took 4ms and rendering them 15ms.
          // So the wait is entirely MusicBrainz's, there is no work to split up
          // or speed up, and the whole fix is to stop being silent about it:
          // say what is being read BEFORE awaiting it, spin the button while
          // waiting, keep saying so every 5s, and report how long it took.
          // #572: the series branch resolves entirely from the membership we
          // already read, plus (optionally) one browse per group / one lookup
          // per release for the expansions. It returns early — none of the
          // release/release-group wording below applies to a series.
          if (isSeries) {
            const picks = Object.keys(want).filter(k => want[k]);
            if (!picks.length) { log('warn', 'nothing selected — tick at least one box'); return; }
            setBtnBusy(btn, true, { label: 'Reading…', title: 'Building the queue from this series\nThe Log tab shows the progress' });
            const waiting = beginWait('this series');
            const tuples = [];
            try {
              if (want.series_rg) tuples.push(...seriesRgs.map(m => ({ entityType: 'release_group', mbid: m.mbid, name: m.name, note: '' })));
              if (want.series_release) tuples.push(...seriesRels.map(m => ({ entityType: 'release', mbid: m.mbid, name: m.name, note: '' })));
              if (want.series_rg_releases && seriesRgs.length) {
                log('info', `reading the releases of ${seriesRgs.length} release group(s) — one request each, more for a large group…`);
                for (let i = 0; i < seriesRgs.length; i++) {
                  const rels = await fetchGroupReleases(seriesRgs[i].mbid);
                  tuples.push(...rels);
                  log('info', `…${i + 1}/${seriesRgs.length} group(s) read, ${tuples.length} row(s) so far`);
                }
              }
              if (want.series_release_rg && seriesRels.length) {
                log('info', `reading the release group of ${seriesRels.length} release(s) — one request each…`);
                tuples.push(...await fetchReleaseGroupsOf(seriesRels));
              }
            } catch (e) {
              log('error', `could not build the queue from this series — ${e.message || e}`);
              waiting.done(); setBtnBusy(btn, false); return;
            }
            const ms = waiting.done();
            setBtnBusy(btn, false);
            if (!tuples.length) { log('warn', 'nothing to add from this series'); return; }
            const res = addToQueue(tuples);
            const by = tuples.reduce((a, t) => { a[t.entityType] = (a[t.entityType] || 0) + 1; return a; }, {});
            log('info', `added ${res.added} row(s) from series "${seriesInfo.name}" (${Object.entries(by).map(([k, v]) => `${v} ${k}`).join(', ')})`
              + (res.merged ? ` — ${res.merged} merged into rows already queued` : '')
              + ` — ${(ms / 1000).toFixed(1)}s`);
            renderQueue();
            return;
          }
          const WANT_LABEL = { recording: 'recordings', release: rgOnly ? 'releases' : 'the release itself', release_group: 'the release group', artist: 'artists', label: 'labels' };
          const picked = Object.keys(want).filter(k => want[k]);
          if (!picked.length) { log('warn', 'nothing selected — tick at least one box'); return; }
          const label = (rgOnly ? `this release group's ` : `this release's `) + picked.map(k => WANT_LABEL[k] || k).join(' + ');
          log('info', `reading ${label} from MusicBrainz — one request, and a large release can keep it busy for 20-40s…`);
          setBtnBusy(btn, true, { label: 'Reading…', title: 'Reading this page’s entities from MusicBrainz\nThe Log tab shows the progress' });
          const waiting = beginWait(label);
          let waitMs = 0;
          try {
            if (rgOnly) {
              const tuples = [];
              if (want.release_group) tuples.push({ entityType: 'release_group', mbid: ctx.mbid, name: null, note: '' });
              if (want.release) {
                const rels = await fetchGroupReleases(ctx.mbid);
                if (!rels.length) log('warn', 'MusicBrainz listed no releases in this group');
                tuples.push(...rels);
              }
              waitMs = waiting.done();
              if (!tuples.length) { log('warn', 'nothing selected — tick Release group or Releases'); return; }
              const res = addToQueue(tuples);
              const by = tuples.reduce((a, t) => { a[t.entityType] = (a[t.entityType] || 0) + 1; return a; }, {});
              log('info', `added ${res.added} row(s) from this release group (${Object.entries(by).map(([k, v]) => `${v} ${k}`).join(', ')})`
                + (res.merged ? ` — ${res.merged} merged into rows already queued` : '')
                + ` — ${(waitMs / 1000).toFixed(1)}s, nearly all of it waiting on MusicBrainz`);
            } else {
              const j = await fetchReleaseGraph(ctx.mbid);
              waitMs = waiting.done();
              if (!j || !j.id) { log('warn', `could not read release ${ctx.mbid} from MusicBrainz — nothing added`); return; }
              const tuples = releaseGraphTuples(j, want, '');
              if (!tuples.length) { log('warn', 'nothing selected, or the release has none of the chosen entities'); return; }
              const res = addToQueue(tuples);
              const by = tuples.reduce((a, t) => { a[t.entityType] = (a[t.entityType] || 0) + 1; return a; }, {});
              log('info', `added ${res.added} row(s) from "${j.title || ctx.mbid}" (${Object.entries(by).map(([k, v]) => `${v} ${k}`).join(', ')})`
                + (res.merged ? ` — ${res.merged} merged into rows already queued` : '')
                + ` — ${(waitMs / 1000).toFixed(1)}s, nearly all of it waiting on MusicBrainz`);
            }
            renderQueue();
          } catch (e) {
            log('error', `add from page failed: ${(e && e.message) || e}`);
          } finally { waiting.done(); setBtnBusy(btn, false); }
        };
      };
    }
    // #1236: ✦ Translate, on a release page. The menu opens at once and its chats work when the
    // release is read, so the chat's tab opens straight from the click (a later one is blocked).
    wireTranslate();
    function wireTranslate() {
      const btn = document.getElementById('falcon-translate'); if (!btn) return;
      const ctx = pageEntityContext(), on = !!ctx && ctx.kind === 'release';
      btn.style.display = on ? '' : 'none';
      btn.onclick = btn.oncontextmenu = null;
      if (!on) return;
      let read = null, readAt = '';
      // read once per page, and again after a run: it may have added the aliases
      const prep = () => {
        const at = String(queue.filter(i => i.status === 'done' || i.status === 'partial').length);
        if (read && readAt === at) return read;
        readAt = at;
        log('info', 'translate: reading this release and its group from MusicBrainz…');
        const waiting = beginWait('this release and its group');
        const mine = read = readForTranslation(ctx.mbid);
        mine.catch(() => { if (read === mine) read = null; }).then(() => waiting.done());
        return mine;
      };
      const promptFor = data => {
        const lang = cfg.translateLang;
        rememberTranslateRequest(data.rel.id, lang, titlesToTranslate(data, lang));
        return translatePrompt(data, lang);
      };
      const copy = async text => {
        try { await navigator.clipboard.writeText(text); return true; }
        catch (e) { log('warn', `translate: the clipboard refused the prompt — ${e.message || e}`); mbuToast('The browser refused the clipboard', { kind: 'warn' }); return false; }
      };
      const send = async (chat, data) => {
        const prompt = promptFor(data), to = mbaiTarget(chat, prompt);
        cfg.aiLast = chat.name;
        if (!to.inLink && !(await copy(prompt))) return;
        log('info', `translate: ${titlesToTranslate(data, cfg.translateLang).length} title(s) to ${langName(cfg.translateLang)} with ${chat.name}, a prompt of ${prompt.length} characters${to.inLink ? '' : ' on the clipboard'}`);
        window.open(to.url, '_blank', 'noopener,noreferrer');
        if (!to.inLink) mbuToast('Prompt copied: press Ctrl+V in the chat, then Enter', { ms: 6000 });
      };
      const openMenu = () => {
        document.querySelectorAll('.falcon-addmenu').forEach(m => m.remove());
        const menu = document.createElement('div');
        menu.className = 'falcon-addmenu falcon-aimenu';
        const r = btn.getBoundingClientRect();
        menu.style.left = `${Math.round(r.left)}px`; menu.style.top = `${Math.round(r.bottom + 4)}px`;
        menu.innerHTML = '<div class="falcon-ai-h">Translate titles<button type="button" class="falcon-ai-copy" data-tip="Copy only the prompt\nFor another AI, or to paste it by hand">Copy prompt</button></div>'
          + `<label class="falcon-ai-lang">to <input type="text" spellcheck="false" maxlength="7" value="${esc(cfg.translateLang)}" data-tip="The language\nAs MusicBrainz writes a locale: en, de, pt_BR"> <span></span></label>`
          + mbaiRows(cfg.aiLast, { row: 'falcon-ai-row', last: 'falcon-ai-last', icon: 'falcon-ai-ic' }, d => `https://www.google.com/s2/favicons?sz=64&domain=${d}`, esc)
          + '<div class="falcon-ai-foot"></div>';
        document.body.appendChild(menu);
        menu.style.left = `${Math.max(4, Math.min(Math.round(r.left), innerWidth - menu.offsetWidth - 4))}px`;
        const inp = menu.querySelector('.falcon-ai-lang input'), nm = menu.querySelector('.falcon-ai-lang span'), foot = menu.querySelector('.falcon-ai-foot');
        let data = null, failed = '';
        const draw = () => {
          const name = langName(inp.value), n = data && name ? titlesToTranslate(data, normLocale(inp.value)).length : 0;
          nm.textContent = name || 'not a language';
          foot.textContent = failed || (!data ? 'Reading the release…' : !name ? '' : !n ? `Every title has a name in ${name} already.`
            : `${n} title${n === 1 ? '' : 's'}. Paste the answer in this window with Ctrl+V.`);
          menu.querySelectorAll('.falcon-ai-row, .falcon-ai-copy').forEach(b => { b.disabled = !n; });
        };
        const close = () => { menu.remove(); document.removeEventListener('mousedown', off, true); };
        const off = e => { if (!menu.contains(e.target) && !btn.contains(e.target)) close(); };
        setTimeout(() => document.addEventListener('mousedown', off, true), 0);
        menu.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
        inp.oninput = () => { if (langName(inp.value)) cfg.translateLang = normLocale(inp.value); draw(); };
        menu.querySelectorAll('.falcon-ai-ic').forEach(i => { i.onerror = () => { i.style.visibility = 'hidden'; }; });
        menu.querySelectorAll('.falcon-ai-row').forEach(b => { b.onclick = () => { close(); send(mbaiChat(b.dataset.n), data); }; });
        menu.querySelector('.falcon-ai-copy').onclick = async () => { close(); if (await copy(promptFor(data))) mbuToast('Prompt copied'); };
        draw();
        prep().then(d => { data = d; draw(); }, e => { failed = 'The release could not be read. See the Log.'; log('error', `translate: ${e.message || e}`); draw(); });
      };
      btn.onclick = () => { if (document.querySelector('.falcon-aimenu')) document.querySelectorAll('.falcon-addmenu').forEach(m => m.remove()); else openMenu(); };
      btn.oncontextmenu = async e => {
        e.preventDefault();
        const chat = mbaiChat(cfg.aiLast);
        if (!chat) { openMenu(); return; }
        setBtnBusy(btn, true, { label: 'Reading…' });
        let data;
        try { data = await prep(); } catch (err) { log('error', `translate: ${err.message || err}`); mbuToast('The release could not be read. See the Log.', { kind: 'warn' }); return; }
        finally { setBtnBusy(btn, false); }
        const ua = navigator.userActivation;
        // nothing to translate, or read too slowly for the browser to still allow a new tab: the menu says it
        if (!titlesToTranslate(data, cfg.translateLang).length || (ua && !ua.isActive)) { openMenu(); return; }
        send(chat, data);
      };
    }
    new MutationObserver(() => {
      document.querySelectorAll('.falcon-addmenu').forEach(m => m.remove());
      wireAddFromPage(); wireTranslate();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mbu-page'] });
    document.getElementById('falcon-import').onclick = () => document.getElementById('falcon-import-file').click();
    // #1226: entities by their MBIDs, one per line, as rows of the type picked. A MusicBrainz link on a line
    // brings its own type. The box starts with what the clipboard holds, when the browser lets it be read.
    document.getElementById('falcon-paste-mbids').onclick = async () => {
      const btn = document.getElementById('falcon-paste-mbids');
      if (document.querySelector('.falcon-addmenu.falcon-pastemenu')) { document.querySelectorAll('.falcon-addmenu').forEach(m => m.remove()); return; }
      document.querySelectorAll('.falcon-addmenu').forEach(m => m.remove());
      const TYPES = [['release', 'Releases'], ['release_group', 'Release groups'], ['recording', 'Recordings'], ['artist', 'Artists'], ['label', 'Labels']];
      const last = TYPES.some(t => t[0] === cfg.pasteMbidType) ? cfg.pasteMbidType : 'release';
      const menu = document.createElement('div');
      menu.className = 'falcon-addmenu falcon-pastemenu';
      const r = btn.getBoundingClientRect();
      menu.style.cssText = `position:fixed;left:${Math.round(r.left)}px;top:${Math.round(r.bottom + 4)}px;z-index:2147483647;`
        + 'background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.2);padding:8px 10px;font:12px var(--mbu-font);color:var(--mbu-text);min-width:260px';
      menu.innerHTML = '<div style="font-weight:600;margin-bottom:6px">Paste MBIDs</div>'
        + TYPES.map(([t, l]) => `<label style="display:block;margin:3px 0"><input type="radio" name="falcon-paste-type" value="${t}"${t === last ? ' checked' : ''}> ${l}</label>`).join('')
        + '<textarea class="falcon-paste-ta" rows="6" spellcheck="false" placeholder="one MBID per line" style="display:block;box-sizing:content-box;width:37ch;max-width:80vw;margin-top:6px;font:11px var(--mbu-font-mono);padding:4px 6px;border:1px solid var(--mbu-border);border-radius:4px;resize:vertical;white-space:pre;overflow-x:auto;scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent"></textarea>'
        + '<div style="margin-top:8px;display:flex;gap:6px;justify-content:flex-end">'
        + '<button type="button" data-a="cancel" style="padding:2px 8px;cursor:pointer">Cancel</button>'
        + '<button type="button" data-a="ok" style="padding:2px 10px;cursor:pointer;font-weight:600">Add</button></div>';
      document.body.appendChild(menu);
      const ta = menu.querySelector('.falcon-paste-ta');
      const MBID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
      try {
        const clip = await navigator.clipboard.readText();
        const lines = String(clip || '').split(/\r?\n/).map(l => l.trim()).filter(l => MBID.test(l));
        if (lines.length && !ta.value) ta.value = lines.join('\n');
        dbg('[paste]', `clipboard read: ${lines.length} line(s) with an MBID`);
      } catch (e) { dbg('[paste]', `clipboard not readable — ${e.message || e}`); }
      ta.focus();
      const close = () => { menu.remove(); document.removeEventListener('mousedown', off, true); };
      const off = e => { if (!menu.contains(e.target) && !btn.contains(e.target)) close(); };
      setTimeout(() => document.addEventListener('mousedown', off, true), 0);
      menu.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } else if (e.key === 'Enter' && e.ctrlKey) menu.querySelector('[data-a="ok"]').click(); });
      menu.querySelector('[data-a="cancel"]').onclick = close;
      menu.querySelector('[data-a="ok"]').onclick = () => {
        const type = (menu.querySelector('input[name="falcon-paste-type"]:checked') || {}).value || 'release';
        cfg.pasteMbidType = type;
        const tuples = [], seen = new Set();
        let bad = 0;
        ta.value.split(/\r?\n/).map(l => l.trim()).filter(Boolean).forEach(l => {
          const m = l.match(MBID); if (!m) { bad++; return; }
          const u = l.match(/musicbrainz\.org\/(artist|label|recording|release|release-group)\/[0-9a-f-]{36}/i);
          const t = u ? u[1].toLowerCase().replace('-', '_') : type;
          const k = t + ':' + m[0].toLowerCase(); if (seen.has(k)) return; seen.add(k);
          tuples.push({ entityType: t, mbid: m[0].toLowerCase(), name: null, note: '' });
        });
        close();
        if (!tuples.length) { log('warn', `nothing added — no MBID in what was pasted${bad ? ` (${bad} line(s) without one)` : ''}`); return; }
        const res = addToQueue(tuples);
        log('info', `added ${res.added} row(s) by MBID` + (tuples.length > res.added ? ` — ${tuples.length - res.added} already queued` : '') + (bad ? ` — ${bad} line(s) without an MBID left out` : ''));
        renderQueue();
      };
    };
    document.getElementById('falcon-import-file').onchange = function () {
      const file = this.files && this.files[0];
      this.value = '';                    // so re-picking the same file still fires
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => { const text = String(reader.result || ''); if (!importQueueText(text, file.name)) importQueueJson(text, file.name); };   // the second says what is wrong with it
      reader.onerror = () => log('error', `could not read ${file.name}`);
      reader.readAsText(file);
    };
    // Paste a queue's JSON (Ctrl+V) anywhere in the window: the same as Import, without a
    // file. A paste into a text field stays that field's, and text without a queue in it
    // (no {"items":[…]} or array, bare or in a code block) is left alone.
    document.addEventListener('paste', e => {
      if (!panel || panel.style.display === 'none') return;
      const t = e.target;
      if (t && t.closest && (t.closest('input,textarea,select,[contenteditable=""],[contenteditable="true"]'))) return;
      if (t && t !== document.body && t !== document.documentElement && !panel.contains(t)) return;
      const text = (e.clipboardData && e.clipboardData.getData('text/plain') || '').trim();
      if (!queueJsonIn(text)) return;
      e.preventDefault();
      dbg('paste', `${text.length} chars of queue JSON`);
      setTab('queue');
      importQueueText(text, 'paste');
    });
    // #467 (majkinetor): "Do not switch to worker tab on start" — the queue list
    // (with its progress bar) is the more useful view during a run; the Workers
    // tab is for when you actually want to look inside one.
    document.getElementById('falcon-run').onclick = () => { if (cancelAutoStart()) return; if (running) stop(); else start(); };
    // #573: the batch note. The button only toggles the panel; the value lives
    // in _batchNote so an import can set it without the panel ever being open.
    (function wireBatchNote() {
      const btn = document.getElementById('falcon-note-btn');
      const panel = document.getElementById('falcon-notepanel');
      const box = document.getElementById('falcon-note-text');
      if (!btn || !panel || !box) return;
      btn.onclick = () => {
        const show = panel.style.display === 'none';
        panel.style.display = show ? '' : 'none';
        if (show) { box.value = batchNote(); box.focus(); }
      };
      box.addEventListener('input', () => { setBatchNote(box.value); syncBatchNoteUi(); });
      syncBatchNoteUi();
    })();
    document.getElementById('falcon-queue-list').addEventListener('change', e => {
      if (e.target.id !== 'falcon-select-all') return;
      const selectable = queue.filter(i => i.status !== 'active');
      if (e.target.checked) selectable.forEach(i => _selectedIds.add(i.id));
      else selectable.forEach(i => _selectedIds.delete(i.id));
      renderQueue();
    });
    // #663 (majkinetor): Retry failed is "not that frequent" — it lives in Start's ▾ menu
    const runMenu = document.getElementById('falcon-run-menu');
    document.getElementById('falcon-run-more').onclick = e => { e.stopPropagation(); runMenu.style.display = runMenu.style.display === 'none' ? 'block' : 'none'; };
    document.addEventListener('click', e => { if (runMenu.style.display !== 'none' && !runMenu.contains(e.target)) runMenu.style.display = 'none'; });
    document.getElementById('falcon-retry-failed').addEventListener('click', () => { runMenu.style.display = 'none'; });
    // Neither removes an item a worker is on.
    const removeItems = pick => {
      const gone = new Set(queue.filter(i => i.status !== 'active' && pick(i)).map(i => i.id));
      if (!gone.size) return;
      queue = queue.filter(i => !gone.has(i.id));
      gone.forEach(id => _selectedIds.delete(id));
      log('info', `removed ${gone.size} item(s) from the queue`);
      renderQueue();
    };
    const removeSelBtn = document.getElementById('falcon-remove-selected');
    removeSelBtn.onclick = () => removeItems(i => _selectedIds.has(i.id));
    removeSelBtn.oncontextmenu = e => { e.preventDefault(); removeItems(() => true); };
    // #467 (majkinetor): toggles between expanding every row's url detail at
    // once and collapsing them all — its own label reflects which action is
    // next, kept in sync from renderQueue() since expanding/collapsing an
    // individual row can also change whether "all" are currently expanded.
    document.getElementById('falcon-queue-list').addEventListener('click', e => {
      if (!e.target.closest('#falcon-expand-all')) return;
      const allExpanded = queue.length > 0 && queue.every(i => _expandedIds.has(i.id));
      if (allExpanded) _expandedIds.clear();
      else queue.forEach(i => _expandedIds.add(i.id));
      renderQueue();
    });
    document.getElementById('falcon-view-toggle').onclick = () => {
      cfg.queueView = cfg.queueView === 'grid' ? 'list' : 'grid';
      log('debug', `queue view → ${cfg.queueView}`);
      renderQueue();
    };
    // #497: same delegated-listener reasoning — the chip strip is fully
    // rebuilt by renderTypeChips() on every renderQueue().
    document.getElementById('falcon-type-chips').addEventListener('click', e => {
      const chip = e.target.closest('.falcon-type-chip'); if (!chip) return;
      const t = chip.dataset.type;
      _disabledTypes.has(t) ? _disabledTypes.delete(t) : _disabledTypes.add(t);
      renderQueue();
    });
    // #513: same delegated-listener reasoning — rebuilt by renderStatusChips()
    // on every renderQueue(). Clicking the already-active chip clears the
    // filter; clicking a different one switches to it (only one at a time —
    // "just those results" reads as one status, not a multi-select).
    document.getElementById('falcon-status-chips').addEventListener('click', e => {
      const chip = e.target.closest('.falcon-status-chip'); if (!chip) return;
      const s = chip.dataset.status;
      _statusFilter = _statusFilter === s ? null : s;
      setTab('queue');
      renderQueue();
    });
    // one delegated listener for every row action — rows are fully re-rendered on
    // every renderQueue(), so per-element handlers would just leak; look the
    // clicked/changed item up by its data-id instead.
    const list = document.getElementById('falcon-queue-list');
    list.addEventListener('click', e => {
      if (e.target.closest('#falcon-status-filter-clear')) { _statusFilter = null; renderQueue(); return; }
      const expandBtn = e.target.closest('.falcon-row-expand');
      if (expandBtn) { const id = expandBtn.dataset.id; _expandedIds.has(id) ? _expandedIds.delete(id) : _expandedIds.add(id); renderQueue(); return; }
      const removeBtn = e.target.closest('.falcon-row-remove');
      if (removeBtn) { const id = removeBtn.dataset.id; queue = queue.filter(i => i.id !== id); _selectedIds.delete(id); _expandedIds.delete(id); renderQueue(); return; }
      const moreBtn = e.target.closest('.falcon-more');
      if (moreBtn) { const id = moreBtn.dataset.id; _linksOpen.has(id) ? _linksOpen.delete(id) : _linksOpen.add(id); renderQueue(); return; }
      const tabBtn = e.target.closest('.falcon-row-opentab');
      if (tabBtn) { const it = queue.find(i => i.id === tabBtn.dataset.id); if (it) openInTab(it); return; }
      const statusBtn = e.target.closest('.falcon-row-status');
      if (statusBtn) {
        const it = queue.find(i => i.id === statusBtn.dataset.id);
        if (it && (it.status === 'failed' || it.status === 'partial')) { focusItemWorker(it); return; }
      }
      // #494/#496: swap the picked cover to a different candidate provider,
      // for the specific cover[] entry the button belongs to.
      const pickBtn = e.target.closest('.falcon-cover-pick');
      if (pickBtn) {
        const it = queue.find(i => i.id === pickBtn.dataset.id);
        const entry = it && it.cover[+pickBtn.dataset.idx];
        if (entry && it.status !== 'active') { entry.url = pickBtn.dataset.url; renderQueue(); }
        return;
      }
      // (majkinetor): a click anywhere else on a row's head line opens or
      // closes it, as its ▸ does; its links, buttons and checkbox keep their own.
      const head = rowHead(e);
      if (head) { const id = head.dataset.id; _expandedIds.has(id) ? _expandedIds.delete(id) : _expandedIds.add(id); renderQueue(); }
    });
    // The head line minus its own controls, and not when the click ended a text selection.
    function rowHead(e) {
      const head = e.target.closest('.falcon-row-head');
      if (!head) return null;
      if (e.type === 'contextmenu' && e.target.closest('.falcon-row-expand')) return head;
      if (e.target.closest('a, button, input, select, textarea, label, .falcon-row-type')) return null;
      if (e.type === 'click' && String(getSelection() || '')) return null;
      return head;
    }
    // Right-click on a row's head line opens every row, or closes them all when all are open.
    list.addEventListener('contextmenu', e => {
      if (!rowHead(e)) return;
      e.preventDefault();
      const allExpanded = queue.length > 0 && queue.every(i => _expandedIds.has(i.id));
      if (allExpanded) _expandedIds.clear();
      else queue.forEach(i => _expandedIds.add(i.id));
      renderQueue();
    });
    // #467 (majkinetor): right-clicking the entity-type cell selects every
    // queued/finished item of that SAME type at once — a quick way to bulk-act
    // on (e.g. remove) just the recordings, or just the artists, in a mixed batch.
    list.addEventListener('contextmenu', e => {
      const typeCell = e.target.closest('.falcon-row-type');
      if (!typeCell) return;
      e.preventDefault();
      const type = typeCell.dataset.type;
      queue.filter(i => i.entityType === type && i.status !== 'active').forEach(i => _selectedIds.add(i.id));
      renderQueue();
    });
    list.addEventListener('click', e => {
      const lp = e.target.closest('.falcon-link-plus');
      if (lp) {
        _newLink = lp.dataset.id; renderQueue();
        const box = document.querySelector(`#falcon-queue-list .falcon-link-new[data-id="${lp.dataset.id}"]`);
        if (box) box.focus();
        return;
      }
      const plus = e.target.closest('.falcon-alias-plus');
      if (plus) { addAliasRow(plus.dataset.id, null); return; }
      const ta = e.target.closest('.falcon-link-type-add');
      if (ta) {
        _pendingType = { id: ta.dataset.id, url: ta.dataset.url };
        renderQueue();
        const sel = document.querySelector('#falcon-queue-list .falcon-ltb-new select');
        if (sel) { sel.focus(); try { sel.showPicker(); } catch (x) {} }
        return;
      }
      const lt = e.target.closest('.falcon-link-type-del');
      if (lt) { e.preventDefault(); editLink(lt.dataset.id, 'untype', lt.dataset.url, lt.dataset.type); return; }
      const ld = e.target.closest('.falcon-link-del');
      if (ld) { e.preventDefault(); editLink(ld.dataset.id, 'remove', ld.dataset.url, ''); return; }
      const del = e.target.closest('.falcon-alias-del');
      if (!del) return;
      e.preventDefault(); e.stopPropagation();
      const it = queue.find(i => i.id === del.dataset.id);
      if (it) { it.aliases.splice(+del.dataset.idx, 1); renderQueue(); }
    });
    list.addEventListener('focusout', e => {
      if (e.target.classList && e.target.classList.contains('falcon-link-type') && _pendingType) { setTimeout(() => { if (_pendingType && !document.activeElement?.classList?.contains('falcon-link-type')) { _pendingType = null; renderQueue(); } }, 0); return; }
      if (e.target.classList && e.target.classList.contains('falcon-link-new')) setTimeout(() => { if (_newLink && !document.activeElement?.classList?.contains('falcon-link-new')) { _newLink = null; renderQueue(); } }, 0);
      // an alias row left with no name is dropped once focus leaves it
      const al = e.target.closest && e.target.closest('.falcon-al');
      if (al) setTimeout(() => { if (!al.isConnected || al.contains(document.activeElement)) return; if (dropEmptyAliases()) renderQueue(); }, 0);
    });
    // #663 (majkinetor): Enter on a filled alias opens a new one, focused ("the edit box to enter a new
    // one isn't selected"); Enter on an empty one goes on to the next row's aliases ("make empty enter
    // in alias switch to another row"); Esc drops a new, still empty one
    list.addEventListener('keydown', e => {
      const box = e.target;
      if (e.isComposing || !box.classList || !(box.classList.contains('falcon-alias-nm') || box.classList.contains('falcon-alias-loc'))) return;
      const it = queue.find(q => q.id === box.dataset.id), idx = +box.dataset.idx, a = it && it.aliases[idx];
      if (!a) return;
      if (e.key === 'Escape' && !a.name.trim()) { e.preventDefault(); e.stopPropagation(); it.aliases.splice(idx, 1); renderQueue(); return; }
      if (e.key !== 'Enter') return;
      e.preventDefault(); e.stopPropagation();
      readAliasRow(box.closest('.falcon-al'), it, idx);
      if (it.aliases[idx] && it.aliases[idx].name.trim() && !e.shiftKey) { addAliasRow(it.id, idx + 1); return; }
      if (it.aliases[idx] && !it.aliases[idx].name.trim()) it.aliases.splice(idx, 1);
      aliasGoRow(it.id, e.shiftKey ? -1 : 1);
    }, true);
    // #663: spreadsheet keys. Enter / Down go to the same field of the next row,
    // Shift+Enter / Up to the previous one; Tab / Shift+Tab walk the fields, and
    // so do Right / Left once the caret is at the end / start of the text.
    list.addEventListener('keydown', e => {
      const el = e.target.closest && e.target.closest('[data-col]');
      if (!el || e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return;
      const text = el.type === 'text', len = text ? el.value.length : 0;
      const atStart = !text || (el.selectionStart === 0 && el.selectionEnd === 0);
      const atEnd = !text || (el.selectionStart === len && el.selectionEnd === len);
      let dRow = 0, dCol = 0;
      if (e.key === 'Enter') {
        dRow = e.shiftKey ? -1 : 1;
      } else if (e.key === 'ArrowDown' && !e.shiftKey) dRow = 1;
      else if (e.key === 'ArrowUp' && !e.shiftKey) dRow = -1;
      else if (e.key === 'Tab') dCol = e.shiftKey ? -1 : 1;
      else if (e.key === 'ArrowRight' && !e.shiftKey && atEnd) dCol = 1;
      else if (e.key === 'ArrowLeft' && !e.shiftKey && atStart) dCol = -1;
      else return;
      const target = walkTarget(el.dataset.id, el.dataset.col, dRow, dCol);
      dbg('keys', `${e.shiftKey ? 'Shift+' : ''}${e.key} on ${el.dataset.col}@${el.dataset.id} → ${target ? target.col + '@' + target.id : 'nowhere (edge of the queue)'}`);
      if (!target) { if (e.key === 'Tab') e.preventDefault(); return; }
      e.preventDefault();
      moveFocus(el, target);
    });
    list.addEventListener('change', e => {
      const chk = e.target.closest('.falcon-row-check');
      if (chk) { chk.checked ? _selectedIds.add(chk.dataset.id) : _selectedIds.delete(chk.dataset.id); renderQueue(); return; }
      // #474: disambiguation + ISRC — plain text fields, no validation here;
      // MB's own edit form is what actually validates an ISRC on submit.
      const disambigInp = e.target.closest('.falcon-disambiguation-input');
      if (disambigInp) { const it = queue.find(i => i.id === disambigInp.dataset.id); if (it) it.disambiguation = disambigInp.value.trim(); return; }
      // #571: only a value that actually DIFFERS from the current name is a
      // rename. The box is prefilled with the current name, so without this
      // every expanded row would queue an edit that changes nothing — MB would
      // reject them as no-ops and the run would read as a wall of 'skipped'.
      const renameInp = e.target.closest('.falcon-rename-input');
      if (renameInp) {
        const it = queue.find(i => i.id === renameInp.dataset.id);
        if (it) {
          const v = renameInp.value.trim();
          it.rename = (v && v !== String(it.name || '').trim()) ? v : '';
          renderQueue();
        }
        return;
      }
      // #713: a release's barcode, digits only
      const bcInp = e.target.closest('.falcon-barcode-input');
      if (bcInp) { const it = queue.find(i => i.id === bcInp.dataset.id); if (it) { it.barcode = barcodeOf(bcInp.value); if (it.barcode === 'none') renderQueue(); else bcInp.value = it.barcode; } return; }
      // #1225: "no barcode"; unticked, the field is empty again
      const nbInp = e.target.closest('.falcon-nobc-input');
      if (nbInp) {
        const it = queue.find(i => i.id === nbInp.dataset.id);
        if (it) {
          // on a selected row, every selected release switches with it, as the Video box does; unticked, only a
          // row marked none is emptied, never one with a barcode typed in
          const on = nbInp.checked;
          const targets = _selectedIds.has(it.id)
            ? queue.filter(i => _selectedIds.has(i.id) && i.entityType === 'release' && i.status !== 'active')
            : [it];
          targets.forEach(i => { if (on) i.barcode = 'none'; else if (i.barcode === 'none') i.barcode = ''; });
          if (targets.length > 1) log('info', `${on ? 'marked' : 'unmarked'} ${targets.length} selected release(s) as having no barcode`);
          renderQueue();
        }
        return;
      }
      // #783: a release event, track changes, a recording's length; what doesn't read as one is put back as it was
      const fldInp = e.target.closest('.falcon-event-input, .falcon-tracks-input, .falcon-length-input');
      if (fldInp) {
        const it = queue.find(i => i.id === fldInp.dataset.id);
        if (!it) return;
        const v = fldInp.value.trim(), kind = fldInp.classList.contains('falcon-event-input') ? 'event' : fldInp.classList.contains('falcon-tracks-input') ? 'tracks' : 'length';
        const val = !v ? (kind === 'tracks' ? [] : null) : kind === 'event' ? parseEvent(v) : kind === 'tracks' ? parseTracks(v, it.tracks) : lenMs(v);
        if (v && val == null) log('warn', `${entityLabel(it)} — "${v}" isn't a ${kind === 'event' ? 'release event (2014-02-20 XW)' : kind === 'tracks' ? 'list of track changes (1.2 "Title" 5:02; 1.3 6:58)' : 'length (m:ss)'}: left as it was`);
        else it[kind] = val;
        fldInp.value = kind === 'event' ? (it.event ? eventText(it.event) : '') : kind === 'tracks' ? tracksText(it.tracks) : it.length ? lenText(it.length) : '';
        return;
      }
      const tagsInp = e.target.closest('.falcon-tags-input');
      if (tagsInp) { const it = queue.find(i => i.id === tagsInp.dataset.id); if (it) { it.tags = tagsOf(tagsInp.value); dbg('tags', `${it.id} tags: ${it.tags.join(', ') || '(none)'}`); } return; }
      const isrcInp = e.target.closest('.falcon-isrc-input');
      if (isrcInp) {
        const it = queue.find(i => i.id === isrcInp.dataset.id);
        if (it) it.isrcs = isrcInp.value.split(',').map(s => s.trim().toUpperCase().replace(/[\s-]/g, '')).filter(Boolean);
        return;
      }
      // #534 (majkinetor): "Recordings video attribute … its just a checkbox on
      // recording form". Ticking it on a row that is part of the current
      // SELECTION applies to every selected recording at once — the point of
      // the issue is mass-flagging (it cites loujine's set-video-recordings
      // script), and doing that one expanded row at a time would be no better
      // than MB's own form.
      // #535: type a name (optionally "name@pl") and it becomes an alias on
      // this row. Deliberately minimal — the bulk path is JSON.
      // #663 (majkinetor): "Added aliases can't be edited after they are in chip" — a
      // clicked chip turns back into a box; Enter or leaving it puts the chip back
      const aliasIn = e.target.closest('.falcon-alias-nm, .falcon-alias-loc');
      if (aliasIn) { const it = queue.find(q => q.id === aliasIn.dataset.id); if (it) readAliasRow(aliasIn.closest('.falcon-al'), it, +aliasIn.dataset.idx); return; }
      const linkUrl = e.target.closest('.falcon-link-url');
      if (linkUrl) { editLink(linkUrl.dataset.id, 'url', linkUrl.dataset.url, linkUrl.value); return; }
      const linkType = e.target.closest('.falcon-link-type');
      if (linkType) { _pendingType = null; editLink(linkType.dataset.id, 'type', linkType.dataset.url, linkType.value); return; }
      const linkChg = e.target.closest('.falcon-link-type-chg');
      if (linkChg) { editLink(linkChg.dataset.id, 'retype', linkChg.dataset.url, linkChg.value, linkChg.dataset.old); return; }
      const linkNew = e.target.closest('.falcon-link-new');
      if (linkNew) { editLink(linkNew.dataset.id, 'add', '', linkNew.value); return; }
      const videoChk = e.target.closest('.falcon-video-input');
      if (videoChk) {
        const it = queue.find(i => i.id === videoChk.dataset.id);
        if (it) {
          const on = videoChk.checked;
          const targets = _selectedIds.has(it.id)
            ? queue.filter(i => _selectedIds.has(i.id) && i.entityType === 'recording' && i.status !== 'active')
            : [it];
          targets.forEach(i => { i.video = on; });
          if (targets.length > 1) log('info', `${on ? 'flagged' : 'un-flagged'} ${targets.length} selected recording(s) as video`);
          renderQueue();
        }
        return;
      }
      // #494/#496: "Falcon side — accept URL for the image" — the auto-picked
      // candidate is always user-editable/overridable, same spirit as the
      // disambiguation/ISRC fields above. Each targets its own cover[] entry.
      const coverInp = e.target.closest('.falcon-cover-input');
      if (coverInp) { const it = queue.find(i => i.id === coverInp.dataset.id); const entry = it && it.cover[+coverInp.dataset.idx]; if (entry) entry.url = coverInp.value.trim(); return; }
      const coverTypeSel = e.target.closest('.falcon-cover-type');
      if (coverTypeSel) { const it = queue.find(i => i.id === coverTypeSel.dataset.id); const entry = it && it.cover[+coverTypeSel.dataset.idx]; if (entry) entry.type = coverTypeSel.value; return; }
      const coverCommentInp = e.target.closest('.falcon-cover-comment-input');
      if (coverCommentInp) { const it = queue.find(i => i.id === coverCommentInp.dataset.id); const entry = it && it.cover[+coverCommentInp.dataset.idx]; if (entry) entry.comment = coverCommentInp.value.trim(); return; }
    });
    document.getElementById('falcon-tab-queue').onclick = () => setTab('queue');
    document.getElementById('falcon-tab-workers').onclick = () => setTab('workers');
    document.getElementById('falcon-tab-log').onclick = () => setTab('log');
    document.getElementById('falcon-tab-options').onclick = () => setTab('options');
    // #508: options — hiding the launcher takes effect immediately (no need
    // to close/reopen the panel to see it disappear/reappear).
    const hideLauncherCb = document.getElementById('falcon-opt-hide-launcher');
    hideLauncherCb.checked = cfg.hideLauncher;
    hideLauncherCb.onchange = () => { cfg.hideLauncher = hideLauncherCb.checked; if (cfg.hideLauncher) removeLauncher(); else ensureLauncher(); };
    const coverOnlyCb = document.getElementById('falcon-opt-cover-only-if-none');
    coverOnlyCb.checked = cfg.coverOnlyIfNone;
    coverOnlyCb.onchange = () => { cfg.coverOnlyIfNone = coverOnlyCb.checked; };
    const skipCoversCb = document.getElementById('falcon-opt-skip-harmony-covers');
    skipCoversCb.checked = cfg.skipHarmonyCovers;
    skipCoversCb.onchange = () => { cfg.skipHarmonyCovers = skipCoversCb.checked; };
    const autoSendCb = document.getElementById('falcon-opt-auto-send-harmony');   // #557
    autoSendCb.checked = cfg.autoSendFromHarmony;
    autoSendCb.onchange = () => { cfg.autoSendFromHarmony = autoSendCb.checked; };
    const autoStartCb = document.getElementById('falcon-opt-auto-start-harmony');
    autoStartCb.checked = cfg.autoStartHarmonyImport;
    autoStartCb.onchange = () => { cfg.autoStartHarmonyImport = autoStartCb.checked; };
    const autoStartDelayIn = document.getElementById('falcon-opt-auto-start-delay');   // #829
    autoStartDelayIn.value = cfg.autoStartDelayS;
    autoStartDelayIn.onchange = () => { cfg.autoStartDelayS = autoStartDelayIn.value; autoStartDelayIn.value = cfg.autoStartDelayS; };
    const reloadAfterCb = document.getElementById('falcon-opt-reload-after-import');   // #588
    reloadAfterCb.checked = cfg.reloadReleaseAfterImport;
    reloadAfterCb.onchange = () => { cfg.reloadReleaseAfterImport = reloadAfterCb.checked; };
    const openNewTabCb = document.getElementById('falcon-opt-open-new-tab');
    openNewTabCb.checked = cfg.openHarmonyInNewTab;
    openNewTabCb.onchange = () => { cfg.openHarmonyInNewTab = openNewTabCb.checked; };
    // #578 round 3: the port is used for the ?tport= parameter whether or not the
    // box is ticked, so it must stay editable — it used to grey out with the
    // checkbox, which was right when the checkbox meant "use tport at all" and is
    // wrong now that it only means "and send automatically".
    const picardCb = document.getElementById('falcon-opt-picard');
    picardCb.checked = cfg.sendToPicard;
    picardCb.onchange = () => { cfg.sendToPicard = picardCb.checked; };
    // #705: the shared log viewer (filters, a chip per worker, the debug switch, past runs,
    // Copy as Markdown)
    Log.mount(document.getElementById('falcon-body-log'));
    const sizeSlider = document.getElementById('falcon-worker-size');
    const sizeVal = document.getElementById('falcon-worker-size-val');
    sizeSlider.value = cfg.workerSize;
    sizeVal.textContent = cfg.workerSize;
    sizeSlider.oninput = () => {
      cfg.workerSize = sizeSlider.value;
      sizeVal.textContent = cfg.workerSize;
      renderWorkerLayout();   // resizes every visible card AND rescales its iframe
    };
    // drag by header
    const hdr = document.getElementById('falcon-hdr');
    // majkinetor (2026-10-19): "falcon is glitchy when moving window around during batch processing". A worker's
    // MusicBrainz page booting holds the main thread, the cursor runs ahead of the window onto a worker's iframe,
    // and the iframe's document took the moves and the release: the window jumped, or stayed on the cursor after
    // the button was up. While dragging, iframes let the pointer through (html.falcon-dragging), moves are applied
    // once a frame, and a move with the button up ends the drag.
    let dragging = false, dx = 0, dy = 0, at = null, frame = 0;
    const endDrag = () => { dragging = false; at = null; document.documentElement.classList.remove('falcon-dragging'); };
    const place = () => {
      frame = 0; if (!dragging || !at) return;
      panel.style.right = 'auto'; panel.style.bottom = 'auto';
      panel.style.left = Math.max(0, Math.min(window.innerWidth - 60, at.x - dx)) + 'px'; panel.style.top = Math.max(0, Math.min(window.innerHeight - 40, at.y - dy)) + 'px';
    };
    hdr.addEventListener('mousedown', e => {
      if (e.target.closest('button, a') || e.button !== 0) return;
      dragging = true;
      document.documentElement.classList.add('falcon-dragging');
      const r = panel.getBoundingClientRect();
      // detach from the centering transform BEFORE reading dx/dy — otherwise the
      // first drag move jumps (translate(-50%,-50%) would double-apply against the
      // new left/top). getBoundingClientRect() already reflects the transformed
      // (visual) position, so this keeps the panel exactly where it looked like it was.
      panel.style.transform = 'none'; panel.style.left = r.left + 'px'; panel.style.top = r.top + 'px'; panel.style.right = 'auto'; panel.style.bottom = 'auto';
      dx = e.clientX - r.left; dy = e.clientY - r.top;
      e.preventDefault();
    });
    window.addEventListener('mousemove', e => {
      if (!dragging) return;
      if (!(e.buttons & 1)) { endDrag(); return; }   // let go where the page didn't hear it
      at = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(place);
    });
    window.addEventListener('mouseup', e => { if (!dragging) return; at = { x: e.clientX, y: e.clientY }; place(); endDrag(); });
    window.addEventListener('blur', () => { if (dragging) endDrag(); });
    // Normalise tab visibility through the same code path the tab buttons use,
    // so the panes can never start in a state setTab() wouldn't produce. The
    // Workers pane in particular must not be display:none (see setTab) — it was
    // shipped that way in the initial markup, so workers only ran once you'd
    // clicked the Workers tab at least once (majkinetor: "workers still not
    // starting without watching them").
    setTab(tab);
  }
  // ⚠ The Workers pane must NEVER be display:none while workers are running.
  // #467 (majkinetor: "when worker tab is not open, it doesnt work"): a worker
  // iframe inside a display:none container loads and fills fine, but its submit
  // click goes nowhere — his log shows the button found and enabled, MB
  // reporting no error, and the page simply never navigating for the full 50s;
  // opening the tab made the same 3 items finish in 5s. Browsers don't run a
  // display:none subtree's rendering, and the form submission dies with it.
  // So hide it the way that keeps it fully live: parked off-screen, still laid
  // out, still rendering. (Idle cards can still be display:none — they have no
  // work in flight to lose. See renderWorkerLayout.)
  const OFFSCREEN = 'position:absolute;left:-100000px;top:0;width:1200px;height:800px;overflow:auto;';
  function setTab(t) {
    tab = t;
    ['queue', 'workers', 'log', 'options'].forEach(n => { const b = document.getElementById('falcon-tab-' + n); if (b) b.classList.toggle('falcon-tab-on', n === t); });
    document.getElementById('falcon-body-queue').style.display = t === 'queue' ? 'flex' : 'none';
    const w = document.getElementById('falcon-body-workers');
    if (t === 'workers') w.style.cssText = 'display:block;padding:8px 10px;overflow:auto;flex:1';
    else w.style.cssText = OFFSCREEN + 'display:block;padding:8px 10px;';
    document.getElementById('falcon-body-log').style.display = t === 'log' ? 'flex' : 'none';
    document.getElementById('falcon-body-options').style.display = t === 'options' ? 'flex' : 'none';
    if (t === 'log') {
      // #705 (majkinetor: "Switching to falcon log is not instant"): a slow listing of the past runs is logged
      const t0 = performance.now();
      Log.refresh();
      const ms = Math.round(performance.now() - t0);
      if (ms > 50) log('debug', `log tab: listing the past runs took ${ms} ms`);
      const l = document.querySelector('#falcon-body-log .mbu-log-list'); if (l) l.scrollTop = l.scrollHeight;   // it couldn't scroll while hidden
    }
    if (t === 'workers') renderWorkerLayout();   // sizes were computed while off-screen; recompute for the real viewport
    fitBars();   // a bar that was hidden measured 0-wide; re-fit now it's laid out
  }
  // on a phone MB's page is wider than the screen: the window fills what is on screen
  const PIN = ['left', 'top', 'width', 'height', 'max-width', 'max-height', 'min-width', 'transform', 'right', 'bottom', 'box-sizing'];
  function phonePin() {
    if (!panel) return;
    const vv = window.visualViewport;
    const on = vv && panel.style.display !== 'none' && !panel.dataset.headless && matchMedia('(max-width: 640px)').matches;
    if (!on) { if (panel.dataset.pinned) { PIN.forEach(k => panel.style.removeProperty(k)); panel.style.cssText += panel.dataset.pinned; delete panel.dataset.pinned; } return; }
    if (!panel.dataset.pinned) panel.dataset.pinned = PIN.map(k => panel.style.getPropertyValue(k) ? k + ':' + panel.style.getPropertyValue(k) + ';' : '').join('');
    const o = { left: vv.offsetLeft + 'px', top: vv.offsetTop + 'px', width: vv.width + 'px', height: vv.height + 'px', 'max-width': 'none', 'max-height': 'none', 'min-width': '0', transform: 'none', right: 'auto', bottom: 'auto', 'box-sizing': 'border-box' };
    for (const k in o) panel.style.setProperty(k, o[k], 'important');
    fitBars();
  }
  if (window.visualViewport) { visualViewport.addEventListener('resize', phonePin); visualViewport.addEventListener('scroll', phonePin); }
  function showPanel() {
    ensurePanel();
    if (panel.dataset.headless) {   // #680: back from a headless batch's off-screen spot
      let was = {}; try { was = JSON.parse(panel.dataset.headless); } catch (e) {}
      delete panel.dataset.headless;
      panel.style.left = was.left || '50%'; panel.style.top = was.top || '50%';
      panel.style.removeProperty('opacity'); panel.style.removeProperty('pointer-events');
    }
    panel.style.display = 'flex'; renderQueue(); fitBars(); phonePin();
  }
  function togglePanel() { ensurePanel(); if (panel.style.display === 'none' || panel.dataset.headless) showPanel(); else panel.style.display = 'none'; }

  // #467 (majkinetor): "maximize" — grows the whole panel (and, on the Workers tab,
  // gives each worker card more natural room) so log/queue/worker content isn't
  // squinted at in a 460px-wide box. Detaches from whatever corner it's anchored to
  // (or wherever it's been dragged) and restores the exact prior box on toggle-back.
  let _maxed = false, _prevBox = null;
  function toggleMaximize() {
    const btn = document.getElementById('falcon-maximize');
    if (!_maxed) {
      _prevBox = { left: panel.style.left, top: panel.style.top, right: panel.style.right, bottom: panel.style.bottom, width: panel.style.width, height: panel.style.height, maxWidth: panel.style.maxWidth, maxHeight: panel.style.maxHeight, transform: panel.style.transform };
      panel.style.left = '3vw'; panel.style.top = '3vh'; panel.style.right = 'auto'; panel.style.bottom = 'auto'; panel.style.transform = 'none';
      panel.style.width = '94vw'; panel.style.maxWidth = '94vw'; panel.style.height = '94vh'; panel.style.maxHeight = '94vh';
      _maxed = true; if (btn) { btn.textContent = '❐'; btn.dataset.tip = 'Restore'; }
    } else {
      if (_prevBox) Object.assign(panel.style, _prevBox);
      _maxed = false; if (btn) { btn.textContent = '⛶'; btn.dataset.tip = 'Maximize'; }
    }
    fitBars();
  }

  const DOT = { queued: '#999999', active: '#e08a1e', done: '#2e9e5b', partial: '#d68910', failed: '#c0392b', manual: '#6b5bce', skipped: '#5b8fa8' };
  // #506 (majkinetor): "queue processing status fields should have color which
  // should be used for row background in unintrusive way" — same palette as the
  // status dot, just a faint tint (~7% alpha) so it reads at a glance without
  // fighting the row's text for attention.
  const ROW_BG = Object.fromEntries(Object.entries(DOT).map(([k, v]) => [k, v + '12']));
  // #495: a bare slice(0,3) collides — 'release' and 'release_group' both give
  // 'rel'. Everything else still just takes its natural first 3 letters.
  const TYPE_BADGE = { release_group: 'rg' };
  // #663: a url queued under several link types is one line with a chip per type
  function groupedLinks(it) {
    const results = it.urlResults || [], byUrl = new Map();
    for (const u of it.urls) {
      if (!byUrl.has(u.url)) byUrl.set(u.url, { url: u.url, types: [], results: [] });
      const g = byUrl.get(u.url);
      if (u.linkTypeId && !g.types.includes(u.linkTypeId)) g.types.push(u.linkTypeId);
    }
    for (const r of results) if (byUrl.has(r.url)) byUrl.get(r.url).results.push(r);
    return [...byUrl.values()];
  }
  const LINKS_SHOWN = 3;
  let _linksOpen = new Set();   // rows whose link list is shown past the first LINKS_SHOWN
  function renderLinks(it) {
    const groups = groupedLinks(it);
    const dis = it.status === 'active' ? 'disabled' : '';
    const add = _newLink === it.id ? `<div class="falcon-ln falcon-ln-new"><input type="text" class="falcon-link-new" data-id="${it.id}" placeholder="paste a link" data-tip="Add a link: paste its URL" ${dis} /></div>` : '';
    if (!groups.length) return `<div class="falcon-links">${add}</div>`;
    const all = _linksOpen.has(it.id) || groups.length <= LINKS_SHOWN + 1;
    const shown = all ? groups : groups.slice(0, LINKS_SHOWN);
    const rows = shown.map(g => {
      const failed = g.results.find(r => !r.ok && !r.present), done = g.results.length && !failed;
      const present = !failed && g.results.find(r => r.present);   // #671: already on the entity
      const icon = failed ? '✗' : done ? '✓' : '·';
      const color = failed ? 'var(--mbu-error)' : done ? 'var(--mbu-ok)' : 'var(--mbu-text-weak)';
      // #663 (majkinetor): "Find another way for prefix" — the status mark opens the link; the service name is gone
      const opts = cur => [...new Set([...(cur ? [String(cur)] : []), ...urlTypesFor(it.entityType)])].filter(t => t === String(cur) || !g.types.map(String).includes(t)).map(t => `<option value="${t}"${t === String(cur) ? ' selected' : ''}>${esc(linkTypeName(t))}</option>`).join('');
      const pending = _pendingType && _pendingType.id === it.id && _pendingType.url === g.url;
      return `<div class="falcon-ln" data-tip="${failed && failed.error ? esc(failed.error) : ''}">
        <input type="text" class="falcon-link-url" data-id="${it.id}" data-url="${esc(g.url)}" value="${esc(g.url)}" data-tip="Edit the link\nEmpty it to remove it" ${dis} />
        <span class="falcon-lt"><a class="falcon-lst" href="${esc(g.url)}" target="_blank" rel="noopener" data-tip="Open ${esc(g.url)}${failed && failed.error ? '&#10;⚠ ' + esc(failed.error) : present ? '&#10;⚠ ' + esc(present.error) : ''}" style="color:${color}">${icon === '·' ? '↗' : icon}</a>${g.types.map(t => `<span class="falcon-ltb" data-tip="The link type: pick another to change it"><select style="width:${Math.round(linkTypeName(t).length * 5.4 + 12)}px" class="falcon-link-type-chg" data-id="${it.id}" data-url="${esc(g.url)}" data-old="${esc(t)}" ${dis}>${opts(t) || `<option selected>${esc(linkTypeName(t))}</option>`}</select><button type="button" class="falcon-link-type-del" data-id="${it.id}" data-url="${esc(g.url)}" data-type="${esc(t)}" data-tip="Remove this type" ${dis}>✕</button></span>`).join('')}${pending ? `<span class="falcon-ltb falcon-ltb-new"><select class="falcon-link-type" data-id="${it.id}" data-url="${esc(g.url)}"><option value="">type…</option>${opts(null)}</select></span>` : ''}${!g.types.length && !pending ? '<span class="falcon-lauto" data-tip="No type: MusicBrainz guesses it from the URL">auto</span>' : ''}</span>
        <button type="button" class="falcon-link-type-add" data-id="${it.id}" data-url="${esc(g.url)}" data-tip="Add a type to this link" ${dis}>+</button>
        <button type="button" class="falcon-link-del" data-id="${it.id}" data-url="${esc(g.url)}" data-tip="Remove this link from the queue row" ${dis}>✕</button>
      </div>`;
    }).join('');
    const rest = groups.slice(LINKS_SHOWN);
    const more = groups.length > LINKS_SHOWN + 1
      ? `<button type="button" class="falcon-more" data-id="${it.id}">${all ? 'show fewer' : `+ ${rest.length} more (${esc([...new Set(rest.map(g => linkService(g.url)))].join(', '))})`}</button>` : '';
    return `<div class="falcon-links">${rows}${more}${add}</div>`;
  }
  // #663: alias rows. The row's boxes are read into the alias as they change; the rest of the alias
  // (type, primary, sort name) is kept. name@locale in the name box sets the language box too.
  function readAliasRow(row, it, idx) {
    const a = it && it.aliases[idx]; if (!row || !a) return;
    const nm = row.querySelector('.falcon-alias-nm'), loc = row.querySelector('.falcon-alias-loc');
    const before = a.name + '@' + a.locale;
    const m = nm.value.match(/^(.*\S)\s*@\s*([A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*)\s*$/);
    if (m) { nm.value = m[1]; loc.value = m[2]; }
    a.name = nm.value.trim();
    a.locale = loc.value.trim().replace('-', '_');
    // #663 (majkinetor): "Last input is used for new ones" — the language last typed is the next alias's
    if (a.locale && a.locale !== cfg.aliasLang) cfg.aliasLang = a.locale;
    if (before !== a.name + '@' + a.locale) dbg('alias', `${it.id} alias ${idx}: ${before} → ${a.name}@${a.locale}`);
  }
  function addAliasRow(id, at) {
    const it = queue.find(q => q.id === id); if (!it || it.status === 'active') return;
    it.aliases = it.aliases || [];
    const idx = at == null ? it.aliases.length : at;
    it.aliases.splice(idx, 0, { name: '', locale: cfg.aliasLang || '', type: '', primary: false, sortName: '', begin: '', end: '', ended: false });
    renderQueue();
    const box = document.querySelector(`#falcon-queue-list .falcon-alias-nm[data-id="${id}"][data-idx="${idx}"]`);
    if (box) { box.focus({ preventScroll: true }); box.scrollIntoView({ block: 'nearest' }); }
  }
  function dropEmptyAliases() {
    let n = 0;
    queue.forEach(it => { const k = (it.aliases || []).length; if (k) { it.aliases = it.aliases.filter(a => a && String(a.name || '').trim()); n += k - it.aliases.length; } });
    return n;
  }
  // on to the next (or previous) row's aliases, opening it: a new alias row there, ready to type
  function aliasGoRow(id, d) {
    let i = _visibleIds.indexOf(id) + d, next = null;
    for (; i >= 0 && i < _visibleIds.length; i += d) { const it = queue.find(q => q.id === _visibleIds[i]); if (it && it.status !== 'active') { next = it; break; } }
    if (!next) { dbg('keys', `alias Enter on ${id}: no ${d > 0 ? 'next' : 'previous'} row`); renderQueue(); return; }
    if (_navOpened.has(id)) { _expandedIds.delete(id); _navOpened.delete(id); }
    if (!_expandedIds.has(next.id)) { _expandedIds.add(next.id); _navOpened.add(next.id); }
    dbg('keys', `alias Enter on ${id} → the aliases of ${next.id}`);
    addAliasRow(next.id, null);
  }
  // #663 (majkinetor): "Add option to edit elements, and remove them. Add/change/remove
  // type, edit link, remove row." A url with no type is left for MusicBrainz to guess, as
  // pasted links always were.
  let _pendingType = null;
  let _newLink = null;   // the row whose empty link box is open (the + by Links)   // {id, url}: the link whose [+] badge is waiting for a type
  function editLink(id, op, url, val, old) {
    const it = queue.find(i => i.id === id);
    if (!it || it.status === 'active') return;
    const v = String(val || '').trim(), before = it.urls.length;
    if (op === 'url') {
      if (!v) it.urls = it.urls.filter(u => u.url !== url);
      else it.urls.forEach(u => { if (u.url === url) u.url = v; });
      log('info', `${entityLabel(it)} — link ${url} → ${v || '(removed)'}`);
    } else if (op === 'remove') {
      it.urls = it.urls.filter(u => u.url !== url);
      log('info', `${entityLabel(it)} — link ${url} removed`);
    } else if (op === 'add') {
      if (!v) return;
      if (!/^https?:\/\//i.test(v)) { log('warn', `${entityLabel(it)} — "${v}" is not a link (it needs http:// or https://)`); renderQueue(); return; }
      _newLink = null;
      if (!it.urls.some(u => u.url === v)) it.urls.push({ url: v, linkTypeId: null });
      log('info', `${entityLabel(it)} — link ${v} added`);
    } else if (op === 'type') {
      if (!v) return;
      const untyped = it.urls.find(u => u.url === url && !u.linkTypeId);
      if (untyped) untyped.linkTypeId = v;
      else if (!it.urls.some(u => u.url === url && String(u.linkTypeId) === v)) it.urls.push({ url, linkTypeId: v });
      log('info', `${entityLabel(it)} — link ${url} gets the type ${linkTypeName(v)}`);
    } else if (op === 'retype') {
      if (!v || v === String(old)) return;
      if (it.urls.some(u => u.url === url && String(u.linkTypeId) === v)) it.urls = it.urls.filter(u => !(u.url === url && String(u.linkTypeId) === String(old)));
      else it.urls.forEach(u => { if (u.url === url && String(u.linkTypeId) === String(old)) u.linkTypeId = v; });
      log('info', `${entityLabel(it)} — link ${url}: ${linkTypeName(old)} → ${linkTypeName(v)}`);
    } else if (op === 'untype') {
      const rest = it.urls.filter(u => u.url === url && String(u.linkTypeId) !== String(v));
      it.urls = it.urls.filter(u => u.url !== url).concat(rest.length ? rest : [{ url, linkTypeId: null }]);
      log('info', `${entityLabel(it)} — link ${url} loses the type ${linkTypeName(v)}`);
    }
    dbg('links', `${it.id} ${op} ${url} ${v}: ${before} → ${it.urls.length} url entries ${JSON.stringify(it.urls)}`);
    renderQueue();
  }
  // The editable fields, keyed by the column name the keyboard walk uses (#663).
  // Both views draw the same fields in this order, so Tab and Enter mean the same
  // thing in each.
  function fieldCols(it) {
    return [
      RENAMEABLE.has(it.entityType) && 'name',
      DISAMBIGUATABLE.has(it.entityType) && 'disambig',
      cfg.queueView !== 'grid' && it.entityType === 'release' && 'barcode',   // #713; the grid has it below the row
      cfg.queueView !== 'grid' && it.entityType === 'release' && 'event',     // #783; so are these two
      cfg.queueView !== 'grid' && it.entityType === 'release' && 'tracks',
      it.entityType === 'recording' && 'length',
      it.entityType === 'recording' && 'isrc',
      cfg.queueView !== 'grid' && 'alias',   // the grid edits aliases below the row, off the keyboard walk
      cfg.queueView !== 'grid' && 'tags',    // #1009; the grid has them below the row too
      it.entityType === 'recording' && 'video',
    ].filter(Boolean);
  }
  function fieldHtml(it, col, short) {
    const dis = it.status === 'active' ? 'disabled' : '';
    if (col === 'name') return `<input type="text" class="falcon-rename-input${it.rename ? ' falcon-renamed' : ''}" data-id="${it.id}" data-col="name"
          data-tip="A new name for this entity\nLeave it as it is to keep the current one"
          placeholder="${esc(it.name || 'new name')}" value="${esc(it.rename || it.name || '')}" ${dis} />`;
    if (col === 'disambig') return `<input type="text" class="falcon-disambiguation-input" data-id="${it.id}" data-col="disambig" placeholder="${short ? 'disambiguation' : 'disambiguation comment'}" value="${esc(it.disambiguation || '')}" ${dis} />`;
    if (col === 'barcode') { const none = it.barcode === 'none';   // #1225: or none, MusicBrainz's "no barcode" box
      return `<span class="falcon-bc"><input type="text" class="falcon-barcode-input" data-id="${it.id}" data-col="barcode" inputmode="numeric" placeholder="${none ? 'no barcode' : 'barcode, for a release that has none'}" data-tip="A barcode, for a release that has none\nA release with a barcode keeps its own." value="${none ? '' : esc(it.barcode || '')}" ${none ? 'disabled' : dis} /><label class="falcon-nobc-lbl" data-tip="This release does not have a barcode\nTicks MusicBrainz's box, for a release that has no barcode yet. A release with a barcode keeps it."><input type="checkbox" class="falcon-nobc-input" data-id="${it.id}" ${none ? 'checked' : ''} ${dis} /> none</label></span>`; }
    // #783: a release event, for a release that has none; track titles and lengths; a recording's own length
    if (col === 'event') return `<input type="text" class="falcon-event-input" data-id="${it.id}" data-col="event" placeholder="${short ? 'date country' : 'date and country, for a release that has none: 2014-02-20 XW'}" data-tip="A release event, for a release that has none\nThe date (\`YYYY\`, \`YYYY-MM\` or \`YYYY-MM-DD\`), then the country's code (\`XW\` for [Worldwide]). A release with an event keeps its own." value="${esc(it.event ? eventText(it.event) : '')}" spellcheck="false" ${dis} />`;
    if (col === 'tracks') return `<input type="text" class="falcon-tracks-input" data-id="${it.id}" data-col="tracks" placeholder="${short ? 'medium.track "title" length' : 'track titles and lengths: 1.2 "New title" 5:02; 1.3 6:58'}" data-tip="Track titles and lengths\nEach as \`medium.track\`, a quoted title, then a length, separated by \`;\`, as in \`1.2 &quot;New title&quot; 5:02\`\n\`+rec\` after the title: the recording gets that title too\nA track that changed since these were set keeps what it has." value="${esc(tracksText(it.tracks))}" spellcheck="false" ${dis} />`;
    if (col === 'length') return `<input type="text" class="falcon-length-input" data-id="${it.id}" data-col="length" inputmode="numeric" placeholder="m:ss" data-tip="The recording's length (\`m:ss\`)\nFor a recording without tracks: MusicBrainz takes any other's from its tracks." value="${esc(it.length ? lenText(it.length) : '')}" spellcheck="false" ${dis} />`;
    if (col === 'isrc') return `<input type="text" class="falcon-isrc-input" data-id="${it.id}" data-col="isrc" placeholder="${short ? 'ISRCs' : 'ISRCs, comma-separated'}" value="${esc((it.isrcs || []).join(', '))}" ${dis} />`;
    if (col === 'tags') return `<input type="text" class="falcon-tags-input" data-id="${it.id}" data-col="tags" placeholder="tags, comma-separated" data-tip="Tags to vote for, comma-separated\nA tag is your vote, not an edit: it takes no edit note" spellcheck="false" value="${esc(tagsOf(it.tags).join(', '))}" ${dis} />`;
    if (col === 'video') return `<input type="checkbox" class="falcon-video-input mbu-video" data-id="${it.id}" data-col="video" data-tip="This recording is a video\nMusicBrainz's Video checkbox" ${it.video ? 'checked' : ''} ${dis} />`;
    if (col === 'alias') {
      // #535: aliases apply to every entity type. Each alias is one MB edit; the
      // bulk case ("2 translations for all recordings") is meant to arrive as
      // JSON, so this stays a light add/remove list rather than a form.
      // #663 (majkinetor): "each alias on its own row along with the language … so it behaves like
      // links. Have + to add new". The language box falls back to the toolbar's Alias language.
      const walk = short === 'sub' ? '' : ' data-col="alias"';
      const rows = (it.aliases || []).map((a, idx) => `<div class="falcon-al" data-tip="${esc([a.type, a.primary ? 'primary for locale' : '', a.sortName ? 'sort: ' + a.sortName : ''].filter(Boolean).join(' · '))}">
          <input type="text" class="falcon-alias-nm" data-id="${it.id}" data-idx="${idx}"${idx === 0 ? walk : ''} value="${esc(a.name)}" placeholder="alias${a.primary ? ' ★' : ''}" data-tip="The alias\n\`name@locale\` sets its language too.\nEnter: add another" ${dis} />
          <input type="text" class="falcon-alias-loc" data-id="${it.id}" data-idx="${idx}" value="${esc(a.locale || '')}" placeholder="lang" data-tip="The alias's language (locale)\nLike \`en\` or \`sr_Latn\`; empty for none" spellcheck="false" ${dis} />
          <button type="button" class="falcon-alias-del" data-id="${it.id}" data-idx="${idx}" data-tip="Remove this alias from the queue row" ${dis}>✕</button></div>`).join('');
      return `<div class="falcon-als">${rows}</div>`;
    }
    return '';
  }
  const FIELD_LABEL = { name: 'Name', disambig: 'Disambiguation', barcode: 'Barcode', event: 'Event', tracks: 'Tracks', length: 'Length', isrc: 'ISRCs', alias: 'Aliases', tags: 'Tags', video: 'Video' };
  // #663 (majkinetor): the + that adds a link or an alias sits by its label
  const plusLbl = (it, kind, walk) => {
    const dis = it.status === 'active' ? 'disabled' : '';
    const has = kind === 'alias' ? (it.aliases || []).length : 0;
    return `<span class="falcon-lbl">${kind === 'alias' ? 'Aliases' : 'Links'}<button type="button" class="falcon-${kind}-plus falcon-lplus" data-id="${it.id}"${kind === 'alias' && !has && walk ? ' data-col="alias"' : ''} data-tip="Add ${kind === 'alias' ? 'an alias' + (cfg.aliasLang ? '&#10;In ' + esc(cfg.aliasLang) + ', the language typed last' : '') : 'a link'}" ${dis}>+</button></span>`;
  };
  // `gridSub`: the grid already has the fields on its line, so its sub-row is links + cover only
  function renderRowDetail(it, gridSub) {
    // #474/#533/#534/#535/#571: the editable fields; #663 lays them out as one
    // labelled form. The name box is prefilled with the CURRENT name (#571: the
    // job is conforming names, not retyping them); its change handler stores
    // nothing while it still equals that name, so a row you only looked at
    // never submits an edit.
    const links = renderLinks(it);
    const fields = (gridSub ? (it.entityType === 'release' ? ['barcode', 'event', 'tracks', 'alias', 'tags'] : ['alias', 'tags']) : fieldCols(it)).map(col => col === 'alias'
      ? plusLbl(it, 'alias', !gridSub) + fieldHtml(it, col, gridSub ? 'sub' : undefined) : col === 'video'
      ? `<span class="falcon-lbl">Type</span><label class="falcon-video-lbl">${fieldHtml(it, col)} video</label>`
      : `<span class="falcon-lbl">${FIELD_LABEL[col]}</span>${fieldHtml(it, col)}`);
    fields.splice(!gridSub && fieldCols(it).includes('name') ? 1 : 0, 0, plusLbl(it, 'link') + links);
    // #494/#496: cover art has no urls[] row to show — the image URL IS the
    // payload, so it gets the same input treatment (auto-picked from Harmony's
    // candidates but always user-editable/overridable), plus a type picker and
    // a provider picker when more than one candidate was found. cover[] is an
    // array — one row per entry (Falcon only ever populates one today, but a
    // JSON import can carry more).
    // ⚠ A release needs both its disambiguation box and this (#533 once made
    // them alternatives and the cover editor became unreachable).
    const metaCover = it.entityType === 'release' ? `
      <div style="display:flex;flex-direction:column;gap:6px;font-size:10.5px">
        ${it.cover.map((c, idx) => `
        <div style="display:flex;flex-direction:column;gap:4px">
          <div style="display:flex;align-items:center;gap:6px">
            <input type="text" class="falcon-cover-input" data-id="${it.id}" data-idx="${idx}" placeholder="${c.candidates.length && !c.url ? 'resolving best cover…' : 'cover image URL'}" value="${esc(c.url || '')}" ${it.status === 'active' ? 'disabled' : ''}
              style="flex:1 1 auto;min-width:0;font-size:10.5px;padding:2px 6px;border:1px solid var(--mbu-border);border-radius:3px" />
            <select class="falcon-cover-type" data-id="${it.id}" data-idx="${idx}" ${it.status === 'active' ? 'disabled' : ''} data-tip="Cover art type"
              style="font-size:10.5px;padding:2px 4px;border:1px solid var(--mbu-border);border-radius:3px">${COVER_TYPES.map(t => `<option value="${esc(t)}"${(c.type || 'Front') === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>
            <input type="text" class="falcon-cover-comment-input" data-id="${it.id}" data-idx="${idx}" placeholder="image comment (optional)" value="${esc(c.comment || '')}" ${it.status === 'active' ? 'disabled' : ''}
              style="flex:1 1 auto;min-width:0;font-size:10.5px;padding:2px 6px;border:1px solid var(--mbu-border);border-radius:3px" />
          </div>
          ${c.candidates.length > 1 ? `<div style="display:flex;gap:6px;flex-wrap:wrap">${c.candidates.map(cand => `<button type="button" class="falcon-cover-pick" data-id="${it.id}" data-idx="${idx}" data-url="${esc(cand.url)}" data-tip="${esc(cand.url)}" ${it.status === 'active' ? 'disabled' : ''} style="border:1px solid ${cand.url === c.url ? 'var(--mbu-accent)' : 'var(--mbu-border)'};background:${cand.url === c.url ? 'var(--mbu-accent-soft)' : 'var(--mbu-bg-raised)'};border-radius:10px;padding:1px 8px;font-size:9.5px;cursor:pointer;color:${cand.url === c.url ? 'var(--mbu-accent-deep-text)' : 'var(--mbu-text)'}">${esc(cand.provider)}${cand.width ? ` ${cand.width}×${cand.height}` : ''}</button>`).join('')}</div>` : ''}
        </div>`).join('')}
        ${it.coverExistingCount ? `<div style="color:var(--mbu-warn);font-size:10px">⚠ this release already has ${it.coverExistingCount} cover image${it.coverExistingCount === 1 ? '' : 's'} — Harmony doesn't check before suggesting one, so adding this may create a duplicate</div>` : ''}
      </div>` : '';
    if (metaCover) fields.push(`<span class="falcon-lbl">Cover</span>${metaCover}`);
    return `<div class="falcon-form">${fields.join('')}</div>`;
  }
  // #497: one chip per distinct entity type currently in the queue, showing
  // its count — click to toggle whether that type's still-queued items get
  // picked up by the next run. Rebuilt on every renderQueue() so it always
  // reflects the current queue contents (types can appear/disappear as items
  // are added/removed).
  // #663: the keyboard walk. Rows are the visible queue in order; a row whose
  // item lacks the column (an artist has no ISRCs) or is mid-run is skipped.
  let _navOpened = new Set();   // list-view rows the walk opened, closed again when it leaves them
  function walkTarget(id, col, dRow, dCol) {
    const editable = it => it && it.status !== 'active';
    const byId = id2 => queue.find(i => i.id === id2);
    let idx = _visibleIds.indexOf(id);
    if (idx < 0) return null;
    if (dRow) {
      for (let i = idx + dRow; i >= 0 && i < _visibleIds.length; i += dRow) {
        const it = byId(_visibleIds[i]);
        if (editable(it) && fieldCols(it).includes(col)) return { id: it.id, col };
      }
      return null;
    }
    let cols = fieldCols(byId(id)), c = cols.indexOf(col) + dCol;
    if (c >= 0 && c < cols.length) return { id, col: cols[c] };
    for (let i = idx + dCol; i >= 0 && i < _visibleIds.length; i += dCol) {
      const it = byId(_visibleIds[i]);
      if (!editable(it)) continue;
      cols = fieldCols(it);
      if (cols.length) return { id: it.id, col: dCol > 0 ? cols[0] : cols[cols.length - 1] };
    }
    return null;
  }
  function focusField(id, col, caret) {
    const el = document.querySelector(`#falcon-queue-list [data-id="${id}"][data-col="${col}"]`);
    if (!el) { dbg('keys', `no ${col} field on ${id} to focus`); return false; }
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'nearest' });
    if (el.type === 'text') { if (caret == null) el.select(); else el.setSelectionRange(caret, caret); }
    return true;
  }
  function moveFocus(from, target) {
    const list = view => cfg.queueView === view;
    let redraw = false;
    if (list('list') && target.id !== from.dataset.id) {
      if (_navOpened.has(from.dataset.id)) { _expandedIds.delete(from.dataset.id); _navOpened.delete(from.dataset.id); redraw = true; }
      if (!_expandedIds.has(target.id)) { _expandedIds.add(target.id); _navOpened.add(target.id); redraw = true; }
    }
    _pendingFocus = { id: target.id, col: target.col, caret: null };
    // committing the field (its change handler) may redraw the queue, which
    // takes _pendingFocus with it; otherwise focus it ourselves
    from.blur();
    if (_pendingFocus && redraw) renderQueue();
    if (_pendingFocus) { const p = _pendingFocus; _pendingFocus = null; focusField(p.id, p.col, null); }
  }
  function renderTypeChips() {
    const wrap = document.getElementById('falcon-type-chips-in'); if (!wrap) return;
    const counts = {};
    queue.forEach(i => { counts[i.entityType] = (counts[i.entityType] || 0) + 1; });
    const types = Object.keys(counts).sort();
    if (!types.length) { wrap.innerHTML = ''; return; }
    wrap.innerHTML = types.map(t => {
      const on = !_disabledTypes.has(t);
      const label = TYPE_BADGE[t] || t.slice(0, 3);
      return `<button type="button" class="falcon-type-chip" data-type="${esc(t)}" data-tip="${on ? `Every ${esc(t)} item is in the next run&#10;Click: leave them out` : `Every ${esc(t)} item is left out of the next run&#10;Click: put them back`}"
        style="border:1px solid ${on ? '#1b2a4a' : 'var(--mbu-border)'};background:${on ? '#1b2a4a' : 'var(--mbu-bg-raised)'};color:${on ? '#fff' : 'var(--mbu-text-dim)'};border-radius:12px;padding:2px 10px;font-size:10.5px;cursor:pointer;text-transform:uppercase">${esc(label)} ${counts[t]}</button>`;
    }).join('');
  }
  // #513 (majkinetor): "Its still not easily seeable that there were issues.
  // Lets add some chip with results in appropriate color if there are
  // issues." One chip per non-trivial outcome status, colored from the
  // same DOT palette the row dots already use. Clicking toggles
  // _statusFilter, so it doubles as "show me just those."
  // #513 follow-up (majkinetor): "Lets add other statuses that are not
  // Done/Excluded here (Like skipped, partial etc.)" — every SETTLED
  // outcome except the plain success ('done') gets a chip now, including
  // 'skipped' (an intentional no-op, not a failure, but still worth being
  // able to see/filter at a glance). 'queued'/'active' are work still in
  // progress, not an outcome — the progress bar already covers those;
  // 'excluded' isn't a real status at all, just a display label for a
  // still-queued item whose type is toggled off.
  const CHIP_STATUSES = ['failed', 'partial', 'manual', 'skipped'];
  function renderStatusChips() {
    const wrap = document.getElementById('falcon-status-chips'); if (!wrap) return;
    const counts = {};
    queue.forEach(i => { if (CHIP_STATUSES.includes(i.status)) counts[i.status] = (counts[i.status] || 0) + 1; });
    const present = CHIP_STATUSES.filter(s => counts[s]);
    if (_statusFilter && !counts[_statusFilter]) _statusFilter = null;   // the last item in that state was removed/re-run
    // #513 follow-up (majkinetor, live: "I don't like version without
    // background color as its not greatly visible... Lets make it always
    // have red background and find other method to show toggle state.") —
    // always filled now; the active filter is shown with a white ring
    // instead of losing the fill.
    wrap.innerHTML = present.map(s => {
      const on = _statusFilter === s;
      const color = DOT[s];
      return `<button type="button" class="falcon-status-chip" data-status="${esc(s)}" data-tip="${on ? 'Click: show every item again' : `Click: show only ${esc(s)} items`}"
        style="border:1.5px solid ${color};background:${color};color:#fff;border-radius:12px;padding:2px 10px;font-size:11px;font-weight:700;cursor:pointer;text-transform:uppercase;white-space:nowrap;flex:0 0 auto;${on ? 'box-shadow:0 0 0 2px #fff' : ''}">${esc(s)} ${counts[s]}</button>`;
    }).join('');
  }
  // #663: the grid view, one line per row. The links column opens a sub-row with
  // the link list (and a release's cover editor), sharing the list view's
  // expanded state.
  function renderGrid(visible) {
    const head = `<tr>${selHead(true)}<th>Name</th>`
      + '<th>Disambiguation</th><th>ISRCs</th><th></th><th class="falcon-videohead" data-tip="Video">'
      + '<input type="checkbox" class="mbu-video" disabled style="opacity:1" /></th><th></th><th></th></tr>';
    const rows = visible.map(it => {
      const cols = fieldCols(it), isActive = it.status === 'active';
      const excluded = it.status === 'queued' && _disabledTypes.has(it.entityType);
      const cell = col => cols.includes(col) ? fieldHtml(it, col, true) : '';
      const expanded = _expandedIds.has(it.id);
      const nLinks = groupedLinks(it).length;
      const hasCover = it.entityType === 'release';
      const sub = expanded
        ? `<tr class="falcon-sub" data-id="${it.id}"><td colspan="10">${renderRowDetail(it, true)}</td></tr>` : '';
      const nLinksTxt = nLinks ? nLinks + (nLinks === 1 ? ' link' : ' links') : '', nAl = (it.aliases || []).length;
      const what = [nLinksTxt, nAl ? nAl + (nAl === 1 ? ' alias' : ' aliases') : '', tagsOf(it.tags).length ? 'tags' : '', hasCover ? 'cover art' : ''].filter(Boolean).join(', ');
      return `<tr class="falcon-row" data-id="${it.id}" style="background:${ROW_BG[it.status] || ''};${excluded ? 'opacity:.45' : ''}" data-tip="${it.error ? esc(it.error) : ''}">
        <td><input type="checkbox" class="falcon-row-check" data-id="${it.id}" ${_selectedIds.has(it.id) ? 'checked' : ''} ${isActive ? 'disabled' : ''} /></td>
        <td><button type="button" class="falcon-row-expand falcon-xp" data-id="${it.id}" data-tip="${expanded ? 'Hide' : 'Show and edit'} the links, aliases and tags${what ? '&#10;' + esc(what) : ''}">${expanded ? '▾' : '▸'}</button></td>
        <td style="white-space:nowrap"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${DOT[it.status] || '#999'}"></span>
          <a class="falcon-row-type" data-id="${it.id}" data-type="${esc(it.entityType)}" href="${MB_ORIGIN}/${entityUrlSegment(it.entityType)}/${it.mbid}" target="_blank" rel="noopener" data-tip="Open ${esc(entityLabel(it))}&#10;Right-click: select every ${esc(it.entityType)}" style="font-size:9px;text-transform:uppercase;color:var(--mbu-text-weak);text-decoration:none;margin-left:3px">${esc(TYPE_BADGE[it.entityType] || it.entityType.slice(0, 3))}</a></td>
        <td>${cols.includes('name') ? cell('name') : `<span style="padding:0 7px">${esc(entityLabel(it))}</span>`}</td>
        <td>${cell('disambig')}</td>
        <td>${cell('isrc')}</td>
        <td class="falcon-gsum">${esc(what)}</td>
        <td style="text-align:center">${cell('video')}</td>
        <td class="falcon-row-status" data-id="${it.id}" style="text-transform:uppercase;font-size:9px;white-space:nowrap;${it.status === 'failed' || it.status === 'partial' ? 'color:var(--mbu-error);cursor:pointer;text-decoration:underline' : 'color:var(--mbu-text-weak)'}">${excluded ? 'excluded' : it.status}</td>
        <td style="white-space:nowrap"><button type="button" class="falcon-row-opentab" data-id="${it.id}" data-tip="Open this entity's edit page in a tab, filled in" style="border:none;background:none;cursor:pointer;color:var(--mbu-text-dim)">⇗</button><button type="button" class="falcon-row-remove" data-id="${it.id}" ${isActive ? 'disabled' : ''} data-tip="Remove from queue" style="border:none;background:none;cursor:pointer;color:var(--mbu-text-weak)">✕</button></td>
      </tr>${sub}`;
    }).join('');
    const colgroup = '<colgroup><col style="width:24px"><col style="width:22px"><col style="width:46px"><col style="width:26%"><col style="width:19%"><col style="width:15%"><col><col style="width:28px"><col style="width:62px"><col style="width:44px"></colgroup>';
    return rows ? `<table class="falcon-grid">${colgroup}${head}${rows}</table>` : '';
  }
  // #663: which field to focus after the queue is redrawn — a redraw replaces
  // every input, so focus (and the keyboard walk) would otherwise drop out.
  let _pendingFocus = null;
  let _visibleIds = [];
  // #663: select-all and the selection count head the rows, in both views
  // `cells`: the grid puts each in its own header cell, over the row's own columns (#663: the ▸ lined up)
  function selHead(cells) {
    const selectable = queue.filter(i => i.status !== 'active');
    const all = selectable.length > 0 && selectable.every(i => _selectedIds.has(i.id));
    const open = queue.length > 0 && queue.every(i => _expandedIds.has(i.id));
    const parts = [`<input type="checkbox" id="falcon-select-all" data-tip="Select all" ${all ? 'checked' : ''} />`,
      `<button type="button" id="falcon-expand-all" class="falcon-xp" data-tip="${open ? 'Collapse' : 'Expand'} every row">${open ? '▾' : '▸'}</button>`,
      `<span class="falcon-selcount" id="falcon-select-count" data-tip="Selected rows">${_selectedIds.size || ''}</span>`];
    return cells ? parts.map(x => `<th class="falcon-selhead">${x}</th>`).join('') : `<span class="falcon-selhead">${parts.join('')}</span>`;
  }
  // #680: a headless batch (Mission Control's, through falcon:run with `headless` and `tag`)
  // never opens the panel; each change to its items is reported as falcon:status instead,
  // { tag, running, items: [{ entityType, mbid, name, status, error, urls }] }, once a tick.
  const _tagged = new Map();   // item id -> tag
  let _statusQueued = false;
  function emitTaggedStatus() {
    if (!_tagged.size || _statusQueued) return;
    _statusQueued = true;
    setTimeout(() => {
      _statusQueued = false;
      const byTag = new Map();
      queue.forEach(i => { const t = _tagged.get(i.id); if (t) (byTag.get(t) || byTag.set(t, []).get(t)).push(i); });
      byTag.forEach((items, tag) => {
        const detail = JSON.stringify({ tag, running, items: items.map(i => ({ entityType: i.entityType, mbid: i.mbid, name: i.name || '', status: i.status, error: i.error || '', urls: (i.urls || []).length, cover: (i.cover || []).length })) });
        document.dispatchEvent(new CustomEvent('falcon:status', { detail }));
        // forget a tag once every item settled and the run is over
        if (!running && items.every(i => !['queued', 'active'].includes(i.status))) items.forEach(i => _tagged.delete(i.id));
      });
    }, 0);
  }
  function renderQueue() {
    emitTaggedStatus();
    renderTypeChips();
    renderStatusChips();
    const list = document.getElementById('falcon-queue-list'); if (!list) return;
    const af = document.activeElement;
    const keep = _pendingFocus || (af && list.contains(af) && af.dataset.col
      ? { id: af.dataset.id, col: af.dataset.col, caret: af.type === 'text' ? af.selectionStart : null } : null);
    _pendingFocus = null;
    const visible = _statusFilter ? queue.filter(i => i.status === _statusFilter) : queue;
    _visibleIds = visible.map(i => i.id);
    const grid = cfg.queueView === 'grid';
    const viewBtn = document.getElementById('falcon-view-toggle');
    if (viewBtn) {
      viewBtn.querySelector('.falcon-bi').textContent = grid ? '☰' : '▦';
      viewBtn.querySelector('.falcon-bt').textContent = grid ? 'List' : 'Grid';
      viewBtn.dataset.tip = grid ? 'Show the queue as a list, one form per open row' : 'Show the queue as a grid, one line per row';
    }
    const listRows = grid ? '' : visible.map(it => {
      const expanded = _expandedIds.has(it.id);
      const checked = _selectedIds.has(it.id);
      const isActive = it.status === 'active';
      // #497: still queued, but its type is toggled off — won't be picked up
      // by the next run. Dimmed + a distinct label, but the underlying
      // item.status stays 'queued' (this is a queue-level filter, not an
      // outcome — an already active/done/failed item is never affected).
      const excluded = it.status === 'queued' && _disabledTypes.has(it.entityType);
      return `
      <div class="falcon-row" data-id="${it.id}" style="border-bottom:1px solid var(--mbu-border);color:var(--mbu-text);background:${ROW_BG[it.status] || ''};${excluded ? 'opacity:.45' : ''}">
        <div class="falcon-row-head" data-id="${it.id}" style="display:flex;align-items:center;gap:6px;padding:2px 0;cursor:pointer" data-tip="${it.error ? esc(it.error) : excluded ? 'This type is turned off above&#10;It is left out until you turn it back on.' : ''}">
          <input type="checkbox" class="falcon-row-check" data-id="${it.id}" ${checked ? 'checked' : ''} ${isActive ? 'disabled' : ''} style="flex:0 0 auto" />
          <button type="button" class="falcon-row-expand" data-id="${it.id}" data-tip="${groupedLinks(it).length > 1 ? 'Show or hide the URLs' : it.entityType === 'recording' ? 'Show the details&#10;Edit the disambiguation and ISRCs' : DISAMBIGUATABLE.has(it.entityType) ? 'Show the details&#10;Edit the disambiguation' + (it.entityType === 'release' ? ' and the cover art' : '') : 'Show the URL’s details'}&#10;Click: open or close this row (anywhere on it)&#10;Right-click: open or close every row" style="border:none;background:none;cursor:pointer;color:var(--mbu-text-dim);flex:0 0 auto;font-size:15px;line-height:1;width:22px;height:22px;padding:0;display:flex;align-items:center;justify-content:center">${expanded ? '▾' : '▸'}</button>
          <span style="width:8px;height:8px;border-radius:50%;background:${DOT[it.status] || '#999'};flex:0 0 auto"></span>
          <span class="falcon-row-type" data-id="${it.id}" data-type="${esc(it.entityType)}" data-tip="Right-click: select every ${esc(it.entityType)} in the queue" style="width:32px;flex:0 0 auto;font-size:9px;text-transform:uppercase;color:var(--mbu-text-weak);text-align:center;cursor:context-menu">${esc(TYPE_BADGE[it.entityType] || it.entityType.slice(0, 3))}</span>
          <a href="${MB_ORIGIN}/${entityUrlSegment(it.entityType)}/${it.mbid}" target="_blank" rel="noopener" data-tip="${esc(it.entityType)}/${esc(it.mbid)}" style="color:var(--mbu-info);text-decoration:none;font-weight:600;max-width:55%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:0 1 auto">${esc(entityLabel(it))}</a>
          ${(() => {
            // #518 (majkinetor): "When there is 1 link, its shown instead of
            // `1 link, isrc`" — disambiguation/ISRC/cover only ever got
            // folded into the summary in the zero-links branch below, so a
            // single-link item silently hid whichever of those it also had.
            //
            // #547 (majkinetor): "Here, we show no links, and do not show
            // aliases. I think we should be consistent and report only what is
            // present, without those - placeholders as they are just spam."
            // So: one list built only from fields that actually carry
            // something, and a genuinely empty row says nothing at all rather
            // than "no links — —". Aliases and video were missing from this
            // entirely — a row could show an alias chip in its own detail and
            // still summarise itself as "no links".
            const isrcN = (it.isrcs || []).filter(Boolean).length;
            const als = (it.aliases || []).filter(a => a && String(a.name || '').trim()), aliasN = als.length;
            const hasCover = (it.cover || []).some(c => c.url || (c.candidates || []).length);
            const extras = [
              it.rename ? 'rename' : '',
              it.disambiguation ? 'disambiguation' : '',
              isrcN ? (isrcN === 1 ? 'ISRC' : `${isrcN} ISRCs`) : '',
              it.video ? 'video' : '',
              // #1225: the release fields were left out of the summary, "no barcode" among them
              it.barcode ? (it.barcode === 'none' ? 'no barcode' : 'barcode') : '',
              (it.labels || []).length ? ((it.labels || []).length === 1 ? 'catalog number' : `${it.labels.length} catalog numbers`) : '',
              it.event ? 'event' : '',
              (it.tracks || []).length ? ((it.tracks || []).length === 1 ? 'track' : `${it.tracks.length} tracks`) : '',
              it.length ? 'length' : '',
              aliasN && expanded ? (aliasN === 1 ? 'alias' : `${aliasN} aliases`) : '',   // a closed row shows them by name, below
              tagsOf(it.tags).length ? 'tags: ' + tagsOf(it.tags).join(', ') : '',
              hasCover ? (it.coverExistingCount ? 'cover ⚠' : 'cover') : '',
            ].filter(Boolean).join(' + ');
            const coverTitle = hasCover && it.coverExistingCount
              ? esc(`⚠ This release already has ${it.coverExistingCount} cover image${it.coverExistingCount === 1 ? '' : 's'}\nThis may duplicate it.`) : '';
            // Count distinct URLs, as the grid does — urls[] holds one entry
            // per URL × link type, so a URL with two types counted twice.
            const linkN = groupedLinks(it).length;
            let text = '';
            if (linkN > 1) text = `<span style="color:var(--mbu-text-dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1" data-tip="${coverTitle}">${linkN} links${extras ? ' + ' + esc(extras) : ''}</span>`;
            else if (linkN === 1) text = `<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1" data-tip="${coverTitle}"><a href="${esc(it.urls[0].url)}" target="_blank" rel="noopener" style="color:var(--mbu-info);text-decoration:none">${esc(it.urls[0].url)}</a>${extras ? ` <span style="color:var(--mbu-text-dim)">+ ${esc(extras)}</span>` : ''}</span>`;
            // #494/#496: release rows never carry a urls[] entry — cover art
            // is their whole payload — so they always land here.
            else if (extras) text = `<span style="color:var(--mbu-text-dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1" data-tip="${coverTitle}">${esc(extras)}</span>`;
            // The aliases by name, as many as fit, then +N (fitAliases)
            if (aliasN && !expanded) return `<span class="falcon-sum">${text}<span class="falcon-sals" data-tip="${als.map(a => esc([a.name, a.locale, a.type, a.primary ? 'primary' : ''].filter(Boolean).join(' · '))).join('&#10;')}">`
              + als.map(a => `<span class="falcon-sal"><span>${esc(String(a.name).trim())}</span> <i>${esc(a.locale || 'alias')}</i></span>`).join(' ') + '<span class="falcon-sal-more" hidden></span></span></span>';
            if (text) return text;
            // Genuinely empty — an "Add from release" row waiting to be filled
            // in. The spacer holds the status column where it sits on every
            // other row; it deliberately says nothing.
            return '<span style="flex:1"></span>';
          })()}
          <span class="falcon-row-status" data-id="${it.id}" data-tip="${it.status === 'failed' || it.status === 'partial' ? 'Click: see what failed' : ''}" style="text-transform:uppercase;font-size:9px;flex:0 0 auto;${it.status === 'failed' || it.status === 'partial' ? 'color:var(--mbu-error);cursor:pointer;text-decoration:underline' : 'color:var(--mbu-text-weak)'}">${excluded ? 'excluded' : it.status}</span>
          <button type="button" class="falcon-row-opentab" data-id="${it.id}" data-tip="Open this entity's edit page in a tab, filled in\nTo look at it, or finish it by hand" style="border:none;background:none;cursor:pointer;color:var(--mbu-text-dim);flex:0 0 auto">⇗</button>
          <button type="button" class="falcon-row-remove" data-id="${it.id}" ${isActive ? 'disabled' : ''} data-tip="Remove from queue" style="border:none;background:none;cursor:pointer;color:var(--mbu-text-weak);flex:0 0 auto">✕</button>
        </div>
        ${expanded ? renderRowDetail(it) : ''}
      </div>`;
    }).join('');
    list.innerHTML = (grid ? renderGrid(visible) : listRows && `<div class="falcon-lhead">${selHead()}</div>${listRows}`) || (_statusFilter
      ? `<div style="color:var(--mbu-text-weak);padding:8px 0">No ${esc(_statusFilter)} items right now — <button type="button" id="falcon-status-filter-clear" style="border:none;background:none;color:var(--mbu-info);cursor:pointer;padding:0;font:inherit;text-decoration:underline">show everything</button>.</div>`
      : '<div style="color:var(--mbu-text-weak);padding:8px 0">Queue is empty — Import a JSON file, or paste its JSON here with Ctrl+V.</div>');
    if (keep) focusField(keep.id, keep.col, keep.caret);
    const selCount = document.getElementById('falcon-select-count');
    if (selCount) selCount.textContent = _selectedIds.size || '';
    const removeBtn = document.getElementById('falcon-remove-selected');
    if (removeBtn) removeBtn.setAttribute('aria-disabled', String(_selectedIds.size === 0));   // dimmed only: a disabled button gets no right-click (clear)
    const retryBtn = document.getElementById('falcon-retry-failed');
    if (retryBtn) retryBtn.disabled = !queue.some(i => i.status === 'failed' || i.status === 'partial');
    const moreBtn = document.getElementById('falcon-run-more');
    if (moreBtn) moreBtn.textContent = retryBtn && !retryBtn.disabled ? '▾•' : '▾';   // a dot: there is something to retry
    const selectAll = document.getElementById('falcon-select-all');
    if (selectAll) { const selectable = queue.filter(i => i.status !== 'active'); selectAll.checked = selectable.length > 0 && selectable.every(i => _selectedIds.has(i.id)); }
    renderProgress();
    renderCoverWarning();
    fitBars();
  }
  // #467 (majkinetor): "Lets have a progress bar". Counts anything that has
  // reached a terminal state as finished — done/partial/failed/manual all mean
  // "this one is no longer waiting on us" — so the bar tracks the run, not just
  // the successes. Bar turns amber if anything failed, so a run that completed
  // but left casualties doesn't read as a clean green sweep.
  function renderProgress() {
    emitTaggedStatus();
    const bar = document.getElementById('falcon-progress-bar');
    const track = document.getElementById('falcon-progress-track');
    const txt = document.getElementById('falcon-progress-text');
    if (!bar || !txt) return;
    // #497 (majkinetor, live: "progress bar max items remains old"): a
    // toggled-off type's still-queued items will never settle (nextQueued
    // skips them), so counting them in the denominator meant the bar could
    // never reach 100% while any type was excluded. An item that already
    // reached a terminal state BEFORE being excluded still counts — this
    // only drops the ones currently sitting out.
    const total = queue.filter(i => !(i.status === 'queued' && _disabledTypes.has(i.entityType))).length;
    // #519: a plain static bar looks the same whether a run is grinding
    // through the queue or just sitting at its last finished percentage —
    // pulse it for as long as `running` actually is, the same signal
    // updateRunBtn() already uses for its own Start/Stop label. On the
    // TRACK, not the fill: the fill sits at 0% width (invisible) for as
    // long as nothing has finished yet, exactly when the pulse matters most.
    if (track) track.classList.toggle('falcon-running', running);
    if (!total) { bar.style.width = '0%'; txt.textContent = ''; return; }
    const settled = queue.filter(i => i.status !== 'queued' && i.status !== 'active').length;
    const bad = queue.filter(i => i.status === 'failed' || i.status === 'partial').length;   // 'skipped' is a success (already up to date), not a problem
    const active = queue.filter(i => i.status === 'active').length;
    bar.style.width = Math.round((settled / total) * 100) + '%';
    bar.style.background = bad ? '#d68910' : '#2e9e5b';
    txt.textContent = `${settled}/${total}` + (active ? ` · ${active} running` : '') + (bad ? ` · ${bad} problem${bad > 1 ? 's' : ''}` : '');
  }
  // #494 follow-up (majkinetor: "that requires row to be in view. Lets put the
  // warning bellow the progress bar so its visible all the time") — a
  // standing summary of every release in the queue whose existingCount check
  // (see checkExistingCoverArt) came back positive, always visible instead of
  // needing that row expanded/scrolled into view.
  function renderCoverWarning() {
    const el = document.getElementById('falcon-cover-warning'); if (!el) return;
    const dupes = queue.filter(i => i.entityType === 'release' && i.coverExistingCount);
    if (!dupes.length) { el.style.display = 'none'; el.textContent = ''; return; }
    el.style.display = 'block';
    const names = dupes.map(i => `${entityLabel(i)} (${i.coverExistingCount})`).join(', ');
    el.textContent = `⚠ ${dupes.length} release${dupes.length > 1 ? 's' : ''} already ${dupes.length > 1 ? 'have' : 'has'} cover art — ${names}`;
  }

  // #467 (majkinetor): "click the failed label, open its worker alone in a
  // popup... show error in header" — then, after seeing a text-only version:
  // "I didn't envision item details like this. I want to have worker visible
  // there, in its active state." Tried REPARENTING the real iframe into a
  // popup next — moving an iframe element to a new parent turned out to reset
  // it to about:blank in Chromium (confirmed live), destroying the exact state
  // we were trying to preserve. The iframe must never move, so instead: jump to
  // the Workers tab and zoom the SAME card the retire/queue mechanism already
  // keeps alive in place (see retireCard) — the real, untouched iframe, just
  // shown larger, with its error now in a banner right on the card (not just a
  // hover tooltip) so it's visible once zoomed. Falls back to a plain text
  // popup (url list + error) only if the item was never picked up by any
  // worker at all (so there's no card/iframe to jump to).
  function focusItemWorker(item) {
    const idx = workerCards.findIndex(c => c.dataset.itemId === item.id);
    if (idx === -1) { showItemPopup(item); return; }
    _zoomedWorker = idx;
    setTab('workers');
    renderWorkerLayout();
  }
  let _itemPopupId = null;
  function ensureItemPopup() {
    if (document.getElementById('falcon-item-popup')) return;
    const el = document.createElement('div');
    el.id = 'falcon-item-popup';
    el.style.cssText = 'display:none;position:fixed;z-index:2147483647;left:50%;top:50%;transform:translate(-50%,-50%);width:520px;max-width:92vw;max-height:70vh;background:var(--mbu-bg);border-radius:8px;box-shadow:0 8px 28px rgba(0,0,0,.3);border:1px solid var(--mbu-border);overflow:hidden;flex-direction:column;font:12px -apple-system,Segoe UI,Arial,sans-serif';
    el.innerHTML = `
      <div id="falcon-item-popup-hdr" style="padding:8px 10px;background:#7a2020;color:#fff;display:flex;align-items:center;gap:8px">
        <span id="falcon-item-popup-title" style="flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></span>
        <button type="button" id="falcon-item-popup-close" style="background:none;border:none;color:#fff;cursor:pointer;font-size:14px">✕</button>
      </div>
      <div id="falcon-item-popup-error" style="padding:8px 10px;background:var(--mbu-error-bg);color:var(--mbu-error);font-size:11px;white-space:pre-wrap;border-bottom:1px solid var(--mbu-error)"></div>
      <div id="falcon-item-popup-body" style="padding:8px 10px;overflow:auto;flex:1"></div>
      <div style="padding:8px 10px;border-top:1px solid var(--mbu-border);display:flex;justify-content:flex-end">
        <button type="button" id="falcon-item-popup-opentab" style="padding:4px 10px;cursor:pointer">⇗ Open in tab</button>
      </div>`;
    document.body.appendChild(el);
    document.getElementById('falcon-item-popup-close').onclick = () => { el.style.display = 'none'; _itemPopupId = null; };
    document.getElementById('falcon-item-popup-opentab').onclick = () => {
      const it = queue.find(i => i.id === _itemPopupId);
      if (it) openInTab(it);
    };
  }
  function showItemPopup(item) {
    ensureItemPopup();
    _itemPopupId = item.id;
    const el = document.getElementById('falcon-item-popup');
    document.getElementById('falcon-item-popup-title').textContent = `${entityLabel(item)} — ${item.status.toUpperCase()}`;
    document.getElementById('falcon-item-popup-error').textContent = item.error || '(no error message recorded)';
    document.getElementById('falcon-item-popup-body').innerHTML = renderRowDetail(item) || '<div style="color:var(--mbu-text-weak)">No url detail available — this item was never picked up by a worker.</div>';
    el.style.display = 'flex';
  }
  // #512 follow-up (majkinetor): "add release name in the log name if present" — read
  // back from the [names] line #509 logs, for a session stored before the name key
  function extractReleaseName(entries) {
    for (const e of entries) {
      const m = /\[names\] release:[0-9a-f-]+ — (?:fetched|passed from source): "([^"]+)"/.exec(e.msg);
      if (m) return m[1];
    }
    return null;
  }
  /* #546: mark a toolbar button as working — spinner, a label saying what it
     is doing, and disabled so the action cannot be stacked on itself. Kept
     next to updateRunBtn because it shares that function's constraint: write
     the .falcon-bt / .falcon-bi spans, never the button's textContent, or the
     collapse markup is wiped and the button sticks at full width. */
  // #573: reflect whether a batch note is set, so it is obvious from the bar
  // that every edit in the run will carry one — a reason silently attached to
  // edits is the thing to avoid.
  //   force — an IMPORT is an explicit user action and must win over the
  //   don't-fight-the-cursor guard below; typing must not.
  function syncBatchNoteUi(force) {
    const btn = document.getElementById('falcon-note-btn');
    const box = document.getElementById('falcon-note-text');
    if (box && (force || document.activeElement !== box)) box.value = batchNote();
    if (!btn) return;
    const has = !!batchNote();
    btn.style.borderColor = has ? 'var(--mbu-accent)' : '';
    btn.style.color = has ? 'var(--mbu-accent-text)' : '';
    btn.style.fontWeight = has ? '700' : '';
    btn.dataset.tip = has ? `Batch edit note, on every edit in this run\n${batchNote()}`
                    : 'Batch edit note\nAdded to every edit in this run';
  }
  function setBtnBusy(btn, on, opts) {
    if (!btn) return;
    const o = opts || {};
    const bt = btn.querySelector('.falcon-bt'), bi = btn.querySelector('.falcon-bi');
    if (on) {
      if (btn.dataset.falconIdle == null) btn.dataset.falconIdle = JSON.stringify({ bt: bt ? bt.textContent : '', bi: bi ? bi.textContent : '', title: btn.dataset.tip });
      if (bt && o.label) bt.textContent = o.label;
      if (o.title) btn.dataset.tip = o.title;
    } else if (btn.dataset.falconIdle != null) {
      let was = {}; try { was = JSON.parse(btn.dataset.falconIdle); } catch (e) { /* fall through to defaults */ }
      if (bt) bt.textContent = was.bt || '';
      if (bi) bi.textContent = was.bi || '';
      btn.dataset.tip = was.title || '';
      delete btn.dataset.falconIdle;
    }
    btn.classList.toggle('falcon-busy', !!on);
    btn.disabled = !!on;
    fitBar(btn.closest('.falcon-bar'));
  }
  /* #546: MusicBrainz answering slowly is the normal case here, not the
     exception — this release's own one-request graph fetch was measured at
     20-45s against production. Nothing can make that faster (it is already a
     single request), so say so, repeatedly, instead of going silent. */
  function beginWait(what) {
    const t0 = Date.now();
    const iv = setInterval(() => {
      const s = Math.round((Date.now() - t0) / 1000);
      log('info', `still waiting on MusicBrainz for ${what} — ${s}s so far. Large releases can take half a minute; nothing is stuck.`);
    }, 5000);
    return { done: () => { clearInterval(iv); return Date.now() - t0; } };
  }
  /* #829: Auto start import counts down on Start first, as Mission Control's
     Execute does, so a batch that arrives in a tab you aren't looking at doesn't
     run before you could stop it. A click on Start during the countdown cancels. */
  let _autoStartTimer = null, _autoStartLeft = 0;
  function autoStartCountdown() {
    if (running || _autoStartTimer) return;
    _autoStartLeft = cfg.autoStartDelayS;
    log('info', `auto start in ${_autoStartLeft} s — click Start to cancel`);
    _autoStartTimer = setInterval(() => {
      if (--_autoStartLeft > 0) return updateRunBtn();
      clearInterval(_autoStartTimer); _autoStartTimer = null;
      start(); updateRunBtn();
    }, 1000);
    updateRunBtn();
  }
  function cancelAutoStart() {
    if (!_autoStartTimer) return false;
    clearInterval(_autoStartTimer); _autoStartTimer = null;
    log('info', 'auto start cancelled — you clicked Start');
    updateRunBtn();
    return true;
  }
  function updateRunBtn() {
    const b = document.getElementById('falcon-run'); if (!b) return;
    // label/icon spans only — see the expand-all note; textContent would wipe
    // out the collapse markup and leave the button stuck at full width.
    const bt = b.querySelector('.falcon-bt'), bi = b.querySelector('.falcon-bi');
    if (_autoStartTimer) {
      if (bt) bt.textContent = `Start in ${_autoStartLeft}…`;
      if (bi) bi.textContent = '▶';
      b.dataset.tip = 'Falcon starts the queue by itself\nClick: cancel';
      fitBar(b.closest('.falcon-bar'));
      return;
    }
    if (bt) bt.textContent = running ? 'Stop' : 'Start';
    if (bi) bi.textContent = running ? '■' : '▶';
    b.dataset.tip = running ? 'Stop\nThe running workers finish their current item first.' : 'Start the queue';
    fitBar(b.closest('.falcon-bar'));
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  // #851: String Theory's settings open these settings on any page, whether this script runs here or not
  document.addEventListener('mbu-open-settings', e => { if (e.detail === 'falcon' && !e.defaultPrevented) { e.preventDefault(); showPanel(); setTab('options'); } });
  if (SETTINGS_ONLY) { showPanel(); setTab('options'); return; }
  /* ── boot ────────────────────────────────────────────────────────────── */
  // #551: do nothing whatsoever on MusicBrainz's "Verifying your browser"
  // interstitial. Not merely "don't consume the token" — there is no point
  // mounting a launcher or opening a session on a page that is about to replace
  // itself. The real page loads a moment later and everything runs there
  // untouched, exactly as it does when no challenge is served.
  if (isVerifyInterstitial()) {
    try { console.info('[Falcon] MusicBrainz served its "Verifying your browser" challenge instead of the page — standing down. Nothing is consumed; Falcon starts normally on the real page once the challenge clears.'); } catch (e) {}
  } else if (ON_HARMONY) {
    ensureHarmonyButton();
    // #590: FIRST, before any of the scraping below. Harmony renders its error
    // boxes server-side, so they are in the first byte of HTML — a page that
    // errored is known to be worthless immediately, and waiting for three
    // unchanged action counts and then a 4s send countdown only delays it.
    maybeReloadOnError();
    // Harmony's actions render client-side after load — rescan until the count
    // settles (3 unchanged reads), then stop polling.
    let stableCount = 0, lastN = -1;
    const iv = setInterval(() => {
      const n = scrapeHarmonyActions().length;
      ensureHarmonyButton();
      if (n === lastN) {
        // #557: the auto-send hangs off the SAME settle signal the polling
        // already computes — sending earlier would ship a partial batch.
        if (++stableCount >= 3) { clearInterval(iv); maybeAutoSend(); }
      } else { stableCount = 0; lastN = n; }
    }, 1000);
  } else {
    const seeded = parseUrlParam();
    ensureLauncher();
    // #847: a release, release group or series Event Horizon shows in a tab loaded elsewhere gets the icon too
    try { new MutationObserver(() => ensureLauncher()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mbu-page'] }); } catch (e) { /* no icon there */ }
    // #671: a script on this same page (Platform Check's Artists & labels) hands over the
    // JSON model as a DOM event, which every userscript sandbox hears; it is queued as
    // Import queues a file, and the ack tells the sender not to open a tab instead.
    // falcon:run also starts the queue (only a script already on this page can ask that;
    // a ?falcon= link never starts on its own).
    // A root `closeWhenDone: true` on falcon:run closes the panel once that run finishes
    // with nothing failed (Platform Check's "Close Falcon after a successful import").
    // #680: a root `headless: true` keeps the panel shut, and `tag` names the batch in the
    // falcon:status reports (see emitTaggedStatus). A failed item still shows on the launcher.
    const fromPage = run => e => {
      if (typeof e.detail !== 'string') return;
      document.dispatchEvent(new CustomEvent('falcon:import-ok'));
      let root = {};
      try { root = JSON.parse(e.detail) || {}; } catch (x) { /* importQueueJson logs it */ }
      const before = new Set(queue.map(i => i.id));
      const r = importQueueJson(e.detail, 'a script on this page', { merge: true });
      if (root.tag) {
        const keys = new Set((root.items || []).map(x => normalizeEntityType(x.entityType) + ':' + String(x.mbid || '').toLowerCase()));
        queue.forEach(i => { if (!before.has(i.id) || (i.status === 'queued' && keys.has(i.entityType + ':' + String(i.mbid).toLowerCase()))) _tagged.set(i.id, String(root.tag)); });
        log('info', `batch tagged ${JSON.stringify(String(root.tag))}: ${[..._tagged.values()].filter(t => t === String(root.tag)).length} item(s)${root.headless ? ', headless (panel stays shut)' : ''}`);
        emitTaggedStatus();
      }
      if (!root.headless) showPanel();
      else if (!panel || panel.style.display !== 'flex' || panel.dataset.headless) {
        // the workers live in the panel's strip, so build it, but off-screen (showPanel brings it back)
        ensurePanel();
        if (!panel.dataset.headless) panel.dataset.headless = JSON.stringify({ left: panel.style.left, top: panel.style.top });
        panel.style.cssText += ';display:flex;left:-20000px;top:0;opacity:0;pointer-events:none';
      }
      if (run && r && (r.added || r.merged)) {
        let close = false;
        try { close = JSON.parse(e.detail).closeWhenDone === true; } catch (x) { /* importQueueJson logged it */ }
        whenQueueSettles(20000).then(() => { start(); _closeWhenDone = close && running; });
      }
    };
    document.addEventListener('falcon:import', fromPage(false));
    document.addEventListener('falcon:run', fromPage(true));
    document.addEventListener('falcon:show', () => showPanel());   // #680: Mission Control's "Open Falcon"
    const applySeed = seeded => {
      if (seeded && seeded.importText) {
        // #671: the whole JSON model, read exactly as Import reads a file
        newSession('seeded from the falcon= URL param (the JSON model)');
        importQueueJson(seeded.importText, 'the falcon= URL', { merge: true });
        showPanel();
      } else if (seeded && seeded.length) {
        // #512 (majkinetor, live: "See the log before starting queue - it
        // still contains older logs from 13:54") — falcon:session:current
        // lives in localStorage, which is shared across EVERY tab on
        // musicbrainz.org, not scoped to this one. A brand new tab opened by
        // "Send to Falcon" (or any fresh `?falcon=` seed) was reattaching to
        // whatever session the LAST tab's LAST run left behind, instead of
        // starting clean. A genuine new seed always means a new session.
        newSession(`seeded ${seeded.length} item(s) from the falcon= URL param`);
        if (seeded.fromHarmony) _harmonySeeded = true;
        addToQueue(seeded);
        showPanel();
        // #508 follow-up (majkinetor): "Auto start Harmony import (off by
        // default)" — only for a genuine Harmony-sourced seed (the GM-storage
        // token scheme), not an arbitrary `?falcon=` base64 payload some other
        // script/user constructed by hand.
        if (seeded.fromHarmony && cfg.autoStartHarmonyImport) {
          // …after the queue stops growing. See whenQueueSettles: starting on the
          // synchronous half of a Harmony payload skipped the cover and left the
          // recordings behind.
          whenQueueSettles(20000).then(() => autoStartCountdown());
        }
      }
    };
    if (seeded && seeded.awaitToken) {
      // Not in this copy's storage: another installed copy, starting after this one, may
      // hold it and hand it over (falconHandOver). It starts within moments, or not at all.
      const token = seeded.awaitToken;
      let done = false;
      const onHandOver = e => {
        const h = handedOver(token, e.detail);
        if (!h || done) return;
        done = true; document.removeEventListener('falcon:handover', onHandOver);
        log('info', 'the batch was written by another installed copy of Falcon, which handed it over');
        applySeed(decodeSeed(h.json, true, h.note));
      };
      document.addEventListener('falcon:handover', onHandOver);
      setTimeout(() => { if (done) return; done = true; document.removeEventListener('falcon:handover', onHandOver); tokenLost(); }, 4000);
    } else applySeed(seeded);
    // (An interrupted run used to force the panel open here on the Log tab. It
    // was scaffolding for chasing the tab-closing bug, and it had a nasty edge:
    // with the panel already open at boot, the launcher's first click TOGGLED IT
    // SHUT. The previous session's log is still restored and still one click
    // away on the Log tab — it just doesn't hijack the panel any more.)
    // String Theory's palette, Open Falcon: the panel shown (never toggled shut)
    document.addEventListener('mbu-open-window', e => { if (e.detail === 'falcon' && !e.defaultPrevented) { e.preventDefault(); ensurePanel(); showPanel(); } });
    window.addEventListener('keydown', e => {
      if (!e.ctrlKey || !e.altKey || e.shiftKey || e.metaKey) return;
      if ((e.key || '').toLowerCase() !== 'f') return;
      e.preventDefault(); e.stopPropagation();
      togglePanel();
    });
    // Esc closes the panel, or first whatever is open over it: an item's popup here, the
    // add menu and the log window by their own Esc. Listened to on the way down, so it
    // sees those still open. Typing in the page's own fields is left alone; in the
    // panel's fields Esc still closes it.
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
      if (!panel || panel.style.display === 'none') return;
      const pop = document.getElementById('falcon-item-popup');
      if (pop && pop.style.display !== 'none') { pop.style.display = 'none'; _itemPopupId = null; e.stopPropagation(); return; }
      if (document.querySelector('.falcon-addmenu, #mbu-logpop')) return;
      const t = e.target;
      if (t && t.closest && !t.closest('#falcon-panel') && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      // a new, still empty alias: its own Esc drops it (#663), which this one, heard first, used to beat
      const al = t && t.classList && (t.classList.contains('falcon-alias-nm') || t.classList.contains('falcon-alias-loc')) ? queue.find(q => q.id === t.dataset.id)?.aliases?.[+t.dataset.idx] : null;
      if (al && !String(al.name || '').trim()) return;
      panel.style.display = 'none';
    }, true);
  }

  // Test hook only (#467) — no behavior change; built only on a test page (#623).
  if (mbuTestHooks()) window.__falconTest = { DISAMBIGUATABLE, pageEntityContext, fetchReleaseGraph, fetchGroupReleases, releaseGraphTuples, normalizeAliases, isDuplicateAlias, fetchExistingAliases, submitAlias, runAliasItem, resolveAliasTypeId, parseLine, parsePaste, parseUrlParam, parseHarmonySeedUrl, encodeFalconPayload, scrapeHarmonyActions, makePendingToken, addToQueue, getQueue: () => queue, setQueue: q => { queue = q; renderQueue(); }, start, stop, cfg, fillAndSubmit, findAddLinkInput, findSubmitButton, findFieldError, findNoChangesWarning, setRowLinkType, addSecondRelationshipType, editUrl, buildSeedEditUrl, nextQueued, fetchEntityName, entityLabel, openInTab, getSelectedIds: () => _selectedIds, getExpandedIds: () => _expandedIds, mbThrottle, showItemPopup, focusItemWorker, importQueueJson, suspendNameLookups, resumeNameLookups, getLog: () => Log.entries().map(e => `[${e.t ? e.t.toISOString().slice(11, 19) : "--:--:--"}] ${e.sev.toUpperCase().padEnd(5)} ${e.cat ? `[${e.cat}] ` : ""}${e.msg}`), getSessionId: () => Log.sessionId(), noteUnload, editNoteText, setEditNote, isLoggedIn, scrapeHarmonyIsrcs, harmonyIsrcFallback, resolveIsrcFallback,
    // #494
    scrapeHarmonyCover, parseCoverCaptionMeta, pickBestCover, coverEditNote, gmFetch, IMGMAX, runCoverItem, mimeFromUrl, checkExistingCoverArt,
    // #495
    entityUrlSegment, activateReleaseEditNoteTab,
    // #497
    getDisabledTypes: () => _disabledTypes, setDisabledTypes: s => { _disabledTypes = s; renderQueue(); },
    // #671
    setHarmonySeeded: v => { _harmonySeeded = !!v; },
    // #500
    // #509 follow-up
    resolveMissingNames,
    // #512
    listSessionKeys, pruneOldSessions, loadSessionLines, Log,
    logRunSummary,
    // #512 follow-up: release name persisted outside the trimmable log
    sessionNameKey, noteSessionReleaseName, sessionReleaseName, deleteSessionData,
    // #593
    newSession, writeLogNow, log, dbg, LOG_PERSIST_MAX: () => LOG_PERSIST_MAX, LOG_PERSIST_HEAD: () => LOG_PERSIST_HEAD,
    // #513
    getStatusFilter: () => _statusFilter, setStatusFilter: s => { _statusFilter = s; renderQueue(); },
    // #508 follow-up
    topUpWorkers, getWorkerCardCount: () => workerCards.length, isRunning: () => running,
    // #512 follow-up
    sessionHasRealWork, extractReleaseName,
    isVerifyInterstitial,   // #551
    // #546
    setBtnBusy, beginWait, renderQueue,
    // #547
    updateWorkerLabel, workerPhase, spawnWorkerCard,
    // #557
    sendToFalcon, maybeAutoSend, cancelAutoSend, openMbTab, harmonyReleaseMbid, picardParam, sendReleaseToPicard,
    autoSendPending: () => !!_autoSendTimer, autoSendFired: () => _autoSendDone,
    // #590
    harmonyErrorState, harmonyErrorSummary, harmonyReloadDelayMs, maybeReloadOnError, cancelHarmonyReload,
    onHarmonyActionsPage, harmonyReloadCount, setHarmonyReloadCount,
    HARMONY_PERMANENT_RE, HARMONY_SLOW_DOWN_RE, HARMONY_UNCHECKED_RE, isMbErrorBox,
    reloadPending: () => !!_reloadTimer,
    // #588
    maybeReloadReleasePage, reloadedAfterImportHere, RELOADED_KEY,
    maybeClosePanelAfterRun, setCloseWhenDone: v => { _closeWhenDone = v; }, showPanel,
    FALCON_SIGNATURE,
    // #571
    RENAMEABLE, NAME_SEEDS, setReleaseName, setReleaseField,
    // #572
    fetchSeriesMembers, fetchReleaseGroupsOf,
    // #573
    batchNote, setBatchNote, withBatchNote, syncBatchNoteUi };   // editNoteText is listed above
})();
