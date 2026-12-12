// Userscript-side logger. Every line goes to the suite's shared log window
// (ST-UI's mbuLog, #1200): levels, categories, the debug switch, the session
// history and Copy are the shared viewer's. The import bar's status line still
// shows the latest line while an import runs.
//
// Public API:
//
//   log.info(msg)   plain line
//   log.warn(msg)   a warning (counted on the bar's ⚠ pill)
//   log.error(msg)  an error (counted on the bar's ⛔ pill)
//   log.skip(msg)   an entity left out of the import (category "Skipped", not counted as a warning)
//   log.ok(msg)     a success line
//   log.table(el)   an HTML table, written as a Markdown table block
//   log.data(label, obj)  a source's raw data: the label as info, the JSON as a debug line
//   logDebug(line)  a debug line (recorded only while the log window's Debug switch is on)
//
// Callers may pass inline HTML (<strong>, <a>): it becomes plain text, a link as
// "text (url)", since the shared viewer shows text and makes URLs clickable.
//
// The shared log is made inside the UI bar's mount routine (the ST-UI block
// lives in its scope), so lines logged before `setSharedLog(L)` are buffered,
// mirrored to the console at once (#531: they explain a toolbar that mounts
// late), and replayed into the log when it arrives.

let _L = null;

// ── WARN / ERR tallies (issue #118) ─────────────────────────────────────────
// Per-import counts of warn/error lines, surfaced as pills in the bar header.
// `resetLogCounts()` is called at the start of each import run.
let _warn = 0, _err = 0;
let _countListener = null;

/** Register the badge renderer. Called once by ui-bar.js. */
export function onLogCounts(fn) { _countListener = fn; }

/** Current WARN / ERR tallies. */
export function getLogCounts() { return { warn: _warn, error: _err }; }

/** Zero the tallies (new import run) and notify the listener. */
export function resetLogCounts() { _warn = 0; _err = 0; _notifyCounts(); }

function _notifyCounts() {
    if (_countListener) { try { _countListener(_warn, _err); } catch (e) { /* never let logging break a run */ } }
}

// The review-table panel mounts here (#142).
let _review = null;
export function setReviewContainer(el) { _review = el; }
export function getReviewContainer() { return _review; }

const _pending = [];
const PENDING_MAX = 500;   // a stuck page must not grow this without bound

/** Hand the logger the shared log (mbuLog). Called by ui-bar.js; replays what was buffered. */
export function setSharedLog(L) {
    _L = L;
    _pending.splice(0, _pending.length).forEach(a => _write(...a));
}

/** The shared log, or null before the bar has mounted. */
export function sharedLog() { return _L; }

// inline HTML → plain text: a link keeps its address, tags go, entities decode
function _plain(msg) {
    return String(msg == null ? '' : msg)
        .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href, text) => {
            const t = text.replace(/<[^>]*>/g, '');
            return t && t !== href ? `${t} (${href})` : href;
        })
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
        .trim();
}

function _console(text, sev) {
    try {
        const line = '[credit_hoarder] ' + text;
        if (sev === 'error') console.error(line);
        else if (sev === 'warn') console.warn(line);
        else console.log(line);
    } catch (e) { /* never let logging break a run */ }
}

function _write(sev, text, cat, pre) {
    try {
        const L = cat ? _L.cat(cat) : _L;
        if (pre) L.pre(text);
        else if (sev === 'debug') L.debug(text);
        else L.add(sev, text);
    } catch (e) { /* never let logging break a run */ }
}

function _emit(sev, msg, cat, pre) {
    const text = pre ? String(msg) : _plain(msg);
    if (sev === 'warn')  { _warn++; _notifyCounts(); }
    else if (sev === 'error') { _err++; _notifyCounts(); }
    if (!_L) {
        if (sev !== 'debug') _console(text, sev);
        if (_pending.length < PENDING_MAX) _pending.push([sev, text, cat, pre]);
    } else _write(sev, text, cat, pre);
    // the bar's status line shows the latest line while an import runs (#118)
    if (sev === 'debug' || pre) return;
    const bar = typeof document !== 'undefined' ? document.querySelector('.discogs-bar') : null;
    if (bar?._setProgress) bar._setProgress(null, text.substring(0, 120));
}

// an HTML table → a Markdown table
function _tableMd(el) {
    const rows = [...(el?.querySelectorAll?.('tr') || [])];
    if (!rows.length) return '';
    const cells = rows.map(r => [...r.querySelectorAll('th,td')].map(c => (c.innerText || c.textContent || '').trim().replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|')));
    const widths = cells[0].map((_, i) => Math.max(...cells.map(r => (r[i] || '').length), 3));
    const pad = (s, w) => s + ' '.repeat(Math.max(0, w - s.length));
    const md = cells.map(row => '| ' + row.map((c, i) => pad(c || '', widths[i])).join(' | ') + ' |');
    if (md.length > 1) md.splice(1, 0, '| ' + widths.map(w => '-'.repeat(w)).join(' | ') + ' |');
    return md.join('\n');
}

export const log = {
    info:  msg => _emit('info', msg),
    ok:    msg => _emit('ok', msg),
    warn:  msg => _emit('warn', msg),
    error: msg => _emit('error', msg),
    // Entity skipped because it wasn't matched on MB in the review (#118): kept OUT
    // of the WARN tally, since the separate "N unresolved" pill counts these.
    skip:  msg => _emit('info', msg, 'Skipped'),
    table: el => { const md = _tableMd(el); if (md) _emit('info', md, null, true); },
    // a source's raw data: the label always, the JSON only while debug is on (it is large)
    data:  (label, obj) => {
        _emit('info', label);
        if (!_L || _L.debugOn()) { let j = ''; try { j = JSON.stringify(obj); } catch (e) { j = String(obj); } _emit('debug', `${_plain(label)}: ${j}`); }
    },
};

/** A debug line: recorded only while the log window's Debug switch is on. */
export function logDebug(line) { _emit('debug', line); }
