// One MusicBrainz request gate for every script (#633).
//
// MusicBrainz limits /ws/2 per IP (about one request a second on average), and each
// script used to pace itself as if it had that budget alone. Under String Theory, or
// with two MusicBrainz tabs open, they spent it together and throttled each other.
// This gate is shared by every copy of it on the origin:
//
//   - the schedule lives in localStorage (one origin, so every script and tab reads it),
//     and is read and written under a Web Lock, so two callers never book the same slot;
//   - a start slot every MBN_GAP, with a burst of MBN_BURST (a GCRA: `tat` is the
//     theoretical arrival time of the next request);
//   - a 429/503 anywhere holds everyone: `cool` is the time nobody starts before, and
//     `hot` stretches it while the throttling goes on (Retry-After is a floor, since
//     MusicBrainz sends "Retry-After: 0");
//   - but a 503 with X-RateLimit-Who: search-shed refuses searches only, so it holds only
//     searches (`scool`, stretched by `shot`): lookups and browses go on at their pace;
//   - an interactive request (a click, a picker search) is not queued behind background
//     work: it starts as soon as the hold allows, and still counts against the budget;
//   - a page drawing what its reader asked for (Event Horizon) takes the lead (#847): while it
//     holds it, every other background request, in any script or tab, waits to book its slot.
//
// Pacing is by request STARTS, not completions (#575): a slow search must not stall the
// ones behind it. Only /ws/2 is gated; /ws/js and the website's forms are not rate-limited
// the same way. The X-RateLimit-* headers MusicBrainz sends are server-wide budgets
// (global, search-shed), not this client's, so the gate doesn't steer by how much is left.
//
// The website side has its own guard instead, the "Verifying your browser" check: mbnFetch
// passes it again when it answers a request (#733), so route every /ws/js call through it.
//
// Every function here is self-contained (it may call the others and use the MBN_ consts,
// nothing else): dev/net/sync-gate.mjs inlines them into the single-file scripts between
// `// <ST-NET>` markers; Credit Hoarder's esbuild build imports this module directly.
// Edit HERE, never in a generated block.

/** Between request starts, sustained: eight a second. MusicBrainz publishes one a second per IP, but
 *  its 503s come from its own load (X-RateLimit-Who: global), whatever our pace: one a second still
 *  drew them, and Credit Hoarder's four at a time finished a preflight in 52 s, not 173 s (#1095). Two a second through the gate was
 *  still slower than its own four in flight; eight a second drew 5-8 s Retry-Afters after each burst.
 *  Four a second sat between, but most of a run's 503s are MusicBrainz's own load (global, a flat
 *  second) whatever our pace, and four a second only took longer (112 s against 32-67 s). */
export const MBN_GAP = 125;
/** #1112: searches have no pace of their own. A gap between search starts (up to 3 s, doubled by each
 *  shed) was tried and dropped: six searches 2 s apart were all shed, while searches with no gap mostly
 *  passed on their second try. Sheds follow MusicBrainz's own load, so a shed only holds searches (scool). */
/** #1112: up to this much is added at random to a hold, so waiters do not all leave on the same beat. */
export const MBN_JITTER = 500;
/** Requests that may start back to back after a quiet spell. */
export const MBN_BURST = 4;
/** The shared schedule, in the origin's localStorage. */
export const MBN_KEY = 'mbu:mb-gate';
/** Shared schedule protocol; a legacy schedule without a version is version 1. */
export const MBN_VERSION = 1;
/** The Web Lock that serialises reading and writing it. */
export const MBN_LOCK = 'mbu-mb-gate';
/** How long the lock is kept after a booking, for the write to reach every other tab (see mbnState). */
export const MBN_LOCK_HOLD = 30;
/** The longest one throttle holds everyone. */
export const MBN_MAX_HOLD = 60000;
/** The longest one lead lasts without being renewed: a page that stops asking frees the queue. */
export const MBN_MAX_LEAD = 10000;
/** Gate events each tab keeps for String Theory's Gate log (mbnTrace). */
export const MBN_TRACE_MAX = 400;
/** The IndexedDB database of the Gate log (#1167). */
export const MBN_TRACE_DB = 'mbu-gate-trace';
/** How long a new read waits for others to merge into it (#1097). */
export const MBN_MERGE_WAIT = 100;
/** How long a cached ws/2 answer is used, unless an edit went out since (#1098). */
export const MBN_CACHE_TTL = 5 * 60000;
/** Cached answers kept at most. */
export const MBN_CACHE_MAX = 150;
/** Incs a merged read (mbnFetch) never adds to one without them: MusicBrainz answers them with
 *  fewer results or much more work. A lookup of one entity (/ws/2/<type>/<mbid>) that has them
 *  still answers a read that lacks them: its answer only carries more. A browse with them can hold
 *  fewer results, so it answers only its twin. The user-* incs are like any other inc: signed out,
 *  a merged read with them answers 401, and each caller then asks alone. */
export const MBN_INC_ALONE = ['recordings', 'recording-level-rels', 'work-level-rels', 'release-group-level-rels', 'discids', 'isrcs'];

/** True for a request the gate paces: MusicBrainz's /ws/2, relative, protocol-relative (Credit
 *  Hoarder's '//musicbrainz.org/ws/2/…') or absolute. */
export function mbnGated(url) {
    const s = String(url || '');
    return /^\/ws\/2\//.test(s) || /^(https?:)?\/\/([a-z0-9-]+\.)*musicbrainz\.org\/ws\/2\//i.test(s);
}

/** Read-modify-write the shared schedule. `fn(state)` may change `state`; its result is returned. */
export async function mbnState(fn) {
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

/**
 * Sleep `ms`, or less once `cancelled()` turns true. #999: on a MusicBrainz page (Firefox,
 * Violentmonkey) plain timers were seen held back for minutes while the page went on, and every
 * gate wait hung with them: "waits 1.4s (pacing…)" and nothing more until a Stop. So the sleep
 * also wakes on a worker's timer (animation frames where no worker can start), and
 * checks the clock each time. Resolves with how long past `ms` it woke.
 * A timer found more than 2s overdue is noted in globalThis.__mbnWake1.stall (at most once a
 * minute) for a caller to log: { ms, state, hidden, told }.
 */
export function mbnSleep(ms, cancelled) {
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

/**
 * Note one gate event for String Theory's Gate log, to tell MusicBrainz's own load apart from
 * ours. Each tab keeps its last MBN_TRACE_MAX events in IndexedDB (mbnTraceDb, one record per tab, so
 * tabs never overwrite each other's); a tab's trace idle for 10 minutes is dropped by the next.
 * `ev.e` is the kind: lead, book, cancel, start, answer, error, giveup, lead+, lead-, check.
 * Events wait in memory and go to storage together, a second after the first (and when the page
 * is hidden): one write per event rewrote the whole trace each time (#1095). When the page is left,
 * they go to localStorage (mbnTraceKeep), and the tab's next page moves them. `__mbnTrace.flush()`
 * writes them now and returns a promise that settles when they are written.
 */
/**
 * A request id for the Gate log: a caller gives the same o.id to mbnSlot and mbnAnswer (mbnFetch
 * does), and the log then keeps two requests with the same label apart. Without one, the log
 * pairs an answer with its start by the label.
 */
export function mbnRid() { return Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 6); }

function mbnTabId() { return Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 5); }

// A tab's id lives in sessionStorage, and a browser copies that into a duplicated tab and into a tab a page opens
// (a link with a target, window.open), so two tabs would log as one and the Gate log's "this tab" would show both.
// A new top-level page asks the other tabs whether its id is taken; if one answers, this page takes a new id. A frame
// never asks: it is part of its tab, and shares the tab's sessionStorage and id. Every copy of the gate in one
// document (standalone scripts each have their own) shares the document's mark, so they don't answer each other.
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

// The Gate log's store (#1167): one record per tab, { tab, t: its newest event's time, title, list }. In
// localStorage the logs took up to 2 MB of the 10 MB the site gets, and a full storage fails every script's writes.
// String Theory's network log opens the same database, so both create it the same way.
function mbnTraceDb() {
    const g = globalThis.__mbnTrace;
    if (!g.db) g.db = new Promise((ok, no) => {
        const q = indexedDB.open(MBN_TRACE_DB, 1);
        q.onupgradeneeded = () => { if (!q.result.objectStoreNames.contains('t')) q.result.createObjectStore('t', { keyPath: 'tab' }); };
        q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); q.onblocked = () => no(new Error('blocked'));
    });
    return g.db;
}
// Rows that cannot wait for IndexedDB (the page closes) or have no IndexedDB, added to this tab's list in
// localStorage, MBN_KEY + '-trace:' + its id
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

export function mbnTrace(ev) {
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

/**
 * Wait for this request's start slot.
 *   o.background  queue behind the budget (default); false = interactive: its own line, ahead of
 *                 the background queue (a burst of MBN_BURST, then one every MBN_GAP), after any hold
 *   o.lead        the lead's token (mbnLead): this request is the leader's, and doesn't wait for it
 *   o.cancelled   () => true stops the wait (a superseded search, a Stop): resolves { ok: false }
 *   o.log         (level, message) for waits worth mentioning (over a second)
 *   o.label       what the request is, for the log
 *   o.reason      why the script asks (view, play, prefetch…), its own column in the log
 *   o.entity      the entity the request is about (recording, area…), when its path does not say: an
 *                 edit, a tag vote, an art archive's request (mbnLog and mbnXhr take it too)
 *   o.search      a search (?query=): it also waits out a search-shed hold (mbnFetch sets it)
 * A background request in a hidden tab books only once the queue is free, so the tab in view
 * never waits behind it.
 * Resolves { ok: true, waited } when the request may start.
 * o.twin: async () => an answer or null, asked once the wait is over; an answer resolves
 * { ok: false, waited, twin } with the slot handed back, and the request is not sent.
 */
export async function mbnSlot(o) {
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

/**
 * Take the lead (#847), or renew it, for `ms` (at most MBN_MAX_LEAD); `ms` 0 ends it, if it's
 * still this token's. While it holds, background requests not passing o.lead = token wait.
 * Its lead- says how long it lasted (d): to its end, or to when it lapsed.
 */
export async function mbnLead(token, ms) {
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

/**
 * Tell the gate how MusicBrainz answered. `header(name)` returns a response header or null.
 * A 429/503 holds every caller on the origin; a clean answer earns some room back.
 * A 503 with X-RateLimit-Who: search-shed holds only searches (o.search marks one).
 * Resolves { throttled, hold } — hold is how long everyone now waits, in ms.
 */
export async function mbnAnswer(status, header, o) {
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

/**
 * Sends a request the gate does not pace (another host, a MusicBrainz page outside the gate) and writes
 * it to the Gate log, so the log shows the whole network of the page.
 *   o.label   the name in the log (default: the path); o.background false marks it interactive
 *   o.send    (url, init) => an answer with a status (a GM request); default fetch
 */
// a request body's size in bytes, for the Gate log (undefined without a body, or one it cannot measure)
export function mbnBodySize(init) {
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

// A URL or path for the Gate log, with the value of each query key a secret could be in shown as •••:
// a Discogs personal token (?token=…) was in a copied log in plain text. The key is matched as a word,
// so ?barcode= and ?keyword= stay as they are
export function mbnHideUrl(s) {
    return String(s).replace(/([?&;])([^=&#\s]*)=([^&#\s]*)/g, (m, sep, k, v) => {
        let n = k;
        try { n = decodeURIComponent(k.replace(/\+/g, ' ')); } catch (e) {}
        const secret = /(^|[_.-])(token|secret|pass|passwd|password|auth|session|sid|csrf|code|key|apikey|sig|signature)$/i.test(n) || /[a-z](Token|Secret|Key|Password)$/.test(n);
        return v && secret ? sep + k + '=•••' : m;
    });
}
// A short request body as text, for the Gate log: undefined for one over 300 characters or not text.
// A value a secret could be in shows as •••: an OAuth client secret, a refresh token, an edit form's csrf token.
export function mbnBodyText(init) {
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
// an answer's size in bytes from its Content-Length header, for the Gate log; undefined without one
export function mbnLength(header) {
    try { const v = header ? header('Content-Length') : null; return v != null && /^\d+$/.test(String(v).trim()) ? +v : undefined; } catch (e) { return undefined; }
}
// a GM answer's size: its Content-Length, else the length of what it already holds (no extra read)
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

// a script's own reasons for the log: fn(url, method) gives a purpose word ("links", "vote") or nothing;
// a reason a call site passes wins
export function mbnReasons(fn) { mbnReasons.fn = fn; }
export function mbnReasonOf(url, method) {
    try { return (mbnReasons.fn && mbnReasons.fn(String(url), String(method || 'GET').toUpperCase())) || undefined; } catch (e) { return undefined; }
}

export async function mbnLog(url, init, o) {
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

/**
 * GM_xmlhttpRequest (or the function fn, such as GM.xmlHttpRequest) that the gate's log shows:
 * logged from start to load, error, timeout or abort. Same options and return value as the call it wraps.
 */
export function mbnGm(opts, fn) {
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
// a GM request function that logs through mbnGm, or null without one
export function mbnGmFn(fn) { return fn ? o => mbnGm(o, fn) : null; }
// an XMLHttpRequest (an upload with progress) that the gate's log shows; call it after open()
export function mbnXhr(xhr, url, method, body, o) {
    mbnLog(url, { method: method || 'GET', body }, { ...o, send: () => new Promise((ok, no) => {
        xhr.addEventListener('load', () => ok({ status: xhr.status, rs: mbnGmSize({ responseHeaders: xhr.getAllResponseHeaders(), response: xhr.responseType && xhr.responseType !== 'text' ? xhr.response : null, responseText: !xhr.responseType || xhr.responseType === 'text' ? xhr.responseText : null }) }));
        xhr.addEventListener('error', () => no(new Error('network error')));
        xhr.addEventListener('timeout', () => no(new Error('timeout')));
        xhr.addEventListener('abort', () => { const e = new Error('aborted'); e.name = 'AbortError'; no(e); });
    }) }).catch(() => {});
    return xhr;
}

/**
 * fetch() through the gate: waits for a slot, reports the answer, retries a 429/503
 * (the retry waits out the shared hold, so it needs no sleep of its own).
 * Other requests aren't paced; one to MusicBrainz's website side (/ws/js, pages, forms) that
 * gets the browser check instead passes it once and is retried (#733, mbnReverify below).
 * Resolves the Response, or null when cancelled.
 *   o.tries   attempts on 429/503 (default 4; an interactive request, o.background false, keeps
 *             trying for 45s instead, so a page isn't lost to a short throttle); the last answer
 *             is returned as it is
 *   o.log, o.notify  see mbnReverify
 *   o.send    (url, init) => a fetch() Response: sends the request in place of mbnWsFetch (ISRC
 *             Scout's own GM request, with its in-flight list and its Stop)
 */
export async function mbnFetch(url, init, o) {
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

/* ── A short cache of ws/2 reads (#1098) ──
 * Event Horizon, Platform Check and Apollo read the same entity again on every visit to a page.
 * Their answers are kept MBN_CACHE_TTL in the origin's Cache Storage, shared by every script and
 * tab. Any edit makes them all old: the edit epoch (localStorage MBN_KEY + '-edit') moves on a
 * write through mbnFetch and on a POST form sent from a MusicBrainz page, and an answer stored
 * under another epoch is not used. A caller that must see the server's answer passes o.fresh. */

/** Note that an edit went out: every cached answer is old from now on. */
export function mbnEdited() {
    try { localStorage.setItem(MBN_KEY + '-edit', String(Date.now())); } catch (e) {}
}

/** The current edit epoch; also watches this page's POST forms (once per page). */
export function mbnEditEpoch() {
    const g = globalThis.__mbnCacheG || (globalThis.__mbnCacheG = { watch: false });
    if (!g.watch && typeof document !== 'undefined') {
        g.watch = true;
        try { document.addEventListener('submit', e => { const f = e.target; if (f && /^post$/i.test(f.method || '')) mbnEdited(); }, true); } catch (e) {}
    }
    // mbLastWrite: the suite's shared time of the last write to MusicBrainz (Event Horizon's kept answers use it too),
    // so an edit made where the gate saw no submit (the release editor's own save, another script) is one all the same
    try { return (localStorage.getItem(MBN_KEY + '-edit') || '0') + '|' + (localStorage.getItem('mbLastWrite') || '0'); } catch (e) { return '0'; }
}

/** The cache entry URL for a read: its key and its sorted incs. */
export function mbnCacheUrl(key, inc) {
    return 'https://mbn-cache.invalid/?k=' + encodeURIComponent(key) + '&inc=' + encodeURIComponent(Array.from(inc).sort().join(' '));
}

/** A cached answer that covers `want` (a Set of incs) for `key`, or null: { r, at }. */
export async function mbnCacheGet(key, want) {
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

/** Keep an answer for `key` with incs `inc`; drops old entries past MBN_CACHE_MAX. */
export async function mbnCachePut(key, inc, r, epoch = mbnEditEpoch()) {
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

/** How throttled MusicBrainz is right now (0: not at all), for a caller that narrows its own
 *  concurrency while it is — Apollo probes with a single request until a clean answer (#575). */
export function mbnHot() {
    let s;
    try { s = JSON.parse(localStorage.getItem(MBN_KEY) || 'null') || {}; } catch (e) { s = globalThis.__mbnGate || {}; }
    return Date.now() > (s.cool || 0) + 30000 ? 0 : (s.hot || 0);   // a throttle long gone is over
}

/** The User-Agent MusicBrainz asks API clients for (#932): the running script's name and version. */
export function mbnUA() {
    let n = 'mb-userscripts', v = '';
    try { const i = GM_info.script; n = String(i.name || n).replace(/\s+/g, ''); v = i.version || ''; } catch (e) {}
    return n + (v ? '/' + v : '') + ' ( https://github.com/majkinetor/musicbrainz-userscripts )';
}

/**
 * fetch() for /ws/2 that MusicBrainz can tell apart (#932): a page fetch() carries the browser's
 * User-Agent (Chrome ignores a User-Agent header there), so where the script may use
 * GM_xmlhttpRequest the request goes through it with mbnUA(). Takes fetch's (url, init) —
 * method, headers, body, signal — and resolves a Response; rejects like fetch on a network
 * error or an abort. Without GM, or for a credentialed same-origin request (#997), it is plain
 * fetch(). Paces nothing: take mbnSlot first.
 */
export function mbnWsFetch(url, init) {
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

/** One header out of a GM_xmlhttpRequest response's raw `responseHeaders` text, or null. */
export function mbnRawHeader(raw, name) {
    const want = String(name).toLowerCase();
    for (const line of String(raw || '').split(/\r?\n/)) {
        const i = line.indexOf(':');
        if (i > 0 && line.slice(0, i).trim().toLowerCase() === want) return line.slice(i + 1).trim();
    }
    return null;
}

/* ── MusicBrainz's browser check (#733) ──
 * Since 2026-09 musicbrainz.org's website side, /ws/js included (ws/2 not), answers with a
 * "Verifying your browser" page (HTTP 200, HTML) until the browser has solved its
 * proof-of-work, which sets a __meb_verified cookie: 24 h, bound to the IP. A page that stays
 * open (the release editor) outlives it, or the IP changes, and every request from then on
 * gets the check instead of its answer. mbnFetch passes it again in one hidden frame, where
 * MusicBrainz's own script solves it and renews the cookie for the whole browser, then retries.
 * The page is recognised by its <title> and <noscript> text, never by "/__meb_verify": ordinary
 * pages carry a beacon posting there too (Falcon #551). */

/** True for a request to MusicBrainz's website side (not ws/2), which the browser check guards. */
export function mbnWebsite(url) {
    const s = String(url || '');
    if (mbnGated(s)) return false;
    if (/^(https?:)?\/\/([a-z0-9-]+\.)*musicbrainz\.org(\/|$)/i.test(s)) return true;
    return /^\/(?!\/)/.test(s) && typeof location !== 'undefined' && /(^|\.)musicbrainz\.org$/i.test(location.hostname);
}

/** Whether a Response is the browser check. Reads a clone, so `r` stays whole (body, url). */
export async function mbnIsCheck(r) {
    try {
        if (!r || !/text\/html/i.test((r.headers && r.headers.get('content-type')) || '')) return false;
        const head = (await r.clone().text()).slice(0, 3000);
        return /<title>\s*Verifying your browser\s*<\/title>|JavaScript is required to access this page/i.test(head);
    } catch (e) { return false; }
}

/**
 * Pass the browser check again: one fresh hidden frame at a MusicBrainz URL on this page's own
 * host (the cookie is per host; a frame from another site wouldn't get it). Requests that hit the
 * check together share the frame. Resolves true once the frame has left the check.
 *   o.log     (level, message)
 *   o.notify  (message) when it fails, for a toast: the user can pass it in another tab
 */
export function mbnReverify(url, init, o) {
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

/** What sync-gate.mjs inlines, in order. */
export const MBN_INLINE = {
    consts: { MBN_GAP, MBN_JITTER, MBN_BURST, MBN_KEY, MBN_VERSION, MBN_LOCK, MBN_LOCK_HOLD, MBN_MAX_HOLD, MBN_MAX_LEAD, MBN_TRACE_MAX, MBN_TRACE_DB, MBN_MERGE_WAIT, MBN_CACHE_TTL, MBN_CACHE_MAX, MBN_INC_ALONE },
    fns: [mbnGated, mbnState, mbnSleep, mbnRid, mbnTabId, mbnTabCheck, mbnTraceDb, mbnTraceKeep, mbnTrace, mbnHideUrl, mbnSlot, mbnLead, mbnAnswer, mbnBodySize, mbnBodyText, mbnLength, mbnGmSize, mbnReasons, mbnReasonOf, mbnLog, mbnGm, mbnGmFn, mbnXhr, mbnFetch, mbnEdited, mbnEditEpoch, mbnCacheUrl, mbnCacheGet, mbnCachePut, mbnHot, mbnUA, mbnWsFetch, mbnRawHeader, mbnWebsite, mbnIsCheck, mbnReverify],
};
