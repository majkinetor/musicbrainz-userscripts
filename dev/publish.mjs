#!/usr/bin/env node
/*
 * Repo-wide publish for mb-userscripts.
 *
 *   node dev/publish.mjs            # DRY RUN — compute + print the plan, write/push nothing
 *   node dev/publish.mjs --yes      # execute: write changelogs, commit, merge main→stable, push, release, label
 *   node dev/publish.mjs --silent [--yes]   # only main→stable: installs update; no changelog, release or labels
 *
 * Normally run by the "release" workflow (Actions → release → Run workflow, #646), which
 * offers the same three: a dry run, a release, a silent release.
 *
 * What it does
 *   1. Collect CLOSED issues that are not yet `released`, carry an `area | <script>` label and a
 *      `bug` or `enhancement` label, and are NOT `skip changelog` / `wontfix`. Issues labelled
 *      `general` (cross-script work, tooling, tests, docs: no single script) are collected too,
 *      with or without bug/enhancement.
 *   2. Group them by script (area label → directory); enhancement → Features, bug → Fixes.
 *      `general` issues form their own group, listed FIRST: in the release notes, and in String
 *      Theory's changelog (the master one); anything neither bug nor enhancement is under Changes.
 *   3. Find which scripts' .user.js changed since the last GitHub release — those get a stable link in the release.
 *   4. Prepend a dated section to each affected script's CHANGELOG.md.
 *   5. (--yes) commit the changelogs on main, merge main→stable, push both.
 *   6. (--yes) create ONE dated GitHub Release whose body lists every changed script as a stable
 *      raw link pinned to the merge commit, with that script's changelog entries; then label every
 *      included issue `released`.
 *
 * A silent release moves `stable` to `main` and nothing else: userscript managers update, and
 * the issues stay unlabelled, so the next full release lists them. Which scripts changed is
 * measured from the last GitHub release (not from `stable`), so what a silent release shipped
 * still gets its install link and changelog entry then.
 *
 * Releases are date-based (tag = YYYY.M.D) because each script keeps its own @version.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = 'majkinetor/musicbrainz-userscripts';
// Deprecated scripts: still in the repo, but a change to them is no news, so they get no changelog
// entry and no release section (Scribe lives on as Apollo's tool).
const RETIRED = new Set(['scribe']);
const YES = process.argv.includes('--yes');
const SILENT = process.argv.includes('--silent');
const CI = !!process.env.CI;   // in the release workflow the PDF manual is required, not best-effort
const raw = (sha, path) => `https://raw.githubusercontent.com/${REPO}/${sha}/${path}`;
const issueUrl = n => `https://github.com/${REPO}/issues/${n}`;
const tagUrl = t => `https://github.com/${REPO}/releases/tag/${t}`;
// The unified bundle: always rebuilt at release (so it's never stale vs its members), always shown
// with an install link, and listed on top of the release notes.
const BUNDLE = 'string_theory';
const hasBundle = existsSync(resolve(ROOT, `userscripts/${BUNDLE}/build.mjs`));

function run(cmd, args, opts = {}) { return execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, ...opts }).trim(); }
const git = (...a) => run('git', a);
const gh = (...a) => run('gh', a);
function tryRun(fn) { try { return fn(); } catch (e) { return null; } }
// the GitHub remote: `github` in the maintainer's clone, `origin` in a workflow's checkout
const REMOTE = (tryRun(() => git('remote')) || '').split(/\r?\n/).includes('github') ? 'github' : 'origin';

// area label → script directory (e.g. "area | apollo editor" → "apollo_editor")
const AREA_RE = /^area \| (.+)$/;
const dirFromArea = name => name.match(AREA_RE)[1].trim().toLowerCase().replace(/\s+/g, '_');
const GENERAL = 'general';   // cross-script / non-functional work: its own section, listed first
function userJsPath(dir) {
  for (const p of [`userscripts/${dir}/${dir}.user.js`, `userscripts/${dir}/dist/${dir}.user.js`]) if (existsSync(resolve(ROOT, p))) return p;
  return null;
}
function scriptDisplayName(path) { const m = path && readFileSync(resolve(ROOT, path), 'utf8').match(/@name\s+(.+)/); return m ? m[1].trim() : path; }

function todayTag() {
  const d = new Date();
  const two = n => String(n).padStart(2, '0');
  let base = `${d.getFullYear()}.${two(d.getMonth() + 1)}.${two(d.getDate())}`, tag = base, n = 1;
  while (tryRun(() => gh('release', 'view', tag, '--repo', REPO))) { n++; tag = `${base}.${n}`; }   // avoid collision on same-day re-publish
  return tag;
}

// An issue that shipped, was REOPENED because the fix was incomplete, and then
// fixed and closed again keeps its `released` label from the first time — so it
// silently never appears in a changelog again. That is not hypothetical: #530
// and #531 were released on 2026.8.22, reopened the same day, fixed again, and
// their second round shipped in 2026.8.23 under "Small improvements".
//
// Anything re-closed AFTER the last release is unreleased work, whatever its
// label says. Compares against the previous release's timestamp, so a normal
// already-released issue (closed long before it) still stays out.
function lastReleaseTime() {
  try {
    const rel = JSON.parse(gh('release', 'list', '--repo', REPO, '--limit', '1', '--json', 'createdAt,tagName'));
    return rel.length ? { at: Date.parse(rel[0].createdAt), tag: rel[0].tagName } : null;
  } catch (e) { return null; }
}

function collectIssues() {
  const all = JSON.parse(gh('issue', 'list', '--repo', REPO, '--state', 'closed', '--limit', '1000', '--json', 'number,title,labels,stateReason,closedAt'));
  const prev = lastReleaseTime();
  const groups = {};   // dir → { name, path, features:[], fixes:[] }
  const general = { features: [], fixes: [], changes: [] };
  const included = [];
  for (const i of all) {
    // "@match" in a title would mention (and list as a release contributor) the GitHub user "match"
    i.title = i.title.replace(/(^|[^`\w])@([\w-]+)/g, '$1`@$2`');
    const names = i.labels.map(l => l.name);
    if (i.stateReason === 'NOT_PLANNED') continue;   // "Closed as not planned" → out of the changelog, same as the wontfix label
    if (['skip changelog', 'wontfix'].some(x => names.includes(x))) continue;
    if (names.includes('released')) {
      // …unless it was re-closed after the last release: reopened-and-fixed-again.
      const reFixed = prev && i.closedAt && Date.parse(i.closedAt) > prev.at;
      if (!reFixed) continue;
      console.log(`    (re-including #${i.number} — labelled released, but closed again after ${prev.tag})`);
    }
    const areas = names.filter(n => AREA_RE.test(n)), isGeneral = names.includes(GENERAL);
    if (!areas.length && !isGeneral) continue;   // an issue can span several scripts
    const kind = names.includes('enhancement') ? 'features' : names.includes('bug') ? 'fixes' : null;
    if (isGeneral) general[kind || 'changes'].push(i);
    if (!kind) { if (isGeneral) included.push(i.number); continue; }
    for (const area of areas) {   // add it to EACH script's changelog (cross-cutting work, e.g. a shared Qobuz API)
      const dir = dirFromArea(area), path = userJsPath(dir);
      (groups[dir] ||= { dir, name: scriptDisplayName(path), path, features: [], fixes: [] })[kind].push(i);
    }
    included.push(i.number);
  }
  return { groups, general, included };
}
const generalCount = g => g.features.length + g.fixes.length + g.changes.length;
// the General section's lists, each under a heading of `level` hashes
function generalLines(general, level, bullet) {
  const h = '#'.repeat(level), out = [];
  for (const [key, title] of [['features', 'Features'], ['fixes', 'Fixes'], ['changes', 'Changes']]) {
    if (!general[key].length) continue;
    out.push(`${h} ${title}`, '', ...general[key].map(i => `${bullet} ${i.title} ([#${i.number}](${issueUrl(i.number)}))`), '');
  }
  return out;
}

// since the last GitHub release's tag, or `stable` when there is none (or its tag isn't fetched)
function changedScripts() {
  const prev = lastReleaseTime();
  const base = changedScripts.base = prev && tryRun(() => git('rev-parse', '--verify', '--quiet', `refs/tags/${prev.tag}`)) ? prev.tag : 'stable';
  const files = tryRun(() => git('diff', '--name-only', `${base}...main`)) || '';
  const dirs = new Set();
  for (const f of files.split('\n')) { const m = f.match(/^userscripts\/([^/]+)\/.*\.user\.js$/); if (m && !RETIRED.has(m[1]) && existsSync(resolve(ROOT, `userscripts/${m[1]}`))) dirs.add(m[1]); }   // a removed or retired script has nothing to release
  return dirs;
}

function changelogSection(group, tag, updatedMembers, general) {
  const list = arr => arr.map(i => `1. ${i.title} ([#${i.number}](${issueUrl(i.number)}))`).join('\n');
  let s = `## [${tag}](${tagUrl(tag)})\n`;
  // the bundle's changelog is the master one: the general work opens it
  if (group.bundle && general && generalCount(general)) s += `\n### General\n\n` + generalLines(general, 4, '1.').join('\n');
  if (group.features.length) s += `\n### Features\n\n${list(group.features)}\n`;
  if (group.fixes.length) s += `\n### Fixes\n\n${list(group.fixes)}\n`;
  // the bundle is the MASTER changelog: aggregate every updated member's changes, each section's heading
  // linking to that script's own changelog
  if (group.bundle && updatedMembers && updatedMembers.length) {
    for (const m of updatedMembers) {
      const g = m.group, features = g ? g.features : [], fixes = g ? g.fixes : [];
      s += `\n### [${m.name}](../${m.dir}/README.md)\n`;
      if (features.length) s += `\n#### Features\n\n${list(features)}\n`;
      if (fixes.length) s += `\n#### Fixes\n\n${list(fixes)}\n`;
      if (!features.length && !fixes.length) s += `\n1. Small improvements\n`;
    }
  } else if (!group.features.length && !group.fixes.length)
    s += group.bundle ? `\n- Rebuilt with the latest of every bundled script\n` : `\n- Small improvements\n`;   // changed, but no tracked issues
  return s;
}
function updateChangelog(group, tag, updatedMembers, general) {
  const file = resolve(ROOT, `userscripts/${group.dir}/CHANGELOG.md`);
  const section = changelogSection(group, tag, updatedMembers, general);
  const title = `# ${group.name} Changelog`;
  let content;
  if (existsSync(file)) {
    const cur = readFileSync(file, 'utf8');
    const nl = cur.indexOf('\n');
    content = cur.slice(0, nl + 1) + '\n' + section + cur.slice(nl + 1).replace(/^\n+/, '\n');
  } else {
    content = `${title}\n\n${section}`;
  }
  return { file, content };
}

function releaseBody(groups, changed, tag, sha, general) {
  const lines = [];   // no leading "# <tag>" — GitHub already shows the release title
  if (general && generalCount(general)) lines.push('## General', '', ...generalLines(general, 3, '-'));   // first, above every script
  const dirs = [...new Set([...changed, ...Object.keys(groups)])]
    .sort((a, b) => a === BUNDLE ? -1 : b === BUNDLE ? 1 : a.localeCompare(b));   // bundle on top
  for (const dir of dirs) {
    const g = groups[dir]; const path = (g && g.path) || userJsPath(dir);
    const name = (g && g.name) || (path && scriptDisplayName(path)) || dir;
    // the heading links to the script's README as of this release
    const readme = `userscripts/${dir}/README.md`;
    lines.push(existsSync(resolve(ROOT, readme)) ? `## [${name}](https://github.com/${REPO}/blob/${tag}/${readme})` : `## ${name}`, '');
    // only scripts whose code changed get install links — both the pinned link
    // (frozen to this release's commit) and the non-pinned one (tracks `stable`,
    // so the script manager auto-updates to future releases).
    if (changed.has(dir) && path) lines.push(`[Install — pinned to this release](${raw(sha, path)}) | [Install — latest (auto-updates)](${raw('stable', path)})`, '');
    if (g && g.features.length) { lines.push('### Features', ''); g.features.forEach(i => lines.push(`- ${i.title} ([#${i.number}](${issueUrl(i.number)}))`)); lines.push(''); }
    if (g && g.fixes.length) { lines.push('### Fixes', ''); g.fixes.forEach(i => lines.push(`- ${i.title} ([#${i.number}](${issueUrl(i.number)}))`)); lines.push(''); }
    if (g && !g.features.length && !g.fixes.length) { lines.push(g.bundle ? '- Rebuilt with the latest of every bundled script' : '- Small improvements', ''); }   // changed, but no tracked issues
  }
  return lines.join('\n');
}

// A silent release: `stable` moves to `main`, so installs update; nothing is written, released or labelled.
function silent() {
  tryRun(() => git('fetch', REMOTE, 'main', 'stable', '--tags', '--quiet'));
  const ahead = git('rev-list', '--count', `${REMOTE}/stable..${REMOTE}/main`);
  console.log(`
=== silent release ${YES ? '(EXECUTE)' : '(dry run — pass --yes to execute)'} ===`);
  console.log(`stable → main: ${ahead} commit(s); no changelog, no GitHub release, no labels`);
  if (ahead === '0') { console.log('Nothing to do: stable is already main.'); return; }
  if (!YES) return;
  if (git('rev-parse', '--abbrev-ref', 'HEAD') !== 'main') throw new Error('publish --silent --yes must be run on `main`');
  git('checkout', '-B', 'stable', `${REMOTE}/stable`);
  git('merge', '--ff-only', `${REMOTE}/main`);
  git('push', REMOTE, 'stable');
  const sha = git('rev-parse', 'HEAD');
  git('checkout', 'main');
  console.log(`
stable is now ${sha}`);
}

function main() {
  if (SILENT) return silent();
  // sanity
  tryRun(() => git('fetch', REMOTE, 'main', 'stable', '--tags', '--quiet'));
  const { groups, general, included } = collectIssues();
  const changed = changedScripts();
  // a changed script with no tracked issues still gets a changelog + release entry ("Small improvements")
  for (const dir of changed) { if (!groups[dir]) { const path = userJsPath(dir); groups[dir] = { dir, name: (path && scriptDisplayName(path)) || dir, path, features: [], fixes: [] }; } }
  const dirs = [...new Set([...Object.keys(groups), ...changed])];
  if (!dirs.length && !generalCount(general)) { console.log('Nothing to publish: no unreleased issues and no changed scripts.'); return; }
  // The bundle rides along on every release: it aggregates the others, so it's rebuilt and always gets
  // an install link. (Added after the "nothing to publish" guard so it never triggers a release alone.)
  if (hasBundle) {
    changed.add(BUNDLE);
    const path = userJsPath(BUNDLE);
    const own = groups[BUNDLE] || { features: [], fixes: [] };   // keep its own `area | string theory` issues
    groups[BUNDLE] = { dir: BUNDLE, name: scriptDisplayName(path), path, features: own.features, fixes: own.fixes, bundle: true };
  }
  // members that actually changed this release → the bundle's changelog links to each of their changelogs
  const bundleMembers = hasBundle ? readFileSync(resolve(ROOT, `userscripts/${BUNDLE}/members.txt`), 'utf8').split(/\r?\n/).map(l => l.replace(/#.*/, '').trim()).filter(Boolean) : [];
  const updatedMembers = [...changed].filter(d => d !== BUNDLE && bundleMembers.includes(d)).sort().map(dir => { const p = userJsPath(dir); return { dir, name: (p && scriptDisplayName(p)) || dir, group: groups[dir] }; });
  const tag = todayTag();

  console.log(`\n=== publish ${YES ? '(EXECUTE)' : '(dry run — pass --yes to execute)'} ===`);
  console.log(`Release tag: ${tag}`);
  console.log(`Changed scripts (since ${changedScripts.base}): ${[...changed].join(', ') || '(none)'}`);
  console.log(`Issues to include & mark released: ${included.length ? included.map(n => '#' + n).join(', ') : '(none)'}\n`);

  const edits = [];
  for (const dir of Object.keys(groups)) {
    const g = groups[dir];
    console.log(`--- ${g.name} (${dir})  +${g.features.length} features, +${g.fixes.length} fixes`);
    const { file, content } = updateChangelog(g, tag, updatedMembers, general);
    edits.push({ file, content });
    console.log(changelogSection(g, tag, updatedMembers, general).split('\n').map(l => '   ' + l).join('\n'));
  }
  // bump each linked (changed) script's @version to the release date — a script edited days before the
  // release would otherwise ship a stale-dated version that differs from the tag.
  for (const dir of changed) {
    if (dir === BUNDLE) continue;   // the bundle owns its own build-stamp @version (set by build.mjs)
    const path = userJsPath(dir); if (!path) continue;
    const file = resolve(ROOT, path), cur = readFileSync(file, 'utf8');
    const cm = cur.match(/@version\s+(\S+)/), curV = cm ? cm[1] : '?';
    if (curV === tag) continue;
    edits.push({ file, content: cur.replace(/(\/\/\s*@version\s+)\S+/, `$1${tag}`) });
    console.log(`--- bump ${dir} @version ${curV} → ${tag}`);
  }

  if (!YES) {
    console.log('\n(dry run) — would write the changelogs above, commit on main, merge main→stable,');
    console.log('           push both, create the dated release, and label the issues `released`.');
    console.log('\nRelease body preview:\n');
    console.log(releaseBody(groups, changed, tag, '<stable-sha>', general).split('\n').map(l => '   ' + l).join('\n'));
    return;
  }

  // EXECUTE
  if (git('rev-parse', '--abbrev-ref', 'HEAD') !== 'main') throw new Error('publish --yes must be run on `main`');
  if (git('status', '--porcelain', '--untracked-files=no')) throw new Error('working tree has uncommitted changes');
  for (const e of edits) writeFileSync(e.file, e.content);
  git('add', ...edits.map(e => e.file));
  // Rebuild the bundle from the just-written (version-bumped) members so the release ships a current
  // String Theory + unified docs, then stage them. (The pre-commit hook also rebuilds these — explicit here.)
  let pdf = null;
  if (hasBundle) {
    run('node', [`userscripts/${BUNDLE}/build.mjs`]);
    const stage = [`userscripts/${BUNDLE}/string_theory.user.js`, `userscripts/${BUNDLE}/DOCS.md`];
    // #403: regenerate the PDF manual too. Best-effort — it needs `marked` installed in that folder
    // and the repo root's Playwright Chromium. By hand a failure never blocks a release; in CI it does (#646).
    // It is attached to the GitHub Release below, not committed: twenty committed versions had
    // made up 291 MB of the repository, and PDFs barely compress against each other (#623).
    if (existsSync(resolve(ROOT, `userscripts/${BUNDLE}/build-pdf.mjs`))) {
      try { run('node', [`userscripts/${BUNDLE}/build-pdf.mjs`]); pdf = resolve(ROOT, `userscripts/${BUNDLE}/String_Theory.pdf`); console.log('  ✓ regenerated String_Theory.pdf'); }
      catch (e) {
        if (CI) throw new Error(`String_Theory.pdf failed to build — nothing was committed or pushed: ${String(e.message).split(/\r?\n/)[0]}`);   // #646: a release without its manual
        console.warn(`  ⚠ String_Theory.pdf skipped (${String(e.message).split('\n')[0]}); run \`pnpm --dir userscripts/${BUNDLE} install\` first to enable it`); }
    }
    git('add', ...stage.filter(f => existsSync(resolve(ROOT, f))));
  }
  git('commit', '-m', `changelog: release ${tag}`);
  git('push', REMOTE, 'main');
  git('checkout', '-B', 'stable', `${REMOTE}/stable`);
  git('merge', '--ff-only', 'main');
  const sha = git('rev-parse', 'HEAD');
  git('push', REMOTE, 'stable');
  git('checkout', 'main');

  const body = releaseBody(groups, changed, tag, sha, general);
  gh('release', 'create', tag, '--repo', REPO, '--title', tag, '--target', sha, '--notes', body);
  if (pdf && existsSync(pdf)) {
    try { gh('release', 'upload', tag, pdf, '--repo', REPO); console.log('  ✓ String_Theory.pdf attached to the release'); }
    catch (e) { console.warn(`  ⚠ String_Theory.pdf not attached (${String(e.message).split('\n')[0]}); upload it by hand: gh release upload ${tag} ${pdf}`); }
  }
  for (const n of included) gh('issue', 'edit', String(n), '--repo', REPO, '--add-label', 'released');
  console.log(`\nPublished ${tag}: ${tagUrl(tag)}`);
}

main();
