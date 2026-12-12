// Userscript-metadata block (`// ==UserScript== … // ==/UserScript==`) lives
// in `src/meta.txt`. `build.mjs` prepends it to the bundled output so
// VM/TM see the headers verbatim. This file is the entry module for esbuild.
//
// The entry is now small — every meaningful function moved to its own
// `src/<module>.js`. What's left:
//   - the cross-tab BroadcastChannel listener that runs on MB artist/label/place
//     pages opened by the "Create in MB" button (it signals success back to the
//     opener via `discogs-importer-artist` and closes itself);
//   - the release-page bootstrap that detects a Discogs link on the release and,
//     if present, mounts the UI bar via `insertDiscogsBar`.
//
// Side-effect imports (`./storage.js`, `./ui-bar.js`) trigger module init at
// load time — opening IndexedDB and running the localStorage-cleanup IIFE.

import { getSourceUrlsForRelease, logSourceProbe, lastLinks } from './api-mb.js';
import { log, setReviewContainer } from './log.js';
import { insertDiscogsBar, probeTitleRemixes, chUi, openChSettings } from './ui-bar.js';
import { MB, DISCOGS_CHANNEL }       from './constants.js';
import { mbnFetch, mbnReasons }      from '../../../dev/net/mb-gate.mjs';
// the Reason column of String Theory's network log: what each request is for
mbnReasons((u, m) => /token|oauth/i.test(u) ? 'token'
    : /\/ws\/2\/url/.test(u) ? 'link owner'
    : /add-alias|inc=aliases/.test(u) ? 'alias'
    : /\/ws\/2\/artist|\/ws\/js\/entity/.test(u) ? 'match artist'
    : /\/ws\/js\/type-info/.test(u) ? 'types'
    : /\/ws\/(2|js)\//.test(u) ? 'release'
    : /musicbrainz\.(org|eu)/.test(u) ? undefined : 'credits');
import { runTidalHarvestPage }   from './sources/tidal.js';
import { runMetalArchivesHarvestPage } from './sources/metal_archives.js';
import { runVgmdbHarvestPage } from './sources/vgmdb.js';
import                                './storage.js';   // opens IndexedDB on load
import { resolveAll, ARTIST_KIND }   from './preflight.js';
import { buildReleaseContext, releaseArtistMbids } from './match-context.js';
import { wantsAliasButton, submitAliasBackground, openAddAliasForm } from './alias-add.js';
import { pageWindow }                from './constants.js';
import { startMcAdapter }            from './mc-adapter.js';
import { showReviewTable }           from './review-table.js';

// Test hook (like Apollo's __apolloEditor): lets the verify scripts drive the matching
// pipeline on a real MB page without walking the whole import UI. Read-only by itself.
try { pageWindow.__creditHoarder = { resolveAll, ARTIST_KIND, buildReleaseContext, releaseArtistMbids, wantsAliasButton, submitAliasBackground, openAddAliasForm, showReviewTable, setReviewContainer }; } catch (e) {}

// ── tidal.com: credits-harvest companion (#193) ──────────────────────────────
// The script also @matches tidal.com album pages. When the MB side opened
// this tab (URL carries `#ch-req=`), harvest the rendered credits and post
// them back through GM storage, then close. A no-op on every other Tidal
// page — and everything below this block is MB-only.
if (/(^|\.)tidal\.com$/i.test(location.hostname)) {
    runTidalHarvestPage();
}
// ── metal-archives.com: same background-tab credits harvest (#453) ────────────
if (/(^|\.)metal-archives\.com$/i.test(location.hostname)) {
    runMetalArchivesHarvestPage();
}
// ── vgmdb.net: same background-tab credits harvest (#1090) ────────────────────
if (/(^|\.)vgmdb\.net$/i.test(location.hostname)) {
    runVgmdbHarvestPage();
}

// ── BroadcastChannel: cross-tab artist creation signalling ────────────────────
// `DISCOGS_CHANNEL` is created once in `constants.js` and imported here +
// in `review-table.js` so both sides share one channel instance. The bootstrap
// below is the LISTENER half — when this script runs on an MB
// artist/label/place page that was opened by the "Create in MB" button, it
// detects the successful creation (URL contains a MBID), posts the new entity
// back to the opener tab via the channel, then closes itself.

// ── Background create + auto-commit (#273) ───────────────────────────────────
// The review table's "+" chip, right-clicked, opens the MB create form in a
// BACKGROUND tab (GM_openInTab) with the postback identity in the URL hash
// (`#ch-autocommit=…`). Here on the create page we stash that identity as the
// pending marker (so the post-submit entity page closes + posts back, exactly
// like a foreground create) and click MB's "Enter edit" button. The form is
// already pre-filled from the query string, so submitting needs no input.
(function handleCreatePageAutoCommit() {
    const onCreate = /\/(artist|label|place)\/create\b/i.test(location.pathname);
    const onEdit   = /\/(artist|label|place)\/[a-f0-9-]{36}\/edit\b/i.test(location.pathname);
    if (!onCreate && !onEdit) return;
    const m = location.hash.match(/ch-autocommit(?:=([^&]+))?/);
    if (!m) return;
    if (onCreate) {
        // create: stash the postback identity so the post-submit entity page
        // posts the new MBID back (and closes), like a foreground create.
        let identity = '';
        try { identity = decodeURIComponent(m[1] || ''); } catch (e) { identity = m[1] || ''; }
        try { sessionStorage.setItem('discogs-importer-pending-artist', identity); } catch (e) {}
    } else {
        // edit (add link, #273): stash the close-after-edit marker so the
        // post-submit entity page posts `edit-committed` back + closes.
        try { sessionStorage.setItem('discogs-importer-close-after-edit', '1'); } catch (e) {}
    }

    // Click "Enter edit" — but ONLY once the seeded change has actually RENDERED.
    // The "Enter edit" button appears before MB's React external-links editor has
    // applied the seeded URL relation from the query string, so clicking too early
    // submits an EMPTY edit (no link added, no redirect → tab stays open). So we
    // first wait for the seeded URL to appear in the rendered form. Give up quietly
    // if it never does — the tab just stays open for the user.
    const et = (location.pathname.match(/\/(artist|label|place)\//) || [])[1] || 'artist';
    const seedUrl = new URLSearchParams(location.search).get(`edit-${et}.url.0.text`) || '';
    // host+path key (drop scheme / www / trailing slash) — matches MB's rendered href
    const seedKey = seedUrl ? seedUrl.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/+$/, '').toLowerCase() : '';
    let tries = 0;
    const submit = () => {
        const seedReady = !seedKey || document.body.innerHTML.toLowerCase().includes(seedKey);
        const btn = document.querySelector('button.submit.positive')
            || [...document.querySelectorAll('button[type="submit"]')].find(b => /enter edit/i.test(b.textContent || ''));
        if (seedReady && btn && !btn.disabled) { btn.click(); return; }
        if (tries++ < 100) setTimeout(submit, 200);   // ~20s grace (background tabs are slower)
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', submit);
    else submit();
})();

(function handleEntityPageIfNeeded() {
    // Match artist, label, or place pages with a MBID
    const entityMatch = location.href.match(
        /musicbrainz\.org\/(artist|label|place)\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})(?:[^/]|$)/i
    );
    if (!entityMatch) return;

    const entityType = entityMatch[1];
    const mbid       = entityMatch[2];

    // A tab opened just to ADD A URL LINK to an existing entity (the review
    // table's 🔗 "Add link" chip) closes itself once the edit submits and
    // redirects here. The marker is only seen on the clean entity page — the
    // `/<type>/<mbid>/edit` form page fails `entityMatch` above, so we never
    // close before the user submits. No postback needed: the opener re-checks
    // the link when it regains focus.
    try {
        if (sessionStorage.getItem('discogs-importer-close-after-edit')) {
            sessionStorage.removeItem('discogs-importer-close-after-edit');
            // #273: tell the opener the edit committed so a BACKGROUND add-link
            // (which never regains focus) can recheck the chip + close this GM
            // tab. A foreground add-link has no listener for this — it's a no-op
            // there, and the focus-return recheck handles it instead.
            try { DISCOGS_CHANNEL.postMessage({ type: 'edit-committed', id: mbid }); } catch (e) {}
            setTimeout(() => window.close(), 50);
            return;
        }
    } catch (e) {}

    // Check if we were opened by the importer
    const pendingKey = 'discogs-importer-pending-artist';
    const pending = sessionStorage.getItem(pendingKey);
    if (!pending) return;

    sessionStorage.removeItem(pendingKey);

    // Fetch entity name to send back, but cap the wait so a slow
    // `/ws/2/<type>/<mbid>` response doesn't keep the new-entity tab
    // open for many seconds (#97). If the fetch beats the timeout, we
    // get the real name + disambiguation; otherwise post with empty
    // strings — the opener tab can backfill via its own state once it
    // sees the `artist-created` message. Closing was previously gated
    // on the fetch promise + a flat 800ms delay; this raced to 10s+
    // whenever MB was slow (which #87 showed is more common than we
    // thought). New worst case: ~1.1s.
    const NAME_FETCH_TIMEOUT_MS = 1000;
    const CLOSE_DELAY_MS = 50; // tiny grace for BroadcastChannel delivery
    const ctrl  = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), NAME_FETCH_TIMEOUT_MS);
    mbnFetch(`${MB}/ws/2/${entityType}/${mbid}?fmt=json`, { signal: ctrl.signal }, { background: false })   // the shared gate (#633), ahead of queued work
        .then(r => r.json())
        .then(json => ({ name: json.name || '', disambiguation: json.disambiguation || '' }))
        .catch(() => ({ name: '', disambiguation: '' }))
        .then(({ name, disambiguation }) => {
            clearTimeout(timer);
            DISCOGS_CHANNEL.postMessage({
                type: 'artist-created',  // keep same message type for compatibility
                id: mbid,
                name,
                disambiguation,
                resourceUrl: pending,
            });
            setTimeout(() => window.close(), CLOSE_DELAY_MS);
        });
})();

// ── Release-page bootstrap ────────────────────────────────────────────────────
// Guarded by hostname — the tidal.com companion context has no jQuery and
// none of this applies there.
// #531 (majkinetor): "Still happens. It can appear after around 10s … I can't
// see the reason it waits." Nothing recorded WHEN each phase happened, so a
// slow mount was indistinguishable from a slow probe or a late start. Every
// phase is now stamped against script execution, and the log is mirrored to the
// console (see log.js), so the next occurrence says which part was slow without
// needing a repro.
const T0 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
const since = () => Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - T0);
// the release page itself: only the Mission Control adapter (#680), no UI
if (/musicbrainz\.org$/i.test(location.hostname)) startMcAdapter();

// #1200: on every MusicBrainz page the shared log and the settings window exist, so String Theory's
// Log: and Settings: commands (and the right-click in its script list) find Credit Hoarder anywhere
if (/musicbrainz\.org$/i.test(location.hostname)) {
    try { chUi(); } catch (e) { console.error('[credit_hoarder] UI setup failed', e); }
    document.addEventListener('mbu-open-settings', e => { if (e.detail === 'credit_hoarder' && !e.defaultPrevented) { e.preventDefault(); openChSettings(); } });
}

if (/musicbrainz\.org$/i.test(location.hostname)) (function () {
    const re = /musicbrainz\.org\/release\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})\/edit-relationships/i;
    const m = window.location.href.match(re);
    if (!m) return;
    log.info(`Boot: script running (document.readyState=${document.readyState}, ${Math.round(performance.now())}ms into the page)`);

    // ⚠ The probes start NOW, not after the DOM is ready. They are plain fetches
    // that need no DOM at all, and waiting for jQuery's ready meant the request
    // only left after MusicBrainz's own page finished booting — pure dead time
    // on a page that fires six /ws/js/type-info requests of its own.
    const tProbe = since();
    const sourceProbe = getSourceUrlsForRelease(m[1])
        .then(s => { log.info(`Boot: source probe done (+${since() - tProbe}ms)`); return { sources: s, failed: false }; })
        .catch(e => {
            log.error(`Sources: could not read this release's links from MusicBrainz — ${e.message}. `
                + 'Showing the toolbar anyway; reload to retry.');
            console.warn('[credit_hoarder] could not read release sources:', e);
            return { sources: {}, failed: true };
        });
    // ⚠ NOT awaited before mounting. This one reads the tracklist from the
    // PUBLIC ws/2 API — rate-limited and, per majkinetor's console export,
    // occasionally 12 seconds slow — and it only decides whether to offer the
    // "Titles" source. Holding the whole toolbar for it meant a release whose
    // Discogs link was known in 457ms showed nothing for 12.3s (#531).
    const remixProbe = probeTitleRemixes(m[1])
        .then(r => { log.info(`Boot: title-remix probe done (+${since() - tProbe}ms)`); return r; })
        .catch(e => { log.warn(`Titles: remix probe failed — ${e.message}`); return null; });

    // Native readiness, so this does not depend on the page's jQuery having
    // loaded and run its own ready queue first.
    const domReady = new Promise(resolve => {
        if (document.readyState === 'interactive' || document.readyState === 'complete') return resolve();
        document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
    }).then(() => log.info(`Boot: DOM ready (+${since()}ms)`));

    Promise.all([sourceProbe, domReady]).then(([probe]) => {
        // Mount on what we know now. If the release has no linked source, the
        // Titles probe is the only thing that could justify a toolbar, so that
        // is the one case worth waiting for.
        const known = !!(probe.sources.discogs || probe.sources.tidal || probe.sources.qobuz
            || probe.sources.deezer || probe.sources.mora || probe.sources.melon || probe.sources.allmusic || probe.sources.apple || probe.sources.metalArchives || probe.sources.vgmdb || probe.sources.ytmusic);
        if (known || probe.failed) {
            bootstrapBar(probe, null, m[1]);
            remixProbe.then(remix => {
                const n = remix?.count || 0;
                if (!n) return;
                const bar = document.querySelector('.discogs-bar');
                const outcome = bar?._addTitlesSource ? bar._addTitlesSource(n) : 'no bar';
                log.info(`Titles: ${n} remixer(s) derivable from the track titles — ${outcome} (+${since()}ms)`);
            });
            return;
        }
        log.info('Boot: no linked source — waiting for the title-remix probe before deciding whether to show anything');
        remixProbe.then(remix => bootstrapBar(probe, remix, m[1]));
    });
})();

function bootstrapBar(probe, remix, releaseMbid) {
    {
    // (Hover-highlight #63 and batch-remove #68 moved to the Group Therapy userscript — #338.)
    // One rel probe, every import source (#193): detect the linked providers
    // (Discogs / Tidal / Qobuz), and in parallel probe the track titles for any
    // derivable remixers (#271). The bar mounts only when there's something to
    // do — a linked provider OR at least one title-derived remixer — so CH stays
    // out of the way on releases it can't help with. The "Titles" source is then
    // offered only when that probe found remixes.
    // #531 ("Toolbar sometimes doesn't appear"): the probe's failure used to be
    // swallowed into `{}`, which is indistinguishable from "this release has no
    // linked sources" — and that branch returns without mounting anything. So a
    // single MusicBrainz hiccup made the toolbar vanish with no explanation, and
    // a refresh appeared to fix it. The lookup retries now; if it still fails we
    // mount ANYWAY rather than silently deciding there is nothing to do.
        const sources = probe.sources;
        const hasProvider = !!(sources.discogs || sources.tidal || sources.qobuz || sources.deezer || sources.mora || sources.melon || sources.allmusic || sources.apple || sources.metalArchives || sources.vgmdb || sources.ytmusic);
        const remixCount  = remix?.count || 0;
        if (!probe.failed) logSourceProbe(sources);
        log.info(`Toolbar: ${probe.failed ? 'source probe FAILED' : hasProvider ? 'linked source(s) found' : 'no linked sources'}`
            + `, ${remixCount} title-derived remixer(s) — ${(probe.failed || hasProvider || remixCount) ? 'mounting' : 'not mounting (nothing to import), the dock launcher counts 0'}`);
        if (!probe.failed && !hasProvider && remixCount === 0) { insertDiscogsBar(null, {}, { noSource: lastLinks() }); return; }   // MB says there is nothing to import
        insertDiscogsBar(sources.discogs, sources, { titlesRemixCount: remixCount, sourceProbeFailed: probe.failed });
        log.info(`Boot: toolbar mounted (+${since()}ms from script start)`);
        pressRequestedSource();
    }
}

// #680: Mission Control's Release credits card links here with #ch-import=<source> (a toolbar
// button's name, or All): press that button, so the pre-flight starts at once. The hash goes
// first, so a reload doesn't import again. Titles joins the toolbar late, hence the wait.
function pressRequestedSource() {
    const m = location.hash.match(/ch-import=([^&]+)/);
    if (!m) return;
    let name = m[1];
    try { name = decodeURIComponent(name); } catch (e) { /* as is */ }
    window.history.replaceState(null, '', location.pathname + location.search);
    let tries = 0;
    const press = () => {
        const b = [...document.querySelectorAll('.discogs-bar .discogs-src-ico')].find(x => x.dataset.src === name);
        if (b) { log.info(`Mission Control asked to import from ${name}`); b.click(); return; }
        if (tries++ < 50) { setTimeout(press, 200); return; }
        log.warn(`Mission Control asked to import from ${name}, but the toolbar has no such source`);
    };
    press();
}
