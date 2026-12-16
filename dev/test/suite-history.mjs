#!/usr/bin/env node
// Every nightly suite run, kept (#647): what passed, what failed and why. The suite skill's local
// full runs too (dev/test/suite-record.mjs), with "source": "local".
//
//   node dev/test/suite-history.mjs <results.json | folder> <history.json> [--badge suite.json] [--commit sha] [--run url] [--source nightly|local]
//
// <results.json> is Playwright's JSON report of the run (PW_JSON=<file> turns it on in
// playwright.config.mjs); a folder holds one report per script (suite-by-script.mjs's
// test-results/suite/), added up into one run. A missing or unreadable one is recorded as a run
// that produced no report. <history.json> gains the run, newest first, keyed by its UTC start time:
//
//   "2026-09-30 02:00:14": {
//     "source": "nightly", "passed": 320, "failed": 2, "blocked": 1, "skipped": 4, "color": "orange",
//     "duration": "2:04:31", "commit": "8136e0f", "run": "https://github.com/…/actions/runs/…",
//     "layout": "3x3", "causes": { "test": 1, "rate-limit": 1 },
//     "failures": [{ "name": "[isrc_scout] 640-ytmusic.spec.mjs › #640: …", "error": "Error: …", "cause": "test" }]
//   }
//
// Each failure's cause is the test itself, a rate limit or the network (failure-cause.mjs); "blocked"
// counts the failures the environment caused, and the badge says "blocked" for them, not "failed";
// --layout <runners>x<workers> records how the run was spread, so that rate limits can be
// compared across layouts (flaky-report.mjs --causes).
//
// --missing <1,3> names the runners that left no report (one that died setting up, before any
// spec ran): their specs are in no count, so the run is recorded as "incomplete" and red, and
// its low total isn't taken for specs that went away.
//
// --badge also writes the shields.io badge the README shows (the numbers of this run).
// dev/test/flaky-report.mjs reads the history back: which specs keep failing. The suite runs
// without retries, so a spec that fails now and then shows there, across runs.
import { readFileSync, writeFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { cause } from './failure-cause.mjs';

const [resultsFile, historyFile] = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && !(all[i - 1] || '').startsWith('--'));
const opt = name => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; };
if (!resultsFile || !historyFile) { console.error('usage: suite-history.mjs <results.json> <history.json> [--badge file] [--commit sha] [--run url]'); process.exit(2); }

// 7431000 ms → "2:03:51"
const hms = ms => { const t = Math.round(ms / 1000); return `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
const ansi = s => String(s || '').replace(/\u001b\[[0-9;]*m/g, '');
// an error in a line or four (message, expected, received): the message, without the stack or the code frame
const brief = err => {
  if (!err) return '';
  const lines = ansi(err.message || err.value || err).split('\n').map(l => l.trimEnd()).filter(l => l.trim());
  const keep = [];
  for (const l of lines) { if (/^\s+at |^\s*\d+ \||^\s*>?\s*\d+ \|/.test(l)) break; keep.push(l.trim()); if (keep.length === 4) break; }
  return keep.join(' · ').slice(0, 400);
};

// the run: counts from the report's stats, the failed tests from its suites
function summarise(report) {
  const failures = [];
  const walk = (suite, path) => {
    for (const s of suite.suites || []) walk(s, s.title ? [...path, s.title] : path);
    for (const spec of suite.specs || []) for (const t of spec.tests || []) {
      if (t.status !== 'unexpected') continue;
      const name = `[${t.projectName}] ${[...path, spec.title].join(' › ')}`.replace(/\\/g, '/');   // one name on every OS
      const results = t.results || [];
      const bad = results[results.length - 1];
      const error = brief(bad && (bad.error || (bad.errors || [])[0]));
      const full = bad ? (bad.errors || [bad.error]).filter(Boolean).map(e => ansi(e.message || e.value || '')).join('\n') : '';
      const why = cause(full, [...(t.annotations || []), ...((bad && bad.annotations) || [])]);
      failures.push({ name, ...(error ? { error } : {}), cause: why });
    }
  };
  for (const s of report.suites || []) walk(s, s.title ? [s.title] : []);
  const st = report.stats || {};
  return {
    start: st.startTime ? new Date(st.startTime) : new Date(),
    passed: st.expected || 0, failed: st.unexpected || 0, skipped: st.skipped || 0,
    ms: st.duration || null, failures,
  };
}

// one report, or a folder of them (one per script): their counts and durations added up, the earliest start
const reports = () => statSync(resultsFile).isDirectory()
  ? readdirSync(resultsFile).filter(f => f.endsWith('.json')).sort().map(f => JSON.parse(readFileSync(join(resultsFile, f), 'utf8')))
  : [JSON.parse(readFileSync(resultsFile, 'utf8'))];
let run;
try {
  const all = reports().map(summarise);
  if (!all.length) throw new Error('the folder has no report');
  run = all.reduce((a, r) => ({
    start: r.start < a.start ? r.start : a.start, passed: a.passed + r.passed, failed: a.failed + r.failed, skipped: a.skipped + r.skipped,
    ms: a.ms == null || r.ms == null ? null : a.ms + r.ms, failures: a.failures.concat(r.failures),
  }));
}
catch (e) { run = { start: new Date(), passed: 0, failed: 0, skipped: 0, ms: null, failures: [], error: `no report: ${String(e.message).split('\n')[0]}` }; }

// a failure the environment caused (a rate limit, the network) is "blocked", not "failed": the
// sandbox shedding load says nothing about the scripts (blocked.mjs)
const blocked = run.failures.filter(f => f.cause !== 'test').length, real = run.failed - blocked;
const missing = (opt('--missing') || '').split(',').map(s => s.trim()).filter(Boolean);
const color = run.error || missing.length ? 'red' : real > 5 ? 'red' : real ? 'orange' : blocked ? 'yellow' : 'brightgreen';
const key = run.start.toISOString().replace('T', ' ').slice(0, 19);
const entry = {
  ...(opt('--source') ? { source: opt('--source') } : {}),
  passed: run.passed, failed: run.failed, ...(blocked ? { blocked } : {}), skipped: run.skipped, color,
  ...(run.ms != null ? { duration: hms(run.ms) } : {}),   // how long the specs took, the run's setup aside
  ...(opt('--commit') ? { commit: opt('--commit').slice(0, 7) } : {}),
  ...(opt('--run') ? { run: opt('--run') } : {}),
  ...(opt('--layout') ? { layout: opt('--layout') } : {}),
  ...(run.failures.length ? { causes: run.failures.reduce((a, f) => ({ ...a, [f.cause]: (a[f.cause] || 0) + 1 }), {}) } : {}),
  ...(run.error ? { error: run.error } : {}),
  ...(missing.length ? { incomplete: `no report from runner ${missing.join(', ')}` } : {}),
  failures: run.failures,
};

let history = {};
if (existsSync(historyFile)) { try { history = JSON.parse(readFileSync(historyFile, 'utf8') || '{}'); } catch (e) { console.warn(`suite-history: ${historyFile} unreadable, starting over (${e.message})`); } }
// entries written before #647's duration field carry whole minutes: shown the same way;
// and the flaky fields went: the suite doesn't retry, so they were always empty
for (const e of Object.values(history)) if (e) {
  if (e.minutes != null && !e.duration) { e.duration = hms(e.minutes * 60000); delete e.minutes; }
  delete e.flaky; delete e.flakes;
}
history = { [key]: entry, ...Object.fromEntries(Object.entries(history).filter(([k]) => k !== key)) };   // newest first
writeFileSync(historyFile, JSON.stringify(history, null, 2) + '\n');

const msg = run.error ? 'no report' : [`${run.passed} passed`, real && `${real} failed`, blocked && `${blocked} blocked`, missing.length && 'incomplete'].filter(Boolean).join(', ');
if (opt('--badge')) writeFileSync(opt('--badge'), JSON.stringify({ schemaVersion: 1, label: 'suite', message: msg, color }) + '\n');
console.log(`suite-history: ${key} — ${msg} (${Object.keys(history).length} run(s) recorded)`);
for (const f of run.failures) console.log(`  ✗ [${f.cause}] ${f.name}${f.error ? '\n      ' + f.error : ''}`);
