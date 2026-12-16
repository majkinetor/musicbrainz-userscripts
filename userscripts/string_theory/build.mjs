#!/usr/bin/env node
// Build "String Theory" — one installable userscript that bundles several of this
// repo's scripts, so a user can install a single file instead of many.
//
// Rebuilt automatically by the repo pre-commit hook whenever a constituent changes
// (same idea as credit_hoarder's esbuild build). Run manually with:
//
//   node userscripts/string_theory/build.mjs
//
// It works because every script here is a self-contained IIFE: we union the metadata
// block and wrap each body in two gates. The URL gate runs a member only where its own
// @match / @include / @exclude / @noframes would (#710; the bundle's @match is the union
// of all of them), and the @run-at gate times it (document-start bodies run immediately;
// document-end/idle bodies wait for DOMContentLoaded).

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { UI_JS } from '../../dev/ui/ui-components.mjs';
import { urlRules, runsHere } from './match.mjs';
import { shareBlocks } from './share.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../..');

// The bundled scripts are listed in members.txt (one folder per line, # comments) — edit that file to
// add/remove a member. The pre-commit hook watches it too, so it's the single source of truth.
const MEMBERS = readFileSync(resolve(HERE, 'members.txt'), 'utf8')
  .split(/\r?\n/).map(l => l.replace(/#.*/, '').trim()).filter(Boolean);
if (!MEMBERS.length) throw new Error('members.txt lists no scripts');
const NAME = 'String Theory';
// Embed the icon as a data URI, not a raw GitHub URL — managers render data: icons reliably (no network
// fetch, no content-type dependency), whereas the raw-URL icon didn't show up in the manager list.
// line endings as committed (LF): a Windows checkout has CRLF, and the icon then came out different
// from the one CI builds (#646)
const ICON = 'data:image/svg+xml;base64,' + Buffer.from(readFileSync(resolve(HERE, 'icon.svg'), 'utf8').replace(/\r\n/g, '\n')).toString('base64');
const HOMEPAGE = 'https://github.com/majkinetor/musicbrainz-userscripts/tree/main/userscripts/string_theory';
const OUT = resolve(HERE, 'string_theory.user.js');
// The branch a test build was made on, for the settings' About when the manager doesn't say where the
// script came from (#851). Empty on main and stable, and in CI there, so their bundle stays the same
// wherever it's built; a rebase reads the branch being rebased.
function buildBranch() {
  const git = (...a) => { try { return execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch (e) { return ''; } };
  let b = process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME || git('branch', '--show-current');
  if (!b) for (const p of ['rebase-merge/head-name', 'rebase-apply/head-name']) {
    try { b = readFileSync(resolve(ROOT, git('rev-parse', '--git-path', p)), 'utf8').trim().replace(/^refs[/]heads[/]/, ''); } catch (e) { /* not rebasing */ }
    if (b) break;
  }
  return /^(main|stable|HEAD)$/.test(b) ? '' : b;
}
const BRANCH = buildBranch();

// prefer a built dist/, else the top-level single file
function distOf(n) {
  for (const rel of [`userscripts/${n}/dist/${n}.user.js`, `userscripts/${n}/${n}.user.js`]) {
    const f = resolve(ROOT, rel);
    try { readFileSync(f); return f; } catch (e) { /* try next */ }
  }
  throw new Error(`no build found for "${n}"`);
}

const META_RE = /\/\/ ==UserScript==\r?\n([\s\S]*?)\/\/ ==\/UserScript==\r?\n?/;
function parse(src, n) {
  const m = src.match(META_RE);
  if (!m) throw new Error(`no metadata block in ${n}`);
  const meta = [];
  for (const line of m[1].split(/\r?\n/)) { const kv = line.match(/^\/\/\s*@(\S+)(?:\s+(.*?))?\s*$/); if (kv) meta.push([kv[1], kv[2] || '']); }
  return { meta, body: src.slice(m.index + m[0].length).trim() };
}

const MULTI = new Set(['match', 'include', 'exclude', 'grant', 'connect', 'require', 'resource']);
const metaVal = (meta, k) => (meta.find(([kk]) => kk === k) || [])[1] || '';
const runAtOf = meta => metaVal(meta, 'run-at') || 'document-end';
const verOf = meta => metaVal(meta, 'version') || '0';
const cmpVer = (a, b) => { const pa = a.split('.').map(Number), pb = b.split('.').map(Number); for (let i = 0; i < Math.max(pa.length, pb.length); i++) { const d = (pa[i] || 0) - (pb[i] || 0); if (d) return d; } return 0; };

// line endings as committed (LF), as the icon above: a Windows checkout has CRLF, and a member left with LF
// (an edit tool that writes LF) then carried shared blocks unlike the others', written a second time (#786)
const parts = MEMBERS.map(n => ({ n, ...parse(readFileSync(distOf(n), 'utf8').replace(/\r\n/g, '\n'), n) }));
// #786: each shared block once, at the top; every member calls it for its own instance (share.mjs)
const sizeBefore = parts.reduce((s, p) => s + Buffer.byteLength(p.body), 0);
const shared = shareBlocks(parts);
parts.forEach(p => { p.body = shared.bodies.get(p.n); });
// Own build-stamp version (date + HHMMSS), like Credit Hoarder — always increases on rebuild, so a
// re-bundle after any constituent change ships as a newer version. (The newest constituent is logged.)
const _n = new Date(), _p = x => String(x).padStart(2, '0');
let version = `${_n.getFullYear()}.${_p(_n.getMonth() + 1)}.${_p(_n.getDate())}.${_p(_n.getHours())}${_p(_n.getMinutes())}${_p(_n.getSeconds())}`;
// never below the version already built: a clock behind the last build's (CI in UTC, the hook in local
// time) would stamp an older version, and a manager then never takes the update
const prevVer = (() => { try { return (/^\/\/ @version\s+(\S+)/m.exec(readFileSync(OUT, 'utf8')) || [])[1] || '0'; } catch { return '0'; } })();
if (cmpVer(version, prevVer) <= 0) { const pv = prevVer.split('.'); pv[pv.length - 1] = String(Number(pv.at(-1)) + 1).padStart(pv.at(-1).length, '0'); version = pv.join('.'); }
const newestMember = parts.map(p => verOf(p.meta)).sort(cmpVer).at(-1);

// ── merged metadata ──────────────────────────────────────────────────────────
const out = [
  ['name', NAME],
  ['namespace', 'https://github.com/majkinetor/musicbrainz-userscripts'],
  ['version', version],
  ['description', `Unified bundle of ${MEMBERS.length} MusicBrainz userscripts (${parts.map(p => `${p.n} ${verOf(p.meta)}`).join(', ')}). Built by userscripts/string_theory/build.mjs — do not hand-edit.`],
  ['author', 'majkinetor'],
  ['icon', ICON],
  ['homepageURL', HOMEPAGE],
  ['run-at', 'document-start'],   // superset; document-end bodies are gated below
];
const seen = new Set();
for (const p of parts) for (const [k, v] of p.meta) {
  if (!MULTI.has(k)) continue;
  // a member's @exclude is its own, kept by its URL gate: in the bundle's header it would keep every member
  // off those pages (Mission Control's left out every release subpage, Art Station's and Apollo's included)
  if (k === 'exclude') continue;
  const id = `${k}\t${v}`;
  if (seen.has(id)) continue;
  seen.add(id);
  out.push([k, v]);
}
// the bundle's own grants: the on/off list and the settings window below (#693, #851)
for (const g of ['GM_getValue', 'GM_setValue', 'GM_deleteValue', 'GM_listValues', 'GM_xmlhttpRequest', 'GM_openInTab', 'GM_addValueChangeListener', 'GM_setClipboard']) {
  if (!seen.has(`grant\t${g}`)) { seen.add(`grant\t${g}`); out.push(['grant', g]); }
}
// news (milic.info's news.json, GitHub's API as its fallback) and the pinned-link lookup: listed, so a
// manager lets them through without asking, as it does every other host (#1193)
for (const host of ['milic.info', 'api.github.com', 'api.dropbox.com', 'api.dropboxapi.com', 'content.dropboxapi.com', 'www.googleapis.com', 'oauth2.googleapis.com']) {
  if (!seen.has(`connect\t${host}`)) { seen.add(`connect\t${host}`); out.push(['connect', host]); }
}
const metaBlock = ['// ==UserScript==', ...out.map(([k, v]) => `// @${k.padEnd(12)} ${v}`.trimEnd()), '// ==/UserScript=='].join('\n');

// Per-script GM_info shadow: in a bundle the real GM_info.script carries String Theory's own name/
// version/homepage, so any script that builds a help link or edit-note attribution from GM_info would
// point at the bundle instead of itself. We shadow GM_info inside each script's scope with a copy whose
// .script fields come from that constituent's own metadata (inheriting scriptHandler etc. from the real one).
const single = (meta, k) => (meta.find(([kk]) => kk === k) || [])[1];
function scriptShadow(meta) {
  const m = {};
  // Always emit every identity field — value from the constituent, or explicit null — so a field the
  // constituent lacks (e.g. GT has no @homepageURL) OVERRIDES the bundle's rather than inheriting it.
  for (const k of ['name', 'namespace', 'version', 'description', 'author', 'homepage', 'homepageURL', 'supportURL', 'icon']) {
    const v = single(meta, k); m[k] = v == null ? null : v;
  }
  if (m.name) m.name += '*';   // mark bundle-run scripts (their edit-note signatures read GM_info.script.name)
  return JSON.stringify(m);
}

// ── bodies, each gated to its own URL patterns and its original @run-at, with a per-script GM_info shadow ──
// The URL gate (#710): __stRuns(name, rules) tests the member's own @match/@include/@exclude/@noframes
// (as RegExp sources, see match.mjs) against the page URL once, at load, as a manager does. Members
// left out are listed once in the console (debug), so a missing script can be told from a broken one.
// Members that follow the page Event Horizon shows, reading nothing off MusicBrainz's page (Platform Check's
// data-mbu-release), so they can start on a page reached inside Event Horizon (#847), see __stLater
const FOLLOWS_EH = ['art_station', 'platform_check', 'isrc_scout', 'mission_control', 'fuzzy_logic'].filter(n => MEMBERS.includes(n));

const GATE_NOW = '(f=>f())';
const GATE_DOM = "(f=>document.readyState!=='loading'?f():document.addEventListener('DOMContentLoaded',f,{once:true}))";
const bodies = parts.map(p => {
  const runAt = runAtOf(p.meta);
  const gate = runAt === 'document-start' ? GATE_NOW : GATE_DOM;
  const shadow = scriptShadow(p.meta);
  return `// ===== ${p.n} (@run-at ${runAt}) ${'='.repeat(Math.max(0, 50 - p.n.length))}\n`
    // #851: every member, off ones too, can be started only to open its settings (MBU_SETTINGS_ONLY), see __stStarters
    + `(function(__stGM){ var __stSO = 0; var __stGo = function(so){\n`
    + `  var MBU_SETTINGS_ONLY = !!so, MBU_OPEN = so === 'open'; if (so) __stSO = 1;\n`
    + `  var __stStorage = __stSyncGuard(); var GM_getValue = __stStorage.get, GM_setValue = __stStorage.set;\n`
    // no entries in the manager's menu from the bundle: settings open from the dock and the palette
    + `  var GM_registerMenuCommand = function(){}, GM_unregisterMenuCommand = function(){};
`
    + `  var GM_info = __stGM ? Object.assign({}, __stGM, { script: Object.assign({}, __stGM.script || {}, ${shadow}) }) : { script: ${shadow} };\n`
    // A member that throws while starting must not stop the members after it: ISRC Scout's
    // "Cannot access 'btnStatus' before initialization" kept Platform Check's panel away until
    // a reload (oblaka). The body stays in a function of its own, so its 'use strict' still counts.
    + `  ${gate}(function(){ try { (function(){\n${p.body}\n})(); } catch (e) { try { console.error('[String Theory] ${p.n} failed while starting — the other scripts carry on:', e); } catch (x) {} } });\n`
    + `}; __stStarters[${JSON.stringify(p.n)}] = { so: ${p.body.includes('MBU_SETTINGS_ONLY')}, opens: ${p.body.includes('MBU_OPEN')}, soStarted: function(){ return __stSO; }, go: function(){ __stGo(true); }, open: function(){ __stGo('open'); } };\n`
    + `if ((!__stPlayerOnly || ${JSON.stringify(p.n)} === 'event_horizon') && __stOff.indexOf(${JSON.stringify(p.n)}) < 0) { if (__stRuns(${JSON.stringify(p.n)}, ${JSON.stringify(urlRules(p.meta))})) __stGo();`
    + (FOLLOWS_EH.includes(p.n) ? ` else __stLater(${JSON.stringify(p.n)}, ${JSON.stringify(urlRules(p.meta))}, __stGo);` : '') + ' }'
    + `\n})(typeof GM_info !== 'undefined' ? GM_info : undefined);`;
}).join('\n\n');

const banner = `// Auto-generated by userscripts/string_theory/build.mjs — do NOT edit by hand.\n// Bundles (verbatim, each wrapped in a URL gate and a run-at gate): ${MEMBERS.join(', ')}.\n// The shared blocks (// <ST-…>) are written once, below, and each member calls them for its own copy (#786).\n`;
// Not "// ===== name": that line starts a member's body, and specs find members by it.
const sharedCode = `// ── shared blocks, each written once (#786) ${'─'.repeat(30)}\n${shared.code}`;
// Startup console banner: the bundle's own build version + every constituent's version, so the ACTUAL
// running versions are visible on every page load (useful when a manager reports one version but serves
// a cached copy). Runs at document-start, before the gated bodies.
const memberVers = parts.map(p => `${metaVal(p.meta, 'name')} v${verOf(p.meta)}`);
const startupLog = `try {\n  console.log('%c String Theory %c v${version} ', 'background:#7c5cff;color:#fff;font-weight:bold;border-radius:3px;padding:2px 6px', 'color:#7c5cff;font-weight:bold');\n  console.log(${JSON.stringify('String Theory bundles:\n' + memberVers.map(v => '  · ' + v).join('\n'))});\n} catch (e) {}`;
// Per-script on/off (#693), set in String Theory's settings window (#851, settings.js): a change applies
// from the next page load. The off list is the GM value OFF_KEY (folder names), read once here; an off
// member's body doesn't run, so its standalone copy (if installed) can claim the page. The window opens
// from the manager's menu (one entry, ⚙ Settings) and from a right-click on the dock's button; both only
// in the top frame, or a manager lists the entry again for every iframe.
const OFF_KEY = 'string_theory.off';
// Members that start off until turned on in the menu (new, still settling). Their "on" is kept apart,
// in ON_KEY, so an off list a user already has doesn't switch them on.
const DEFAULT_OFF = [].filter(n => MEMBERS.includes(n));
const ON_KEY = 'string_theory.on';
// The corner launchers' layout: a column (the default) or a row along the page's edge, on the right
// (the default) or the left, their size and their place. They're shared settings (mbuShared 'cornerFlow',
// 'cornerSide', 'cornerSize', 'dockOrder', 'dockKnown': the page's localStorage, which every script's
// mbRestackCorner reads, standalone copies too); the settings window sets one and restacks the corners at
// once, with the same mbRestackCorner and mbuShared the members carry.
const SHARED = (UI_JS.match(/function mbuShared\(key, value\) \{[\s\S]*?\n\}\n/) || [])[0];
if (!SHARED) throw new Error('mbuShared not found in dev/ui/ui-components.mjs');
// with the dock (#847), which mbRestackCorner calls: the icon, mbuDock and mbuDockItem come along
// mbRestackCorner batches a frame's restacks into mbRestackCornerNow, which comes along too
const RESTACK = (UI_JS.match(/var MBU_DOCK_ICON[\s\S]*?\nfunction mbRestackCorner\(corner\) \{[\s\S]*?\n\}\nfunction mbRestackCornerNow\(corner\) \{[\s\S]*?\n\}\n/) || [])[0];
if (!RESTACK) throw new Error('mbRestackCorner not found in dev/ui/ui-components.mjs');
// Themes (#879): every themes/<name>.<dark|light>.css, named by its "Theme:" line
const THEMES_DIR = resolve(dirname(fileURLToPath(import.meta.url)), 'themes');
const THEMES = { dark: {}, light: {} };
for (const file of readdirSync(THEMES_DIR).sort()) {
  const m = file.match(/\.(dark|light)\.css$/);
  if (!m) continue;
  const css = readFileSync(resolve(THEMES_DIR, file), 'utf8').replace(/\r\n/g, '\n');
  const name = (css.match(/Theme:\s*(.+)/) || [])[1];
  if (!name) throw new Error(`${file}: no "Theme: <name>" line`);
  THEMES[m[1]][name.trim()] = css;
}
if (!THEMES.dark.Default || !THEMES.light.Default) throw new Error('themes/ needs a Default for dark and for light');
const themeRuntime = readFileSync(resolve(THEMES_DIR, 'runtime.js'), 'utf8').replace(/\r\n/g, '\n')
  .replace('__ST_THEMES__', () => JSON.stringify(THEMES));

// The window is built from the shared UI and token blocks the bundle already writes once (share.mjs): their
// factories are function declarations, hoisted, so the window can call them whenever it first opens.
const factoryWith = name => {
  const fac = shared.factories.find(x => x.own.includes(name));
  if (!fac) throw new Error(`no shared block defines ${name} (settings window, #851)`);
  if (fac.params.length !== 1) throw new Error(`${fac.fname} takes more than GM_info (settings window, #851)`);
  return fac.fname;
};
const UI_FACTORY = factoryWith('mbuCfgHeader'), TOKENS_FACTORY = factoryWith('MBU_TOKENS');
const SETTINGS = readFileSync(resolve(HERE, 'settings.js'), 'utf8').replace(/\r\n/g, '\n');
const STORAGE = readFileSync(resolve(HERE, 'storage.js'), 'utf8').replace(/\r\n/g, '\n');   // storage tab
const PALETTE = readFileSync(resolve(HERE, 'palette.js'), 'utf8').replace(/\r\n/g, '\n');   // #890
const CSP_STYLES = readFileSync(resolve(HERE, 'csp-styles.js'), 'utf8').replace(/\r\n/g, '\n');   // #977
const NEWS = readFileSync(resolve(HERE, 'news.js'), 'utf8').replace(/\r\n/g, '\n');   // #896
const GATELOG = readFileSync(resolve(HERE, 'gatelog.js'), 'utf8').replace(/\r\n/g, '\n');   // gate log
const SYNC_DATA = ['sync-data.js', 'sync-policy.js', 'sync-storage.js'].map(f => readFileSync(resolve(HERE, f), 'utf8').replace(/\r\n/g, '\n')).join('\n');
const SYNC = ['providers.js', 'sync.js', 'sync-google.js', 'sync-webdav.js'].map(f => readFileSync(resolve(HERE, f), 'utf8').replace(/\r\n/g, '\n')).join('\n');
const toggles = `var __stPlayerOnly = location.pathname === '/' && new URLSearchParams(location.search).get('eh-player-window') === '1';
var __stSyncCallbackOnly = location.origin === 'https://musicbrainz.org' && location.pathname === '/' && /[?&]st-(?:dropbox|google)=callback(?:&|$)/.test(location.search);
${SYNC_DATA}
stSyncStorageInit();
${themeRuntime}
var __stDefOff = ${JSON.stringify(DEFAULT_OFF)};
function __stList(k) { try { var v = GM_getValue(k, []); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function __stReadOff() { var on = __stList(${JSON.stringify(ON_KEY)}); return __stList(${JSON.stringify(OFF_KEY)}).concat(__stDefOff.filter(function (n) { return on.indexOf(n) < 0; })); }
var __stOff = __stReadOff();
var __stStarters = {};   // #851: per member folder, how String Theory's settings start it only to open its settings
(function () {
  try { if (window.top !== window.self) return; } catch (e) { return; }
  if (__stPlayerOnly) return;
  var stMembers = ${JSON.stringify(parts.map(p => [p.n, metaVal(p.meta, 'name') || p.n, verOf(p.meta), metaVal(p.meta, 'icon')]))};
  var ST_VERSION = ${JSON.stringify(version)}, ST_BRANCH = ${JSON.stringify(BRANCH)}, ST_ICON = ${JSON.stringify(ICON)}, ST_HOME = ${JSON.stringify(HOMEPAGE)};
  var ST_ON_MB = /(^|[.])musicbrainz[.]org$/.test(location.hostname);
  // on MusicBrainz String Theory's icon is the dock (mbuDock), Event Horizon or not; the mark goes up
  // before any member stacks its launcher
  if (ST_ON_MB) try { document.documentElement.setAttribute('data-mbu-st', ST_VERSION); } catch (e) {}
  ${SHARED.replace(/\n/g, '\n  ').trimEnd()}
  ${RESTACK.replace(/\n/g, '\n  ').trimEnd()}
  function stFlip(key) {
    var k = __stDefOff.indexOf(key) < 0 ? ${JSON.stringify(OFF_KEY)} : ${JSON.stringify(ON_KEY)};
    var list = __stList(k);
    var i = list.indexOf(key);
    if (i < 0) list.push(key); else list.splice(i, 1);
    GM_setValue(k, list);
  }
  var stUIBlock = null, stTokensBlock = null;
  function stUI() { return stUIBlock || (stUIBlock = ${UI_FACTORY}(typeof GM_info !== 'undefined' ? GM_info : undefined)); }
  function stTokens() { return stTokensBlock || (stTokensBlock = ${TOKENS_FACTORY}(typeof GM_info !== 'undefined' ? GM_info : undefined)); }
  ${SYNC.replace(/\n/g, '\n  ').replace(/^[ \t]+$/gm, '').trimEnd()}
  if (__stSyncCallbackOnly) { stSyncCallback(); return; }
  ${SETTINGS.replace(/\n/g, '\n  ').trimEnd()}
  ${STORAGE.replace(/\n/g, '\n  ').trimEnd()}
  ${PALETTE.replace(/\n/g, '\n  ').trimEnd()}
  ${NEWS.replace(/\n/g, '\n  ').trimEnd()}
  ${GATELOG.replace(/\n/g, '\n  ').trimEnd()}
  stPalListen();
  stGateReopen();
  var open = function () { try { stSettings(); } catch (e) { try { console.error('[String Theory] settings failed:', e); } catch (x) {} } };
  document.addEventListener('mbu-st-settings', open);
  var palette = function () { try { stPalette(); } catch (e) { try { console.error('[String Theory] command palette failed:', e); } catch (x) {} } };
  document.addEventListener('mbu-st-palette', palette);
  // another script's way to the theme chooser, as Event Horizon's Effects tab has
  document.addEventListener('mbu-st-themes', function () { setTimeout(function () { try { stThemeChooser(); } catch (e) { try { console.error('[String Theory] theme chooser failed:', e); } catch (x) {} } }, 0); });
  // String Theory's icon shows even on a page none of its scripts puts a launcher on
  if (ST_ON_MB) {
    stSyncListenAuth();
    try { stSyncSchedule(); } catch (e) {}
    try { stNewsStart(); } catch (e) {}
    try { stAuStart(); } catch (e) {}
    try { stGateDockIcon(); } catch (e) {}
    var first = function () { try { mbRestackCorner('br'); } catch (e) {} };
    if (document.readyState !== 'loading') first(); else document.addEventListener('DOMContentLoaded', first, { once: true });
  }
})();
try { if (__stOff.length) console.log('String Theory: turned off in its settings — ' + __stOff.join(', ')); } catch (e) {}
var __stInFrame = (function () { try { return window.top !== window.self; } catch (e) { return true; } })();
// Event Horizon's frame (its relationship editor, an iframe marked data-eh-embed) stands in for the tab's own page,
// so a member with @noframes (Group Therapy, Fuzzy Logic, …) still starts in it, as it would on that page loaded whole
var __stEhFrame = (function () { try { return __stInFrame && !!window.frameElement && window.frameElement.hasAttribute('data-eh-embed'); } catch (e) { return false; } })();
// in that frame the palette's keys (Ctrl+K, a command's own hotkey) go to the page outside, where String Theory runs:
// otherwise a click in the editor leaves Ctrl+K to the browser (its address bar)
if (__stEhFrame) window.addEventListener('keydown', function (e) {
  if (!(e.ctrlKey || e.altKey || e.metaKey) || /^(Control|Alt|Shift|Meta)$/.test(e.key)) return;
  try {
    var up = window.parent, k = new up.KeyboardEvent('keydown', { key: e.key, code: e.code, ctrlKey: e.ctrlKey, altKey: e.altKey, shiftKey: e.shiftKey, metaKey: e.metaKey, repeat: e.repeat, bubbles: true, cancelable: true });
    up.dispatchEvent(k);
    if (k.defaultPrevented) { e.preventDefault(); e.stopPropagation(); }
  } catch (x) { /* the page outside is gone */ }
}, true);
var __stSkipped = [];
var __stRunsHere = ${runsHere.toString()};
function __stRuns(name, rules) {
  if (__stSyncCallbackOnly) return false;
  var yes; try { yes = __stRunsHere(rules, location.href, __stInFrame && !__stEhFrame); } catch (e) { yes = true; }
  if (!yes) __stSkipped.push(name);
  return yes;
}
// A page Event Horizon shows inside the tab (#847), named on <html data-mbu-page>, can be one a member is for while
// the page the tab loaded wasn't, and a manager starts a script only on the page it loads. A member that follows Event
// Horizon's page (FOLLOWS_EH) starts there, once, the first time it shows such a page.
var __stWaiting = [];
function __stLater(name, rules, go) {
  if (__stSyncCallbackOnly) return;
  if (__stInFrame) return;
  __stWaiting.push({ name: name, rules: rules, go: go });
  if (__stWaiting.length > 1) return;
  var check = function () {
    var page = document.documentElement.getAttribute('data-mbu-page');
    if (!page) return;
    __stWaiting = __stWaiting.filter(function (m) {
      var yes; try { yes = __stRunsHere(m.rules, location.origin + page, false); } catch (e) { yes = false; }
      if (!yes) return true;
      try { console.debug('String Theory: ' + m.name + ' starts on ' + page + ', shown by Event Horizon'); } catch (e) {}
      m.go();
      return false;
    });
  };
  try { new MutationObserver(check).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mbu-page'] }); } catch (e) {}
  setTimeout(check, 0);
}`;
const skippedLog = `try { if (__stSkipped.length) console.debug('String Theory: not for this page (their own @match' + (__stInFrame ? ' or @noframes' : '') + ') — ' + __stSkipped.join(', ')); } catch (e) {}`;
writeFileSync(OUT, `${metaBlock}\n\n${banner}\n${startupLog}\n\n${CSP_STYLES}\n${toggles}\n\n${sharedCode}\n\n${bodies}\n\n${skippedLog}\n`);
console.log(`✓ ${NAME} v${version} → ${OUT}`);
const sizeAfter = parts.reduce((s, p) => s + Buffer.byteLength(p.body), 0) + Buffer.byteLength(sharedCode);
console.log(`  shared blocks: ${shared.factories.length} written once, ${(Math.max(0, sizeBefore - sizeAfter) / 1024).toFixed(0)} KB saved (#786)`);
console.log(`  ${MEMBERS.length} scripts (newest constituent v${newestMember}) · ${out.filter(([k]) => k === 'match').length} @match · ${out.filter(([k]) => k === 'grant').length} @grant · ${out.filter(([k]) => k === 'connect').length} @connect`);

// ── unified documentation (#403) ──────────────────────────────────────────────
// Concatenate every member's README into one DOCS.md, stamped with the build date.
// Each member README is written relative to ITS OWN folder, so links/images are
// re-pointed to `../<member>/…` to resolve from the string_theory folder, and its
// headings are demoted one level so the merged doc has a single H1 and each member
// is an H2. Code fences are left untouched (no heading/link rewriting inside them).
const DOCS_OUT = resolve(HERE, 'DOCS.md');
const buildDate = `${_n.getFullYear()}-${_p(_n.getMonth() + 1)}-${_p(_n.getDate())} ${_p(_n.getHours())}:${_p(_n.getMinutes())}`;
const stripImg    = s => s.replace(/<img[^>]*>/gi, '').replace(/\s{2,}/g, ' ').trim();
// GitHub's heading→anchor slug, and its collision suffixing (the 2nd "Features" → features-1, 3rd → features-2).
const ghSlug      = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s/g, '-');   // \s (not \s+): GitHub does NOT collapse the gap a removed "&" / "/" leaves ("A & B" → a--b)
const makeSlugger = () => { const seen = new Map(); return t => { const b = ghSlug(t); const k = seen.get(b) || 0; seen.set(b, k + 1); return k ? `${b}-${k}` : b; }; };
// Apply fn to everything OUTSIDE fenced code blocks. Only a fence at line start (≤3-space
// indent) opens a block — an inline `` ``` `` in prose (e.g. Apollo's "fenced ``` ↔ code") is
// NOT a fence, so it can't mis-pair with a real block and swallow content.
function outsideCode(md, fn) {
  const FENCE = /^[ \t]{0,3}(```+|~~~+)[^\n]*\n[\s\S]*?^[ \t]{0,3}\1[^\n]*$/gm;
  let out = '', last = 0, m;
  while ((m = FENCE.exec(md)) !== null) {
    out += fn(md.slice(last, m.index)) + m[0];   // non-code, then the fenced block verbatim
    last = FENCE.lastIndex;
  }
  return out + fn(md.slice(last));
}
const demote      = md => md.replace(/^(#{1,6})(\s)/gm, (_m, h, s) => (h.length < 6 ? '#' + h : h) + s);
const fixPath     = (p, member) => /^(https?:|mailto:|#|\/|\.\.\/)/i.test(p) ? p : `../${member}/${p.replace(/^\.\//, '')}`;
const remapAnchor = (a, map) => (map[a] != null ? map[a] : a);   // in-member slug → doc-wide slug
function rewriteLinks(md, member, map) {
  return md
    .replace(/\]\((#[^)\s]+)(\s+[^)]*)?\)/g, (_m, a, t) => `](#${remapAnchor(a.slice(1), map)}${t || ''})`)   // ](#anchor) → doc-wide
    .replace(/\]\(([^)\s]+)(\s+[^)]*)?\)/g, (_m, p, t) => `](${fixPath(p, member)}${t || ''})`)                // ](path) → ../member/
    .replace(/\b(src|href)=("|')([^"']+)\2/gi, (_m, a, q, p) => `${a}=${q}${fixPath(p, member)}${q}`);          // html src/href
}
// Reference-style links (`[text][label]`, `[label]`, defined by `[label]: url`) have DOCUMENT-GLOBAL
// labels, so two members both defining `[Features]:` collide. Resolve each member's reference links to
// INLINE links from that member's own definitions (anchors remapped), then drop the definitions — so no
// reference labels survive to collide. Handles full [text][label], collapsed [text][], and shortcut [label].
function inlineRefs(md, member, map) {
  const defs = {};
  md = md.replace(/^[ \t]*\[([^\]]+)\]:[ \t]*(\S+)(?:[ \t]+.*)?$/gm, (_m, label, target) => {
    defs[label.trim().toLowerCase()] = target.startsWith('#') ? `#${remapAnchor(target.slice(1), map)}` : fixPath(target, member);
    return '';   // drop the definition line
  });
  const ref = (text, label) => { const d = defs[(label || text).trim().toLowerCase()]; return d != null ? `[${text}](${d})` : null; };
  return outsideCode(md, seg => seg
    .replace(/\[([^\]]+)\]\[([^\]]*)\]/g, (m, text, label) => ref(text, label) ?? m)           // [text][label] / [text][]
    .replace(/(!?)\[([^\]]+)\](?![([:])/g, (m, bang, text) => (bang ? m : (ref(text, text) ?? m))));   // shortcut [label]
}

// One document-wide slugger, fed headings in render order so collision suffixes match GitHub's.
const gslug = makeSlugger();
gslug('String Theory — Unified Documentation');   // reserve the doc's own H1
gslug('Table of contents');
const sections = [];
for (const n of MEMBERS) {
  let md;
  try { md = readFileSync(resolve(ROOT, `userscripts/${n}/README.md`), 'utf8').replace(/\r\n/g, '\n'); }
  catch (e) { console.warn(`  ⚠ no README for "${n}" — skipped in DOCS.md`); continue; }
  md = md.replace(/\r\n/g, '\n');
  const heads = [...md.matchAll(/^#{1,6}\s+(.+?)\s*$/gm)].map(m => m[1]);
  const title = stripImg(heads[0] || n) || n;
  // map each in-member heading slug → its doc-wide slug (same heading order → 1:1 with the doc slugger)
  const localSlug = makeSlugger();
  const map = {};
  heads.forEach((h, i) => { map[localSlug(h)] = i === 0 ? gslug(title) : gslug(h); });   // H1 → the H2 title we emit
  md = md.replace(/^#\s+.+\n?/m, '');                       // drop the member's own H1
  md = inlineRefs(md, n, map);                              // ref-links → inline (whole-body: defs live at the bottom)
  const body = outsideCode(md, seg => rewriteLinks(demote(seg), n, map)).trim();
  sections.push({ title, slug: map[ghSlug(heads[0])], body });
}
const README_URL = 'https://github.com/majkinetor/musicbrainz-userscripts/blob/main/userscripts/string_theory/README.md';
const toc = sections.map((s, i) => `${i + 1}. [${s.title}](#${s.slug})`).join('\n');
const docHead =
`# String Theory — Unified Documentation

*Built ${buildDate} · [String Theory README ↗](${README_URL})*

## Table of contents

${toc}`;
const docBody = sections.map(s => `## ${s.title}\n\n${s.body}`).join('\n\n---\n\n');
const docFoot = `\n\n---\n\n*[String Theory](${README_URL}) — by majkinetor*\n`;
writeFileSync(DOCS_OUT, `${docHead}\n\n---\n\n${docBody}\n${docFoot}`);
console.log(`  docs → ${DOCS_OUT} (${sections.length} READMEs, built ${buildDate})`);
