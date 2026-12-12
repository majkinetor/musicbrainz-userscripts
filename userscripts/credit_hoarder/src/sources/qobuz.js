// Qobuz source — pure helpers (no GM, no engine imports).
//
// The public Qobuz album page (`https://www.qobuz.com/<store>/album/<slug>/<id>`)
// *server-renders* all per-track credits — one `<p class="track__info">` per
// track — so a plain unauthenticated GM_xmlhttpRequest from the MB page is
// enough; no companion tab, no token. Verified on album vft3hpnx5c3lc:
// 16/16 tracks parsed, matching the Tidal credits for the same release.
//
// Line format (segments joined with " - ", each segment "Name, Role[, Role…]"):
//   Copyright Control, MusicPublisher - Kwadwo Donkoh, Producer - Wulomei, MainArtist - Nii Tei Ashitey, Composer, Lyricist
//
// Unlike Tidal, Qobuz exposes *names only* — no artist ids/links — so
// resolution is name-based (MB search + the review table), the same path
// unlinked Discogs credits take.
//
// The Qobuz API (`album/get`) needs auth: it answers 401 with an app_id alone.
// So there are TWO fetch paths sharing the parser below: (1) the unauthenticated
// store-page scrape (default), and (2) #353 the authenticated album/get — when
// the user has signed in to Qobuz via Platform Check, its user_auth_token is
// shared through the mbtools:qobuz localStorage key and unlocks album/get, whose
// per-track `performers` string is the SAME roled format as track__info. The
// engine prefers the API when a token exists (reliable, geo-independent) and
// falls back to the scrape otherwise. See the API helpers at the bottom.

import { getArtistRoles }    from '../mappers.js';
import { INSTRUMENTS }       from '../data/instruments.js';
import { splitCombinedNames } from './split-names.js';   // #411 shared multi-artist splitter
import { assignVolumePositions } from '../util.js';   // #523 shared multi-volume position detection
import { gmLogged } from '../gm.js';

/** Role vocabulary seen in Qobuz `performers` strings → MB relationship plan.
 *  Qobuz's vocabulary varies by album — some use camelCase tokens
 *  (`MixingEngineer`), others spaced ones (`Mixing Engineer`) — so BOTH forms
 *  are listed. `null` = recognised but never imported (Main Artist duplicates
 *  the track artist credit; Associated Performer / Studio Personnel are too
 *  vague). #311: instruments (Bass, Drums, Guitar…) aren't here — they're
 *  recognised via INSTRUMENTS and resolved through getArtistRoles.
 *
 *  #492: `target: 'release'` (mastering only) routes to `artistRoles`
 *  (release-level) instead of `tracklistRels` (per-recording) — MB's
 *  artist→recording "mastering" link type is deprecated (mastering is
 *  release-level only), so a per-track entry here always failed silently at
 *  dispatch (resolveLinkTypeId rejects the deprecated pair, dispatch counts
 *  it as `failed` with no "Not imported" line, since it was never in the
 *  v1-scope skip list). Tidal/Apple already route around this the same way
 *  (TIDAL_RELEASE_ROLE_MAP's 'Mastered By', APPLE_SKIP) — Qobuz has no
 *  separate release-level credits section to scrape, so distinct per-track
 *  mastering engineers (this can genuinely differ by track) each become
 *  their own release-level "Mastered By" credit; the same artist repeated
 *  across tracks collapses to one dispatch via dispatch.js's session dedup. */
export const QOBUZ_ROLE_MAP = {
    'Composer':            { target: 'work',      rel: 'composer' },
    'Lyricist':            { target: 'work',      rel: 'lyricist' },
    'Author':              { target: 'work',      rel: 'lyricist' },
    'ComposerLyricist':    { target: 'work',      rel: 'writer' },
    'Writer':              { target: 'work',      rel: 'writer' },
    'Songwriter':          { target: 'work',      rel: 'writer' },   // #1199
    'Arranger':            { target: 'work',      rel: 'arranger' },
    // #1199: an unknown role glued itself onto the name ("Jayla Yuko, Programming").
    'Programming':         { target: 'recording', rel: 'programming' },
    'Programmer':          { target: 'recording', rel: 'programming' },
    'Executive Producer':  { target: 'release',   rel: 'producer', attributes: ['executive'] },   // release level, as #221
    'ExecutiveProducer':   { target: 'release',   rel: 'producer', attributes: ['executive'] },
    'Additional Producer': { target: 'recording', rel: 'producer', attributes: ['additional'] },
    'Performance Arranger':{ target: 'recording', rel: 'arranger' },
    'Producer':            { target: 'recording', rel: 'producer' },
    'Co-Producer':         { target: 'recording', rel: 'producer' },
    'Assistant Producer':  { target: 'recording', rel: 'producer', attributes: ['assistant'] },
    'Mixer':               { target: 'recording', rel: 'mix' },
    'MixingEngineer':      { target: 'recording', rel: 'mix' },
    'Mixing Engineer':     { target: 'recording', rel: 'mix' },
    'Engineer':            { target: 'recording', rel: 'engineer' },
    'Assistant Engineer':  { target: 'recording', rel: 'engineer', attributes: ['assistant'] },
    'RecordingEngineer':   { target: 'recording', rel: 'recording' },
    'Recording Engineer':  { target: 'recording', rel: 'recording' },
    'MasteringEngineer':   { target: 'release',   rel: 'mastering' },
    'Mastering Engineer':  { target: 'release',   rel: 'mastering' },
    'Editor':              { target: 'recording', rel: 'editor' },
    'Remixer':             { target: 'recording', rel: 'remixer' },
    'Conductor':           { target: 'recording', rel: 'conductor' },
    'Vocals':              { target: 'recording', rel: 'vocal' },
    'Vocal':               { target: 'recording', rel: 'vocal' },
    'Background Vocal':     { target: 'recording', rel: 'vocal', attributes: [{ _type: 'vocal', value: 'background vocals' }] },
    'Background Vocals':    { target: 'recording', rel: 'vocal', attributes: [{ _type: 'vocal', value: 'background vocals' }] },
    'MusicPublisher':      { target: 'work',      rel: 'publisher' },
    'Music Publisher':     { target: 'work',      rel: 'publisher' },
    'MainArtist':          null,
    'Main Artist':         null,
    'FeaturedArtist':      null,
    'Featured Artist':     null,
    'AssociatedPerformer': null,
    'Associated Performer': null,
    'StudioPersonnel':     null,
    'Studio Personnel':    null,
};

// Case-insensitive instrument lookup, so Qobuz instrument roles (Bass, Drums,
// Guitar, Piano, Keyboards, Strings, Bass Guitar…) are recognised as roles and
// resolved through the shared INSTRUMENTS table. #311
const QOBUZ_INSTRUMENTS_CI = new Set(Object.keys(INSTRUMENTS).map(k => k.toLowerCase()));

/** A credit-line token is a "role" if it's a known Qobuz role OR an instrument
 *  — used to find where a name ends and its roles begin. #311 */
export function isQobuzRole(token) {
    return Object.prototype.hasOwnProperty.call(QOBUZ_ROLE_MAP, token) || QOBUZ_INSTRUMENTS_CI.has(token.toLowerCase());
}

const QOBUZ_ALBUM_RE = /^(?:https?:)?\/\/(?:www\.|play\.|open\.)?qobuz\.com\/(?:[a-z]{2}-[a-z]{2}\/)?album\/(?:[^/]+\/)?([a-z0-9]+)\/?(?:[?#]|$)/i;

/**
 * Parse a Qobuz album URL → `{ id, pageUrl }`, or `null`. Accepts the
 * store-page form (`/us-en/album/<slug>/<id>`), the bare `/album/<id>`,
 * play./open. subdomain links and MB's protocol-relative hrefs.
 *
 * `pageUrl` is always the **store** page: open.qobuz.com is a tiny SPA
 * shell with no credits, while the store page server-renders everything.
 * MB rels carry no slug — a wrong-slug URL (`/album/x/<id>`) redirects to
 * the canonical page (verified), so the synthesized form always lands.
 */
export function parseQobuzAlbumUrl(url) {
    const m = QOBUZ_ALBUM_RE.exec(url || '');
    if (!m) return null;
    const original = String(url).replace(/^\/\//, 'https://');
    const isStore  = /^https?:\/\/(www\.)?qobuz\.com\/[a-z]{2}-[a-z]{2}\/album\//i.test(original);
    return { id: m[1], pageUrl: isStore ? original.split(/[?#]/)[0] : `https://www.qobuz.com/us-en/album/x/${m[1]}` };
}

/** Minimal HTML-entity decode for the entities Qobuz pages actually emit
 *  (`&#039;`, `&amp;`, `&quot;`, numeric refs). */
export function decodeEntities(s) {
    return String(s)
        .replace(/&#(\d+);/g,        (_, n) => String.fromCodePoint(+n))
        .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
        .replace(/&amp;/g, '&').replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
}

/** A copyright / publishing notice line, not a credit (e.g. "(P) 2016 Sony…"). */
const QOBUZ_NOTICE_RE = /^\s*[(℗©]|\bcopyright\b/i;

/**
 * Parse one `track__info` credit line into `[{ name, roles: [role…] }]`.
 *
 * Strategy: split on " - " into segments ("Name, Role[, Role…]"), then split
 * each segment on ", ". A token is a role if `isQobuzRole` (known role OR
 * instrument); everything before the first role token is the name.
 *
 * #311: role recognition now covers Qobuz's spaced role names and instruments,
 * so people are no longer glued into one garbled name. A segment with NO role
 * token is a person Qobuz didn't label — kept as a role-less entry (reported
 * as unresolved downstream), not glued onto the previous person. Copyright
 * notices are dropped.
 */
export function parseQobuzCreditLine(line) {
    const out = [];
    for (const seg of String(line).split(' - ')) {
        const raw = seg.trim();
        if (!raw || QOBUZ_NOTICE_RE.test(raw)) continue;
        const tokens   = raw.split(',').map(t => t.trim()).filter(Boolean);
        const firstRole = tokens.findIndex(isQobuzRole);
        if (firstRole === -1) {
            // No role token — a person Qobuz left unlabelled. Keep so it's reported.
            out.push({ name: tokens.join(', '), roles: [] });
            continue;
        }
        const name  = tokens.slice(0, firstRole).join(', ');
        // #1199: an unknown token after a known role is kept, so qobuzToEngine
        // reports it ("Not imported") rather than it vanishing silently.
        const roles = tokens.slice(firstRole);
        if (name) out.push({ name, roles });
        else if (out.length) out[out.length - 1].roles.push(...roles); // role-only segment continues previous credit
    }
    return out;
}

/**
 * Extract per-track credit lines from raw album-page HTML.
 * Returns `[{ index, credits: [{ name, roles }] }]` — one entry per
 * `<p class="track__info">`, in page order (tracks are listed in order, so
 * `index` aligns with the page's tracklist).
 */
export function extractQobuzCredits(html) {
    // DO NOT index credit lines by element order: the store page emits MORE
    // `track__info`-classed <p>s than tracks (empty responsive duplicates —
    // 32 for a 16-track album), which shifted every position and seeded
    // credits onto the WRONG tracks in the first live test. Each track row
    // carries `id="popinAddToCartBtnPlayerTrack<N>"` with the REAL track
    // number — anchor every credits line to the nearest preceding marker.
    //
    // #523: track number alone is NOT a unique key — a multi-medium album
    // repeats 1..n per disc, and the original Map-keyed-by-number dedup
    // silently DROPPED every credit whose number had already been seen on
    // an earlier medium (not just misattributed it — lost entirely, before
    // multi-volume detection ever got a chance to run on it). `capturedFor`
    // resets on every fresh marker occurrence, so a genuinely repeated
    // number still gets its own entry, while the empty responsive
    // duplicates within THAT SAME occurrence are still skipped.
    const out = [];
    const re = /id="popinAddToCartBtnPlayerTrack(\d+)"|<p[^>]*class="[^"]*\btrack__info\b[^"]*"[^>]*>([\s\S]*?)<\/p>/gi;
    let m, current = 0, capturedFor = null;
    while ((m = re.exec(html)) !== null) {
        if (m[1] !== undefined) { current = parseInt(m[1], 10); capturedFor = null; continue; }
        const text = decodeEntities((m[2] || '').replace(/<[^>]+>/g, '').trim());
        if (!text || !current || capturedFor === current) continue;   // empty duplicate / preamble / already captured this marker occurrence
        out.push({ index: current, credits: parseQobuzCreditLine(text) });
        capturedFor = current;
    }
    // NOT sorted by index — see above: sorting numerically would interleave
    // same-numbered tracks from different mediums instead of keeping each
    // medium's block together, breaking qobuzToEngine's multi-volume
    // detection below (which needs the source's own natural per-medium
    // order — already matched by this loop's document-order emission).
    return out;
}

/** Album title + artist from the store page, for the diagnostic log.
 *  og:title is `"<Album>, <Artist> - Qobuz"` (verified). */
export function extractQobuzAlbumInfo(html) {
    const og = html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] || '';
    return decodeEntities(og.replace(/ - Qobuz$/, ''));
}

/**
 * Map parsed Qobuz credits to the engine's tracklist-relationship shape
 * (same contract as `tidalToEngine`). Qobuz exposes names only — every
 * credit goes through name search + review (`resource_url: ''`).
 *
 * v1 imports the roles `QOBUZ_ROLE_MAP` targets at work/recording/release
 * (Composer, Lyricist, Writer, Arranger, Producer, Mixer, Engineer, …;
 * Mastering Engineer → release-level, see #492 above `QOBUZ_ROLE_MAP`).
 * `MusicPublisher` is reported in `skipped` (work-publisher seeding
 * deferred, as in the Tidal source) — except the `Copyright Control`
 * placeholder, which is dropped outright. Null-mapped roles (MainArtist,
 * FeaturedArtist, AssociatedPerformer, …) are skipped silently.
 */
export function qobuzToEngine(parsedTracks) {
    const tracklistRels = [];
    const artistRoles = [];
    const tracklist = [];
    const skipped = [];
    // #523: a multi-medium digital album repeats track numbers per medium —
    // see assignVolumePositions' own doc for why (a bare repeated number
    // silently collapsed every credit onto medium 1's same-numbered track).
    const { positions, multiVolume } = assignVolumePositions(parsedTracks, t => t.index);
    parsedTracks.forEach((t, i) => {
        const track = { position: positions[i], title: '', type_: 'track' };
        tracklist.push(track);
        for (const credit of t.credits) {
            if (!credit.roles.length) {   // #311: person Qobuz left unlabelled — can't import without a role
                if (credit.name && !/^copyright control$/i.test(credit.name)) skipped.push(`track ${track.position}: (no role) — ${credit.name}`);
                continue;
            }
            const names = splitCombinedNames(credit.name);   // #411 (splits combined-artist credits, drops the bogus URL)
            for (const role of credit.roles) {
                if (role === 'MusicPublisher' || role === 'Music Publisher') {
                    if (!/^copyright control$/i.test(credit.name)) skipped.push(`track ${track.position}: Music Publisher — ${credit.name}`);
                    continue;
                }
                for (const nm of names) {
                    // when a credit was split into several people none of them is the linked one
                    const url = names.length > 1 ? '' : (credit.resource_url || '');
                    if (Object.prototype.hasOwnProperty.call(QOBUZ_ROLE_MAP, role)) {
                        const plan = QOBUZ_ROLE_MAP[role];
                        if (!plan) continue;   // Main Artist & friends — never imported
                        const rel = {
                            linkType:   plan.rel,
                            entityType: 'artist',
                            attributes: [...(plan.attributes || [])],
                            artist: { name: nm, anv: '', resource_url: url },   // #353 Qobuz artist id (composer/performer) → exact link
                        };
                        // #492: release-level (mastering) — no `track`, so it dispatches once
                        // per distinct artist against the release, not per recording.
                        if (plan.target === 'release') artistRoles.push(rel);
                        else tracklistRels.push({ ...rel, track });
                        continue;
                    }
                    // #311: instrument role → shared resolver (INSTRUMENTS → instrument rel)
                    const rels = getArtistRoles({ name: nm, anv: '', role, resource_url: url });
                    if (!rels.length) { skipped.push(`track ${track.position}: ${role} — ${nm}`); continue; }
                    for (const r of rels) {
                        tracklistRels.push({
                            linkType:   r.linkType,
                            entityType: 'artist',
                            attributes: r.attributes || [],
                            artist:     r.artist,
                            track,
                        });
                    }
                }
            }
        }
    });
    return { tracklistRels, artistRoles, tracklist, skipped, multiVolume };
}

/** Fetch the store page HTML cross-origin via GM_xmlhttpRequest
 *  (musicbrainz.org → www.qobuz.com; `@connect qobuz.com`). */
export function fetchQobuzAlbumPage(pageUrl) {
    return new Promise((resolve, reject) => {
        if (typeof GM_xmlhttpRequest !== 'function') { reject(new Error('GM_xmlhttpRequest unavailable')); return; }
        gmLogged({
            method: 'GET',
            url: pageUrl,
            headers: { 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'en-US,en;q=0.8' },
            timeout: 20000,
            onload: r => (r.status >= 200 && r.status < 400 && r.responseText)
                ? resolve(r.responseText)
                : reject(new Error(`Qobuz page returned ${r.status}`)),
            onerror:   () => reject(new Error('Qobuz page fetch failed (network)')),
            ontimeout: () => reject(new Error('Qobuz page fetch timed out')),
        });
    });
}

// ── Authenticated API path (#353) ──────────────────────────────────────────
// When the user has signed in to Qobuz via Platform Check, its user_auth_token
// is shared through the mbtools:qobuz localStorage key on this origin. That
// unlocks album/get, whose per-track `performers` string is the SAME roled
// format as the store page's track__info — so the existing parser is reused and
// only the fetch changes. This path is reliable where the scrape is geo-flaky /
// 429-throttled, and needs no responsive-duplicate marker anchoring.
const QOBUZ_API = 'https://www.qobuz.com/api.json/0.2';
const QOBUZ_APP_ID = '712109809';
const QOBUZ_LS_KEY = 'mbtools:qobuz';

/** The Qobuz user_auth_token Platform Check stored (shared localStorage), or null. */
export function qobuzToken() {
    try { const t = JSON.parse(localStorage.getItem(QOBUZ_LS_KEY) || 'null'); return (t && t.token) || null; } catch (e) { return null; }
}

/** Qobuz artist page — the id-only open form MB stores (like its album/track links). */
export function qobuzArtistUrl(id) { return `https://open.qobuz.com/artist/${id}`; }
const QOBUZ_ARTIST_RE = /(?:https?:)?\/\/(?:www\.|play\.|open\.)?qobuz\.com\/(?:[a-z]{2}-[a-z]{2}\/)?(?:interpreter\/[^/]+\/|artist\/)(\d+)/i;
/** Parse a Qobuz artist/interpreter URL → `{ key, cleanUrl, id }` for the source
 *  registry (id-keyed, so the slug/locale/subdomain don't matter), or `null`. */
export function parseQobuzArtistUrl(url) {
    const m = QOBUZ_ARTIST_RE.exec(url || '');
    return m ? { key: `qobuz-artist/${m[1]}`, cleanUrl: qobuzArtistUrl(m[1]), id: m[1] } : null;
}

/** album/get JSON → the same `[{ index, credits }]` shape as extractQobuzCredits,
 *  built from each item's roled `performers` string, keyed by the real
 *  track_number (items are 1:1 with tracks — no responsive duplicates).
 *  #353: `album/get` also exposes structured `composer` + `performer` objects with
 *  Qobuz artist **ids** — the only credits the API gives an id for (the flat
 *  `performers` string is names-only). Attach those as a `resource_url` so composer
 *  credits resolve/link by URL (exact) instead of name-only. */
export function parseQobuzApiTracks(json) {
    const items = (json && json.tracks && json.tracks.items) || [];
    return items
        .map((t, i) => {
            const credits = t.performers ? parseQobuzCreditLine(decodeEntities(t.performers)) : [];
            const idByName = {};
            if (t.composer && t.composer.id)  idByName[t.composer.name]  = t.composer.id;
            if (t.performer && t.performer.id) idByName[t.performer.name] = t.performer.id;
            for (const c of credits) { const id = idByName[c.name]; if (id) c.resource_url = qobuzArtistUrl(id); }
            return { index: t.track_number || (i + 1), credits };
        })
        // #523: NOT sorted by index — `items` already arrives in the
        // album's own natural (medium-sequential) order; see the matching
        // note in extractQobuzCredits above for why sorting numerically
        // would break multi-volume detection on a multi-medium release.
        .filter(t => t.credits.length);
}

/** Album title + artist from album/get JSON, for the diagnostic log. */
export function qobuzApiAlbumInfo(json) {
    if (!json) return '';
    return [json.title, json.artist && json.artist.name].filter(Boolean).join(', ');
}

/** Fetch album/get with the shared user token → parsed JSON (rejects on auth / other errors). */
export function fetchQobuzApiAlbum(albumId, token) {
    return new Promise((resolve, reject) => {
        if (typeof GM_xmlhttpRequest !== 'function') { reject(new Error('GM_xmlhttpRequest unavailable')); return; }
        gmLogged({
            method: 'GET',
            url: `${QOBUZ_API}/album/get?album_id=${encodeURIComponent(albumId)}&app_id=${QOBUZ_APP_ID}`,
            headers: { 'X-App-Id': QOBUZ_APP_ID, 'X-User-Auth-Token': token, 'Accept': 'application/json' },
            timeout: 20000,
            onload: r => {
                if (r.status === 401) { reject(new Error('Qobuz session expired — re-login in Platform Check')); return; }
                if (r.status < 200 || r.status >= 300) { reject(new Error(`Qobuz album/get returned ${r.status}`)); return; }
                try { resolve(JSON.parse(r.responseText)); } catch (e) { reject(new Error('Qobuz album/get: malformed JSON')); }
            },
            onerror:   () => reject(new Error('Qobuz album/get failed (network)')),
            ontimeout: () => reject(new Error('Qobuz album/get timed out')),
        });
    });
}
