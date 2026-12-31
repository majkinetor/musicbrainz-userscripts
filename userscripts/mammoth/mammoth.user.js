// ==UserScript==
// @name         Mammoth
// @namespace    https://musicbrainz.org/
// @version      2026.12.31.163349
// @description  Edit-note memory for MusicBrainz: auto-remembers your last edit notes and lets you save reusable ones, recalling them from a compact panel beside the edit-note field on every edit form. A nicer replacement for Elephant Editor.
// @author       majkinetor
// @icon         data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0iIzdhNGExZiI+PHBhdGggZD0iTTIxIDE5QzIxIDEyLjUgMTcuNSA4LjUgMTEuNSA4LjVDNyA4LjUgNC4yIDExLjIgNC4yIDE1TDQuMiAxOVoiLz48Y2lyY2xlIGN4PSI3LjYiIGN5PSIxMC42IiByPSI1Ii8+PHJlY3QgeD0iNyIgeT0iMTYuNSIgd2lkdGg9IjIuOCIgaGVpZ2h0PSI1LjIiIHJ4PSIxLjMiLz48cmVjdCB4PSIxNSIgeT0iMTYuNSIgd2lkdGg9IjIuOCIgaGVpZ2h0PSI1LjIiIHJ4PSIxLjMiLz48L2c+PHBhdGggZD0iTTMuMSAxMS4yQzEuNiAxMy42IDIgMTYuNiAzLjcgMTguMUM0LjYgMTguOSA1LjkgMTguNiA2LjEgMTcuNUM2LjMgMTYuNSA1LjcgMTUuOCA1LjMgMTUuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjN2E0YTFmIiBzdHJva2Utd2lkdGg9IjIuNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTUuMiAxNS4yQzQuMSAxNi42IDQuMyAxOC4yIDUuNiAxOC45IiBmaWxsPSJub25lIiBzdHJva2U9IiNlZmU3ZDIiIHN0cm9rZS13aWR0aD0iMS40IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4NCg==
// @homepageURL  https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/mammoth/README.md
// @match        https://*.musicbrainz.org/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        unsafeWindow
// @run-at       document-idle
// ==/UserScript==
//
// Mammoth puts a compact saved-notes panel to the RIGHT of MusicBrainz's native
// Edit note field (textarea.edit-note), which appears on every edit form, and
// widens that (centered) field to make room.
//
//   - AUTO-HISTORY: remembers the last N edit notes you submit (default 10, deduped).
//   - SAVED notes: ★ favourite (sorts to top), drag (⠿) to reorder, 🗑 delete.
//     One line each (full text on hover).
//   - INSERT: a click applies your default action (append or replace, see ⚙);
//     right-click does the other. Ctrl/⌘ + ↑/↓ cycles saved notes, replacing the
//     field. Append skips a line already present. Never auto-overwrites blindly,
//     so it won't clobber notes Apollo / Credit Hoarder / Platform Check write.
//   - BABY MAMMOTHS (⚙ "Show mammoth babies"): the same save/reuse idea on other
//     controls — catalog number, label, artist, status, language… A small 🦣 pin
//     on each field recalls values you've saved for it; ★ pins one as an always-
//     visible button under the field; one entry can be the default (auto-fills an
//     empty field). Targets: a built-in release-editor set + any element another
//     script tags class="mmth-pin". Stored separately (mammoth-fields:data).

(function () {
  'use strict';
  // one copy per page: with String Theory and a standalone install both on, the newer one runs (#653)
  const SETTINGS_ONLY = typeof MBU_SETTINGS_ONLY !== 'undefined' && !!MBU_SETTINGS_ONLY;   // #851: String Theory started this copy only to open its settings
  // Mission Control's frames (Art Station's gallery and its hidden cover frame, mc_frame) show no
  // edit note and no field anyone types in, so Mammoth stays off there: its page-wide observer
  // ran on every change in every frame.
  try { if (window.top !== window && new URLSearchParams(location.search).has('mc_frame')) return; } catch (e) { /* no location */ }
  if (!SETTINGS_ONLY && !mbuClaim('mammoth', 'Mammoth')) return;
  try { console.info('[Mammoth] ' + mbuStartupInfo('Mammoth')); } catch (e) { /* no console */ }   // Mammoth keeps no session log
  try { if (mbuAutomated()) console.info('[Mammoth] automated mode: defaults are not filled in (#936)'); } catch (e) { /* no console */ }

  const KEY = 'mammoth:data';
  const SKEY = 'mammoth:settings';
  const DEFAULTS = { historySize: 10, hideHelp: false, defaultInsert: 'replace', visibleRows: 6, sideWidth: 300, appendNewline: true, minimized: true, showBabies: true, noteSort: 'manual', btnChars: 24, scopePerResource: false, customFields: [], v: 2 };   // defaultInsert: 'replace' | 'append'; noteSort: 'manual' | 'uses' | 'recent'; btnChars: pinned-button label length; scopePerResource: per-type note pools (#309); customFields: user-defined baby fields [{match,label,key,dx,entity}]
  const VERSION = '?';   // GM_info carries the real one; every script manager provides it (a hard-coded copy only ever went stale)
  const SYNTAX_URL = 'https://musicbrainz.org/doc/Edit_Note';
  const scriptVersion = () => { try { return GM_info.script.version || VERSION; } catch (e) { return VERSION; } };
  // #308: the 🦣 emoji (U+1F9A3) renders as a tofu box in Chrome on systems whose
  // emoji font lacks it (Firefox bundles its own, hence the inconsistency). Use a
  // self-contained vector mammoth everywhere the icon shows, so it's font-independent.
  // #564 (majkinetor): "Mammoth baby could be a bit lighter". The fur was a
  // fixed #7a4a1f, chosen against a white field; on a dark one it is a brown
  // smudge. Both colours are tokens now (see --mmth-fur / --mmth-tusk below),
  // written through style= rather than the fill= attribute, because a
  // presentation attribute is not a reliable place for var().
  const MAMMOTH_SVG = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" style="display:block"><g style="fill:var(--mmth-fur,#7a4a1f)"><path d="M21 19C21 12.5 17.5 8.5 11.5 8.5C7 8.5 4.2 11.2 4.2 15L4.2 19Z"/><circle cx="7.6" cy="10.6" r="5"/><rect x="7" y="16.5" width="2.8" height="5.2" rx="1.3"/><rect x="15" y="16.5" width="2.8" height="5.2" rx="1.3"/></g><path d="M3.1 11.2C1.6 13.6 2 16.6 3.7 18.1C4.6 18.9 5.9 18.6 6.1 17.5C6.3 16.5 5.7 15.8 5.3 15.3" fill="none" style="stroke:var(--mmth-fur,#7a4a1f)" stroke-width="2.7" stroke-linecap="round"/><path d="M5.2 15.2C4.1 16.6 4.3 18.2 5.6 18.9" fill="none" style="stroke:var(--mmth-tusk,#efe7d2)" stroke-width="1.4" stroke-linecap="round"/></svg>';

  // #309: optionally keep notes SEPARATE per edit-note entity type (release /
  // artist / recording / …), derived from the page URL — opt-in via the
  // "Scope per resource" setting. Off (default) = one shared pool ('all').
  const ENTITY_TYPES = ['area', 'artist', 'event', 'genre', 'instrument', 'label', 'place', 'recording', 'release', 'release-group', 'series', 'work'];
  const GLOBAL_SCOPE = 'all';
  function noteScope() {
    const seg = (location.pathname.split('/').filter(Boolean)[0] || '').toLowerCase();
    return ENTITY_TYPES.includes(seg) ? seg : 'other';
  }
  const SCOPE = noteScope();
  const scopeLabel = s => s === 'other' ? 'other' : s.replace(/-/g, ' ');
  // Multi-scope store: { [scope]: { saved, history } }. Migrate the old flat
  // { saved, history } into the shared 'all' pool (scoping is off by default).
  function loadStore() {
    let raw; try { raw = JSON.parse(GM_getValue(KEY, '{}') || '{}'); } catch (e) { raw = {}; }
    if (!raw || typeof raw !== 'object') raw = {};
    if (Array.isArray(raw.saved) || Array.isArray(raw.history)) raw = { [GLOBAL_SCOPE]: { saved: raw.saved || [], history: raw.history || [] } };
    return raw;
  }
  // v2 made the panel start minimized; the whole object was saved before, so a stored
  // minimized: false is the old default, not a choice: drop it once and the new default shows
  const loadSet = () => {
    let s; try { s = JSON.parse(GM_getValue(SKEY, '{}') || '{}') || {}; } catch (e) { s = {}; }
    if (!(s.v >= 2)) { if (s.minimized === false) delete s.minimized; s.v = 2; }
    return Object.assign({}, DEFAULTS, s);
  };
  const persistSet = () => { try { GM_setValue(SKEY, JSON.stringify(SET)); } catch (e) {} };           // quiet save (no re-render)
  const saveSet = () => { persistSet(); applyHelp(); render(); };

  // Built-in "OTB" baby fields — now seeded INTO the config (SET.customFields) so they're visible/editable
  // in the Fields tab like any custom field. Storage keys are derived from the LABEL (same-label fields share
  // one list) — no explicit `key`. `mbid:true` (JSON-only flag) enables entity-MBID capture on Label/Artist.
  const BUILTIN_FIELDS = [
    { match: 'input[id^="catno-"]', label: 'Catalog number' },
    { match: '#primary-type', label: 'Primary type' },
    { match: '#packaging', label: 'Packaging' },
    { match: '#language', label: 'Language' },
    { match: '#script', label: 'Script' },
    { match: 'select[id^="country-"]', label: 'Country' },
    { match: 'input[id^="label-"]', label: 'Label', mbid: true },
    { match: '#ac-source-single-artist, input[id^="ac-source-artist-"]', label: 'Artist', mbid: true },
    { match: '.attribute-container.text.task input[type="text"]', label: 'Task' },
  ];

  let SET = loadSet();
  // seed the built-ins once (merge-in any not already present by selector; never re-adds after you delete one)
  if (!SET.fieldsSeeded) { const have = new Set((SET.customFields || []).map(c => c && c.match)); SET.customFields = [...BUILTIN_FIELDS.filter(b => !have.has(b.match)).map(b => ({ ...b })), ...(SET.customFields || [])]; SET.fieldsSeeded = true; persistSet(); }
  // keys are now derived from the label — drop any explicit `key` left over from older seeds / pasted JSON
  if ((SET.customFields || []).some(c => c && c.key != null)) { SET.customFields.forEach(c => { if (c) delete c.key; }); persistSet(); }
  // Status moved to Apollo Editor's button bar, with its own default: drop the seeded baby from existing configs
  if (!SET.statusDropped) { SET.statusDropped = true; SET.customFields = (SET.customFields || []).filter(c => !(c && c.match === '#status')); persistSet(); }
  let STORE = loadStore();
  const dataKey = () => SET.scopePerResource ? SCOPE : GLOBAL_SCOPE;
  let DATA;
  function useScope() {   // (re)point DATA at the current pool (called on load + when the setting toggles)
    const k = dataKey();
    DATA = STORE[k] || (STORE[k] = { saved: [], history: [] });
    if (!Array.isArray(DATA.saved)) DATA.saved = [];
    if (!Array.isArray(DATA.history)) DATA.history = [];
  }
  useScope();
  const saveData = () => { try { GM_setValue(KEY, JSON.stringify(STORE)); } catch (e) {} render(); };
  const updateScopeChips = () => document.querySelectorAll('.mmth-scope').forEach(c => { c.style.display = SET.scopePerResource ? '' : 'none'; });
  const uid = () => 'n' + Math.random().toString(36).slice(2, 9);
  const babyMammoths = createBabyMammoths();   // field-memory module (gated by SET.showBabies)

  // ── data ops ─────────────────────────────────────────────────────────────────
  function recordHistory(text) {
    text = (text || '').trim(); if (!text) return;
    DATA.history = DATA.history.filter(h => h.text !== text);
    DATA.history.unshift({ text, ts: Date.now() });
    DATA.history = DATA.history.slice(0, Math.max(1, Math.min(50, SET.historySize | 0 || 10)));
    saveData();
  }
  function addSaved(text) {
    text = (text || '').trim(); if (!text) return false;
    if (DATA.saved.some(s => s.text === text)) return false;
    DATA.saved.push({ id: uid(), text, ts: Date.now() });
    saveData(); return true;
  }
  const removeSaved = id => { DATA.saved = DATA.saved.filter(s => s.id !== id); saveData(); };
  const removeHistory = text => { DATA.history = DATA.history.filter(h => h.text !== text); saveData(); };
  function reorder(srcId, tgtId, before) {
    if (srcId === tgtId) return;
    const a = DATA.saved, si = a.findIndex(s => s.id === srcId); if (si < 0) return;
    const [it] = a.splice(si, 1);
    let ti = a.findIndex(s => s.id === tgtId); if (ti < 0) { a.splice(si, 0, it); return; }
    a.splice(before ? ti : ti + 1, 0, it); saveData();
  }
  // #304: scaling helpers for big note lists.
  const togglePinNote = id => { const s = DATA.saved.find(x => x.id === id); if (s) { s.pinned = !s.pinned; saveData(); } };
  // record that a saved note was used (drives the "Most used" / "Recent" sort)
  function bumpUse(id) { const s = DATA.saved.find(x => x.id === id); if (!s) return; s.uses = (s.uses | 0) + 1; s.lastUsed = Date.now(); saveData(); }
  // display order for the Saved list — pinned never reorder the list (they get their
  // own quick-button bar); only the chosen sort mode reshuffles. Manual = stored order.
  function sortedSaved() {
    const a = DATA.saved.slice();
    const mode = SET.noteSort || 'manual';
    if (mode === 'uses')   a.sort((x, y) => (y.uses | 0) - (x.uses | 0) || (y.lastUsed || y.ts || 0) - (x.lastUsed || x.ts || 0));
    else if (mode === 'recent') a.sort((x, y) => (y.lastUsed || y.ts || 0) - (x.lastUsed || x.ts || 0));
    return a;
  }
  // #304: parse pasted notes — each line a note, or (byBlock) blank-line-separated
  // blocks so multi-line notes survive. Blank lines are dropped either way, so a
  // readable (blank-line) export round-trips fine in "1 note per line" mode too.
  function parseNotes(text, byBlock) {
    const parts = byBlock ? String(text || '').split(/\r?\n[ \t]*\r?\n/) : String(text || '').split(/\r?\n/);
    return parts.map(s => s.replace(/^\s+|\s+$/g, '')).filter(Boolean);
  }
  // add parsed notes to the edit-note saved list (dedup). Returns the added count.
  function addSavedNotes(notes) {
    let added = 0; const have = new Set(DATA.saved.map(s => s.text));
    for (const t of notes) { if (have.has(t)) continue; have.add(t); DATA.saved.push({ id: uid(), text: t, ts: Date.now() }); added++; }
    if (added) saveData();
    return added;
  }

  // ── insert (React-safe + undoable) ───────────────────────────────────────────
  const NATIVE_SET = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
  // Set the whole field value via the native edit pipeline so the change joins
  // the browser's undo stack — ctrl/⌘+Z restores the previous note (#226).
  // `execCommand` also fires a genuine `input` event, so the React-controlled
  // edit-note field (release editor) still updates. Falls back to the native
  // value setter + synthetic events if execCommand is unavailable or no-ops.
  const touchedNotes = new WeakSet();   // edit-note fields you wrote in (#1082), see captureNote
  function setValue(ta, val) {
    touchedNotes.add(ta);   // a note applied from Mammoth counts as yours (#1082)
    let ok = false;
    try {
      ta.focus();
      ta.setSelectionRange(0, ta.value.length);   // select all → replace as one undoable step
      ok = val ? document.execCommand('insertText', false, val)
               : document.execCommand('delete', false, null);
      if (ok && ta.value !== val) ok = false;      // some engines return true but no-op
    } catch (e) { ok = false; }
    if (!ok) {
      NATIVE_SET.call(ta, val);
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    }
    ta.dispatchEvent(new Event('change', { bubbles: true }));
  }
  // #304: set when Ctrl/⌘+, un-minimized the panel just to reach search — so we
  // re-minimize once a note is applied (or the search is cancelled).
  let restoredFromMin = false;
  const reMinIfRestored = () => { if (restoredFromMin) { restoredFromMin = false; setMinimized(true); } };
  function applyNote(ta, text, replace) {
    const cur = ta.value || '';
    if (!replace && cur.trim()) {
      // #212: don't append a note already in the field — match whole-field, a
      // blank-line-separated block, or a single line (handles multi-line notes).
      const norm = s => s.split('\n').map(l => l.replace(/[ \t]+/g, ' ').trim()).filter(Boolean).join('\n').trim();
      const tN = norm(text);
      const cands = [cur, ...cur.split(/\n{2,}/), ...cur.split('\n')].map(norm);
      if (tN && cands.includes(tN)) { toast('Already in the note'); reMinIfRestored(); return; }
    }
    setValue(ta, (replace || !cur.trim()) ? text : cur.replace(/\s+$/, '') + (SET.appendNewline ? '\n\n' : '\n') + text);
    ta.focus(); try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (e) {}
    reMinIfRestored();
  }
  // Toggle `marker` around the selection (GitHub-style): if the text is already
  // wrapped, strip the markers; otherwise add them. With no selection, act on the
  // word the caret is in (or just insert/remove an empty pair).
  function wrapSel(ta, marker) {
    const v = ta.value;
    const m = marker, ml = m.length;
    let s = ta.selectionStart ?? v.length, e = ta.selectionEnd ?? s;
    if (s === e) { let a = s, b = e; while (a > 0 && /\S/.test(v[a - 1])) a--; while (b < v.length && /\S/.test(v[b])) b++; if (b > a) { s = a; e = b; } }
    const sel = v.slice(s, e);
    const reselect = (from, len) => { ta.focus(); try { ta.setSelectionRange(from, from + len); } catch (x) {} };
    // #326: already wrapped — markers INSIDE the selection → unwrap
    if (sel.length >= 2 * ml && sel.startsWith(m) && sel.endsWith(m)) {
      const inner = sel.slice(ml, sel.length - ml);
      setValue(ta, v.slice(0, s) + inner + v.slice(e));
      reselect(s, inner.length);
      return;
    }
    // #326: already wrapped — markers just OUTSIDE the selection → unwrap
    if (v.slice(s - ml, s) === m && v.slice(e, e + ml) === m) {
      setValue(ta, v.slice(0, s - ml) + sel + v.slice(e + ml));
      reselect(s - ml, sel.length);
      return;
    }
    // otherwise wrap
    setValue(ta, v.slice(0, s) + m + sel + m + v.slice(e));
    if (sel) reselect(s + ml, sel.length);
    else { const caret = s + ml; ta.focus(); try { ta.setSelectionRange(caret, caret); } catch (x) {} }
  }

  // ── capture on submit ────────────────────────────────────────────────────────
  // Only a note you wrote yourself (typed, pasted, or applied from Mammoth) goes to History:
  // another script's automatic note (Falcon's links, Art Station's cover upload) is set from
  // code, which fires no trusted input, so a field nobody touched is skipped (#1082).
  document.addEventListener('input', e => { if (e.isTrusted && e.target.matches && e.target.matches('textarea.edit-note')) touchedNotes.add(e.target); }, true);
  const captureNote = () => document.querySelectorAll('textarea.edit-note').forEach(ta => { if (touchedNotes.has(ta)) recordHistory(ta.value); });
  document.addEventListener('submit', captureNote, true);
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button, input[type="submit"]'); if (!b) return;
    if (b.closest('.mmth-side, .mmth-pop')) return;   // our own buttons aren't edit submits
    const t = (b.textContent || b.value || '').trim().toLowerCase();
    if (b.id === 'enter-edit' || /^(enter edit|submit|add edit|save)/.test(t) || (b.classList && b.classList.contains('submit'))) captureNote();
  }, true);

  // ── styles ───────────────────────────────────────────────────────────────────
  // The shared design tokens (#562). Values live in dev/tokens/design-tokens.mjs and are
  // inlined here by dev/tokens/sync-tokens.mjs — edit them THERE, never in this block.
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
  const css = MBU_TOKENS + mbuUiCss() + `
  fieldset.editnote, .editnote { max-width:100% !important; }
  /* On the release editor the edit note sits in a 540px .half-width column whose
     only sibling is the changes warning (not a guidelines column), so give that
     column the full form width when Mammoth is active. The :has() selector scopes
     it to our column. min-width:0 lets the editnote fieldset (min-content by
     default) take that width so margin:auto can center it.
     SCOPED to the release editor (body.mmth-reledit): on entity-creation/edit
     pages (artist/label/… /create, /edit) the .editnote sits in a genuine
     half-width column beside the guidelines, and widening it to 100% broke that
     two-column layout — visibly so alongside scripts that write into it (#268). */
  .mmth-reledit .half-width:has(> .editnote.mmth-on), .mmth-reledit .col:has(> .editnote.mmth-on) { width:100% !important; max-width:100% !important; }
  .editnote.mmth-on { width:100% !important; max-width:100% !important; min-width:0 !important; box-sizing:border-box; }
  .editnote.mmth-on > .row { width:100% !important; box-sizing:border-box; }
  /* hide only the redundant inline "Edit note:" label next to the field — keep
     the section header (the fieldset's legend) visible (#212). */
  .editnote.mmth-on > .row > label[for] { display:none !important; }
  /* align-items:flex-start (not stretch) so the panel keeps its own bounded
     height. Stretch made the panel grow to match the field, and the #229 floor
     (field min-height = panel height) then fed back through it — each pass added
     the field's padding/border, inflating both without bound (#245). The field is
     still floored to the panel via JS, so it's never shorter. */
  .mmth-wrap { display:flex; gap:0; align-items:flex-start; width:100%; max-width:1040px; margin:6px auto; box-sizing:border-box; position:relative; }
  /* #304: field column = textarea + pinned-quick-buttons bar, stacked */
  .mmth-fieldcol { flex:1 1 auto; min-width:0; display:flex; flex-direction:column; }
  .mmth-fieldcol > textarea.edit-note { width:100% !important; min-width:0; box-sizing:border-box; }
  /* #288/#290: foreign edit-note error/warning <p>s that MB (and other scripts)
     insert next to the textarea are RELOCATED out of the flex row by JS (see
     relocateForeign) so they never sit beside the field. No flex-wrap here — that
     made the panel itself wrap below the field in a narrow column (#290). */
  /* Minimized mode (#265): the panel collapses to a small Mammoth badge in the
     field's top-right corner; the field takes the full width and the panel floats
     in only on hover. No width/height coupling, so it can't feed the #245 loop. */
  .mmth-min .mmth-vsep { display:none !important; }
  .mmth-min > .mmth-side { position:absolute; top:30px; right:2px; z-index:60; display:none;
                           box-shadow:0 8px 26px rgba(20,50,35,.22); }
  .mmth-min > .mmth-side.mmth-open { display:flex; }
  .mmth-badge { display:none; position:absolute; top:4px; right:5px; z-index:61; width:25px; height:25px;
                align-items:center; justify-content:center; cursor:pointer; border:1px solid var(--mbu-border);
                border-radius:7px; background:var(--mbu-bg); box-shadow:0 1px 3px rgba(0,0,0,.12);
                font-size:15px; line-height:1; user-select:none; }
  .mmth-badge:hover { background:var(--mbu-ok-bg); border-color:var(--mbu-ok); }
  .mmth-min > .mmth-badge { display:flex; }
  .mmth-vsep { flex:none; width:9px; align-self:flex-start; cursor:col-resize; position:relative; }   /* #304: height synced to the field (not the field+pinbar column) */
  .mmth-vsep::before { content:''; position:absolute; left:4px; top:0; bottom:0; width:1px; background:var(--mbu-bg-sunken); }
  .mmth-vsep:hover::before, .mmth-vsep.mmth-dragv::before { background:#5aa67e; width:3px; left:3px; }
  .mmth-hidehelp > p { display:none !important; }
  .mmth-side { flex:0 0 300px; max-width:300px; display:flex; flex-direction:column; border:1px solid var(--mbu-border);
               border-radius:8px; background:var(--mbu-bg); font:12px/1.35 -apple-system,Segoe UI,Arial,sans-serif; overflow:hidden; }
  .mmth-ft { display:flex; align-items:center; gap:2px; padding:3px 5px; border-bottom:1px solid var(--mbu-border); background:var(--mbu-bg-raised); }
  .mmth-fb { cursor:pointer; border:none; background:none; font-size:13px; line-height:1; padding:3px 6px; border-radius:5px; color:var(--mbu-text-dim); }
  .mmth-fb:hover { background:var(--mbu-ok-bg); }
  .mmth-fb.on { background:var(--mbu-ok-bg); color:var(--mbu-ok); }
  .mmth-fb.mmth-spacer { flex:1; pointer-events:none; }
  .mmth-fb.mmth-grp { margin-left:10px; }
  /* #309: per-type scope indicator (release / artist / recording / …) */
  .mmth-scope { align-self:center; flex:none; font-size:10px; color:var(--mbu-text-dim); background:var(--mbu-bg-raised); border:1px solid var(--mbu-border); border-radius:9px; padding:1px 7px; margin-right:4px; white-space:nowrap; max-width:72px; overflow:hidden; text-overflow:ellipsis; }
  .mmth-ft { flex-wrap:wrap; }   /* #304: never clip toolbar buttons — wrap as a last resort below the min width */
  /* #304: opt-in search row (search box + count) between the toolbar and the list */
  .mmth-filterrow { display:flex; align-items:center; gap:5px; padding:3px 5px; border-bottom:1px solid var(--mbu-border); background:var(--mbu-bg); }
  /* width:auto !important defends against MB's form CSS (#content input), which
     otherwise forces a fixed width and squashes the flex layout (#304) */
  /* display:block !important beats MB's ".add-edit-note input { display:none }" (which
     otherwise hides our search box on /edit and /edits pages); width:auto !important beats
     MB's fixed input width. #304 */
  .mmth-filter { display:block !important; flex:1 1 auto; min-width:0; width:auto !important; box-sizing:border-box; border:1px solid var(--mbu-border); border-radius:5px; padding:2px 6px; font:12px -apple-system,Segoe UI,Arial,sans-serif; }
  .mmth-filter:focus { outline:none; border-color:var(--mbu-ok); }
  .mmth-count { flex:none; font-size:11px; color:var(--mbu-text-weak); white-space:nowrap; }
  /* #304: pinned saved notes as quick-insert buttons BELOW the field (like baby-field bars) */
  :root { --mmth-fur:#7a4a1f; --mmth-tusk:#efe7d2; }
  :root[data-mbu-theme="dark"] { --mmth-fur:#c98a44; --mmth-tusk:#f6efdd; }
  .mmth-pinbar { display:flex; flex-wrap:wrap; gap:5px; margin:5px 0 2px; }
  .mmth-segb { border:1px solid var(--mbu-border) !important; background:var(--mbu-bg); border-radius:7px; padding:3px 10px !important; font:12px/1.2 -apple-system,Segoe UI,Arial,sans-serif !important; color:var(--mbu-ok); cursor:pointer; max-width:200px; height:auto !important; min-height:0 !important; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; box-shadow:0 1px 2px rgba(0,0,0,.06); }
  .mmth-segb:hover { background:var(--mbu-ok-bg); border-color:var(--mbu-ok); }
  .mmth-row.mmth-pinned .mmth-txt::before { content:'★'; color:var(--mbu-warn); margin-right:4px; font-size:10px; vertical-align:1px; }
  /* #304: tabbed config window (Settings / Import-Export) */
  .mmth-cfgtabs { display:flex; gap:4px; margin:0 0 8px; border-bottom:1px solid var(--mbu-border); }
  .mmth-cfgtab { border:none; background:none; padding:4px 9px; font-size:12px; color:var(--mbu-text-dim); cursor:pointer; border-bottom:2px solid transparent; margin-bottom:-1px; }
  .mmth-cfgtab:hover { color:var(--mbu-ok); }
  .mmth-cfgtab.on { color:var(--mbu-ok); border-bottom-color:var(--mbu-ok); font-weight:600; }
  .mmth-cfgsec { font-weight:600; font-size:11px; color:var(--mbu-text-dim); text-transform:uppercase; letter-spacing:.04em; margin:10px 0 4px; padding-bottom:2px; border-bottom:1px solid var(--mbu-border); }
  .mmth-cfgpane > .mmth-cfgsec:first-child { margin-top:2px; }
  /* custom baby fields (config) */
  /* Custom fields — flat, borderless grid */
  .mmth-cf-top { display:flex; align-items:center; gap:6px; margin:2px 0 8px; }
  .mmth-cf-total { margin-left:auto; font-size:11px; color:var(--mbu-text-dim); white-space:nowrap; }
  .mmth-cf-total b { font-weight:700; color:var(--mbu-ok); }
  .mmth-cf-total .mmth-cf-off-n { color:var(--mbu-warn); }
  .mmth-cf-list { display:flex; flex-direction:column; gap:0; margin:0 0 4px; max-height:46vh; overflow-y:auto; overflow-x:hidden; }
  .mmth-cf-list::-webkit-scrollbar { width:8px; }
  .mmth-cf-list::-webkit-scrollbar-thumb { background:var(--mbu-bg-sunken); border-radius:4px; }
  .mmth-cf-row { display:flex; align-items:center; gap:5px; flex-wrap:nowrap; padding:0 3px; border-radius:5px; }
  .mmth-cf-row:hover { background:var(--mbu-bg-raised); }
  .mmth-cf-in { border:none; border-bottom:1px solid var(--mbu-border); border-radius:0; background:transparent; padding:2px 3px; font:11.5px -apple-system,Segoe UI,Arial,sans-serif; box-sizing:border-box; min-width:0; }
  .mmth-cf-in:focus { outline:none; border-bottom-color:var(--mbu-ok); }
  .mmth-cf-in::placeholder { color:var(--mbu-text-weak); }
  .mmth-cf-match { flex:1 1 auto; min-width:90px; }
  .mmth-cf-in[type=number] { border:none; border-bottom:1px solid var(--mbu-border); -moz-appearance:textfield; text-align:center; }   /* -moz-appearance:textfield hides FF spinners; keep the flat border (appearance:textfield re-added a native box in Chromium) */
  .mmth-cf-in[type=number]::-webkit-inner-spin-button, .mmth-cf-in[type=number]::-webkit-outer-spin-button { -webkit-appearance:none; margin:0; }
  .mmth-cf-sub { display:inline-flex; align-items:center; gap:3px; font-size:11px; color:var(--mbu-text-weak); white-space:nowrap; cursor:pointer; }
  /* matches count — a compact green pill; grey when 0, red when the selector is invalid */
  .mmth-cf-cnt { min-width:18px; text-align:center; font:700 10px/16px -apple-system,Segoe UI,Arial,sans-serif; color:var(--mbu-ok); background:var(--mbu-ok-bg); border-radius:9px; padding:0 5px; }
  .mmth-cf-cnt:empty { background:none; }
  .mmth-cf-cnt.mmth-cf-zero { color:var(--mbu-text-weak); background:var(--mbu-bg-raised); }
  .mmth-cf-cnt.mmth-cf-bad { color:var(--mbu-text-on-accent); background:#c0392b; }
  .mmth-cf-del { border:none; background:none; cursor:pointer; font-size:13px; padding:2px 4px; border-radius:4px; visibility:hidden; }
  .mmth-cf-row:hover .mmth-cf-del { visibility:visible; }
  .mmth-cf-del:hover { background:var(--mbu-error-bg); }
  /* enable/disable toggle — shown on row hover, and always on a disabled row so it can be switched back */
  .mmth-cf-tog { border:none; background:none; cursor:pointer; font-size:11px; line-height:1; padding:2px 3px; border-radius:4px; color:var(--mbu-ok); visibility:hidden; }
  .mmth-cf-tog:hover { background:var(--mbu-ok-bg); }
  .mmth-cf-row:hover .mmth-cf-tog, .mmth-cf-row.mmth-cf-off .mmth-cf-tog { visibility:visible; }
  .mmth-cf-row.mmth-cf-off { background:var(--mbu-bg); }
  .mmth-cf-row.mmth-cf-off .mmth-cf-in, .mmth-cf-row.mmth-cf-off .mmth-cf-cnt, .mmth-cf-row.mmth-cf-off .mmth-cf-sub { opacity:.4; }
  .mmth-cf-row.mmth-cf-off .mmth-cf-tog { color:var(--mbu-text-weak); }
  .mmth-cf-add { border:1px dashed var(--mbu-border); background:var(--mbu-bg); border-radius:var(--mbu-radius); padding:5px 12px; cursor:pointer; color:var(--mbu-ok); font-size:12px;font-family:inherit; }
  .mmth-cf-add:hover { background:var(--mbu-ok-bg); }
  .mmth-cf-empty { color:var(--mbu-text-weak); font-style:italic; font-size:12px; padding:2px 0; }
  .mmth-cf-reset { margin-left:6px; border:1px solid var(--mbu-border); background:var(--mbu-bg); border-radius:5px; padding:2px 9px; font:11px -apple-system,Segoe UI,Arial,sans-serif; color:var(--mbu-ok); cursor:pointer; text-transform:none; letter-spacing:normal; }
  .mmth-cf-reset:hover { background:var(--mbu-ok-bg); border-color:var(--mbu-ok); }
  .mmth-cf-mode { border:1px solid var(--mbu-border); background:var(--mbu-bg); border-radius:5px; padding:2px 9px; font:11px -apple-system,Segoe UI,Arial,sans-serif; color:var(--mbu-ok); cursor:pointer; text-transform:none; letter-spacing:normal; }
  .mmth-cf-mode:hover { background:var(--mbu-ok-bg); border-color:var(--mbu-ok); }
  .mmth-cf-json { width:100%; box-sizing:border-box; min-height:150px; font:12px/1.4 ui-monospace,Consolas,monospace; border:1px solid var(--mbu-border); border-radius:var(--mbu-radius); padding:7px; resize:vertical; }
  .mmth-cf-json:focus { outline:none; border-color:var(--mbu-ok); }
  .mmth-cf-jsonrow { display:flex; align-items:center; gap:9px; margin-top:6px; }
  .mmth-cf-jsonapply { border:1px dashed var(--mbu-border); background:var(--mbu-bg); border-radius:var(--mbu-radius); padding:5px 12px; cursor:pointer; color:var(--mbu-ok); font-size:12px;font-family:inherit; }
  .mmth-cf-jsonapply:hover { background:var(--mbu-ok-bg); }
  .mmth-cf-jsonmsg { font-size:11px; color:var(--mbu-text-weak); }
  .mmth-cf-jsonmsg.mmth-cf-bad { color:var(--mbu-error); }
  /* #304: import/export pane (the pane IS the flex column — no inner .mmth-io wrapper) */
  .mmth-cfgpane[data-pane="io"] { display:flex; flex-direction:column; gap:8px; }
  .mmth-io-modes { display:flex; flex-flow:row wrap; gap:6px 18px; font-size:12px; align-items:center; }
  .mmth-io-modes label { margin:0; display:inline-flex; align-items:center; gap:6px; }
  /* width/height !important to beat MB's #content textarea form CSS (#304) */
  .mmth-io-ta { width:100% !important; box-sizing:border-box; height:160px !important; min-height:120px; resize:vertical; border:1px solid var(--mbu-border); border-radius:5px; padding:6px 8px; font:13px/1.55 -apple-system,Segoe UI,Arial,sans-serif; }
  .mmth-io-row { display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
  .mmth-io-btn { cursor:pointer; border:1px solid var(--mbu-border); background:var(--mbu-bg); border-radius:5px; padding:2px 8px; font-size:12px; color:var(--mbu-ok); }
  .mmth-io-btn:hover { background:var(--mbu-ok-bg); border-color:var(--mbu-ok); }
  .mmth-io-msg { font-size:11px; color:var(--mbu-text-weak); }
  .mmth-list { flex:1 1 auto; overflow-y:auto; scrollbar-width:none; }
  .mmth-list::-webkit-scrollbar { width:0; height:0; }
  .mmth-row { display:flex; align-items:center; gap:4px; padding:4px 6px; border-top:1px solid var(--mbu-border); cursor:pointer; }
  .mmth-row:first-child { border-top:none; }
  .mmth-row:hover { background:var(--mbu-ok-bg); }
  .mmth-row.mmth-cyc { background:var(--mbu-ok-bg); }
  .mmth-row.mmth-drop-before { box-shadow:inset 0 2px 0 #2c7a51; }
  .mmth-row.mmth-drop-after { box-shadow:inset 0 -2px 0 #2c7a51; }
  .mmth-row.mmth-dragging { opacity:.45; }
  .mmth-grab { flex:none; cursor:grab; color:var(--mbu-text-weak); font-size:12px; user-select:none; opacity:0; }
  .mmth-row:hover .mmth-grab { opacity:1; }
  .mmth-grab:active { cursor:grabbing; }
  .mmth-txt { flex:1 1 auto; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color:var(--mbu-text); }
  .mmth-rowacts { flex:none; display:flex; gap:1px; opacity:0; }
  .mmth-row:hover .mmth-rowacts { opacity:1; }
  .mmth-ra { cursor:pointer; border:none; background:none; color:var(--mbu-text-dim); font-size:11px; line-height:1; padding:1px 2px; border-radius:3px; }
  .mmth-ra:hover { background:var(--mbu-ok-bg); color:var(--mbu-ok); }
  .mmth-empty { padding:12px 8px; color:var(--mbu-text-weak); font-style:italic; text-align:center; }
  .mmth-pop { position:fixed; z-index:2147483647; background:var(--mbu-bg); border:1px solid var(--mbu-border); border-radius:8px; box-shadow:0 8px 26px rgba(20,50,35,.2);   /* max — the config/syntax popup must clear any host modal (GT/ISRC live near max) */
              padding:10px 12px; font:13px/1.45 -apple-system,Segoe UI,Arial,sans-serif; color:var(--mbu-text); width:280px; }
  .mmth-cfg { width:360px; max-height:90vh; overflow:hidden; }   /* #304 wider config window; cap height — the Babies list scrolls internally */
  .mmth-cfg.mmth-cfg-wide { width:min(660px,94vw); }   /* Fields tab: roomier so each custom-field row fits one line */
  .mmth-pop h4 { margin:-10px -12px 8px; padding:6px 10px; font-size:13px; display:flex; align-items:center; gap:6px; background:var(--mbu-bg-raised); border-bottom:1px solid var(--mbu-border); border-radius:8px 8px 0 0; }
  .mmth-tip { color:var(--mbu-text-weak); font-size:11px; margin:0 0 4px 22px; }
  .mmth-pop h4 .mmth-ver { color:var(--mbu-text-weak); font-weight:400; font-size:11px; }
  .mmth-pop h4 a { margin-left:auto; font-size:11px; color:var(--mbu-ok); text-decoration:none; font-weight:600; }
  .mmth-pop h4 .mmth-h4ic { display:inline-flex; width:18px; height:18px; flex:none; }   /* #308 vector mammoth */
  .mmth-badge svg { width:19px; height:19px; }                                            /* #308 vector mammoth */
  .mmth-pop label { display:flex; align-items:center; gap:6px; margin:5px 0; cursor:pointer; }
  .mmth-pop input[type="number"]:not(.mmth-cf-in):not(.mbu-step>*) { width:46px; border:1px solid var(--mbu-border); border-radius:4px; padding:1px 4px; }
  .mmth-pop select:not(.mmth-cf-in):not(.mbu-select) { border:1px solid var(--mbu-border); border-radius:4px; padding:1px 4px; }
  .mmth-pop code { background:var(--mbu-bg-raised); border-radius:3px; padding:0 3px; font-size:12px; }
  .mmth-pop .mmth-syn { display:grid; grid-template-columns:auto 1fr; gap:3px 10px; margin:4px 0; }
  .mmth-pop .mmth-sub { font-weight:600; font-size:12px; margin:8px 0 2px; }
  /* While an MB dialog/popover is open, hide Mammoth's panel (incl. the minimized
     badge) and its popovers — MB's dialogs carry no z-index, so our UI would float
     on top of them. visibility keeps the docked panel's layout (no jump). #313
     Uses mmthf-anydialog (set for ANY open dialog), not mmthf-dialog (blocking
     only): a dialog that HOSTS babies is non-blocking so its own pins stay, but the
     main panel/badge must still hide under it (else it floats over — #400). */
  html.mmthf-anydialog .mmth-side, html.mmthf-anydialog .mmth-badge, html.mmthf-anydialog .mmth-pop { visibility:hidden !important; pointer-events:none !important; }
  `;
  (function () { const s = document.createElement('style'); s.textContent = css; (document.head || document.documentElement).appendChild(s); })();
  // #268: only the release editor wants its edit-note .half-width column widened to
  // full width. Tag it so the widening rule above is scoped to it and never disturbs
  // the two-column layout of entity create/edit pages (artist, label, work, …).
  if (/^\/release\/(?:add|[0-9a-f-]{36}\/edit)(?:[/?#]|$)/.test(location.pathname)) document.documentElement.classList.add('mmth-reledit');

  // Show a toast near where the user is acting (the Mammoth panel / button they just
  // clicked) instead of pinned to the top of the page, which reads as unrelated (#268
  // follow-up). Falls back to top-centre when there's no recent Mammoth interaction.
  let _toastPt = null;
  document.addEventListener('pointerdown', e => { const t = e.target.closest && e.target.closest('.mmth-side, .mmth-pop, .mmth-wrap, .mmth-badge'); if (t) _toastPt = { x: e.clientX, y: e.clientY }; }, true);
  // #563: the shared toast. Mammoth was the only script anchoring a toast to the
  // click point, so that became the standard component's `at` option rather than
  // being dropped — the 1.5s duration is kept too, it is deliberately quick.
  function toast(msg) { return mbuToast(msg, { ms: 1500, at: _toastPt || undefined }); }

  // #305: dismiss our popovers on the outside *click* (capture), NOT mousedown.
  // Tearing the popover down on mousedown removed what was under the cursor, so the
  // trailing mouseup/click fell through to whatever sat beneath it (e.g. Apollo's
  // cover-art thumbnail under the field) and activated it — "cover art opened when
  // selecting a label". Handling the click lets us swallow that exact event so the
  // dismiss can never double as activating something below.
  // ── popovers (settings + syntax help) ────────────────────────────────────────
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; document.removeEventListener('click', onPopDown, true); document.removeEventListener('keydown', onPopKey, true); } }
  function onPopDown(e) { if (pop && !pop.contains(e.target) && !e.target.closest('.mmth-pop-anchor')) { e.preventDefault(); e.stopPropagation(); closePop(); } }
  function onPopKey(e) { if (pop && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closePop(); } }   // #347: ESC closes the settings / syntax popup
  function placePop(p, anchor) {
    const W = p.offsetWidth, H = p.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    const r = anchor && anchor.getBoundingClientRect();
    if (!r || (!r.width && !r.height)) {
      // anchor gone/hidden (e.g. a baby pin that re-hid) — sensible centred fallback
      p.style.left = Math.max(6, Math.round((vw - W) / 2)) + 'px'; p.style.top = '70px';
    } else {
      // #304: open just BELOW the trigger and clamp into the viewport, so the popover
      // stays next to what opened it instead of jumping above (which clamped to the
      // top-left corner when opened from a baby pin low on a tall page).
      const left = Math.max(6, Math.min(vw - W - 6, r.left));
      let top = r.bottom + 4;                              // below the trigger
      if (top + H > vh - 6) {                              // would overflow the bottom
        const above = r.top - H - 6;                       // try above if it fits, else clamp
        top = above >= 6 ? above : (vh - H - 6);
      }
      // …and never below the viewport: an anchor already off screen (the page grew, or was
      // scrolled, since it was clicked) put "above it" off screen too, out of reach.
      top = Math.min(top, vh - H - 6);
      p.style.left = left + 'px'; p.style.top = Math.max(6, top) + 'px';
    }
    setTimeout(() => { document.addEventListener('click', onPopDown, true); document.addEventListener('keydown', onPopKey, true); }, 0);
  }
  // #304: drag the popover by its header (so it can be moved out of the way).
  function makeDraggable(popEl, handle) {
    // A missing handle means "not draggable", not "throw". This threw for real:
    // losing the drag affordance is a small thing, taking the rest of the caller
    // down with it is not.
    if (!handle) return;
    handle.classList.add('mmth-draghandle');
    let sx = 0, sy = 0, sl = 0, st = 0, on = false;
    const move = e => {
      if (!on) return;
      let l = sl + (e.clientX - sx), t = st + (e.clientY - sy);
      l = Math.max(6, Math.min(window.innerWidth - popEl.offsetWidth - 6, l));
      t = Math.max(6, Math.min(window.innerHeight - popEl.offsetHeight - 6, t));
      popEl.style.left = l + 'px'; popEl.style.top = t + 'px';
    };
    const up = () => { on = false; document.removeEventListener('mousemove', move, true); document.removeEventListener('mouseup', up, true); };
    handle.addEventListener('mousedown', e => {
      if (e.target.closest('a, button, input, select, textarea')) return;   // don't hijack the Help link etc.
      on = true; popEl.dataset.moved = '1'; const r = popEl.getBoundingClientRect(); sl = r.left; st = r.top; sx = e.clientX; sy = e.clientY;
      e.preventDefault(); document.addEventListener('mousemove', move, true); document.addEventListener('mouseup', up, true);
    });
  }
  // #304/#309: tabbed config window — Settings + Import / Export. `io` lets the
  // caller scope import/export to a specific field (e.g. a baby field's values).
  function openSettings(anchor, tab, io) {
    closePop();
    const p = document.createElement('div'); p.className = 'mmth-pop mmth-cfg';
    p.innerHTML = `
      ${mbuCfgHeader({ script: 'mammoth', name: 'Mammoth', version: scriptVersion(), icon: MAMMOTH_SVG })}
      <div class="mmth-cfgtabs">
        <button type="button" class="mmth-cfgtab" data-tab="settings">Settings</button>
        <button type="button" class="mmth-cfgtab" data-tab="fields">Babies</button>
        <button type="button" class="mmth-cfgtab" data-tab="io">Import / Export</button>
      </div>
      <div class="mmth-cfgpane" data-pane="settings">
        <div class="mmth-cfgsec">Edit note settings</div>
        <label data-tip="Keep saved notes and history apart per edit-note type\nRelease, artist, recording, …"><input type="checkbox" class="mmth-s-scope"> Scope per resource</label>
        <label><input type="checkbox" class="mmth-s-help"> Hide help text</label>
        <label>Sort saved notes
          <select class="mmth-s-sort"><option value="manual">Manual</option><option value="uses">Most used</option><option value="recent">Recent</option></select>
        </label>
        <label data-tip="What a click on a saved note does\nRight-click: the other one">Default click action
          <select class="mmth-s-ins"><option value="replace">replace</option><option value="append">append</option></select>
        </label>
        <label><input type="checkbox" class="mmth-s-nl"> Insert empty line when appending</label>
        <label>Items shown <input type="number" class="mmth-s-rows" min="1" max="30"></label>
        <label>History size <input type="number" class="mmth-s-hist" min="1" max="50"></label>
        <div class="mmth-cfgsec">General</div>
        <label><input type="checkbox" class="mmth-s-babies"> Show mammoth babies</label>
        <label>Button label length <input type="number" class="mmth-s-btnchars" min="4" max="80"></label>
      </div>
      <div class="mmth-cfgpane" data-pane="fields" style="display:none">
        <div class="mmth-cf-top"><button type="button" class="mmth-cf-add">＋ Add field</button><button type="button" class="mmth-cf-reset" data-tip="Add back the built-in fields you removed\nCatalog №, status, label, artist, Task, …">↺ Defaults</button><span class="mmth-cf-total"></span><button type="button" class="mmth-cf-mode">{ } JSON</button></div>
        <div class="mmth-cf-list"></div>
        <textarea class="mmth-cf-json" spellcheck="false" style="display:none" placeholder='[{ "selector": "div.instrument input", "label": "Instrument", "deltax": 16 }]'></textarea>
        <div class="mmth-cf-jsonrow" style="display:none"><button type="button" class="mmth-cf-jsonapply">Apply</button><span class="mmth-cf-jsonmsg"></span></div>
      </div>
      <div class="mmth-cfgpane" data-pane="io" style="display:none">
        <div class="mmth-io-modes">
          <label><input type="radio" name="mmth-iomode" value="line" checked> 1 note per line</label>
          <label><input type="radio" name="mmth-iomode" value="block"> empty line separates notes</label>
        </div>
        <textarea class="mmth-io-ta" placeholder="Paste notes to import, or press Export to fill this box."></textarea>
        <div class="mmth-io-row">
          <button type="button" class="mmth-io-btn mmth-io-import">Import</button>
          <button type="button" class="mmth-io-btn mmth-io-export">Export all</button>
          <span class="mmth-io-msg"></span>
        </div>
        <div class="mmth-tip mmth-io-help" style="margin-left:0"></div>
      </div>`;
    document.body.appendChild(p); pop = p;
    // #304: movable config window. The handle is the SHARED config header
    // (.mbu-cfg-h) — #563 replaced the old <h4> with it, and this line still asked
    // for the <h4>. It got null, makeDraggable threw on handle.classList, and
    // every line of openSettings after this one — the tab wiring, all the option
    // handlers, the close button — never ran. The window opened and did nothing.
    makeDraggable(p, p.querySelector('.mbu-cfg-h, h4'));
    // tab switching — only toggles the pane; position stays put (re-placing here made
    // the window jump because the two tabs differ in height). #304
    const tabs = [...p.querySelectorAll('.mmth-cfgtab')], panes = [...p.querySelectorAll('.mmth-cfgpane')];
    // Fields (one row per field) and Import/Export (long "name <mbid>" lines) need more horizontal room →
    // widen the window on those tabs. Re-place only when the wide state actually flips, so it doesn't jump.
    const showTab = name => {
      const wasWide = p.classList.contains('mmth-cfg-wide');
      tabs.forEach(t => t.classList.toggle('on', t.dataset.tab === name)); panes.forEach(pn => { pn.style.display = pn.dataset.pane === name ? '' : 'none'; });
      const wide = name === 'fields' || name === 'io'; p.classList.toggle('mmth-cfg-wide', wide);
      if (wide !== wasWide) placePop(p, anchor);
    };
    tabs.forEach(t => t.onclick = () => { showTab(t.dataset.tab); SET.lastTab = t.dataset.tab; persistSet(); });   // remember the tab across opens
    // ── Settings pane ──
    mbuControls(p.querySelector('[data-pane="settings"]'));   // the shared drop-downs and − n + steppers
    const scope = p.querySelector('.mmth-s-scope'); scope.checked = SET.scopePerResource === true;
    scope.onchange = () => { SET.scopePerResource = scope.checked; persistSet(); useScope(); updateScopeChips(); render(); };
    const help = p.querySelector('.mmth-s-help'); help.checked = !!SET.hideHelp;
    const ins = p.querySelector('.mmth-s-ins'); ins.value = SET.defaultInsert;
    const nl = p.querySelector('.mmth-s-nl'); nl.checked = SET.appendNewline !== false;
    const sort = p.querySelector('.mmth-s-sort'); sort.value = SET.noteSort || 'manual';
    const btnc = p.querySelector('.mmth-s-btnchars'); btnc.value = SET.btnChars || 24;
    const rows = p.querySelector('.mmth-s-rows'); rows.value = SET.visibleRows;
    const hist = p.querySelector('.mmth-s-hist'); hist.value = SET.historySize;
    help.onchange = () => { SET.hideHelp = help.checked; saveSet(); };
    ins.onchange = () => { SET.defaultInsert = ins.value; saveSet(); };
    nl.onchange = () => { SET.appendNewline = nl.checked; saveSet(); };
    sort.onchange = () => { SET.noteSort = sort.value; persistSet(); render(); };
    btnc.onchange = () => { SET.btnChars = Math.max(4, Math.min(80, parseInt(btnc.value, 10) || 24)); btnc.value = SET.btnChars; saveSet(); babyMammoths.relabel(); };
    rows.onchange = () => { SET.visibleRows = Math.max(1, Math.min(30, parseInt(rows.value, 10) || 6)); rows.value = SET.visibleRows; saveSet(); };
    hist.onchange = () => { SET.historySize = Math.max(1, Math.min(50, parseInt(hist.value, 10) || 10)); hist.value = SET.historySize; saveSet(); recordHistory(''); };
    const babies = p.querySelector('.mmth-s-babies'); babies.checked = SET.showBabies !== false;
    babies.onchange = () => { SET.showBabies = babies.checked; persistSet(); babyMammoths.toggle(babies.checked); };
    // ── Fields pane ── custom baby fields: a user-editable list of {match,label,key,dx,entity}. Persisted in
    // SET; each edit re-scans the page (debounced) so pins appear/disappear live. Bad/empty selectors show a
    // "bad selector" / match count so a typo is caught before it litters pins.
    const cfList = p.querySelector('.mmth-cf-list'), cfTotal = p.querySelector('.mmth-cf-total');
    const cfCount = sel => { try { return document.querySelectorAll(sel).length; } catch (e) { return -1; } };
    let cfRefreshT = 0;
    const cfApply = () => { persistSet(); clearTimeout(cfRefreshT); cfRefreshT = setTimeout(() => { try { babyMammoths.refresh(); } catch (e) {} }, 400); };
    function renderFields() {
      SET.customFields = SET.customFields || [];
      cfList.textContent = '';
      if (cfTotal) {
        const n = SET.customFields.length, off = SET.customFields.filter(c => c && c.enable === false).length;
        cfTotal.innerHTML = `<b>${n}</b> ${n === 1 ? 'field' : 'fields'}` + (off ? `, <span class="mmth-cf-off-n">${off} disabled</span>` : '');
      }
      if (!SET.customFields.length) { const e = document.createElement('div'); e.className = 'mmth-cf-empty'; e.textContent = 'No custom fields yet.'; cfList.appendChild(e); }
      SET.customFields.forEach((cf, i) => {
        const row = document.createElement('div'); row.className = 'mmth-cf-row' + (cf.enable === false ? ' mmth-cf-off' : '');
        const cnt = document.createElement('span'); cnt.className = 'mmth-cf-cnt';
        const paint = () => { if (!cf.match) { cnt.textContent = ''; cnt.className = 'mmth-cf-cnt'; cnt.dataset.tip = ''; return; } const n = cfCount(cf.match); cnt.textContent = n < 0 ? '!' : String(n); cnt.dataset.tip = n < 0 ? 'Not a valid selector' : `Matches ${n} field${n === 1 ? '' : 's'} on this page`; cnt.className = 'mmth-cf-cnt' + (n < 0 ? ' mmth-cf-bad' : n === 0 ? ' mmth-cf-zero' : ''); };
        const mk = (ph, key, w, type) => {
          const inp = document.createElement('input'); inp.type = type || 'text'; inp.placeholder = ph; inp.className = 'mmth-cf-in mmth-cf-' + key;
          inp.value = cf[key] != null ? cf[key] : ''; if (w) inp.style.width = w;
          inp.oninput = () => { cf[key] = type === 'number' ? (inp.value === '' ? '' : +inp.value) : inp.value; if (key === 'match') paint(); cfApply(); };
          return inp;
        };
        const dvIn = mk('lvl', 'dv', '34px', 'number'); dvIn.dataset.tip = 'Bar level (deltav)\nPuts the bar of pinned buttons in the page after the Nth ancestor of the field, so it pushes what is below instead of covering it.\n0: floating'; dvIn.min = '0';
        const subCb = document.createElement('input'); subCb.type = 'checkbox'; subCb.checked = !!cf.submit; subCb.onchange = () => { cf.submit = subCb.checked; cfApply(); };
        const subL = document.createElement('label'); subL.className = 'mmth-cf-sub'; subL.dataset.tip = 'Submit the field’s form after a recall\nAbout 200 ms after a value is recalled, as if you pressed Enter: commits a tag, runs a header search, …\n⚠ Only on fields whose form is safe to submit';
        subL.append(subCb, Object.assign(document.createElement('span'), { textContent: '↵' }));
        const tog = document.createElement('button'); tog.type = 'button'; tog.className = 'mmth-cf-tog'; const off0 = cf.enable === false; tog.textContent = off0 ? '○' : '◉'; tog.dataset.tip = off0 ? 'This field is off\nClick: turn it on' : 'This field is on\nClick: turn it off';
        tog.onclick = () => { cf.enable = (cf.enable === false); renderFields(); cfApply(); };
        const del = document.createElement('button'); del.type = 'button'; del.className = 'mmth-cf-del'; del.textContent = '🗑'; del.dataset.tip = 'Remove this field';
        del.onclick = () => { SET.customFields.splice(i, 1); renderFields(); cfApply(); };
        row.append(mk('CSS selector — comma-separate for several', 'match', '', 'text'), mk('Label', 'label', '84px'), mk('px', 'dx', '34px', 'number'), dvIn, subL, cnt, tog, del);
        cfList.appendChild(row); paint();
      });
    }
    p.querySelector('.mmth-cf-add').onclick = () => { SET.customFields = SET.customFields || []; SET.customFields.unshift({ match: '', label: '', dx: '', dv: '', submit: false }); renderFields(); const first = cfList.querySelector('.mmth-cf-row .mmth-cf-match'); if (first) first.focus(); };
    p.querySelector('.mmth-cf-reset').onclick = () => { SET.customFields = SET.customFields || []; const have = new Set(SET.customFields.map(c => c && c.match)); const missing = BUILTIN_FIELDS.filter(b => !have.has(b.match)).map(b => ({ ...b })); if (missing.length) { SET.customFields = [...missing, ...SET.customFields]; renderFields(); cfApply(); } };
    renderFields();
    // JSON text mode — the same list as an editable/copy-pasteable JSON blob (friendly keys: selector /
    // label / key / deltax). Doubles as export (copy the box) and import (paste + Apply).
    const jsonTa = p.querySelector('.mmth-cf-json'), jsonMsg = p.querySelector('.mmth-cf-jsonmsg'), jsonRow = p.querySelector('.mmth-cf-jsonrow'), modeBtn = p.querySelector('.mmth-cf-mode'), addBtn = p.querySelector('.mmth-cf-add'), resetBtn = p.querySelector('.mmth-cf-reset');
    const cfOut = cf => { const o = { selector: cf.match || '' }; if (cf.label) o.label = cf.label; if (cf.dx != null && cf.dx !== '') o.deltax = +cf.dx; if (cf.dv) o.deltav = +cf.dv; if (cf.submit) o.submit = true; if (cf.mbid) o.mbid = true; if (cf.enable === false) o.enable = false; return o; };   // key is derived from the label; `submit` submits the field's form after recall (row ↵ checkbox); `mbid` JSON-only; `enable:false` disables
    const cfToJson = () => JSON.stringify((SET.customFields || []).map(cfOut), null, 2);
    const cfFromJson = txt => {
      const arr = JSON.parse(txt.replace(/,(\s*[}\]])/g, '$1'));   // tolerate trailing commas
      if (!Array.isArray(arr)) throw new Error('expected a JSON array');
      return arr.filter(o => o && typeof o === 'object').map(o => ({
        match: String(o.selector != null ? o.selector : (o.match || '')).trim(),
        label: o.label ? String(o.label) : '',
        dx: (o.deltax != null && o.deltax !== '') ? +o.deltax : ((o.dx != null && o.dx !== '') ? +o.dx : ''),
        dv: (o.deltav != null && o.deltav !== '') ? +o.deltav : ((o.dv != null && o.dv !== '') ? +o.dv : ''),
        submit: !!(o.submit || o.enter), mbid: !!o.mbid, enable: o.enable !== false,   // legacy `enter` → submit
      })).filter(c => c.match);
    };
    const applyJson = () => {
      try { SET.customFields = cfFromJson(jsonTa.value); jsonMsg.textContent = `${SET.customFields.length} field(s) applied`; jsonMsg.classList.remove('mmth-cf-bad'); renderFields(); cfApply(); return true; }
      catch (e) { jsonMsg.textContent = 'Invalid JSON: ' + (e.message || e); jsonMsg.classList.add('mmth-cf-bad'); return false; }
    };
    const setJsonMode = on => {
      if (on) { const h = cfList.offsetHeight; if (h > 0) jsonTa.style.height = h + 'px'; }   // match the visual list's height (measure while it's still shown)
      cfList.style.display = addBtn.style.display = resetBtn.style.display = on ? 'none' : '';
      jsonTa.style.display = jsonRow.style.display = on ? '' : 'none';
      modeBtn.textContent = on ? '▤ Visual' : '{ } JSON';
      if (on) { jsonTa.value = cfToJson(); jsonMsg.textContent = ''; jsonMsg.classList.remove('mmth-cf-bad'); }
    };
    modeBtn.onclick = () => { const toJson = modeBtn.textContent.indexOf('JSON') >= 0; if (toJson) setJsonMode(true); else if (applyJson()) setJsonMode(false); };
    p.querySelector('.mmth-cf-jsonapply').onclick = applyJson;
    // ── Import / Export pane ── (#304/#309: scoped to `io` — edit-note notes by
    // default, or a specific field's values when opened from a baby field)
    const ctx = io || { items: () => DATA.saved.map(s => s.text), add: notes => addSavedNotes(notes), help: 'Import adds to your saved notes; Export copies them all to the clipboard.' };
    const ioTa = p.querySelector('.mmth-io-ta'), ioMsg = p.querySelector('.mmth-io-msg');
    const ioBlock = () => p.querySelector('input[name="mmth-iomode"]:checked').value === 'block';
    p.querySelector('.mmth-io-help').textContent = ctx.help || '';
    p.querySelector('.mmth-io-import').onclick = () => {
      const notes = parseNotes(ioTa.value, ioBlock());
      if (!notes.length) { ioMsg.textContent = 'Paste some notes first'; return; }
      const added = ctx.add(notes);
      ioMsg.textContent = `Added ${added} of ${notes.length}` + (added < notes.length ? ' (rest were duplicates)' : '');
      if (added) ioTa.value = '';
    };
    p.querySelector('.mmth-io-export').onclick = async () => {
      const items = ctx.items(); const text = items.join(ioBlock() ? '\n\n' : '\n'); ioTa.value = text; ioTa.focus(); ioTa.select();
      let copied = false; try { await navigator.clipboard.writeText(text); copied = true; } catch (e) { try { copied = document.execCommand('copy'); } catch (x) {} }
      ioMsg.textContent = `${items.length} item(s)` + (copied ? ' — copied to clipboard' : ' — select & copy');
    };
    // open on the explicitly-requested tab (baby field → 'io'), else the last tab used, else Settings
    const TABS = ['settings', 'fields', 'io'];
    showTab(TABS.includes(tab) ? tab : (TABS.includes(SET.lastTab) ? SET.lastTab : 'settings'));
    placePop(p, anchor);   // position once; tab switches no longer move it
  }
  function openSyntax(anchor) {
    closePop();
    const p = document.createElement('div'); p.className = 'mmth-pop';
    p.innerHTML = `
      <h4>Edit-note syntax<a href="${SYNTAX_URL}" target="_blank" rel="noopener" data-tip="Full documentation">doc ↗</a></h4>
      <div class="mmth-syn">
        <code>''italic''</code><span><i>italic</i></span>
        <code>'''bold'''</code><span><b>bold</b></span>
        <code>edit #123456</code><span>link to an edit</span>
        <code>doc:Page</code><span>or <code>[Page_Name]</code> — wiki doc link</span>
      </div>
      <div style="color:var(--mbu-text-dim)">URLs become links automatically. HTML is not supported.</div>
      <div class="mmth-sub">Shortcuts</div>
      <div class="mmth-syn">
        <code>Ctrl/⌘ B</code><span>bold the selection / word</span>
        <code>Ctrl/⌘ I</code><span>italicise the selection / word</span>
        <code>Ctrl/⌘ ↑/↓</code><span>cycle saved notes</span>
      </div>`;
    document.body.appendChild(p); pop = p;
    placePop(p, anchor);
  }

  // ── sidebars (one per edit-note textarea) ────────────────────────────────────
  const instances = [];
  function applyHelp() { document.querySelectorAll('.editnote').forEach(en => mbuCls(en, 'mmth-hidehelp', !!SET.hideHelp)); }
  const after = (e, el) => (e.clientY - el.getBoundingClientRect().top) > el.offsetHeight / 2;
  const clearMarks = host => host && host.querySelectorAll('.mmth-drop-before,.mmth-drop-after').forEach(r => r.classList.remove('mmth-drop-before', 'mmth-drop-after'));
  let _drag = null;

  const MIN_PANEL = 300;   // #304: keep the toolbar (incl. ⚙) from clipping when narrow
  function setSideWidth(side, w) { w = Math.max(MIN_PANEL, Math.min(640, Math.round(w))); side.style.flex = '0 0 ' + w + 'px'; side.style.maxWidth = w + 'px'; return w; }

  // #263: never let the panel be wider than the field — cap it to half the row so
  // the ratio is at most 1:1 (was up to ~1:10 in a narrow Art Station modal). The
  // cap reads ONLY the wrap's width, which the container fixes and setting the
  // panel never changes, so this can't oscillate (unlike a field-width-based cap,
  // which would: shrinking the panel grows the field, re-raising the cap…).
  function capPanel(wrap, vsep, side) {
    if (SET.minimized) return;   // panel is out of flow when minimized
    const row = wrap.clientWidth - (vsep ? vsep.offsetWidth : 0); if (!(row > 0)) return;
    const max = Math.floor(row / 2);
    const want = Math.max(MIN_PANEL, Math.min(SET.sideWidth || 300, max));
    if (Math.round(side.getBoundingClientRect().width) !== want) { side.style.flex = '0 0 ' + want + 'px'; side.style.maxWidth = want + 'px'; }
  }

  // ── minimized mode (#265) ─────────────────────────────────────────────────────
  // A less-intrusive mode: the panel collapses to a small Mammoth badge in the
  // field's top-right corner and floats back in on hover. Persisted, so it stays
  // minimized across edit pages. WIDTH/position only — never touches the field's
  // height, so it can't reintroduce the #245 growth loop.
  function applyMinState(inst) {
    const wrap = inst.ta && inst.ta.closest('.mmth-wrap'); if (!wrap) return;
    const on = !!SET.minimized;
    wrap.classList.toggle('mmth-min', on);
    if (inst.minBtn) { inst.minBtn.textContent = on ? '⤢' : '–'; inst.minBtn.dataset.tip = on ? 'Restore the panel' : 'Minimize to corner'; }
    if (on) { try { inst.ta.style.minHeight = ''; } catch (x) {} }       // drop the panel-height floor — panel is out of flow now
    if (!on) { if (inst.unpin) inst.unpin(); if (inst.side) inst.side.classList.remove('mmth-open'); }
  }
  function setMinimized(on) { SET.minimized = !!on; persistSet(); instances.forEach(i => { applyMinState(i); if (i.recap) i.recap(); }); }

  // drag the separator to resize the panel vs. the field (persisted)
  function wireResize(vsep, side) {
    let startX = 0, startW = 0, on = false;
    vsep.addEventListener('pointerdown', e => { on = true; startX = e.clientX; startW = side.getBoundingClientRect().width; try { vsep.setPointerCapture(e.pointerId); } catch (x) {} vsep.classList.add('mmth-dragv'); document.body.style.userSelect = 'none'; e.preventDefault(); });
    vsep.addEventListener('pointermove', e => {   // panel is on the right → drag left widens it; cap at half the row (#263)
      if (!on) return;
      const wrap = side.parentNode, row = (wrap ? wrap.clientWidth : 0) - vsep.offsetWidth;
      const max = row > 0 ? Math.floor(row / 2) : 640;
      setSideWidth(side, Math.min(max, startW - (e.clientX - startX)));
    });
    const end = e => { if (!on) return; on = false; vsep.classList.remove('mmth-dragv'); document.body.style.userSelect = ''; SET.sideWidth = setSideWidth(side, side.getBoundingClientRect().width); saveSet(); try { vsep.releasePointerCapture(e.pointerId); } catch (x) {} };
    vsep.addEventListener('pointerup', end); vsep.addEventListener('pointercancel', end);
  }

  function buildSide(ta) {
    const side = document.createElement('div'); side.className = 'mmth-side';
    setSideWidth(side, SET.sideWidth || 300);
    const ft = document.createElement('div'); ft.className = 'mmth-ft';            // toolbar ON TOP (#212)
    const filterRow = document.createElement('div'); filterRow.className = 'mmth-filterrow';   // #304 search (opt-in)
    const list = document.createElement('div'); list.className = 'mmth-list';
    const pinbar = document.createElement('div'); pinbar.className = 'mmth-pinbar';   // #304 pinned quick-buttons — placed BELOW the field (in injectAll)
    side.appendChild(ft); side.appendChild(filterRow); side.appendChild(list);

    const inst = { ta, list, side, pinbar, filterRow, view: 'saved', cycId: null, filter: '', viewItems: [] };
    instances.push(inst);

    // search box + N/total count (always shown)
    const fInput = document.createElement('input'); fInput.type = 'text'; fInput.className = 'mmth-filter'; fInput.placeholder = 'Search notes…';
    fInput.addEventListener('input', () => { inst.filter = fInput.value; inst.cycId = null; renderInst(inst); });
    fInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') { fInput.value = ''; inst.filter = ''; inst.cycId = null; renderInst(inst); ta.focus(); reMinIfRestored(); return; }   // #304: backing out re-minimizes if we'd auto-restored
      // #304: ↑/↓ move the highlighted match; Enter uses the highlighted one (or the first)
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const items = inst.viewItems || []; if (!items.length) return;
        e.preventDefault();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        let i = items.findIndex(x => x.id === inst.cycId);
        if (i < 0) i = dir > 0 ? -1 : 0;
        i = (i + dir + items.length) % items.length;
        inst.cycId = items[i].id;
        renderInst(inst);
        const cur = inst.list.querySelector('.mmth-cyc');   // keep the selection visible within the list
        if (cur) { const lr = inst.list.getBoundingClientRect(), cr = cur.getBoundingClientRect();
          if (cr.top < lr.top) inst.list.scrollTop -= (lr.top - cr.top);
          else if (cr.bottom > lr.bottom) inst.list.scrollTop += (cr.bottom - lr.bottom); }
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const items = inst.viewItems || [];
        const it = items.find(x => x.id === inst.cycId) || items[0];
        if (it) { applyNote(ta, it.text, SET.defaultInsert === 'replace'); if (inst.view === 'saved') bumpUse(it.id); }
      }
    });
    const fCount = document.createElement('span'); fCount.className = 'mmth-count'; inst.countEl = fCount;
    filterRow.appendChild(fInput); filterRow.appendChild(fCount); inst.filterInput = fInput;

    const fb = (glyph, title, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'mmth-fb' + (cls ? ' ' + cls : ''); b.textContent = glyph; b.dataset.tip = title; b.onclick = fn; return b; };
    ft.appendChild(fb('＋', 'Save current edit note', '', () => { const v = (ta.value || '').trim(); if (!v) return toast('Edit note is empty'); toast(addSaved(v) ? 'Saved' : 'Already saved'); }));
    const bSaved = fb('★', 'Saved notes', 'mmth-grp', () => { inst.view = 'saved'; renderInst(inst); });
    const bHist = fb('🕘', 'History (last used)', '', () => { inst.view = 'history'; renderInst(inst); });
    ft.appendChild(bSaved); ft.appendChild(bHist);
    ft.appendChild(fb('✕', 'Clear the edit note', 'mmth-grp', () => { setValue(ta, ''); ta.focus(); }));
    const sp = document.createElement('span'); sp.className = 'mmth-fb mmth-spacer'; ft.appendChild(sp);
    // #309: which edit-note type these notes belong to (notes are kept separate per type)
    const scopeChip = document.createElement('span'); scopeChip.className = 'mmth-scope'; scopeChip.textContent = scopeLabel(SCOPE);
    scopeChip.dataset.tip = 'Your “' + scopeLabel(SCOPE) + '” notes\nSaved notes and history are kept apart per edit-note type';
    scopeChip.style.display = SET.scopePerResource ? '' : 'none';   // only shown when scoping is on
    ft.appendChild(scopeChip);
    inst.minBtn = fb('–', 'Minimize to corner', 'mmth-min-btn', () => { restoredFromMin = false; setMinimized(!SET.minimized); });   // #265: left of the ? button
    ft.appendChild(inst.minBtn);
    ft.appendChild(fb('?', 'Edit-note syntax', 'mmth-pop-anchor', e => openSyntax(e.currentTarget)));
    ft.appendChild(fb(MBU_CFG_ICON, 'Settings', 'mmth-pop-anchor', e => openSettings(e.currentTarget)));
    inst.tabs = { saved: bSaved, history: bHist };

    ta.addEventListener('keydown', e => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const k = e.key.toLowerCase();
      // Ctrl/⌘+B / +I wrap the selection in MB edit-note bold / italic markup
      if (k === 'b' || k === 'i') { e.preventDefault(); wrapSel(ta, k === 'b' ? "'''" : "''"); return; }
      // Ctrl/⌘+↑/↓ cycle through saved notes, replacing the field (focus stays here)
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      if (inst.view !== 'saved') { inst.view = 'saved'; inst.tabs && inst.tabs.saved.classList.add('on'); inst.tabs && inst.tabs.history.classList.remove('on'); renderInst(inst); }
      // cycle through exactly what's shown (respects the current sort + filter) #304
      const items = inst.viewItems; if (!items || !items.length) return;
      e.preventDefault();
      const dir = e.key === 'ArrowDown' ? 1 : -1;
      let i = items.findIndex(x => x.id === inst.cycId);
      if (i < 0) i = dir > 0 ? -1 : 0;
      i = (i + dir + items.length) % items.length;
      inst.cycId = items[i].id;
      setValue(ta, items[i].text);
      renderInst(inst);
      // keep the highlighted item visible — scroll WITHIN the list only (not the page)
      const cur = inst.list.querySelector('.mmth-cyc');
      if (cur) { const lr = inst.list.getBoundingClientRect(), cr = cur.getBoundingClientRect();
        if (cr.top < lr.top) inst.list.scrollTop -= (lr.top - cr.top);
        else if (cr.bottom > lr.bottom) inst.list.scrollTop += (cr.bottom - lr.bottom); }
      // setValue can trigger a React re-render on the release editor that steals
      // focus; re-assert it now AND after the re-render so the editor stays focused.
      const refocus = () => { try { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } catch (x) {} };
      refocus(); requestAnimationFrame(refocus); setTimeout(refocus, 0);
    });

    renderInst(inst);
    return inst;
  }

  // #304: pinned saved notes shown as one-click quick-insert buttons BELOW the
  // edit-note field (like baby-field bars) — always available, independent of view.
  function renderPinbar(inst) {
    const bar = inst.pinbar; bar.innerHTML = '';
    const pinned = DATA.saved.filter(s => s.pinned);
    if (!pinned.length) { bar.style.display = 'none'; return; }
    bar.style.display = 'flex';
    const n = Math.max(4, Math.min(80, SET.btnChars | 0 || 24));
    const cap = t => { t = t.replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n) + '…' : t; };
    const dflt = SET.defaultInsert;
    pinned.forEach(it => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'mmth-segb'; b.textContent = cap(it.text); b.style.maxWidth = (n + 1) + 'ch';
      b.dataset.tip = it.text + `\n\nClick: ${dflt}\nRight-click: ${dflt === 'replace' ? 'append' : 'replace'}\nCtrl/⌘+click: replace and submit`;
      b.onclick = e => {
        e.preventDefault();
        // #328: Ctrl/⌘-click = replace the note and submit the edit (parity with Ctrl/⌘+Enter;
        // shift was prone to text selection). Same as a list row.
        if (e.ctrlKey || e.metaKey) { applyNote(inst.ta, it.text, true); bumpUse(it.id); const sb = findSubmitBtn(inst.ta); if (sb) sb.click(); return; }
        applyNote(inst.ta, it.text, dflt === 'replace'); bumpUse(it.id);
      };
      b.oncontextmenu = e => { e.preventDefault(); applyNote(inst.ta, it.text, dflt !== 'replace'); bumpUse(it.id); };
      bar.appendChild(b);
    });
  }

  function renderInst(inst) {
    const { ta, list } = inst;
    list.style.maxHeight = (Math.max(1, Math.min(30, SET.visibleRows | 0 || 6)) * 26) + 'px';   // show N items, then scroll (#212)
    list.innerHTML = '';
    if (inst.tabs) { inst.tabs.saved.classList.toggle('on', inst.view === 'saved'); inst.tabs.history.classList.toggle('on', inst.view === 'history'); }
    const saved = inst.view === 'saved';
    renderPinbar(inst);
    // the search box is always shown
    inst.filterRow.style.display = 'flex';
    // sort (Saved, from config) then search-filter on the full note text; show N/total
    const all = saved ? sortedSaved() : DATA.history;
    const q = (inst.filter || '').trim().toLowerCase();
    const items = q ? all.filter(it => it.text.toLowerCase().includes(q)) : all;
    inst.viewItems = items;   // Ctrl+↑/↓ and Enter-in-search use exactly what's shown
    if (inst.countEl) inst.countEl.textContent = q ? (items.length + ' / ' + all.length) : (all.length ? String(all.length) : '');
    // drag-reorder only makes sense in the unfiltered manual order
    const manual = saved && (SET.noteSort || 'manual') === 'manual' && !q;
    if (!items.length) { const e = document.createElement('div'); e.className = 'mmth-empty'; e.textContent = all.length ? 'No notes match the search' : (saved ? 'No saved notes — ＋ saves the current one' : 'No history yet'); list.appendChild(e); return; }

    items.forEach((it) => {
      const row = document.createElement('div'); row.className = 'mmth-row';
      if (saved && it.pinned) row.classList.add('mmth-pinned');
      if (it.id === inst.cycId) row.classList.add('mmth-cyc');   // arrow-key / cycle selection (both views) #304
      const dflt = SET.defaultInsert;
      row.dataset.tip = it.text + `\n\nClick: ${dflt}\nRight-click: ${dflt === 'replace' ? 'append' : 'replace'}\nCtrl/⌘+click: set and submit`;

      const txt = document.createElement('span'); txt.className = 'mmth-txt'; txt.textContent = it.text.replace(/\s+/g, ' ').trim();
      row.appendChild(txt);

      // right-side hover actions: pin/unpin + delete (saved); save + remove (history)
      const acts = document.createElement('div'); acts.className = 'mmth-rowacts';
      const ra = (glyph, title, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'mmth-ra'; b.textContent = glyph; b.dataset.tip = title; b.onclick = e => { e.stopPropagation(); fn(); }; acts.appendChild(b); };
      if (saved) { ra(it.pinned ? '★' : '☆', it.pinned ? 'Unpin from quick buttons' : 'Pin as a quick button', () => togglePinNote(it.id)); ra('🗑', 'Delete', () => removeSaved(it.id)); }
      else { ra('★', 'Save (pin to Saved)', () => { if (addSaved(it.text)) toast('Saved'); }); ra('🗑', 'Remove', () => removeHistory(it.text)); }
      row.appendChild(acts);

      if (manual) {
        const grab = document.createElement('span'); grab.className = 'mmth-grab'; grab.textContent = '⠿'; grab.dataset.tip = 'Drag to reorder'; grab.draggable = true;
        grab.addEventListener('dragstart', e => { _drag = { id: it.id }; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', 'row'); } catch (x) {} row.classList.add('mmth-dragging'); });
        grab.addEventListener('dragend', () => { row.classList.remove('mmth-dragging'); clearMarks(list); _drag = null; });
        row.appendChild(grab);
      }

      row.onclick = e => {
        // #289/#328: Ctrl/⌘-click sets the note (replace) AND submits the edit — parity
        // with Ctrl/⌘+Enter (reuses findSubmitBtn); shift was prone to text selection.
        if (e.ctrlKey || e.metaKey) { applyNote(ta, it.text, true); if (saved) bumpUse(it.id); const b = findSubmitBtn(ta); if (b) b.click(); return; }
        applyNote(ta, it.text, SET.defaultInsert === 'replace'); if (saved) bumpUse(it.id);
      };
      row.oncontextmenu = e => { e.preventDefault(); applyNote(ta, it.text, SET.defaultInsert !== 'replace'); if (saved) bumpUse(it.id); };
      if (manual) {
        row.addEventListener('dragover', e => { if (!_drag) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; clearMarks(list); row.classList.add(after(e, row) ? 'mmth-drop-after' : 'mmth-drop-before'); });
        row.addEventListener('dragleave', () => row.classList.remove('mmth-drop-before', 'mmth-drop-after'));
        row.addEventListener('drop', e => { if (!_drag) return; e.preventDefault(); reorder(_drag.id, it.id, !after(e, row)); clearMarks(list); _drag = null; });
      }
      list.appendChild(row);
    });
  }

  function render() { instances.forEach(i => { if (i.list.isConnected) renderInst(i); }); }

  // ── attach ───────────────────────────────────────────────────────────────────
  function injectAll() {
    applyHelp();
    document.querySelectorAll('textarea.edit-note').forEach(ta => {
      if (ta.dataset.mmth) return;
      ta.dataset.mmth = '1';
      const en = ta.closest('.editnote'); if (en) en.classList.add('mmth-on');   // hides the redundant inline "Edit note:" label (#212)
      const wrap = document.createElement('div'); wrap.className = 'mmth-wrap';
      ta.parentNode.insertBefore(wrap, ta);
      // #304: the textarea and its pinned-quick-buttons bar share one column, so the
      // bar always sits directly below the field and tracks its left edge / width,
      // whatever the surrounding form layout does.
      const fieldCol = document.createElement('div'); fieldCol.className = 'mmth-fieldcol';
      wrap.appendChild(fieldCol); fieldCol.appendChild(ta);
      // remember the textarea height the user sets with the native resize grip (vertical);
      // the splitter (below) remembers the field/panel split (horizontal).
      if (SET.taHeight) ta.style.height = SET.taHeight + 'px';
      // Persist ONLY a deliberate user resize (height changes between mouse down
      // and up on the field). The old ResizeObserver fired on any layout-driven
      // size change too, so visiting a differently-sized edit page (e.g. the
      // full-width release editor) silently overwrote the saved height.
      let _downH = null;
      ta.addEventListener('mousedown', () => { _downH = ta.offsetHeight; });
      window.addEventListener('mouseup', () => {
        if (_downH == null) return;
        const h = ta.offsetHeight; const was = _downH; _downH = null;
        if (h > 40 && h !== was && h !== SET.taHeight) { SET.taHeight = h; ta.style.height = h + 'px'; persistSet(); }
      });
      const vsep = document.createElement('div'); vsep.className = 'mmth-vsep'; vsep.dataset.tip = 'Drag to resize'; wrap.appendChild(vsep);   // resizable separator between field & panel (#212)
      const inst = buildSide(ta); const side = inst.side; wrap.appendChild(side);
      fieldCol.appendChild(inst.pinbar);   // #304: pinned quick-buttons directly below the field, in its column
      wireResize(vsep, side);

      // #265 minimized mode: badge in the field's top-right corner; hover (or click
      // to pin) floats the panel back in. mouseleave closes after a short grace.
      const badge = document.createElement('div'); badge.className = 'mmth-badge'; badge.dataset.tip = 'Mammoth — saved notes\nClick or hover: open them';
      badge.innerHTML = MAMMOTH_SVG;   // #308 vector, not the 🦣 emoji
      wrap.appendChild(badge); inst.badge = badge;

      // #288/#290: MB (and other scripts, e.g. jesus2099's MERGE HELPOR) insert
      // edit-note error/warning <p>s as siblings of the textarea — which now lives
      // inside our flex .mmth-wrap, so they'd be laid out BESIDE the field. Keep the
      // wrap a clean row (field | sep | panel | badge) and relocate any foreign child
      // OUT to normal flow: warnings above the wrap, validation/other notices below.
      // (Doing this in JS instead of flex-wrap avoids the panel itself wrapping below
      // the field in a narrow left-column layout — #290.)
      // #304: the textarea now lives in .mmth-fieldcol, so MB inserts those <p>s into
      // fieldCol (not wrap) — observe both, and treat fieldCol/ta/pinbar as ours.
      const isOurs = el => el === ta || el === inst.pinbar || (el.classList && (el.classList.contains('mmth-fieldcol') || el.classList.contains('mmth-vsep') || el.classList.contains('mmth-side') || el.classList.contains('mmth-badge')));
      const relocateForeign = node => {
        if (!node || node.nodeType !== 1 || isOurs(node) || !wrap.parentNode) return;
        const above = node.classList && node.classList.contains('error') && !node.classList.contains('invalid');
        wrap.parentNode.insertBefore(node, above ? wrap : wrap.nextSibling);
      };
      [...wrap.children, ...fieldCol.children].forEach(relocateForeign);
      const fObs = muts => muts.forEach(m => m.addedNodes.forEach(relocateForeign));
      new MutationObserver(fObs).observe(wrap, { childList: true });
      new MutationObserver(fObs).observe(fieldCol, { childList: true });
      let closeT = null, pinned = false;
      const openFloat = () => { clearTimeout(closeT); if (SET.minimized) side.classList.add('mmth-open'); };
      const closeFloat = () => { clearTimeout(closeT); if (pinned) return; closeT = setTimeout(() => side.classList.remove('mmth-open'), 220); };
      badge.addEventListener('mouseenter', openFloat);
      badge.addEventListener('mouseleave', closeFloat);
      side.addEventListener('mouseenter', openFloat);
      side.addEventListener('mouseleave', closeFloat);
      // click the badge to pin the panel open (so it survives mouse-out); click again to unpin
      badge.addEventListener('click', () => { if (!SET.minimized) return; pinned = !pinned; pinned ? openFloat() : side.classList.remove('mmth-open'); });
      inst.unpin = () => { pinned = false; };
      applyMinState(inst);

      // #263: keep the panel ≤ half the row (never wider than the field). Driven by
      // the WRAP's width only — stable, no feedback loop.
      const cap = () => capPanel(wrap, vsep, side);
      cap(); requestAnimationFrame(cap); setTimeout(cap, 200);
      try { new ResizeObserver(cap).observe(wrap); } catch (x) {}
      inst.recap = cap;
      // The saved-notes panel's height (driven by the Items Shown setting) is the
      // field's floor, so it's never shorter than the sidebar. With no user-saved
      // height the field STARTS at exactly that height too — so its initial size
      // tracks Items Shown — until the user drags the grip (which is remembered).
      const syncFloor = () => { try {
        // Minimized: the panel floats out of flow, so the field needs no floor —
        // applying one here while the panel shows on hover would couple field
        // height to panel height (the #245 loop). Clear it and bail.
        if (SET.minimized) { if (ta.style.minHeight) ta.style.minHeight = ''; return; }
        const h = side.offsetHeight; if (!(h > 0)) return;
        if ((parseInt(ta.style.minHeight, 10) || 0) !== h) ta.style.minHeight = h + 'px';
        if (!SET.taHeight && (parseInt(ta.style.height, 10) || 0) !== h) ta.style.height = h + 'px';
        vsep.style.height = ta.offsetHeight + 'px';   // #304: separator spans only the field, not the field+pinbar column
      } catch (x) {} };
      syncFloor();
      requestAnimationFrame(syncFloor); setTimeout(syncFloor, 150); setTimeout(syncFloor, 600);   // catch the sidebar's final layout
      try { new ResizeObserver(syncFloor).observe(side); new ResizeObserver(syncFloor).observe(ta); } catch (x) {}
    });
  }
  // Toggle the "an MB dialog is open" flag so Mammoth's floating UI (main panel
  // badge/pop + babies) hides under it — MB's dialogs/popovers carry no z-index
  // and no backdrop, so they can't otherwise win the stack. Global (runs even
  // when babies are off). #313
  // #333/#397/#config: a dialog (.dialog.popover / .relationship-dialog) whose fields we pin must NOT be
  // treated as blocking, or we'd hide the very baby it hosts. That was a hardcoded allowlist (artist-credit
  // rows, then the "Task" field) — generalise it: a dialog blocks only if it contains NONE of our baby
  // fields (`[data-mmthf]`, set by scan() on every pinned field, custom ones included). This is what let
  // instrument-type relationship dialogs — bass/guitar/… have no Task field — wrongly hide a custom
  // "Credited as" baby while producer/mixer (which DO have Task) worked. Fields BEHIND a dialog are already
  // hidden per-pin by fieldOnTop (elementFromPoint), so keeping non-blocking here can't float them over it.
  // live collections: the browser keeps them current, so this runs on every scroll and page mutation without
  // walking the whole page each time (a 750-row ISRC Scout table made that walk the page's biggest cost)
  const _dlgA = document.getElementsByClassName('dialog popover'), _dlgB = document.getElementsByClassName('relationship-dialog');
  const syncDialog = () => {
    const dlgs = [...new Set([..._dlgA, ..._dlgB])];
    const blocking = dlgs.some(d => !d.querySelector('[data-mmthf]'));
    // #569: guarded. These fire from a document-wide subtree observer, so an
    // unconditional toggle on <html> re-triggers every other script's root
    // watcher, which mutates, which brings us back here — the loop chaban
    // measured at 12 root mutations a second on an idle page.
    mbuCls(document.documentElement, 'mmthf-dialog', blocking);        // baby pins: hide only when a dialog hosts none of ours
    mbuCls(document.documentElement, 'mmthf-anydialog', dlgs.length > 0);  // main panel/badge: hide under ANY open dialog (#400)
  };
  // #462: MB's jQuery-UI autocomplete menu (ul.ui-autocomplete) opens by toggling `display`
  // — a style mutation the childList observer above never sees — so watch each menu's attrs
  // directly and flag `mmthf-acopen` while any is visible, which hides overlapping babies.
  // #1095: a closed menu has an inline display:none (jQuery UI's hide), so the layout reads run only for menus that may be open
  const acMenus = new Set();
  const syncAc = () => {
    const open = [...acMenus].some(u => u.isConnected && u.style.display !== 'none' && u.offsetParent !== null && getComputedStyle(u).display !== 'none');
    mbuCls(document.documentElement, 'mmthf-acopen', open);
  };
  const acObs = new MutationObserver(syncAc);
  // a page burst re-syncs only when a menu came or went; the menus' own style/class changes come through acObs
  const watchAcMenus = () => {
    let changed = false;
    acMenus.forEach(u => { if (!u.isConnected) { acMenus.delete(u); changed = true; } });
    document.querySelectorAll('ul.ui-autocomplete').forEach(u => { if (!acMenus.has(u)) { acMenus.add(u); changed = true; if (!u._mmthfAc) { u._mmthfAc = 1; acObs.observe(u, { attributes: true, attributeFilter: ['style', 'class'] }); } } });
    if (changed) syncAc();
  };
  // #851: String Theory's settings open these settings on any page, whether this script runs here or not
  document.addEventListener('mbu-open-settings', e => { if (e.detail === 'mammoth' && !e.defaultPrevented) { e.preventDefault(); if (document.querySelector('.mmth-cfg')) closePop(); else openSettings(null); } });
  if (SETTINGS_ONLY) { if (document.querySelector('.mmth-cfg')) closePop(); else openSettings(null); return; }
  // #623 (sweep, M1): this observer sees every node on every MusicBrainz page, and each
  // mutation re-queried the edit notes, dialogs and autocomplete menus (a
  // getComputedStyle per menu) — hundreds of times while a page renders in bursts. Now a
  // burst runs it once: the first mutation schedules a run 60 ms later, the rest join
  // it. A timer, not requestAnimationFrame, which never fires in a background tab — and
  // background edit tabs (other scripts' "add in the background") need the defaults too.
  let _mmthPending = 0;
  const onPageMutation = () => { if (_mmthPending) return; _mmthPending = setTimeout(() => { _mmthPending = 0; injectAll(); syncDialog(); watchAcMenus(); }, 60); };
  new MutationObserver(onPageMutation).observe(document.documentElement, { childList: true, subtree: true });
  syncDialog(); watchAcMenus();

  // #252 Ctrl/Cmd+Enter submits the edit. The submit control differs per page, so
  // look in order: the release editor's "Enter edit" button, then the edit form's
  // own submit, then a visible button labelled Enter edit / Submit / Finish. Only
  // act when focus is in the edit-note field or Mammoth's panel (or nowhere), so it
  // never hijacks Ctrl+Enter in some unrelated field.
  const isVisible = b => !!(b && b.offsetParent !== null && !b.disabled);
  function findSubmitBtn(ta) {
    const re = document.getElementById('enter-edit');
    if (isVisible(re)) return re;
    const form = ta && ta.closest('form');
    if (form) { const s = form.querySelector('button.submit, button[type="submit"], button.positive'); if (isVisible(s)) return s; }
    return [...document.querySelectorAll('button')].find(b => isVisible(b) && /^\s*(enter edit|submit|finish)\b/i.test(b.textContent || '')) || null;
  }
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
    const ta = document.querySelector('textarea.edit-note'); if (!ta) return;
    const t = e.target;
    if (t !== ta && !(t && t.closest && t.closest('.mmth-wrap, .mmth-side, .mmth-pop')) && t !== document.body) return;
    const btn = findSubmitBtn(ta);
    if (btn) { e.preventDefault(); btn.click(); }
  });

  // #304: Ctrl/Cmd+, focuses the note search box (the panel nearest the focused
  // field, else the first visible one). When the panel is minimized, restore it
  // first so the box is reachable. No-op when search is off.
  document.addEventListener('keydown', e => {
    if (e.key !== ',' || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
    const onScreen = () => [...document.querySelectorAll('.mmth-filter')].filter(i => i.offsetParent !== null);
    let visible = onScreen();
    if (!visible.length) {
      // search box is hidden because the panel is minimized — restore and retry
      if (SET.minimized) { setMinimized(false); restoredFromMin = true; visible = onScreen(); }
      if (!visible.length) return;
    }
    const wrap = e.target && e.target.closest && e.target.closest('.mmth-wrap');
    const near = wrap && wrap.querySelector('.mmth-filter');
    const target = (near && near.offsetParent !== null) ? near : visible[0];
    e.preventDefault(); target.focus(); target.select();
  });

  injectAll();
  if (SET.showBabies !== false) babyMammoths.start();

  // ════════════════════════════════════════════════════════════════════════════
  //  BABY MAMMOTHS — field memory for arbitrary input controls
  //  Self-contained (own storage key, own CSS, own DOM), gated by SET.showBabies.
  //  start()/stop() let the ⚙ toggle add/remove it cleanly at runtime.
  // ════════════════════════════════════════════════════════════════════════════
  function createBabyMammoths() {
    const FKEY = 'mammoth-fields:data';          // { [fieldKey]: [{ v, label, ts, pinned?, default? }] }
    const MAX_PER_FIELD = 25;
    // #296 follow-up — capture the selected ENTITY's MBID for autocomplete fields,
    // so a saved Label/Artist resolves the real entity on recall (writeField pastes
    // the MBID, which MB resolves) instead of being text-only. The gid comes from
    // the live release editor model; unsafeWindow reaches the page's MB from the
    // userscript sandbox. Falls back to text when nothing is selected / off-editor.
    const PAGEWIN = (typeof unsafeWindow !== 'undefined' && unsafeWindow) || window;
    const relEntity = () => { try { return PAGEWIN.MB.releaseEditor.rootField.release(); } catch (e) { return null; } };
    const labelGid = el => { const i = +((String(el.id).match(/-(\d+)$/) || [])[1] || 0); const r = relEntity(); const labs = r && r.labels && r.labels(); const L = labs && labs[i] && labs[i].label && labs[i].label(); return (L && L.gid) || null; };
    const _unwrap = x => (typeof x === 'function' ? x() : x);
    const artistGid = () => {   // single-artist box only: exactly one real artist (names has a trailing blank)
      const r = relEntity(); const ac = r && r.artistCredit && r.artistCredit();
      let ns = ac && ac.names; ns = _unwrap(ns); if (!ns) return null;
      const real = [...ns].map(n => _unwrap(n.artist)).filter(a => a && a.gid);
      return real.length === 1 ? real[0].gid : null;
    };
    // a specific row of the artist-credit editor bubble (ac-source-artist-<i>)
    const artistRowGid = el => {
      const i = +((String(el.id).match(/-(\d+)$/) || [])[1] || 0);
      const r = relEntity(); const ac = r && r.artistCredit && r.artistCredit();
      const ns = _unwrap(ac && ac.names); const a = ns && ns[i] && _unwrap(ns[i].artist);
      return (a && a.gid) || null;
    };
    // MBID capture for the built-in Label/Artist fields (`mbid:true`). Reads the release editor's model for
    // the known label/artist inputs; a no-op on any other field (→ text). The generic probe is gone; this is
    // the specific labelGid/artistGid readers, exposed behind the flag only for the two fields where it works.
    const builtinGid = el => {
      const id = String(el.id || '');
      if (/^label-\d+$/.test(id)) return labelGid(el);
      if (id === 'ac-source-single-artist') return artistGid(el);
      if (/^ac-source-artist-/.test(id)) return artistRowGid(el);
      return null;
    };

    // Every baby field — built-in or user — comes from SET.customFields. The storage key is derived from the
    // LABEL (namespaced 'cf:'), so any two same-label fields share one saved list. `mbid:true` (JSON only)
    // wires the Label/Artist MBID reader; `submit:true` submits the field's form after a recall (see recallInto).
    const customDefs = () => (SET.customFields || []).filter(c => c && c.match && c.enable !== false).map(c => {   // enable:false → not scanned (no pin)
      const key = String(c.label || '').trim() ? 'cf:' + String(c.label).trim() : null;   // no label → keyFor derives one from the element
      return { match: c.match, key, label: c.label || '',
        dx: (c.dx != null && c.dx !== '') ? +c.dx : undefined, deltav: (c.dv | 0) || 0, submit: !!c.submit, gid: c.mbid ? builtinGid : null };
    });
    const loadF = () => { try { return JSON.parse(GM_getValue(FKEY, '{}') || '{}'); } catch (e) { return {}; } };
    const saveF = () => { try { GM_setValue(FKEY, JSON.stringify(FDATA)); } catch (e) {} };
    let FDATA = loadF();

    const listFor = key => (FDATA[key] = FDATA[key] || []);
    function rememberValue(key, rec) {
      if (!rec || !rec.v) return false;
      const a = listFor(key); const e = a.find(x => x.v === rec.v);
      if (e) { e.label = rec.label || e.label; e.ts = Date.now(); }   // already saved → keep it (and its ★ / default / order)
      else { a.unshift({ v: rec.v, label: rec.label || rec.v, ts: Date.now() }); FDATA[key] = a.slice(0, MAX_PER_FIELD); }
      saveF(); return true;
    }
    const forgetValue = (key, v) => { FDATA[key] = listFor(key).filter(x => x.v !== v); saveF(); };
    // edit a saved value in place (keeps its ★/default/order) — used to paste/append an MBID onto a value
    function editValue(key, oldV, newV) {
      newV = String(newV == null ? '' : newV).trim(); if (!newV) return false;
      const a = listFor(key); const e = a.find(x => x.v === oldV); if (!e) return false;
      if (newV !== oldV) { const other = a.findIndex(x => x.v === newV); if (other >= 0 && a[other] !== e) a.splice(other, 1); }   // dedup a collision
      e.v = newV; e.label = newV; e.ts = Date.now(); saveF(); return true;
    }
    const togglePin = (key, v) => { const e = listFor(key).find(x => x.v === v); if (e) { e.pinned = !e.pinned; saveF(); } };
    function setDefault(key, v) { const a = listFor(key); const e = a.find(x => x.v === v); if (!e) return; const was = e.default; a.forEach(x => x.default = false); e.default = !was; saveF(); }
    const defaultOf = key => listFor(key).find(x => x.default);
    // drag-reorder a saved value relative to another (like the edit-note panel's ⠿)
    function reorder(key, srcV, tgtV, before) {
      if (srcV === tgtV) return;
      const a = listFor(key); const si = a.findIndex(x => x.v === srcV); if (si < 0) return;
      const [it] = a.splice(si, 1);
      let ti = a.findIndex(x => x.v === tgtV); if (ti < 0) { a.splice(si, 0, it); return; }
      a.splice(before ? ti : ti + 1, 0, it); saveF();
    }
    // #304: caption = the full label, truncated with an ellipsis at the configured
    // length (⚙ "Button label length") — no longer just the first word.
    const btnChars = () => Math.max(4, Math.min(80, SET.btnChars | 0 || 24));
    // Strip an MBID (a bare GUID, or a full musicbrainz.org URL ending in one) from a value for DISPLAY only.
    // The stored value + export keep it, because saving "name <mbid>" lets an autocomplete resolve the entity
    // straight away (no search / no Enter) — but the raw id is ugly, so hide it in the rows and the buttons.
    const MMTH_MBID_RE = /\s*\(?(?:https?:\/\/(?:beta\.)?musicbrainz\.org\/[a-z-]+\/)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\)?\/?\s*/ig;
    const cleanLabel = s => { const raw = String(s == null ? '' : s); const t = raw.replace(MMTH_MBID_RE, ' ').replace(/\s{2,}/g, ' ').trim(); return t || raw.trim(); };
    const captionOf = it => { if (it.cap) return it.cap; const n = btnChars(); const t = cleanLabel(it.label || it.v); return t.length > n ? t.slice(0, n) + '…' : t; };

    const isSelect = el => el.tagName === 'SELECT';
    const isAuto = el => el.classList.contains('ui-autocomplete-input') || el.classList.contains('lookup-performed');
    function setNative(el, val) {
      const proto = isSelect(el) ? HTMLSelectElement.prototype : el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      const d = Object.getOwnPropertyDescriptor(proto, 'value'); if (d && d.set) d.set.call(el, val); else el.value = val;
    }
    function readField(el) {
      if (isSelect(el)) { const o = el.options[el.selectedIndex]; return { v: el.value, label: o ? o.textContent.trim() : el.value }; }
      const v = el.value || ''; return { v, label: v.trim() };
    }
    // What to STORE for the current value. Entity fields (p.gid) store the selected
    // MBID as the value with the visible name as the label, so recall resolves the
    // real entity; everything else (and unresolved/empty entity fields) stores text.
    function captureField(p) {
      const t = readField(p.el);
      if (!t.v || !p.gid) return t;
      let g; try { g = p.gid(p.el); } catch (e) {}
      return g ? { v: g, label: t.label || g } : t;
    }
    function writeField(el, rec) {
      if (isSelect(el)) {
        let opt = [...el.options].find(o => o.value === rec.v);
        if (!opt && rec.label) opt = [...el.options].find(o => o.textContent.trim() === rec.label.trim());
        if (!opt) return false;
        setNative(el, opt.value); el.dispatchEvent(new Event('change', { bubbles: true })); return true;
      }
      setNative(el, rec.v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      if (isAuto(el)) { el.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'a' })); el.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'a' })); }
      return true;
    }
    // Submit the field's enclosing <form> — the only reliable way to commit fields the browser only
    // submits on a real Enter (the tag box `<form id="tag-form">`, the header search form, …). A synthetic
    // KeyboardEvent can't do it (untrusted). requestSubmit() runs the form's submit handler + validation.
    const submitField = el => {
      const form = el.closest('form');
      if (!form) return;   // nothing to submit
      if (form.requestSubmit) { form.requestSubmit(); return; }
      const btn = form.querySelector('button[type="submit"], input[type="submit"]');
      if (btn) { btn.click(); return; }
      try { form.submit(); } catch (e) {}
    };
    // recall a saved value into a field. writeField pastes it ("name <mbid>" resolves the entity via the id).
    // A field flagged `submit` (row ↵ checkbox / JSON "submit": true) then submits its <form> ~200ms later.
    function recallInto(p, rec) {
      const ok = writeField(p.el, rec);
      if (ok && p.submit) {
        const el = p.el;
        setTimeout(() => { if (el.isConnected) { try { el.focus(); } catch (e) {} try { submitField(el); } catch (e) {} } }, 200);
      }
      return ok;
    }
    function clearField(el) {
      if (isSelect(el)) { const o = [...el.options].find(o => o.value === ''); if (!o) return; setNative(el, ''); el.dispatchEvent(new Event('change', { bubbles: true })); }
      else { setNative(el, ''); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
      try { el.focus(); } catch (e) {}
    }
    // return focus to the field after an interactive apply (caret at end for text inputs)
    const focusField = el => { try { el.focus(); if (!isSelect(el) && el.setSelectionRange) { const n = (el.value || '').length; el.setSelectionRange(n, n); } } catch (e) {} };
    const fLabelText = el => { const l = el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`); return (l && l.textContent.trim().replace(/:$/, '')) || el.getAttribute('aria-label') || el.placeholder || ''; };
    function keyFor(el, def) {
      if (def && def.key) return def.key;
      if (el.dataset.mmthKey) return 'k:' + el.dataset.mmthKey;
      const base = el.id ? el.id.replace(/-\d+$/, '') : (el.name || '');
      return 'auto:' + (base || fLabelText(el).toLowerCase().replace(/\s+/g, '-') || 'field');
    }

    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const after = (e, el) => (e.clientY - el.getBoundingClientRect().top) > el.offsetHeight / 2;
    const clearMarks = host => host && host.querySelectorAll('.mmthf-drop-before,.mmthf-drop-after').forEach(r => r.classList.remove('mmthf-drop-before', 'mmthf-drop-after'));
    let pins = [], pop = null, mo = null, raf = 0, running = false, _fdrag = null, settleCap = 0;
    const listeners = [];

    function injectCss() {
      if (document.getElementById('mmthf-css')) return;
      const s = document.createElement('style'); s.id = 'mmthf-css';
      s.textContent = `
      .mmthf-pin { position:absolute; z-index:9998; width:16px; height:16px; display:flex; align-items:center; justify-content:center; cursor:pointer;
                   border:none; background:none; box-shadow:none; padding:0; font-size:13px; line-height:1; user-select:none; opacity:.35; transition:opacity .12s; filter:grayscale(.3); }
      .mmthf-pin:hover { opacity:1; filter:none; }
      .mmthf-pin.has { opacity:.8; filter:none; }
      /* #296: keep the overlays invisible while the release editor is still
         reflowing on load (so they don't visibly jump), then FADE them in once the
         layout goes quiet — instead of bumping into place. */
      html.mmthf-settling .mmthf-pin, html.mmthf-settling .mmthf-bar { opacity:0 !important; pointer-events:none !important; }
      html.mmthf-fadein .mmthf-pin, html.mmthf-fadein .mmthf-bar { transition:opacity .4s ease !important; }
      /* MB's dialogs/popovers (Add/Edit relationship, …) carry no z-index, so our
         high-z babies would float on top of them and their dropdowns. Hide the
         babies while any MB dialog is open. */
      html.mmthf-dialog .mmthf-pin, html.mmthf-dialog .mmthf-bar, html.mmthf-dialog .mmthf-pop { opacity:0 !important; pointer-events:none !important; }
      /* #462: MB's autocomplete menu (ul.ui-autocomplete @ z-index:100) drops down over the
         field's own pin/bar — our high-z babies would cover the results. Hide them while any
         lookup dropdown is open (it reappears the moment the menu closes). */
      html.mmthf-acopen .mmthf-pin, html.mmthf-acopen .mmthf-bar { opacity:0 !important; pointer-events:none !important; }
      .mmthf-hl { outline:2px solid #5aa67e !important; outline-offset:1px; }
      .mmthf-bar { position:absolute; z-index:9996; display:none; }
      /* deltav>0: the bar is injected in-flow after an ancestor, so it takes real layout space (pushes the
         UI below it down) instead of floating over it. */
      .mmthf-bar.mmthf-bar-inflow { position:static !important; z-index:auto; max-width:none !important; margin:5px 0 3px; }
      /* #304: individual rounded "tag" buttons that wrap to new rows — matches the main edit-note pins */
      .mmthf-seg { display:flex; flex-wrap:wrap; gap:5px; max-width:100%; }
      .mmthf-segb { border:1px solid var(--mbu-border) !important; background:var(--mbu-bg) !important; border-radius:7px !important; padding:3px 10px !important; font:12px/1.2 -apple-system,Segoe UI,Arial,sans-serif !important; color:var(--mbu-ok) !important; cursor:pointer; max-width:200px; height:auto !important; min-height:0 !important; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; box-shadow:0 1px 2px rgba(0,0,0,.06); }
      .mmthf-segb:hover { background:var(--mbu-ok-bg); border-color:var(--mbu-ok); }
      .mmthf-pop { position:fixed; z-index:9999; background:var(--mbu-bg); border:1px solid var(--mbu-border); border-radius:8px; box-shadow:0 8px 26px rgba(20,50,35,.2); font:12px/1.35 -apple-system,Segoe UI,Arial,sans-serif; color:var(--mbu-text); width:260px; max-width:calc(100vw - 12px); overflow:hidden; }
      .mmthf-ft { display:flex; align-items:center; gap:1px; padding:3px 5px; background:var(--mbu-bg-raised); border-bottom:1px solid var(--mbu-border); }
      .mmthf-fb { cursor:pointer; border:none; background:none; font-size:14px; line-height:1; padding:3px 7px; border-radius:5px; color:var(--mbu-text-dim); }
      .mmthf-fb:hover { background:var(--mbu-ok-bg); }
      .mmthf-fb[aria-disabled="true"] { color:var(--mbu-text-weak); cursor:default; background:none; }
      .mmthf-ft-title { flex:1 1 auto; min-width:0; text-align:center; font-weight:700; font-size:13px; color:var(--mbu-text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding:0 4px; }
      .mmthf-filterrow { padding:5px 6px; border-bottom:1px solid var(--mbu-border); background:var(--mbu-bg); }
      .mmthf-filter { display:block; width:100%; box-sizing:border-box; border:1px solid var(--mbu-border); border-radius:5px; padding:3px 7px; font:12px -apple-system,Segoe UI,Arial,sans-serif; }
      .mmthf-filter:focus { outline:none; border-color:var(--mbu-ok); }
      .mmthf-row.mmthf-sel { background:var(--mbu-ok-bg); }
      .mmthf-list { max-height:240px; overflow-y:auto; }
      .mmthf-row { position:relative; display:flex; align-items:center; gap:6px; padding:5px 10px; border-top:1px solid var(--mbu-border); cursor:pointer; }
      .mmthf-row:first-child { border-top:none; }
      .mmthf-row:hover { background:var(--mbu-ok-bg); }
      .mmthf-rtxt { flex:1 1 auto; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding-right:42px; }
      /* stationary indicators at the right edge (★ rightmost so it stays aligned; ◉ when default). Non-interactive — no reserved hover slots. */
      .mmthf-ind { position:absolute; right:10px; top:0; height:100%; display:flex; align-items:center; gap:5px; font-size:12px; color:var(--mbu-ok); pointer-events:none; }
      /* the full action toolbar OVERLAYS the right on hover — reserves no space when idle */
      .mmthf-acts { position:absolute; right:5px; top:2px; bottom:2px; display:none; align-items:center; gap:1px; padding:0 3px 0 12px; border-radius:5px; background:var(--mbu-ok-bg); }
      .mmthf-row:hover .mmthf-acts { display:flex; }
      .mmthf-row:hover .mmthf-ind { display:none; }
      .mmthf-ra { width:18px; box-sizing:border-box; text-align:center; border:none; background:none; color:var(--mbu-text-dim); cursor:pointer; font-size:11px; padding:1px 0; border-radius:3px; }
      .mmthf-ra:hover { background:var(--mbu-ok-bg); color:var(--mbu-ok); }
      .mmthf-edit-in { flex:1 1 auto; min-width:0; box-sizing:border-box; border:1px solid var(--mbu-ok); border-radius:4px; padding:1px 5px; font:12px -apple-system,Segoe UI,Arial,sans-serif; }
      .mmthf-edit-in:focus { outline:none; }
      .mmthf-row.mmthf-editing .mmthf-acts, .mmthf-row.mmthf-editing .mmthf-ind { display:none !important; }
      .mmthf-grab { width:14px; text-align:center; cursor:grab; color:var(--mbu-text-weak); font-size:12px; user-select:none; }
      .mmthf-grab:active { cursor:grabbing; }
      .mmthf-row.mmthf-dragging { opacity:.45; }
      .mmthf-row.mmthf-drop-before { box-shadow:inset 0 2px 0 #2c7a51; }
      .mmthf-row.mmthf-drop-after { box-shadow:inset 0 -2px 0 #2c7a51; }
      .mmthf-empty { padding:10px; color:var(--mbu-text-weak); font-style:italic; text-align:center; }
      tr.mmthf-rrow > td { vertical-align:top; }   /* keep sibling cells from dropping when a cell reserves strip space */
      `;
      (document.head || document.documentElement).appendChild(s);
    }

    // highest z-index among a field's positioned ancestors — so a pin inside a high-z modal can sit just
    // above it rather than behind. 0 ⇒ keep the CSS default.
    function fieldStackZ(el) {
      let z = 0;
      for (let n = el.parentElement; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (cs.position !== 'static') { const v = parseInt(cs.zIndex, 10); if (!isNaN(v) && v > z) z = v; }
      }
      return z;
    }
    function scan() {
      const map = new Map();
      const add = (el, def) => { if (el && !map.has(el)) map.set(el, def || {}); };
      for (const d of customDefs()) { try { document.querySelectorAll(d.match).forEach(el => add(el, d)); } catch (e) {} }   // built-ins + user fields, all from SET.customFields (invalid selectors ignored)
      document.querySelectorAll('.mmth-pin').forEach(el => add(el, { key: el.dataset.mmthKey ? 'k:' + el.dataset.mmthKey : null, label: el.dataset.mmthLabel || '', submit: el.dataset.mmthSubmit != null }));
      for (const [el, def] of map) {
        if (el.dataset.mmthf || !el.matches('input, select, textarea')) continue;
        el.dataset.mmthf = '1';
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'mmthf-pin'; btn.innerHTML = MAMMOTH_SVG;   // #308 vector, not the 🦣 emoji
        const sel = isSelect(el);
        // shift the pin left of a native affordance: the <select> arrow (~22) or an
        // autocomplete magnifier that sits INSIDE the box (~24 — label, release group;
        // class ui-autocomplete-input). The artist field is `lookup-performed` only —
        // its magnifier is OUTSIDE the box — so it needs no shift. `dx` (def.dx /
        // data-mmth-dx) overrides per target.
        const innerIcon = el.classList.contains('ui-autocomplete-input');
        const dxRaw = def.dx != null ? def.dx : (el.dataset.mmthDx != null ? +el.dataset.mmthDx : null);
        const dx = dxRaw != null ? dxRaw : (sel ? 22 : innerIcon ? 24 : 3);
        if (!sel) try { const need = dx + 18; const pr = parseInt(getComputedStyle(el).paddingRight, 10) || 0; if (pr < need) el.style.paddingRight = need + 'px'; } catch (e) {}
        const bar = document.createElement('div'); bar.className = 'mmthf-bar';
        // deltav (def.deltav / data-mmth-deltav): 0 = the default FLOATING bar (absolute, may overlap UI
        // below); N>0 = inject the pinned-button bar IN-FLOW right after the Nth ancestor of the field, so
        // it takes real layout space and pushes the UI below it down instead of overlapping.
        const dv = def.deltav != null ? (+def.deltav || 0) : (el.dataset.mmthDeltav != null ? (+el.dataset.mmthDeltav || 0) : 0);
        const p = { el, key: keyFor(el, def), label: def.label || fLabelText(el) || 'Field', btn, bar, sel, dx, gid: def.gid || null, deltav: dv, submit: !!def.submit, z: fieldStackZ(el) };
        btn.dataset.tip = `Mammoth field memory — ${p.label}`;
        btn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); togglePop(p); });
        btn.addEventListener('mouseenter', () => el.classList.add('mmthf-hl'));
        btn.addEventListener('mouseleave', () => el.classList.remove('mmthf-hl'));
        document.body.appendChild(btn);
        if (dv > 0) { let a = el; for (let k = 0; k < dv && a.parentElement; k++) a = a.parentElement; bar.classList.add('mmthf-bar-inflow'); (a.parentNode || document.body).insertBefore(bar, a.nextSibling); }
        else document.body.appendChild(bar);
        // a field inside a high-z-index modal (e.g. ISRC Scout's #ii-modal @ 999999) would bury the pin — lift
        // the overlays just above that modal's stacking context. In-flow bars (deltav) inherit it, so skip them.
        if (p.z) { const Z = 2147483647; btn.style.zIndex = String(Math.min(Z, p.z + 2)); if (dv <= 0) bar.style.zIndex = String(Math.min(Z, p.z + 1)); }
        pins.push(p); refreshState(p); applyDefault(p);
      }
      layout();
    }

    // refresh every field sharing this key (e.g. the single-artist box + the
    // artist-credit bubble rows all use release.artist), so a pin/default/save in
    // one reflects on the others.
    function refreshState(p) { for (const q of pins) if (q.key === p.key) { q.btn.classList.toggle('has', listFor(q.key).length > 0); renderBar(q); } }
    function setReserve(p, on) {
      if (p.deltav > 0) return;   // in-flow bar takes its own space — no strip to reserve
      const host = p.el.closest('td') || p.el;
      const prop = host === p.el ? 'marginBottom' : 'paddingBottom';
      // When the host is a <td> in a MULTI-cell row (artist-credit bubble: Artist /
      // as-credited / join-phrase share one <tr>), padding it taller would drop the
      // sibling cells (they're vertically centred). Top-align the row's cells so the
      // padding grows downward into the strip's gap and the siblings stay put.
      const tr = prop === 'paddingBottom' ? host.parentElement : null;
      if (on) {
        if (!p._rh) {
          p._rh = host; p._rp = prop; p._ro = host.style[prop] || '';
          p._rbase = parseFloat(getComputedStyle(host)[prop]) || 0;   // base padding to add the strip onto
          if (tr && tr.children.length > 1) { p._rtr = tr; tr.classList.add('mmthf-rrow'); }
        }
      } else if (p._rh) {
        p._rh.style[p._rp] = p._ro; p._rh = null;
        if (p._rtr) { p._rtr.classList.remove('mmthf-rrow'); p._rtr = null; }
      }
    }
    // #304: size the reserved strip to the bar's ACTUAL height, so a bar that wraps to
    // several rows pushes content down by the right amount (not a fixed one-row guess).
    function sizeReserve(p) {
      if (!p._rh) return;
      const h = (p.bar.style.display !== 'none') ? p.bar.offsetHeight : 0;
      p._rh.style[p._rp] = (p._rbase + (h ? h + 6 : 0)) + 'px';
    }
    function renderBar(p) {
      const items = listFor(p.key).filter(x => x.pinned);
      p.bar.innerHTML = '';
      setReserve(p, items.length > 0);
      if (!items.length) { p.bar.style.display = 'none'; return; }
      const seg = document.createElement('div'); seg.className = 'mmthf-seg';
      items.forEach(it => { const b = document.createElement('button'); b.type = 'button'; b.className = 'mmthf-segb'; b.textContent = captionOf(it); b.style.maxWidth = (btnChars() + 1) + 'ch'; b.dataset.tip = `${cleanLabel(it.label || it.v)}\nClick: set the field to it`; b.addEventListener('click', e => { e.preventDefault(); recallInto(p, it); }); seg.appendChild(b); });
      p.bar.appendChild(seg);
    }
    function applyDefault(p) { if (mbuAutomated()) return; const d = defaultOf(p.key);   // #936: no defaults when another script fills the form
      if (d && !readField(p.el).v) recallInto(p, d); }

    function fieldOnTop(el, r) {
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;
      const t = document.elementFromPoint(x, y);
      return !!t && (t === el || el.contains(t) || t.contains(el));
    }
    function gapClear(el, bar, r) {
      const x = r.left + Math.min(20, r.width / 2), y = r.bottom + 6;
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return true;
      const prev = bar.style.display; bar.style.display = 'none';
      const t = document.elementFromPoint(x, y); bar.style.display = prev;
      if (!t || t.closest('.mmthf-bar,.mmthf-pin,.mmthf-pop')) return true;
      // a positioned overlay over the gap hides the strip — UNLESS it's the field's
      // OWN positioned container (e.g. the artist-credit editor bubble), which isn't
      // covering the field, it holds it. Only flag overlays that don't contain el.
      for (let n = t; n && n !== document.body; n = n.parentElement) {
        const pos = getComputedStyle(n).position;
        if ((pos === 'absolute' || pos === 'fixed' || pos === 'sticky') && !n.contains(el)) return false;
      }
      return true;
    }
    function layout() {
      for (const p of pins) {
        if (!p.el.isConnected) { p.btn.remove(); p.bar.remove(); p.dead = true; continue; }
        const el = p.el, r = el.getBoundingClientRect();
        let vis = r.width > 0 && r.height > 0 && el.offsetParent !== null && !el.disabled;
        if (vis) vis = fieldOnTop(el, r);
        p.btn.style.display = vis ? 'flex' : 'none';
        // in-flow bar (deltav>0): the browser lays it out — just show/hide it with the field.
        if (p.deltav > 0) { p.bar.style.display = (vis && !!p.bar.firstChild) ? 'block' : 'none'; }
        else { const hasBar = vis && !!p.bar.firstChild && gapClear(el, p.bar, r); p.bar.style.display = hasBar ? 'block' : 'none'; }
        if (!vis) continue;
        // position in DOCUMENT coords (position:absolute) so the overlays scroll WITH
        // the page natively — no per-frame JS reposition, so no scroll lag. getBounding
        // ClientRect is viewport-relative, so add the scroll offset back.
        const sx = window.scrollX, sy = window.scrollY;
        p.btn.style.top = (r.top + sy + (r.height - 16) / 2) + 'px';
        p.btn.style.left = (r.right + sx - 16 - p.dx) + 'px';
        if (p.deltav > 0) continue;   // in-flow bar needs no absolute placement / strip reserve
        if (p.bar.style.display !== 'none') { p.bar.style.top = (r.bottom + sy + 3) + 'px'; p.bar.style.left = (r.left + sx) + 'px'; p.bar.style.maxWidth = Math.max(140, r.width) + 'px'; }
        sizeReserve(p);   // #304: match the field's reserved strip to the (possibly multi-row) bar height
      }
      if (pins.some(p => p.dead)) pins = pins.filter(p => !p.dead);
    }

    function closePop() { if (pop) { pop.remove(); pop = null; document.removeEventListener('click', onDown, true); document.removeEventListener('keydown', onKey, true); } }
    function onDown(e) { if (pop && !pop.contains(e.target) && !e.target.classList.contains('mmthf-pin')) { e.preventDefault(); e.stopPropagation(); closePop(); } }   // #305: swallow the outside click (see closePop note above)
    function onKey(e) { if (pop && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); const f = pop._field; closePop(); if (f) focusField(f); } }   // #346: ESC kills the popover (no leak to MB) and returns focus to the field
    function place(el, anchor) {
      const r = anchor.getBoundingClientRect(), b = el.getBoundingClientRect();   // b: the popover's actual rendered size
      const w = b.width || el.offsetWidth || 260, h = b.height || el.offsetHeight || 0;
      el.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left)) + 'px';    // keep both edges on-screen
      el.style.top = Math.max(6, Math.min(innerHeight - h - 6, r.bottom + 4)) + 'px';
    }
    function togglePop(p, atField) { const open = pop && pop._key === p.key && pop._anchor === p.btn; closePop(); if (open) return; openPop(p, atField); }
    function openPop(p, atField) {
      const cur = captureField(p);   // entity fields capture the selected MBID (#296)
      const items = listFor(p.key);   // raw order — drag (⠿) reorders it freely, like the edit-note panel
      const el = document.createElement('div'); el.className = 'mmthf-pop'; el._key = p.key; el._anchor = p.btn; el._field = p.el;
      if (p.z) el.style.zIndex = String(Math.min(2147483647, p.z + 3));   // sit above the field's modal (see fieldStackZ)
      const rowHtml = (it, i) => {
        const star = `<button class="mmthf-ra mmthf-star" data-tip="${it.pinned ? 'Unpin from buttons' : 'Pin as a button'}">${it.pinned ? '★' : '☆'}</button>`;
        const def = `<button class="mmthf-ra mmthf-def" data-tip="${it.default ? 'The default: fills the field when it is empty\nClick: unset' : 'Make it the default\nThe default fills the field when it is empty'}">${it.default ? '◉' : '◯'}</button>`;
        const acts = `<div class="mmthf-acts">${star}${def}<button class="mmthf-ra mmthf-edit" data-tip="Edit the value\nPaste or append its MBID">✎</button><button class="mmthf-ra mmthf-del" data-tip="Forget this value">🗑</button><span class="mmthf-grab" data-tip="Drag to reorder" draggable="true">⠿</span></div>`;
        const ind = `<span class="mmthf-ind">${it.default ? '<span>◉</span>' : ''}${it.pinned ? '<span>★</span>' : ''}</span>`;
        return `<div class="mmthf-row" data-i="${i}" data-tip="${esc(it.label || it.v)}"><span class="mmthf-rtxt">${esc(cleanLabel(it.label || it.v))}</span>${ind}${acts}</div>`;
      };
      // the filter box is always shown (whenever there's a saved value to filter)
      const searchOn = items.length > 0;
      el.innerHTML =
        `<div class="mmthf-ft">
           <button class="mmthf-fb mmthf-save" ${cur.v ? '' : 'aria-disabled="true"'} data-tip="${cur.v ? 'Save the current value\n' + esc(cur.label) : 'The field is empty: nothing to save'}">＋</button>
           <button class="mmthf-fb mmthf-clear" data-tip="Clear the field">✕</button>
           <span class="mmthf-ft-title"></span>
           <button class="mmthf-fb mmthf-cfg" data-tip="Mammoth settings">⚙︎</button>
         </div>
         ${searchOn ? '<div class="mmthf-filterrow"><input class="mmthf-filter" type="text" placeholder="Filter…" spellcheck="false"></div>' : ''}
         <div class="mmthf-list">${items.map(rowHtml).join('') || '<div class="mmthf-empty">No saved values yet</div>'}</div>`;
      document.body.appendChild(el); pop = el;
      const list = el.querySelector('.mmthf-list');
      if (searchOn) {
        const fin = el.querySelector('.mmthf-filter');
        let hl = -1;   // highlighted row among the currently-visible ones
        const vis = () => [...el.querySelectorAll('.mmthf-row')].filter(r => r.style.display !== 'none');
        const paint = () => { const rows = vis(); rows.forEach((r, i) => r.classList.toggle('mmthf-sel', i === hl)); if (rows[hl]) rows[hl].scrollIntoView({ block: 'nearest' }); };
        const applyFilter = () => { const q = (fin.value || '').trim().toLowerCase(); el.querySelectorAll('.mmthf-row').forEach(r => { const t = (r.querySelector('.mmthf-rtxt') || {}).textContent || ''; r.style.display = (!q || t.toLowerCase().includes(q)) ? '' : 'none'; }); hl = vis().length ? 0 : -1; paint(); };
        fin.addEventListener('input', applyFilter);
        fin.addEventListener('keydown', e => {
          const rows = vis();
          if (e.key === 'Escape') { e.stopPropagation(); if (fin.value) { fin.value = ''; applyFilter(); } else closePop(); return; }
          if (e.key === 'ArrowDown') { e.preventDefault(); if (rows.length) { hl = (hl + 1) % rows.length; paint(); } return; }
          if (e.key === 'ArrowUp') { e.preventDefault(); if (rows.length) { hl = (hl - 1 + rows.length) % rows.length; paint(); } return; }
          if (e.key === 'Enter') { e.preventDefault(); const r = rows[hl] || rows[0]; if (r) { recallInto(p, items[+r.dataset.i]); closePop(); focusField(p.el); } return; }   // keyboard apply → refocus the field
        });
        applyFilter();   // highlight the first item so Enter works immediately
        setTimeout(() => { try { fin.focus(); } catch (e) {} }, 0);
      }
      el.querySelector('.mmthf-save').addEventListener('click', () => { if (!cur.v) return; rememberValue(p.key, cur); refreshState(p); reopen(p); });
      el.querySelector('.mmthf-clear').addEventListener('click', () => { clearField(p.el); reopen(p); });
      // #309: open the config with Import/Export scoped to THIS field's values
      el.querySelector('.mmthf-cfg').addEventListener('click', () => {
        const a = p.btn;
        // #309: entity fields (Artist/Label) store v=MBID, label=name. Export both as
        // "name<TAB>MBID" so a re-import resolves the real entity (text fields stay plain).
        const io = {
          items: () => listFor(p.key).map(x => (x.v && x.label && x.v !== x.label) ? (x.label + '\t' + x.v) : (x.label || x.v)),
          add: notes => {
            const arr = listFor(p.key); let added = 0; const have = new Set(arr.map(x => x.v));
            for (const line of notes) { const i = line.indexOf('\t'); const label = (i >= 0 ? line.slice(0, i) : line).trim(); const v = (i >= 0 ? line.slice(i + 1) : line).trim(); if (!v || have.has(v)) continue; have.add(v); arr.unshift({ v, label: label || v, ts: Date.now() }); added++; }
            FDATA[p.key] = arr.slice(0, MAX_PER_FIELD); if (added) { saveF(); refreshState(p); } return added;
          },
          help: 'Import / export the “' + p.label + '” values (entity fields keep their MBID).',
        };
        closePop(); openSettings(a, 'io', io);
      });
      el.querySelectorAll('.mmthf-row').forEach(row => {
        const it = items[+row.dataset.i];
        row.addEventListener('click', e => {
          if (e.target.closest('.mmthf-grab') || e.target.closest('.mmthf-edit-in')) return;   // dragging / mid-edit
          if (e.target.closest('.mmthf-star')) { togglePin(p.key, it.v); refreshState(p); reopen(p); return; }
          if (e.target.closest('.mmthf-def')) { setDefault(p.key, it.v); applyDefault(p); reopen(p); return; }
          if (e.target.closest('.mmthf-edit')) { startEditRow(row, p, it); return; }
          if (e.target.closest('.mmthf-del')) { forgetValue(p.key, it.v); refreshState(p); reopen(p); return; }
          recallInto(p, it); closePop();   // don't refocus the field on apply — it re-triggers autocomplete
        });
        const grab = row.querySelector('.mmthf-grab');
        grab.addEventListener('dragstart', e => { _fdrag = { v: it.v }; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', 'row'); } catch (x) {} row.classList.add('mmthf-dragging'); });
        grab.addEventListener('dragend', () => { row.classList.remove('mmthf-dragging'); clearMarks(list); _fdrag = null; });
        row.addEventListener('dragover', e => { if (!_fdrag) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; clearMarks(list); row.classList.add(after(e, row) ? 'mmthf-drop-after' : 'mmthf-drop-before'); });
        row.addEventListener('dragleave', () => row.classList.remove('mmthf-drop-before', 'mmthf-drop-after'));
        row.addEventListener('drop', e => { if (!_fdrag) return; e.preventDefault(); reorder(p.key, _fdrag.v, it.v, !after(e, row)); clearMarks(list); _fdrag = null; refreshState(p); reopen(p); });
      });
      el._atField = atField; place(el, atField ? p.el : p.btn);   // #345: hotkey opens at the field's left edge; a pin CLICK opens at the pin, by the cursor
      setTimeout(() => { document.addEventListener('click', onDown, true); document.addEventListener('keydown', onKey, true); }, 0);
    }
    const reopen = p => { const af = pop ? pop._atField : false; closePop(); openPop(p, af); };   // keep the same anchor across a reopen
    // inline-edit a saved value (to paste/append its MBID). Enter commits + reopens (stripped rows), Esc
    // cancels, blur commits silently (no reopen — avoids racing an outside-click close).
    function startEditRow(row, p, it) {
      const rtxt = row.querySelector('.mmthf-rtxt'); if (!rtxt || row.querySelector('.mmthf-edit-in')) return;
      const inp = document.createElement('input'); inp.type = 'text'; inp.className = 'mmthf-edit-in'; inp.spellcheck = false; inp.value = it.v;
      rtxt.replaceWith(inp); row.classList.add('mmthf-editing');
      let done = false;
      const commit = () => { if (done) return; done = true; if (inp.value.trim() && inp.value.trim() !== it.v) editValue(p.key, it.v, inp.value); };
      inp.addEventListener('mousedown', e => e.stopPropagation());
      inp.addEventListener('click', e => e.stopPropagation());
      inp.addEventListener('keydown', e => {
        e.stopPropagation();
        if (e.key === 'Enter') { e.preventDefault(); commit(); refreshState(p); reopen(p); }
        else if (e.key === 'Escape') { e.preventDefault(); done = true; reopen(p); }
      });
      inp.addEventListener('blur', () => { commit(); refreshState(p); });
      setTimeout(() => { try { inp.focus(); inp.select(); } catch (e) {} }, 0);
    }

    const relayout = () => { syncDialog(); if (running && !raf) raf = requestAnimationFrame(() => { raf = 0; layout(); }); };
    function start() {
      if (running) return; running = true;
      injectCss();
      const on = (t, ev, fn, cap) => { t.addEventListener(ev, fn, cap); listeners.push([t, ev, fn, cap]); };
      on(window, 'scroll', relayout, true); on(window, 'resize', relayout, false);
      ['focusin', 'focusout', 'click', 'input', 'keyup'].forEach(ev => on(document, ev, relayout, true));
      // Ctrl/Cmd+, — if a baby popover is open, focus its filter; else if a baby field is focused, open
      // its popover at the field's left edge (which auto-focuses the filter).
      on(document, 'keydown', e => {
        if (e.key !== ',' || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
        // #397: when this handler acts on a baby field, swallow the event so the global edit-note
        // Ctrl+, handler (bubble phase) doesn't ALSO fire and steal focus to the note panel.
        if (pop) { const f = pop.querySelector('.mmthf-filter'); if (f) { e.preventDefault(); e.stopPropagation(); f.focus(); if (f.select) f.select(); return; } }
        const el = document.activeElement;
        const p = el && pins.find(pp => pp.el === el);
        if (p) { e.preventDefault(); e.stopPropagation(); openPop(p, true); }   // hotkey → anchor to the field's left edge
      }, true);
      // #296: the release editor keeps reflowing for a few hundred ms after load, so
      // the absolutely-positioned overlays would chase the moving fields and visibly
      // jump. Keep them hidden until the DOM goes quiet for 300ms (capped at 1.5s),
      // then reveal them already in their final spots.
      const html = document.documentElement;
      html.classList.add('mmthf-settling');
      let revealed = false, quietT = 0;
      const reveal = () => {
        if (revealed) return; revealed = true; clearTimeout(quietT); clearTimeout(settleCap);
        html.classList.remove('mmthf-settling'); html.classList.add('mmthf-fadein'); relayout();
        setTimeout(() => html.classList.remove('mmthf-fadein'), 450);   // drop the slow transition once faded in
      };
      const bump = () => { if (revealed) return; clearTimeout(quietT); quietT = setTimeout(reveal, 300); };
      settleCap = setTimeout(reveal, 1500);
      // #1231: no syncDialog() here: the page observer already runs it, throttled to 60 ms
      let st = 0; mo = new MutationObserver(() => { clearTimeout(st); st = setTimeout(scan, 150); bump(); }); mo.observe(document.documentElement, { childList: true, subtree: true });
      bump();
      scan();
    }
    function stop() {
      if (!running) return; running = false;
      if (mo) { mo.disconnect(); mo = null; }
      clearTimeout(settleCap); document.documentElement.classList.remove('mmthf-settling', 'mmthf-fadein');
      listeners.forEach(([t, ev, fn, cap]) => t.removeEventListener(ev, fn, cap)); listeners.length = 0;
      closePop();
      pins.forEach(p => { try { setReserve(p, false); } catch (e) {} p.btn.remove(); p.bar.remove(); delete p.el.dataset.mmthf; });
      pins = [];
    }
    return { start, stop, toggle(on) { on ? start() : stop(); }, relabel() { pins.forEach(p => renderBar(p)); }, refresh() { if (running) { stop(); start(); } } };   // refresh: re-scan after custom fields change
  }
})();
