// ==UserScript==
// @name         Fusion
// @namespace    https://musicbrainz.org/
// @version      2026.12.31.163349
// @description  Merge-recordings assistant for MusicBrainz: gather a pool of candidate recordings from a release / release group / recording page (or paste any MBID/URL), auto-match them into merge groups by ISRC / AcoustID / length / title+artist, review and adjust the groups, then submit the merges directly in the background — no MB merge page involved.
// @author       majkinetor
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+CiAgPHRpdGxlPkZ1c2lvbjwvdGl0bGU+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTE4NGY4IiBzdHJva2Utd2lkdGg9IjUuNSI+CiAgICA8ZWxsaXBzZSBjeD0iNjQiIGN5PSI2NCIgcng9IjUyIiByeT0iMjIiLz4KICAgIDxlbGxpcHNlIGN4PSI2NCIgY3k9IjY0IiByeD0iNTIiIHJ5PSIyMiIgdHJhbnNmb3JtPSJyb3RhdGUoNjAgNjQgNjQpIi8+CiAgICA8ZWxsaXBzZSBjeD0iNjQiIGN5PSI2NCIgcng9IjUyIiByeT0iMjIiIHRyYW5zZm9ybT0icm90YXRlKDEyMCA2NCA2NCkiLz4KICA8L2c+CiAgPGNpcmNsZSBjeD0iNjQiIGN5PSI2NCIgcj0iMTEiIGZpbGw9IiM3YzRkZmYiLz4KPC9zdmc+Cg==
// @homepageURL  https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/fusion/README.md
// @match        https://*.musicbrainz.org/*
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @grant        unsafeWindow
// @connect      musicbrainz.org
// @connect      beta.musicbrainz.org
// @connect      api.acoustid.org
// ==/UserScript==

(function () {
'use strict';
// one copy per page: with String Theory and a standalone install both on, the newer one runs (#653)
const SETTINGS_ONLY = typeof MBU_SETTINGS_ONLY !== 'undefined' && !!MBU_SETTINGS_ONLY;   // #851: String Theory started this copy only to open its settings
if (!SETTINGS_ONLY && !mbuClaim('fusion', 'Fusion')) return;

const VERSION = (typeof GM_info !== 'undefined' && GM_info && GM_info.script && GM_info.script.version) || '?';   // GM_info carries the real one; every script manager provides it (a hard-coded copy only ever went stale)
const HELP_URL = 'https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/fusion/README.md';
const ICON = '⚛';
// the corner launcher wears the script's own icon (the same picture as @icon)
const ICON_URL = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+CiAgPHRpdGxlPkZ1c2lvbjwvdGl0bGU+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTE4NGY4IiBzdHJva2Utd2lkdGg9IjUuNSI+CiAgICA8ZWxsaXBzZSBjeD0iNjQiIGN5PSI2NCIgcng9IjUyIiByeT0iMjIiLz4KICAgIDxlbGxpcHNlIGN4PSI2NCIgY3k9IjY0IiByeD0iNTIiIHJ5PSIyMiIgdHJhbnNmb3JtPSJyb3RhdGUoNjAgNjQgNjQpIi8+CiAgICA8ZWxsaXBzZSBjeD0iNjQiIGN5PSI2NCIgcng9IjUyIiByeT0iMjIiIHRyYW5zZm9ybT0icm90YXRlKDEyMCA2NCA2NCkiLz4KICA8L2c+CiAgPGNpcmNsZSBjeD0iNjQiIGN5PSI2NCIgcj0iMTEiIGZpbGw9IiM3YzRkZmYiLz4KPC9zdmc+Cg==';
const W = (typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);

// Only mount on the exact entity pages Fusion knows how to seed from — never on
// action subpages (edit, edit-relationships, merge, tags, …), so it never collides
// with MB's own /recording/merge page or Group Therapy's edit-relationships tools.
function detectScope() {
    const p = location.pathname;
    let m = p.match(/^\/release\/([0-9a-fA-F-]{36})\/?$/); if (m) return { type: 'release', mbid: m[1].toLowerCase() };
    m = p.match(/^\/release-group\/([0-9a-fA-F-]{36})\/?$/); if (m) return { type: 'release-group', mbid: m[1].toLowerCase() };
    m = p.match(/^\/recording\/([0-9a-fA-F-]{36})\/?$/); if (m) return { type: 'recording', mbid: m[1].toLowerCase() };
    m = p.match(/^\/work\/([0-9a-fA-F-]{36})\/?$/); if (m) return { type: 'work', mbid: m[1].toLowerCase() };   // #1198: the work's recordings
    m = p.match(/^\/artist\/([0-9a-fA-F-]{36})(?:\/(?:recordings|works|releases|release-groups|events|relationships|aliases|details|tags|ratings))?\/?$/); if (m) return { type: 'artist-recordings', mbid: m[1].toLowerCase() };   // #908: any of the artist's tabs
    return null;
}
let SCOPE = detectScope();

// ── tiny DOM helpers ─────────────────────────────────────────────────────
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const escapeHtml = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ── activity log: the shared window and buffer (mbuLog, in the ST-UI block below;
   #283 / #529, shared since X12 of #623). Every Log.* line lands there, and the
   Log button opens it, copy/pastable as a Markdown <details> block. ── */
const Log = mbuLog({ name: 'Fusion', version: VERSION, header: 'Fusion — activity log', key: 'fusion.logwin', before: () => fsStyle(), history: { prefix: 'fusion:session:', auto: true } });   // #890: sessions with a merge, a warning or an error
Log.info(mbuStartupInfo('Fusion'));
const openLog = () => Log.open();

/* ── GM_xmlhttpRequest promisified (ported from isrc_scout's http/gmGet/gmPost) —
   used for other hosts (AcoustID); MusicBrainz calls, merges included, go through the
   gate's mbnFetch / mbnWsFetch. ── */
function http(opts) {
    const t0 = Date.now();
    const tag = (opts.method || 'GET') + ' ' + String(opts.url).replace(location.origin, '');
    Log.info('→ ' + tag);
    return new Promise((resolve, reject) => {
        mbnGm(Object.assign({
            timeout: 20000,
            onload: r => {
                const ms = Date.now() - t0;
                if (r.status >= 200 && r.status < 300) Log.info('← ' + r.status + ' ' + tag + ' (' + ms + 'ms)');
                else Log.warn('← ' + r.status + ' ' + tag + ' (' + ms + 'ms)');
                resolve(r);
            },
            onerror: () => { Log.error('✗ network ' + tag); reject(new Error('network error')); },
            ontimeout: () => { Log.error('✗ timeout ' + tag); reject(new Error('timeout')); },
        }, opts));
    });
}
const gmGet = (url, headers) => http({ method: 'GET', url, headers: headers || {} });
const gmPost = (url, data, headers) => http({ method: 'POST', url, data, headers: headers || {} });
// A merge's queue GET and its POST are MusicBrainz's website side, behind its browser check: they go
// through the gate's mbnFetch (with the page's cookies), shaped like a GM answer for the code below.
async function mbWeb(method, url, data, headers) {
    const tag = method + ' ' + String(url).replace(location.origin, '');
    Log.info('→ ' + tag);
    const r = await mbnFetch(url, Object.assign({ method, credentials: 'same-origin', headers: headers || {} }, data == null ? {} : { body: data }));
    Log.info('← ' + r.status + ' ' + tag);
    return { status: r.status, finalUrl: r.url, responseText: await r.text() };
}

// MusicBrainz's /ws/2 goes through the shared request gate (#633): one budget for every
// script and tab on the origin, and one 503 holds them all. (#529 had Fusion's own global
// gate for the same reasons: its enrichment workers kept knocking while the server asked
// everyone to wait. The shared gate keeps that, across scripts.)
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
mbnReasons((u, m) => /acoustid/.test(u) ? 'AcoustID'
    : /\/merge/.test(u) ? 'merge'
    : /[?&]query=/.test(u) ? 'search'
    : /\/collection\//.test(u) ? 'collection'
    : /\/ws\/(2|js)\//.test(u) ? 'details' : undefined);
let _netTrouble = null;   // { kind, detail, at } — surfaced in the title bar, not just logged
function setNetTrouble(kind, detail) {
    _netTrouble = { kind, detail, at: Date.now() };
    renderNetBanner();
}
function clearNetTrouble() { if (_netTrouble) { _netTrouble = null; renderNetBanner(); } }
// #529 (majkinetor): "that yellowish network error appears and disappears now as
// needed which is intrusive as it moves entire window up down. Let it just show
// in the title instead where loading message is". It used to be a block in the
// flow, so every throttle blip reflowed the pool and groups beneath it — on a
// run with repeated 503s the whole window jittered. It now lives in the header
// alongside the loading text, where appearing and vanishing costs no layout.
function renderNetBanner() {
    const el = document.getElementById('fs-netbanner'); if (!el) return;
    if (!_netTrouble) { el.style.display = 'none'; el.textContent = ''; el.dataset.tip = ''; return; }
    el.style.display = '';
    const long = _netTrouble.kind === 'offline'
        ? 'No connection to MusicBrainz — ' + _netTrouble.detail
        : 'MusicBrainz is throttling requests — ' + _netTrouble.detail;
    // short in the bar, the detail in the tooltip: the header is a single line
    // and a long message would push the scope label out of it.
    el.textContent = '⚠ ' + (_netTrouble.kind === 'offline' ? 'no connection' : 'throttled');
    el.dataset.tip = '⚠ ' + long + '\nClick: the log';
    el.className = 'fs-netbanner' + (_netTrouble.kind === 'offline' ? ' fs-netbanner-err' : '');
}
const gateLog = (lv, m) => (lv === 'warn' ? Log.warn : Log.info)(m);
// Through mbnFetch: the shared pace and holds, its retries on a 429/503, and a read another script
// sends in the same moment is one request. o.fresh: no answer from the gate's short cache, because
// Fusion merges by what MusicBrainz holds now.
async function wsGet(path, retries) {
    retries = retries == null ? 4 : retries;
    // the gate's waits on a hold show in the banner
    const log = (lv, m) => { gateLog(lv, m); if (/asked (everyone|searches) to wait/.test(m)) setNetTrouble('throttled', 'paused as MusicBrainz asked'); };
    for (let attempt = 0; attempt <= retries; attempt++) {
        const t0 = Date.now();
        try {
            Log.info('GET ' + path + (attempt ? ' (retry ' + attempt + '/' + retries + ')' : ''));
            // no-store: MB's WS2 sends NO cache headers, so browsers cache these
            // heuristically and can serve a stale response — which silently fed
            // Fusion out-of-date ISRC data. #529
            const r = await mbnFetch(path, { headers: { Accept: 'application/json' }, cache: 'no-store' }, { label: 'GET ' + path, log, tries: retries + 1, fresh: true });
            const ms = Date.now() - t0;
            if (r.status === 429 || r.status === 503) {
                Log.error('GET ' + path + ' gave up after ' + (retries + 1) + ' attempts (still ' + r.status + ')');
                setNetTrouble('throttled', 'gave up on a request after ' + (retries + 1) + ' attempts (HTTP ' + r.status + ')');
                return null;
            }
            if (!r.ok) { Log.warn('GET ' + path + ' → ' + r.status + ' (' + ms + 'ms)'); return null; }
            Log.info('← ' + r.status + ' ' + path + ' (' + ms + 'ms)');
            clearNetTrouble();          // something got through — stop warning
            return await r.json();
        } catch (e) {
            Log.error('GET ' + path + ' failed: ' + e.message + (attempt < retries ? ' — retrying' : ' — giving up'));
            if (attempt < retries) { await new Promise(res => setTimeout(res, 800 * Math.pow(2, attempt))); continue; }
            setNetTrouble('offline', e.message);
            return null;
        }
    }
    return null;
}

// ── settings (GM-persisted) ──────────────────────────────────────────────
const SETTINGS_KEY = 'fusion.settings';
const SETTINGS_DEFAULTS = { lengthToleranceMs: 5000, grossLengthMs: 30000, acoustidEnrich: true, acoustidPoolCap: 2000, prefetchGroupReleases: false, releasePrefetchCap: 200, poolCollapsed: false, matchCutoff: 'strict', poolSort: 'added', autoClearMerged: true, editView: 'fusion' };
function loadSettings() {
    // (#623: the one-time #529 migrations of the old AcoustID cap and prefetch default are retired)
    try { return Object.assign({}, SETTINGS_DEFAULTS, JSON.parse(GM_getValue(SETTINGS_KEY, '{}'))); }
    catch (e) { return Object.assign({}, SETTINGS_DEFAULTS); }
}
function saveSettings() { try { GM_setValue(SETTINGS_KEY, JSON.stringify(SETTINGS)); } catch (e) {} }
let SETTINGS = loadSettings();

// mbRestackCorner, the #468 corner slots, is in the ST-UI block (dev/ui/ui-components.mjs).

/* ── matching / normalization (ported from platform_check's tokenMatch/scoreCandidate
   normalization stack — same token-overlap approach, reused rather than reinvented) ── */
// #623 (sweep, X10): any script. It kept only [a-z0-9], so a non-Latin title or artist
// normalised to "" and matched nothing. Diacritics still fold on Latin, Greek and
// Cyrillic letters (é → e); other scripts keep their marks (voiced kana, Indic vowels).
function normName(s) { return (s || '').toLowerCase().normalize('NFKD').replace(/(?<=[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}])\p{M}+/gu, '').normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').trim(); }
function tokenMatch(a, b, mode, threshold) {
    mode = mode || 'max'; threshold = threshold == null ? 0.6 : threshold;
    const na = normName(a), nb = normName(b);
    if (!na || !nb) return false;
    if (na === nb) return true;
    const tokensOf = s => new Set(s.split(' ').filter(t => t.length >= 2));
    const ta = tokensOf(na), tb = tokensOf(nb);
    if (!ta.size || !tb.size) return false;
    let common = 0;
    for (const t of ta) if (tb.has(t)) common++;
    const denom = mode === 'min' ? Math.min(ta.size, tb.size) : Math.max(ta.size, tb.size);
    return common / denom >= threshold;
}
// #529 follow-up (majkinetor, live, with a screenshot): "Oburumankoma" vs
// "Oburumakoma" — a single-word title with a one-letter typo shares ZERO
// tokens (tokenMatch is all-or-nothing per word), so it never matched even
// though it's obviously the same recording. A small Levenshtein-ratio fallback
// catches near-identical spellings that token overlap structurally can't.
function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
        const cur = [i];
        for (let j = 1; j <= n; j++) {
            cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] : 1 + Math.min(prev[j], cur[j - 1], prev[j - 1]);
        }
        prev = cur;
    }
    return prev[n];
}
function fuzzyRatio(a, b) {
    const na = normName(a).replace(/ /g, ''), nb = normName(b).replace(/ /g, '');
    if (!na || !nb) return 0;
    if (na === nb) return 1;
    const maxLen = Math.max(na.length, nb.length);
    return 1 - levenshtein(na, nb) / maxLen;
}
const titleAlike = (a, b) => tokenMatch(a, b, 'max', 0.6) || fuzzyRatio(a, b) >= 0.85;
/* #760 (ernstlx, forum): "In Volo - Drift" / "In Volo - Trace" share 2 of 3
   words and "Dwell I" / "Dwell IV" are 92% alike by characters, so both passed
   as similar and, with the artist and lengths agreeing, were merged at normal.
   Parts and series name their tracks by the one word that differs. So when EACH
   title has a word the other lacks, they are different titles, unless those
   words only spell a mix or edit (majkinetor: "various ways to denote mixes and
   edits, but are the same"), a year, or a typo of each other ("Oburumankoma").
   Words on one side only still match. Returns the two sides' distinct words,
   or null when there is no such difference. */
const TITLE_QUALIFIERS = new Set(['mix', 'mixed', 'edit', 'edited', 'version', 'ver', 'radio', 'album', 'single', 'lp', 'ep', 'extended',
    'original', 'remaster', 'remastered', 'mastered', 'mono', 'stereo', 'explicit', 'clean', 'dirty', 'censored', 'uncensored',
    'feat', 'ft', 'featuring', 'with', 'and', 'n', 'the', 'part', 'pt']);
const isNumberWord = t => /^\d+$/.test(t) || /^[ivxlcdm]{1,4}$/.test(t);
function titleDistinctWords(a, b) {
    const wa = new Set(normName(a).split(' ').filter(Boolean)), wb = new Set(normName(b).split(' ').filter(Boolean));
    const own = (w, other) => [...w].filter(t => !other.has(t) && !TITLE_QUALIFIERS.has(t) && !/^(19|20)\d\d$/.test(t));
    const da = own(wa, wb), db = own(wb, wa);
    // pair off a typo on one side with its spelling on the other; never numbers (I / IV)
    const typo = (t, u) => t.length >= 4 && u.length >= 4 && !isNumberWord(t) && !isNumberWord(u) && fuzzyRatio(t, u) >= 0.75;
    const left = da.filter(t => { const k = db.findIndex(u => typo(t, u)); if (k < 0) return true; db.splice(k, 1); return false; });
    return left.length && db.length ? { a: left, b: db } : null;
}
const titleSimilar = (a, b) => titleAlike(a, b) && !titleDistinctWords(a, b);
/* #760: two recordings whose ISRCs share none, but where one from each comes
   from the same registrant and year (the first 7 characters), are different
   tracks of one batch: QZTRX2699407 / QZTRX2699409. A reissue usually gets its
   ISRCs under another registrant or year, so it is not caught. */
const isrcStem = x => String(x).toUpperCase().slice(0, 7);
function isrcConflict(a, b) {
    const ia = a.isrcs || [], ib = b.isrcs || [];
    if (!ia.length || !ib.length || ia.some(x => ib.includes(x))) return null;
    for (const x of ia) for (const y of ib) if (isrcStem(x) === isrcStem(y)) return x + ' / ' + y;
    return null;
}
/* #789 (phw): a studio recording and a live one of the same song were grouped, on a shared
   AcoustID, and nothing on the card said which was live. A recording's relationships say it:
   a performance of a work marked live, and where it was recorded ("recorded at" a place,
   "recorded in" an area, with the date). live is null when unknown: relationships not fetched,
   or no performance relationship to read. places is null when not fetched, [] when none. */
function recordingSetting(rels) {
    if (!Array.isArray(rels)) return { live: null, places: null };
    const perf = rels.filter(r => r['target-type'] === 'work' && r.type === 'performance');
    const places = rels.filter(r => (r['target-type'] === 'place' && r.type === 'recorded at') || (r['target-type'] === 'area' && r.type === 'recorded in'))
        .map(r => { const e = r.place || r.area || {}; return { gid: e.id, name: e.name || '', kind: r['target-type'], date: r.begin || null }; })
        .filter(p => p.gid);
    return { live: perf.length ? perf.some(r => (r.attributes || []).includes('live')) : null, places };
}
const REL_INC = 'work-rels+place-rels+area-rels';
const placeText = p => p.name + (p.date ? ' ' + p.date : '');
/* Two recordings made at different places, or at one place on different dates, are different
   recordings. Places are compared with places and areas with areas: "recorded in London" and
   "recorded at KOKO" don't contradict. An unknown date doesn't either. Returns the two sides'
   locations, or null when there is no such difference. */
function placeConflict(a, b) {
    if (!a.places || !b.places) return null;
    for (const kind of ['place', 'area']) {
        const pa = a.places.filter(p => p.kind === kind), pb = b.places.filter(p => p.kind === kind);
        if (!pa.length || !pb.length) continue;
        const same = pa.some(x => pb.some(y => x.gid === y.gid && (!x.date || !y.date || x.date === y.date)));
        if (!same) return pa.map(placeText).join(', ') + ' / ' + pb.map(placeText).join(', ');
    }
    return null;
}
const artistTokenCount = s => normName(s).split(' ').filter(t => t.length >= 2).length;
const artistSimilar = (a, b) => tokenMatch(a, b, artistTokenCount(b) <= artistTokenCount(a) ? 'min' : 'max', 0.8);
function lengthClose(a, b, tolMs) { if (a == null || b == null) return false; return Math.abs(a - b) <= tolMs; }
// #529 follow-up: "We should be able to select confidence level for match" —
// strict (default) = only hard identifiers; normal = identifiers, or
// title+artist+length together; loose = identifiers, or title+length alone
// (artist not required — useful for various-artist / remixer-credit noise).
const MATCH_CUTOFFS = ['strict', 'normal', 'loose'];
function shouldUnion(sig, cutoff) {
    // #529 follow-up (majkinetor): "Video recordings should never be added to
    // groups with audio recordings." A hard gate — no cutoff level, no signal
    // strength (not even a shared ISRC) overrides it.
    if (sig.videoMismatch) return false;
    if (sig.pendingEdit) return false;   // never auto-group a recording with an open edit (#529)
    // #529 (majkinetor): "we should never have such a big difference in length
    // in auto merge" — a 0:42 reprise was auto-grouped with 4:11/4:17 takes,
    // because the loose cutoff's title+artist path checks no length at all.
    // A grossly different KNOWN length now blocks auto-grouping outright, ahead
    // of even ISRC/AcoustID: those identify a work, not necessarily the same
    // take, and four minutes apart is never the same recording. Manual grouping
    // is still allowed — that's a deliberate human decision, not a guess.
    if (sig.lengthConflict) return false;
    // #789: live and studio, or two places or dates, are never the same recording; ahead of
    // ISRC and AcoustID, which a live take can wrongly carry from its studio original
    if (sig.liveMismatch || sig.placeConflict) return false;
    // #760: different tracks of one ISRC batch. Ahead of AcoustID, which can
    // collide on short or quiet tracks; a shared ISRC never sets this.
    if (sig.isrcConflict) return false;
    if (sig.isrc) return true;
    // #760 follow-up (majkinetor): "Feel What You Feel" and "Suspended Space"
    // share AcoustIDs, which are user-submitted and land on the wrong recording,
    // so an AcoustID alone grouped two different tracks. It no longer carries a
    // pair whose titles each have a word the other lacks; a shared ISRC does.
    if (sig.acoustid && !sig.titleDiffers) return true;
    if (cutoff === 'strict') return false;
    if (cutoff === 'loose') return (sig.title && sig.length) || (sig.title && sig.artist);
    // 'normal' — identifiers, or title AND artist corroborated by length.
    // #565 (majkinetor): an UNKNOWN length must not veto. pairSignals already
    // documents that a missing length "just means we can't tell", but requiring
    // sig.length here made "can't tell" behave exactly like "they disagree": on a
    // release-group where one release carries no lengths at all, normal formed
    // zero groups even for titles that were identical bar their capitalisation,
    // and the only way to get any match was to drop to loose — which weakens
    // every OTHER pair in the pool at the same time.
    //
    // Two lengths that are both KNOWN and not close still block, which is the
    // case worth blocking; grossly different ones are already out above.
    return sig.title && sig.artist && (sig.length || sig.lengthUnknown);
}

function acName(ac) {
    if (!Array.isArray(ac)) return '';
    return ac.map(x => (x.name || (x.artist && x.artist.name) || '') + (x.joinphrase || '')).join('');
}
function acPrimaryGid(ac) { return (Array.isArray(ac) && ac[0] && ac[0].artist && ac[0].artist.id) || null; }
/* #594 (chaban-mb): every artist MBID in the credit, in order.
   acPrimaryGid deliberately stays — it is what the artist LINK in the table
   points at — but matching needs the whole credit. Comparing only the primary
   would call "Radium" and "Radium feat. Someone" the same artist, which is the
   opposite mistake to the one being fixed. */
function acGids(ac) { return Array.isArray(ac) ? ac.map(x => x.artist && x.artist.id).filter(Boolean) : []; }
function dur(ms) {
    if (ms == null) return '—';
    const s = Math.round(ms / 1000);
    const m = Math.floor(s / 60), r = s % 60;
    return m + ':' + String(r).padStart(2, '0');
}
function parseMbidFromInput(s) {
    const m = String(s || '').match(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/);
    return m ? m[0].toLowerCase() : null;
}

// ── recording model + fetchers ───────────────────────────────────────────
function mkRecording(gid, opts) {
    // video: null = unknown yet (e.g. artist-page scrape, backfilled lazily by
    // enrichAllReleases); true/false once known. #529: "Video recordings should
    // never be added to groups with audio recordings" — null is deliberately
    // treated as "don't block" everywhere, only a known true/false mismatch does.
    return Object.assign({ gid, title: '', disambiguation: '', length: null, isrcs: [], artistCredit: '', artistGid: null, artistGids: [], releases: [], allReleases: null, acoustids: null, video: null, editsPending: null, isrcsKnown: false, isrcSource: null, live: null, places: null }, opts || {});
}

async function fetchReleaseRecordings(releaseMbid) {
    const j = await wsGet('/ws/2/release/' + releaseMbid + '?inc=recordings+isrcs+artist-credits+release-groups+recording-level-rels+' + REL_INC + '&fmt=json');
    if (!j) return { release: null, recordings: [] };
    const recs = [];
    for (const m of j.media || []) {
        for (const t of m.tracks || []) {
            const r = t.recording || {};
            const ac = r['artist-credit'] || j['artist-credit'];
            recs.push(mkRecording(r.id, {
                title: r.title || t.title, disambiguation: r.disambiguation || '',
                length: r.length != null ? r.length : t.length,
                isrcs: r.isrcs || [], ...recordingSetting(r.relations),
                artistCredit: acName(ac), artistGid: acPrimaryGid(ac), artistGids: acGids(ac), video: !!r.video, isrcsKnown: true, isrcSource: 'index',
                releases: [{ gid: j.id, title: j.title, disambiguation: j.disambiguation || '', rgGid: (j['release-group'] || {}).id || null, artist: acName(j['artist-credit']) || null, trackNumber: t.number || null, trackCount: m['track-count'] || null }],
            }));
        }
    }
    Log.info('Release seed: ' + recs.length + ' recording(s) from "' + j.title + '"');
    return { release: { gid: j.id, title: j.title, artistCredit: acName(j['artist-credit']) }, recordings: recs };
}

// Enumerating an artist's recordings via the INDEXED SEARCH is unsound: paging
// it with offsets returns the same recording on several pages while never
// returning others at all. Measured on Mocky (310 recordings), same minute:
//
//     browse  ?artist=      310 returned, 310 distinct,  0 duplicates
//     search  query=arid:   310 returned, 224 distinct, 86 duplicates
//                           …and 86 recordings browse found that search never
//                           returned once.
//
// That is why majkinetor's pool size wandered between runs (210, 185, 224) and
// why AcoustIDs "disappeared": the RECORDINGS were absent, not their data. The
// browse endpoint reads the database directly and pages deterministically, so
// membership comes from there now. Its ISRCs are DB-backed too, hence
// isrcSource 'entity' rather than the search index's 'index'. (#529)
async function fetchRecordingsByBrowse(browseQuery, label, onPage) {
    const recordings = [];
    let offset = 0, total = Infinity, pages = 0, truncatedBy = null;
    while (offset < total && pages < SEARCH_MAX_PAGES) {
        if (onPage) onPage(pages + 1, Number.isFinite(total) ? Math.ceil(total / SEARCH_PAGE_LIMIT) : null, recordings.length, Number.isFinite(total) ? total : null);
        const j = await wsGet('/ws/2/recording?' + browseQuery + '&inc=isrcs+artist-credits+' + REL_INC + '&fmt=json&limit=' + SEARCH_PAGE_LIMIT + '&offset=' + offset);
        if (!j) { truncatedBy = 'a failed request'; break; }
        total = j['recording-count'] != null ? j['recording-count'] : 0;
        for (const r of j.recordings || []) {
            const ac = r['artist-credit'];
            // No releases here: browse does not accept inc=releases ("releases is
            // not a valid inc parameter"). They are filled in afterwards, best
            // effort, and stay unknown rather than empty when they cannot be.
            recordings.push(mkRecording(r.id, {
                title: r.title, disambiguation: r.disambiguation || '', length: r.length, isrcs: r.isrcs || [], isrcsKnown: true, isrcSource: 'entity', ...recordingSetting(r.relations),
                artistCredit: acName(ac), artistGid: acPrimaryGid(ac), artistGids: acGids(ac), video: !!r.video,
                releases: [], allReleases: null,
            }));
        }
        offset += SEARCH_PAGE_LIMIT; pages++;
        if (pages >= SEARCH_MAX_PAGES && offset < total) truncatedBy = 'the ' + SEARCH_MAX_PAGES + '-page cap';
    }
    const known = Number.isFinite(total);
    if (known && total > recordings.length) Log.warn(label + ': loaded ' + recordings.length + ' of ' + total + ' — stopped by ' + (truncatedBy || 'an incomplete response'));
    if (!known) Log.error(label + ': could not load anything — MusicBrainz did not answer');
    else Log.info(label + ': ' + recordings.length + ' recording(s) of ' + total + ' total');
    return { recordings, total };
}
// The search index is still the cheapest source of "every release this recording
// appears on", including compilations by other artists — it is only its PAGING
// that cannot be trusted. So it runs as a best-effort enricher over a membership
// list that came from browse: whatever it returns gets used, whatever it misses
// keeps allReleases null and is fetched on demand later.
// Whatever the search index did not cover is fetched per recording afterwards,
// in the background. Without this the pool column would sit on "—" forever for
// those recordings (#529: the browse seed cannot ask for releases, and the
// index missed 86 of 310 on the artist that surfaced this). Non-blocking, and
// it goes through the same rate-limit gate as everything else.
async function backfillMissingReleases(recordings) {
    if (_bgStopped) return;
    const missing = recordings.filter(r => r.allReleases == null);
    if (!missing.length) return;
    Log.info('Filling in release lists for ' + missing.length + ' recording(s) the search index did not return');
    await enrichAllReleases(missing, 3, (done, total) => {
        setBgTask('Loading release lists ' + done + '/' + total + '…');
        scheduleBackgroundRender();
    });
    setBgTask('');
    const left = recordings.filter(r => r.allReleases == null).length;
    Log.info('Release lists: backfill finished' + (left ? ' — ' + left + ' still unknown' : ''));
}
async function enrichReleasesFromSearch(luceneQuery, recordings) {
    const byGid = new Map(recordings.map(r => [r.gid, r]));
    let offset = 0, total = Infinity, pages = 0, matched = 0;
    while (offset < total && pages < SEARCH_MAX_PAGES) {
        const j = await wsGet('/ws/2/recording?query=' + encodeURIComponent(luceneQuery) + '&fmt=json&limit=' + SEARCH_PAGE_LIMIT + '&offset=' + offset);
        if (!j) break;
        total = j.count || 0;
        for (const r of j.recordings || []) {
            const rec = byGid.get(r.id);
            if (!rec || rec.allReleases != null) continue;
            const releases = (r.releases || []).map(rel => {
                let trackNumber = null;
                for (const med of rel.media || []) { if (med.track && med.track[0]) { trackNumber = med.track[0].number || null; break; } }
                return { gid: rel.id, title: rel.title, disambiguation: rel.disambiguation || '', rgGid: (rel['release-group'] || {}).id || null, artist: acName(rel['artist-credit']) || null, trackNumber, trackCount: rel['track-count'] || null, date: rel.date || null };
            });
            rec.releases = releases; rec.allReleases = releases;
            matched++;
        }
        offset += SEARCH_PAGE_LIMIT; pages++;
    }
    const without = recordings.filter(r => r.allReleases == null).length;
    Log.info('Release lists: ' + matched + ' of ' + recordings.length + ' recording(s) covered by the search index'
        + (without ? ' — ' + without + ' left to load on demand (the index did not return them)' : ''));
}

// Shared paginated recording search. The indexed search returns each
// recording's releases, artist credit, ISRCs and video flag inline, so one
// query per 100 recordings covers everything the pool needs — no per-recording
// follow-ups. Used for both release-group (rgid:) and artist (arid:) seeding.
const SEARCH_PAGE_LIMIT = 100;
const SEARCH_MAX_PAGES = 20;   // 2000 recordings; guards a huge artist
async function fetchRecordingsBySearch(luceneQuery, label, onPage) {
    const recordings = [];
    let offset = 0, total = Infinity, pages = 0, truncatedBy = null;
    while (offset < total && pages < SEARCH_MAX_PAGES) {
        // #529: "it would be cool to have some progress in 'Loading ..' (page 1,
        // 2...)" — a big artist is several sequential requests with nothing on
        // screen changing, so report before each one rather than after.
        if (onPage) onPage(pages + 1, Number.isFinite(total) ? Math.ceil(total / SEARCH_PAGE_LIMIT) : null, recordings.length, Number.isFinite(total) ? total : null);
        const j = await wsGet('/ws/2/recording?query=' + encodeURIComponent(luceneQuery) + '&fmt=json&limit=' + SEARCH_PAGE_LIMIT + '&offset=' + offset);
        if (!j) { truncatedBy = 'a failed request'; break; }
        total = j.count || 0;
        for (const r of j.recordings || []) {
            const releases = (r.releases || []).map(rel => {
                let trackNumber = null;
                for (const med of rel.media || []) { if (med.track && med.track[0]) { trackNumber = med.track[0].number || null; break; } }
                return { gid: rel.id, title: rel.title, disambiguation: rel.disambiguation || '', rgGid: (rel['release-group'] || {}).id || null, artist: acName(rel['artist-credit']) || null, trackNumber, trackCount: rel['track-count'] || null, date: rel.date || null };
            });
            const ac = r['artist-credit'];
            // the search already returns every release a recording appears on,
            // across every release group — so it doubles as the deduped
            // "all releases" list, with no extra per-recording fetch.
            recordings.push(mkRecording(r.id, { title: r.title, disambiguation: r.disambiguation || '', length: r.length, isrcs: r.isrcs || [], artistCredit: acName(ac), artistGid: acPrimaryGid(ac), artistGids: acGids(ac), video: !!r.video, isrcsKnown: true, isrcSource: 'index', releases, allReleases: releases }));
        }
        offset += SEARCH_PAGE_LIMIT; pages++;
        if (pages >= SEARCH_MAX_PAGES && offset < total) truncatedBy = 'the ' + SEARCH_MAX_PAGES + '-page cap';
    }
    // total stays Infinity when the FIRST page never came back — reporting
    // "0 of Infinity" is worse than admitting we don't know (#529).
    const known = Number.isFinite(total);
    // Don't blame the page cap for every shortfall: a 503'd page stops the loop
    // after 3 pages and reporting that as "the 20-page cap" sends you looking in
    // entirely the wrong place (#529 — it read "stopped at the 20-page cap"
    // immediately under a give-up-after-5-attempts error).
    if (known && total > recordings.length) Log.warn(label + ': loaded ' + recordings.length + ' of ' + total + ' — stopped by ' + (truncatedBy || 'an incomplete response'));
    if (!known) Log.error(label + ': could not load anything — MusicBrainz did not answer');
    else Log.info(label + ': ' + recordings.length + ' recording(s) of ' + total + ' total (' + luceneQuery + ')');
    return { recordings, total: known ? total : recordings.length };
}
// Same unsound-search problem as the artist seed (#529), and here the fix is
// strictly better than a workaround: browsing RELEASES in the release group with
// inc=recordings walks the actual tracklists, so it is deterministic AND already
// knows which release each recording sits on — no search enrichment needed, and
// the ISRCs come from the database rather than the index.
async function fetchRGRecordings(rgMbid, onPage) {
    const rgMeta = await wsGet('/ws/2/release-group/' + rgMbid + '?inc=artist-credits&fmt=json');
    const rg = rgMeta ? { gid: rgMeta.id, title: rgMeta.title, artistCredit: acName(rgMeta['artist-credit']) } : null;
    const byGid = new Map();
    let offset = 0, total = Infinity, pages = 0;
    while (offset < total && pages < SEARCH_MAX_PAGES) {
        if (onPage) onPage(pages + 1, Number.isFinite(total) ? Math.ceil(total / SEARCH_PAGE_LIMIT) : null, byGid.size, null);
        const j = await wsGet('/ws/2/release?release-group=' + rgMbid + '&inc=recordings+artist-credits+isrcs+recording-level-rels+' + REL_INC + '&fmt=json&limit=' + SEARCH_PAGE_LIMIT + '&offset=' + offset);
        if (!j) { Log.warn('RG seed: a request failed — the list may be incomplete'); break; }
        total = j['release-count'] != null ? j['release-count'] : 0;
        for (const rel of j.releases || []) {
            const media = rel.media || [];
            for (const med of media) {
                for (const t of med.tracks || []) {
                    const r = t.recording; if (!r || !r.id) continue;
                    const relRef = { gid: rel.id, title: rel.title, disambiguation: rel.disambiguation || '', rgGid: rgMbid, artist: acName(rel['artist-credit']) || null, trackNumber: t.number || null, trackCount: med['track-count'] || null, date: rel.date || null };
                    const existing = byGid.get(r.id);
                    if (existing) {
                        if (!existing.releases.some(x => x.gid === rel.id)) existing.releases.push(relRef);
                        continue;
                    }
                    const ac = r['artist-credit'] || t['artist-credit'];
                    byGid.set(r.id, mkRecording(r.id, {
                        title: r.title, disambiguation: r.disambiguation || '', length: r.length != null ? r.length : t.length,
                        isrcs: r.isrcs || [], isrcsKnown: true, isrcSource: 'entity', ...recordingSetting(r.relations),
                        artistCredit: acName(ac), artistGid: acPrimaryGid(ac), artistGids: acGids(ac), video: !!r.video,
                        releases: [relRef], allReleases: null,
                    }));
                }
            }
        }
        offset += SEARCH_PAGE_LIMIT; pages++;
    }
    const recordings = [...byGid.values()];
    // releases here are the ones INSIDE this release group; a recording may also
    // appear elsewhere, so allReleases stays null until asked for.
    recordings.forEach(r => { r.releases = r.releases.slice(); });
    Log.info('RG seed: ' + recordings.length + ' distinct recording(s) across ' + (Number.isFinite(total) ? total : '?') + ' release(s)');
    return { rg, recordings };
}
// #529 (majkinetor): "scraping the page is not going to cut it, we need to use
// an API here" — the artist page is paginated at 100 rows and its DOM layout
// shifts with login state, so the whole artist catalogue now comes from the
// indexed search instead (297 vs 100 for the artist that surfaced this).
async function fetchArtistRecordings(artistMbid, onPage) {
    const meta = await wsGet('/ws/2/artist/' + artistMbid + '?fmt=json');
    const artist = meta ? { gid: meta.id, name: meta.name } : null;
    const { recordings, total } = await fetchRecordingsByBrowse('artist=' + artistMbid, 'Artist seed', onPage);
    await enrichReleasesFromSearch('arid:' + artistMbid, recordings);
    backfillMissingReleases(recordings).catch(e => Log.warn('Release backfill failed: ' + e.message));
    return { artist, recordings, total };
}
// #1198: a work's recordings, browsed from the database (the work page lists them too, but paged); the
// search index has no work field, so their release lists come from it by recording id, 40 per query,
// and what it misses is filled in per recording in the background, as for an artist
async function fetchWorkRecordings(workMbid, onPage) {
    const meta = await wsGet('/ws/2/work/' + workMbid + '?fmt=json');
    const work = meta ? { gid: meta.id, title: meta.title } : null;
    const { recordings, total } = await fetchRecordingsByBrowse('work=' + workMbid, 'Work seed', onPage);
    for (let i = 0; i < recordings.length; i += 40) await enrichReleasesFromSearch('rid:(' + recordings.slice(i, i + 40).map(r => r.gid).join(' OR ') + ')', recordings.slice(i, i + 40));
    backfillMissingReleases(recordings).catch(e => Log.warn('Release backfill failed: ' + e.message));
    return { work, recordings, total };
}
// MB's own merge checkboxes on an artist-recordings page carry the internal
// numeric id Fusion would otherwise fetch one /ws/js/entity call at a time.
// Purely additive: costs nothing, and merging from that page skips those calls.
function harvestInternalIdsFromPage() {
    let n = 0;
    for (const tr of document.querySelectorAll('table.tbl tbody > tr')) {
        const a = tr.querySelector('a[href^="/recording/"]');
        const cb = tr.querySelector('input[name="add-to-merge"]');
        if (!a || !cb || !/^\d+$/.test(cb.value)) continue;
        const gid = (a.getAttribute('href').match(/[0-9a-fA-F-]{36}/) || [])[0];
        if (gid) { _idCache.set(gid, Number(cb.value)); n++; }
    }
    if (n) Log.info('Harvested ' + n + ' internal recording id(s) from the page — those merges skip a lookup');
    return n;
}

async function fetchRecordingByGid(gid) {
    const j = await wsGet('/ws/2/recording/' + gid + '?inc=releases+release-groups+isrcs+artist-credits+' + REL_INC + '&fmt=json');
    if (!j) return null;
    const releases = (j.releases || []).map(rel => ({ gid: rel.id, title: rel.title, disambiguation: rel.disambiguation || '', rgGid: (rel['release-group'] || {}).id || null, artist: acName(rel['artist-credit']) || null, trackNumber: null, trackCount: null, date: rel.date || null }));
    const ac = j['artist-credit'];
    return mkRecording(j.id, { title: j.title, disambiguation: j.disambiguation || '', length: j.length, isrcs: j.isrcs || [], artistCredit: acName(ac), artistGid: acPrimaryGid(ac), artistGids: acGids(ac), video: !!j.video, isrcsKnown: true, isrcSource: 'entity', ...recordingSetting(j.relations), releases, allReleases: releases });
}
// #529 follow-up (majkinetor, with a screenshot of jesus2099's reference
// script): "We should have a list of recording releases too (deduped)" — the
// full set of releases a recording appears on, not just the one it was seeded
// from. Release/recording-page seeding only knows about ONE release per
// recording at fetch time, so this backfills the rest lazily.
async function fetchAllReleases(gid) {
    const j = await wsGet('/ws/2/recording/' + gid + '?inc=releases+release-groups+' + REL_INC + '&fmt=json');
    // null, not an empty list: a failed lookup is not "this recording is on no
    // release". Returning [] here made enrichAllReleases record the absence as
    // fact — the same overclaim the AcoustID and ISRC paths already had to lose.
    if (!j) return null;
    const seen = new Set(); const out = [];
    for (const rel of j.releases || []) {
        if (seen.has(rel.id)) continue;
        seen.add(rel.id);
        out.push({ gid: rel.id, title: rel.title, disambiguation: rel.disambiguation || '', rgGid: (rel['release-group'] || {}).id || null, artist: acName(rel['artist-credit']) || null, trackNumber: null, trackCount: null, date: rel.date || null });
    }
    return { releases: out, video: !!j.video, ...recordingSetting(j.relations) };
}
// #529 (majkinetor, with a screenshot of MB's own merge-page release table):
// "We need all details when merging. Lets have all releases expandable for a
// recording." Browsing releases BY recording is the only single request that
// carries every column that table shows — label and catalogue number are not
// valid inc parameters on the recording resource at all ("labels is not a valid
// inc parameter for the recording resource"), and inc=recordings is what turns
// the media summary into real tracks, giving the track's own number, length and
// artist as they appear on that particular release.
// Fetched on demand, per recording, only when a row is actually expanded.
async function fetchReleaseDetails(gid) {
    const j = await wsGet('/ws/2/release?recording=' + gid + '&inc=labels+media+release-groups+artist-credits+recordings&limit=100&fmt=json');
    if (!j) return null;
    const out = [];
    for (const rel of j.releases || []) {
        const li = (rel['label-info'] || [])[0] || {};
        const rg = rel['release-group'] || {};
        const ev = (rel['release-events'] || [])[0] || {};
        const area = ev.area || {};
        // Find the track for THIS recording; a release can list it more than once.
        let track = null, medium = null;
        for (const med of rel.media || []) {
            for (const t of med.tracks || []) {
                if (t.recording && t.recording.id === gid) { track = t; medium = med; break; }
            }
            if (track) break;
        }
        const secondary = (rg['secondary-types'] || []).join(' + ');
        out.push({
            gid: rel.id,
            status: rel.status || null,
            title: rel.title || '',
            disambiguation: rel.disambiguation || '',
            rgGid: rg.id || null,
            artist: acName(rel['artist-credit']),
            rgType: [rg['primary-type'] || '', secondary].filter(Boolean).join(' + ') || null,
            country: rel.country || (area['iso-3166-1-codes'] || [])[0] || null,
            date: rel.date || ev.date || null,
            label: li.label ? li.label.name : null,
            catalog: li['catalog-number'] || null,
            format: medium ? medium.format || null : null,
            trackNumber: track ? track.number : null,
            trackTitle: track ? track.title : null,
            trackLength: track ? (track.length || (track.recording && track.recording.length) || null) : null,
            trackArtist: track ? acName(track['artist-credit']) : null,
            discNumber: medium && (rel.media || []).length > 1 ? medium.position : null,
        });
    }
    // Group the way MB's own table does: Official first, then the rest.
    const rank = s => (s === 'Official' ? 0 : s ? 1 : 2);
    out.sort((a, b) => rank(a.status) - rank(b.status) || String(a.date || '').localeCompare(String(b.date || '')));
    return out;
}
// also backfills `video` for recordings whose seed source didn't carry it
// (the artist-recordings DOM scrape has no video indicator in the table).
async function enrichAllReleases(recs, concurrency, onProgress) {
    concurrency = concurrency || 3;
    let i = 0, done = 0;
    const epoch = _bgEpoch;
    async function worker() {
        while (i < recs.length) {
            if (!bgAlive(epoch)) return;
            const rec = recs[i++];
            if (rec.allReleases == null) {
                const r = await fetchAllReleases(rec.gid);
                if (r) {
                    rec.allReleases = r.releases;
                    /* #581 (chaban-mb): "Fusion claims (no release) for some
                       recordings in the table yet when hovering it shows the
                       release." The cell reads rec.releases[0]; the tooltip reads
                       rec.allReleases. This backfill filled only the second, so a
                       recording the search index had missed ended up with a full
                       tooltip above a cell that flatly denied it.
                       storeReleaseDetails — the expand-on-demand path — already
                       seeds both, for this exact reason (#529); this one was
                       written later and did not. Only when empty: a row seeded
                       from a release page carries that release as its primary and
                       must keep it. */
                    if (!rec.releases || !rec.releases.length) rec.releases = r.releases;
                    if (rec.video == null) rec.video = r.video;
                    if (rec.places == null) { rec.live = r.live; rec.places = r.places; }   // #789
                }
            }
            done++; if (onProgress) onProgress(done, recs.length);
        }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, recs.length) }, worker));
}

// #529 (majkinetor): "we should also have recordings with pending edits
// highlighted … Probably shouldn't include them in auto merging too."
// WS2 doesn't expose pending edits at all; MB's internal /ws/js/entity does
// (editsPending), and Fusion already calls it for internal ids — so one fetch
// yields both. Merging an entity with an open edit risks compounding or
// conflicting with whatever is already in the queue.
const _pendingCache = new Map();
async function fetchEntityMeta(gid, type) {
    if (_pendingCache.has(gid)) return _pendingCache.get(gid);
    let meta = null;
    try {
        const j = await mbnFetch('/ws/js/entity/' + gid, { headers: { Accept: 'application/json' } }, { entity: type || 'recording', reason: 'pending edits' }).then(r => r.json());
        if (j && j.gid) meta = { id: j.id || null, editsPending: !!j.editsPending };
    } catch (e) { Log.error('fetchEntityMeta(' + gid + ') failed: ' + e.message); }
    _pendingCache.set(gid, meta);
    if (meta && meta.id) _idCache.set(gid, meta.id);
    return meta;
}
async function enrichPendingEdits(recs, concurrency, onProgress) {
    const todo = recs.filter(r => r.editsPending == null);
    if (!todo.length) return;
    concurrency = concurrency || 2;   // one MB request per recording — go easy (#529)
    let i = 0, done = 0, flagged = 0;
    async function worker() {
        while (i < todo.length) {
            const rec = todo[i++];
            const meta = await fetchEntityMeta(rec.gid);
            rec.editsPending = meta ? meta.editsPending : false;
            if (rec.editsPending) flagged++;
            done++; if (onProgress) onProgress(done, todo.length);
        }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, todo.length) }, worker));
    if (flagged) Log.warn(flagged + ' recording(s) are marked as having pending edits');
}
const _idCache = new Map();
async function resolveInternalId(gid, type) {
    if (_idCache.has(gid)) return _idCache.get(gid);
    let id = null;
    try {
        const j = await mbnFetch('/ws/js/entity/' + gid, { headers: { Accept: 'application/json' } }, { entity: type || 'recording', reason: 'internal id' }).then(r => r.json());
        id = j && j.id ? j.id : null;
    } catch (e) { Log.error('resolveInternalId(' + gid + ') failed: ' + e.message); }
    _idCache.set(gid, id);
    return id;
}

// AcoustID matches are read from MB's own recording→URL relationships (rels Picard
// already creates on submit) rather than calling the AcoustID API directly — no API
// key, no rate limit, same-origin only. Trades "misses recordings never Picard-tagged"
// for "zero external dependency"; ISRC/title/artist/length still catch those.
// Also pulls isrcs: this is an authoritative per-recording lookup, unlike the
// rgid: SEARCH used for RG seeding, whose index can lag or omit fields. #529 —
// a recording that demonstrably had an ISRC showed isrc=none after RG seeding,
// so anything derived from search results gets reconciled against this.
async function fetchRecordingDetail(gid) {
    const j = await wsGet('/ws/2/recording/' + gid + '?inc=isrcs+' + REL_INC + '&fmt=json');
    if (!j) return null;
    return { isrcs: j.isrcs || [], video: !!j.video, ...recordingSetting(j.relations) };
}
// #529 (majkinetor): "I didn't see a single AcoustID, although all should have
// it basically" — correct, and the original approach was simply wrong: MB does
// NOT store AcoustIDs as recording→URL relationships (verified: a recording
// with two AcoustIDs has zero url-rels). They live on AcoustID's own service.
// list_by_mbid needs no API key and supports batching, so one request covers
// up to ACOUSTID_BATCH recordings.
const ACOUSTID_BATCH = 50;
// Returns a Map on success, or NULL when the lookup itself failed. The
// distinction matters: this used to return an empty Map for a transport error
// exactly as it does for "asked, found nothing", and the caller then wrote []
// onto all 50 recordings in the batch — recording a FAILURE as the confident
// claim "this recording has no AcoustID" (#529: "in previous run I didn't get
// all acoustIDs, in repeated run they showed"). A fresh run got fresh state and
// a working request, which is exactly why a repeat looked like a fix.
async function fetchAcoustIdsBatch(gids) {
    if (!gids.length) return new Map();
    const qs = gids.map(g => 'mbid=' + encodeURIComponent(g)).join('&');
    const url = 'https://api.acoustid.org/v2/track/list_by_mbid?' + qs + '&batch=1&format=json';
    const out = new Map();
    try {
        const r = await mbnLog(url, null, { label: 'AcoustID ' + gids.length + ' recording(s)', send: u => gmGet(u, { Accept: 'application/json' }) });
        if (r.status < 200 || r.status >= 300) { Log.warn('AcoustID lookup failed: HTTP ' + r.status + ' for ' + gids.length + ' recording(s) — left unknown, not recorded as "none"'); return null; }
        const j = JSON.parse(r.responseText || '{}');
        if (j.status !== 'ok') { Log.warn('AcoustID lookup returned status=' + j.status + ' for ' + gids.length + ' recording(s) — left unknown'); return null; }
        for (const entry of j.mbids || []) out.set(entry.mbid, (entry.tracks || []).map(t => t.id));
    } catch (e) { Log.error('AcoustID lookup error: ' + e.message + ' — ' + gids.length + ' recording(s) left unknown'); return null; }
    return out;
}
async function fetchAcoustIds(gid) {
    const map = await fetchAcoustIdsBatch([gid]);
    return map ? (map.get(gid) || []) : null;
}

// ── pool / groups state ──────────────────────────────────────────────────
const STATE = { recordings: new Map(), poolOrder: [], groups: [], poolFilter: '', selected: null, activeGroupId: null, _dragSrc: null, releaseInfo: null, rgInfo: null,
    // #529: per-recording release tables, expanded on demand. The Map doubles as
    // the cache — a missing key means "never asked" (renders "loading…"), null
    // means the lookup failed, so a failed fetch doesn't retry on every render.
    expandedReleases: new Set(), releaseDetails: new Map(), collapsedGroups: new Set(),
    expandedIds: new Set() };   // "<gid>:isrc" / "<gid>:acoustid" whose long id list is unfolded
// A row shows this many identifiers of a kind before folding the unshared rest.
const ID_FOLD = 3;

// The recording board (recordings, pool order, groups) lives in the GM key fusion.recordings,
// like every other type's in fusion.merge: every tab shows the same board and a reload keeps it.
// What a card shows (selection, folds, the note being typed) stays per tab.
const REC_KEY = 'fusion.recordings';
Log.debug('Recording board context: ' + (window === window.top ? 'top-level page' : 'iframe') + ' ' + location.href);
let recSaved = '', recSaveT = 0;
function recRemovalDebug(gid, why, rec = STATE.recordings.get(gid)) {
    Log.debug('Recording removal: ' + gid + (rec ? ' “' + rec.title + '”' : '') + ' — ' + why
        + ' (pool=' + STATE.poolOrder.length + ', groups=' + STATE.groups.length + ', recordings=' + STATE.recordings.size + ')');
}
function recSnapshot() {
    const onBoard = new Set(STATE.poolOrder.concat(STATE.groups.flatMap(g => g.memberGids)));
    return JSON.stringify({
        // Keep group members as well as pool entries. recApply needs each
        // recording to render a group, while poolOrder alone controls which
        // recordings remain in the pool. Only those on the board: the ones Mission Control lent
        // for its findings stay in this page's memory and are never stored
        recs: [...STATE.recordings.values()].filter(r => onBoard.has(r.gid)),
        poolOrder: STATE.poolOrder.slice(),
        groups: STATE.groups.map(g => Object.assign({}, g, { editing: false })),
    });
}
function recApply(raw, fresh) {
    const previous = STATE.recordings, previousPool = STATE.poolOrder;
    let s; try { s = JSON.parse(raw || '{}'); } catch (e) { s = {}; }
    const recs = Array.isArray(s && s.recs) ? s.recs.filter(r => r && r.gid) : [];
    const editing = new Set(STATE.groups.filter(g => g.editing).map(g => g.id));
    STATE.recordings = new Map(recs.map(r => [r.gid, r]));
    const savedPool = Array.isArray(s && s.poolOrder) ? s.poolOrder : recs.map(r => r.gid);
    STATE.poolOrder = [...new Set(savedPool.filter(gid => STATE.recordings.has(gid)))];
    STATE.groups = (Array.isArray(s && s.groups) ? s.groups : []).filter(g => g && Array.isArray(g.memberGids)).map(g => {
        const missing = g.memberGids.filter(x => !STATE.recordings.has(x));
        missing.forEach(gid => recRemovalDebug(gid, 'saved group ' + g.id + ' references a missing recording', previous.get(gid)));
        g.memberGids = g.memberGids.filter(x => STATE.recordings.has(x));
        g.editing = editing.has(g.id);
        if (fresh && g.state === 'busy') g.state = 'pending';   // a merge the closed page never finished
        return g;
    }).filter(g => g.memberGids.length);
    if (STATE.selected && !STATE.recordings.has(STATE.selected)) STATE.selected = null;
    if (STATE.activeGroupId && !findGroup(STATE.activeGroupId)) STATE.activeGroupId = null;
    previous.forEach((rec, gid) => { if (!STATE.recordings.has(gid)) recRemovalDebug(gid, 'removed from Fusion by ' + (fresh ? 'startup' : 'remote') + ' snapshot', rec); });
    previousPool.filter(gid => !STATE.poolOrder.includes(gid) && STATE.recordings.has(gid)).forEach(gid => recRemovalDebug(gid, 'removed from pool by ' + (fresh ? 'startup' : 'remote') + ' snapshot; retained in Fusion'));
}
function recSaveNow() {
    clearTimeout(recSaveT); recSaveT = 0;
    if (typeof GM_setValue !== 'function') return;
    const v = recSnapshot();
    if (v === recSaved) return;
    recSaved = v;
    Log.debug('Recording board save: pool=' + STATE.poolOrder.length + ', groups=' + STATE.groups.length + ', recordings=' + JSON.parse(v).recs.length);
    GM_setValue(REC_KEY, v);
}
function recSaveSoon() { if (!recSaveT) recSaveT = setTimeout(recSaveNow, 150); }
if (typeof GM_getValue === 'function') { recSaved = GM_getValue(REC_KEY, '') || ''; recApply(recSaved, true); }
if (typeof GM_addValueChangeListener === 'function') GM_addValueChangeListener(REC_KEY, (k, o, n, remote) => {
    Log.debug('Recording board storage notification: remote=' + remote + ', pending save=' + !!recSaveT + ', unchanged=' + (n === recSaved));
    if (!remote) return;
    if (recSaveT) recSaveNow();   // this tab's unsaved change goes out first, then the other tab's wins
    recSaved = n || ''; recApply(recSaved, false);
    renderAll(); ensureLauncher();
});
window.addEventListener('pagehide', () => { if (recSaveT) recSaveNow(); });

function addToPool(rec) {
    if (STATE.recordings.has(rec.gid)) return false;
    STATE.recordings.set(rec.gid, rec);
    STATE.poolOrder.push(rec.gid);
    recSaveSoon();
    return true;
}
function findGroup(id) { return STATE.groups.find(g => g.id === id); }
function removeFromPoolPermanently(gid) {
    recRemovalDebug(gid, 'pool remove button; removed from Fusion');
    const i = STATE.poolOrder.indexOf(gid); if (i !== -1) STATE.poolOrder.splice(i, 1);
    STATE.recordings.delete(gid);
    Log.info('Removed ' + gid + ' from the pool');
}
// Two different notions, deliberately kept apart (#529: "chips shine even if
// not entire group has them all, isrc here is not shared by 1 member"):
//   signals    — holds for at least ONE pair. Explains why the group formed
//                (groups are built transitively, so A~B by ISRC and B~C by
//                title is a legitimate group) and drives the confidence badge.
//   signalsAll — holds for EVERY pair, i.e. the whole group genuinely agrees.
//                This is what lights a chip, so a lit chip never overstates.
const SIGNAL_KEYS = ['isrc', 'acoustid', 'length', 'title', 'artist'];
// #529 (majkinetor): the card badge names the CUTOFF TIER instead of a
// high/medium confidence. "strict" means the group still holds together with
// Auto-match set to strict; "loose" means it would fall apart if you tightened
// the setting. That is connectivity, not "some pair matched": a group is built
// transitively, so it survives a tier only if every member is still reachable
// from every other under that tier's rules.
const TIER_COLORS = { strict: '#1c9b63', normal: '#2f7fbf', loose: '#a8702a', manual: '#9a9aab' };
/* #623 (sweep, U3): union-find whose unions respect the hard gates for the WHOLE
   group, not just the pair that links two sets. An unknown value never blocks a
   pair (we can't tell), so checking the gates per pair let a recording with an
   unknown video flag or length bridge a video to an audio recording, or takes
   minutes apart, into one group — which Merge All then submitted. Each set keeps
   what its members know (any video, any audio, the shortest and longest known
   length), and two sets join only if no member of one conflicts with a member of
   the other: the same rule as pairSignals' videoMismatch and lengthConflict. */
function gatedUnionFind(recs) {
    const parent = new Map(), info = new Map();
    for (const r of recs) {
        parent.set(r.gid, r.gid);
        const known = r.length != null;
        info.set(r.gid, { video: r.video === true, audio: r.video === false, min: known ? r.length : Infinity, max: known ? r.length : -Infinity, withIsrcs: r.isrcs && r.isrcs.length ? [r] : [],
            live: r.live === true, studio: r.live === false, withPlaces: r.places && r.places.length ? [r] : [] });
    }
    // #789: nor a recording of unknown setting bridge a live and a studio one, or two places
    const placeClash = (a, b) => { for (const x of a.withPlaces) for (const y of b.withPlaces) { const c = placeConflict(x, y); if (c) return c; } return null; };
    // #760: an ISRC-less recording must not bridge two tracks of one ISRC batch
    const isrcClash = (a, b) => { for (const x of a.withIsrcs) for (const y of b.withIsrcs) { const c = isrcConflict(x, y); if (c) return c; } return null; };
    const find = x => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
    const gross = SETTINGS.grossLengthMs || 30000;
    // why sets A and B may not join ('' when they may)
    const conflict = (a, b) => ((a.video && b.audio) || (a.audio && b.video)) ? 'video and audio'
        : ((a.live && b.studio) || (a.studio && b.live)) ? 'live and studio'
        : (Math.max(a.max, b.max) - Math.min(a.min, b.min) > gross) ? 'lengths ' + Math.round((Math.max(a.max, b.max) - Math.min(a.min, b.min)) / 1000) + 's apart'
        : (() => { const c = isrcClash(a, b); if (c) return 'ISRCs ' + c + ' from one batch'; const p = placeClash(a, b); return p ? 'recorded at ' + p : ''; })();
    // true when joined (or already one set); a string saying why when refused
    const union = (x, y) => {
        const ra = find(x), rb = find(y);
        if (ra === rb) return true;
        const a = info.get(ra), b = info.get(rb), why = conflict(a, b);
        if (why) return why;
        parent.set(ra, rb);
        info.set(rb, { video: a.video || b.video, audio: a.audio || b.audio, min: Math.min(a.min, b.min), max: Math.max(a.max, b.max), withIsrcs: a.withIsrcs.concat(b.withIsrcs),
            live: a.live || b.live, studio: a.studio || b.studio, withPlaces: a.withPlaces.concat(b.withPlaces) });
        return true;
    };
    return { find, union };
}
function groupTier(members) {
    if (members.length < 2) return 'manual';
    for (const cutoff of MATCH_CUTOFFS) {
        const uf = gatedUnionFind(members);
        for (let i = 0; i < members.length; i++) for (let j = i + 1; j < members.length; j++) {
            const sig = pairSignals(members[i], members[j], SETTINGS.lengthToleranceMs);
            if (shouldUnion(sig, cutoff)) uf.union(members[i].gid, members[j].gid);
        }
        const root = uf.find(members[0].gid);
        if (members.every(m => uf.find(m.gid) === root)) return cutoff;
    }
    return 'manual';   // only hand-built grouping explains it (including a group no cutoff could form, U3)
}
function computeGroupConfidence(members) {
    let confidence = null;
    const signals = new Set();
    const all = new Set(members.length > 1 ? SIGNAL_KEYS : []);   // intersection seed
    for (let i = 0; i < members.length; i++) for (let j = i + 1; j < members.length; j++) {
        const sig = pairSignals(members[i], members[j], SETTINGS.lengthToleranceMs);
        if (sig.isrc) { signals.add('isrc'); confidence = 'high'; }
        if (sig.acoustid) { signals.add('acoustid'); confidence = 'high'; }
        if (sig.length) signals.add('length');
        if (sig.title) signals.add('title');
        if (sig.artist) signals.add('artist');
        SIGNAL_KEYS.forEach(k => { if (!sig[k]) all.delete(k); });   // drop any pair disagrees on
    }
    // Without a shared identifier, a group is medium when some cutoff would form it, whatever the
    // cutoff picked now: judged by SETTINGS.matchCutoff, a group Match formed at "normal" read as
    // manual once the default became "strict", and changed label with the setting.
    const tier = groupTier(members);
    if (!confidence && tier !== 'manual') confidence = 'medium';
    return { confidence: confidence || 'manual', tier, signals: [...signals], signalsAll: [...all] };
}
function refreshGroupMeta(g) {
    const members = g.memberGids.map(x => STATE.recordings.get(x)).filter(Boolean);
    const meta = computeGroupConfidence(members);
    g.confidence = meta.confidence; g.tier = meta.tier; g.signals = meta.signals; g.signalsAll = meta.signalsAll;
    if (!g.memberGids.includes(g.target)) g.target = g.memberGids[0];
}
// #529 follow-up (majkinetor, live): "'Return to pool' returns the entire
// group back instead single recording." Root cause: any group left with
// fewer than 2 members used to be dissolved entirely, pushing its LAST
// remaining member back to the pool too — so returning one of a *pair*
// silently evicted the other one as well. A group only truly stops making
// sense at 0 members; a 1-member group is a normal (if not-yet-mergeable)
// state and should just sit there until the user adds to it or clears it too.
function dissolveOrRefresh(g) {
    if (g.memberGids.length === 0) {
        STATE.groups = STATE.groups.filter(x => x.id !== g.id);
        if (STATE.activeGroupId === g.id) STATE.activeGroupId = null;
        return;
    }
    refreshGroupMeta(g);
}
function returnToPool(gid, groupId) {
    const g = findGroup(groupId); if (!g) return;
    const i = g.memberGids.indexOf(gid); if (i === -1) return;
    g.memberGids.splice(i, 1);
    STATE.poolOrder.push(gid);
    dissolveOrRefresh(g);
    Log.info('Returned ' + gid + ' to the pool (group ' + groupId + ' now has ' + g.memberGids.length + ' member(s))');
}
function removeFromGroupAndPool(gid, groupId) {
    const g = findGroup(groupId); if (!g) return;
    const i = g.memberGids.indexOf(gid); if (i === -1) return;
    recRemovalDebug(gid, 'remove button in group ' + groupId + '; removed from Fusion');
    g.memberGids.splice(i, 1);
    STATE.recordings.delete(gid);
    dissolveOrRefresh(g);
    Log.info('Removed ' + gid + ' from group and pool (group ' + groupId + ' now has ' + g.memberGids.length + ' member(s))');
}
// #529 follow-up: the video/audio separation has to hold for MANUAL grouping
// too (drag, double-click, select+click), not just Auto-match's shouldUnion.
function videoConflict(group, rec) {
    if (!rec || rec.video == null) return false;
    for (const memberGid of group.memberGids) {
        const m = STATE.recordings.get(memberGid);
        if (m && m.video != null && m.video !== rec.video) return true;
    }
    return false;
}
function addToGroup(gid, groupId) {
    const g = findGroup(groupId); if (!g) return false;
    const i = STATE.poolOrder.indexOf(gid); if (i === -1) return false;
    const rec = STATE.recordings.get(gid);
    if (videoConflict(g, rec)) {
        Log.warn('Refused to add ' + gid + ' to group ' + groupId + ' — ' + (rec.video ? 'video' : 'audio') + ' recording, group already has the opposite (video and audio are never merged together)');
        return false;
    }
    STATE.poolOrder.splice(i, 1);
    g.memberGids.push(gid);
    recRemovalDebug(gid, 'moved from pool to group ' + groupId + '; retained in Fusion');
    refreshGroupMeta(g);
    Log.info('Added ' + gid + ' to group ' + groupId);
    return true;   // callers branch on this to set the current group — the
                   // success path used to fall through as undefined, so a
                   // double-click add never made its group current and the next
                   // one silently targeted the LAST group instead.
}
// #908: Group all puts the selected recording, or every recording the pool's filter shows, in one new group;
// one that is video beside audio (or the reverse) stays in the pool, as a hand drop would refuse it
function groupAllRecordings() {
    const q = STATE.poolFilter || '';
    const gids = STATE.selected && STATE.poolOrder.includes(STATE.selected) ? [STATE.selected]
        : STATE.poolOrder.filter(gid => { const r = STATE.recordings.get(gid); return r && (!q || poolMatches(r, q)); });
    if (!gids.length) { mbuToast('Nothing in the pool to group'); return; }
    const g = createGroupWithMember(gids[0]); if (!g) return;
    let refused = 0;
    for (const gid of gids.slice(1)) if (!addToGroup(gid, g.id)) refused++;
    refreshGroupMeta(g);
    STATE.activeGroupId = g.id; STATE.selected = null;
    Log.info('Group all: ' + g.memberGids.length + ' recording(s) into group ' + g.id + (q ? ' (filter “' + q + '”)' : '') + (refused ? ', ' + refused + ' refused (video beside audio)' : ''));
    if (refused) mbuToast(refused + ' recording(s) stayed in the pool: video and audio are never grouped together');
    renderAll();
}
function createGroupWithMember(gid) {
    const i = STATE.poolOrder.indexOf(gid); if (i === -1) return null;
    STATE.poolOrder.splice(i, 1);
    const g = { id: 'g' + Math.random().toString(36).slice(2, 9), memberGids: [gid], confidence: 'manual', tier: 'manual', signals: [], signalsAll: [], target: gid, state: 'pending', error: null, editNote: null, editing: false };
    STATE.groups.push(g);
    recRemovalDebug(gid, 'moved from pool to new group ' + g.id + '; retained in Fusion');
    Log.info('Created new group with ' + gid);
    return g;
}
// #529 follow-up (majkinetor): "Make me able to kill entire group and also
// clear entire board (all items are returned to pool)." A killed/cleared
// group's members go back to the pool — nothing here permanently drops a
// recording, that's still only the pool's own ✕/group-row ✕.
function deleteGroup(groupId) {
    const g = findGroup(groupId); if (!g) return;
    if (g.state === 'busy') { Log.warn('Cannot delete group ' + groupId + ' while it is merging'); return; }
    g.memberGids.forEach(gid => { if (!STATE.poolOrder.includes(gid)) STATE.poolOrder.push(gid); });
    STATE.groups = STATE.groups.filter(x => x.id !== groupId);
    if (STATE.activeGroupId === groupId) STATE.activeGroupId = null;
    Log.info('Deleted group ' + groupId + ' — ' + g.memberGids.length + ' member(s) returned to pool');
}
// #529 (majkinetor): "change the Clear board button so it can also clear
// merged: Clear: [all] [merged]". Merged groups are NOT dissolved back into the
// pool the way deleteGroup does it — the non-target recordings no longer exist
// in MusicBrainz, and the surviving target is stale (its releases and ISRCs just
// changed). Putting either back in the pool would invite re-merging something
// that is already gone, so a merged group leaves the board entirely.
function clearMerged() {
    const done = STATE.groups.filter(g => g.state === 'done');
    if (!done.length) { Log.info('Clear merged: nothing merged yet'); return 0; }
    let dropped = 0;
    for (const g of done) {
        for (const gid of g.memberGids) {
            recRemovalDebug(gid, 'clear merged group ' + g.id + '; removed from Fusion');
            STATE.recordings.delete(gid);
            const i = STATE.poolOrder.indexOf(gid); if (i !== -1) STATE.poolOrder.splice(i, 1);
            STATE.expandedReleases.delete(gid);
            STATE.releaseDetails.delete(gid);
            dropped++;
        }
        STATE.collapsedGroups.delete(g.id);
        if (STATE.activeGroupId === g.id) STATE.activeGroupId = null;
    }
    const ids = new Set(done.map(g => g.id));
    STATE.groups = STATE.groups.filter(g => !ids.has(g.id));
    Log.info('Clear merged: removed ' + done.length + ' merged group(s) and ' + dropped + ' recording(s) from the board');
    return done.length;
}
// #982: Auto clear merged — a merged group leaves the board a few seconds later, so its ✓ is still seen;
// it waits while a merge runs (Merge all reads the board for its summary)
function autoClearSoon() {
    if (SETTINGS.autoClearMerged === false) return;
    setTimeout(() => {
        if (_busyCount) { autoClearSoon(); return; }
        if (STATE.groups.some(g => g.state === 'done') && clearMerged()) renderAll();
    }, 3000);
}
// #908: the pool's recordings leave the board; grouped ones stay
function clearPool() {
    const inG = new Set(STATE.groups.flatMap(g => g.memberGids)), gone = STATE.poolOrder.filter(g => !inG.has(g));
    gone.forEach(gid => recRemovalDebug(gid, 'clear pool; removed from Fusion'));
    gone.forEach(g => { STATE.recordings.delete(g); STATE.expandedReleases.delete(g); });
    STATE.poolOrder = STATE.poolOrder.filter(g => inG.has(g));
    // and whatever Mission Control lent that never went on the board
    [...STATE.recordings.keys()].filter(g => !inG.has(g)).forEach(g => { STATE.recordings.delete(g); STATE.expandedReleases.delete(g); });
    if (STATE.selected && !STATE.recordings.has(STATE.selected)) STATE.selected = null;
    Log.info('Clear pool: removed ' + gone.length + ' recording(s)');
}
function clearBoard() {
    const n = STATE.groups.length;
    STATE.groups.slice().forEach(g => deleteGroup(g.id));
    // Per-card view state belongs to groups that no longer exist; leaving it
    // behind makes a re-grouped recording come back mysteriously pre-expanded.
    // releaseDetails is a CACHE keyed by gid, so that one deliberately survives.
    STATE.expandedReleases.clear();
    STATE.expandedIds.clear();
    STATE.collapsedGroups.clear();
    Log.info('Cleared board — ' + n + ' group(s) dissolved, every member returned to the pool');
}

function pairSignals(a, b, tolMs) {
    const sig = { isrc: false, acoustid: false, length: false, title: false, artist: false, artistByMbid: false, videoMismatch: false, pendingEdit: false, lengthConflict: false, lengthUnknown: false, isrcConflict: null, titleDistinct: null, titleDiffers: null, liveMismatch: false, placeConflict: null };
    // #565: three states, not two. `length` false meant BOTH "the lengths differ"
    // and "we have no length to compare", and the normal cutoff required it — so a
    // release whose recordings carry no length at all could never form a group,
    // however exactly the titles agreed. Keep them apart.
    if (a.length == null || b.length == null) sig.lengthUnknown = true;
    if (a.editsPending || b.editsPending) sig.pendingEdit = true;
    // both lengths known and far apart — see shouldUnion. Unknown length never
    // counts as a conflict; it just means we can't tell.
    if (a.length != null && b.length != null && Math.abs(a.length - b.length) > (SETTINGS.grossLengthMs || 30000)) sig.lengthConflict = true;
    // null (unknown) video status never blocks — only a KNOWN true vs. false mismatch does.
    if (a.video != null && b.video != null && a.video !== b.video) sig.videoMismatch = true;
    // #789: unknown never blocks here either
    if (a.live != null && b.live != null && a.live !== b.live) sig.liveMismatch = true;
    sig.placeConflict = placeConflict(a, b);
    if (a.isrcs.length && b.isrcs.length && a.isrcs.some(x => b.isrcs.includes(x))) sig.isrc = true;
    if (a.acoustids && b.acoustids && a.acoustids.length && b.acoustids.length && a.acoustids.some(x => b.acoustids.includes(x))) sig.acoustid = true;
    if (lengthClose(a.length, b.length, tolMs)) sig.length = true;
    sig.isrcConflict = isrcConflict(a, b);
    // #760: keep the words that refused an otherwise alike title, for the log;
    // titleDiffers holds them for any two titles, and refuses an AcoustID match
    if (a.title && b.title) {
        const d = titleDistinctWords(a.title, b.title);
        sig.titleDiffers = d;
        if (titleAlike(a.title, b.title)) { if (d) sig.titleDistinct = d; else sig.title = true; }
    }
    /* #594 (chaban-mb): "auto-matching with normal cutoff fails due to differing
       artists credits even though the artist themselves are identical."
       Measured on his release group: both releases credit artist
       5b44eac2-b29e-42ba-bd99-213a270149d6, one as "Radium" and the other as
       "DJ Radium". artistSimilar scores that 1 token of 2 = 0.5, under its 0.8
       threshold, so sig.artist was false and `normal` — which needs
       title && artist && length — could not group even the pair whose titles and
       5:05 lengths were identical. Dropping to `loose` was the only way through,
       and that weakens every other pair in the pool at the same time.
       A credit string is a display form; the MBID is the artist. When both sides
       carry MBIDs, compare those and let the string disagree. Sets, not sequence:
       "A & B" and "B & A" are the same two artists. The string comparison stays
       as the fallback for recordings fetched without artist credits. */
    if (a.artistGids && a.artistGids.length && b.artistGids && b.artistGids.length) {
        const ka = a.artistGids.slice().sort().join(','), kb = b.artistGids.slice().sort().join(',');
        if (ka === kb) { sig.artist = true; sig.artistByMbid = true; }
    } else if (a.artistCredit && b.artistCredit && artistSimilar(a.artistCredit, b.artistCredit)) {
        sig.artist = true;
    }
    return sig;
}
/* #823 (majkinetor): Match by position, an explicit action only, for localised
   or translated titles. Two recordings group when they sit at the same track
   number (and track count, where both are known) on two different releases,
   their artists agree and their lengths are close; every gate that is not about
   the title (video, pending edits, gross length, live/place, ISRC batch) holds. */
function samePosition(a, b) {
    for (const ra of a.releases || []) {
        if (ra.trackNumber == null) continue;
        for (const rb of b.releases || []) {
            if (rb.gid === ra.gid || rb.trackNumber == null) continue;
            if (String(ra.trackNumber) !== String(rb.trackNumber)) continue;
            if (ra.trackCount != null && rb.trackCount != null && ra.trackCount !== rb.trackCount) continue;
            return ra.trackNumber;
        }
    }
    return null;
}
function positionUnion(sig, a, b) {
    if (sig.videoMismatch || sig.pendingEdit || sig.lengthConflict || sig.liveMismatch || sig.placeConflict || sig.isrcConflict) return false;
    if (!sig.artist || !sig.length) return false;
    return samePosition(a, b) != null;
}
function autoMatch(pool, tolMs, cutoff, includePending) {
    cutoff = cutoff || 'normal';
    const byPos = cutoff === 'position';
    if (pool.length < 2) return [];
    const uf = gatedUnionFind(pool), find = uf.find;   // #623 U3: the gates hold for the whole group
    let lengthBlocked = 0, bridgeBlocked = 0, guardBlocked = 0, settingBlocked = 0;
    for (let i = 0; i < pool.length; i++) {
        for (let j = i + 1; j < pool.length; j++) {
            const sig = pairSignals(pool[i], pool[j], tolMs);
            if (includePending) sig.pendingEdit = false;
            /* #594: say so when the MBID path is what carried the artist signal
               and the credit strings would have refused it. This is the whole
               behaviour change, and without a line for it the only evidence is a
               group appearing that did not before. */
            if (byPos) {
                if (positionUnion(sig, pool[i], pool[j])) {
                    const joined = uf.union(pool[i].gid, pool[j].gid);
                    Log.info('  ' + (joined === true ? 'grouped' : 'not grouped (' + joined + ' in the group it would join)') + ' by position ' + samePosition(pool[i], pool[j]) + ': "' + pool[i].title + '" ' + dur(pool[i].length) + ' ↔ "' + pool[j].title + '" ' + dur(pool[j].length));
                }
                continue;
            }
            if (sig.artistByMbid && !artistSimilar(pool[i].artistCredit || '', pool[j].artistCredit || '')) {
                Log.info('  same artist by MBID despite differing credits: "' + pool[i].artistCredit
                    + '" vs "' + pool[j].artistCredit + '" (' + pool[i].artistGids.join(', ') + ')');
            }
            // a pair that would otherwise have grouped, held back purely by the
            // gross-length guard — worth reporting rather than silently dropping
            if (sig.lengthConflict && (sig.isrc || sig.acoustid || (sig.title && sig.artist) || (sig.title && sig.length))) {
                lengthBlocked++;
                Log.info('  not grouped (length differs by ' + Math.round(Math.abs(pool[i].length - pool[j].length) / 1000) + 's): "'
                    + pool[i].title + '" ' + dur(pool[i].length) + ' vs "' + pool[j].title + '" ' + dur(pool[j].length));
            }
            // #789: a pair that would have grouped but for live/studio or the place
            if ((sig.liveMismatch || sig.placeConflict) && shouldUnion(Object.assign({}, sig, { liveMismatch: false, placeConflict: null }), cutoff)) {
                settingBlocked++;
                Log.info('  not grouped (' + (sig.liveMismatch ? 'live and studio' : 'recorded at ' + sig.placeConflict) + '): "'
                    + pool[i].title + '"' + (pool[i].live ? ' (live)' : '') + ' vs "' + pool[j].title + '"' + (pool[j].live ? ' (live)' : ''));
            }
            // #760: a pair that would have grouped but for the title or ISRC-batch guard
            if ((sig.titleDiffers || sig.isrcConflict) && !shouldUnion(sig, cutoff)
                && shouldUnion(Object.assign({}, sig, { title: sig.title || !!sig.titleDistinct, isrcConflict: null, titleDiffers: null }), cutoff)) {
                guardBlocked++;
                Log.info('  not grouped (' + (sig.isrcConflict ? 'ISRCs ' + sig.isrcConflict + ' from one batch'
                    : (sig.acoustid ? 'shared AcoustID, but ' : '') + 'titles differ in "' + sig.titleDiffers.a.join(' ') + '" / "' + sig.titleDiffers.b.join(' ') + '"')
                    + '): "' + pool[i].title + '" ' + dur(pool[i].length) + ' vs "' + pool[j].title + '" ' + dur(pool[j].length));
            }
            if (shouldUnion(sig, cutoff)) {
                const joined = uf.union(pool[i].gid, pool[j].gid);
                // the pair matches, but joining would put a conflicting pair into one group
                if (joined !== true) {
                    bridgeBlocked++;
                    Log.info('  not grouped (' + joined + ' in the group it would join): "' + pool[i].title + '" ' + dur(pool[i].length)
                        + (pool[i].video ? ' (video)' : '') + ' ↔ "' + pool[j].title + '" ' + dur(pool[j].length) + (pool[j].video ? ' (video)' : ''));
                }
            }
        }
    }
    if (bridgeBlocked) Log.warn(bridgeBlocked + ' matching pair(s) kept apart: joining them would have grouped a video with an audio recording, a live with a studio one, different places, lengths more than ' + Math.round((SETTINGS.grossLengthMs || 30000) / 1000) + 's apart, or two ISRCs of one batch, through a recording whose value is unknown');
    if (guardBlocked) Log.warn(guardBlocked + ' pair(s) held back as different tracks (titles that differ in a word on each side, even with a shared AcoustID, or ISRCs of one batch) — group them by hand if they really are the same');
    if (settingBlocked) Log.warn(settingBlocked + ' pair(s) held back as different recordings (a live and a studio one, or recorded at different places or dates) — group them by hand if they really are the same');
    if (lengthBlocked) Log.warn(lengthBlocked + ' pair(s) held back by the gross-length guard (>' + Math.round((SETTINGS.grossLengthMs || 30000) / 1000) + 's apart) — group them by hand if they really are the same take');
    const byRoot = new Map();
    for (const r of pool) { const root = find(r.gid); if (!byRoot.has(root)) byRoot.set(root, []); byRoot.get(root).push(r); }
    const groups = [];
    for (const members of byRoot.values()) {
        if (members.length < 2) continue;
        const meta = computeGroupConfidence(members);
        const target = members.slice().sort((a, b) => b.releases.length - a.releases.length)[0].gid;
        groups.push({ id: 'g' + Math.random().toString(36).slice(2, 9), memberGids: members.map(m => m.gid), confidence: meta.confidence, tier: meta.tier, signals: meta.signals, signalsAll: meta.signalsAll, target, state: 'pending', error: null, editNote: null, editing: false });
    }
    return groups;
}
// #529 follow-up (majkinetor, live): "Match should show some progress (not
// sure why it took so long in my test)" — AcoustID enrichment is one network
// round-trip per pool recording; on anything bigger than a handful of tracks
// that dominates Auto-match's wall time with nothing visible happening. Report
// live N/M counts back to the caller so the button (and the log) can show it.
// Serialized on purpose. The seed fires enrichment as a floating promise while
// auto-match-on-open starts its own, and each snapshots "which recordings still
// have acoustids == null" BEFORE the other writes its results back — so both
// asked AcoustID for an overlapping set. In majkinetor's log four batches of 50
// covered far fewer than 200 distinct MBIDs, some queried twice and others
// never. Queueing makes the second caller's filter run after the first has
// stored its answers, so it only asks for what is genuinely still missing.
let _acoustidQueue = Promise.resolve();
function enrichAcoustIds(recs, concurrency, onProgress) {
    const run = () => enrichAcoustIdsNow(recs, concurrency, onProgress);
    _acoustidQueue = _acoustidQueue.then(run, run);
    return _acoustidQueue;
}
async function enrichAcoustIdsNow(recs, concurrency, onProgress) {
    const pending = recs.filter(r => r.acoustids == null);
    if (!pending.length) { if (onProgress) onProgress(recs.length, recs.length); return; }
    let done = recs.length - pending.length;
    let found = 0;
    const failed = [];
    const runBatch = async (slice) => {
        const map = await fetchAcoustIdsBatch(slice.map(r => r.gid));
        if (!map) return false;                       // leave them null = "not looked up"
        slice.forEach(rec => {
            rec.acoustids = map.get(rec.gid) || [];   // only NOW does empty mean "none"
            if (rec.acoustids.length) found++;
        });
        return true;
    };
    const epoch = _bgEpoch;
    for (let i = 0; i < pending.length; i += ACOUSTID_BATCH) {
        if (!bgAlive(epoch)) { Log.warn('AcoustID lookup stopped after ' + done + ' of ' + pending.length + ' recording(s)'); break; }
        const slice = pending.slice(i, i + ACOUSTID_BATCH);
        if (!await runBatch(slice)) failed.push(slice);
        done += slice.length;
        if (onProgress) onProgress(done, recs.length);
    }
    // One retry for whole batches that failed, so a single blip doesn't leave a
    // chunk of the pool unresolved for the rest of the session.
    if (failed.length) {
        const n = failed.reduce((a, s) => a + s.length, 0);
        Log.warn('AcoustID: ' + failed.length + ' batch(es) failed (' + n + ' recording(s)) — retrying once');
        const stillFailed = [];
        for (const slice of failed) if (!await runBatch(slice)) stillFailed.push(slice);
        const left = stillFailed.reduce((a, s) => a + s.length, 0);
        if (left) {
            Log.error('AcoustID: ' + left + ' recording(s) could not be checked — shown as unknown, NOT as "no AcoustID"');
            setNetTrouble('offline', left + ' recording(s) could not be checked against AcoustID');
        }
    }
    const checked = pending.length - failed.reduce((a, s) => a + s.length, 0);
    Log.info('AcoustID lookup: ' + found + ' of ' + checked + ' checked recording(s) have an AcoustID'
        + (checked < pending.length ? ' (' + (pending.length - checked) + ' could not be checked)' : ''));
}
// #762 (chaban-mb): "once I got to AcoustID page and remove bad links there I'd like to get
// fresh AcoustID data in current Fusion session without having to reload whole page. Then it
// can reevaluate matches." Asks acoustid.org again for one group's members and recomputes the
// group's signals. A member's AcoustIDs are replaced only when its answer arrives: a failed
// lookup keeps what was known rather than claiming "none". Membership is left alone; the
// chips and tints show what no longer holds, and the user decides.
async function refreshGroupAcoustIds(g) {
    if (!g || g.acRefreshing) return;
    const members = g.memberGids.map(x => STATE.recordings.get(x)).filter(Boolean);
    if (!members.length) return;
    g.acRefreshing = true; renderGroups();
    const before = members.map(m => m.acoustids == null ? null : m.acoustids.slice());
    const sigBefore = (g.signalsAll || []).join(',') || 'none';
    Log.info('AcoustID refresh: checking ' + members.length + ' recording(s) of group "' + (members[0].title || g.id) + '" again');
    let failed = 0;
    try {
        for (let i = 0; i < members.length; i += ACOUSTID_BATCH) {
            const slice = members.slice(i, i + ACOUSTID_BATCH);
            const map = await fetchAcoustIdsBatch(slice.map(r => r.gid));
            if (!map) { failed += slice.length; continue; }
            slice.forEach(rec => { rec.acoustids = map.get(rec.gid) || []; });
        }
    } finally { g.acRefreshing = false; }
    let changed = 0;
    members.forEach((m, i) => {
        const was = before[i] == null ? 'not checked' : (before[i].join(',') || 'none');
        const now = m.acoustids == null ? 'not checked' : (m.acoustids.join(',') || 'none');
        if (was !== now) { changed++; Log.info('  ' + (m.title || m.gid) + ' (' + m.gid + '): AcoustID ' + was + ' → ' + now); }
        else Log.debug('  ' + (m.title || m.gid) + ' (' + m.gid + '): AcoustID unchanged (' + now + ')');
    });
    refreshGroupMeta(g);
    const sigAfter = (g.signalsAll || []).join(',') || 'none';
    Log.info('AcoustID refresh: ' + changed + ' of ' + members.length + ' recording(s) changed'
        + (failed ? ', ' + failed + ' could not be checked (kept as before)' : '')
        + '; signals every member shares: ' + sigBefore + (sigAfter !== sigBefore ? ' → ' + sigAfter : ' (unchanged)')
        + '; ' + g.confidence + ' confidence, ' + g.tier + ' tier');
    if (failed) setNetTrouble('offline', failed + ' recording(s) could not be checked against AcoustID');
    renderAll();
}
// ISRC/video reconciliation against MB's authoritative per-recording lookup —
// the rgid:/arid: search index can lag and report none where MB actually has
// them (#529). Separate from AcoustID now that they come from different services.
// #529 (majkinetor): "Why are we getting ISRCs on matching when we already
// have them in the pool?" - we shouldn't have been. This used to refetch every
// recording whose isrcs array was EMPTY, conflating "MB says it has none" with
// "we never looked". Most of a pool genuinely has no ISRC, so Auto-match
// re-requested hundreds of recordings on every single run - which is what
// provoked the 503 storm. Seeding already returns ISRCs authoritatively (the
// search and the per-recording lookup both include the field), so those are
// marked known and never refetched.
async function enrichIsrcs(recs, concurrency, onProgress) {
    concurrency = concurrency || 2;   // one MB request per recording — go easy (#529)
    const pending = recs.filter(r => !r.isrcsKnown || r.video == null);
    if (!pending.length) { Log.info('ISRCs already known for all ' + recs.length + ' recording(s) — no lookups needed'); if (onProgress) onProgress(0, 0); return; }
    Log.info('Fetching ISRCs for ' + pending.length + ' of ' + recs.length + ' recording(s) (the rest are already known)');
    let i = 0, done = 0;
    async function worker() {
        while (i < pending.length) {
            const rec = pending[i++];
            const d = await fetchRecordingDetail(rec.gid);
            if (d) {
                if (d.isrcs.length && d.isrcs.join(',') !== (rec.isrcs || []).join(',')) {
                    Log.info('  ISRC backfill for ' + rec.title + ': search said [' + ((rec.isrcs || []).join(',') || 'none') + '], MB has [' + d.isrcs.join(',') + ']');
                    rec.isrcs = d.isrcs;
                }
                if (rec.video == null) rec.video = d.video;
                if (rec.places == null) { rec.live = d.live; rec.places = d.places; }   // #789
                rec.isrcsKnown = true;
                rec.isrcSource = 'entity';   // now confirmed against the entity, not the index
            }
            done++; if (onProgress) onProgress(done, pending.length);
        }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, pending.length) }, worker));
}

// ── merge submission (verified live against test.musicbrainz.org — GET
// /recording/merge_queue?add-to-merge=<id>×N redirects to /recording/merge, whose
// self-posting form has merge.merging.N / merge.target / merge.edit_note /
// merge.make_votable and no CSRF token, session cookie authorises; a merge always goes to a
// vote, being destructive, so make_votable is never sent: #763) ──────────
// #529 (majkinetor): "we should also have more precise log message … says
// similar title while title is the same. Check also how other userscript does
// it." Modelled on jesus2099's MASS MERGE RECORDINGS note: itemised evidence
// carrying the ACTUAL values, and distinguishing an exact match from a close
// one, so a reviewer can judge the merge without opening anything.
// #608 (chaban-mb): MB keeps the merge queue in ONE per-user session slot
// ($c->session->{merger}) and wipes it when any merge submits. Two merges in
// flight at once clobber each other: the loser's POST finds no queue and MB
// redirects it to "/" without creating an edit. So the merge_queue GET + merge
// POST pair runs strictly one at a time, whoever starts it (Merge All workers
// or separate per-group clicks). The lookups before it still run in parallel.
let _mergeLock = Promise.resolve();
function withMergeLock(fn) {
    const run = _mergeLock.then(fn, fn);
    _mergeLock = run.catch(() => {});
    return run;
}
const uniq = arr => [...new Set(arr)];
// Recordings can appear on several release groups. A common group must occur on
// every member; missing data is unknown, not evidence that groups differ.
function rgComparison(sets) {
    if (sets.length < 2 || sets.some(s => !s.length)) return 'unknown';
    return sets[0].some(id => sets.every(s => s.includes(id))) ? 'same' : 'different';
}
const recordingRG = members => rgComparison(members.map(m => uniq((m.releases || []).map(r => r.rgGid).filter(Boolean))));
const releaseRG = members => rgComparison(members.map(m => m.rgGid ? [m.rgGid] : []));
function rgChip(result) {
    const tip = result === 'same' ? 'RG: same release group' : result === 'different' ? 'RG: different release groups' : 'RG: release group unknown';
    return '<span class="' + (result === 'same' ? 'hit' : '') + '" data-tip="' + tip + '">RG</span>';
}
const rgNote = result => result === 'same' ? 'Same release group' : result === 'different' ? 'Different release groups' : '';
// RT: a release title that every member appears on (exact, as MB spells it), the release-title
// counterpart of the RG chip
const recordingRT = members => rgComparison(members.map(m => uniq((m.releases || []).map(r => r.title).filter(Boolean))));
function rtChip(result) {
    const tip = result === 'same' ? 'RT: same release title' : result === 'different' ? 'RT: different release titles' : 'RT: release title unknown';
    return '<span class="' + (result === 'same' ? 'hit' : '') + '" data-tip="' + tip + '">RT</span>';
}
const rtNote = result => result === 'same' ? 'Same release title' : result === 'different' ? 'Different release titles' : '';
// RA: a release artist credit every member appears under, as credited on the release
const recordingRA = members => rgComparison(members.map(m => uniq((m.releases || []).map(r => r.artist).filter(Boolean))));
function raChip(result) {
    const tip = result === 'same' ? 'RA: same release artist' : result === 'different' ? 'RA: different release artists' : 'RA: release artist unknown';
    return '<span class="' + (result === 'same' ? 'hit' : '') + '" data-tip="' + tip + '">RA</span>';
}
const raNote = result => result === 'same' ? 'Same release artist' : result === 'different' ? 'Different release artists' : '';
function fmtList(vals, max) {
    max = max || 4;
    const shown = vals.slice(0, max).map(v => '"' + v + '"').join(', ');
    return vals.length > max ? shown + ' (+' + (vals.length - max) + ' more)' : shown;
}
function evidenceLines(group, members) {
    const all = group.signalsAll || [];
    const lines = [];
    if (!members || !members.length) return lines;
    if (all.includes('title')) {
        const titles = uniq(members.map(m => m.title).filter(Boolean));
        if (titles.length === 1) lines.push('Same title ' + fmtList(titles));
        else if (uniq(titles.map(t => t.toLowerCase())).length === 1) lines.push('Same title, differing case: ' + fmtList(titles));
        else lines.push('Similar titles: ' + fmtList(titles));
    }
    if (all.includes('artist')) {
        const acs = uniq(members.map(m => m.artistCredit).filter(Boolean));
        lines.push((acs.length === 1 ? 'Same artist credit ' : 'Similar artist credits: ') + fmtList(acs));
    }
    if (all.includes('length')) {
        const lens = members.map(m => m.length).filter(l => l != null);
        const lo = Math.min(...lens), hi = Math.max(...lens);
        // #529 (majkinetor): "length in this case could be stated as Max Length
        // Difference: 5s" — name the gap explicitly rather than leaving the
        // reader to subtract the range themselves.
        lines.push(lo === hi
            ? 'Same length ' + dur(lo)
            : lengthDiffLabel(members) + ' ' + Math.round((hi - lo) / 1000) + 's (' + dur(lo) + ' – ' + dur(hi) + ')');
    }
    if (all.includes('isrc')) {
        const shared = uniq((members[0].isrcs || []).filter(i => members.every(m => (m.isrcs || []).includes(i))));
        if (shared.length) lines.push('Same ISRC ' + shared.join(', '));
    }
    if (all.includes('acoustid')) {
        const shared = uniq((members[0].acoustids || []).filter(a => members.every(m => (m.acoustids || []).includes(a))));
        if (shared.length) lines.push('Same AcoustID ' + shared.join(', '));
    }
    return lines;
}
// Widest gap between any two known lengths in the group — the number that
// actually matters when lengths only "sort of" agree.
// #529 (majkinetor): "When there is only 1 to merge edit message should omit
// 'Max' from 'Max length difference'." With two recordings there is exactly one
// pairwise difference, so "Max" claims a comparison that was never made.
function lengthDiffLabel(members) {
    const known = members.filter(m => typeof m.length === 'number' && m.length > 0).length;
    return known > 2 ? 'Max length difference' : 'Length difference';
}
function lengthSpread(members) {
    const lens = members.map(m => m.length).filter(l => typeof l === 'number' && l > 0);
    if (lens.length < 2) return null;
    return Math.max(...lens) - Math.min(...lens);
}
function autoEditNote(group) {
    const members = group.memberGids.map(g => STATE.recordings.get(g)).filter(Boolean);
    const target = STATE.recordings.get(group.target) || members[0];
    const lines = evidenceLines(group, members);
    // #529 (majkinetor): "Move 'Keeping ...' to the first line and name it
    // 'Merge 3 recordings into "Sweet music": <URL>'." The kept recording is the
    // single most important fact in the note, so it leads instead of trailing
    // after the evidence.
    const keptUrl = target && target.gid ? location.origin + '/recording/' + target.gid : '';
    const out = ['Merge ' + members.length + ' recordings into ' + (target ? '"' + target.title + '"' : 'one') + (keptUrl ? ': ' + keptUrl : '.'), ''];
    // #529 (majkinetor): "len is sometimes reported outside bullet list along
    // some other lines, make this consistent." Everything below the first line
    // is a bullet now — the length and partial-signal notes used to sit as loose
    // paragraphs between the bullets, which read like separate sections.
    const bullets = lines.slice();
    if (!bullets.length) bullets.push('Grouped manually; no automatic signal matched across every recording.');
    const rg = rgNote(recordingRG(members));
    if (rg) bullets.push(rg);
    const rt = rtNote(recordingRT(members));
    if (rt) bullets.push(rt);
    const ra = raNote(recordingRA(members));
    if (ra) bullets.push(ra);
    // Partial signals are stated as partial rather than silently omitted — and
    // length gets a concrete number instead of a bare "matching only some of
    // them: length", which said nothing about how far apart they actually were.
    const partial = (group.signals || []).filter(x => !(group.signalsAll || []).includes(x));
    const rest = partial.filter(x => x !== 'length');
    if (partial.includes('length')) {
        const spread = lengthSpread(members);
        if (spread != null) bullets.push(lengthDiffLabel(members) + ' ' + Math.round(spread / 1000) + 's');
        else rest.push('length');
    }
    if (rest.length) bullets.push('Matching only some of them: ' + rest.join(', ') + '.');
    // #529 (majkinetor): "Add confidence level in the edit note" — the tier the
    // card is tinted by, so a reviewer sees the same judgement the UI showed.
    const tier = group.tier || 'manual';
    bullets.push('Confidence: ' + tier);
    bullets.forEach(b => out.push('- ' + b));
    return out.join('\n');
}
// #529 (majkinetor): a per-group edit note, editable from the card. A custom
// note REPLACES the auto-generated reason line; the attribution footer is
// always appended so the edit stays traceable either way.
function buildEditNote(group) {
    const body = (group.editNote && group.editNote.trim()) ? group.editNote.trim() : autoEditNote(group);
    return body + '\n\n' + ((typeof GM_info !== 'undefined' && GM_info && GM_info.script && GM_info.script.name) || 'Fusion') + ' v' + VERSION + ' by majkinetor - ' + HELP_URL + (group.via ? '\n' + group.via : '');
}
async function ensureInternalIds(gids, type) {
    const ids = [];
    for (const gid of gids) {
        const id = await resolveInternalId(gid, type);
        if (!id) throw new Error('could not resolve an internal id for ' + gid);
        ids.push(id);
    }
    return ids;
}
// #529 follow-up (majkinetor): "In logging I want to see merge all event and
// what is going on" + "we can see the data of the recordings" — dump every
// member's actual data (title/isrc/acoustid/length/video/releases) into the
// log at the moment a merge is attempted, not just ids, so a merge can be
// diagnosed from the Log panel alone without a screenshot round-trip.
function describeRecordingForLog(rec) {
    if (!rec) return '(missing from STATE.recordings)';
    return rec.title
        + ' [isrc=' + ((rec.isrcs && rec.isrcs.join(',')) || 'none')
        + ' acoustid=' + ((rec.acoustids && rec.acoustids.join(',')) || (rec.acoustids == null ? 'not checked' : 'none'))
        + ' length=' + dur(rec.length)
        + ' video=' + (rec.video == null ? 'unknown' : rec.video)
        + ' live=' + (rec.live == null ? 'unknown' : rec.live)
        + ' recorded=' + (rec.places == null ? 'unknown' : rec.places.map(placeText).join('; ') || 'none')
        + ' releases=' + (rec.releases || []).map(r => r.title).join('; ') + ']';
}
async function mergeGroup(group) {
    if (!group) { Log.warn('mergeGroup called with no group'); return; }
    if (group.state === 'busy') { Log.warn('merge skipped: group ' + group.id + ' is already merging'); return; }
    if (group.state === 'done') { Log.warn('merge skipped: group ' + group.id + ' is already merged'); return; }
    if (group.memberGids.length < 2) { Log.warn('merge skipped: group ' + group.id + ' has fewer than 2 members (' + group.memberGids.length + ')'); return; }
    // establish it for this group if we never looked (grouped by hand, say)
    const members = group.memberGids.map(g => STATE.recordings.get(g)).filter(Boolean);
    if (members.some(r => r.editsPending == null)) await enrichPendingEdits(members, 2);
    const pending = members.filter(r => r.editsPending);
    if (pending.some(r => !(group.allowedPendingGids || []).includes(r.gid))) {
        group.state = 'error';
        group.error = 'Has pending edit(s): ' + pending.map(r => r.title).join(', ') + ' — resolve them in MB first';
        Log.warn('merge blocked for group ' + group.id + ' — ' + pending.length + ' member(s) have pending edits');
        renderGroups(); renderFooter(); return;
    }
    Log.info('▶ Merge group ' + group.id + ' — confidence=' + group.confidence + ' signals=[' + group.signals.join(',') + ']');
    group.memberGids.forEach(gid => Log.info('  member ' + gid + (gid === group.target ? ' (TARGET/kept)' : '') + ': ' + describeRecordingForLog(STATE.recordings.get(gid))));
    group.state = 'busy'; group.error = null; renderGroups();
    busyStart('merging…');
    try {
        const ids = await ensureInternalIds(group.memberGids);
        Log.info('  resolved internal ids: ' + group.memberGids.map((gid, i) => gid.slice(0, 8) + '…→' + ids[i]).join(', '));
        const targetIdx = group.memberGids.indexOf(group.target);
        const targetId = ids[targetIdx === -1 ? 0 : targetIdx];
        Log.info('  merging [' + ids.join(', ') + '] → keeping target ' + targetId);
        const addQs = ids.map(id => 'add-to-merge=' + id).join('&');
        Log.keep();
        const finalUrl = await withMergeLock(async () => {
          // #822: a POST MB bounces elsewhere (its browser check, a queue taken from another tab) created
          // nothing: unless the kept recording now shows the merge pending, pass the check and try once more
          for (let attempt = 1; ; attempt++) {
            Log.info('  merge session free — submitting group ' + group.id + (attempt > 1 ? ' (attempt ' + attempt + ')' : ''));
            const gr = await mbWeb('GET', location.origin + '/recording/merge_queue?' + addQs, null, { Accept: 'text/html' });
            if (gr.status < 200 || gr.status >= 400) throw new Error('merge_queue GET failed: HTTP ' + gr.status);
            const mergeUrl = gr.finalUrl || (location.origin + '/recording/merge');
            Log.info('  merge_queue redirected to ' + mergeUrl);
            const body = new URLSearchParams();
            ids.forEach((id, i) => body.append('merge.merging.' + i, String(id)));
            body.append('merge.target', String(targetId));
            const note = buildEditNote(group);
            body.append('merge.edit_note', note);
            Log.info('  edit note: ' + note.replace(/\n/g, ' ¶ '));
            const pr = await mbWeb('POST', mergeUrl, body.toString(), { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'text/html' });
            if (pr.status >= 400) throw new Error('merge POST failed: HTTP ' + pr.status);
            const landed = pr.finalUrl || '';
            const reRendered = /\/recording\/merge(\?|$)/.test(landed) || /name="merge\.target"/.test(pr.responseText || '');
            // #608: a real merge redirects to the kept recording's page. Landing
            // anywhere else (MB sends a POST whose session queue was gone to "/")
            // means nothing was submitted — it used to count as success.
            const landedGid = (landed.match(/\/recording\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i) || [])[1] || null;
            Log.info('  POST landed at ' + landed + (reRendered ? ' (still the merge form — treating as failure)' : landedGid ? ' (recording page — success)' : ' (NOT a recording page — nothing was merged)'));
            if (reRendered) throw new Error('merge form returned an error (nothing submitted) — check you are logged in with merge privileges');
            if (!landedGid) {
                _pendingCache.delete(group.target);   // read it fresh: the cached answer is from before the POST
                const meta = await fetchEntityMeta(group.target);
                Log.info('  kept recording ' + group.target + ' edits pending: ' + (meta ? meta.editsPending : 'unknown'));
                if (meta && meta.editsPending) { Log.warn('  MB opened the merge but did not land on the recording — counted as merged'); return location.origin + '/recording/' + group.target; }
                if (attempt < 2) {
                    Log.warn('  MB did not create the merge (landed on ' + (landed || 'an unknown page') + ') — passing the browser check and trying again');
                    await mbnReverify(location.origin + '/ws/js/entity/' + group.target, { method: 'GET' }, { log: gateLog });
                    await new Promise(r => setTimeout(r, 1500));
                    continue;
                }
                throw new Error('MB did not create the merge (landed on ' + (landed || 'an unknown page') + ', not the kept recording) — its merge queue was empty or taken; try again');
            }
            if (landedGid !== group.target) Log.warn('  landed on recording ' + landedGid + ', expected the target ' + group.target + ' — check the merge in MB');
            return landed;
          }
        });
        group.state = 'done';
        group.mergedUrl = finalUrl || null;
        Log.ok('✓ Merged group ' + group.id + ' → ' + finalUrl);
        autoClearSoon();
    } catch (e) {
        group.state = 'error'; group.error = e.message;
        Log.error('✗ Merge failed for group ' + group.id + ': ' + e.message);
    }
    busyEnd();
    renderGroups(); renderFooter();
}
// #529 follow-up (majkinetor): "Merge all should be parallel if possible" —
// a small worker pool prepares several groups at once (pending-edit check,
// internal ids). The submission itself is NOT independent per group: MB's merge
// queue is one per session, so withMergeLock serialises the GET+POST (#608).
// #529 (majkinetor): "Merge all should have summary at the end, basically show
// text that is collapsed". A run's outcome otherwise only existed in the log,
// which meant opening a separate window to find out whether anything failed.
// Collapsed to one line by default; <details> gives the toggle for free.
// #529 (majkinetor): "When auto match finds nothing, its not obvious that it
// fired at all. We should have a message shown. The only thing is visible in
// the Logs." A run that changes nothing looked identical to a button that did
// nothing, so the outcome now lands in the window, not only the log.
let _notice = null;
function showNotice(kind, text, short) { _notice = text ? { kind, text, short } : null; renderNotice(); }
function renderNotice() {
    const host = document.getElementById('fs-matchmsg'); if (!host) return;
    if (!_notice) { host.textContent = ''; host.style.display = 'none'; host.dataset.tip = ''; return; }
    host.style.display = '';
    host.className = 'fs-matchmsg fs-matchmsg-' + _notice.kind;
    host.textContent = _notice.short || _notice.text;
    host.dataset.tip = _notice.text;
}
let _lastRun = null;
function renderRunSummary(run) {
    if (run !== undefined) _lastRun = run;
    const host = document.getElementById('fs-runsum'); if (!host) return;
    if (!_lastRun) { host.innerHTML = ''; host.style.display = 'none'; return; }
    const r = _lastRun;
    const head = (r.failed ? '⚠ ' : '✓ ') + 'Merge All finished - ' + r.merged + ' merged'
        + (r.failed ? ', ' + r.failed + ' failed' : '') + ' (' + r.recordings + ' recordings) at ' + r.at;
    const rows = r.items.map(it => '<li class="' + (it.ok ? 'fs-runok' : 'fs-runbad') + '">'
        + (it.ok ? '✓ ' : '✗ ') + escapeHtml(it.title) + ' <span class="fs-runn">(' + it.n + ')</span>'
        + (it.ok
            ? (it.url ? ' <a href="' + escapeHtml(it.url) + '" target="_blank" rel="noopener">view</a>' : '')
            : ' <span class="fs-runerr">' + escapeHtml(it.error || 'failed') + '</span>')
        + '</li>').join('');
    host.style.display = '';
    host.innerHTML = '<details class="fs-runsum-d"' + (r.failed ? ' open' : '') + '>'
        + '<summary>' + escapeHtml(head) + '</summary>'
        + '<ul class="fs-runlist">' + rows + '</ul></details>'
        + '<span class="fs-runclose" data-tip="Dismiss this summary">✕</span>';
}
async function mergeAll(concurrency) {
    // Coerce defensively: a stray click Event (or anything non-numeric) landing
    // here used to poison Math.min into NaN, which made Array.from({length:NaN})
    // spawn ZERO workers — Merge All logged "queued" then instantly "finished:
    // 0 merged, 0 failed" without touching a single group. Never trust this arg.
    const n = Number(concurrency);
    concurrency = Number.isFinite(n) && n >= 1 ? Math.floor(n) : 3;
    const pending = STATE.groups.filter(g => g.state === 'pending' || g.state === 'error');
    const workers = Math.max(1, Math.min(concurrency, pending.length));
    busyStart('merging ' + pending.length + ' group(s)…');
    try {
    Log.info('══ Merge All: ' + pending.length + ' group(s) queued, up to ' + workers + ' prepared in parallel, submitted one at a time (#608) ══');
    if (!pending.length) { Log.warn('Merge All: nothing to do — no group is in pending/error state (already merged, or none formed yet)'); return; }
    let doneCount = 0, failCount = 0;
    let i = 0;
    async function worker() {
        while (i < pending.length) {
            const g = pending[i++];
            await mergeGroup(g);
            if (g.state === 'done') doneCount++; else failCount++;
            Log.info('── Merge All progress: ' + (doneCount + failCount) + '/' + pending.length + ' (' + doneCount + ' ok, ' + failCount + ' failed) ──');
        }
    }
    await Promise.all(Array.from({ length: workers }, worker));
    _lastRun = {
        merged: doneCount, failed: failCount,
        recordings: pending.reduce((a, g) => a + (g.state === 'done' ? g.memberGids.length : 0), 0),
        at: new Date().toLocaleTimeString(),
        items: pending.map(g => {
            const head = STATE.recordings.get(g.target) || STATE.recordings.get(g.memberGids[0]);
            return { ok: g.state === 'done', title: head ? head.title : g.id, n: g.memberGids.length, url: g.mergedUrl || null, error: g.error || null };
        }),
    };
    renderRunSummary();
    Log.info('══ Merge All finished: ' + doneCount + ' merged, ' + failCount + ' failed (of ' + pending.length + ') ══');
    } finally { busyEnd(); }
}

/* ════════════════════════════════ UI ════════════════════════════════ */
// The shared design tokens (#562). Values live in dev/tokens/design-tokens.mjs and
// are inlined here by dev/tokens/sync-tokens.mjs — edit them THERE, never here.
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

function fsStyle() {
    if (document.getElementById('fs-style')) return;
    const s = el('style'); s.id = 'fs-style';
    s.textContent = MBU_TOKENS + mbuUiCss() + FS_PHONE_CSS
        // majkinetor: "Make fusion icon be without text so it naturaly stack
        // over other icons" … "make it more like Falcon icon in appearance".
        // A wide labelled pill sat awkwardly beside the round icon-only
        // launchers the other scripts put in the same corner. Same circle,
        // same size, same resting opacity as Falcon's — only the glyph and its
        // colour differ, so the stack is uniform but each is still identifiable.
        + '.fs-launch{position:fixed;z-index:2147483000;width:40px;height:40px;border-radius:50%;border:none;padding:0;'
          + 'display:flex;align-items:center;justify-content:center;cursor:pointer;'
          + 'background:transparent;box-shadow:none;'
          + 'opacity:.85;transition:background .15s,transform .1s,opacity .15s}'
        + '.fs-launch img{width:34px;height:34px;display:block;pointer-events:none}'
        + '.fs-launch:hover{opacity:1}.fs-launch:hover:not(:has(.fs-lctrs:hover)){transform:scale(1.08)}'
        + '.fs-overlay{position:fixed;inset:0;background:rgba(15,12,28,.45);z-index:var(--mbu-z-modal);display:flex;align-items:center;justify-content:center}'
        // Light palette (#529: "make UI white") — every colour in the window is
        // driven from these tokens, so the theme is this one line plus the log
        // panel below. #562: those tokens are now aliases onto the repo-wide set
        // in dev/tokens/design-tokens.mjs, which is what makes "this one line" the same
        // one line for every script. Fusion's own names are kept so the ~250
        // var(--fs-*) call sites don't have to churn. The values shift slightly
        // (its purple was #6d3ff0, the shared accent is #5f3ec0, and the greys
        // move a shade) — that is the consolidation #562 asks for, not a bug.
        + '.fs-cons,.fs-embed{--fs-bg:var(--mbu-bg-sunken);--fs-panel:var(--mbu-bg);--fs-panel2:var(--mbu-bg-raised);--fs-border:var(--mbu-border-soft);--fs-text:var(--mbu-text);--fs-muted:var(--mbu-text-dim);--fs-purple:var(--mbu-accent);--fs-purple-d:var(--mbu-accent-hover);--fs-green:var(--mbu-ok);--fs-amber:var(--mbu-warn);--fs-red:var(--mbu-error);--fs-blue:var(--mbu-info)}'
        // #790: the group card in Mission Control's slot, outside Fusion's window
        + '.fs-embed{font:13px -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:var(--fs-text);text-align:left}'
        + '.fs-editwrap{margin:6px 0 10px}.fs-editwrap .fs-emh .fs-emh-n{flex:2 1 180px;min-width:120px;box-sizing:content-box}.fs-editwait{color:var(--fs-muted);padding:6px 0}'
        + '.fs-editback{display:inline-flex;align-items:center;gap:5px;margin:0 0 6px;padding:2px 8px;font:12px -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:inherit;background:transparent;border:1px solid var(--mbu-border);border-radius:5px;cursor:pointer}.fs-editback:hover{border-color:var(--mbu-accent)}.fs-editback img{width:16px;height:16px}.fs-editback.fs-busy::after{content:"";width:9px;height:9px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:fs-spin .8s linear infinite}@keyframes fs-spin{to{transform:rotate(360deg)}}'
        + '.fs-embed .fs-ghdr{cursor:default}.fs-embed .fs-grow{cursor:default}'
        + '.fs-mcopen{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border-radius:5px;cursor:pointer;background:transparent;border:1px solid transparent;flex-shrink:0}.fs-mcopen:hover,.fs-mcopen:focus-visible{background:var(--fs-panel2);border-color:var(--fs-purple)}.fs-mcopen img{width:16px;height:16px;display:block}'
        + '.fs-mstate{font-size:11px;padding:3px 9px;border-radius:5px;border:1px solid var(--fs-border);color:var(--fs-muted);white-space:nowrap}.fs-mstate.fs-done{color:var(--fs-green);border-color:var(--fs-green)}.fs-mstate.fs-err{color:var(--fs-red);border-color:var(--fs-red)}'
        + '.fs-cons{width:min(1560px,calc(100% - 24px));height:min(760px,92vh);max-width:calc(100% - 16px);max-height:96vh;min-width:640px;min-height:400px;resize:both;'
        + 'background:var(--fs-panel);color:var(--fs-text);border:1px solid var(--fs-border);border-radius:var(--mbu-radius-lg);box-shadow:0 8px 30px rgba(0,0,0,.5);'
        + 'font:13px -apple-system,Segoe UI,Helvetica,Arial,sans-serif;display:flex;flex-direction:column;overflow:hidden}'
        + '.fs-cons.fs-maximized{position:fixed !important;left:0 !important;top:0 !important;right:0 !important;bottom:0 !important;border-radius:0 !important;border:0 !important;width:auto !important;height:auto !important;max-width:none !important;max-height:none !important;margin:0 !important}'
        + '.fs-hdr{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--fs-panel2);border-bottom:1px solid var(--fs-border);cursor:move}'
        + '.fs-title{font-weight:700;font-size:14px;display:flex;align-items:center;gap:6px}'
        + '.fs-ctrs{display:inline-flex;align-items:center;gap:4px}'
        // #908: the header is three parts, the type counters centred between the title and the buttons
        + '.fs-hl{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:10px}'
        // the status texts (busy, background task, network, scope) on a line of their own under the title: beside
        // it a long scope wrapped over the counters; cut with an ellipsis, never wrapped, the whole of it is in the log
        + '.fs-hl:has(>.fs-hstat){flex-direction:column;align-items:flex-start;justify-content:center;gap:2px}'
        + '.fs-hstat{display:flex;align-items:center;gap:8px;max-width:100%;min-width:0;overflow:hidden}'
        + '.fs-hstat>*{flex:none}.fs-hstat>.fs-scope{flex:0 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        + '.fs-hr{flex:1 1 0;display:flex;justify-content:flex-end;align-items:center;gap:6px}'
        + '.fs-ctr{position:relative;display:inline-grid;place-items:center;width:26px;height:24px;border-radius:5px;color:var(--mbu-text-weak);cursor:pointer;font-weight:400}'
        + '.fs-ctr svg{width:16px;height:16px;display:block}'
        + '.fs-ctr:hover{color:var(--mbu-text)}'
        + '.fs-ctr.fs-on{color:var(--mbu-accent-text);background:var(--mbu-accent-soft);outline:1px solid var(--mbu-accent)}'
        + '.fs-ctr b{position:absolute;right:-4px;top:-4px;min-width:14px;height:14px;padding:0 3px;box-sizing:border-box;border-radius:7px;background:var(--mbu-accent,#7b4fa0);color:var(--mbu-text-on-accent,#fff);font:700 9px/14px var(--mbu-font);text-align:center}'
        + '.fs-ctr b:empty{display:none}'
        + '.fs-launch .fs-lctrs{position:absolute;right:100%;top:50%;transform:translateY(-50%);display:flex;gap:3px;margin-right:4px;pointer-events:none}.fs-launch .fs-lctrs>*{pointer-events:auto}'
        + ':root[data-mbu-flow=row] .fs-launch .fs-lctrs,.fs-launch .fs-lctrs.fs-lv{right:auto;left:50%;top:auto;bottom:100%;transform:translateX(-50%);flex-direction:column-reverse;margin:0 0 4px}'
        + '.fs-launch .fs-lctrs .fs-ctr:hover{color:var(--mbu-text)}'
        // loading, outside the dock (the dock draws its own from the same attributes): the dots, then the count so far
        + '.fs-launch .fs-ldots{display:none;position:absolute;top:0;right:-6px;gap:3px;pointer-events:none}.fs-launch:not([data-mbu-docked])[data-mbu-busy][data-mb-corner-status="···"] .fs-ldots{display:flex}'
        + '.fs-ldots i{width:5px;height:5px;border-radius:50%;background:var(--mbu-accent,#e05aa5);animation:fs-ldot 1.2s ease-in-out infinite}.fs-ldots i:nth-child(2){animation-delay:.2s}.fs-ldots i:nth-child(3){animation-delay:.4s}@keyframes fs-ldot{0%,80%,100%{opacity:.25}40%{opacity:1}}'
        + '.fs-launch:not([data-mbu-docked])[data-mbu-busy]:not([data-mb-corner-status="···"])::after{content:attr(data-mb-corner-status);position:absolute;top:-4px;right:-6px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:var(--mbu-accent,#7b4fa0);color:var(--mbu-text-on-accent,#fff);font:700 10px/18px system-ui,sans-serif;text-align:center;animation:fs-pulse 1.1s ease-in-out infinite}'
        + '@media (prefers-reduced-motion:reduce){.fs-ldots i,.fs-launch::after{animation:none!important}}'
        + '.fs-addmenu{font-family:var(--mbu-font);max-height:70vh;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}'
        + '.fs-addmenu .fs-am-t{font-weight:700;margin:0 0 6px}'
        + '.fs-addmenu label{display:flex;align-items:center;gap:7px;padding:4px 2px;cursor:pointer;white-space:nowrap}'
        + '.fs-addmenu label:hover{color:var(--mbu-accent,#7b4fa0)}'
        + '.fs-addmenu label svg{width:15px;height:15px;flex-shrink:0;color:var(--mbu-text-weak)}'
        + '.fs-addmenu label i{font-style:normal;color:var(--mbu-text-weak);margin-left:auto;padding-left:10px;font-size:11px}'
        + '.fs-addmenu .fs-am-b{display:flex;justify-content:flex-end;gap:6px;margin-top:8px}'
        + '.fs-addmenu .fs-am-b button{font:inherit;padding:3px 10px;border-radius:5px;border:1px solid var(--mbu-border);background:transparent;color:var(--mbu-text);cursor:pointer}'
        + '.fs-addmenu .fs-am-b button.fs-am-go{font-weight:700;border-color:var(--mbu-accent,#7b4fa0);color:var(--mbu-accent,#7b4fa0)}'
        + ':root[data-fs-max] :is(#mbu-dock,#mbu-dock-shelf,[data-mbu-docked],.mbu-dock-win,[data-mb-corner]){visibility:hidden!important;pointer-events:none!important}'
        + '.fs-emc{box-sizing:border-box;color:var(--fs-muted);font-size:11px;width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0;line-height:1.45;padding-top:1px}'
        + '.fs-emc.fs-wide{width:150px}'
        // #908: in a group card the columns share the width, so they never overlap and the name keeps its room
        + '.fs-emcard .fs-emc{flex:1 1 110px;min-width:48px;width:auto}'
        + '.fs-emcard .fs-emc.fs-wide{flex-basis:150px}'
        + '.fs-alias-sub{display:block;font-size:11px;color:var(--mbu-text-weak);font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fs-alias-sub i{font-style:normal;color:var(--mbu-ok)}.fs-alias-sub.fs-alias-near i{color:var(--mbu-warn)}'   // #1007
        + '.fs-emcard .fs-grow .fs-t{flex:2 1 180px;min-width:120px}.fs-emcard .fs-emh .fs-emh-n{flex:2 1 180px;min-width:120px;box-sizing:content-box}'
        + '.fs-emh{display:flex;gap:8px;padding:4px 13px 0;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:var(--mbu-text-weak)}'
        + '.fs-emh .fs-emc{color:inherit;font-size:inherit}'
        + '.fs-emh .fs-emh-n{flex:1;min-width:0;padding-left:24px}'
        + '.fs-emh .fs-emh-a{visibility:hidden;opacity:0}'
        // the name column keeps its width: seven release columns squeezed it to nothing, and the card scrolls instead
        + '#fs-em-body .fs-groups>.fs-colbody{overflow-x:auto}#fs-em-body .fs-gcard{min-width:max-content}#fs-em-body .fs-grow .fs-t{min-width:180px}#fs-em-body .fs-emh .fs-emh-n{min-width:180px;box-sizing:content-box}'
        + '.fs-grow .fs-dis{color:var(--fs-muted);font-size:11px;margin-left:4px}'
        + '#fs-em-cons .fs-sig{flex-wrap:wrap;justify-content:center}'
        + '#fs-em-cons .fs-sig span{width:auto;min-width:48px}'
        + '#fs-em-cons .fs-strat.fs-strat-unset{border-color:var(--mbu-warn);color:var(--mbu-text-dim)}'
        + '#fs-em-cons .fs-strat{font-size:11px;padding:2px 4px;border:1px solid var(--fs-border);border-radius:5px;background:var(--fs-bg);color:var(--fs-text)}'
        + '#fs-em-cons .fs-colbody{scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}'
        + '#fs-em-cons .fs-newgroup.fs-dragover{outline:2px dashed var(--fs-purple);outline-offset:-3px}'
        + '#fs-em-cons .fs-colbody.fs-dragover{background:color-mix(in srgb, var(--fs-purple) 5%, transparent)}'
        + '.fs-scope{color:var(--fs-muted);font-size:12px}'
        + '.fs-busy{color:var(--mbu-accent-deep-text);font-size:12px;font-weight:600;animation:fs-pulse 1.1s ease-in-out infinite;white-space:nowrap}'
        + '@keyframes fs-pulse{0%,100%{opacity:1}50%{opacity:.25}}'
        + '.fs-sp{flex:1}'
        + '.fs-cons-x{background:none;border:none;font-size:16px;color:var(--mbu-text-weak);cursor:pointer;padding:2px 8px;border-radius:5px;line-height:1}'
        + '.fs-cons-x:hover{background:rgba(0,0,0,.06);color:var(--fs-text)}'
        + '.fs-cfgbtn,.fs-x{color:var(--fs-muted);cursor:pointer;font-size:15px;padding:2px 6px}'
        + '.fs-cfgbtn:hover,.fs-x:hover{color:var(--fs-text)}'
                + '#fs-rg-editions{flex:1;min-width:0;max-width:420px;margin-left:auto;background:var(--fs-panel);border:1px solid var(--fs-border);color:var(--fs-text);border-radius:var(--mbu-radius);padding:3px 6px;font-size:11.5px}'
        + '.fs-title .fs-ticon{width:18px;height:18px;display:block;flex:none}.fs-ttlg{display:inline-grid}.fs-ttlg>span{grid-area:1/1;visibility:hidden;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}.fs-ttlg>span svg{flex:none}.fs-ttlg>span.fs-on{visibility:visible}'
        + '.fs-addbtn,.fs-grpall{flex:none;width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--fs-border);border-radius:var(--mbu-radius);background:transparent;color:var(--fs-muted);font:700 15px/1 Arial;cursor:pointer;padding:0}.fs-addbtn:hover,.fs-grpall:hover{color:var(--fs-text);background:var(--mbu-bg-hover)}'
        + '.fs-addin{display:none;flex:1;min-width:0;background:var(--fs-panel);border:1px solid var(--fs-border);color:var(--fs-text);border-radius:var(--mbu-radius);padding:4px 8px;font:400 12px Arial;letter-spacing:0;text-transform:none}'
        + '.fs-colhdr.fs-adding>*{display:none !important}.fs-colhdr.fs-adding>.fs-addin{display:block !important}'
        + '.fs-colhdr .fs-legend,.fs-colhdr .fs-split,.fs-colhdr .fs-clearbtn{text-transform:none;letter-spacing:0;font-weight:400}'
        + '#fs-rg-editions:disabled{opacity:.7;font-style:italic;cursor:default}'
                + '.fs-btn{border:1px solid var(--fs-border);background:var(--fs-panel2);color:var(--fs-text);border-radius:var(--mbu-radius);padding:5px 10px;font-size:12px;cursor:pointer}'
        // Match and its caret are one split button: shared edge, a thin divider between the halves
        + '.fs-split{display:inline-flex;align-items:stretch}.fs-split>.fs-btn{margin:0!important}'
        + '.fs-split>.fs-btn:first-child{border-top-right-radius:0!important;border-bottom-right-radius:0!important}'
        + '.fs-split>.fs-btn:last-child{border-top-left-radius:0!important;border-bottom-left-radius:0!important;border-left:1px solid rgba(255,255,255,.35)!important;padding-left:10px;padding-right:10px}'
        + '.fs-btn.fs-primary{background:linear-gradient(180deg,var(--fs-purple),var(--fs-purple-d));border-color:var(--fs-purple-d);color:var(--mbu-text-on-accent);font-weight:600}'
        + '.fs-btn:disabled{opacity:.5;cursor:default}'
        + '.fs-netbanner{display:inline-flex;align-items:center;box-sizing:border-box;height:18px;padding:0 8px;border-radius:4px;font-size:11px;line-height:1;font-weight:600;white-space:nowrap;cursor:pointer;background:rgba(168,112,42,.14);color:var(--mbu-warn);border:1px solid rgba(168,112,42,.4)}'
        + '.fs-netbanner.fs-netbanner-err{background:rgba(200,56,79,.12);color:var(--fs-red);border-color:rgba(200,56,79,.45)}'
        + '.fs-legend{display:flex;gap:10px;color:var(--fs-muted);font-size:11px;align-items:center}'
        + '.fs-body{display:flex;flex:1;min-height:0;position:relative}'
        + '.fs-col{display:flex;flex-direction:column;min-width:0;min-height:0}'
        + '.fs-pool{width:360px;border-right:1px solid var(--fs-border);background:var(--fs-bg)}'
        + '.fs-body.fs-poolhidden .fs-pool{display:none}'
        + '.fs-poolrail{display:none;flex-direction:column;align-items:center;gap:10px;width:28px;flex-shrink:0;padding:10px 0;cursor:pointer;border-right:1px solid var(--fs-border);background:var(--fs-panel2);color:var(--fs-muted)}'
        + '.fs-body.fs-poolhidden .fs-poolrail{display:flex}'
        // #908: hovering the folded pool's rail shows the pool over the groups until the pointer leaves it
        + '.fs-body.fs-poolhidden.fs-peek .fs-pool{display:flex;position:absolute;top:0;bottom:0;left:28px;z-index:5;box-shadow:4px 0 16px rgba(0,0,0,.18)}'
        + '.fs-poolrail:hover{background:rgba(109,63,240,.06);color:var(--mbu-accent-text)}'
        + '.fs-railarrow{font-size:14px;line-height:1}'
        + '.fs-raillabel{writing-mode:vertical-rl;font-size:10px;font-weight:700;letter-spacing:.12em}'
        + '.fs-pooltog{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:2px 5px;border-radius:3px;cursor:pointer;color:var(--mbu-info);font-size:12px;line-height:1;flex-shrink:0}'
        + '.fs-pooltog:hover{background:rgba(0,0,0,.05);color:var(--fs-muted)}'
        + '.fs-groups{flex:1;background:var(--fs-panel)}'
        // a phone: the pool sits above the groups and folds to a one-line bar; the groups scroll sideways
        + '@media (max-width:700px){.fs-body{flex-direction:column}.fs-pool{width:auto;flex:0 1 auto;max-height:60%;min-height:0;border-right:0;border-bottom:1px solid var(--fs-border)}'
        + '.fs-colhdr{flex-wrap:wrap;row-gap:6px}.fs-poolfilter{max-width:none;flex:1 1 90px}.fs-poolsort{flex-wrap:wrap}'
        + '.fs-poolrail{flex-direction:row;width:auto;padding:6px 12px;border-right:0;border-bottom:1px solid var(--fs-border)}.fs-raillabel{writing-mode:horizontal-tb}.fs-railarrow{transform:rotate(90deg)}'
        + '.fs-body.fs-poolhidden.fs-peek .fs-pool{display:none}.fs-groups{flex:1 1 0;min-height:30%}#fs-groups-body,#fs-em-body .fs-groups>.fs-colbody{overflow-x:auto}.fs-gcard{min-width:max-content}.fs-grow .fs-t,.fs-emh .fs-emh-n{min-width:130px}.fs-ghdr-grid{display:flex}.fs-ghdr-grid .fs-sig{flex:1}}'
        + '.fs-colhdr{display:flex;align-items:center;gap:8px;padding:9px 14px;border-bottom:1px solid var(--fs-border);font-weight:700;font-size:12px;letter-spacing:.3px;color:var(--fs-muted);text-transform:uppercase;background:var(--fs-panel2)}'
        + '.fs-cnt{background:var(--fs-panel);border:1px solid var(--fs-border);border-radius:var(--mbu-radius-lg);padding:1px 7px;color:var(--fs-text);font-weight:600}'
        + '.fs-hint{text-transform:none;font-weight:400;color:var(--fs-muted)}'
        + '.fs-poolfilter{flex:1;min-width:0;max-width:210px;box-sizing:border-box;background:var(--fs-panel);border:1px solid var(--fs-border);color:var(--fs-text);border-radius:var(--mbu-radius);padding:3px 8px;font:400 11.5px -apple-system,Segoe UI,Arial,sans-serif;text-transform:none;letter-spacing:0}'
        + '.fs-poolfilter:focus{outline:none;border-color:var(--fs-purple)}'
        + '.fs-poolsort .fs-addpage{margin-left:auto}.fs-pool:has(.fs-addpage-e) .fs-poolsort .fs-addpage{display:none}.fs-addpage-w{margin:12px 0 8px}.fs-addpage-e{min-height:30px;padding:0 14px;font-weight:600}'
        + '.fs-poolsort{display:flex;align-items:center;gap:8px;padding:6px 14px;border-bottom:1px solid var(--fs-border);background:var(--fs-panel2);color:var(--fs-muted);font-size:11.5px}'
        + '.fs-seg{display:inline-flex;border:1px solid var(--fs-border);border-radius:var(--mbu-radius);overflow:hidden}'
        + '.fs-seg button{border:0;border-left:1px solid var(--fs-border);background:var(--fs-panel);color:var(--fs-text);padding:4px 11px;font:400 12px -apple-system,Segoe UI,Arial,sans-serif;cursor:pointer}'
        + '.fs-seg button:first-child{border-left:0}'
        + '.fs-seg button:hover{background:var(--fs-panel2)}'
        + '.fs-seg button.fs-on{background:var(--fs-purple);color:var(--mbu-text-on-accent)}'
        + '.fs-pcard.fs-run0{border-left:3px solid var(--fs-purple);background:color-mix(in srgb,var(--fs-purple) 8%,var(--fs-panel))}'
        + '.fs-pcard.fs-run1{border-left:3px solid var(--fs-green);background:color-mix(in srgb,var(--fs-green) 8%,var(--fs-panel))}'
        + '.fs-cnt.fs-cnt-filtered{color:var(--mbu-accent-deep-text);border-color:var(--fs-purple)}'
        // #529 follow-up (majkinetor, screenshot): "I can't see individual
        // recordings here (have to zoom out)" — classic flexbox trap: a flex
        // item's default min-height:auto refuses to shrink below its natural
        // content height, so with many groups this box grew past .fs-cons's
        // own fixed height instead of scrolling — the overflow got clipped by
        // .fs-cons's overflow:hidden rather than showing a scrollbar in here.
        + '.fs-colbody{flex:1;min-height:0;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:7px}'
        + '.fs-empty{color:var(--fs-muted);font-size:12px;padding:14px;text-align:center}'
        + '.fs-pcard{background:var(--fs-panel);border:1px solid var(--fs-border);border-radius:7px;padding:7px 9px;display:flex;align-items:center;gap:8px;cursor:grab;flex-shrink:0}'
        + '.fs-pcard.fs-selected{border-color:var(--fs-purple)}'
        + '.fs-grip{color:var(--mbu-text-weak);font-size:12px;letter-spacing:-1px}'
        + '.fs-info{flex:1;min-width:0}'
        + '.fs-t{font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        // #529 follow-up (majkinetor, screenshot): "you can see merged item no
        // link" — the <a> was always there and functional (verified: real href,
        // pointer-events:auto even after a merge), but color:inherit +
        // text-decoration:none until hover made every link visually identical
        // to plain text at rest, so it genuinely read as "no link" on sight.
        + '.fs-t a{color:var(--mbu-accent-text);text-decoration:underline;text-decoration-color:rgba(109,63,240,.4)}'
        + '.fs-t a:hover{color:var(--mbu-accent-text);text-decoration-color:var(--fs-purple)}'
        + '.fs-artist{font-weight:400;color:var(--fs-muted);font-size:11.5px}.fs-dis{font-weight:400;color:var(--fs-muted)}'
        + '.fs-artist a{color:var(--fs-muted);text-decoration:underline;text-decoration-color:rgba(154,155,176,.35)}'
        + '.fs-artist a:hover{text-decoration-color:var(--fs-text);color:var(--fs-text)}'
        + '.fs-m{color:var(--fs-muted);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}'
        + '.fs-ids{display:flex;gap:5px;margin-top:2px}'
        + '.fs-idtag{font-size:9.5px;color:var(--fs-muted);font-family:ui-monospace,Consolas,monospace;background:rgba(0,0,0,.05);padding:1px 5px;border-radius:3px}'
        // Presence dots: does this recording have an ISRC / an AcoustID. The
        // legend that used to explain them is gone (#529: "I don't see how it is
        // used"), so the dots carry their own meaning — each keeps a distinct
        // colour and a tooltip that names the identifier and says present/absent.
        + '.fs-badges{display:flex;gap:3px;flex-shrink:0}'
        + '.fs-b{width:6px;height:6px;border-radius:50%;background:var(--mbu-bg-sunken)}'
        + '.fs-b-isrc.fs-b-on{background:var(--fs-green)} .fs-b-acid.fs-b-on{background:var(--fs-blue)}'
        + '.fs-b-unknown{background:transparent;box-shadow:inset 0 0 0 1px #ccccd8}'
        + '.fs-b-unconfirmed{background:var(--mbu-info-bg);box-shadow:inset 0 0 0 1px #b9b9c8}'
        + '.fs-rm{color:var(--fs-muted);cursor:pointer;font-size:13px;padding:2px 4px;flex-shrink:0}'
        + '.fs-rm:hover{color:var(--fs-red)}'
        // flex-shrink:0 is the actual fix for the missing-rows bug: .fs-gcard
        // has overflow:hidden, and per spec that makes its automatic min-height
        // resolve to 0 instead of content-based — so without flex-shrink:0,
        // flexbox happily squashed every card to fit .fs-colbody's available
        // space (clipping the rows inside via that same overflow:hidden)
        // instead of letting .fs-colbody's own overflow-y:auto scroll.
        + '.fs-gcard{background:var(--fs-panel);border:1px solid var(--fs-border);border-left:3px solid var(--fs-green);border-radius:7px;overflow:hidden;flex-shrink:0}'
        + '.fs-gcard-med{border-left-color:var(--fs-amber)}'
        + '.fs-gcard-manual{border-left-color:var(--fs-blue);border-left-style:dashed}'
        + '.fs-gcard.fs-active{outline:2px solid var(--fs-purple);outline-offset:-1px}'
        + '.fs-ghdr{position:relative;display:flex;align-items:center;gap:8px;padding:7px 10px;background:rgba(0,0,0,.025);border-bottom:1px solid var(--fs-border);cursor:pointer}'   // relative: anchors the #619 length badge
        // Collapse/expand toggles. Full-size glyph AND a generous hit area (#419,
        // #467, #529 — third recurrence of the same rule). ▶/▼ are the full-size
        // triangles; ▸/▾ are Unicode's *small* ones and read as shrunken however
        // much padding is wrapped around them.
        // Full-size glyph, but LIGHT: a solid 14px triangle in the muted text
        // colour reads as heavy as the titles it sits next to (#529 — "too dark
        // and intrusive"). Size is the accessibility requirement, weight is not,
        // so the contrast lives in the hover instead of the resting state.
        + '.fs-ctog,.fs-exp{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:2px 5px;border-radius:3px;cursor:pointer;color:var(--mbu-info);font-size:14px;line-height:1;flex-shrink:0;transition:color .12s,background .12s}'
        + '.fs-ctog:hover,.fs-exp:hover{background:rgba(0,0,0,.05);color:var(--fs-muted)}'
        + '.fs-exp-on,.fs-gcard-collapsed .fs-ctog{color:var(--mbu-text-weak)}'
        + '.fs-gcard-collapsed .fs-ghdr{border-bottom:none}'
        + '.fs-cnt{font-size:10.5px;color:var(--fs-muted);white-space:nowrap}'
        // The release table must scroll INSIDE the card — it has far more columns
        // than the card is wide, and letting it stretch would blow out the layout.
        + '.fs-reltbl{overflow-x:auto;margin:0 0 6px 30px;border:1px solid var(--fs-border);border-radius:4px;background:var(--mbu-bg);scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}'
        + '.fs-reltbl::-webkit-scrollbar{height:7px}'
        + '.fs-reltbl::-webkit-scrollbar-track{background:transparent}'
        + '.fs-reltbl::-webkit-scrollbar-thumb{background:var(--mbu-bg-sunken);border-radius:4px}'
        + '.fs-reltbl:hover::-webkit-scrollbar-thumb{background:var(--mbu-bg-sunken)}'
        + '.fs-reltbl table{border-collapse:collapse;font-size:10.5px;width:100%;table-layout:fixed;min-width:720px}'
        + '.fs-reltbl col.c-num{width:3.5%} .fs-reltbl col.c-title{width:14%} .fs-reltbl col.c-len{width:4.5%}'
        + '.fs-reltbl col.c-tart{width:11%} .fs-reltbl col.c-rel{width:17%} .fs-reltbl col.c-rart{width:10.5%}'
        + '.fs-reltbl col.c-rgt{width:13%} .fs-reltbl col.c-cd{width:8.5%} .fs-reltbl col.c-label{width:10.5%} .fs-reltbl col.c-cat{width:7%}'
        // The id-less :not() pair outranks a host page's table rules (Event Horizon's .hdt / sticky .ed-t headers)
        + '.fs-reltbl:not(#fs-0):not(#fs-1) :is(th,td){position:static;text-align:left;vertical-align:middle;letter-spacing:normal;text-transform:none;font-size:inherit;line-height:1.45;color:var(--fs-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:table-cell;min-width:0;width:auto}'
        + '.fs-reltbl:not(#fs-0):not(#fs-1) th{font-weight:600!important;color:var(--fs-muted)!important;padding:4px 7px;border:0;border-bottom:1px solid var(--fs-border);background:var(--mbu-bg-sunken)}'
        + '.fs-reltbl:not(#fs-0):not(#fs-1) td{padding:3px 7px;border:0;border-bottom:1px solid var(--fs-border);background:none}'
        + '.fs-reltbl:not(#fs-0):not(#fs-1) tr:last-child td{border-bottom:none}'
        + '.fs-reltbl:not(#fs-0):not(#fs-1) tr.fs-relband td{font-weight:600;background:var(--mbu-bg-sunken);color:var(--fs-text)}'
        + '.fs-relload,.fs-relerr,.fs-relempty{padding:6px 9px;font-size:10.5px;color:var(--fs-muted)}'
        + '.fs-relerr{color:var(--fs-red)}'
        + '.fs-gt{font-weight:700;font-size:12.5px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        + '.fs-ghdr-grid{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px}'
        + '.fs-ghl{display:flex;align-items:center;gap:8px;min-width:200px}'   // a narrow card: the title keeps some room, the chips wrap instead
        + '.fs-ghr{display:flex;align-items:center;gap:8px;justify-self:end;min-width:max-content}'   // the buttons never shrink under the chips
        + '.fs-gnum{width:20px;flex-shrink:0;text-align:right;font-weight:800;font-size:12px;color:var(--fs-muted);cursor:help}'
        + '.fs-sig span{box-sizing:border-box;min-width:64px;text-align:center}'   // a long label (Country/Date) widens its chip, never spills out of it
        + '.fs-tier-strict{border-left-color:var(--mbu-ok);background:rgba(28,155,99,.045)}'
        + '.fs-tier-normal{border-left-color:var(--mbu-info);background:rgba(47,127,191,.045)}'
        + '.fs-tier-loose{border-left-color:var(--mbu-warn);background:rgba(168,112,42,.05)}'
        + '.fs-tier-manual{border-left-color:var(--mbu-border);background:rgba(154,154,171,.05)}'
        + '.fs-gcard.fs-dragover{outline:2px dashed var(--fs-purple);outline-offset:-3px}'
        + '.fs-gt a{color:var(--mbu-accent-text);text-decoration:underline;text-decoration-color:rgba(109,63,240,.4)}'
        + '.fs-gt a:hover{color:var(--mbu-accent-text);text-decoration-color:var(--fs-purple)}'
        + '.fs-conf{font-size:10px;padding:1px 6px;border-radius:8px;font-weight:700;letter-spacing:.2px}'
        + '.fs-conf-high{background:rgba(28,155,99,.12);color:var(--fs-green)}'
        + '.fs-conf-med{background:rgba(168,112,42,.13);color:var(--fs-amber)}'
        + '.fs-conf-manual{background:rgba(47,127,191,.13);color:var(--fs-blue)}'
        + '.fs-sig{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:3px}'
        // A matched signal has to READ as lit (#529: "chips are still not
        // highlighted, although it says HIGH"). The .hit class was applied all
        // along, but green-text-on-white against grey-text-on-white is nearly
        // invisible at 9.5px — so matched chips now carry a filled tint, a solid
        // border and bold text, and unmatched ones are deliberately faded back.
        // #564 (majkinetor): "Fusion chips all look the same on dark theme (i
        // can't see for example if isrc is matched or not)". The old pair was a
        // fixed rgba(28,155,99,.16) tint against a light panel plus opacity:.55
        // on the miss — on a dark background that tint is nearly the panel
        // colour, and dimming an already-dim chip leaves two faint outlines that
        // differ only in hue at 9.5px. So the difference is structural now: a hit
        // is FILLED with a tint mixed from the theme's own green and its text is
        // pulled most of the way to the foreground colour; a miss carries no fill
        // at all and stays a bare outline. A first attempt at 22% fill was still
        // too quiet to read at 9.5px on dark — the screenshots showed two nearly
        // identical outlines — so the fill is 42% and the text near-white.
        + '.fs-sig span{font-size:9.5px;line-height:normal;white-space:nowrap;padding:1px 5px;border-radius:4px;background:transparent;border:1px solid var(--mbu-border);color:var(--mbu-text-weak);font-weight:500}'
        + '.fs-sig span.warn{background:color-mix(in srgb, var(--mbu-warn) 22%, transparent);border-color:var(--mbu-warn);color:var(--mbu-warn);font-weight:700}'   // #619 lengths past the tolerance
        // #619 follow-up (majkinetor): "Highlighted length is not aligned vertically with
        // normal length". The tint was a centred 44px box, so its digits sat several px right
        // of the plain lengths above and below. The tint now reaches 4px LEFT into the gap
        // instead (margin -4 / padding +4 / width +4): same 44px footprint, digits start
        // exactly where the unhighlighted ones do.
        + '.fs-grow .fs-len.fs-len-off{color:var(--mbu-warn);font-weight:700;background:color-mix(in srgb, var(--mbu-warn) 16%, transparent);border-radius:3px;margin-left:-4px;padding-left:4px;width:48px}'
        + '.fs-lenwarn{flex:0 0 auto;margin-left:6px;padding:0 6px;border:1px solid var(--mbu-warn);border-radius:9px;color:var(--mbu-warn);background:color-mix(in srgb, var(--mbu-warn) 14%, transparent);font-size:10.5px;font-weight:700;line-height:1.5;white-space:nowrap;cursor:help}'
        // #619 follow-up: "it should be in len column" — placeLenBadges() lifts it out of
        // the title track and over the rows' length column (left edge = the amber cells').
        + '.fs-setwarn{flex:0 0 auto;margin-left:6px;padding:0 6px;border:1px solid var(--mbu-warn);border-radius:9px;color:var(--mbu-warn);background:color-mix(in srgb, var(--mbu-warn) 14%, transparent);font-size:10.5px;font-weight:700;line-height:1.5;white-space:nowrap;cursor:help}'
        + '.fs-oldest{color:var(--fs-blue);border:1px solid color-mix(in srgb, var(--fs-blue) 45%, transparent);border-radius:3px;padding:0 4px;font-size:9.5px;font-weight:700;text-transform:uppercase;white-space:nowrap}'
        + '.fs-live{background:color-mix(in srgb, var(--fs-red) 12%, transparent);color:var(--fs-red);border:1px solid color-mix(in srgb, var(--fs-red) 40%, transparent);border-radius:3px;padding:0 4px;font-size:9.5px;font-weight:700;text-transform:uppercase;white-space:nowrap}'
        + '.fs-reldis{font-weight:400;color:var(--fs-muted);font-style:italic}'
        + '.fs-reltag{font-style:normal;font-size:8.5px;font-weight:700;text-transform:uppercase;border:1px solid var(--fs-border);border-radius:3px;padding:0 3px;margin-right:3px;vertical-align:1px}'
        + '.fs-place{font-weight:400;color:var(--fs-muted);font-size:11.5px;white-space:nowrap}'
        + '.fs-lenwarn.fs-lenwarn-col{position:absolute;top:50%;transform:translateY(-50%);margin-left:0}'
        + '.fs-sig span.hit{background:color-mix(in srgb, var(--mbu-ok) 42%, transparent);border-color:var(--mbu-ok);color:color-mix(in srgb, var(--mbu-ok) 18%, var(--mbu-text));font-weight:700}'
        + '.fs-sig span.partial{background:color-mix(in srgb, var(--mbu-ok) 16%, transparent);border-style:dashed;border-color:color-mix(in srgb, var(--mbu-ok) 60%, transparent);color:color-mix(in srgb, var(--mbu-ok) 45%, var(--mbu-text))}'
        + '.fs-mergeicon{vertical-align:-2px;margin-right:2px}'
        + '.fs-mbtn{font-size:11px;padding:3px 9px;border-radius:5px;border:1px solid var(--fs-purple-d);background:rgba(109,63,240,.1);color:var(--mbu-accent-deep-text);cursor:pointer;font-weight:600;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;gap:5px}'
        + '.fs-mbtn.fs-done{background:rgba(28,155,99,.12);border-color:var(--fs-green);color:var(--fs-green);cursor:default}'
        + '.fs-mbtn.fs-err{background:rgba(200,56,79,.1);border-color:var(--fs-red);color:var(--fs-red)}'
        // shared-identifier tints (#529) — one colour per distinct value shared
        // by 2+ members of a card, so agreeing rows are obvious at a glance.
        + '.fs-idc0,.fs-idc1,.fs-idc2,.fs-idc3,.fs-idc4,.fs-idc5{border-radius:3px;padding:1px 4px;font-weight:600}'
        + '.fs-idc0{background:rgba(28,155,99,.16);color:var(--mbu-ok) !important}'
        + '.fs-idc1{background:rgba(47,127,191,.16);color:var(--mbu-info) !important}'
        + '.fs-idc2{background:rgba(168,112,42,.18);color:var(--mbu-warn) !important}'
        + '.fs-idc3{background:rgba(109,63,240,.14);color:var(--mbu-accent-text) !important}'
        + '.fs-idc4{background:rgba(200,56,79,.14);color:var(--mbu-error) !important}'
        + '.fs-idc5{background:rgba(20,140,150,.16);color:var(--mbu-info) !important}'
        + '.fs-rec-video{display:inline-flex;vertical-align:-2px;color:var(--mbu-accent-text);margin-left:1px}'
        + '.fs-rec-video svg{display:block}'
        + '.fs-pending{background:rgba(168,112,42,.15);color:var(--mbu-warn);border:1px solid rgba(168,112,42,.4);border-radius:3px;padding:0 4px;font-size:9.5px;font-weight:700;white-space:nowrap}'
        + '.fs-gcard.fs-has-pending{border-left-color:var(--fs-amber) !important;border-left-style:dashed !important}'
        + '.fs-note-btn{cursor:pointer;font-size:12px;padding:1px 6px;border-radius:4px;border:1px solid var(--fs-border);color:var(--fs-muted);background:var(--fs-panel2);flex-shrink:0}'
        + '.fs-acref{cursor:pointer;font-size:13px;line-height:1;padding:2px 7px;border-radius:4px;border:1px solid var(--fs-border);color:var(--fs-muted);background:var(--fs-panel2);flex-shrink:0}'
        + '.fs-acref:hover{color:var(--fs-text);border-color:var(--fs-muted)}'
        + '.fs-acref-busy{cursor:progress;opacity:.55}'
        + '.fs-note-btn:hover{color:var(--fs-text);border-color:var(--fs-muted)}'
        + '.fs-note-btn.fs-has-note{background:rgba(109,63,240,.12);border-color:var(--fs-purple);color:var(--mbu-accent-deep-text);font-weight:700}'
        + '.fs-note-wrap{padding:8px 10px 10px}'
        + '.fs-note-ta{width:100%;box-sizing:border-box;min-height:110px;resize:vertical;font:12px ui-monospace,Consolas,monospace;color:var(--fs-text);background:var(--fs-panel2);border:1px solid var(--fs-border);border-radius:var(--mbu-radius);padding:7px 9px}'
        + '.fs-note-ta:focus{outline:none;border-color:var(--fs-purple)}'
        + '.fs-note-hint{color:var(--fs-muted);font-size:10.5px;margin-top:5px}'
        + '.fs-gcard.fs-editing{border-left-color:var(--fs-purple);border-left-style:solid}'
        + '.fs-note-save,.fs-note-cancel,.fs-note-clear{padding:2px 10px;font-size:11px}'
        + '.fs-note-save{background:linear-gradient(180deg,var(--fs-purple),var(--fs-purple-d));border-color:var(--fs-purple-d);color:var(--mbu-text-on-accent);font-weight:600}'
        + '.fs-kill{cursor:pointer;font-size:13px;padding:2px 4px;opacity:.6}'
        + '.fs-kill:hover{opacity:1}'
        + '.fs-clearboard-btn{padding:2px 8px;font-size:11px;text-transform:none;font-weight:400;letter-spacing:0}'
        + '.fs-grows{padding:4px 6px}'
        + '.fs-grow{display:flex;align-items:flex-start;gap:8px;padding:5px 7px;border-radius:5px}'
        + '.fs-grow:hover{background:rgba(0,0,0,.035)}'
        // no target-row wash: the ★ and the row's position at the top of the card already say which recording is kept (#529).
        + '.fs-star{width:16px;flex-shrink:0;text-align:center;font-size:13px;color:var(--mbu-text-weak);cursor:pointer;opacity:0;transition:opacity .1s}'
        + '.fs-grow:hover .fs-star{opacity:1}'
        + '.fs-star-on{color:var(--fs-amber) !important;opacity:1 !important;cursor:default}'
        + '.fs-star-disabled{cursor:default}'
        // box-sizing matters on these fixed-width flex cells (#529): the
        // shared-identifier tint adds horizontal padding, and under content-box that
        // padding ADDED to the width (96px→104px), so tinted rows sat 8px left of
        // untinted ones — the artist/length columns visibly failed to line up.
        + '.fs-grow .fs-t{flex:1;min-width:0}'
        + '.fs-artistcol{box-sizing:border-box;color:var(--fs-muted);font-size:11px;width:120px;flex-shrink:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        + '.fs-artistcol a{color:var(--fs-muted);text-decoration:underline;text-decoration-color:rgba(154,155,176,.35)}'
        + '.fs-artistcol a:hover{text-decoration-color:var(--fs-text);color:var(--fs-text)}'
        + '.fs-grow .fs-rel{box-sizing:border-box;color:var(--fs-muted);font-size:11px;width:190px;flex-shrink:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        + '.fs-grow .fs-len{box-sizing:border-box;color:var(--fs-muted);font-size:11px;width:44px;flex-shrink:0}'
        + '.fs-grow .fs-isrc{box-sizing:border-box;color:var(--fs-muted);font-size:10px;width:96px;flex-shrink:0;font-family:ui-monospace,Consolas,monospace;display:flex;flex-direction:column;gap:2px;align-items:flex-start}'
        + '.fs-idv{border-radius:3px;padding:1px 4px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:1.45}'
        + 'a.fs-idv,a.fs-idtag{color:inherit;text-decoration:none}a.fs-idv:hover,a.fs-idtag:hover{text-decoration:underline}'
        + '.fs-idnone{padding:1px 0;line-height:1.45}'
        + '.fs-idmore{padding:1px 4px;line-height:1.45;cursor:pointer;color:var(--mbu-info);font-family:system-ui,sans-serif}.fs-idmore:hover{text-decoration:underline}'
        + '.fs-idunk{color:var(--mbu-info);cursor:help;font-weight:700}'
        + '.fs-grow .fs-t,.fs-grow .fs-artistcol,.fs-grow .fs-rel,.fs-grow .fs-len,.fs-grow .fs-star,.fs-grow .fs-acts,.fs-grow .fs-exp{line-height:1.45;padding-top:1px}'
        + '.fs-acts{display:flex;gap:4px;flex-shrink:0;opacity:0;transition:opacity .1s}'
        + '.fs-grow:hover .fs-acts{opacity:1}'
        + '.fs-acts span{color:var(--fs-muted);cursor:pointer;font-size:12px;padding:1px 3px}'
        + '.fs-acts span:hover{color:var(--fs-text)}'
        + '.fs-rm-x:hover{color:var(--fs-red) !important}'
        + '.fs-gerr{margin:0 8px 6px;padding:5px 8px;background:rgba(200,56,79,.09);border:1px solid rgba(200,56,79,.35);border-radius:5px;color:var(--fs-red);font-size:11px}'
        + '.fs-newgroup{border:1px dashed var(--fs-border);border-radius:7px;padding:9px;text-align:center;color:var(--fs-muted);font-size:12px;cursor:pointer}'
        + '.fs-ftr{display:flex;align-items:center;gap:12px;padding:10px 14px;background:var(--fs-panel2);border-top:1px solid var(--fs-border)}'
        + '.fs-idmore{color:var(--fs-muted);font-size:9px}'
        + '.fs-bgtask{font-size:11px;color:var(--fs-muted);white-space:nowrap}'
        + '.fs-bgstop{margin-left:6px;padding:0 4px;border-radius:3px;font-weight:700;color:var(--fs-muted);background:rgba(0,0,0,.06)}'
        + '.fs-bgstop:hover{background:rgba(200,56,79,.15);color:var(--fs-red)}'
                + '.fs-subcnt{font-size:10.5px;font-weight:600;color:var(--fs-muted);text-transform:none;letter-spacing:0;white-space:nowrap}'
        + '.fs-runsum{position:relative;margin:8px 10px 0;border:1px solid rgba(28,155,99,.4);background:rgba(28,155,99,.07);border-radius:var(--mbu-radius);font-size:11.5px}'
        + '.fs-runsum-d>summary{cursor:pointer;padding:7px 26px 7px 10px;font-weight:600;color:var(--mbu-ok);list-style:revert}'
        + '.fs-runlist{margin:0;padding:2px 10px 8px 26px;max-height:220px;overflow:auto}'
        + '.fs-runlist li{padding:1px 0;color:var(--fs-text)}'
        + '.fs-runbad{color:var(--fs-red)}'
        + '.fs-runn{color:var(--fs-muted);font-size:10px}'
        + '.fs-runerr{color:var(--fs-red);font-size:10.5px}'
        + '.fs-runclose{position:absolute;top:5px;right:7px;cursor:pointer;color:var(--fs-muted);font-size:12px;padding:2px 4px}'
        + '.fs-runclose:hover{color:var(--fs-text)}'
        + '.fs-matchmsg{font-size:10.5px;font-weight:600;text-transform:none;letter-spacing:0;white-space:nowrap;padding:2px 8px;border-radius:9px;cursor:help}'
        + '.fs-matchmsg-none{background:rgba(168,112,42,.13);color:var(--mbu-warn)}'
        + '.fs-matchmsg-ok{background:rgba(28,155,99,.13);color:var(--mbu-ok)}'
        + '.fs-cutwrap{display:inline-flex;align-items:center;gap:6px;color:var(--mbu-text);font-size:12px}'
        + '.fs-cutoff{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--mbu-border);border-radius:14px;padding:2px 9px;cursor:pointer;font:12px Arial;background:var(--mbu-bg);color:var(--mbu-text);user-select:none}'
        + '.fs-cutoff-dot{width:12px;height:12px;border-radius:50%;display:inline-block;border:1px solid rgba(0,0,0,.18);flex:none}'
        + '.fs-cutoff-caret{color:var(--mbu-text-weak);font-size:10px}'
        + '.fs-cutoff-menu{position:fixed;z-index:2147483646;background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:7px;box-shadow:0 8px 24px rgba(40,20,80,.22);padding:4px;font:13px Arial}'
        + '.fs-cutoff-menu .mi{display:flex;align-items:center;gap:9px;padding:5px 11px 5px 8px;border-radius:5px;cursor:pointer;white-space:nowrap;color:var(--mbu-text)}'
        + '.fs-cutoff-menu .fs-msep{height:1px;margin:4px 6px;background:var(--mbu-border)}'
        + '.fs-cutoff-menu .mi:hover,.fs-cutoff-menu .mi.sel{background:var(--mbu-bg-hover)}'
        + '.fs-toLog{cursor:pointer} .fs-toLog:hover{text-decoration:underline}'
                + '.fs-detbtn{font-size:12px;line-height:1;color:var(--fs-muted);border:1px solid var(--fs-border);border-radius:4px;padding:3px 6px;cursor:pointer;white-space:nowrap;background:var(--mbu-bg);flex-shrink:0}'
        + '.fs-detbtn:hover{border-color:var(--fs-purple);color:var(--mbu-accent-text)}'
        + '.fs-detbtn-on{background:rgba(109,63,240,.09);border-color:var(--fs-purple);color:var(--mbu-accent-text)}'
        + '.fs-idstat{white-space:nowrap;cursor:help}'
        + '.fs-idstat-none{color:var(--fs-muted)}'
        + '.fs-sum{color:var(--fs-muted);font-size:12px}'
        + '.fs-sum b{color:var(--fs-text)}'
        + '.fs-note{color:var(--fs-muted);font-size:11px}'
        + '.fs-settings{position:fixed;z-index:2147483001;background:var(--mbu-bg);color:var(--mbu-text);border:1px solid var(--mbu-border);border-radius:8px;padding:10px 14px;width:max-content;min-width:300px;max-width:min(460px,calc(100vw - 28px));box-sizing:border-box;box-shadow:0 8px 26px rgba(0,0,0,.25);font:13px -apple-system,Segoe UI,Arial,sans-serif}'
        + '.fs-settings .fs-ver{font-size:11px;color:var(--mbu-text-weak);font-weight:normal}'
        + '.fs-opt{display:block;margin:8px 0;font-size:12px}#fs-settings .mbu-cfg-ver{flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis}'
        + '.fs-opt textarea{width:100%;box-sizing:border-box;margin-top:4px;font-size:12px;font-family:inherit}'
        // log viewer — ported from apollo_editor's #283 window (wider, centred,
        // minimize/restore, badge, per-severity colouring), in Fusion's light palette.
    document.head.appendChild(s);
}

// #529 follow-up: "make recordings names in the cards links that open
// recording MB page" — every place a recording's title is shown.
function recLink(gid, text) {
    return '<a href="' + location.origin + '/recording/' + gid + '" target="_blank" rel="noopener">' + escapeHtml(text) + '</a>';
}
// #764 (chaban-mb): "These recordings are not the same but this is not very obvious due to
// disambiguations not being shown": a recording's disambiguation after its title, as MB shows it
function recDis(rec) {
    return rec.disambiguation ? ' <span class="fs-dis">(' + escapeHtml(rec.disambiguation) + ')</span>' : '';
}
// #789 (phw): a live recording and where it was recorded, read from its relationships
const recordedAt = rec => rec.places && rec.places.length ? 'recorded ' + rec.places.map(p => (p.kind === 'area' ? 'in ' : 'at ') + placeText(p)).join(', ') : '';
// majkinetor: editors merge into the oldest MBID ("Merging into oldest MBID (7,414,857 ← 25,898,187 + …)"),
// so the row with the lowest internal id gets a pill; shown only once every member's id is known
function oldestGidOf(members) {
    if (members.length < 2) return null;
    const ids = members.map(m => _idCache.get(m.gid));
    if (ids.some(id => !id)) return null;
    let k = 0; ids.forEach((id, i) => { if (id < ids[k]) k = i; });
    return { gid: members[k].gid, id: ids[k], ids };
}
function oldestBadge(rec, oldest, what) {
    if (!oldest || oldest.gid !== rec.gid) return '';
    const others = oldest.ids.filter(id => id !== oldest.id).sort((a, b) => a - b).map(n => n.toLocaleString('en-US'));
    return ' <span class="fs-oldest" data-tip="The oldest of these ' + (what || 'recordings') + '\nRow id ' + oldest.id.toLocaleString('en-US') + ' ← ' + others.join(' + ') + '">oldest</span>';
}
function liveBadge(rec) { return rec.live ? '<span class="fs-live" data-tip="Live recording: its performance of the work is marked live">live</span> ' : ''; }
function recPlace(rec) {
    return rec.places && rec.places.length ? ' <span class="fs-place" data-tip="' + escapeHtml(recordedAt(rec)) + '">@ ' + escapeHtml(rec.places.map(p => p.name).join(', ')) + '</span>' : '';
}
const recTip = rec => escapeHtml(rec.title + (rec.disambiguation ? ' (' + rec.disambiguation + ')' : '') + (rec.live ? ' — live' : '') + (recordedAt(rec) ? ' — ' + recordedAt(rec) : ''));
/* #789 (majkinetor): "I remove disamb. on tracks sometimes and put it on album" — so a recording
   without one goes by its release's, but only against a recording whose release is in the same
   release group: albums of different groups are disambiguated for unrelated reasons. */
function memberDis(m, members) {
    if (m.disambiguation) return { text: m.disambiguation, from: 'recording' };
    const rel = m.releases && m.releases[0];
    if (rel && rel.disambiguation && rel.rgGid && members.some(o => o !== m && o.releases && o.releases[0] && o.releases[0].rgGid === rel.rgGid)) return { text: rel.disambiguation, from: 'album', release: rel };
    return { text: '', from: '' };
}
function albumDisHtml(m, members) {
    const d = memberDis(m, members);
    if (d.from !== 'album') return '';
    const tip = "No disambiguation on the recording; this is its release's: " + relTitle(d.release) + ', in the same release group as another recording here';
    return ' <span class="fs-reldis" data-tip="' + escapeHtml(tip) + '">(<span class="fs-reltag">album</span>' + escapeHtml(d.text) + ')</span>';
}
// #789: what a group's members disagree on that says they may be different recordings, strongest first
function settingWarning(members) {
    const live = members.filter(m => m.live === true), studio = members.filter(m => m.live === false);
    if (live.length && studio.length) return { label: 'live + studio', title: 'Live and studio recordings in one group\nThey are never the same recording.\nLive: '
        + live.map(m => m.title + (recordedAt(m) ? ' (' + recordedAt(m) + ')' : '')).join('; ') };
    for (let i = 0; i < members.length; i++) for (let j = i + 1; j < members.length; j++) {
        const c = placeConflict(members[i], members[j]);
        if (c) return { label: uniq(members.flatMap(m => (m.places || []).map(placeText))).length + ' places', title: 'Recorded at different places or on different dates\n' + c + '\n⚠ Check they are the same recording before merging' };
    }
    const dis = members.map(m => memberDis(m, members));
    if (uniq(dis.map(d => d.text)).length > 1) return { label: 'disamb.', title: 'The disambiguations differ\n'
        + members.map((m, i) => '- ' + m.title + ' — ' + (dis[i].from ? dis[i].from + ': ' + dis[i].text : 'none')).join('\n') + '\n⚠ Check they are the same recording before merging' };
    return null;
}
function artistLink(rec) {
    if (!rec.artistCredit) return '';
    return rec.artistGid ? '<a href="' + location.origin + '/artist/' + rec.artistGid + '" target="_blank" rel="noopener">' + escapeHtml(rec.artistCredit) + '</a>' : escapeHtml(rec.artistCredit);
}
// #529 follow-up (majkinetor, with a screenshot of the reference script's
// "Releases (including from other release groups)" column): summarize every
// release a recording appears on, deduped by release id — not just the one
// it happened to be seeded from. Full list is in the tooltip (one per line);
// the visible text stays short so rows don't blow out.
// #789 (majkinetor): a disambiguation is sometimes moved from the tracks to the release, so it shows there too
const relTitle = r => r.title + (r.disambiguation ? ' (' + r.disambiguation + ')' : '');
function releasesSummary(rec) {
    const primary = rec.releases[0];
    const full = rec.allReleases;
    // #529 (majkinetor): "We have 'no release' on some rows although expanding
    // them shows releases" — and the tooltip claimed a load was in progress when
    // nothing was. Browse seeding cannot ask for releases, and the search pass
    // that fills them in does not cover every recording, so an empty list here
    // usually means "never fetched" rather than "on no release". Claiming the
    // latter states a fact we do not have — the same mistake the AcoustID and
    // ISRC displays used to make.
    if (!primary && full == null) return { text: '—', tooltip: 'Release list not loaded for this recording yet — expand it to fetch' };
    const primaryText = primary ? (relTitle(primary) + (primary.trackNumber ? ' · track ' + primary.trackNumber : '')) : '(no release)';
    if (full == null) return { text: primaryText + ' …', tooltip: primaryText + '\n(more releases may exist — not loaded yet)' };
    const seen = new Set(); const lines = [];
    for (const r of full) { const key = r.gid || r.title; if (key && !seen.has(key)) { seen.add(key); lines.push(relTitle(r) + (r.date ? ' (' + r.date + ')' : '')); } }
    if (lines.length <= 1) return { text: primaryText, tooltip: lines[0] || primaryText };
    return { text: primaryText + ' +' + (lines.length - 1) + ' more', tooltip: lines.join('\n') };
}
// #529 follow-up: "Show video marker" — a visible badge, not just a
// behind-the-scenes exclusion rule, so it's obvious before you even try to group one.
// #529 (majkinetor): "use the same image for video recording as Apollo" —
// apollo_editor's #303 VIDEO_MARK, which itself mirrors MB's native recordings-table marker.
const MERGE_MARK = '<svg class="fs-mergeicon" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3v6a5 5 0 0 0 5 5h7"/><path d="M18 3v6a5 5 0 0 1-5 5h-2"/><polyline points="15 11 19 14 15 17"/></svg>';
const VIDEO_MARK = '<span class="fs-rec-video" data-tip="This recording is a video"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg></span>';
// #761 (chaban-mb): "It would be useful to have the AcoustIDs linked to more easily fix the
// linked recordings when erroneous": an AcoustID opens its page on acoustid.org
const acidUrl = id => 'https://acoustid.org/track/' + encodeURIComponent(id);
function videoBadge(rec) { return rec.video === true ? VIDEO_MARK + ' ' : ''; }
function pendingBadge(rec) { return rec.editsPending ? '<span class="fs-pending" data-tip="This recording has open edits in MusicBrainz\nNormally left out of Match and blocked from merging.">⏳ pending</span> ' : ''; }
// #529 follow-up: "we should see isrc and accousticid in the card too" — the
// pool card only showed presence dots; show the actual values (AcoustID
// truncated, it's a 36-char UUID — full value is in the tooltip).
function idsLine(rec) {
    const isrc = (rec.isrcs && rec.isrcs[0]) || null;
    const acid = (rec.acoustids && rec.acoustids[0]) || null;
    if (!isrc && !acid) return '';
    let out = '<div class="fs-ids">';
    if (isrc) out += '<span class="fs-idtag" data-tip="' + escapeHtml((rec.isrcs || []).join(', ')) + '">' + escapeHtml(isrc) + '</span>';
    if (acid) out += '<a class="fs-idtag" href="' + acidUrl(acid) + '" target="_blank" rel="noopener" data-tip="AcoustID ' + escapeHtml(acid) + '\nClick: open it on acoustid.org">' + escapeHtml(acid.slice(0, 8)) + '…</a>';
    return out + '</div>';
}
// A dot per identifier. "not looked up yet" is deliberately a THIRD state, not
// folded into "absent": with acoustids left null (lookup skipped or still
// running) an unlit dot would otherwise claim the recording has no AcoustID
// when nobody ever asked. Same reason isrcsKnown exists on the fetch side.
function presenceDots(rec) {
    const dot = (cls, label, list, known, unconfirmed, why) => {
        const n = list ? list.length : 0;
        // "absent" is only claimed when something authoritative actually said so.
        // An empty list from the SEARCH INDEX is not that: the index lags, so it
        // reports none for recordings MusicBrainz does have (#529).
        const state = !known ? 'unknown' : n ? 'on' : (unconfirmed ? 'unconfirmed' : 'off');
        const title = state === 'unknown' ? label + ' not looked up yet'
            : state === 'on' ? n + ' ' + label + (n > 1 ? 's' : '') + ': ' + list.join(', ')
                : state === 'unconfirmed' ? 'no ' + label + ' found — ' + why
                    : 'no ' + label + ' on this recording';
        return '<span class="fs-b fs-b-' + cls + ' fs-b-' + state + '" data-tip="' + escapeHtml(title) + '"></span>';
    };
    return '<div class="fs-badges">'
        + dot('isrc', 'ISRC', rec.isrcs, rec.isrcsKnown, rec.isrcSource === 'index',
              'this comes from the search index, which lags; not confirmed against the recording itself')
        + dot('acid', 'AcoustID', rec.acoustids, rec.acoustids != null, false, '')
        + '</div>';
}
function poolCardHtml(rec, run) {
    const rs = releasesSummary(rec);
    return '<div class="fs-pcard' + (run == null ? '' : ' fs-run' + run) + '" draggable="true" data-gid="' + rec.gid + '">'
        + '<span class="fs-grip">⠿</span>'
        + '<div class="fs-info"><div class="fs-t" data-tip="' + recTip(rec) + '">' + pendingBadge(rec) + videoBadge(rec) + liveBadge(rec) + recLink(rec.gid, rec.title) + recPlace(rec) + recDis(rec) + (rec.artistCredit ? ' <span class="fs-artist">— ' + artistLink(rec) + '</span>' : '') + '</div>'
        + '<div class="fs-m" data-tip="' + escapeHtml(rs.tooltip) + '">' + escapeHtml(rs.text) + ' · ' + dur(rec.length) + '</div>' + idsLine(rec) + '</div>'
        + presenceDots(rec)
        + '<span class="fs-rm" data-act="pool-remove" data-tip="Remove from the pool">✕</span></div>';
}
// The expanded per-recording release table (#529). Columns follow MB's own
// merge-page table so the two can be read side by side, with a status band
// ("Official" / "Promotion" / …) heading each run exactly as MB does it.
// #529: "add collapse all toggle above (should toggle collapsing on all cards)".
// One button, and what it does next is decided by the majority: if anything is
// still expanded it collapses everything, otherwise it expands everything —
// so a half-collapsed board always has an obvious next move.
// #529: "make pool collapsable itself to the left side". Collapsing hands the
// pool's 360px to the groups column, which is what actually relieves the
// release table's horizontal scrolling. A thin rail stays behind so the pool is
// one click away and its count is still visible — collapsed, not hidden.
// #908: one fold for every board's pool; the setting is shared
function setPoolFold(body, on) {
    if (!body) return;
    body.classList.toggle('fs-poolhidden', !!on);
    const tog = body.querySelector('.fs-pooltog');
    if (tog) tog.dataset.tip = on ? 'Show the pool' : 'Fold the pool away\nThe groups get the full width.';
    if (SETTINGS.poolCollapsed !== !!on) { SETTINGS.poolCollapsed = !!on; saveSettings(); }
}
function setPoolCollapsed(on) {
    const body = document.getElementById('fs-body'); if (!body) return;
    setPoolFold(body, on);
    renderPoolCount();
}
// #908: the fold, the hover peek and the sort of a pool, the same on every board.
// The folded pool opens on hover, for as long as the pointer stays on the rail or the pool;
// a drag out of it keeps it open until the drag ends, since hiding a drag's source cancels the drag.
function wirePool(body, fold) {
    const pool = body.querySelector('.fs-pool'), rail = body.querySelector('.fs-poolrail'), tog = body.querySelector('.fs-pooltog');
    // in a hover peek the fold button pins the pool open instead
    tog.onclick = () => { if (body.classList.contains('fs-peek')) { body.classList.remove('fs-peek'); fold(false); } else fold(true); };
    rail.onclick = () => { body.classList.remove('fs-peek'); fold(false); };
    let peekT = 0;
    const inPeek = el => !!el && (pool.contains(el) || rail.contains(el) || !!el.closest?.('.fs-cutoff-menu, .mbu-tip'));
    rail.addEventListener('mouseenter', () => { clearTimeout(peekT); peekT = setTimeout(() => { if (body.classList.contains('fs-poolhidden')) { body.classList.add('fs-peek'); Log.debug('pool: peek open'); } }, 120); });
    const peekLeave = e => { clearTimeout(peekT); if (e.buttons || inPeek(e.relatedTarget)) return; body.classList.remove('fs-peek'); };
    rail.addEventListener('mouseleave', peekLeave); pool.addEventListener('mouseleave', peekLeave);
    const peekEnd = () => setTimeout(() => { if (!pool.matches(':hover') && !rail.matches(':hover')) body.classList.remove('fs-peek'); }, 0);
    body.addEventListener('drop', peekEnd); body.addEventListener('dragend', peekEnd);
    fold(SETTINGS.poolCollapsed === true);
    body.querySelector('.fs-poolsort .fs-seg').addEventListener('click', e => { const b = e.target.closest('[data-sort]'); if (b) setPoolSort(b.dataset.sort); });
    renderPoolSort();
}
const POOL_SORT_HTML = '<span class="fs-seg"><button type="button" data-sort="added" data-tip="In the order they were added">Added</button><button type="button" data-sort="title" data-tip="By title, so the versions of one song sit together">Title</button><button type="button" data-sort="artist" data-tip="By artist, then title">Artist</button></span>';
// #908: the header's clear-everything button, in both windows
const CLEAR_ALL_BTN = '<button class="fs-cons-x" type="button" data-act="clearall" data-tip="Clear everything\nEvery type’s pool and groups, recordings included"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg></button>';
function clearEverything() {
    if (!confirm('Clear every type’s pool and groups, recordings included?')) return;
    Log.info('Clear everything');
    EM_SEL.clear(); EM_EDITING.clear(); emEdit(() => { EM.types = {}; });
    clearMerged(); clearBoard(); clearPool();
    renderAll();
}
// Only the rail's copy: renderPool owns fs-pool-cnt, including its filtered
// "shown / total" form, and two writers would fight over it.
function renderPoolCount() {
    const b = document.getElementById('fs-rail-cnt'); if (b) b.textContent = String(STATE.poolOrder.length);
}
function allGroupsCollapsed() {
    return STATE.groups.length > 0 && STATE.groups.every(g => STATE.collapsedGroups.has(g.id));
}
function toggleCollapseAll() {
    if (allGroupsCollapsed()) STATE.collapsedGroups.clear();
    else STATE.groups.forEach(g => STATE.collapsedGroups.add(g.id));
    renderGroups();
}
// #529 (majkinetor): "In the header add recursive expand (both cards and
// recordings)". Collapse all only ever touched the cards; opening every release
// table underneath still meant clicking each card's own control. This does
// both, and fetches whatever those rows still need.
function everythingExpanded() {
    return STATE.groups.length > 0
        && STATE.groups.every(g => !STATE.collapsedGroups.has(g.id) && g.memberGids.every(m => STATE.expandedReleases.has(m)));
}
async function toggleExpandAllDeep() {
    resumeBackground('you used Expand all details');
    if (everythingExpanded()) {
        STATE.groups.forEach(g => g.memberGids.forEach(m => STATE.expandedReleases.delete(m)));
        STATE.groups.forEach(g => STATE.collapsedGroups.add(g.id));
        renderGroups(); return;
    }
    STATE.collapsedGroups.clear();
    STATE.groups.forEach(g => g.memberGids.forEach(m => STATE.expandedReleases.add(m)));
    renderGroups();
    const missing = [];
    for (const g of STATE.groups) for (const m of g.memberGids) if (!STATE.releaseDetails.has(m) && !missing.includes(m)) missing.push(m);
    if (!missing.length) return;
    Log.info('Expand all details: loading release tables for ' + missing.length + ' recording(s)');
    let done = 0;
    const epoch = _bgEpoch;
    for (const gid of missing) {
        if (!bgAlive(epoch)) { Log.warn('Stopped loading release tables after ' + done + ' of ' + missing.length); break; }
        setBgTask('Loading recording releases ' + (done + 1) + '/' + missing.length + '…');
        try { storeReleaseDetails(gid, await fetchReleaseDetails(gid)); }
        catch (e) { STATE.releaseDetails.set(gid, null); Log.warn('Release lookup failed for ' + gid + ': ' + e.message); }
        done++;
        renderGroups();
    }
    setBgTask('');
}
function renderDeepBtn() {
    const b = document.getElementById('fs-expandall-deep'); if (!b) return;
    const on = everythingExpanded();
    b.textContent = (on ? '⇱' : '⇲') + ' All details';
    b.dataset.tip = on ? 'Collapse every group and every release table' : "Expand every group, and every recording's release table";
    b.disabled = STATE.groups.length === 0;
}
function renderCollapseAllBtn() {
    const b = document.getElementById('fs-collapseall'); if (!b) return;
    const collapsed = allGroupsCollapsed();
    b.textContent = collapsed ? '▶ Expand all' : '▼ Collapse all';
    b.dataset.tip = collapsed ? 'Expand every group card' : 'Collapse every group card';
    b.disabled = STATE.groups.length === 0;
}
// #529: "add an option to load releases in the background for created groups …
// but should not block from working". Only recordings that are actually IN a
// group are prefetched — that is the set you are about to merge, and it is far
// smaller than the pool. Sequential and gated, so it queues behind (and yields
// to) anything the user does; nothing here calls busyStart.
let _prefetchRunning = false, _prefetchCapWarned = 0;
async function prefetchGroupReleases() {
    if (!SETTINGS.prefetchGroupReleases || _prefetchRunning || _bgStopped) return;
    const wanted = [];
    for (const g of STATE.groups) {
        for (const gid of g.memberGids) {
            if (!STATE.releaseDetails.has(gid) && !wanted.includes(gid)) wanted.push(gid);
        }
    }
    if (!wanted.length) return;
    const cap = SETTINGS.releasePrefetchCap || 200;
    if (wanted.length > cap) {
        // renderGroups calls this on EVERY render, so warn once per board size
        // rather than replaying the same line into the log on every repaint.
        if (_prefetchCapWarned !== wanted.length) {
            _prefetchCapWarned = wanted.length;
            Log.warn('Background release prefetch: ' + wanted.length + ' recording(s) exceeds the cap (' + cap + ') — expand a row to load its releases on demand instead');
        }
        return;
    }
    _prefetchCapWarned = 0;
    _prefetchRunning = true;
    const epoch = _bgEpoch;
    Log.info('Background release prefetch: ' + wanted.length + ' recording(s) in ' + STATE.groups.length + ' group(s)');
    let done = 0;
    try {
        for (const gid of wanted) {
            if (!bgAlive(epoch)) { Log.warn('Release prefetch stopped after ' + done + ' of ' + wanted.length); break; }
            // Groups can be dissolved or merged while this runs — skip anything
            // that has left the board rather than fetching data nobody wants.
            if (!STATE.groups.some(g => g.memberGids.includes(gid))) { done++; continue; }
            if (STATE.releaseDetails.has(gid)) { done++; continue; }
            setBgTask('Loading recording releases ' + (done + 1) + '/' + wanted.length + '…');
            try { storeReleaseDetails(gid, await fetchReleaseDetails(gid)); }
            catch (e) { STATE.releaseDetails.set(gid, null); Log.warn('Release prefetch failed for ' + gid + ': ' + e.message); }
            done++;
            // only repaint if the row is actually open; the rest is cache warming
            if (STATE.expandedReleases.has(gid)) renderGroups();
        }
        Log.info('Background release prefetch: finished ' + done + ' of ' + wanted.length);
    } finally {
        _prefetchRunning = false;
        setBgTask('');
        // a group created while this was running still needs its turn
        if (STATE.groups.some(g => g.memberGids.some(m => !STATE.releaseDetails.has(m)))) setTimeout(prefetchGroupReleases, 0);
    }
}
// #529: "add uncollapse/all details toggle in the card itself" — one control per
// card that opens (or closes) the release table for EVERY recording in it,
// rather than clicking each row's caret in turn. Same all-or-nothing rule as
// the board-level Collapse all: if anything is still closed, open everything.
function groupAllExpanded(group) {
    return group.memberGids.length > 0 && group.memberGids.every(g => STATE.expandedReleases.has(g));
}
async function toggleAllDetails(groupId) {
    const g = findGroup(groupId); if (!g) return;
    resumeBackground('you opened a card’s details');
    if (groupAllExpanded(g)) {
        g.memberGids.forEach(gid => STATE.expandedReleases.delete(gid));
        renderGroups();
        return;
    }
    g.memberGids.forEach(gid => STATE.expandedReleases.add(gid));
    renderGroups();                                   // loading stubs appear at once
    const missing = g.memberGids.filter(gid => !STATE.releaseDetails.has(gid));
    if (!missing.length) return;
    let done = 0;
    const epoch = _bgEpoch;
    for (const gid of missing) {
        if (!bgAlive(epoch)) { Log.warn('Stopped loading release tables after ' + done + ' of ' + missing.length); break; }
        setBgTask('Loading recording releases ' + (done + 1) + '/' + missing.length + '…');
        try { storeReleaseDetails(gid, await fetchReleaseDetails(gid)); }
        catch (e) { STATE.releaseDetails.set(gid, null); Log.warn('Release lookup failed for ' + gid + ': ' + e.message); }
        done++;
        renderGroups();                               // these rows ARE open, so repaint
    }
    setBgTask('');
    Log.info('Loaded release details for ' + done + ' recording(s) in the group');
}
// The expanded table and the row summary were reading different sources: the
// table used the freshly fetched detail, the summary used whatever the seed
// happened to carry. Store in one place and backfill the recording, so a row
// can never say "no release" while its own table lists them (#529).
function storeReleaseDetails(gid, rows) {
    STATE.releaseDetails.set(gid, rows);
    const rec = STATE.recordings.get(gid);
    if (!rec || !rows) return;
    const seen = new Set(); const list = [];
    for (const r of rows) {
        if (!r.gid || seen.has(r.gid)) continue;
        seen.add(r.gid);
        list.push({ gid: r.gid, title: r.title, disambiguation: r.disambiguation || '', rgGid: r.rgGid || null, artist: r.artist || null, trackNumber: r.trackNumber, trackCount: null, date: r.date || null });
    }
    rec.allReleases = list;
    if (!rec.releases || !rec.releases.length) rec.releases = list;
}
function toggleIdList(gid, kind) {
    const key = gid + ':' + kind;
    if (!STATE.expandedIds.delete(key)) STATE.expandedIds.add(key);
    renderGroups();
}
async function toggleReleaseDetails(gid) {
    resumeBackground('you expanded a recording');
    if (STATE.expandedReleases.has(gid)) { STATE.expandedReleases.delete(gid); renderGroups(); return; }
    STATE.expandedReleases.add(gid);
    renderGroups();                                  // show "loading…" straight away
    if (STATE.releaseDetails.has(gid)) return;       // cached (including a cached failure)
    const rec = STATE.recordings.get(gid);
    Log.info('Fetching full release details for ' + (rec ? describeRecordingForLog(rec) : gid));
    busyStart();
    try {
        const rows = await fetchReleaseDetails(gid);
        storeReleaseDetails(gid, rows);
        Log.info(rows ? 'Release details: ' + rows.length + ' release(s) for ' + (rec ? rec.title : gid) : 'Release details lookup failed for ' + gid);
    } catch (e) {
        STATE.releaseDetails.set(gid, null);
        Log.error('Release details lookup error: ' + e.message);
    } finally { busyEnd(); renderGroups(); }
}
function releaseTableHtml(rec) {
    const rows = STATE.releaseDetails.get(rec.gid);
    if (rows === undefined) return '<div class="fs-reltbl fs-relload">loading releases…</div>';
    if (rows === null) return '<div class="fs-reltbl fs-relerr">could not load releases for this recording</div>';
    if (!rows.length) return '<div class="fs-reltbl fs-relempty">this recording is not on any release</div>';
    const cell = v => escapeHtml(v == null || v === '' ? '—' : String(v));
    const td = (v, extra) => { const t = v == null || v === '' ? '—' : String(v);
        return '<td data-tip="' + escapeHtml(t) + '"' + (extra || '') + '>' + escapeHtml(t) + '</td>'; };
    let out = '<div class="fs-reltbl"><table>'
        + '<colgroup><col class="c-num"><col class="c-title"><col class="c-len"><col class="c-tart"><col class="c-rel">'
        + '<col class="c-rart"><col class="c-rgt"><col class="c-cd"><col class="c-label"><col class="c-cat"></colgroup>'
        + '<thead><tr>'
        + '<th>#</th><th>Title</th><th>Length</th><th>Track artist</th><th>Release title</th>'
        + '<th>Release artist</th><th>Release group type</th><th>Country/Date</th><th>Label</th><th>Catalog#</th>'
        + '</tr></thead><tbody>';
    let band = undefined;
    for (const r of rows) {
        if (r.status !== band) {
            band = r.status;
            out += '<tr class="fs-relband"><td colspan="10">' + escapeHtml(band || 'No status') + '</td></tr>';
        }
        const num = (r.discNumber ? r.discNumber + '.' : '') + (r.trackNumber == null ? '—' : r.trackNumber);
        const cd = [r.country, r.date].filter(Boolean).join(' ') || '—';
        out += '<tr>'
            + '<td>' + escapeHtml(num) + '</td>'
            + td(r.trackTitle)
            + '<td>' + (r.trackLength ? dur(r.trackLength) : '—') + '</td>'
            + td(r.trackArtist)
            + '<td data-tip="' + escapeHtml(relTitle(r)) + '"><a href="/release/' + r.gid + '" target="_blank" rel="noopener">' + cell(r.title) + '</a>' + (r.disambiguation ? ' <span class="fs-dis">(' + escapeHtml(r.disambiguation) + ')</span>' : '') + '</td>'
            + td(r.artist)
            + td([r.rgType, r.format].filter(Boolean).join(' · '))
            + '<td>' + escapeHtml(cd) + '</td>'
            + td(r.label)
            + td(r.catalog)
            + '</tr>';
    }
    return out + '</tbody></table></div>';
}
// embed (#790): the card in Mission Control's slot. MC's Execute merges and its tick takes the group in or
// out, so the board's own actions go (Merge, delete, collapse, return to pool, drag); Open in Fusion comes in.
function groupCardHtml(group, embed) {
    const members = group.memberGids.map(g => STATE.recordings.get(g)).filter(Boolean);
    // #529 follow-up: "remove radios, make hover action that one is merge
    // target. It should also go to the top of the card" — the target member
    // sorts first, an always-visible star marks it, and a hover-only star on
    // the other rows sets a new target.
    const ordered = members.slice().sort((a, b) => (a.gid === group.target ? -1 : 0) - (b.gid === group.target ? -1 : 0));
    const confClass = group.confidence === 'high' ? 'high' : group.confidence === 'medium' ? 'med' : 'manual';
    // #619 (chaban-mb): a group held together by AcoustID/title/artist can still have lengths
    // well past the tolerance (4:53 vs 4:38) — the card was all green and only a faded Length
    // chip said so. Flag it: amber Length chip, a "⚠ Ns" badge by the title, the off rows'
    // length cells, and the card tooltip. Grouping itself is unchanged (the gross-length guard
    // still decides that); this is the warning MBS-10966 asks for at merge time.
    const lenTol = SETTINGS.lengthToleranceMs != null ? SETTINGS.lengthToleranceMs : 5000;
    const lenSpread = lengthSpread(members);
    const lenOff = lenSpread != null && lenSpread > lenTol;
    const lenRefRec = members.find(m => m.gid === group.target && typeof m.length === 'number' && m.length > 0) || null;
    const lenOffBy = m => (lenRefRec && m !== lenRefRec && typeof m.length === 'number' && m.length > 0 && Math.abs(m.length - lenRefRec.length) > lenTol) ? m.length - lenRefRec.length : null;
    const secs = ms => Math.round(Math.abs(ms) / 1000);
    const setWarn = settingWarning(members);   // #789
    const lenWarnTitle = lenOff ? lengthDiffLabel(members) + ' ' + secs(lenSpread) + 's — more than the ' + secs(lenTol) + 's length tolerance. Check it is really the same take before merging.' : '';
    const sigNames = { isrc: 'ISRC', acoustid: 'AcoustID', length: 'Length', title: 'Title', artist: 'Artist' };
    const sigAll = group.signalsAll || [];
    const sigChips = rgChip(recordingRG(members)) + rtChip(recordingRT(members)) + raChip(recordingRA(members)) + Object.keys(sigNames).map(k => {
        const lit = sigAll.includes(k);
        const partial = !lit && (group.signals || []).includes(k);
        if (k === 'length' && lenOff) return '<span class="warn" data-tip="' + escapeHtml(lenWarnTitle) + '">' + sigNames[k] + '</span>';   // #619
        const title = lit ? sigNames[k] + ' matches across every recording in this group'
            : partial ? sigNames[k] + ' matches only some of these recordings, not all'
            : 'no ' + sigNames[k] + ' match';
        return '<span class="' + (lit ? 'hit' : partial ? 'partial' : '') + '" data-tip="' + title + '">' + sigNames[k] + '</span>';
    }).join('');
    const busy = group.state === 'busy', done = group.state === 'done';
    const tooFew = members.length < 2;
    const stateLabel = busy ? '⏳ Merging…' : done ? '✓ Merged' : group.state === 'error' ? '⚠ Retry merge' : tooFew ? MERGE_MARK + ' Merge (needs 2+)' : MERGE_MARK + ' Merge';
    const stateCls = done ? 'fs-done' : group.state === 'error' ? 'fs-err' : '';
    // #529 (majkinetor): "we should color the same isrc/acousticid within card …
    // If there are multiple groups, each should have its own color" — any
    // identifier shared by 2+ members gets a tint, and each DISTINCT shared value
    // gets its own colour, so which rows actually agree is visible at a glance.
    // Values appearing only once stay plain, since they prove nothing.
    // Count how many MEMBERS carry each value, not how many times it occurs:
    // a value listed twice on one recording proves nothing about agreement.
    const idCounts = new Map();
    ordered.forEach(m => {
        uniq([...(m.isrcs || []), ...(m.acoustids || [])]).forEach(v => idCounts.set(v, (idCounts.get(v) || 0) + 1));
    });
    const idColor = new Map();
    ordered.forEach(m => {
        uniq([...(m.isrcs || []), ...(m.acoustids || [])]).forEach(v => {
            if (idCounts.get(v) > 1 && !idColor.has(v)) idColor.set(v, 'fs-idc' + (idColor.size % 6));
        });
    });
    // #529 (majkinetor, "This accousticId isn't matching"): a recording can carry
    // SEVERAL AcoustIDs, and showing list[0] displayed a non-shared one next to
    // another row's shared one — so a correctly-matched group looked mismatched.
    // Show the value that actually links this row to the rest, and say how many
    // more there are rather than hiding them.
    // #529 (majkinetor, option B): show EVERY identifier, stacked one per line,
    // for ISRCs as well as AcoustIDs. Showing a single value could never express
    // the truth once a recording carries more than one — two rows can be linked
    // by different ids, so whichever one the cell picked, some real relationship
    // stayed invisible and the colours read as a contradiction.
    // #529 (majkinetor): "sort id's … so we don't have them moving places across
    // rows (9e is first on pos 1 then at pos 2)". The order has to come from the
    // GROUP, not from each recording's own array, or the same value lands on a
    // different line in each row. Most-shared first (that is the line that
    // explains why the group exists), ties broken alphabetically so it is total
    // and stable.
    const idRank = (v) => (-(idCounts.get(v) || 0));
    const sortIds = (vals) => vals.slice().sort((a, b) => idRank(a) - idRank(b) || (a < b ? -1 : a > b ? 1 : 0));
    const idCell = (rec, kind) => {
        const isAcoustid = kind === 'acoustid';
        const list = isAcoustid ? rec.acoustids : rec.isrcs;
        const vals = sortIds(uniq(list || []));
        const label = isAcoustid ? 'AcoustID' : 'ISRC';
        if (!vals.length) {
            // An em dash asserts "none". Only say that when something
            // authoritative did; otherwise say we do not know (#529).
            const known = isAcoustid ? rec.acoustids != null : !!rec.isrcsKnown;
            const unconfirmed = !isAcoustid && rec.isrcSource === 'index';
            const mark = !known ? '?' : unconfirmed ? '·' : '—';
            const tip = !known ? label + ' not looked up yet'
                : unconfirmed ? 'no ' + label + ' found, but this comes from the search index, which lags — not confirmed against the recording itself'
                    : 'no ' + label + ' on this recording';
            return '<span class="fs-isrc"><span class="fs-idnone' + (known && !unconfirmed ? '' : ' fs-idunk') + '" data-tip="' + escapeHtml(tip) + '">' + mark + '</span></span>';
        }
        const tags = vals.map(v => {
            const cls = idColor.get(v) || '';
            const shown = isAcoustid ? escapeHtml(v.slice(0, 8)) + '…' : escapeHtml(v);
            const title = label + ' ' + escapeHtml(v) + (cls ? ' — shared with another recording in this group' : ' — only on this recording') + (isAcoustid ? ' · open on acoustid.org' : '');
            return isAcoustid ? '<a class="fs-idv fs-idlink ' + cls + '" href="' + acidUrl(v) + '" target="_blank" rel="noopener" data-tip="' + title + '">' + shown + '</a>'
                : '<span class="fs-idv ' + cls + '" data-tip="' + title + '">' + shown + '</span>';
        });
        // majkinetor: a recording with dozens of AcoustIDs stretched its row to a
        // screen of unshared ids. The shared ones (sorted first) always show; the
        // unshared rest folds behind "+N more" past ID_FOLD lines, per row and kind.
        const keep = Math.max(ID_FOLD, vals.filter(v => idColor.has(v)).length);
        if (tags.length <= keep + 1) return '<span class="fs-isrc">' + tags.join('') + '</span>';
        const key = rec.gid + ':' + kind, open = STATE.expandedIds.has(key);
        const more = tags.length - keep;
        const toggle = '<span class="fs-idmore" data-act="toggle-ids" data-kind="' + kind + '" data-tip="' + (open ? 'Show only the first ' + keep : 'Show ' + more + ' more ' + label + 's, none shared with this group') + '">' + (open ? 'less' : '+' + more + ' more') + '</span>';
        return '<span class="fs-isrc">' + (open ? tags : tags.slice(0, keep)).join('') + toggle + '</span>';
    };
    const oldest = oldestGidOf(members);
    const rows = ordered.map(m => {
        const rs = releasesSummary(m);
        const isTarget = group.target === m.gid;
        const canPick = !busy && !done;
        const star = isTarget
            ? '<span class="fs-star fs-star-on" data-tip="The merge target\nThis one is kept.">★</span>'
            : '<span class="fs-star' + (canPick ? '' : ' fs-star-disabled') + '" data-act="' + (canPick ? 'set-target' : '') + '" data-tip="' + (canPick ? 'Make this the merge target' : '') + '">☆</span>';
        const expanded = STATE.expandedReleases.has(m.gid);
        return '<div class="fs-growwrap">'
            + '<div class="fs-grow' + (isTarget ? ' fs-target-row' : '') + '"' + (embed ? '' : ' draggable="true"') + ' data-gid="' + m.gid + '">'
            + '<span class="fs-exp' + (expanded ? ' fs-exp-on' : '') + '" data-act="toggle-releases" data-tip="' + (expanded ? 'Hide' : 'Show') + ' every release this recording is on\nRight-click: every recording in this group">' + (expanded ? '▼' : '▶') + '</span>'
            + star
            + '<span class="fs-t" data-tip="' + recTip(m) + '">' + pendingBadge(m) + videoBadge(m) + liveBadge(m) + recLink(m.gid, m.title) + oldestBadge(m, oldest) + recPlace(m) + recDis(m) + albumDisHtml(m, members) + '</span>'
            + '<span class="fs-artistcol" data-tip="' + escapeHtml(m.artistCredit || '') + '">' + artistLink(m) + '</span>'
            + '<span class="fs-rel" data-tip="' + escapeHtml(rs.tooltip) + '">' + escapeHtml(rs.text) + '</span>'
            + (() => { const d = lenOffBy(m); return d == null ? '<span class="fs-len">' + dur(m.length) + '</span>'
                : '<span class="fs-len fs-len-off" data-tip="' + (d > 0 ? '+' : '−') + secs(d) + 's against the merge target (' + dur(lenRefRec.length) + ')\nThe tolerance is ' + secs(lenTol) + 's">' + dur(m.length) + '</span>'; })()   // #619
            + idCell(m, 'isrc')
            + idCell(m, 'acoustid')
            + (embed ? '' : '<span class="fs-acts"><span data-act="return" data-tip="Back to the pool">↩</span><span class="fs-rm-x" data-act="remove-both" data-tip="Remove from the group and the pool">✕</span></span>') + '</div>'
            + (expanded ? releaseTableHtml(m) : '')
            + '</div>';
    }).join('');
    const errMsg = group.state === 'error' ? '<div class="fs-gerr">' + escapeHtml(group.error || 'merge failed') + '</div>' : '';
    const activeCls = (!embed && STATE.activeGroupId === group.id ? ' fs-active' : '') + (members.some(m => m.editsPending) ? ' fs-has-pending' : '');
    const head = ordered[0];
    const hasNote = !!(group.editNote && group.editNote.trim());
    // #529 (majkinetor): "add in each card edit button in the title - clicking it
    // should transform entire card into textbox for edit note … If there is edit
    // note, button should be different color."
    const noteBtn = '<span class="fs-note-btn' + (hasNote ? ' fs-has-note' : '') + '" data-act="edit-note" data-tip="'
        + (hasNote ? 'A custom edit note is set\nClick: edit it' : 'Add a custom edit note for this merge') + '">✎</span>';
    if (group.editing) {
        const draft = group.editNote != null ? group.editNote : autoEditNote(group);
        return '<div class="fs-gcard fs-gcard-' + confClass + activeCls + ' fs-editing" data-gid="' + group.id + '">'
            + '<div class="fs-ghdr"><span class="fs-gt">✎ Edit note — ' + escapeHtml(head ? head.title : 'group') + '</span><div class="fs-sp"></div>'
            + '<button class="fs-btn fs-note-save" type="button" data-act="note-save">Save</button>'
            + '<button class="fs-btn fs-note-cancel" type="button" data-act="note-cancel">Cancel</button>'
            + (hasNote ? '<button class="fs-btn fs-note-clear" type="button" data-act="note-clear" data-tip="Back to the generated note">Reset</button>' : '')
            + '</div>'
            + '<div class="fs-note-wrap"><textarea class="fs-note-ta" spellcheck="false" placeholder="Edit note submitted with this merge…">' + escapeHtml(draft) + '</textarea>'
            + '<div class="fs-note-hint">Replaces the auto-generated reason line. Fusion\'s attribution footer is always appended.</div></div></div>';
    }
    // #529: "We should also be able to collapse entire card." Collapsed keeps the
    // header — confidence, chips and Merge stay usable — and hides only the rows,
    // so a long board can be skimmed without losing the ability to act on it.
    const collapsed = !embed && STATE.collapsedGroups.has(group.id);
    // #529 (majkinetor): "Keep matrix at the middle (A), remove '2 recordings' as
    // it is redundant … remove STRICT/NORMAL etc. and use colors (C), with non
    // intrusive background row color for each variant."
    //   · the leading count already says how many recordings, so the words go
    //   · the title cell is FIXED width, which is what puts every chip at the
    //     same x across cards — the matrix only aligns if the thing before it
    //     cannot vary
    //   · the tier is carried by the row tint and left rail, not a text pill
    const tier = group.tier || 'manual';
    const tierWhy = (tier === 'manual'
        ? 'Grouped by hand — no cutoff level would have formed this group automatically'
        : 'Holds together at the "' + tier + '" cutoff' + (tier === 'loose' ? ' — it would not form at a stricter setting' : ''))
        + (lenOff ? ' — but its lengths differ by up to ' + secs(lenSpread) + 's (tolerance ' + secs(lenTol) + 's)' : '')
        + (setWarn ? '\n' + setWarn.title : '');   // #619: auto or by hand; #789
    return '<div class="fs-gcard fs-gcard-' + confClass + ' fs-tier-' + tier + activeCls + (collapsed ? ' fs-gcard-collapsed' : '') + '" data-gid="' + group.id + '" data-tip="' + escapeHtml(tierWhy) + '">'
        // Three tracks — 1fr | auto | 1fr — so the chip matrix is centred on the
        // CARD, not merely at a fixed offset after the title (#529: "matrix is
        // not in the middle"). Equal side tracks also mean the centre column
        // lands at the same x on every card without the title needing a fixed
        // width, so long titles no longer have to be truncated to keep the
        // matrix aligned.
        + '<div class="fs-ghdr fs-ghdr-grid">'
        + '<div class="fs-ghl">'
        + '<span class="fs-gnum" data-tip="' + members.length + ' recording' + (members.length === 1 ? '' : 's') + ' in this group">' + members.length + '</span>'
        + (embed ? '' : '<span class="fs-ctog" data-act="toggle-card" data-tip="' + (collapsed ? 'Expand this group' : 'Collapse this group') + '">' + (collapsed ? '▶' : '▼') + '</span>')
        + '<span class="fs-gt" data-tip="' + escapeHtml(head ? head.title : '') + '">' + (head ? recLink(head.gid, head.title) : 'New group') + '</span>'
        + (lenOff ? '<span class="fs-lenwarn" data-tip="' + escapeHtml(lenWarnTitle) + '">⚠ ' + secs(lenSpread) + 's</span>' : '')   // #619
        + (setWarn ? '<span class="fs-setwarn" data-tip="' + escapeHtml(setWarn.title) + '">⚠ ' + escapeHtml(setWarn.label) + '</span>' : '')   // #789
        + '</div>'
        + '<div class="fs-sig">' + sigChips + '</div>'
        + '<div class="fs-ghr">'
        + (collapsed ? '' : '<span class="fs-detbtn' + (groupAllExpanded(group) ? ' fs-detbtn-on' : '') + '" data-act="toggle-all-details" data-tip="'
            + (groupAllExpanded(group) ? 'Hide the release tables of every recording in this group' : 'Show the release tables of every recording in this group') + '">'
            + '▤' + '</span>')
        // #762: ask acoustid.org again, after fixing a wrong link there
        + '<span class="fs-acref' + (group.acRefreshing || group.mcChecking ? ' fs-acref-busy' : '') + '" data-act="refresh-acoustid" data-tip="'
            + (group.mcChecking ? 'Checking ISRCs and AcoustIDs…' : group.acRefreshing ? 'Checking AcoustIDs…' : 'Check this group’s AcoustIDs again on acoustid.org\nAfter fixing a wrong link there') + '">↻</span>'
        + noteBtn
        + (embed ? (busy || done || group.state === 'error' ? '<span class="fs-mstate ' + stateCls + '"' + (group.error ? ' data-tip="' + escapeHtml(group.error) + '"' : '') + '>' + (group.state === 'error' ? '⚠ Merge failed' : stateLabel) + '</span>' : '')
            + '<button class="fs-mcopen" type="button" data-act="mc-open" data-tip="Open in Fusion\nFusion\'s window, with this group on the board" aria-label="Open in Fusion"><img alt="" src="' + ICON_URL + '"></button>'
            : '<button class="fs-mbtn ' + stateCls + '" type="button" data-act="merge-group" ' + (busy || done || tooFew ? 'disabled' : '') + '>' + stateLabel + '</button>'
            + '<span class="fs-kill" data-act="delete-group" data-tip="Delete this group\nIts recordings go back to the pool." ' + (busy ? 'style="display:none"' : '') + '>🗑</span>')
        + '</div></div>'
        + (collapsed ? '' : '<div class="fs-grows">' + rows + '</div>' + errMsg) + '</div>';
}

// #529 (majkinetor): "add pool filtering as one types in the header instead" —
// the header hint was static text; it is now a filter box. Purely a VIEW
// filter: Auto-match, merges and counts still operate on the whole pool, so a
// filter left in the box can never silently narrow what actually gets matched.
function poolMatches(rec, q) {
    if (!q) return true;
    const hay = [rec.title, rec.artistCredit, ...(rec.isrcs || []), ...(rec.acoustids || []), ...(rec.releases || []).map(r => r.title)]
        .filter(Boolean).join(' ');
    return normName(hay).includes(normName(q));
}
// The pool's sort (majkinetor): Added keeps the order recordings came in; Title puts
// the versions of one song together (a bracketed part such as "(remastered)" is
// ignored), Artist sorts by artist, then title. Only the view: poolOrder and Match
// don't change. A title that repeats (the same artist too, under Artist) is a run, and
// its cards are tinted, alternating two colours so neighbouring runs stay apart; a
// title on its own stays plain, so a pool of all-different titles shows no tint.
const POOL_SORTS = ['added', 'title', 'artist'];
function sortTitle(t) { return normName(String(t || '').replace(/\s*[([][^)\]]*[)\]]/g, ' ')) || normName(t); }
// [{ rec, run }]: run is 0 or 1 (the colour) for a card in a run of two or more, else null
function sortPool(recs, mode) {
    if (mode !== 'title' && mode !== 'artist') return recs.map(r => ({ rec: r, run: null }));
    const cmp = (a, b) => a.localeCompare(b);
    const rows = recs.map((r, i) => ({ rec: r, t: sortTitle(r.title), a: normName(r.artistCredit), i }))
        .sort((x, y) => (mode === 'title' ? cmp(x.t, y.t) || cmp(x.a, y.a) : cmp(x.a, y.a) || cmp(x.t, y.t)) || x.i - y.i);
    const key = x => mode === 'title' ? x.t : x.a + '\u0001' + x.t;
    let n = 0;
    for (let i = 0; i < rows.length;) {
        let j = i + 1; while (j < rows.length && key(rows[j]) === key(rows[i])) j++;
        const run = j - i > 1 ? n++ % 2 : null;
        for (let k = i; k < j; k++) rows[k].run = run;
        i = j;
    }
    return rows.map(x => ({ rec: x.rec, run: x.run }));
}
function renderPoolSort() {
    const mode = POOL_SORTS.includes(SETTINGS.poolSort) ? SETTINGS.poolSort : 'added';
    document.querySelectorAll('.fs-poolsort [data-sort]').forEach(b => b.classList.toggle('fs-on', b.dataset.sort === mode));
}
function setPoolSort(mode) {
    if (!POOL_SORTS.includes(mode)) return;
    if (SETTINGS.poolSort !== mode) { SETTINGS.poolSort = mode; saveSettings(); }
    renderPoolSort(); renderPool();
    if (document.getElementById('fs-em-overlay')) emRender();
}
function renderPool() {
    recSaveSoon();
    const body = document.getElementById('fs-pool-body'); if (!body) return;
    const q = STATE.poolFilter || '';
    const all = STATE.poolOrder.map(g => STATE.recordings.get(g)).filter(Boolean);
    const recs = q ? all.filter(r => poolMatches(r, q)) : all;
    const cnt = document.getElementById('fs-pool-cnt');
    if (cnt) { cnt.textContent = q ? recs.length + ' / ' + all.length : String(all.length); cnt.classList.toggle('fs-cnt-filtered', !!q); }
    body.innerHTML = recs.length
        ? sortPool(recs, SETTINGS.poolSort).map(({ rec, run }) => poolCardHtml(rec, run)).join('')
        : '<div class="fs-empty">' + (q ? 'No pool recording matches “' + escapeHtml(q) + '”.' : 'Pool is empty.' + emptyAddHint('Add a recording by MBID/URL above, or Ctrl+click Fusion’s icon to add this page’s.')) + '</div>';
    if (STATE.selected) { const c = body.querySelector('[data-gid="' + STATE.selected + '"]'); if (c) c.classList.add('fs-selected'); }
    renderPoolCount();
}
let renderEmbeds = () => {};   // #790: Mission Control's adapter sets it
function renderGroups() {
    recSaveSoon();
    renderEmbeds();
    const body = document.getElementById('fs-groups-body'); if (!body) return;
    document.getElementById('fs-groups-cnt').textContent = String(STATE.groups.length);
    // #529 (majkinetor): "add number of recordings in the groups too … It shows
    // 16 groups but no number of total recordings" — the group count alone says
    // nothing about how much of the pool is actually staged for merging.
    const recs = document.getElementById('fs-groups-recs');
    if (recs) {
        const n = STATE.groups.reduce((a, g) => a + g.memberGids.length, 0);
        recs.textContent = n ? n + ' recording' + (n === 1 ? '' : 's') : '';
        recs.dataset.tip = n ? n + ' recording' + (n === 1 ? '' : 's') + ' staged in ' + STATE.groups.length + ' group' + (STATE.groups.length === 1 ? '' : 's') : '';
    }
    body.innerHTML = STATE.groups.map(g => groupCardHtml(g)).join('') + '<div class="fs-newgroup" id="fs-newgroup">+ New group — drag a pool recording here, or select one and click here</div>';
    placeLenBadges(body);
    // the rows' length column moves whenever the window is resized or maximized
    if (!body._fsLenObs && typeof ResizeObserver !== 'undefined') {
        let raf = 0;
        body._fsLenObs = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => placeLenBadges(body)); });
        body._fsLenObs.observe(body);
    }
    renderCollapseAllBtn();
    renderDeepBtn();
    // Groups just changed, so there may be new members to warm the cache for.
    // Fire-and-forget: it must never make rendering wait on the network.
    prefetchGroupReleases();
    resolveGroupIds();
}
// the oldest pill needs every member's internal id; Match reads them with the pending
// edits, but a group built by hand never ran it, so the missing ones are read here
// (the same /ws/js/entity read, so it fills in the pending-edit flag too)
const REC_ID_ASKED = new Set();
function resolveGroupIds() {
    const need = [];
    STATE.groups.forEach(g => {
        if (g.memberGids.length < 2) return;
        g.memberGids.forEach(gid => { if (!_idCache.get(gid) && !REC_ID_ASKED.has(gid)) need.push(gid); });
    });
    if (!need.length) return;
    need.forEach(gid => REC_ID_ASKED.add(gid));
    Log.debug('Oldest pill: reading internal ids of ' + need.length + ' grouped recording(s)');
    (async () => {
        for (const gid of need) {
            const meta = await fetchEntityMeta(gid);
            const rec = STATE.recordings.get(gid);
            if (rec && rec.editsPending == null && meta) rec.editsPending = meta.editsPending;
        }
        renderGroups();
    })();
}
// #619 follow-up (majkinetor): "Move ⚠ 31s to the right, it should be in 'len column'".
// The header is its own grid (title | chips | buttons) and shares no columns with the
// member rows, so the badge is placed by measurement: its left edge goes to the rows'
// length column (the edge the amber length cells start at). It stays beside the title
// when there are no rows to line up with (a collapsed card) or when that column would
// run into the title, the chips or the buttons (a narrow window).
function placeLenBadges(root) {
    (root || document).querySelectorAll('.fs-gcard').forEach(card => {
        const badge = card.querySelector('.fs-lenwarn'); if (!badge) return;
        badge.classList.remove('fs-lenwarn-col'); badge.style.left = '';
        const hdr = card.querySelector('.fs-ghdr');
        const cell = card.querySelector('.fs-grows .fs-grow .fs-len');
        if (!hdr || !cell || !cell.offsetParent) return;
        const h = hdr.getBoundingClientRect(), c = cell.getBoundingClientRect();
        // an amber cell already reaches 4px left (see .fs-len-off); a plain one doesn't
        const edge = c.left - (cell.classList.contains('fs-len-off') ? 0 : 4);
        badge.classList.add('fs-lenwarn-col');
        badge.style.left = Math.round(edge - h.left - hdr.clientLeft) + 'px';
        const b = badge.getBoundingClientRect();
        const clash = ['.fs-gt', '.fs-sig', '.fs-ghr'].some(sel => {
            const el = card.querySelector(sel); if (!el) return false;
            const r = el.getBoundingClientRect();
            return r.width > 0 && b.left < r.right + 4 && b.right > r.left - 4;
        });
        if (clash) { badge.classList.remove('fs-lenwarn-col'); badge.style.left = ''; }
    });
}
function renderFooter() {
    const ready = STATE.groups.filter(g => g.state === 'pending' || g.state === 'error').length;
    const done = STATE.groups.filter(g => g.state === 'done').length;
    const sum = document.getElementById('fs-summary');
    // #529: "Add AcoustID/ISRC counts in the statusbar (footer) that are shown in
    // log". Counted over everything on the board — pool AND grouped — so the
    // number doesn't drop as recordings move into groups. Recordings never
    // looked up are excluded from the denominator rather than counted as zero,
    // matching the pool dots' unknown/absent distinction.
    const all = [...STATE.recordings.values()];
    const isrcUnconfirmed = all.filter(r => r.isrcsKnown && r.isrcSource === 'index' && !(r.isrcs && r.isrcs.length)).length;
    const isrcKnown = all.filter(r => r.isrcsKnown);
    const withIsrc = isrcKnown.filter(r => r.isrcs && r.isrcs.length).length;
    const acidKnown = all.filter(r => r.acoustids != null);
    const withAcid = acidKnown.filter(r => r.acoustids.length).length;
    const idPart = (label, n, known, total) => {
        if (!known) return '<span class="fs-idstat fs-idstat-none" data-tip="' + label + 's not looked up yet">' + label + ' —</span>';
        const pending = total - known;
        const unconf = label === 'ISRC' ? isrcUnconfirmed : 0;
        return '<span class="fs-idstat" data-tip="' + n + ' of ' + known + ' checked recording' + (known === 1 ? ' has' : 's have') + ' an ' + label
            + (pending ? '\n- ' + pending + ' not looked up yet' : '')
            + (unconf ? '\n- ' + unconf + ' with none in the search index only, which lags: not checked against the recording' : '')
            + '"><b>' + n + '</b>/' + known + ' ' + label + (pending || unconf ? '*' : '') + '</span>';
    };
    if (sum) sum.innerHTML = '<b>' + STATE.groups.length + '</b> group' + (STATE.groups.length === 1 ? '' : 's') + ' · <b>' + ready + '</b> ready' + (done ? ' · <b>' + done + '</b> merged' : '') + ' · <b>' + STATE.poolOrder.length + '</b> in pool'
        + ' · ' + idPart('ISRC', withIsrc, isrcKnown.length, all.length)
        + ' · ' + idPart('AcoustID', withAcid, acidKnown.length, all.length);
    const btn = document.getElementById('fs-mergeall');
    // #529: the lightning bolt belongs to Auto-match alone; this is a merge.
    if (btn) { btn.disabled = ready === 0; btn.innerHTML = MERGE_MARK + ' Merge All (' + ready + ') →'; }
}
function renderAll() { renderPool(); renderGroups(); renderFooter(); refreshCounters(); }

// _scopeBaseLabel remembers the scope text on its own, so later additions (the
// RG-edition count) can't compound by re-reading and re-appending the DOM text.
// #529 (majkinetor): "it's not clear loading is happening - make it flashing in
// the title" — a pulsing indicator next to the title for as long as ANY async
// operation is in flight. Ref-counted, so overlapping operations (seeding while
// the RG lookup runs) don't clear it early.
let _busyCount = 0, _busyLabel = '';
function renderBusy() {
    const e = document.getElementById('fs-busy'); if (!e) return;
    if (_busyCount > 0) { e.textContent = '⏳ ' + (_busyLabel || 'working…'); e.style.display = ''; }
    else { e.style.display = 'none'; e.textContent = ''; }
}
// A SEPARATE indicator from the _busyCount one on purpose. Background work must
// not participate in that counter, which gates the toolbar; #529 asked for this
// explicitly ("should not block from working").
let _bgLabel = '';
function setBgTask(text) {
    _bgLabel = text || '';
    const e = document.getElementById('fs-bgtask'); if (!e) return;
    if (_bgLabel) {
        e.innerHTML = '<span class="fs-bgtext">' + escapeHtml(_bgLabel) + '</span>'
            + '<span class="fs-bgstop" data-tip="Stop loading">✕</span>';
        e.style.display = '';
    } else { e.style.display = 'none'; e.innerHTML = ''; }
}
// #529 (majkinetor): "Provide a way to stop ongoing fetching". Background work
// runs in loops that can span hundreds of requests; there was no way out but
// closing the page. Every such loop captures the epoch it started in and stops
// as soon as it changes, so cancelling takes effect at the next request rather
// than needing an abortable transport.
// Cancelling has to STICK. renderGroups kicks the prefetch on every render, and
// the prefetch re-queues itself while anything is still missing, so a plain
// "stop this loop" was undone by the very next repaint (#529: "after hitting
// [x] button it keeps coming back"). Automatic background work stays off until
// the user asks for something explicitly.
let _bgEpoch = 0, _bgStopped = false;
function bgAlive(epoch) { return epoch === _bgEpoch && !_bgStopped; }
function resumeBackground(why) {
    if (!_bgStopped) return;
    _bgStopped = false;
    Log.info('Background loading re-enabled (' + why + ')');
}
function cancelBackground() {
    _bgEpoch++;
    _bgStopped = true;
    setBgTask('');
    clearNetTrouble();
    Log.warn('Background loading stopped — what already arrived is kept; it will not restart by itself');
}
function busyStart(label) { _busyCount++; if (label) _busyLabel = label; renderBusy(); }
function busyEnd() { _busyCount = Math.max(0, _busyCount - 1); if (_busyCount === 0) _busyLabel = ''; renderBusy(); }

// #529 (majkinetor): "acoustic id still not fully fetched … no dot in the pool
// is lighted". AcoustIDs used to be looked up ONLY inside Auto-match, so a
// freshly seeded pool always showed them as unknown even though the data was
// one batched request away. Seeding now kicks this off in the background —
// batched (50 MBIDs/request), non-blocking, re-rendering as results land.
// Background enrichment re-renders as results land, which REPLACES pool card
// nodes. A native dblclick only fires when both clicks hit the same element, so
// a render landing between a user's two clicks silently swallows the gesture —
// the same failure mode that made Merge All look dead (#529). Coalesce
// background renders and hold them off briefly after any pool click.
let _bgRenderTimer = null, _lastPoolClick = 0;
const POOL_CLICK_GRACE = 700;   // ms after a pool click during which we never re-render
function scheduleBackgroundRender() {
    if (!FUSION_OPEN) return;
    clearTimeout(_bgRenderTimer);
    // Re-check the grace window at FIRE time, not just when scheduling: a timer
    // armed before the user clicked would otherwise still fire mid-gesture and
    // swallow their double-click. Keep pushing it out while clicks keep coming.
    const fire = () => {
        const since = Date.now() - _lastPoolClick;
        if (since < POOL_CLICK_GRACE) { _bgRenderTimer = setTimeout(fire, POOL_CLICK_GRACE - since); return; }
        if (FUSION_OPEN) renderAll();
    };
    _bgRenderTimer = setTimeout(fire, 250);
}
function enrichPoolInBackground(recordings) {
    if (!recordings.length) return;
    if (SETTINGS.acoustidEnrich === false) { Log.info('AcoustID lookup disabled in options — skipping background lookup'); return; }
    if (recordings.length > SETTINGS.acoustidPoolCap) { Log.warn('Skipping AcoustID lookup — ' + recordings.length + ' recordings exceeds the safety cap (' + SETTINGS.acoustidPoolCap + ')'); return; }
    Log.info('Fetching AcoustIDs for ' + recordings.length + ' recording(s) in batches of ' + ACOUSTID_BATCH + ' (~' + Math.ceil(recordings.length / ACOUSTID_BATCH) + ' request(s))');
    busyStart('fetching AcoustIDs…');
    // AcoustIDs are batched (50 MBIDs per request) so they are cheap to do up
    // front. Pending edits are one request per recording, so they wait until
    // something is actually grouped — see onAutoMatch and mergeGroup.
    enrichAcoustIds(recordings, 4, scheduleBackgroundRender)
        .catch(e => Log.error('Background AcoustID lookup failed: ' + e.message))
        .finally(() => { busyEnd(); scheduleBackgroundRender(); });
}

let _scopeBaseLabel = '';
function setScopeLabel(text) { _scopeBaseLabel = text; const e = document.getElementById('fs-scope'); if (e) e.textContent = text; }
// append to the REMEMBERED base, never to whatever is currently rendered —
// otherwise re-running this would keep tacking the suffix on again and again.
// #529: "it would be cool to have some progress in 'Loading ..' (page 1, 2...)"
// The total is unknown until the first page comes back, so page 1 reports bare
// and every later page can say how many there are in total.
function seedPageProgress(page, totalPages, loaded, total) {
    const of = totalPages ? ' of ' + totalPages : '';
    const got = total ? ' — ' + loaded + ' of ' + total + ' recordings so far' : '';
    setScopeLabel('Loading… page ' + page + of + got);
    if (loaded) { _launchLoaded = loaded; launchBusy(); }
}
function setScopeSuffix(suffix) { const e = document.getElementById('fs-scope'); if (e) e.textContent = _scopeBaseLabel + suffix; }

async function onAutoMatch(byPosition, includePending) {
    byPosition = byPosition === true;
    includePending = includePending === true;
    const btn = document.getElementById('fs-automatch'); if (!btn) return;
    const cutoff = byPosition ? 'position' : SETTINGS.matchCutoff;
    const how = byPosition ? 'by position' : 'at the "' + SETTINGS.matchCutoff + '" cutoff';
    btn.disabled = true; const orig = btn.textContent;
    btn.textContent = 'Matching…';
    busyStart('matching…');
    try {
        const poolRecs = STATE.poolOrder.map(g => STATE.recordings.get(g)).filter(Boolean);
        Log.info('Match starting on ' + poolRecs.length + ' pool recording(s), ' + (byPosition ? 'by position' : 'cutoff=' + SETTINGS.matchCutoff));
        poolRecs.forEach(r => Log.info('  pool: ' + describeRecordingForLog(r)));
        // Enrich EVERY known recording, not just ungrouped ones (#529): members
        // already sitting in a group were previously never looked up, so two rows
        // sharing an AcoustID could show one value and one blank.
        const allRecs = [...STATE.recordings.values()];
        btn.textContent = 'Matching… (ISRCs)';
        await enrichIsrcs(allRecs, 2, (done, total) => { btn.textContent = 'Matching… (ISRC ' + done + '/' + total + ')'; });
        if (SETTINGS.acoustidEnrich) {
            if (allRecs.length <= SETTINGS.acoustidPoolCap) {
                Log.info('Looking up AcoustIDs for ' + allRecs.length + ' recording(s) (batched, api.acoustid.org)…');
                await enrichAcoustIds(allRecs, 4, (done, total) => { btn.textContent = 'Matching… (AcoustID ' + done + '/' + total + ')'; });
            } else Log.warn('Skipping AcoustID lookup — ' + allRecs.length + ' recordings exceeds the cap (' + SETTINGS.acoustidPoolCap + ')');
        }
        btn.textContent = 'Matching… (comparing)';
        let groupings = autoMatch(poolRecs, SETTINGS.lengthToleranceMs, cutoff, includePending);
        // Only now, for the few recordings actually grouped, is a pending-edit
        // lookup worth a request each. A group containing one is dissolved: its
        // members go back to the pool rather than being silently merged.
        const grouped = [...new Set(groupings.flatMap(g => g.memberGids))].map(g => STATE.recordings.get(g)).filter(Boolean);
        if (grouped.length) {
            btn.textContent = 'Matching… (pending edits)';
            await enrichPendingEdits(grouped, 2, (done, total) => { btn.textContent = 'Matching… (pending ' + done + '/' + total + ')'; });
            const before = groupings.length;
            if (includePending) groupings.forEach(g => { g.allowedPendingGids = g.memberGids.filter(id => STATE.recordings.get(id)?.editsPending); });
            else groupings = groupings.filter(g => {
                const bad = g.memberGids.map(x => STATE.recordings.get(x)).filter(r => r && r.editsPending);
                if (bad.length) Log.warn('Dropped a proposed group — pending edit(s) on: ' + bad.map(r => r.title).join(', '));
                return !bad.length;
            });
            if (before !== groupings.length) Log.warn((before - groupings.length) + ' proposed group(s) dropped because a member has pending edits');
        }
        if (includePending) Log.warn('Match included recordings marked as having pending edits; review their edits before merging');
        Log.info('Match formed ' + groupings.length + ' group(s) from ' + poolRecs.length + ' pool recording(s)');
        groupings.forEach(g => {
            Log.info('  formed group ' + g.id + ' — confidence=' + g.confidence + ' signals=[' + g.signals.join(',') + ']');
            g.memberGids.forEach(gid => Log.info('    ' + gid + (gid === g.target ? ' (target)' : '') + ': ' + describeRecordingForLog(STATE.recordings.get(gid))));
        });
        for (const g of groupings) {
            g.memberGids.filter(gid => STATE.poolOrder.includes(gid)).forEach(gid => recRemovalDebug(gid, 'Match moved from pool to group ' + g.id + '; retained in Fusion'));
            g.memberGids.forEach(gid => { const i = STATE.poolOrder.indexOf(gid); if (i !== -1) STATE.poolOrder.splice(i, 1); });
            STATE.groups.push(g);
        }
        // Short in the header (it is one line), full sentence in the tooltip.
        if (!groupings.length) {
            showNotice('none',
                'Match found nothing to group in ' + poolRecs.length + ' pool recording(s) ' + how + '.'
                + (byPosition ? ' Lengths and artists must agree too.' : ' Try a looser cutoff, or group by hand.'),
                'match: nothing matched ' + (byPosition ? 'by position' : 'at "' + SETTINGS.matchCutoff + '"'));
        } else {
            const recs = groupings.reduce((a, g) => a + g.memberGids.length, 0);
            showNotice('ok',
                'Match formed ' + groupings.length + ' group' + (groupings.length === 1 ? '' : 's')
                + ' from ' + recs + ' recording' + (recs === 1 ? '' : 's') + ' ' + how + '.',
                'match: +' + groupings.length + ' group' + (groupings.length === 1 ? '' : 's'));
        }
        renderAll();
    } finally { busyEnd(); btn.disabled = false; btn.textContent = orig; }
}
// #529 follow-up (majkinetor, live): "I should be able to add release URL and
// release group URL to get all recordings from them" — detect the entity type
// from the pasted URL's path and bulk-add every recording it resolves to,
// rather than always assuming a bare recording.
function parseAddInput(s) {
    s = String(s || '').trim();
    const mbid = parseMbidFromInput(s);
    if (!mbid) return null;
    let type = 'recording';
    if (/\/release-group\//.test(s)) type = 'release-group';
    else if (/\/release\//.test(s)) type = 'release';
    else if (/\/artist\//.test(s)) type = 'artist';
    return { type, mbid };
}
async function onAddByMbid() {
    const input = document.getElementById('fs-add-input'); if (!input) return;
    const parsed = parseAddInput(input.value);
    if (!parsed) { Log.warn('Add: no MBID found in "' + input.value + '"'); return; }
    const { type, mbid } = parsed;
    if (type === 'recording') {
        if (STATE.recordings.has(mbid)) { Log.warn('Add: ' + mbid + ' is already in the pool or a group'); input.value = ''; return; }
        Log.info('Adding recording ' + mbid + '…');
        busyStart('adding recording…');
        const rec = await fetchRecordingByGid(mbid).finally(() => busyEnd());
        if (!rec) { Log.error('Add: could not fetch recording ' + mbid + ' (is it a recording MBID?)'); return; }
        addToPool(rec); input.value = ''; renderAll(); enrichPoolInBackground([rec]);
        return;
    }
    if (type === 'artist') { Log.warn('Add: pasting an artist URL/MBID isn\'t supported — open Fusion from that artist\'s Recordings tab instead'); return; }
    Log.info('Adding all recordings from ' + type + ' ' + mbid + '…');
    busyStart('adding ' + type + '…');
    try {
    const { recordings } = type === 'release' ? await fetchReleaseRecordings(mbid) : await fetchRGRecordings(mbid);
    let added = 0;
    const fresh = recordings.filter(r => addToPool(r)); added = fresh.length;
    Log.info('Added ' + added + ' new recording(s) from that ' + type);
    enrichPoolInBackground(fresh);
    input.value = '';
    } finally { busyEnd(); }
    renderAll();
}
// #529 (majkinetor): "include all details on the release in RG (year, format
// etc.)" — a bare title+date made near-identical reissues impossible to tell
// apart. inc=releases+media carries format/track-count/country/status too, at
// no extra request cost.
function mediaSummary(rel) {
    const media = rel.media || [];
    if (!media.length) return '';
    const counts = new Map();
    media.forEach(m => { const f = m.format || 'unknown'; counts.set(f, (counts.get(f) || 0) + 1); });
    return [...counts].map(([f, n]) => (n > 1 ? n + '×' : '') + f).join(' + ');
}
function describeEdition(rel) {
    const bits = [];
    if (rel.date) bits.push(rel.date);
    const fmt = mediaSummary(rel); if (fmt) bits.push(fmt);
    const tracks = (rel.media || []).reduce((n, m) => n + (m['track-count'] || 0), 0) || rel['track-count'];
    if (tracks) bits.push(tracks + ' track' + (tracks === 1 ? '' : 's'));
    if (rel.country) bits.push(rel.country);
    if (rel.status && rel.status !== 'Official') bits.push(rel.status);
    return rel.title + (bits.length ? ' — ' + bits.join(' · ') : '');
}
// #529 (majkinetor): "RG button on release doesn't show immediately so it's not
// obvious that there is anything there" — this takes two sequential WS2 calls,
// so show the control up front in a disabled "checking…" state rather than
// having it pop into existence seconds later (or never).
async function maybeShowRGDropdown(releaseMbid) {
    const sel = document.getElementById('fs-rg-editions'); if (!sel) return;
    const setPlaceholder = (text, show) => {
        sel.innerHTML = '<option value="">' + escapeHtml(text) + '</option>';
        sel.disabled = true;
        sel.style.display = show ? '' : 'none';
    };
    setPlaceholder('⏳ Checking release group for other editions…', true);
    Log.info('Checking release group for sibling editions…');
    busyStart('checking release group…');
    try {
    const j = await wsGet('/ws/2/release/' + releaseMbid + '?inc=release-groups&fmt=json');
    const rgId = j && j['release-group'] && j['release-group'].id;
    if (!rgId) { Log.warn('Could not resolve this release\'s release group — edition loader unavailable'); setPlaceholder('', false); return; }
    const rgRels = await wsGet('/ws/2/release-group/' + rgId + '?inc=releases+media&fmt=json');
    if (!rgRels) { setPlaceholder('⚠ Could not load release group editions', true); sel.disabled = true; return; }
    const siblings = ((rgRels.releases) || []).filter(r => r.id !== releaseMbid);
    if (!siblings.length) {
        Log.info('Release group has no other editions');
        setPlaceholder('No other editions in this release group', true);
        return;
    }
    siblings.sort((a, b) => String(a.date || '9999').localeCompare(String(b.date || '9999')));
    sel.innerHTML = '<option value="">+ Load recordings from RG edition (' + siblings.length + ') ▾</option>'
        + siblings.map(r => '<option value="' + r.id + '">' + escapeHtml(describeEdition(r)) + '</option>').join('');
    sel.disabled = false;
    sel.style.display = '';
    Log.info('Release group has ' + siblings.length + ' other edition(s): ' + siblings.map(r => describeEdition(r)).join(' | '));
    setScopeSuffix(' — release group has ' + siblings.length + ' other edition' + (siblings.length === 1 ? '' : 's'));
    } finally { busyEnd(); }
}
async function onLoadRgEdition(e) {
    const relMbid = e.target.value; if (!relMbid) return;
    Log.info('Loading recordings from edition ' + relMbid + '…');
    busyStart('loading edition…');
    try {
    const { recordings } = await fetchReleaseRecordings(relMbid);
    let added = 0;
    const freshEd = recordings.filter(r => addToPool(r)); added = freshEd.length;
    Log.info('Added ' + added + ' new recording(s) from that edition');
    enrichPoolInBackground(freshEd);
    e.target.value = '';
    } finally { busyEnd(); }
    renderAll();
}

// #529 follow-up (majkinetor, live): a recording needs to move pool→group,
// group→pool, AND group→group by drag, and dropping anywhere in the target
// column (not just on a narrow strip) should work. STATE._dragSrc tracks
// where the dragged recording came FROM (null groupId = the pool) so drop
// handlers can move it out of there before placing it wherever it landed.
function moveDraggedTo(targetGroupId) {
    const src = STATE._dragSrc; if (!src) return;
    if (src.groupId === targetGroupId) { STATE._dragSrc = null; return; }
    let ok = true;
    if (src.groupId == null) { ok = addToGroup(src.gid, targetGroupId); }
    else {
        const rec = STATE.recordings.get(src.gid);
        const ng = findGroup(targetGroupId);
        if (ng && videoConflict(ng, rec)) {
            Log.warn('Refused to move ' + src.gid + ' into group ' + targetGroupId + ' — video/audio mismatch');
            ok = false;
        } else {
            const g = findGroup(src.groupId);
            if (g) { const i = g.memberGids.indexOf(src.gid); if (i !== -1) g.memberGids.splice(i, 1); dissolveOrRefresh(g); }
            if (ng) { ng.memberGids.push(src.gid); refreshGroupMeta(ng); Log.info('Moved ' + src.gid + ' into group ' + targetGroupId); }
        }
    }
    STATE.selected = null; STATE._dragSrc = null;
    if (ok) STATE.activeGroupId = targetGroupId;
}
function moveDraggedToPool() {
    const src = STATE._dragSrc; if (!src || src.groupId == null) return;
    returnToPool(src.gid, src.groupId);
    STATE._dragSrc = null;
}
function moveDraggedToNewGroup() {
    const src = STATE._dragSrc; if (!src) return;
    let g;
    if (src.groupId == null) g = createGroupWithMember(src.gid);
    else {
        const old = findGroup(src.groupId);
        if (old) { const i = old.memberGids.indexOf(src.gid); if (i !== -1) old.memberGids.splice(i, 1); dissolveOrRefresh(old); }
        g = { id: 'g' + Math.random().toString(36).slice(2, 9), memberGids: [src.gid], confidence: 'manual', signals: [], signalsAll: [], target: src.gid, state: 'pending', error: null, editNote: null, editing: false };
        STATE.groups.push(g);
    }
    STATE.selected = null; STATE._dragSrc = null; if (g) STATE.activeGroupId = g.id;
}
function targetGroupForQuickAdd() {
    if (STATE.activeGroupId && findGroup(STATE.activeGroupId)) return STATE.activeGroupId;
    return STATE.groups.length ? STATE.groups[STATE.groups.length - 1].id : null;
}
function wireDelegatedEvents() {
    const poolBody = document.getElementById('fs-pool-body');
    const groupsBody = document.getElementById('fs-groups-body');
    const poolCol = document.querySelector('.fs-pool');
    const groupsCol = document.querySelector('.fs-groups');

    poolBody.addEventListener('click', e => {
        const card = e.target.closest('.fs-pcard'); if (!card) return;
        const gid = card.dataset.gid;
        _lastPoolClick = Date.now();
        if (e.target.dataset.act === 'pool-remove') { removeFromPoolPermanently(gid); renderAll(); return; }
        STATE.selected = STATE.selected === gid ? null : gid;
        // Real bug (majkinetor: "Merge all is unclickable"): a full renderPool()
        // here replaces every card's DOM node, including the one just clicked —
        // and a native dblclick event only fires when BOTH clicks land on the
        // SAME element. Replacing it after the first click silently killed every
        // double-click, so no group was ever created and Merge All stayed
        // permanently disabled. A plain class toggle keeps the node identity.
        poolBody.querySelectorAll('.fs-pcard.fs-selected').forEach(el => el.classList.remove('fs-selected'));
        if (STATE.selected) card.classList.add('fs-selected');
    });
    // #529 follow-up: "Let double click on recording in a pool make it added
    // to the current group. Group is selectable. If none is selected last
    // group is used or new one is created if there isn't any."
    poolBody.addEventListener('dblclick', e => {
        const card = e.target.closest('.fs-pcard'); if (!card) return;
        const gid = card.dataset.gid;
        const targetId = targetGroupForQuickAdd();
        if (targetId) { if (addToGroup(gid, targetId)) STATE.activeGroupId = targetId; }
        else { const g = createGroupWithMember(gid); if (g) STATE.activeGroupId = g.id; }
        renderAll();
    });
    poolBody.addEventListener('dragstart', e => {
        const card = e.target.closest('.fs-pcard'); if (!card) return;
        STATE._dragSrc = { gid: card.dataset.gid, groupId: null };
        try { e.dataTransfer.setData('text/plain', card.dataset.gid); e.dataTransfer.effectAllowed = 'move'; } catch (ex) {}
    });
    // whole pool column accepts a drop (from a group) to return a recording —
    // one listener on the outer column; events from its children bubble up.
    poolCol.addEventListener('dragover', e => { if (STATE._dragSrc && STATE._dragSrc.groupId != null) e.preventDefault(); });
    poolCol.addEventListener('drop', e => { if (!STATE._dragSrc || STATE._dragSrc.groupId == null) return; e.preventDefault(); moveDraggedToPool(); renderAll(); });

    groupsBody.addEventListener('dragstart', e => {
        const row = e.target.closest('.fs-grow'); if (!row) return;
        const card = e.target.closest('.fs-gcard'); if (!card) return;
        STATE._dragSrc = { gid: row.dataset.gid, groupId: card.dataset.gid };
        try { e.dataTransfer.setData('text/plain', row.dataset.gid); e.dataTransfer.effectAllowed = 'move'; } catch (ex) {}
    });
    // right-click on a row's ▶ opens (or closes) the releases of every recording in its group
    groupsBody.addEventListener('contextmenu', e => {
        const t = e.target.closest('[data-act="toggle-releases"]'), card = t && t.closest('.fs-gcard');
        if (!card) return;
        e.preventDefault(); toggleAllDetails(card.dataset.gid);
    });
    groupsBody.addEventListener('click', e => {
        if (e.target.closest('#fs-newgroup')) {
            if (STATE.selected && STATE.poolOrder.includes(STATE.selected)) { const g = createGroupWithMember(STATE.selected); if (g) STATE.activeGroupId = g.id; STATE.selected = null; renderAll(); }
            return;
        }
        const act = e.target.dataset.act;
        const row = e.target.closest('.fs-grow');
        const card = e.target.closest('.fs-gcard');
        if (!card) return;
        // click the card's header (but not its Merge button) to make it the
        // "current" group for double-click-to-add and empty-zone drops.
        if (!act && e.target.closest('.fs-ghdr') && !e.target.closest('.fs-mbtn')) {
            // The standing "drop from pool…" line is gone (#529: spammy), so the
            // click-to-add it carried moves here: with a pool recording selected,
            // clicking a group adds it; otherwise the click just makes the group
            // current, as before.
            if (STATE.selected && STATE.poolOrder.includes(STATE.selected)) {
                if (addToGroup(STATE.selected, card.dataset.gid)) STATE.activeGroupId = card.dataset.gid;
                STATE.selected = null; renderAll(); return;
            }
            STATE.activeGroupId = STATE.activeGroupId === card.dataset.gid ? null : card.dataset.gid;
            renderGroups(); return;
        }
        if (act === 'toggle-releases' && row) { toggleReleaseDetails(row.dataset.gid); return; }
        if (act === 'toggle-ids' && row) { toggleIdList(row.dataset.gid, e.target.dataset.kind); return; }
        if (act === 'toggle-all-details') { toggleAllDetails(card.dataset.gid); return; }
        if (act === 'toggle-card') {
            const id = card.dataset.gid;
            if (STATE.collapsedGroups.has(id)) STATE.collapsedGroups.delete(id); else STATE.collapsedGroups.add(id);
            renderGroups(); return;
        }
        if (act === 'set-target' && row) { const g = findGroup(card.dataset.gid); if (g) { g.target = row.dataset.gid; renderGroups(); } return; }
        if (act === 'return' && row) { returnToPool(row.dataset.gid, card.dataset.gid); renderAll(); return; }
        if (act === 'remove-both' && row) { removeFromGroupAndPool(row.dataset.gid, card.dataset.gid); renderAll(); return; }
        if (act === 'merge-group') { mergeGroup(findGroup(card.dataset.gid)); return; }
        if (act === 'refresh-acoustid') { refreshGroupAcoustIds(findGroup(card.dataset.gid)); return; }
        if (act === 'delete-group') { deleteGroup(card.dataset.gid); renderAll(); return; }
        if (act === 'edit-note') { const g = findGroup(card.dataset.gid); if (g) { g.editing = true; renderGroups(); const ta = groupsBody.querySelector('.fs-gcard[data-gid="' + g.id + '"] .fs-note-ta'); if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } } return; }
        if (act === 'note-save') {
            const g = findGroup(card.dataset.gid); if (!g) return;
            const ta = card.querySelector('.fs-note-ta');
            const val = ta ? ta.value.trim() : '';
            // storing the auto note verbatim would falsely read as "custom"
            g.editNote = (!val || val === autoEditNote(g)) ? null : val;
            g.editing = false;
            Log.info('Edit note for group ' + g.id + (g.editNote ? ' set: ' + g.editNote.replace(/\n/g, ' ¶ ') : ' reset to auto'));
            renderGroups(); return;
        }
        if (act === 'note-cancel') { const g = findGroup(card.dataset.gid); if (g) { g.editing = false; renderGroups(); } return; }
        if (act === 'note-clear') { const g = findGroup(card.dataset.gid); if (g) { g.editNote = null; g.editing = false; Log.info('Edit note for group ' + g.id + ' reset to auto'); renderGroups(); } return; }
    });
    // "entire zone" drag&drop (#529 follow-up): dropping anywhere over a group
    // card adds to THAT group; dropping on #fs-newgroup OR on empty background
    // (not over any card) creates a new group — not just a narrow strip. One
    // listener on the outer column; children's events bubble up to it.
    groupsCol.addEventListener('dragover', e => { if (STATE._dragSrc) e.preventDefault(); });
    groupsCol.addEventListener('dragover', e => {
        const card = e.target.closest && e.target.closest('.fs-gcard');
        groupsCol.querySelectorAll('.fs-dragover').forEach(x => { if (x !== card) x.classList.remove('fs-dragover'); });
        if (card) card.classList.add('fs-dragover');
    });
    groupsCol.addEventListener('dragleave', e => {
        const card = e.target.closest && e.target.closest('.fs-gcard');
        if (card && !card.contains(e.relatedTarget)) card.classList.remove('fs-dragover');
    });
    groupsCol.addEventListener('drop', e => {
        groupsCol.querySelectorAll('.fs-dragover').forEach(x => x.classList.remove('fs-dragover'));
        if (!STATE._dragSrc) return;
        e.preventDefault();
        const card = e.target.closest('.fs-gcard');
        if (card) moveDraggedTo(card.dataset.gid);
        else moveDraggedToNewGroup();
        renderAll();
    });
}


function openSettings(anchor) {
    document.getElementById('fs-settings')?.remove();
    const s = el('div', 'fs-settings'); s.id = 'fs-settings';
    s.innerHTML = mbuCfgHeader({ script: 'fusion', name: 'Fusion', version: VERSION, icon: '<img src="' + 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+CiAgPHRpdGxlPkZ1c2lvbjwvdGl0bGU+CiAgPGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTE4NGY4IiBzdHJva2Utd2lkdGg9IjUuNSI+CiAgICA8ZWxsaXBzZSBjeD0iNjQiIGN5PSI2NCIgcng9IjUyIiByeT0iMjIiLz4KICAgIDxlbGxpcHNlIGN4PSI2NCIgY3k9IjY0IiByeD0iNTIiIHJ5PSIyMiIgdHJhbnNmb3JtPSJyb3RhdGUoNjAgNjQgNjQpIi8+CiAgICA8ZWxsaXBzZSBjeD0iNjQiIGN5PSI2NCIgcng9IjUyIiByeT0iMjIiIHRyYW5zZm9ybT0icm90YXRlKDEyMCA2NCA2NCkiLz4KICA8L2c+CiAgPGNpcmNsZSBjeD0iNjQiIGN5PSI2NCIgcj0iMTEiIGZpbGw9IiM3YzRkZmYiLz4KPC9zdmc+Cg==' + '" alt="">', log: true })
        + '<label class="fs-opt"><input type="checkbox" id="fs-opt-acoustid"> Look up AcoustIDs (acoustid.org, batched)</label>'
        + '<label class="fs-opt" data-tip="Read the releases of every grouped recording at once\nAs soon as a group forms, so opening a row is instant. It runs in the background, and the stop button in the header halts it.\n⚠ One request per grouped recording: off by default, as seeding already makes many"><input type="checkbox" id="fs-opt-prefetch"> Preload group release details in the background</label>'
        + '<label class="fs-opt">Length tolerance <input type="number" id="fs-opt-tol" min="0" max="60"> s</label>'
        + '<label class="fs-opt" data-tip="Match never groups two recordings whose known lengths differ more than this\nWhatever else matches. Grouping by hand is not affected.">Match never groups if lengths differ by more than <input type="number" id="fs-opt-gross" min="5" max="600"> s</label>'
        + '<label class="fs-opt" data-tip="Remove a group from the board once it has merged\nA few seconds after it merges, so its ✓ is still seen. Its recordings or entities go with it, as with Clear merged.\nOn: the board keeps only what is left to do\nOff: merged groups stay until Clear → Clear merged"><input type="checkbox" id="fs-opt-autoclear"> Auto clear merged</label>'
        + '<label class="fs-opt" data-tip="Show Fusion’s group card instead of MusicBrainz’s Merge and Into tables on open merge edits\nOn edit pages, edit lists and Event Horizon. Takes effect when the page reloads."><input type="checkbox" id="fs-opt-editcard"> Add Fusion card on merge edit pages</label>';
    document.body.appendChild(s);
    mbuControls(s);   // the shared − n + steppers
    Object.assign(s.style, { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' });   // in the middle of the screen, moved by its header (#847)
    // on a phone MB's page is wider than the screen, so 50% and 100vw measure the page: centre on what is shown, sized to it
    const vv = window.visualViewport;
    if (vv && vv.width < 700) Object.assign(s.style, { left: (vv.offsetLeft + vv.width / 2) + 'px', top: (vv.offsetTop + vv.height / 2) + 'px',
      minWidth: '0', maxWidth: (vv.width - 16) + 'px', maxHeight: (vv.height - 16) + 'px', overflowY: 'auto', textSizeAdjust: '100%', webkitTextSizeAdjust: '100%' });
    mbuCfgDrag(s);
    s.querySelector('#fs-opt-acoustid').checked = SETTINGS.acoustidEnrich !== false;
    s.querySelector('#fs-opt-tol').value = Math.round(SETTINGS.lengthToleranceMs / 1000);
    s.querySelector('#fs-opt-gross').value = Math.round((SETTINGS.grossLengthMs != null ? SETTINGS.grossLengthMs : 30000) / 1000);
    s.querySelector('#fs-opt-prefetch').checked = !!SETTINGS.prefetchGroupReleases;
    s.querySelector('#fs-opt-editcard').checked = SETTINGS.editCard !== false;
    s.querySelector('#fs-opt-editcard').onchange = e => { SETTINGS.editCard = e.target.checked; saveSettings(); };
    s.querySelector('#fs-opt-autoclear').checked = SETTINGS.autoClearMerged !== false;
    s.querySelector('#fs-opt-autoclear').onchange = e => { SETTINGS.autoClearMerged = e.target.checked; saveSettings(); if (e.target.checked) autoClearSoon(); };
    s.querySelector('#fs-opt-acoustid').onchange = e => { SETTINGS.acoustidEnrich = e.target.checked; saveSettings(); };
    s.querySelector('#fs-opt-prefetch').onchange = e => { SETTINGS.prefetchGroupReleases = e.target.checked; saveSettings(); Log.info('Background release prefetch: ' + (SETTINGS.prefetchGroupReleases ? 'on' : 'off')); if (SETTINGS.prefetchGroupReleases) prefetchGroupReleases(); };
    s.querySelector('#fs-opt-tol').onchange = e => { SETTINGS.lengthToleranceMs = Math.max(0, Number(e.target.value) || 0) * 1000; saveSettings(); };
    s.querySelector('#fs-opt-gross').onchange = e => { SETTINGS.grossLengthMs = Math.max(5, Number(e.target.value) || 30) * 1000; saveSettings(); Log.info('Gross-length guard set to ' + Math.round(SETTINGS.grossLengthMs / 1000) + 's'); };
    s.querySelector('.mbu-cfg-log').onclick = () => { s.remove(); openLog(); };
    const off = e => { if (!s.contains(e.target) && !(anchor && anchor.contains(e.target))) { s.remove(); document.removeEventListener('mousedown', off); } };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
    // Escape closes the popup only (capture, so the main window's own Escape doesn't also fire)
    const esc = e => {
        if (!s.isConnected) { document.removeEventListener('keydown', esc, true); return; }
        if (e.key !== 'Escape') return;
        e.stopPropagation(); s.remove();
        document.removeEventListener('keydown', esc, true); document.removeEventListener('mousedown', off);
    };
    document.addEventListener('keydown', esc, true);
}

// #529 follow-up: "Window should be movable and maximizable" — remembered
// across opens the same way apollo_editor's log popup remembers its position.
const WINSTATE_KEY = 'fusion.winstate';
function loadWinState() { try { return JSON.parse(GM_getValue(WINSTATE_KEY, '{}')); } catch (e) { return {}; } }
function saveWinState(patch) { try { GM_setValue(WINSTATE_KEY, JSON.stringify(Object.assign(loadWinState(), patch))); } catch (e) {} }
function applyWinState(cons, maxBtn) {
    const st = loadWinState();
    cons.style.boxSizing = 'border-box';   // the saved size is the border box (offsetWidth): applied as content it grew 2px each open
    // the normal geometry is applied even when the window opens maximized: .fs-maximized
    // overrides it with !important, so Restore returns to it (it used to fall back to the default)
    if (st.width > 0) cons.style.width = Math.min(st.width, innerWidth - 16) + 'px';
    if (st.height > 0) cons.style.height = Math.min(st.height, innerHeight * 0.96) + 'px';
    if (st.left != null && st.top != null) {
        cons.style.position = 'fixed'; cons.style.margin = '0';
        cons.style.left = Math.max(0, Math.min(innerWidth - 80, st.left)) + 'px';
        cons.style.top = Math.max(0, Math.min(innerHeight - 40, st.top)) + 'px';
    }
    if (st.maximized) { cons.classList.add('fs-maximized'); const mb = maxBtn || document.getElementById('fs-max'); if (mb) { mb.textContent = '❐'; mb.dataset.tip = 'Restore'; } }
}
// glyphs/behaviour match group_therapy's maximize control (⛶ / ❐, gt-cons-x style)
function toggleMaximize(cons, btn) {
    const nowMax = !cons.classList.contains('fs-maximized');
    cons.classList.toggle('fs-maximized', nowMax);   // its !important box wins over the inline normal geometry, which stays for Restore
    if (btn) { btn.textContent = nowMax ? '❐' : '⛶'; btn.dataset.tip = nowMax ? 'Restore' : 'Maximize'; }
    saveWinState({ maximized: nowMax });
    refreshFsMax();
}
function wireWindowChrome(cons, hdr, maxBtn) {
    applyWinState(cons, maxBtn); refreshFsMax();
    maxBtn.onclick = () => toggleMaximize(cons, maxBtn);
    hdr.addEventListener('mousedown', e => {
        if (e.target.closest('button, .fs-cfgbtn, .fs-x, .fs-ctr, select, input')) return;
        if (cons.classList.contains('fs-maximized')) return;
        const rect = cons.getBoundingClientRect();
        cons.style.position = 'fixed'; cons.style.left = rect.left + 'px'; cons.style.top = rect.top + 'px'; cons.style.margin = '0';
        const ox = e.clientX - rect.left, oy = e.clientY - rect.top;
        const mv = ev => {
            const nl = Math.max(0, Math.min(innerWidth - 80, ev.clientX - ox));
            const nt = Math.max(0, Math.min(innerHeight - 40, ev.clientY - oy));
            cons.style.left = nl + 'px'; cons.style.top = nt + 'px';
        };
        const up = () => {
            document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up);
            const r2 = cons.getBoundingClientRect();
            saveWinState({ left: r2.left, top: r2.top, width: r2.width, height: r2.height, maximized: false });
        };
        document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
    });
    // resize:both is native CSS (see fsStyle) — just persist the size afterward
    // closing removes the window, and the observer then reports 0×0: saving that lost the size
    new ResizeObserver(() => {
        if (!cons.isConnected || cons.classList.contains('fs-maximized') || !cons.offsetWidth || !cons.offsetHeight) return;
        saveWinState({ width: cons.offsetWidth, height: cons.offsetHeight });
    }).observe(cons);
}

let FUSION_OPEN = false;
// Escape closes the TOP-MOST thing only: if the log window (or the settings
// popup) is open it handles its own Escape, and the main window stays put —
// otherwise one keypress tore down everything at once.
function _fsEscHandler(e) {
    if (e.key !== 'Escape') return;
    if (document.getElementById('mbu-logpop') || document.getElementById('fs-settings')) return;
    closeFusion();
}
function buildShell() {
    document.getElementById('fs-overlay')?.remove();
    const overlay = el('div', 'fs-overlay'); overlay.id = 'fs-overlay';
    // the cutoff's tip is the levels' table, the chosen one marked and the looser ones dimmed
    // (majkinetor: "add cutoff table with meanings")
    const CUTOFF_MEANS = { strict: 'a shared ISRC or AcoustID', normal: 'or the title and the artist, with a close length', loose: 'or the title, with a close length or the same artist' };
    const cutoffTip = () => {
        const cur = MATCH_CUTOFFS.indexOf(SETTINGS.matchCutoff);
        return 'How strict Match is: it groups recordings on\n'
            + MATCH_CUTOFFS.map((c, i) => '{' + TIER_COLORS[c] + (i === cur ? ' on' : i > cur ? ' off' : '') + '} ' + c[0].toUpperCase() + c.slice(1) + ': ' + CUTOFF_MEANS[c]).join('\n');
    };
    overlay.innerHTML = '<div class="fs-cons" id="fs-cons">'
        + '<div class="fs-hdr" id="fs-hdr"><div class="fs-hl"><div class="fs-title">' + fsTitle('recording') + '</div><div class="fs-hstat"><span class="fs-busy" id="fs-busy" style="display:none" data-tip="Open the activity log"></span><span class="fs-bgtask" id="fs-bgtask" style="display:none" data-tip="Open the activity log"></span><span class="fs-netbanner" id="fs-netbanner" style="display:none"></span><div class="fs-scope" id="fs-scope" data-tip="Open the activity log">…</div></div></div>' + emCounters('recording') + '<div class="fs-hr">' + CLEAR_ALL_BTN
        + '<button class="fs-cons-x" id="fs-max" type="button" data-tip="Maximize or restore">⛶</button><button class="fs-cons-x" id="fs-cfg" type="button" data-tip="Fusion\nOptions, the log, help">' + MBU_CFG_ICON + '</button><button class="fs-cons-x" id="fs-close" type="button" data-tip="Close">✕</button></div></div>'
        + '<div class="fs-body" id="fs-body"><div class="fs-col fs-pool"><div class="fs-colhdr" id="fs-pool-hdr"><span>Pool</span><span class="fs-cnt" id="fs-pool-cnt">0</span><span class="fs-sp"></span><input type="text" id="fs-pool-filter" class="fs-poolfilter" placeholder="filter the pool…" data-tip="Filter by title, artist, release, ISRC or AcoustID\nMatch still looks at the whole pool.">' + fsAddField('fs-add-input', 'paste a recording, release, or release-group MBID|URL…', 'Add recordings\nPaste a recording’s, release’s or release group’s MBID or MusicBrainz URL; its recordings come in at once.') + fsGroupAllBtn('fs-groupall', 'Group all\nThe selected recording, or the pool as filtered, in one new group') + '<span class="fs-pooltog" id="fs-pooltog" data-tip="Fold the pool away\nThe groups get the full width.">◀</span></div>'
        + '<div class="fs-poolsort">Sort ' + POOL_SORT_HTML.replace('<span class="fs-seg">', '<span class="fs-seg" id="fs-pool-sort">') + '<select id="fs-rg-editions" style="display:none;"><option value="">+ Load recordings from RG edition ▾</option></select>' + addPageBtn() + '</div>'
        + '<div class="fs-colbody" id="fs-pool-body"></div></div>'
        + '<div class="fs-poolrail" id="fs-poolrail" data-tip="Show the pool again"><span class="fs-railarrow">▶</span><span class="fs-raillabel">POOL <span id="fs-rail-cnt">0</span></span></div>'
        + '<div class="fs-col fs-groups"><div class="fs-colhdr">Groups <span class="fs-cnt" id="fs-groups-cnt">0</span><span class="fs-subcnt" id="fs-groups-recs"></span><button type="button" id="fs-expandall-deep" class="fs-btn" data-tip="Expand every group and every release table\nAgain: collapse it all">⇲ All details</button><button type="button" id="fs-collapseall" class="fs-btn" data-tip="Collapse or expand every group card">▼ Collapse all</button><span class="fs-matchmsg" id="fs-matchmsg" style="display:none"></span><span class="fs-sp"></span>' + '<div class="fs-legend">'
        // the cutoff as Apollo's: a chip with the level's dot, a menu of the levels, their table in the tip; the
        // colour legend beside it went (majkinetor: "make fusion cutoff resemble the apollo's and remove [ ] strict …")
        + '<label class="fs-cutwrap" id="fs-cutwrap"><b>Cutoff</b><span class="fs-cutoff" id="fs-cutoff" tabindex="0" role="button">'
        + '<span class="fs-cutoff-dot"></span><span class="fs-cutoff-lbl"></span><span class="fs-cutoff-caret">▾</span></span></label></div>'
        + '<span class="fs-split"><button type="button" id="fs-automatch" class="fs-btn fs-primary">⚡ Match</button><button type="button" id="fs-matchmore" class="fs-btn fs-primary" data-tip="More ways to match">▾</button></span>' + '<button type="button" id="fs-clear" class="fs-btn fs-clearbtn" data-tip="Clear the pool, the groups or the merged groups">Clear ▾</button></div>'
        + '<div class="fs-runsum" id="fs-runsum" style="display:none"></div><div class="fs-colbody" id="fs-groups-body"></div></div></div>'
        + '<div class="fs-ftr"><div class="fs-sum" id="fs-summary"></div><div class="fs-sp"></div>'
        + '<div class="fs-note">Merges submit directly in the background — no MB merge page involved</div>'
        + '<button type="button" id="fs-mergeall" class="fs-btn fs-primary">Merge All →</button></div></div>';
    document.body.appendChild(overlay); fsPhoneFit(overlay);
    overlay.addEventListener('mousedown', e => { if (e.target === overlay) closeFusion(); });
    document.addEventListener('keydown', _fsEscHandler);
    document.getElementById('fs-close').onclick = closeFusion;
    emCountersWire(document.getElementById('fs-hdr'));
    document.getElementById('fs-cfg').onclick = () => openSettings(document.getElementById('fs-cfg'));
    // #529 (majkinetor): "remove Add button on MBID edit, it should be added on
    // paste" — pasting is the only realistic way to enter a 36-char MBID, so the
    // paste itself is the action. Deferred a tick because on paste the input's
    // value is still the OLD text; it updates after the event completes.
    // Enter still works for anything typed or edited by hand.
    wireAddField(document.getElementById('fs-pool-hdr'), () => onAddByMbid());
    document.getElementById('fs-groupall').onclick = groupAllRecordings;
    document.getElementById('fs-automatch').onclick = () => onAutoMatch();
    // #823: the Match submenu; Match by position runs only from here
    {
        const more = document.getElementById('fs-matchmore');
        more.onclick = () => {
            if (document.querySelector('.fs-match-menu')) { document.querySelectorAll('.fs-match-menu').forEach(m => m.remove()); return; }
            const m = document.createElement('div'); m.className = 'fs-cutoff-menu fs-match-menu';
            m.innerHTML = '<div class="mi" data-v="position" data-tip="Match by position\nGroups tracks at the same track number on different releases, whatever their titles.\nMeant for localised or translated titles. Artists and lengths must still agree,\nand the video, live, pending-edit and ISRC checks still apply.">Match by position</div>';
            m.insertAdjacentHTML('beforeend', '<div class="mi" data-v="pending" data-tip="Include pending edits\nMatch and allow merging recordings marked as having open edits.\nReview their edits first: the flag may indicate a real pending edit.">Include pending edits</div>');
            document.body.appendChild(m);
            const r = more.getBoundingClientRect(); m.style.left = Math.max(4, r.right - 160) + 'px'; m.style.top = (r.bottom + 3) + 'px';
            const off = e => { if (!m.contains(e.target) && !more.contains(e.target)) { m.remove(); document.removeEventListener('mousedown', off, true); } };
            m.querySelectorAll('.mi').forEach(item => item.onmousedown = e => { e.preventDefault(); m.remove(); document.removeEventListener('mousedown', off, true); onAutoMatch(item.dataset.v === 'position', item.dataset.v === 'pending'); });
            setTimeout(() => document.addEventListener('mousedown', off, true), 0);
        };
    }
    // NOT `onclick = mergeAll` — the click Event would land in mergeAll's first
    // parameter (concurrency), and being truthy it survives `|| 3`, making
    // Math.min(Event, n) → NaN → Array.from({length:NaN}) → zero workers → the
    // whole Merge All silently no-ops. Bit us live; see the guard in mergeAll too.
    document.getElementById('fs-mergeall').onclick = () => mergeAll();
    document.querySelector('#fs-hdr [data-act="clearall"]').onclick = () => clearEverything();
    document.getElementById('fs-clear').onclick = e => openClearMenu(e.currentTarget, [
        ['Clear all', 'Empty the pool and remove every group', () => { clearMerged(); clearBoard(); clearPool(); renderAll(); }],
        '-',
        ['Clear pool', 'Remove the recordings in the pool\nThe grouped ones stay.', () => { clearPool(); renderAll(); }],
        ['Clear groups', 'Dissolve every group\nAll the recordings go back to the pool.', () => { clearBoard(); renderAll(); }],
        ['Clear merged', 'Remove the groups already merged\nTheir recordings leave the board; the merged-away ones no longer exist in MusicBrainz.', () => { clearMerged(); renderAll(); }],
    ]);
    // wrapper, not a bare reference: onclick hands the click Event to the first
    // parameter, which has bitten this script before (#503, mergeAll's NaN)
    document.getElementById('fs-collapseall').onclick = () => toggleCollapseAll();
    document.getElementById('fs-expandall-deep').onclick = () => toggleExpandAllDeep();
    wirePool(document.getElementById('fs-body'), setPoolCollapsed);
    document.getElementById('fs-runsum').addEventListener('click', e => {
        if (e.target.classList.contains('fs-runclose')) { _lastRun = null; renderRunSummary(); }
    });
    // The header status texts all describe work whose detail is in the log, so
    // clicking any of them opens it — including the network pill, whose tooltip
    // already said "see Log for detail" without offering a way to get there.
    for (const id of ['fs-scope', 'fs-busy', 'fs-bgtask', 'fs-netbanner']) {
        const el = document.getElementById(id);
        if (el) {
            el.classList.add('fs-toLog');
            el.onclick = (e) => { if (e.target.classList.contains('fs-bgstop')) cancelBackground(); else openLog(); };
        }
    }
    document.getElementById('fs-rg-editions').addEventListener('change', onLoadRgEdition);
    const poolFilter = document.getElementById('fs-pool-filter');
    poolFilter.addEventListener('input', () => { STATE.poolFilter = poolFilter.value.trim(); renderPool(); });
    poolFilter.addEventListener('keydown', e => { if (e.key === 'Escape' && poolFilter.value) { e.stopPropagation(); poolFilter.value = ''; STATE.poolFilter = ''; renderPool(); } });
    {
        const chip = document.getElementById('fs-cutoff'), wrap = document.getElementById('fs-cutwrap');
        const paint = () => {
            const c = SETTINGS.matchCutoff;
            chip.querySelector('.fs-cutoff-dot').style.background = TIER_COLORS[c] || '';
            chip.querySelector('.fs-cutoff-lbl').textContent = c;
            wrap.dataset.tip = cutoffTip();
        };
        paint();
        const open = () => {
            document.querySelectorAll('.fs-cutoff-menu').forEach(m => m.remove());
            const m = document.createElement('div'); m.className = 'fs-cutoff-menu';
            m.innerHTML = MATCH_CUTOFFS.map(c => '<div class="mi' + (c === SETTINGS.matchCutoff ? ' sel' : '') + '" data-v="' + c + '"><span class="fs-cutoff-dot" style="background:' + TIER_COLORS[c] + '"></span>' + c + '</div>').join('');
            document.body.appendChild(m);
            const r = chip.getBoundingClientRect(); m.style.left = r.left + 'px'; m.style.top = (r.bottom + 3) + 'px';
            const off = e => { if (!m.contains(e.target) && !chip.contains(e.target)) { m.remove(); document.removeEventListener('mousedown', off, true); } };
            m.querySelectorAll('.mi').forEach(it => it.onmousedown = e => {
                e.preventDefault(); m.remove(); document.removeEventListener('mousedown', off, true);
                if (SETTINGS.matchCutoff === it.dataset.v) return;
                SETTINGS.matchCutoff = it.dataset.v; saveSettings(); paint(); Log.info('Match cutoff set to ' + SETTINGS.matchCutoff);
            });
            setTimeout(() => document.addEventListener('mousedown', off, true), 0);
        };
        chip.onclick = () => (document.querySelector('.fs-cutoff-menu') ? document.querySelectorAll('.fs-cutoff-menu').forEach(m => m.remove()) : open());
        chip.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chip.onclick(); } };
    }
    wireWindowChrome(document.getElementById('fs-cons'), document.getElementById('fs-hdr'), document.getElementById('fs-max'));
    wireDelegatedEvents();
}
function closeFusion() {
    FUSION_OPEN = false;
    document.querySelectorAll('.fs-cutoff-menu').forEach(m => m.remove());
    document.getElementById('fs-overlay')?.remove();
    document.removeEventListener('keydown', _fsEscHandler);
    refreshFsMax();
}
async function seedFromScope() {
    setScopeLabel('Loading…');
    busyStart('loading recordings…');
    try {
    if (SCOPE.type === 'release') {
        const { release, recordings } = await fetchReleaseRecordings(SCOPE.mbid);
        STATE.releaseInfo = release;
        recordings.forEach(r => addToPool(r));
        setScopeLabel(release ? ('Release: "' + release.title + '" · ' + release.artistCredit) : 'Release');
        renderAll();
        await maybeShowRGDropdown(SCOPE.mbid);
        enrichAllReleases(recordings, 3, scheduleBackgroundRender).catch(() => {});
        enrichPoolInBackground(recordings);
    } else if (SCOPE.type === 'release-group') {
        const { rg, recordings } = await fetchRGRecordings(SCOPE.mbid, seedPageProgress);
        STATE.rgInfo = rg;
        recordings.forEach(r => addToPool(r));
        setScopeLabel(rg ? ('Release group: "' + rg.title + '" · ' + rg.artistCredit) : 'Release group');
        enrichPoolInBackground(recordings);
    } else if (SCOPE.type === 'recording') {
        const rec = await fetchRecordingByGid(SCOPE.mbid);
        if (rec) addToPool(rec);
        setScopeLabel(rec ? ('Recording: "' + rec.title + '"') : 'Recording');
        if (rec) enrichPoolInBackground([rec]);
    } else if (SCOPE.type === 'work') {
        const { work, recordings, total } = await fetchWorkRecordings(SCOPE.mbid, seedPageProgress);
        recordings.forEach(r => addToPool(r));
        setScopeLabel('Work: ' + (work ? '"' + work.title + '"' : SCOPE.mbid)
            + ' — ' + recordings.length + (Number.isFinite(total) && total > recordings.length ? ' of ' + total : '') + ' recording(s)');
        enrichPoolInBackground(recordings);
    } else if (SCOPE.type === 'artist-recordings') {
        harvestInternalIdsFromPage();   // free ids from the visible page, independent of seeding
        const { artist, recordings, total } = await fetchArtistRecordings(SCOPE.mbid, seedPageProgress);
        recordings.forEach(r => addToPool(r));
        setScopeLabel('Artist: ' + (artist ? '"' + artist.name + '"' : SCOPE.mbid)
            + ' — ' + recordings.length + (Number.isFinite(total) && total > recordings.length ? ' of ' + total : '') + ' recording(s)'
            + (recordings.length === 0 ? ' — nothing loaded' : ''));
        enrichPoolInBackground(recordings);
    }
    } finally { busyEnd(); }
    renderAll();
}
let scopeLoad = null;
const scopeBoards = new Map();
// switch the recording board to this page's scope: the board is shared (fusion.recordings), only
// what this page shows of it (its release, folds, filter, selection) is kept per scope
const SHARED_KEYS = new Set(['recordings', 'poolOrder', 'groups']);
function enterScope(next) {
    if (!SCOPE || next.type !== SCOPE.type || next.mbid !== SCOPE.mbid) {
        closeFusion();
        cancelBackground();
        if (SCOPE) scopeBoards.set(SCOPE.type + ':' + SCOPE.mbid, { ...STATE });
        const saved = scopeBoards.get(next.type + ':' + next.mbid);
        for (const key of Object.keys(STATE)) {
            if (SHARED_KEYS.has(key)) continue;
            const val = STATE[key];
            STATE[key] = saved ? saved[key] : val instanceof Map ? new Map() : val instanceof Set ? new Set() : Array.isArray(val) ? [] : typeof val === 'string' ? '' : null;
        }
        SCOPE = next;
        resumeBackground('page changed');
    }
}
// On a phone a Fusion window fills the screen: MusicBrainz's page is wider than the phone, so the
// overlay is pinned to the visual viewport (what the person sees), and .fs-phone stacks what a
// desktop row can't hold. Re-pinned on zoom and scroll until the overlay leaves the page.
function fsPhoneFit(ov) {
    const vv = window.visualViewport;
    if (!vv) return;
    const fit = () => {
        if (!ov.isConnected) { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); return; }
        const on = vv.width < 700;
        ov.classList.toggle('fs-phone', on);
        if (!on) { ['left', 'top', 'width', 'height', 'inset'].forEach(k => ov.style.removeProperty(k)); return; }
        Object.entries({ inset: 'auto', left: vv.offsetLeft + 'px', top: vv.offsetTop + 'px', width: vv.width + 'px', height: vv.height + 'px' })
            .forEach(([k, v]) => ov.style.setProperty(k, v, 'important'));
    };
    fit(); requestAnimationFrame(() => requestAnimationFrame(fit)); [150, 400, 1000].forEach(t => setTimeout(fit, t));
    vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit);
}
const FS_PHONE_CSS = '.fs-overlay.fs-phone{-webkit-text-size-adjust:100%;text-size-adjust:100%}'
    + '.fs-phone .fs-cons{position:absolute!important;inset:0!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;min-width:0!important;min-height:0!important;margin:0!important;border:0!important;border-radius:0!important;transform:none!important}'
    + '.fs-phone .fs-hdr{flex-wrap:wrap;cursor:default;padding:8px 10px;position:relative}.fs-phone .fs-hl{flex-basis:100%;padding-right:38px;box-sizing:border-box;min-height:24px}'
    + '.fs-phone .fs-ctr:not(.fs-on):has(>b:empty){display:none}.fs-phone .fs-ctrs{gap:8px;flex-wrap:wrap}.fs-phone .fs-ctr.fs-on{width:auto;height:30px;padding:0 6px;gap:4px;grid-auto-flow:column;border:1px solid var(--mbu-border);border-radius:6px}'
    + '.fs-phone .fs-ctr.fs-on::after{content:"\\25BE";font-size:11px;color:var(--mbu-text-weak)}.fs-phone .fs-ctr b{right:-6px;top:-6px}'
    + '.fs-clear-menu .fs-mn{min-width:16px;text-align:right;font-weight:700;color:var(--mbu-accent,#7b4fa0)}.fs-clear-menu .mi svg{flex:none}.fs-phone .fs-hr .fs-cons-x{width:32px;height:30px;font-size:15px}'
    + '.fs-phone #fs-close,.fs-phone #fs-em-close{position:absolute;top:4px;right:6px;width:34px;height:34px;font-size:20px;color:var(--mbu-text,inherit);opacity:1}'
    + '.fs-phone .fs-colhdr{flex-wrap:wrap;padding:8px 10px}.fs-phone .fs-poolsort{flex-wrap:wrap;padding:6px 10px}'
    + '.fs-phone .fs-pool{width:auto;right:0}.fs-phone .fs-poolfilter{max-width:none}'
    + '.fs-phone .fs-note,.fs-phone #fs-max,.fs-phone #fs-em-max{display:none}.fs-phone .fs-ftr{flex-wrap:wrap;padding:8px 10px}';
async function openFusion() {
    // no wait for a load the add menu started: a big one runs for minutes, and the click looked dead all
    // that time. The window opens at once with the load's progress in its header; the pool fills when it lands
    const next = detectScope();
    if (!next) return;
    enterScope(next);
    if (FUSION_OPEN) return;
    FUSION_OPEN = true;
    document.getElementById('fs-em-overlay')?.remove();
    fsStyle();
    buildShell();
    if (_scopeBaseLabel) setScopeLabel(_scopeBaseLabel);
    renderBusy(); setBgTask(_bgLabel); renderNetBanner();   // work already running when the window opened
    renderAll();
    // recordings added while the window was closed: the RG-edition picker wasn't there to fill
    if (SCOPE.type === 'release' && STATE.poolOrder.length) maybeShowRGDropdown(SCOPE.mbid).catch(() => {});
}

/* ── Merge any entity type (#908) ────────────────────────────────────────────
   A pool and any number of groups per mergeable type, kept in GM storage so
   every tab and window sees the same board (GM_addValueChangeListener repaints
   the others). Nothing here touches MB's own merge queue until a group is
   merged: then its members go through /<type>/merge_queue and the merge form,
   the recording board's path, one at a time under withMergeLock. Entities come
   in from the add menu (Ctrl+click or middle-click on Fusion's corner icon:
   this page's entity and its related ones) or by pasting a URL into the
   window. A group's
   busy state lives in this tab only, so a closed tab never leaves one stuck. */
const EM_KEY = 'fusion.merge';
const EM_TYPES = [['artist', 'Artists'], ['release-group', 'Release groups'], ['release', 'Releases'], ['work', 'Works'], ['label', 'Labels'], ['place', 'Places'], ['series', 'Series'], ['event', 'Events'], ['collection', 'Collections']];
const EM_TYPE_RE = /\/(artist|release-group|release|work|label|place|series|event|collection)\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
const EM_BUSY = new Set();
function emLoad() { let s; try { s = JSON.parse(GM_getValue(EM_KEY, '') || '{}'); } catch (e) { s = {}; } if (!s || typeof s !== 'object') s = {}; s.types = s.types || {}; return s; }
let EM = emLoad();
let EM_TYPE = null;
const emT = type => EM.types[type] || (EM.types[type] = { pool: [], groups: [], current: null });
const emHas = (t, gid) => t.pool.some(x => x.gid === gid) || t.groups.some(g => g.state !== 'done' && g.members.some(x => x.gid === gid));
const emCount = () => Object.values(EM.types).reduce((n, t) => n + t.pool.length + t.groups.reduce((m, g) => m + (g.state === 'done' ? 0 : g.members.length), 0), 0);
// read the latest copy first, so a change made in another tab is never written over
function emEdit(fn) { EM = emLoad(); const r = fn(); GM_setValue(EM_KEY, JSON.stringify(EM)); emRender(); ensureLauncher(); return r; }
if (typeof GM_addValueChangeListener === 'function') GM_addValueChangeListener(EM_KEY, (k, o, n, remote) => { if (remote) { EM = emLoad(); emRender(); ensureLauncher(); } });
function emAdd(ent) {
    if (!ent || !EM_TYPES.some(x => x[0] === ent.type) || !/^[0-9a-f-]{36}$/i.test(ent.gid || '')) return 'bad';
    return emEdit(() => {
        const t = emT(ent.type);
        if (emHas(t, ent.gid)) return 'dup';
        t.pool.push({ gid: ent.gid, name: ent.name || ent.gid, dis: ent.dis || '', info: Array.isArray(ent.info) ? ent.info : null, rgGid: ent.rgGid || null });
        return 'ok';
    });
}
const EM_INC = { release: 'artist-credits+labels+media+release-groups', 'release-group': 'artist-credits+releases', work: 'artist-rels', event: '', artist: 'aliases+url-rels' };
const EM_COLS = {
    release: ['Artist', 'Format', 'Tracks', 'Country/Date', 'Label', 'Catalog#', 'Barcode'],
    'release-group': ['Artist', 'Type', 'Year', 'Releases'],
    artist: ['Type', 'Gender', 'Area', 'Begin', 'End'],
    work: ['Type', 'Language', 'ISWC', 'Writers'],
    label: ['Type', 'Area', 'Code', 'Begin', 'End'],
    place: ['Type', 'Area', 'Address'],
    series: ['Type'],
    event: ['Type', 'Date', 'Time'],
    collection: ['Type', 'Entity type', 'Entities', 'Collaborators', 'Privacy'],
};
const emAc = j => (j['artist-credit'] || []).map(c => (c.name || (c.artist && c.artist.name) || '') + (c.joinphrase || '')).join('');
function emInfo(type, j) {
    const ls = j['life-span'] || {}, uniq = a => [...new Set(a.filter(Boolean))].join(', ');
    switch (type) {
        case 'release': {
            const media = j.media || [], ev = (j['release-events'] || []).map(e => [e.area && (e.area['iso-3166-1-codes'] || [])[0], e.date].filter(Boolean).join(' '));
            const fmts = {}; media.forEach(m => { const k = m.format || 'Medium'; fmts[k] = (fmts[k] || 0) + 1; });
            return [emAc(j), Object.entries(fmts).map(([k, n]) => (n > 1 ? n + '×' : '') + k).join(' + '), media.map(m => m['track-count']).join(' + '),
                uniq(ev.length ? ev : [[j.country, j.date].filter(Boolean).join(' ')]), uniq((j['label-info'] || []).map(l => l.label && l.label.name)), uniq((j['label-info'] || []).map(l => l['catalog-number'])), j.barcode || ''];
        }
        case 'release-group': {
            // inc=releases lists at most 25; a browse (no releases) leaves the count out, so the entry is fetched again
            const rels = j.releases, base = [emAc(j), [j['primary-type']].concat(j['secondary-types'] || []).filter(Boolean).join(' + '), (j['first-release-date'] || '').slice(0, 4)];
            return Array.isArray(rels) ? base.concat(rels.length >= 25 ? '25+' : String(rels.length)) : base;
        }
        case 'artist': return [j.type, j.gender, j.area && j.area.name, ls.begin, ls.end || (ls.ended ? '(ended)' : '')];
        case 'work': return [j.type, uniq(j.languages || [j.language]), uniq(j.iswcs || []), uniq((j.relations || []).filter(r => /composer|lyricist|writer/.test(r.type)).map(r => r.artist && r.artist.name))];
        case 'label': return [j.type, j.area && j.area.name, j['label-code'] ? 'LC ' + j['label-code'] : '', ls.begin, ls.end];
        case 'place': return [j.type, j.area && j.area.name, j.address];
        case 'event': return [j.type, [ls.begin, ls.end && ls.end !== ls.begin ? ls.end : ''].filter(Boolean).join(' – '), j.time];
        default: return [j.type];
    }
}
const EM_FETCHING = new Set();
async function emFetch(type, gid) {
    if (type === 'collection') {
        // ws/js/entity does not support collections; the owner's merge link has its internal ID.
        const r = await mbnFetch('/collection/' + gid, { headers: { Accept: 'text/html' } });
        if (!r.ok) throw new Error('Collection page: HTTP ' + r.status);
        const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
        const a = doc.querySelector('a[href*="/collection/merge_queue?"]');
        const id = a && new URL(a.getAttribute('href'), location.origin).searchParams.get('add-to-merge');
        const name = doc.querySelector('h1')?.textContent.trim();
        if (!id || !name) throw new Error('Collection cannot be merged: sign in as its owner');
        _idCache.set(gid, Number(id));
        // The owner-only form exposes stable fields even for private collections, which ws/2 cannot read without OAuth.
        const edit = await mbnFetch('/collection/' + gid + '/own_collection/edit', { headers: { Accept: 'text/html' } });
        if (!edit.ok) throw new Error('Collection details: HTTP ' + edit.status);
        const edoc = new DOMParser().parseFromString(await edit.text(), 'text/html');
        const select = edoc.querySelector('select[name="edit-list.type_id"]');
        const option = select && select.querySelector('option[selected]');
        const privacy = edoc.querySelector('input[name="edit-list.public"]');
        const count = doc.querySelector('#sidebar dd.type + dt + dd');
        const data = [...edoc.querySelectorAll('script[type="application/json"]')].map(s => { try { return JSON.parse(s.textContent); } catch (_) { return null; } }).find(j => j?.form?.field?.collaborators);
        const collabs = data?.form?.field?.collaborators?.field;
        if (!option || !privacy || !count || !Array.isArray(collabs)) throw new Error('Collection details unavailable');
        const types = { 1: 'Release', 2: 'Release', 3: 'Release', 4: 'Event', 5: 'Event', 6: 'Event', 7: 'Area', 8: 'Artist', 9: 'Instrument', 10: 'Label', 11: 'Place', 12: 'Recording', 13: 'Release group', 14: 'Series', 15: 'Work', 16: 'Genre', 17: 'Recording' };
        return { name, dis: '', info: [option.textContent.trim(), types[option.value] || '', count.textContent.trim(), String(collabs.length), privacy.checked ? 'Public' : 'Private'] };
    }
    const inc = EM_INC[type];
    const j = await wsGet('/ws/2/' + type + '/' + gid + '?fmt=json' + (inc ? '&inc=' + inc : ''));
    const d = { name: j.title || j.name || gid, dis: j.disambiguation || '', info: emInfo(type, j).map(v => v == null ? '' : String(v)) };
    if (type === 'release') d.rgGid = (j['release-group'] || {}).id || null;
    if (type === 'artist') d.aliases = [...new Set((j.aliases || []).map(a => a.name).filter(Boolean))];   // #1007
    if (type === 'artist') d.urls = [...new Set((j.relations || []).map(r => r.url && r.url.resource).filter(Boolean))];   // links shared between artists
    return d;
}
/* #1007: is a member's name an alias of another member? Exact: the name equals one of the other's aliases,
   case, accents and punctuation folded. Near: every word of the name is in one alias (Julio Fontalvo in
   "Julio Fontalvo Caro"). Per member, the best hit on any other member, exact first. */
const emNorm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
function emAliasHits(members) {
    const hits = new Map();
    for (const x of members) {
        const n = emNorm(x.name), words = n.split(' ');
        if (!n) continue;
        let best = null;
        for (const y of members) {
            if (y === x || !Array.isArray(y.aliases) || emNorm(y.name) === n) continue;
            for (const a of y.aliases) {
                const an = emNorm(a);
                if (an === n) { best = { of: y, alias: a, exact: true }; break; }
                if (!best && words.length > 1) { const aw = new Set(an.split(' ')); if (words.every(w => aw.has(w))) best = { of: y, alias: a, exact: false }; }
            }
            if (best && best.exact) break;
        }
        if (best) hits.set(x.gid, best);
    }
    return hits;
}
// entries added without details (an album artist from the add menu, say) get them on first show
function emFillMissing(type) {
    const t = emT(type), need = t.pool.concat(...t.groups.filter(g => g.state !== 'done').map(g => g.members)).filter(x => (!x.info || x.info.length < (EM_COLS[type] || []).length || (type === 'artist' && (!Array.isArray(x.aliases) || !Array.isArray(x.urls)))) && !EM_FETCHING.has(x.gid));   // #1007: older artist entries get their aliases
    need.forEach(x => EM_FETCHING.add(x.gid));
    (async () => {
        for (const x of need) {
            let d; try { d = await emFetch(type, x.gid); } catch (e) { Log.warn('Merge pool: no details for ' + type + ' ' + x.gid + ': ' + e.message); continue; }
            emEdit(() => { const u = emT(type); for (const y of u.pool.concat(...u.groups.map(g => g.members))) if (y.gid === x.gid) Object.assign(y, d); });
        }
    })();
}
async function emAddByUrl(text) {
    const m = (text || '').match(EM_TYPE_RE) || ((text || '').match(/^\s*([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\s*$/i) ? [null, EM_TYPE, text.trim()] : null);
    if (!m) { mbuToast('Paste a MusicBrainz entity URL or MBID'); return; }
    const type = m[1].toLowerCase(), gid = m[2].toLowerCase();
    let d;
    try { d = await emFetch(type, gid); }
    catch (e) { Log.warn('Merge pool: could not read ' + type + ' ' + gid + ': ' + e.message); mbuToast('Not found: ' + gid); return; }
    EM_TYPE = type;
    const r = emAdd(Object.assign({ type, gid }, d));
    if (r === 'dup') mbuToast('Already here');
}
// #1050: MB's release-group merge pages live under /release_group/ (its controller's namespace); /release-group/merge_queue reads merge_queue as an MBID and answers 400
const emPath = type => type === 'release-group' ? 'release_group' : type;
function emMerge(type, gid) {
    const t = emT(type), g = t.groups.find(x => x.id === gid);
    if (!g || EM_BUSY.has(g.id) || g.state === 'done' || g.members.length < 2) return Promise.resolve();
    if (type === 'release' && !g.strategy) { Log.info('Merge skipped: group ' + g.id + ' has no medium strategy chosen'); return Promise.resolve(); }
    const target = g.members.some(x => x.gid === g.target) ? g.target : g.members[0].gid;
    const strategy = g.strategy, note = ((g.note || '').trim() || emAutoNote(type, g)) + '\n\n' + (GM_info.script.name || 'Fusion') + ' v' + VERSION + ' by majkinetor - ' + HELP_URL, members = g.members.map(x => x.gid);
    EM_BUSY.add(g.id); emRender();
    Log.info('▶ Merge ' + type + ' group ' + g.id + ': ' + g.members.map(x => x.name + (x.gid === target ? ' (kept)' : '')).join(', '));
    Log.keep();
    const set = patch => emEdit(() => { const h = emT(type).groups.find(x => x.id === g.id); if (h) Object.assign(h, patch); });
    return (async () => {
        if (type === 'collection') await Promise.all(members.filter(x => !_idCache.get(x)).map(x => emFetch(type, x)));
        const ids = await ensureInternalIds(members, type);
        const targetId = ids[members.indexOf(target)];
        return withMergeLock(async () => {
            const gr = await mbWeb('GET', location.origin + '/' + emPath(type) + '/merge_queue?' + ids.map(id => 'add-to-merge=' + id).join('&'), null, { Accept: 'text/html' });
            if (gr.status < 200 || gr.status >= 400) throw new Error('merge_queue GET failed: HTTP ' + gr.status);
            const mergeUrl = gr.finalUrl || (location.origin + '/' + emPath(type) + '/merge');
            // keep what MB's form fills in (a release's medium order, say), then set the members, the target and the note
            const form = [...new DOMParser().parseFromString(gr.responseText || '', 'text/html').querySelectorAll('form')].find(f => f.querySelector('[name="merge.target"]'));
            if (!form) throw new Error('MB did not show its merge form — are you logged in?');
            const body = new URLSearchParams();
            for (const f of form.querySelectorAll('input[name],select[name],textarea[name]')) {
                if (/^merge\.(merging\.\d+|target|edit_note|make_votable)$/.test(f.name)) continue;
                if ((f.type === 'radio' || f.type === 'checkbox') && !f.checked) continue;
                if (f.type === 'submit' || f.type === 'button') continue;
                if (f.name === 'merge.merge_strategy' && strategy) continue;
                // append: every release's mediums start at 1, and MB's page renumbers them in JS; do the same, in form order
                const mp = f.name.match(/^merge\.medium_positions\.map\.(\d+)\.position$/);
                if (mp && strategy !== '2') { body.append(f.name, String(+mp[1] + 1)); continue; }
                body.append(f.name, f.tagName === 'SELECT' ? (f.value || (f.options[0] && f.options[0].value) || '') : f.value);
            }
            if (strategy) body.append('merge.merge_strategy', strategy);
            ids.forEach((id, i) => body.append('merge.merging.' + i, String(id)));
            body.append('merge.target', String(targetId));
            body.append('merge.edit_note', note);
            const pr = await mbWeb('POST', mergeUrl, body.toString(), { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'text/html' });
            if (pr.status >= 400) throw new Error('merge POST failed: HTTP ' + pr.status);
            const landed = pr.finalUrl || '', lm = landed.match(EM_TYPE_RE);
            Log.info('  POST landed at ' + landed);
            if (!lm || lm[1].toLowerCase() !== type) {
                // the form's own messages; the page's banners (unsupported browser, …) say nothing about the merge
                const doc = new DOMParser().parseFromString(pr.responseText || '', 'text/html');
                const err = [...doc.querySelectorAll('#page form .error, #page form .errors li, #page .error:not(.banner)')].map(x => x.textContent.trim()).filter(Boolean).join(' · ');
                Log.warn('  merge page said: ' + (err || '(nothing)') + ' — fields sent: ' + [...body.keys()].join(', '));
                throw new Error(err ? err.trim().slice(0, 300) : 'MB did not create the merge (landed on ' + (landed || 'an unknown page') + ')');
            }
            return landed;
        });
    })().then(url => { Log.ok('✓ Merged ' + type + ' group → ' + url); set({ state: 'done', error: null, mergedUrl: url });
        // #982: Auto clear merged, as on the recording board
        if (SETTINGS.autoClearMerged !== false) setTimeout(() => emEdit(() => { const t = emT(type); t.groups = t.groups.filter(x => !(x.id === g.id && x.state === 'done')); }), 3000); },
        e => { Log.error('✗ Merge failed for ' + type + ' group: ' + e.message); set({ state: 'error', error: e.message }); })
        .finally(() => { EM_BUSY.delete(g.id); emRender(); });
}
/* ── The launcher, the counters and the add menu (#908) ──────────────────────
   Opening a board loads nothing: what goes in comes from the add menu
   (Ctrl+click or middle-click on the corner icon), which offers this page's
   entity and the related ones (a release: itself, its recordings, its release
   group, its album artists). Every type with something waiting shows as an
   icon with its count, beside the corner icon and in each window's title; a
   click on one opens that type's board. */
const EM_ALL = [['recording', 'Recordings']].concat(EM_TYPES);
const emLabel = type => (EM_ALL.find(x => x[0] === type) || [type, type])[1];
const emOne = type => type === 'series' ? 'series' : type === 'release-group' ? 'release group' : emLabel(type).toLowerCase().replace(/s$/, '');
function poolCount(type) {
    // what the board shows: the pool and the groups not yet merged. STATE.recordings also holds recordings
    // Mission Control lent for its findings, which never went on the board, so its size overcounts
    if (type === 'recording') return STATE.poolOrder ? new Set(STATE.poolOrder.concat(STATE.groups.filter(g => g.state !== 'done').flatMap(g => g.memberGids))).size : 0;
    const u = EM.types[type];
    return u ? u.pool.length + u.groups.filter(g => g.state !== 'done').reduce((m, g) => m + g.members.length, 0) : 0;
}
const entSvg = (type, size = 14) => '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (MBU_ENT_ICONS[type] || '') + '</svg>';
function ctrHtml(k, on) {
    const n = poolCount(k);
    return '<span class="fs-ctr' + (on ? ' fs-on' : '') + '" role="button" tabindex="0" data-type="' + k + '" data-tip="' + emLabel(k) + '\n' + n + ' to merge\nClick: open\nRight-click: clear this pool; grouped entries stay">'
        + entSvg(k, 16) + '<b>' + (n ? (n > 99 ? '99+' : n) : '') + '</b></span>';
}
// #908: a window's title, Fusion's own icon, the text of every type stacked in one cell (only the current
// one shows), so the counters after it never move when the type changes
function fsTitle(cur) {
    return '<img class="fs-ticon" src="' + ICON_URL + '" alt="" draggable="false"><span class="fs-ttlg">' + EM_ALL.map(([k, l]) => '<span data-type="' + k + '"' + (k === cur ? ' class="fs-on"' : '') + '>Fusion — Merge ' + l + entSvg(k, 16) + '</span>').join('') + '</span>';
}
// #908: Group all, an icon in every pool's header: the selection, or the pool as filtered, in one new group
function fsGroupAllBtn(id, tip) {
    return '<button type="button" class="fs-grpall"' + (id ? ' id="' + id + '"' : '') + ' data-act="newgroup" data-tip="' + tip + '">'
        + '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="2.5"/>'
        + '<rect x="4.5" y="4.5" width="2.5" height="2.5" fill="currentColor" stroke="none"/><rect x="9" y="4.5" width="2.5" height="2.5" fill="currentColor" stroke="none"/>'
        + '<rect x="4.5" y="9" width="2.5" height="2.5" fill="currentColor" stroke="none"/><rect x="9" y="9" width="2.5" height="2.5" fill="currentColor" stroke="none"/></svg></button>';
}
// #908: the pool header's +, which unrolls into a paste field over the whole header
function fsAddField(id, placeholder, tip) {
    return '<button type="button" class="fs-addbtn" data-tip="' + tip + '">+</button><input type="text" class="fs-addin" id="' + id + '" placeholder="' + placeholder + '">';
}
function wireAddField(hdr, onAdd) {
    const btn = hdr.querySelector('.fs-addbtn'), inp = hdr.querySelector('.fs-addin');
    const fold = () => { inp.value = ''; hdr.classList.remove('fs-adding'); };
    btn.onclick = () => { hdr.classList.add('fs-adding'); inp.focus(); };
    // pasting is the action: the value updates a tick after the paste event
    inp.addEventListener('paste', () => setTimeout(() => { if (inp.value.trim()) onAdd(inp); }, 0));
    inp.addEventListener('keydown', e => {
        if (e.key === 'Enter' && inp.value.trim()) onAdd(inp);
        else if (e.key === 'Escape') { e.stopPropagation(); fold(); }
    });
    inp.addEventListener('blur', () => { if (!inp.value.trim()) fold(); });
}
// #908: Clear ▾, a menu of what to clear
function openClearMenu(btn, items) {
    if (document.querySelector('.fs-clear-menu')) { document.querySelectorAll('.fs-clear-menu').forEach(m => m.remove()); return; }
    const m = document.createElement('div'); m.className = 'fs-cutoff-menu fs-clear-menu';
    m.innerHTML = items.map((it, i) => it === '-' ? '<div class="fs-msep"></div>' : '<div class="mi" data-i="' + i + '" data-tip="' + it[1] + '">' + it[0] + '</div>').join('');
    document.body.appendChild(m);
    const r = btn.getBoundingClientRect(); m.style.left = Math.max(4, r.right - m.offsetWidth) + 'px'; m.style.top = (r.bottom + 3) + 'px';
    const off = e => { if (!m.contains(e.target) && !btn.contains(e.target)) { m.remove(); document.removeEventListener('mousedown', off, true); } };
    document.addEventListener('mousedown', off, true);
    m.onclick = e => { const mi = e.target.closest('.mi'); if (!mi) return; m.remove(); document.removeEventListener('mousedown', off, true); items[+mi.dataset.i][2](); };
}
function emCounters(cur) {
    // every type, empty ones too, so an empty board can be opened; recordings only where there's a scope
    const ks = EM_ALL.map(x => x[0]).filter(k => k === cur || k !== 'recording' || detectScope());
    return '<span class="fs-ctrs">' + ks.map(k => ctrHtml(k, k === cur)).join('') + '</span>';
}
function emCountersWire(hdr) {
    if (!hdr) return;
    const go = e => {
        const c = e.target.closest('.fs-ctr'); if (!c) return; e.stopPropagation(); e.preventDefault();
        // on a phone only the current type shows; it opens a menu of every type
        if (c.closest('.fs-phone')) {
            const ks = [...c.parentNode.querySelectorAll('.fs-ctr')].map(x => x.dataset.type);
            openClearMenu(c, ks.map(k => { const n = poolCount(k); return [entSvg(k, 16) + '<span style="flex:1">' + emLabel(k) + '</span><b class="fs-mn">' + (n || '') + '</b>', '', () => openPool(k)]; }));
            return;
        }
        openPool(c.dataset.type);
    };
    hdr.addEventListener('click', go);
    hdr.addEventListener('contextmenu', clearPoolFromCounter);
    hdr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') go(e); });
}
function clearPoolFromCounter(e) {
    const c = e.target.closest('.fs-ctr'); if (!c) return false;
    e.preventDefault(); e.stopPropagation();
    const type = c.dataset.type;
    if (type === 'recording') { clearPool(); renderAll(); }
    else {
        if (EM_TYPE === type) EM_SEL.clear();
        emEdit(() => { const t = emT(type); Log.info('Clear ' + type + ' pool: removed ' + t.pool.length + ' entries'); t.pool = []; });
    }
    mbuToast(emLabel(type) + ' pool cleared');
    return true;
}
function refreshCounters() {
    const emOv = document.getElementById('fs-em-overlay');
    document.querySelectorAll('.fs-hdr .fs-ctrs').forEach(c => { c.outerHTML = emCounters(emOv && emOv.contains(c) ? EM_TYPE : 'recording'); });
    const lc = document.getElementById('fs-launch-ctrs');
    if (lc) {
        lc.innerHTML = EM_ALL.map(x => x[0]).filter(k => poolCount(k) && (k !== 'recording' || detectScope())).map(k => ctrHtml(k, false)).join('');
        lc.classList.toggle('fs-lv', mbuShared('cornerFlow') === 'row');   // icons in a row: the counters stack above
    }
}
function openPool(type) {
    document.getElementById('fs-addmenu')?.remove();
    if (type === 'recording') { document.getElementById('fs-em-overlay')?.remove(); refreshFsMax(); if (detectScope()) openFusion(); }
    else openEntities(type);
}
// a maximized window hides the page's dock and corner icons, as Platform Check's does
function refreshFsMax() {
    const on = [...document.querySelectorAll('.fs-cons.fs-maximized')].some(c => c.isConnected);
    if (on) document.documentElement.dataset.fsMax = '1'; else delete document.documentElement.dataset.fsMax;
}
function ensureLauncher() {
    if (!detectScope() && !EM_TYPE_RE.test(location.pathname) && !EM_ALL.some(([k]) => poolCount(k))) { document.getElementById('fs-launch')?.remove(); return; }
    let btn = document.getElementById('fs-launch');
    if (!btn) {
        fsStyle();
        btn = el('button', 'fs-launch'); btn.id = 'fs-launch'; btn.type = 'button';
        const img = document.createElement('img'); img.src = ICON_URL; img.alt = ''; btn.appendChild(img);
        const lc = el('span', 'fs-lctrs'); lc.id = 'fs-launch-ctrs'; btn.appendChild(lc);
        const dots = el('span', 'mbu-dock-dots fs-ldots'); dots.innerHTML = '<i></i><i></i><i></i>'; btn.appendChild(dots);   // while a load has counted nothing yet
        btn.dataset.tip = 'Fusion — merge\nClick: open\nRight-click: settings\nCtrl+click / middle-click: add from this page';   // icon-only: the tooltip carries the name
        btn.dataset.mbCorner = 'br'; btn.dataset.mbCornerOrder = '30'; btn.dataset.mbCornerLabel = 'Fusion';
        btn.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });   // no autoscroll
        btn.addEventListener('auxclick', e => { if (e.button === 1) { e.preventDefault(); openAddMenu(btn); } });
        btn.onclick = e => {
            const c = e.target.closest('.fs-ctr'); if (c) { openPool(c.dataset.type); return; }
            if (e.ctrlKey || e.metaKey) { openAddMenu(btn); return; }
            if (detectScope() && (scopeLoad || poolCount('recording') || !emCount())) openFusion(); else openEntities();
        };
        btn.oncontextmenu = e => { if (clearPoolFromCounter(e)) return; e.preventDefault(); if (document.getElementById('fs-settings')) document.getElementById('fs-settings').remove(); else openSettings(btn); };
        document.body.appendChild(btn);
        mbRestackCorner('br');
    }
    refreshCounters();
    launchBusy();
}
// The launcher while the add menu loads recordings: the dock's loading look, three dots and then the count so
// far, fading; on a launcher outside the dock the same dots and a fading count by its corner. Without it a load of
// a thousand recordings showed nothing for minutes, the counters only appearing once all had arrived
let _launchLoaded = 0;
function launchBusy() {
    const b = document.getElementById('fs-launch'); if (!b) return;
    const on = !!scopeLoad, st = on ? (_launchLoaded ? String(_launchLoaded) : '···') : '';
    if (on !== b.hasAttribute('data-mbu-busy')) { if (on) b.dataset.mbuBusy = ''; else delete b.dataset.mbuBusy; }
    if ((b.dataset.mbCornerStatus || '') !== st) { if (st) b.dataset.mbCornerStatus = st; else delete b.dataset.mbCornerStatus; mbuRestackSoon(); }
}
// what the add menu offers on this page: [type, label, ticked]; the page's own entity starts ticked
function addMenuOptions() {
    const sc = detectScope(), m = location.pathname.match(EM_TYPE_RE);
    if (sc && sc.type === 'release') return { gid: sc.mbid, o: [['release', 'This release', 1], ['recording', 'Its recordings', 0], ['release-group', 'Its release group', 0], ['artist', 'Its album artists', 0]] };
    if (sc && sc.type === 'release-group') return { gid: sc.mbid, o: [['release-group', 'This release group', 1], ['recording', 'Recordings of its releases', 0], ['release', 'Its releases', 0], ['artist', 'Its artists', 0]] };
    if (sc && sc.type === 'recording') return { gid: sc.mbid, o: [['recording', 'This recording', 1], ['artist', 'Its artists', 0]] };
    if (sc && sc.type === 'work') return { gid: sc.mbid, o: [['work', 'This work', 1], ['recording', 'Its recordings', 0]] };
    if (sc && sc.type === 'artist-recordings') return { gid: sc.mbid, o: [['artist', 'This artist', 1], ['recording', 'Its recordings', 0], ['work', 'Its works', 0], ['release', 'Its releases', 0], ['release-group', 'Its release groups', 0]] };
    if (m) { const t = m[1].toLowerCase(); return { gid: m[2].toLowerCase(), o: [[t, 'This ' + emOne(t), 1]] }; }
    return { gid: null, o: [] };
}
// the button that opens the add menu: a phone has no Ctrl+click on the icon; only when the page has something to add
function addPageBtn(empty) {
    if (!addMenuOptions().o.length) return '';
    return '<button type="button" class="fs-btn fs-addpage' + (empty ? ' fs-addpage-e' : '') + '" data-tip="Add from this page\nWhat Ctrl+click on Fusion’s icon offers: this page’s entity and what it lists">＋ Add from this page</button>';
}
// an empty pool's hint: the button when the page has something to add, and no Ctrl+click on touch
function emptyAddHint(desk) {
    const b = addPageBtn(true);
    if (b) return '<div class="fs-addpage-w">' + b + '</div>or paste a URL above.';
    return matchMedia('(pointer:coarse)').matches ? '<br>Paste a URL above, or open Fusion on a page that has one to add.' : '<br>' + desk;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.fs-addpage'); if (!b) return; e.preventDefault(); e.stopPropagation(); openAddMenu(b); });
function openAddMenu(anchor) {
    const old = document.getElementById('fs-addmenu'); if (old) { old.remove(); return; }
    const { o, gid } = addMenuOptions();
    if (!o.length) { mbuToast('Nothing on this page to merge'); return; }
    fsStyle();
    const m = el('div', 'fs-addmenu'); m.id = 'fs-addmenu';
    m.style.cssText = 'position:fixed;z-index:2147483647;background:var(--mbu-bg);border:1px solid var(--mbu-border);border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.2);padding:8px 10px;font-size:12px;color:var(--mbu-text);min-width:210px';
    m.innerHTML = '<div class="fs-am-t">Add to Fusion</div>'
        + o.map(([k, l, on], i) => { const n = poolCount(k); return '<label><input type="checkbox" data-i="' + i + '"' + (on ? ' checked' : '') + '>' + entSvg(k, 15) + '<span>' + l + '</span>' + (n ? '<i>' + n + ' in pool</i>' : '') + '</label>'; }).join('')
        + '<div class="fs-am-b"><button type="button" data-a="cancel">Cancel</button><button type="button" class="fs-am-go" data-a="add">Add</button></div>';
    const r = (anchor || document.body).getBoundingClientRect();
    m.style.right = Math.max(4, innerWidth - r.right) + 'px';
    if (anchor && r.top < innerHeight / 2) m.style.top = (r.bottom + 4) + 'px'; else m.style.bottom = Math.max(4, innerHeight - r.top + 4) + 'px';
    document.body.appendChild(m);
    const mr = m.getBoundingClientRect(); if (mr.left < 4) m.style.right = Math.max(4, innerWidth - mr.width - 4) + 'px';
    const close = () => { m.remove(); document.removeEventListener('mousedown', out, true); document.removeEventListener('keydown', key, true); };
    const go = () => { const sel = [...m.querySelectorAll('input:checked')].map(x => o[+x.dataset.i][0]); close(); if (sel.length) addFromPage(sel, gid); };
    const out = e => { if (!m.contains(e.target) && !(anchor && anchor.contains(e.target))) close(); };
    const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } else if (e.key === 'Enter') { e.preventDefault(); go(); } };
    setTimeout(() => document.addEventListener('mousedown', out, true), 0);
    document.addEventListener('keydown', key, true);
    m.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'add') go(); else close(); });
    (m.querySelector('input:checked') || m.querySelector('input')).focus();
}
// put many entities in their pools in one write; returns { type: { ok, dup } }
function emAddMany(list) {
    return emEdit(() => {
        const res = {};
        for (const x of list) {
            const t = emT(x.type), c = res[x.type] || (res[x.type] = { ok: 0, dup: 0 });
            if (emHas(t, x.gid)) { c.dup++; continue; }
            t.pool.push({ gid: x.gid, name: x.name || x.gid, dis: x.dis || '', info: Array.isArray(x.info) ? x.info : null, rgGid: x.rgGid || null });
            c.ok++;
        }
        return res;
    });
}
async function addFromPage(sel, gid) {
    const ent = (type, j) => ({ type, gid: j.id, name: j.title || j.name, dis: j.disambiguation || '', info: emInfo(type, j).map(v => v == null ? '' : String(v)), rgGid: type === 'release' ? (j['release-group'] || {}).id || null : null });
    const acArtists = j => (j['artist-credit'] || []).map(c => c.artist).filter(a => a && a.id);
    const sc = detectScope(), here = sc ? sc.type : (location.pathname.match(EM_TYPE_RE) || [])[1]?.toLowerCase();
    const list = [], want = k => sel.includes(k), artists = new Map();
    const addArtists = j => acArtists(j).forEach(a => { if (!artists.has(a.id)) artists.set(a.id, { type: 'artist', gid: a.id, name: a.name, dis: a.disambiguation || '', info: null }); });
    Log.info('Add menu: ' + sel.join(', ') + ' from ' + location.pathname);
    try {
        if (here === 'release') {
            const j = await wsGet('/ws/2/release/' + gid + '?fmt=json&inc=artist-credits+labels+media+release-groups');
            if (want('release')) list.push(ent('release', j));
            if (want('release-group') && j['release-group']) list.push({ type: 'release-group', gid: j['release-group'].id, name: j['release-group'].title, dis: j['release-group'].disambiguation || '', info: null });
            if (want('artist')) addArtists(j);
        } else if (here === 'release-group') {
            const j = await wsGet('/ws/2/release-group/' + gid + '?fmt=json&inc=artist-credits+releases');
            if (want('release-group')) list.push(ent('release-group', j));
            if (want('artist')) addArtists(j);
            if (want('release')) {
                for (let off = 0, total = 1; off < total; off += 100) {
                    const p = await wsGet('/ws/2/release?release-group=' + gid + '&limit=100&offset=' + off + '&inc=artist-credits+labels+media&fmt=json');
                    total = p['release-count'] || 0;
                    (p.releases || []).forEach(r => list.push(Object.assign(ent('release', r), { rgGid: gid })));
                    if (!(p.releases || []).length) break;
                }
            }
        } else if (here === 'recording') {
            if (want('artist')) addArtists(await wsGet('/ws/2/recording/' + gid + '?fmt=json&inc=artist-credits'));
        } else if (here === 'artist-recordings') {
            if (want('artist')) list.push(ent('artist', await wsGet('/ws/2/artist/' + gid + '?fmt=json')));
            // #908: the artist's works, releases and release groups, browsed 100 at a time
            for (const [type, inc] of [['work', 'artist-rels'], ['release', 'artist-credits+labels+media+release-groups'], ['release-group', 'artist-credits']]) {
                if (!want(type)) continue;
                const key = type === 'release-group' ? 'release-groups' : type + 's';
                for (let off = 0, total = 1; off < total; off += 100) {
                    const pg = await wsGet('/ws/2/' + type + '?artist=' + gid + '&limit=100&offset=' + off + '&inc=' + inc + '&fmt=json');
                    total = pg[type + '-count'] || 0;
                    (pg[key] || []).forEach(x => list.push(ent(type, x)));
                    if (!(pg[key] || []).length) break;
                }
                Log.info('Add menu: ' + list.filter(x => x.type === type).length + ' ' + type + '(s) of the artist');
            }
        } else if (here && sel.includes(here)) {
            list.push(Object.assign({ type: here, gid }, await emFetch(here, gid)));
        }
    } catch (e) { Log.error('Add menu failed: ' + e.message); mbuToast('Fusion could not read this page’s entities: ' + e.message); return; }
    list.push(...artists.values());
    if (list.length) {
        const res = emAddMany(list);
        const added = Object.entries(res).filter(([, c]) => c.ok).map(([k, c]) => c.ok + ' ' + (c.ok === 1 ? emOne(k) : emLabel(k).toLowerCase()));
        Log.info('Add menu: ' + JSON.stringify(res));
        mbuToast(added.length ? 'Added ' + added.join(', ') + ' to Fusion' : 'Already in Fusion');
        if (!want('recording')) { const first = Object.keys(res).find(k => res[k].ok) || Object.keys(res)[0]; if ((document.getElementById('fs-em-overlay') || document.getElementById('fs-overlay')) && first) openEntities(first); }
    }
    if (want('recording')) loadScopeRecordings();
}
// the page's recordings onto the recording board; #908: without opening the window
async function loadScopeRecordings() {
    const sc = detectScope(); if (!sc) return;
    if (scopeLoad) { await scopeLoad; return; }
    enterScope(sc);
    const before = STATE.poolOrder.length;
    scopeLoad = seedFromScope(); _launchLoaded = 0; launchBusy();
    try { await scopeLoad; } finally { scopeLoad = null; _launchLoaded = 0; launchBusy(); }
    renderAll();
    const n = STATE.poolOrder.length - before;
    Log.info('Add menu: ' + n + ' recording(s) into the pool');
    mbuToast(n ? 'Added ' + n + ' recording' + (n === 1 ? '' : 's') + ' to Fusion' : 'The recordings are already in Fusion');
}

/* ── The entity board ─────────────────────────────────────────────────────────
   The recording board's look and handling for every other type: pool cards
   that select, drag and double-click into a group, group cards with the same
   header (count, target, a chip per compared field, note, Merge, delete) and
   rows (star for the target, the fields as columns, shared values coloured
   alike, back to the pool / remove). What differs: the chips compare the
   type's own fields, and a release picks how its mediums combine. */
const EM_SEL = new Set(), EM_EDITING = new Set(), EM_DRAFT = new Map();
let EM_FILTER = '';
const EM_WIDE = new Set(['Artist', 'Writers', 'Label', 'Address']);
function emAutoNote(type, g) {
    const target = g.members.find(x => x.gid === g.target) || g.members[0];
    if (!target) return '';
    const cols = EM_COLS[type] || [], lines = [];
    cols.forEach((c, i) => {
        const vs = g.members.map(x => x.info ? (x.info[i] || '') : '');
        if (g.members.length > 1 && vs[0] && vs.every(v => v === vs[0])) lines.push('- Same ' + c + ': ' + vs[0]);
    });
    if (type === 'release') { const rg = rgNote(releaseRG(g.members)); if (rg) lines.push('- ' + rg); }
    return 'Merge ' + g.members.length + ' ' + emLabel(type).toLowerCase() + ' into "' + target.name + '": ' + location.origin + '/' + type + '/' + target.gid + (lines.length ? '\n' + lines.join('\n') : '');
}
const emNewId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
// move entries (from the pool or open groups) into a group, a new group ('new') or back to the pool ('pool')
function emMove(gids, dest) {
    if (!gids.length) return;
    emEdit(() => {
        const t = emT(EM_TYPE), moved = [];
        for (const gid of gids) {
            let i = t.pool.findIndex(x => x.gid === gid);
            if (i >= 0) { moved.push(t.pool.splice(i, 1)[0]); continue; }
            for (const g of t.groups) {
                if (g.state === 'done' || EM_BUSY.has(g.id)) continue;
                i = g.members.findIndex(x => x.gid === gid);
                if (i >= 0) { if (g.id === dest) break; moved.push(g.members.splice(i, 1)[0]); if (g.state === 'error') { g.state = null; g.error = null; } break; }
            }
        }
        if (!moved.length) return;
        if (dest === 'pool') t.pool.push(...moved);
        else {
            let g = t.groups.find(x => x.id === dest && x.state !== 'done');
            if (!g) { g = { id: emNewId(), members: [], target: moved[0].gid, note: '' }; t.groups.push(g); }
            g.members.push(...moved);
            if (!g.members.some(x => x.gid === g.target)) g.target = g.members[0].gid;
            t.current = g.id;
        }
        t.groups = t.groups.filter(g => g.state === 'done' || g.members.length);
        t.groups.forEach(g => { if (g.members.length && !g.members.some(x => x.gid === g.target)) g.target = g.members[0].gid; });
        if (!t.groups.some(g => g.id === t.current)) t.current = null;
    });
    gids.forEach(x => EM_SEL.delete(x));
    emRender();
}
/* #edit-card: one entity group's card. ro: read only, for a merge edit's page (no target picking, drag,
   note or Merge; the header's right side is Fusion's icon, which switches to MB's own view). */
function emCardHtml(type, g, gi, ro, active) {
    const label = emLabel(type), cols = EM_COLS[type] || [];
    const link = x => '<a href="/' + type + '/' + x.gid + '" target="_blank" rel="noopener">' + escapeHtml(x.name) + '</a>';
    const busy = EM_BUSY.has(g.id), done = g.state === 'done', err = g.state === 'error', tooFew = g.members.length < 2, noStrat = type === 'release' && !g.strategy;
    const target = g.members.find(x => x.gid === g.target) || g.members[0] || {};
    // per column: how many members share each value; the chips and the row colours both come from it
    const colStats = cols.map((c, i) => {
        const vs = g.members.map(x => x.info ? (x.info[i] || '') : ''), cnt = {};
        vs.forEach(v => { if (v) cnt[v] = (cnt[v] || 0) + 1; });
        const rep = Object.entries(cnt).filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
        return { vs, rep, color: Object.fromEntries(rep.map(([v], k) => [v, 'fs-idc' + (k % 6)])) };
    });
    let chips = g.members.length > 1 ? cols.map((c, i) => {
        const { vs, rep } = colStats[i], all = vs[0] && vs.every(v => v === vs[0]);
        const cls = all ? 'hit' : rep.length ? 'partial' : '';
        const tip = all ? c + ': the same on all\n' + vs[0] : rep.length ? c + ': shared by ' + rep[0][1] + ' of ' + g.members.length + '\n' + rep[0][0] : c + ': all differ';
        return '<span class="' + cls + '" data-tip="' + escapeHtml(tip) + '">' + c + '</span>';
    }).join('') : '';
    if (type === 'release' && g.members.length > 1) chips = rgChip(releaseRG(g.members)) + chips;
    const aliasHits = type === 'artist' && g.members.length > 1 ? emAliasHits(g.members) : null;
    if (aliasHits) {
        const hs = [...aliasHits.entries()], anyExact = hs.some(([, h]) => h.exact);
        const tip = hs.length ? (anyExact ? 'Alias: a name is an alias of another' : 'Alias: a name is close to an alias of another') + '\n' + hs.map(([gid, h]) => (g.members.find(m => m.gid === gid) || {}).name + (h.exact ? ' = ' : ' ≈ ') + '“' + h.alias + '” of ' + h.of.name).join('\n')
            : g.members.some(m => !Array.isArray(m.aliases)) ? 'Alias: loading…' : 'Alias: no name is an alias of another';
        chips = '<span class="' + (hs.length ? (anyExact ? 'hit' : 'partial') : '') + '" data-tip="' + escapeHtml(tip) + '">Alias</span>' + chips;
        // links (URL relationships) that two or more members have
        const cnt = {}; g.members.forEach(m => (m.urls || []).forEach(u => { cnt[u] = (cnt[u] || 0) + 1; }));
        const shared = Object.keys(cnt).filter(u => cnt[u] > 1), loading = g.members.some(m => !Array.isArray(m.urls));
        const ltip = loading && !shared.length ? 'Links: loading…' : shared.length ? 'Links: ' + shared.length + ' shared\n' + shared.slice(0, 10).join('\n') + (shared.length > 10 ? '\n…' : '') : 'Links: none shared';
        chips = '<span class="' + (shared.length ? 'hit' : '') + '" data-tip="' + escapeHtml(ltip) + '">Links ' + (loading && !shared.length ? '…' : shared.length) + '</span>' + chips;
    }
    const hasNote = !!(g.note || '').trim();
    const mLabel = ro ? '' : busy ? '⏳ Merging…' : done ? '✓ Merged' : err ? '⚠ Retry merge' : tooFew ? MERGE_MARK + ' Merge (needs 2+)' : MERGE_MARK + ' Merge';
    const head = '<div class="fs-ghdr fs-ghdr-grid"><div class="fs-ghl">'
        + '<span class="fs-gnum" data-tip="Group ' + (gi + 1) + '\n' + g.members.length + ' ' + (g.members.length === 1 ? emOne(type) : label.toLowerCase()) + '">' + g.members.length + '</span>'
        + '<span class="fs-gt" data-tip="' + escapeHtml(target.name || '') + '">' + (target.gid ? link(target) : 'New group') + '</span></div>'
        + '<div class="fs-sig">' + chips + '</div><div class="fs-ghr">'
        + (ro ? '<button class="fs-mcopen" type="button" data-act="ro-native" data-tip="Fusion\u2019s comparison\nClick: MusicBrainz\u2019s own view" aria-label="MusicBrainz\u2019s own view"><img alt="" src="' + ICON_URL + '"></button></div></div>' : '')
        + (ro ? '' : (type === 'release' && !done ? '<select class="fs-strat' + (noStrat ? ' fs-strat-unset' : '') + '" data-act="strategy" data-tip="Mediums\nHow the releases’ mediums combine">' + (noStrat ? '<option value="" disabled selected hidden>Mediums…</option>' : '') + '<option value="1"' + (g.strategy === '1' ? ' selected' : '') + '>Append mediums</option><option value="2"' + (g.strategy === '2' ? ' selected' : '') + '>Merge mediums</option></select>' : '')
        + (done ? (g.mergedUrl ? '<a href="' + escapeHtml(g.mergedUrl) + '" target="_blank" rel="noopener">view</a>' : '')
            : '<span class="fs-note-btn' + (hasNote ? ' fs-has-note' : '') + '" data-act="edit-note" data-tip="' + (hasNote ? 'A custom edit note is set\nClick: edit it' : 'Add a custom edit note for this merge') + '">✎</span>')
        + '<button class="fs-mbtn' + (done ? ' fs-done' : err ? ' fs-err' : '') + '" type="button" data-act="merge-group"' + (busy || done || tooFew || noStrat ? ' disabled' : '') + (err ? ' data-tip="' + escapeHtml('Merge failed\n' + (g.error || '')) + '"' : noStrat && !tooFew ? ' data-tip="Choose how the mediums combine first"' : type === 'collection' ? ' data-tip="Collection merges apply immediately, without a vote"' : '') + '>' + mLabel + '</button>'
        + '<span class="fs-kill" data-act="delete-group" data-tip="' + (done ? 'Remove this group' : 'Delete this group\nIts ' + label.toLowerCase() + ' go back to the pool.') + '">🗑</span>'
        + '</div></div>');
    const colHead = cols.length ? '<div class="fs-emh"><span class="fs-emh-n">' + escapeHtml(emOne(type)) + '</span>' + cols.map(c => '<span class="fs-emc' + (EM_WIDE.has(c) ? ' fs-wide' : '') + '">' + c + '</span>').join('') + (busy || done || ro ? '<span class="fs-acts fs-emh-a"></span>' : '<span class="fs-acts fs-emh-a"><span>↩</span><span>✕</span></span>') + '</div>' : '';
    const aliasLine = x => { const h = aliasHits && aliasHits.get(x.gid); return h ? '<span class="fs-alias-sub' + (h.exact ? '' : ' fs-alias-near') + '" data-tip="' + escapeHtml((h.exact ? 'An alias of ' : 'Close to an alias of ') + h.of.name) + '">' + (h.exact ? '=' : '≈') + ' alias of ' + (h.of.gid === target.gid ? '★' : escapeHtml(h.of.name)) + ': <i>' + escapeHtml(h.alias) + '</i></span>' : ''; };
    const oldest = oldestGidOf(g.members), what = label.toLowerCase();
    // the target sorts first, as in the recordings' groups
    const rows = g.members.slice().sort((a, b) => (b.gid === target.gid) - (a.gid === target.gid)).map(x => {
        const isT = x.gid === target.gid;
        const star = isT ? '<span class="fs-star fs-star-on" data-tip="The merge target\nThis one is kept.">★</span>'
            : done || ro ? '<span class="fs-star"></span>' : '<span class="fs-star" data-act="set-target" data-tip="Make this the merge target\nThe one kept; the others merge into it.">☆</span>';
        const cells = cols.map((c, i) => {
            const v = x.info ? (x.info[i] || '') : null, cc = v ? colStats[i].color[v] : '';
            return '<span class="fs-emc' + (EM_WIDE.has(c) ? ' fs-wide' : '') + '" data-tip="' + escapeHtml(c + '\n' + (v == null ? 'loading…' : v || '—')) + '">' + (v == null ? '…' : v ? (cc ? '<span class="' + cc + '">' + escapeHtml(v) + '</span>' : escapeHtml(v)) : '') + '</span>';
        }).join('');
        return '<div class="fs-growwrap"><div class="fs-grow' + (isT ? ' fs-target-row' : '') + '"' + (busy || done || ro ? '' : ' draggable="true"') + ' data-gid="' + x.gid + '">' + star
            + '<span class="fs-t" data-tip="' + escapeHtml(x.name + (x.dis ? ' (' + x.dis + ')' : '')) + '">' + link(x) + oldestBadge(x, oldest, what) + (x.dis ? '<span class="fs-dis">(' + escapeHtml(x.dis) + ')</span>' : '') + aliasLine(x) + '</span>' + cells
            + (busy || done || ro ? '<span class="fs-acts"></span>' : '<span class="fs-acts"><span data-act="return" data-tip="Back to the pool">↩</span><span class="fs-rm-x" data-act="remove-both" data-tip="Remove from the group and the pool">✕</span></span>') + '</div></div>';
    }).join('');
    return '<div class="fs-gcard fs-gcard-manual fs-tier-manual' + (ro ? ' fs-emcard' : '') + active + '" data-g="' + g.id + '">' + head + colHead + '<div class="fs-grows">' + rows + '</div>'
        + (err && g.error ? '<div class="fs-gerr">' + escapeHtml(g.error) + '</div>' : '') + '</div>';
}
// the oldest pill needs every member's internal id: read the missing ones, then draw again
const EM_ID_ASKED = new Set();
function emResolveIds(members) {
    if (EM_TYPE === 'collection') return;
    const need = members.filter(x => !_idCache.has(x.gid) && !EM_ID_ASKED.has(x.gid));
    if (members.length < 2 || !need.length) return;
    need.forEach(x => EM_ID_ASKED.add(x.gid));
    Promise.all(need.map(x => resolveInternalId(x.gid, EM_TYPE))).then(() => emRender());
}
function emRender() {
    const ov = document.getElementById('fs-em-overlay'); if (!ov) { refreshCounters(); return; }
    const type = EM_TYPE, t = emT(type), label = emLabel(type), cols = EM_COLS[type] || [];
    emFillMissing(type);
    refreshCounters();
    ov.querySelectorAll('.fs-ttlg>span').forEach(x => x.classList.toggle('fs-on', x.dataset.type === type));
    const link = x => '<a href="/' + type + '/' + x.gid + '" target="_blank" rel="noopener">' + escapeHtml(x.name) + '</a>';
    // pool
    [...EM_SEL].forEach(g => { if (!t.pool.some(x => x.gid === g)) EM_SEL.delete(g); });
    // #908: filtered and sorted as the recordings' pool
    const q = EM_FILTER.toLowerCase(), ai = cols.indexOf('Artist');
    const shown = q ? t.pool.filter(x => [x.name, x.dis, ...(x.info || [])].join(' ').toLowerCase().includes(q)) : t.pool;
    const pc = ov.querySelector('#fs-em-pool-cnt');
    pc.textContent = q ? shown.length + ' / ' + t.pool.length : t.pool.length; pc.classList.toggle('fs-cnt-filtered', !!q);
    const rc = ov.querySelector('#fs-em-rail-cnt'); if (rc) rc.textContent = t.pool.length;
    const sorted = sortPool(shown.map(x => ({ title: x.name, artistCredit: ai >= 0 && x.info ? x.info[ai] || '' : '', x })), SETTINGS.poolSort);
    ov.querySelector('#fs-em-pool').innerHTML = q && !shown.length ? '<div class="fs-empty">No entry matches “' + escapeHtml(EM_FILTER) + '”.</div>' : t.pool.length ? sorted.map(({ rec, run }) => {
        const x = rec.x;
        const meta = x.info ? cols.map((c, i) => x.info[i]).filter(Boolean).join(' · ') : '…';
        return '<div class="fs-pcard' + (EM_SEL.has(x.gid) ? ' fs-selected' : '') + (run != null ? ' fs-run' + run : '') + '" draggable="true" data-gid="' + x.gid + '" data-tip="' + escapeHtml(x.name) + '\nClick: select · double-click or drag: into a group">'
            + '<span class="fs-grip">⠿</span><div class="fs-info"><div class="fs-t">' + link(x) + (x.dis ? '<span class="fs-dis">(' + escapeHtml(x.dis) + ')</span>' : '') + '</div><div class="fs-m">' + escapeHtml(meta) + '</div></div>'
            + '<span class="fs-rm" data-act="pool-remove" data-tip="Remove from the pool">✕</span></div>';
    }).join('') : '<div class="fs-empty">No ' + label.toLowerCase() + ' yet.' + emptyAddHint('Add them with Ctrl+click or middle-click on Fusion’s icon, or paste a URL above.') + '</div>';
    // groups
    const open = t.groups.filter(g => g.state !== 'done');
    ov.querySelector('#fs-em-groups-cnt').textContent = open.length;
    ov.querySelector('#fs-em-groups').innerHTML = t.groups.map((g, gi) => {
        const busy = EM_BUSY.has(g.id), done = g.state === 'done', err = g.state === 'error', tooFew = g.members.length < 2, noStrat = type === 'release' && !g.strategy;   // #908: no medium strategy preselected
        const target = g.members.find(x => x.gid === g.target) || g.members[0] || {};
        const active = g.id === t.current && !done ? ' fs-active' : '';
        if (EM_EDITING.has(g.id) && !done) {
            const hasNote = !!(g.note || '').trim(), draft = EM_DRAFT.has(g.id) ? EM_DRAFT.get(g.id) : (hasNote ? g.note : emAutoNote(type, g));
            return '<div class="fs-gcard fs-gcard-manual fs-tier-manual fs-emcard' + active + ' fs-editing" data-g="' + g.id + '">'
                + '<div class="fs-ghdr"><span class="fs-gt">✎ Edit note — ' + escapeHtml(target.name || 'group') + '</span><div class="fs-sp"></div>'
                + '<button class="fs-btn fs-note-save" type="button" data-act="note-save">Save</button>'
                + '<button class="fs-btn fs-note-cancel" type="button" data-act="note-cancel">Cancel</button>'
                + (hasNote ? '<button class="fs-btn fs-note-clear" type="button" data-act="note-clear" data-tip="Back to the generated note">Reset</button>' : '')
                + '</div><div class="fs-note-wrap"><textarea class="fs-note-ta" spellcheck="false" placeholder="Edit note submitted with this merge…">' + escapeHtml(draft) + '</textarea>'
                + '<div class="fs-note-hint">Replaces the auto-generated reason line. Fusion\'s attribution footer is always appended.</div></div></div>';
        }
        emResolveIds(g.members);
        return emCardHtml(type, g, gi, false, active);
    }).join('') + '<div class="fs-newgroup" id="fs-em-newgroup">+ New group — drag a pool entry here, or select some and click here</div>';
    const ready = open.filter(g => g.members.length > 1 && !EM_BUSY.has(g.id)).length;
    ov.querySelector('#fs-em-sum').innerHTML = '<b>' + open.length + '</b> group' + (open.length === 1 ? '' : 's') + ' · <b>' + ready + '</b> ready · <b>' + t.pool.length + '</b> in pool';
    const all = ov.querySelector('#fs-em-mergeall'); all.disabled = !ready; all.innerHTML = MERGE_MARK + ' Merge All (' + ready + ') →';
}
function openEntities(type) {
    closeFusion();
    document.getElementById('fs-addmenu')?.remove();
    fsStyle();
    EM = emLoad();
    const here = (location.pathname.match(EM_TYPE_RE) || [])[1];
    EM_TYPE = type || EM_TYPE || (here && here.toLowerCase()) || (EM_TYPES.find(([k]) => poolCount(k)) || EM_TYPES[0])[0];
    if (EM_TYPE === 'recording') { openPool('recording'); return; }
    document.getElementById('fs-em-overlay')?.remove();
    EM_SEL.clear();
    const ov = el('div', 'fs-overlay'); ov.id = 'fs-em-overlay';
    ov.innerHTML = '<div class="fs-cons" id="fs-em-cons"><div class="fs-hdr" id="fs-em-hdr"><div class="fs-hl"><div class="fs-title">' + fsTitle(EM_TYPE) + '</div></div>' + emCounters(EM_TYPE) + '<div class="fs-hr">' + CLEAR_ALL_BTN
        + '<button class="fs-cons-x" id="fs-em-max" type="button" data-tip="Maximize or restore">⛶</button>'
        + '<button class="fs-cons-x" id="fs-em-cfg" type="button" data-tip="Fusion\nOptions, the log, help">' + MBU_CFG_ICON + '</button><button class="fs-cons-x" id="fs-em-close" type="button" data-tip="Close">✕</button></div></div>'
        + '<div class="fs-body" id="fs-em-body"><div class="fs-col fs-pool"><div class="fs-colhdr" id="fs-em-pool-hdr"><span>Pool</span><span class="fs-cnt" id="fs-em-pool-cnt">0</span><span class="fs-sp"></span><input type="text" id="fs-em-filter" class="fs-poolfilter" placeholder="filter the pool…" data-tip="Filter by name or any column">' + fsAddField('fs-em-input', 'paste an entity URL or MBID…', 'Add to the pool\nPaste a MusicBrainz URL of any mergeable entity, or an MBID of this board’s type.') + '' + fsGroupAllBtn('', 'Group all\nThe selected entries, or the pool as filtered, in one new group') + '<span class="fs-pooltog" data-tip="Fold the pool away\nThe groups get the full width.">◀</span></div>'
        + '<div class="fs-poolsort">Sort ' + POOL_SORT_HTML + addPageBtn() + '</div><div class="fs-colbody" id="fs-em-pool"></div></div>'
        + '<div class="fs-poolrail" data-tip="Show the pool again"><span class="fs-railarrow">▶</span><span class="fs-raillabel">POOL <span id="fs-em-rail-cnt">0</span></span></div>'
        + '<div class="fs-col fs-groups"><div class="fs-colhdr">Groups <span class="fs-cnt" id="fs-em-groups-cnt">0</span><span class="fs-sp"></span><button type="button" class="fs-btn fs-clearbtn" data-act="clearmenu" data-tip="Clear the pool, the groups or the merged groups">Clear ▾</button></div><div class="fs-colbody" id="fs-em-groups"></div></div></div>'
        + '<div class="fs-ftr"><div class="fs-sum" id="fs-em-sum"></div><div class="fs-sp"></div><div class="fs-note">Merges submit directly in the background — no MB merge page involved</div><button type="button" id="fs-em-mergeall" class="fs-btn fs-primary">' + MERGE_MARK + ' Merge All (0) →</button></div></div>';
    document.body.appendChild(ov); fsPhoneFit(ov);
    const cons = ov.querySelector('#fs-em-cons'), hdr = ov.querySelector('#fs-em-hdr');
    wireWindowChrome(cons, hdr, ov.querySelector('#fs-em-max'));
    emCountersWire(hdr);
    const close = () => { ov.remove(); document.removeEventListener('keydown', esc); refreshFsMax(); };
    const esc = e => { if (e.key === 'Escape' && !document.getElementById('fs-settings') && !document.getElementById('fs-addmenu') && !e.target.closest?.('.fs-note-ta')) close(); };
    document.addEventListener('keydown', esc);
    ov.addEventListener('mousedown', e => { if (e.target === ov) close(); });
    ov.querySelector('#fs-em-close').onclick = close;
    ov.querySelector('#fs-em-cfg').onclick = e => openSettings(e.currentTarget);
    wireAddField(ov.querySelector('#fs-em-pool-hdr'), inp => { emAddByUrl(inp.value); inp.value = ''; });
    const emBody = ov.querySelector('#fs-em-body'), emFilter = ov.querySelector('#fs-em-filter');
    emFilter.value = EM_FILTER;
    emFilter.addEventListener('input', () => { EM_FILTER = emFilter.value.trim(); emRender(); });
    emFilter.addEventListener('keydown', e => { if (e.key === 'Escape' && emFilter.value) { e.stopPropagation(); emFilter.value = ''; EM_FILTER = ''; emRender(); } });
    wirePool(emBody, on => { setPoolFold(emBody, on); emRender(); });
    ov.querySelector('#fs-em-mergeall').onclick = async () => {
        const type = EM_TYPE, ids = emT(type).groups.filter(g => g.state !== 'done' && g.members.length > 1).map(g => g.id);
        for (const id of ids) await emMerge(type, id);
    };
    const pool = ov.querySelector('#fs-em-pool'), groups = ov.querySelector('#fs-em-groups');
    ov.addEventListener('change', e => {
        if (e.target.dataset.act !== 'strategy') return;
        const gk = e.target.closest('[data-g]')?.dataset.g;
        emEdit(() => { const g = emT(EM_TYPE).groups.find(x => x.id === gk); if (g) g.strategy = e.target.value; });
    });
    ov.addEventListener('input', e => { if (e.target.classList.contains('fs-note-ta')) EM_DRAFT.set(e.target.closest('[data-g]').dataset.g, e.target.value); });
    ov.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        const b = e.target.closest('[data-act]'), card = e.target.closest('[data-g]'), gk = card?.dataset.g, gid = e.target.closest('[data-gid]')?.dataset.gid;
        const act = b && !b.disabled ? b.dataset.act : null;
        if (b && b.disabled) return;
        if (act === 'strategy') return;
        if (act === 'merge-group') { emMerge(EM_TYPE, gk); return; }
        if (act === 'edit-note') { EM_EDITING.add(gk); EM_DRAFT.delete(gk); emRender(); ov.querySelector('[data-g="' + gk + '"] .fs-note-ta')?.focus(); return; }
        if (act === 'note-cancel') { EM_EDITING.delete(gk); EM_DRAFT.delete(gk); emRender(); return; }
        if (act === 'note-save' || act === 'note-clear') {
            const ta = card.querySelector('.fs-note-ta'), type = EM_TYPE;
            EM_EDITING.delete(gk); EM_DRAFT.delete(gk);
            emEdit(() => {
                const g = emT(type).groups.find(x => x.id === gk); if (!g) return;
                const v = act === 'note-clear' ? '' : (ta ? ta.value : '').trim();
                g.note = v && v !== emAutoNote(type, g).trim() ? v : '';
            });
            return;
        }
        if (act === 'pool-remove') { EM_SEL.delete(gid); emEdit(() => { const t = emT(EM_TYPE); t.pool = t.pool.filter(x => x.gid !== gid); }); return; }
        if (act === 'return') { emMove([gid], 'pool'); return; }
        if (act === 'remove-both') {
            emEdit(() => {
                const t = emT(EM_TYPE), g = t.groups.find(x => x.id === gk); if (!g) return;
                g.members = g.members.filter(x => x.gid !== gid);
                if (g.state === 'error') { g.state = null; g.error = null; }
                if (!g.members.length) t.groups = t.groups.filter(x => x !== g);
                else if (!g.members.some(x => x.gid === g.target)) g.target = g.members[0].gid;
            });
            return;
        }
        if (act === 'set-target') { emEdit(() => { const g = emT(EM_TYPE).groups.find(x => x.id === gk); if (g) g.target = gid; }); return; }
        if (act === 'delete-group') {
            EM_EDITING.delete(gk);
            emEdit(() => { const t = emT(EM_TYPE), g = t.groups.find(x => x.id === gk); if (!g) return; if (g.state !== 'done') t.pool.push(...g.members); t.groups = t.groups.filter(x => x !== g); if (t.current === gk) t.current = null; });
            return;
        }
        if (act === 'newgroup') { const t = emT(EM_TYPE), q = EM_FILTER.toLowerCase(); const g = EM_SEL.size ? [...EM_SEL] : t.pool.filter(x => !q || [x.name, x.dis, ...(x.info || [])].join(' ').toLowerCase().includes(q)).map(x => x.gid); if (!g.length) { mbuToast('Nothing in the pool to group'); return; } Log.info('Group all: ' + g.length + ' ' + EM_TYPE + '(s) into one group'); emMove(g, 'new'); return; }
        if (act === 'clearall') { clearEverything(); return; }
        if (act === 'clearmenu') {
            openClearMenu(e.target.closest('[data-act]'), [
                ['Clear all', 'Empty the pool and remove every group', () => { EM_SEL.clear(); EM_EDITING.clear(); emEdit(() => { const t = emT(EM_TYPE); t.pool = []; t.groups = []; t.current = null; }); }],
                '-',
                ['Clear pool', 'Remove the entries in the pool\nThe grouped ones stay.', () => { EM_SEL.clear(); emEdit(() => { emT(EM_TYPE).pool = []; }); }],
                ['Clear groups', 'Dissolve every group\nTheir entries go back to the pool; merged groups are removed.', () => { EM_EDITING.clear(); emEdit(() => { const t = emT(EM_TYPE); t.groups.forEach(g => { if (g.state !== 'done') t.pool.push(...g.members.filter(m => !t.pool.some(x => x.gid === m.gid))); }); t.groups = []; t.current = null; }); }],
                ['Clear merged', 'Remove the merged groups', () => emEdit(() => { const t = emT(EM_TYPE); t.groups = t.groups.filter(x => x.state !== 'done'); })],
            ]);
            return;
        }
        if (e.target.closest('#fs-em-newgroup')) { if (EM_SEL.size) emMove([...EM_SEL], 'new'); else mbuToast('Select pool entries first, or drag one here'); return; }
        const pc = e.target.closest('.fs-pcard');
        if (pc) { if (EM_SEL.has(pc.dataset.gid)) EM_SEL.delete(pc.dataset.gid); else EM_SEL.add(pc.dataset.gid); pc.classList.toggle('fs-selected', EM_SEL.has(pc.dataset.gid)); return; }
        // a group's header: the selection goes there, or the group becomes the current one
        if (card && e.target.closest('.fs-ghdr') && !e.target.closest('select')) {
            const g = emT(EM_TYPE).groups.find(x => x.id === gk); if (!g || g.state === 'done') return;
            if (EM_SEL.size) emMove([...EM_SEL], gk); else emEdit(() => { emT(EM_TYPE).current = gk; });
        }
    });
    pool.addEventListener('dblclick', e => {
        const pc = e.target.closest('.fs-pcard'); if (!pc || e.target.closest('a,[data-act]')) return;
        const t = emT(EM_TYPE), openG = t.groups.filter(g => g.state !== 'done' && !EM_BUSY.has(g.id));
        const dest = (openG.find(g => g.id === t.current) || openG[openG.length - 1] || {}).id || 'new';
        emMove([...new Set([pc.dataset.gid, ...EM_SEL])], dest);
    });
    // drag: a pool card (with the selection, if it is part of it) or a group row
    const DT = 'text/x-fs-em';
    ov.addEventListener('dragstart', e => {
        const src = e.target.closest?.('.fs-pcard, .fs-grow[draggable="true"]'); if (!src) return;
        const gid = src.dataset.gid, fromPool = src.classList.contains('fs-pcard');
        const gids = fromPool && EM_SEL.has(gid) ? [...EM_SEL] : [gid];
        e.dataTransfer.setData(DT, JSON.stringify({ from: fromPool ? 'pool' : src.closest('[data-g]').dataset.g, gids }));
        e.dataTransfer.effectAllowed = 'move';
    });
    const zoneOf = e => e.target.closest?.('#fs-em-groups [data-g], #fs-em-newgroup') || (e.target.closest?.('#fs-em-groups') ? groups : e.target.closest?.('#fs-em-pool') ? pool : null);
    const clear = () => ov.querySelectorAll('.fs-dragover').forEach(x => x.classList.remove('fs-dragover'));
    ov.addEventListener('dragover', e => {
        if (![...e.dataTransfer.types].includes(DT)) return;
        const z = zoneOf(e); if (!z) return;
        e.preventDefault(); e.dataTransfer.dropEffect = 'move';
        if (!z.classList.contains('fs-dragover')) { clear(); z.classList.add('fs-dragover'); }
    });
    ov.addEventListener('dragleave', e => { if (!ov.contains(e.relatedTarget)) clear(); });
    ov.addEventListener('drop', e => {
        const z = zoneOf(e); clear(); if (!z) return;
        let d; try { d = JSON.parse(e.dataTransfer.getData(DT)); } catch (x) { return; }
        e.preventDefault();
        const dest = z === pool ? 'pool' : z.dataset.g ? z.dataset.g : 'new';
        if (dest === d.from) return;
        emMove(d.gids, dest);
    });
    emRender();
}
// String Theory's command palette (Ctrl+K) lists these, asked again each time it opens: every board,
// what this page can add, and the open window's buttons, each run as a click on that button would
function fsPaletteCommands() {
    const out = [], sc = detectScope();
    for (const [k, l] of EM_ALL) {
        if (k === 'recording' && !sc) continue;   // the recording board belongs to a release, release group, recording, work or artist page
        const n = poolCount(k);
        out.push({ id: 'open:' + k, label: 'Open ' + l.toLowerCase(), hint: n ? n + ' to merge' : '', run: () => openPool(k) });
    }
    const { o, gid } = addMenuOptions();
    if (o.length) {
        out.push({ id: 'addmenu', label: 'Add from this page…', run: () => openAddMenu(document.getElementById('fs-launch')) });
        for (const [k, l] of o) out.push({ id: 'add:' + k, label: 'Add ' + l.charAt(0).toLowerCase() + l.slice(1), hint: poolCount(k) ? poolCount(k) + ' in pool' : '', run: () => addFromPage([k], gid) });
    }
    const cons = [...document.querySelectorAll('#fs-cons, #fs-em-cons')].find(c => c.isConnected);
    if (cons) {
        const btn = (id, label, sel) => { const b = cons.querySelector(sel); if (b && !b.disabled && b.offsetParent) out.push({ id: 'win:' + id, label, run: () => b.click() }); };
        btn('match', 'Match', '#fs-automatch');
        btn('groupall', 'Group all', '.fs-grpall');
        btn('mergeall', 'Merge all', '#fs-mergeall, #fs-em-mergeall');
        btn('collapse', (cons.querySelector('#fs-collapseall')?.textContent || '').includes('Expand') ? 'Expand all groups' : 'Collapse all groups', '#fs-collapseall');
        btn('details', 'All details', '#fs-expandall-deep');
        btn('pool', 'Fold the pool', '.fs-pooltog');
        btn('rail', 'Show the pool', '.fs-poolrail');
        btn('clearall', 'Clear everything', '[data-act="clearall"]');
        btn('max', cons.classList.contains('fs-maximized') ? 'Restore the window' : 'Maximize the window', '#fs-max, #fs-em-max');
        btn('close', 'Close the window', '#fs-close, #fs-em-close');
    }
    return out;
}
try { (window.__mbuPalette = window.__mbuPalette || {}).Fusion = fsPaletteCommands; } catch (e) { /* no palette */ }
function boot() {
    Log.info('Startup on ' + location.href);
    ensureLauncher();
    // reopen the log window if it was left open (same as apollo_editor #283)
    setTimeout(() => { try { Log.reopen(); } catch (e) {} }, 800);   // #283 reopen the log if it was left open
}
// #851: String Theory's settings open these settings on any page, whether this script runs here or not
document.addEventListener('mbu-open-settings', e => { if (e.detail === 'fusion' && !e.defaultPrevented) { e.preventDefault(); fsStyle(); const fsS = document.getElementById('fs-settings'); if (fsS) fsS.remove(); else openSettings(null); } });
if (SETTINGS_ONLY) { fsStyle(); const fsS = document.getElementById('fs-settings'); if (fsS) fsS.remove(); else openSettings(null); return; }
boot();
// Event Horizon writes <html data-mbu-page> on every redraw, the same page included: only a new value is a new page
const pageMoved = muts => muts.some(m => m.oldValue !== document.documentElement.getAttribute('data-mbu-page'));
new MutationObserver(muts => { if (!pageMoved(muts)) return; closeFusion(); document.getElementById('fs-em-overlay')?.remove(); document.getElementById('fs-addmenu')?.remove(); refreshFsMax(); ensureLauncher(); }).observe(document.documentElement, { attributes: true, attributeOldValue: true, attributeFilter: ['data-mbu-page'] });

/* ── Mission Control adapter (#680) ──────────────────────────────────────────
   Mission Control asks over document events with JSON-string details (see
   userscripts/mission_control/DEVELOP.md). On a release page a probe loads the
   release group's recordings (the slow fetch MC's Auto/Ask switch exists for),
   auto-matches them with Fusion's own settings (ISRCs and AcoustIDs are not
   enriched here: that is minutes more, the Fusion window does it), and reports
   per track of THIS release the group it falls in, with what Fusion's group
   shows: each member's artist, release and track, length, ISRCs, AcoustIDs and
   open edits, and the signals. As in the window, a group with an open edit on a
   member is dropped (#529: never proposed) and its recordings stay ungrouped; a
   track whose own recording has one says so (`pending`), like the window's pool
   badge. MC can then ask to check one group's ISRCs and
   AcoustIDs (a few requests, not the release group's), or to open it in Fusion's
   window. Apply merges the ticked tracks' groups through mergeGroup, one at a
   time (MB's merge queue is one per session). Only Open puts a group on Fusion's
   board. */
{
    // The provider follows the visible release independently of the window's saved board.
    let SCOPE = detectScope();
    const mcSend = (type, detail) => document.dispatchEvent(new CustomEvent(type, { detail: JSON.stringify(detail) }));
    const mcHello = () => SCOPE?.type === 'release' && mcSend('mc:provider', { id: 'fusion', name: 'Fusion', version: VERSION, release: SCOPE.mbid, capabilities: ['probe', 'apply', 'check', 'open', 'embed'] });
    let mcGroups = new Map();   // recording gid of this release's track -> { g, byGid }
    let mcOwn = [];             // this release's recordings, from the last probe
    let mcByGid = new Map();    // the release group's recordings, from the last probe
    const rgOfPage = () => { const a = document.querySelector('.releaseheader a[href*="/release-group/"]'); return a ? (a.getAttribute('href').match(/[0-9a-f-]{36}/) || [])[0] : null; };
    const parse = (e, what) => { if (SCOPE?.type !== 'release') return null; try { return JSON.parse(e.detail) || {}; } catch (x) { Log.warn('Mission Control ' + what + ' with unreadable detail: ' + x.message); return null; } };
    new MutationObserver(muts => {
        if (!pageMoved(muts)) return;   // a redraw of the same page keeps the probe's groups (MC's track cards read them)
        SCOPE = detectScope();
        mcGroups.clear(); mcOwn = []; mcByGid.clear(); mcCards.clear();
        mcHello();
    }).observe(document.documentElement, { attributes: true, attributeOldValue: true, attributeFilter: ['data-mbu-page'] });
    // the recordings the window knows are the ones its card, merge and AcoustID refresh read (STATE.recordings)
    const membersOf = hit => hit.g.memberGids.map(x => STATE.recordings.get(x) || hit.byGid.get(x)).filter(Boolean);
    const mcKnow = hit => hit.g.memberGids.forEach(gid => { if (!STATE.recordings.has(gid) && hit.byGid.has(gid)) STATE.recordings.set(gid, hit.byGid.get(gid)); });
    // one recording as MC's comparison shows it; rel is the release to name (this one, for our own track)
    const recInfo = (o, rel) => {
        rel = rel || o.releases[0] || {};
        return {
            gid: o.gid, title: o.title, artist: o.artistCredit || '', release: rel.title || '', pos: rel.trackNumber || null, of: rel.trackCount || null,
            more: Math.max(0, o.releases.length - 1), len: dur(o.length), ms: o.length, isrcs: o.isrcs || [], acoustids: o.acoustids, pending: !!o.editsPending,
        };
    };
    const mcFinding = r => {
        const hit = mcGroups.get(r.gid);
        const base = { key: r.gid, track: r.gid, name: r.title };
        if (!hit) return Object.assign(base, { state: 'none', matches: [], pending: !!(mcByGid.get(r.gid) || {}).editsPending });
        const members = membersOf(hit);
        return Object.assign(base, {
            state: 'new', confidence: hit.g.confidence, tier: hit.g.tier, cutoff: SETTINGS.matchCutoff,
            signals: hit.g.signalsAll, any: hit.g.signals,
            checked: { isrc: members.every(m => m.isrcsKnown), acoustid: members.every(m => m.acoustids != null) },
            why: hit.g.signals.join(', '),
            self: recInfo(hit.byGid.get(r.gid) || r, r.releases[0]),
            matches: members.filter(o => o.gid !== r.gid).map(o => recInfo(o)),
        });
    };
    document.addEventListener('mc:discover', () => { Log.info('Mission Control asked — answering as provider fusion'); mcHello(); });
    document.addEventListener('mc:probe', async e => {
        const d = parse(e, 'probe'); if (!d) return;
        if ((d.release && d.release !== SCOPE.mbid) || (d.only && !d.only.includes('fusion'))) return;
        const scope = SCOPE;
        const progress = note => mcSend('mc:progress', { id: 'fusion', run: d.run, state: 'busy', note });
        const done = (findings, note) => SCOPE === scope && mcSend('mc:findings', { id: 'fusion', run: d.run, release: scope.mbid, findings, note });
        try {
            progress('loading the release');
            const own = await fetchReleaseRecordings(scope.mbid);
            if (SCOPE !== scope) return;
            // the release's own group, from the release just read: under Event Horizon the page's header can be another release's
            const rg = ((own.recordings[0] || {}).releases || [{}])[0].rgGid || rgOfPage();
            if (!rg) { Log.warn('Mission Control probe: no release group link on the page'); done([], 'no release group'); return; }
            progress('loading the release group');
            const { recordings } = await fetchRGRecordings(rg, (p, n, got) => progress('release group page ' + p + (n ? '/' + n : '') + ' · ' + got + ' recordings'));
            if (SCOPE !== scope) return;
            Log.info('Mission Control probe: ' + recordings.length + ' recording(s) in the release group, matching at "' + SETTINGS.matchCutoff + '"');
            progress('matching ' + recordings.length + ' recordings');
            const byGid = new Map(recordings.map(r => [r.gid, r]));
            const groups = autoMatch(recordings, SETTINGS.lengthToleranceMs, SETTINGS.matchCutoff);
            // as the window does: a group with a pending edit on a member is never
            // proposed (#529), and its recordings stay ungrouped
            const grouped = groups.flatMap(g => g.memberGids).map(x => byGid.get(x)).filter(Boolean);
            if (grouped.length) { progress('checking ' + grouped.length + ' grouped recordings for pending edits'); await enrichPendingEdits(grouped, 2); }
            if (SCOPE !== scope) return;
            mcGroups = new Map();
            let dropped = 0;
            for (const g of groups) {
                const bad = g.memberGids.map(x => byGid.get(x)).filter(r => r && r.editsPending);
                if (bad.length) { dropped++; Log.warn('Dropped a proposed group — pending edit(s) on: ' + bad.map(r => r.title).join(', ')); continue; }
                for (const gid of g.memberGids) mcGroups.set(gid, { g, byGid });
            }
            mcOwn = own.recordings;
            mcByGid = byGid;
            mcCards.clear();
            const findings = mcOwn.map(mcFinding);
            Log.info('Mission Control probe answered: ' + (groups.length - dropped) + ' group(s), ' + findings.filter(f => f.state === 'new').length + ' track(s) with duplicates' + (dropped ? ', ' + dropped + ' group(s) dropped for a pending edit' : ''));
            done(findings);
        } catch (x) {
            Log.error('Mission Control probe failed: ' + (x && x.message));
            done([], 'failed: ' + (x && x.message));
        }
    });
    // check one group's ISRCs and AcoustIDs, then send its tracks' findings again
    document.addEventListener('mc:check', async e => {
        const d = parse(e, 'check'); if (!d) return;
        if (d.id !== 'fusion' || (d.release && d.release !== SCOPE.mbid)) return;
        const hit = mcGroups.get(d.key);
        const update = o => mcSend('mc:update', Object.assign({ id: 'fusion', run: d.run, release: SCOPE.mbid, keys: [d.key] }, o));
        if (!hit) { update({ findings: [], error: 'that group is gone: fetch the release group again' }); return; }
        mcKnow(hit);
        const members = membersOf(hit);
        hit.g.mcChecking = true; renderEmbeds();
        try {
            Log.info('Mission Control: checking ISRCs and AcoustIDs of ' + members.length + ' recording(s) in the group of ' + d.key);
            await enrichIsrcs(members, 2);
            await enrichAcoustIds(members, 4);
            Object.assign(hit.g, computeGroupConfidence(members));
            Log.info('Mission Control check: tier ' + hit.g.tier + ', signals on every pair [' + hit.g.signalsAll.join(', ') + ']');
            update({ findings: mcOwn.filter(r => hit.g.memberGids.includes(r.gid)).map(mcFinding) });
        } catch (x) {
            Log.error('Mission Control check failed: ' + (x && x.message));
            update({ findings: [], error: 'the check failed: ' + (x && x.message) });
        } finally { hit.g.mcChecking = false; renderEmbeds(); }
    });
    // open Fusion's window with this group on the board
    async function mcOpen(key) {
        const hit = mcGroups.get(key);
        if (!hit) { Log.warn('Mission Control open: no group for ' + key); return; }
        await openFusion();
        const members = membersOf(hit);
        // each member into the pool first: out of any group it sits in, or added if the window never loaded it
        members.forEach(m => {
            const was = STATE.groups.find(g => g.memberGids.includes(m.gid));
            if (was) returnToPool(m.gid, was.id);
            else if (!STATE.recordings.has(m.gid)) addToPool(m);
            else if (!STATE.poolOrder.includes(m.gid)) STATE.poolOrder.push(m.gid);
        });
        const target = members.some(m => m.gid === hit.g.target) ? hit.g.target : members[0].gid;
        const g = createGroupWithMember(target);
        if (!g) return;
        members.forEach(m => { if (m.gid !== target) addToGroup(m.gid, g.id); });
        g.target = target;
        STATE.activeGroupId = g.id;
        Log.info('Mission Control opened the group of ' + key + ' in Fusion (' + g.memberGids.length + ' recordings)');
        renderAll();
    }
    document.addEventListener('mc:open', e => {
        const d = parse(e, 'open'); if (!d) return;
        if (d.id !== 'fusion' || (d.release && d.release !== SCOPE.mbid)) return;
        mcOpen(d.key);
    });
    // #790: Fusion's own group card in the slot Mission Control leaves under a track ([data-mc-slot="fusion"],
    // data-key the track's recording). MC asks with mc:mount after each paint; a card is kept per track and
    // moved into the slot again (a node keeps its state and listeners), and repainted whenever the board is.
    const mcCards = new Map();   // track recording gid -> the card's element
    const paintCard = (wrap, hit) => { wrap.innerHTML = groupCardHtml(hit.g, true); placeLenBadges(wrap); };
    function mcCard(key, hit) {
        const wrap = el('div', 'fs-embed'); wrap.dataset.key = key;
        wrap.addEventListener('keydown', e => e.stopPropagation());   // the edit note is typed here, not into MC's keys
        wrap.addEventListener('contextmenu', e => {   // right-click on a row's ▶: every recording in the group, as the header's toggle
            if (!e.target.closest('[data-act="toggle-releases"]')) return;
            const all = wrap.querySelector('[data-act="toggle-all-details"]');
            if (all) { e.preventDefault(); all.click(); }
        });
        wrap.addEventListener('click', e => {
            const t = e.target.closest('[data-act]'), act = t && t.dataset.act;
            const h = mcGroups.get(key), g = h && h.g;
            if (!act || !g) return;
            const row = t.closest('.fs-grow');
            if (act === 'mc-open') { mcOpen(key); return; }
            if (act === 'toggle-releases' && row) { toggleReleaseDetails(row.dataset.gid); return; }
            if (act === 'toggle-ids' && row) { toggleIdList(row.dataset.gid, t.dataset.kind); return; }
            if (act === 'toggle-all-details') {   // the group isn't on the board (toggleAllDetails finds it there): one recording at a time
                const all = groupAllExpanded(g);
                g.memberGids.filter(gid => all || !STATE.expandedReleases.has(gid)).forEach(gid => toggleReleaseDetails(gid));
                return;
            }
            if (act === 'refresh-acoustid') { mcKnow(h); refreshGroupAcoustIds(g); return; }
            if (act === 'set-target' && row) { g.target = row.dataset.gid; Log.info('Mission Control: merge target of the group of ' + key + ' is ' + g.target); renderEmbeds(); return; }
            if (act === 'edit-note') { mcKnow(h); g.editing = true; renderEmbeds(); const ta = wrap.querySelector('.fs-note-ta'); if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } return; }
            if (act === 'note-save') {
                const ta = wrap.querySelector('.fs-note-ta'), val = ta ? ta.value.trim() : '';
                g.editNote = (!val || val === autoEditNote(g)) ? null : val;
                g.editing = false;
                Log.info('Edit note for the group of ' + key + (g.editNote ? ' set: ' + g.editNote.replace(/\n/g, ' ¶ ') : ' reset to auto'));
                renderEmbeds(); return;
            }
            if (act === 'note-cancel') { g.editing = false; renderEmbeds(); return; }
            if (act === 'note-clear') { g.editNote = null; g.editing = false; renderEmbeds(); return; }
        });
        mcKnow(hit);
        paintCard(wrap, hit);
        mcCards.set(key, wrap);
        return wrap;
    }
    renderEmbeds = () => mcCards.forEach((wrap, key) => { const hit = mcGroups.get(key); if (hit && wrap.isConnected && !(hit.g.editing && wrap.contains(document.activeElement) && document.activeElement.classList.contains('fs-note-ta'))) paintCard(wrap, hit); });
    document.addEventListener('mc:mount', e => {
        const d = parse(e, 'mount'); if (!d) return;
        if (d.id !== 'fusion' || (d.release && d.release !== SCOPE.mbid)) return;
        document.querySelectorAll('[data-mc-slot="fusion"]').forEach(slot => {
            const key = slot.dataset.key, hit = mcGroups.get(key);
            if (!hit) { slot.textContent = 'Fusion has no group for this track: fetch the release group again'; return; }
            const wrap = mcCards.get(key) || mcCard(key, hit);
            if (wrap.parentNode !== slot) { slot.replaceChildren(wrap); placeLenBadges(wrap); }
        });
    });
    document.addEventListener('mc:apply', async e => {
        const d = parse(e, 'apply'); if (!d) return;
        if (d.id !== 'fusion' || (d.release && d.release !== SCOPE.mbid)) return;
        const reply = o => mcSend('mc:applied', Object.assign({ id: 'fusion', run: d.run, release: SCOPE.mbid }, o));
        const seen = new Set(), groups = [];
        for (const k of d.keys || []) { const h = mcGroups.get(k); if (h && !seen.has(h.g)) { seen.add(h.g); groups.push(h); } }
        if (!groups.length) { reply({ ok: true, sent: 0, note: 'nothing to merge' }); return; }
        if (d.dry) { reply({ ok: true, sent: 0, note: 'dry run: ' + groups.length + ' merge' + (groups.length === 1 ? '' : 's') + ' would be submitted' }); return; }
        let ok = 0; const errs = [];
        for (const { g, byGid } of groups) {
            g.via = 'Via ' + (d.mcName || 'Mission Control') + (d.mc ? ' v' + d.mc : '') + ': ' + location.origin + '/release/' + SCOPE.mbid;   // the note's last line (buildEditNote)
            g.memberGids.forEach(gid => { if (!STATE.recordings.has(gid)) STATE.recordings.set(gid, byGid.get(gid)); });   // mergeGroup reads its members from here
            await mergeGroup(g);
            if (g.state === 'done') ok++; else errs.push(g.error || 'failed');
        }
        // #822: retry, so Mission Control offers its Retry button (the card's state is only a label)
        reply(errs.length ? { ok: false, retry: true, sent: ok, doneKeys: (d.keys || []).filter(k => { const h = mcGroups.get(k); return h && h.g.state === 'done'; }), note: ok + ' merged, ' + errs.length + ' failed: ' + errs[0] } : { ok: true, sent: ok, note: ok + ' merge' + (ok === 1 ? '' : 's') + ' submitted' });
    });
    mcHello();
}

try {
    W.__fusion = {
        VERSION, addFromPage, openEntities, get SCOPE() { return SCOPE; }, STATE, SETTINGS_DEFAULTS, MATCH_CUTOFFS,
        get SETTINGS() { return SETTINGS; },
        recordingSetting, placeConflict, settingWarning, memberDis,
        normName, tokenMatch, titleSimilar, titleAlike, titleDistinctWords, isrcConflict, artistSimilar, lengthClose, fuzzyRatio, levenshtein, acName, acPrimaryGid, acGids, dur, parseMbidFromInput, parseAddInput,
        mkRecording, fetchRecordingsByBrowse, enrichReleasesFromSearch, fetchReleaseRecordings, fetchRGRecordings, fetchRecordingByGid, fetchAllReleases, resolveInternalId, fetchAcoustIds, fetchAcoustIdsBatch, refreshGroupAcoustIds, enrichIsrcs, fetchRecordingDetail, fetchEntityMeta, enrichPendingEdits, fetchRecordingsBySearch, fetchArtistRecordings, harvestInternalIdsFromPage,
        pairSignals, poolMatches, computeGroupConfidence, groupTier, gatedUnionFind, TIER_COLORS, SIGNAL_KEYS, ACOUSTID_BATCH, shouldUnion, autoMatch, enrichAcoustIds, enrichAllReleases,
        presenceDots,   // SETTINGS_DEFAULTS is listed above
        fetchReleaseDetails, releaseTableHtml, toggleReleaseDetails, storeReleaseDetails, releasesSummary, renderFooter, seedPageProgress, lengthSpread,
        renderRunSummary, getLastRun: () => _lastRun, showNotice, renderNotice, cancelBackground, bgAlive, resumeBackground, isBgStopped: () => _bgStopped,
        lengthDiffLabel,
        toggleCollapseAll, allGroupsCollapsed, placeLenBadges, toggleExpandAllDeep, everythingExpanded, setPoolCollapsed, renderPoolCount, sortPool, setPoolSort, backfillMissingReleases, prefetchGroupReleases, setBgTask, renderCollapseAllBtn, toggleAllDetails, groupAllExpanded, clearMerged,
        addToPool, createGroupWithMember, addToGroup, returnToPool, removeFromGroupAndPool, removeFromPoolPermanently, findGroup, deleteGroup, clearBoard, videoConflict,
        buildEditNote, autoEditNote, evidenceLines, ensureInternalIds, mergeGroup, mergeAll, describeRecordingForLog,
        openFusion, closeFusion, onAutoMatch, seedFromScope, renderAll, renderPool, renderGroups, busyStart, busyEnd,
        gmGet, gmPost, wsGet, setNetTrouble, clearNetTrouble,
        getLogLines: () => Log.messages(),
        getBusyCount: () => _busyCount,
    };
} catch (e) {}


/* ── Merge edits: Fusion's group card in place of MB's Merge/Into tables ─────
   On an open merge edit (its own page or any edit list), the merged entities
   are read from MB's tables, fetched once each when the edit scrolls into view
   (ws/2, the same lookup the Fusion window makes), and drawn as the group card,
   read only. Fusion's icon on the card switches to MB's own tables, and a small
   Fusion button above those switches back; the choice is kept (SETTINGS.editView).
   Applied and failed edits get nothing: their merged entities are gone.
   Recordings get the window's recording card, whose rows unfold their releases as on the board. */
{
    const CACHE = new Map();   // type:gid -> Promise of emFetch's details
    const fetchOne = (type, gid) => {
        const k = type + ':' + gid;
        if (!CACHE.has(k)) CACHE.set(k, emFetch(type, gid).catch(e => { CACHE.delete(k); Log.warn('Merge edit: no details for ' + type + ' ' + gid + ': ' + e.message); return null; }));
        return CACHE.get(k);
    };
    // the merged type, from the table's class (merge-release-groups -> release-group)
    const typeOf = t => { const c = (t.className.match(/\bmerge-([a-z-]+)/) || [])[1]; return !c ? null : c === 'series' ? c : c.replace(/s$/, ''); };
    // a row's entry is its first link to the merged type: a release group's row opens on its year, and every row links artists too
    const gidsOf = (trs, type) => {
        const out = [];
        trs.forEach(tr => {
            for (const a of tr.querySelectorAll('a[href]')) {
                const m = a.getAttribute('href').match(/\/(artist|release-group|release|recording|work|label|place|series|event)\/([0-9a-f-]{36})/i);
                if (m && m[1].toLowerCase() === type) { out.push({ type, gid: m[2].toLowerCase(), name: a.textContent.trim() }); break; }
            }
        });
        return out;
    };
    const gidsIn = (tbl, type) => tbl ? gidsOf([...tbl.querySelectorAll('tbody > tr')], type) : [];
    // MB's outer table: a "Merge:" row and an "Into:" row, each holding an inner table; a release merge
    // is one table instead, its "Into:" a sub-heading row
    const parse = details => {
        const type = typeOf(details);
        if (!type) return null;
        let src, into;
        if (details.classList.contains('tbl')) {
            const trs = [...details.querySelectorAll(':scope > tbody > tr')], k = trs.findIndex(tr => tr.classList.contains('subh'));
            if (k < 1) return null;
            src = gidsOf(trs.slice(0, k), type); into = gidsOf(trs.slice(k + 1), type)[0];
        } else {
            const rows = [...details.querySelectorAll(':scope > tbody > tr, :scope > tr')].filter(tr => tr.querySelector(':scope > td table'));
            if (rows.length < 2) return null;
            src = gidsIn(rows[0].querySelector(':scope > td table'), type); into = gidsIn(rows[rows.length - 1].querySelector(':scope > td table'), type)[0];
        }
        // a merged entry removed since (MB shows its name without a link): nothing left to compare
        const gone = details.querySelectorAll('.deleted').length;
        if (gone && into && src.every(x => x.gid === into.gid)) return { gone, type };
        if (!src.length || !into || src.some(x => x.type !== into.type) || (into.type !== 'recording' && !EM_COLS[into.type])) return null;
        return { type: into.type, target: into, members: [into].concat(src.filter(x => x.gid !== into.gid)) };
    };
    const native = () => SETTINGS.editView === 'native';
    const apply = (details, wrap, btn) => {
        if (wrap._fsGone) return;
        const n = native();
        details.style.display = n ? '' : 'none';
        wrap.style.display = n ? 'none' : '';
    };
    const applyAll = () => document.querySelectorAll('.fs-editwrap').forEach(w => apply(w._fsDetails, w, w._fsBtn));
    const setView = v => { SETTINGS.editView = v; saveSettings(); applyAll(); };
    // a recording merge draws the window's own recording card: its members are lent to the board's store
    // just while the card is drawn, so they never join the saved board
    const recCache = new Map();
    const paintRec = async (m, wrap) => {
        const recs = await Promise.all(m.members.map(x => {
            if (!recCache.has(x.gid)) recCache.set(x.gid, fetchRecordingByGid(x.gid).catch(e => { recCache.delete(x.gid); Log.warn('Merge edit: no details for recording ' + x.gid + ': ' + e.message); return null; }));
            return recCache.get(x.gid);
        }));
        const ok = recs.filter(Boolean);
        if (ok.length < 2) { wrap.innerHTML = '<div class="fs-editwait">Fusion could not read these recordings.</div>'; return; }
        const draw = () => {
            const lent = ok.filter(r => !STATE.recordings.has(r.gid));
            lent.forEach(r => STATE.recordings.set(r.gid, r));
            try {
                const g = Object.assign({ id: 'edit', memberGids: ok.map(r => r.gid), target: m.target.gid, state: '', error: null }, computeGroupConfidence(ok));
                wrap.innerHTML = groupCardHtml(g, true);
            } finally { lent.forEach(r => STATE.recordings.delete(r.gid)); }
            wrap.querySelectorAll('[data-act="refresh-acoustid"],[data-act="edit-note"]').forEach(x => x.remove());
            const b = wrap.querySelector('[data-act="mc-open"]');
            if (b) { b.dataset.act = 'ro-native'; b.setAttribute('data-tip', 'Fusion’s comparison\nClick: MusicBrainz’s own view'); b.setAttribute('aria-label', 'MusicBrainz’s own view'); }
            placeLenBadges(wrap);
        };
        wrap._fsDraw = draw;
        // a row's ▶ unfolds its releases, the header's toggle every row's, right-click on a ▶ the same;
        // the card isn't on the board, so it repaints itself: now for the loading stub, again once read
        const unfold = gids => { const ps = gids.map(gid => toggleReleaseDetails(gid)); wrap._fsDraw(); Promise.all(ps).finally(() => wrap.isConnected && wrap._fsDraw()); };
        const all = () => { const gids = ok.map(r => r.gid), on = gids.every(g => STATE.expandedReleases.has(g)); unfold(gids.filter(g => on || !STATE.expandedReleases.has(g))); };
        if (!wrap._fsUnfold) {
            wrap._fsUnfold = true;
            wrap.addEventListener('click', e => {
                const t = e.target.closest('[data-act]'), act = t && t.dataset.act, row = t && t.closest('.fs-grow');
                if (act === 'toggle-releases' && row) { e.preventDefault(); Log.info('Merge edit: releases of ' + row.dataset.gid + (STATE.expandedReleases.has(row.dataset.gid) ? ' folded' : ' unfolded')); unfold([row.dataset.gid]); }
                else if (act === 'toggle-all-details') { e.preventDefault(); wrap._fsAll(); }
                else if (act === 'toggle-ids' && row) { e.preventDefault(); toggleIdList(row.dataset.gid, t.dataset.kind); wrap._fsDraw(); }
            });
            wrap.addEventListener('contextmenu', e => { if (e.target.closest('[data-act="toggle-releases"]')) { e.preventDefault(); wrap._fsAll(); } });
        }
        wrap._fsAll = all;
        draw();
        if (ok.some(r => !_idCache.get(r.gid))) { await Promise.all(ok.map(r => resolveInternalId(r.gid))); if (wrap.isConnected) draw(); }
        if (SETTINGS.acoustidEnrich !== false) { try { await enrichAcoustIds(ok.filter(r => r.acoustids == null), 2); draw(); } catch (e) { Log.warn('Merge edit: AcoustIDs not read: ' + e.message); } }
    };
    const paint = async (m, wrap) => {
        if (m.type === 'recording') return paintRec(m, wrap);
        const g = { id: 'edit', target: m.target.gid, state: '', members: m.members.map(x => ({ gid: x.gid, name: x.name, dis: '', info: null })) };
        const draw = () => { wrap.innerHTML = emCardHtml(m.type, g, 0, true, ''); };
        draw();
        await Promise.all(g.members.map(async x => {
            const d = await fetchOne(m.type, x.gid);
            Object.assign(x, d || { info: [] });
            draw();
        }));
        if (g.members.some(x => !_idCache.get(x.gid))) { await Promise.all(g.members.map(x => resolveInternalId(x.gid, m.type))); if (wrap.isConnected) draw(); }
    };
    // the card turned off in the settings: MB's tables come back, and nothing more is read
    const clear = () => document.querySelectorAll('.fs-editwrap').forEach(w => { w._fsIo && w._fsIo.disconnect(); w._fsDetails.style.display = ''; w._fsDetails._fsDone = null; w._fsBtn.remove(); w.remove(); });
    // a skipped table is checked on every pass (its edit can open), but says why only once per reason
    const skip = (details, why) => { details._fsDone = null; if (details._fsSkip !== why) { details._fsSkip = why; Log.info('Merge edit: ' + why); } };
    const scan = () => {
        if (SETTINGS.editCard === false) { if (document.querySelector('.fs-editwrap')) { clear(); Log.info('Merge edit: card off, MusicBrainz’s tables back'); } return; }
        // Event Horizon redraws an edit's page and copies its tables into its own view: take every
        // merge table, the copies too, and read "open" from the nearest edit header, else the page's
        document.querySelectorAll('table.details[class*="merge-"], table.tbl.merge-releases').forEach(details => {
            // a table can be moved (Event Horizon takes MB's own into its view): look again when its edit changes
            // or its card got left behind
            const ctx = details.closest('details.hed') || document.body;
            if (details._fsDone === ctx && (!details._fsWrap || details.previousElementSibling === details._fsWrap)) return;
            details._fsDone = ctx; details._fsWrap = null;
            if (details.style.display === 'none') details.style.display = '';
            document.querySelectorAll('.fs-editwrap').forEach(w => { if (w._fsDetails === details) { w._fsIo && w._fsIo.disconnect(); w._fsBtn.remove(); w.remove(); } });
            let p = details.previousElementSibling;
            while (p && (p.classList.contains('fs-editwrap') || p.classList.contains('fs-editback'))) { const q = p.previousElementSibling; if (!p._fsDetails && !p._fsOwn) p.remove(); p = q; }
            // the edit's status: Event Horizon's own row says it (data-st), else MB's header of this edit, else the page's
            const hed = details.closest('details.hed');
            if (hed && hed.dataset.st) { if (hed.dataset.st !== 'op') return skip(details, 'not open (' + hed.dataset.st + ')'); }
            else {
                const box = details.closest('.edit-list');
                const hdr = (box && box.querySelector('.edit-header')) || document.querySelector('.edit-header');
                if (!hdr || !hdr.classList.contains('open')) return skip(details, 'no open edit header');
            }
            const m = parse(details);
            if (!m) return skip(details, 'Merge/Into tables not read');
            details._fsSkip = null;
            fsStyle();
            if (m.gone) {
                const note = el('div', 'fs-editwait fs-editwrap');
                note._fsDetails = details; note._fsBtn = note; note._fsOwn = true; note._fsGone = true;
                note.textContent = 'Fusion: ' + (m.gone === 1 ? 'the merged entry was' : m.gone + ' merged entries were') + ' removed since, nothing left to compare.';
                details.before(note); details._fsWrap = note;
                Log.info('Merge edit: ' + m.type + ' merge has ' + m.gone + ' removed entr' + (m.gone === 1 ? 'y' : 'ies') + ', no card');
                return;
            }
            const wrap = el('div', 'fs-embed fs-editwrap');
            const btn = el('button', 'fs-editback');
            btn.type = 'button'; btn._fsOwn = true;
            btn.innerHTML = '<img alt="" src="' + ICON_URL + '">Fusion';
            btn.setAttribute('data-tip', 'Click: Fusion’s comparison of this merge, read again if shown\nRight-click: Fusion’s log');
            // always there: switches views; switching to the card reads the entries again
            btn.addEventListener('click', () => {
                if (!native()) return setView('native');
                m.members.forEach(x => { recCache.delete(x.gid); CACHE.delete(m.type + ':' + x.gid); });
                Log.info('Merge edit: reading ' + m.members.length + ' ' + m.type + 's again');
                go();
                setView('fusion');
            });
            btn.addEventListener('contextmenu', e => { e.preventDefault(); e.stopPropagation(); openLog(); });
            wrap._fsDetails = details; wrap._fsBtn = btn;
            // the button shows at once; its spinner runs while the card is read, so not while MB's own tables show
            let read = false;
            const go = () => { read = true; wrap._fsIo && wrap._fsIo.disconnect(); btn.classList.add('fs-busy'); Promise.resolve(paint(m, wrap)).catch(e => Log.warn('Merge edit: ' + e.message)).finally(() => btn.classList.remove('fs-busy')); };
            wrap.addEventListener('click', e => { if (e.target.closest('[data-act="ro-native"]')) { e.preventDefault(); setView('native'); } });
            details.before(btn, wrap); details._fsWrap = wrap;
            wrap.innerHTML = '<div class="fs-editwait">Fusion: ' + m.members.length + ' ' + (m.type === 'recording' ? 'recordings' : emLabel(m.type).toLowerCase()) + '…</div>';
            apply(details, wrap, btn);
            Log.info('Merge edit: ' + m.type + ' merge of ' + m.members.length + ' placed, waiting for it to scroll into view');
            // read only an edit that stays in view a moment: a fast scroll past it reads nothing, so the
            // edits on screen aren't queued behind the ones flown over; MB's own view reads nothing at all
            let t = 0;
            const io = new IntersectionObserver(es => {
                const vis = es[es.length - 1].isIntersecting;
                clearTimeout(t);
                if (vis && !read && !native()) t = setTimeout(() => { if (read || native()) return; Log.info('Merge edit: ' + m.type + ' merge in view, reading ' + m.members.length); go(); }, 400);
            });
            wrap._fsIo = io;
            io.observe(details.closest('.edit-list') || wrap.parentElement);
        });
    };
    // every page: Event Horizon opens edits and lists in place, without a page load
    {
        scan();
        let t = 0;
        // the log window's own rows don't count: a line the scan logs would wake the scan again, round and round
        const own = r => r.target.nodeType === 1 && r.target.closest('.mbu-logpop');
        new MutationObserver(rs => { if (!t && !rs.every(own)) t = setTimeout(() => { t = 0; scan(); }, 300); }).observe(document.documentElement, { childList: true, subtree: true });   // the root: Event Horizon swaps the body
    }
}

})();
