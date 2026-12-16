// Pure-node tests for the source parsers (no browser, no GM).
// Run: node test/sources-parse.mjs
import { test } from '../../../dev/test/harness.mjs';
import assert from 'node:assert/strict';
import { parseQobuzCreditLine, extractQobuzCredits, parseQobuzAlbumUrl, decodeEntities, qobuzToEngine, extractQobuzAlbumInfo } from '../src/sources/qobuz.js';
import { parseTidalAlbumUrl, parseTidalArtistUrl, tidalToEngine, tidalReleaseArtists, TIDAL_ROLE_MAP } from '../src/sources/tidal.js';
import { parseSourceEntityUrl } from '../src/sources/registry.js';
import { parseRemixTitle, deriveRemixRoles } from '../src/derive/remix.js';

test("Qobuz, Tidal and remix credits parse into the engine's shape", { tag: '@unit' }, async () => {
  // ── Qobuz credit line (verbatim from album vft3hpnx5c3lc, track 1) ──────────
  const line1 = 'Copyright Control, MusicPublisher - Kwadwo Donkoh, Producer - Wulomei, MainArtist - Nii Tei Ashitey, Composer, Lyricist';
  assert.deepEqual(parseQobuzCreditLine(line1), [
      // "Copyright Control" is a copyright notice → dropped by QOBUZ_NOTICE_RE (see parser).
      { name: 'Kwadwo Donkoh',     roles: ['Producer'] },
      { name: 'Wulomei',           roles: ['MainArtist'] },
      { name: 'Nii Tei Ashitey',   roles: ['Composer', 'Lyricist'] },
  ]);

  // Multiple people sharing roles (track 5 shape)
  const line2 = 'Pal Akalonu, Composer, Lyricist, Producer - Ralph Amarabem, Composer, Lyricist';
  assert.deepEqual(parseQobuzCreditLine(line2), [
      { name: 'Pal Akalonu',    roles: ['Composer', 'Lyricist', 'Producer'] },
      { name: 'Ralph Amarabem', roles: ['Composer', 'Lyricist'] },
  ]);

  // #1199: Programming / Songwriter are roles, not part of the name; an unknown role
  // after a known one is kept, so it's reported rather than dropped.
  assert.deepEqual(parseQobuzCreditLine('SCXRPI, MainArtist, Producer - Jayla Yuko, Programming, Composer - Test, Songwriter - A B, Composer, Kazoo Wrangler'), [
      { name: 'SCXRPI',     roles: ['MainArtist', 'Producer'] },
      { name: 'Jayla Yuko', roles: ['Programming', 'Composer'] },
      { name: 'Test',       roles: ['Songwriter'] },
      { name: 'A B',        roles: ['Composer', 'Kazoo Wrangler'] },
  ]);
  const q1199 = qobuzToEngine([{ index: 1, credits: parseQobuzCreditLine('Jayla Yuko, Programming, Composer - A B, Composer, Kazoo Wrangler') }]);
  assert.deepEqual(q1199.tracklistRels.map(r => `${r.linkType}:${r.artist.name}`).sort(),
      ['composer:A B', 'composer:Jayla Yuko', 'programming:Jayla Yuko']);
  assert.deepEqual(q1199.skipped, ['track 1: Kazoo Wrangler — A B']);

  // Entity decoding (track 2: Conjunto Ana N'gola arrives as N&#039;gola)
  assert.equal(decodeEntities('Conjunto Ana N&#039;gola &amp; Co'), "Conjunto Ana N'gola & Co");

  // HTML extraction — anchored to the page's real track-number markers.
  // Reproduces the live-test trap: empty duplicate track__info elements
  // (responsive layout) must NOT shift positions, and `track__infos`-class
  // decoys must not match.
  const html = [
      '<button id="popinAddToCartBtnPlayerTrack1">…</button>',
      '<p class="track__info">A, Composer - B, Producer</p>',
      '<p class="track__info"></p>',                                   // empty duplicate
      '<div class="track__infos">decoy, Composer</div>',               // class decoy
      '<button id="popinAddToCartBtnPlayerTrack2">…</button>',
      '<p class="track__info"> </p>',                                  // empty first…
      '<p class="track__info track__info--mobile">C, Lyricist</p>',    // …real one second
  ].join('\n');
  const tracks = extractQobuzCredits(html);
  assert.equal(tracks.length, 2);
  assert.deepEqual(tracks[0], { index: 1, credits: [
      { name: 'A', roles: ['Composer'] },
      { name: 'B', roles: ['Producer'] },
  ] });
  assert.deepEqual(tracks[1], { index: 2, credits: [{ name: 'C', roles: ['Lyricist'] }] });

  // ── URL parsers ──────────────────────────────────────────────────────────────
  // Store URLs keep their own slug; slug-less forms synthesize a wrong-slug
  // store URL (Qobuz redirects it to the canonical page — verified live).
  assert.deepEqual(parseQobuzAlbumUrl('https://www.qobuz.com/us-en/album/walatu-walasa-wulomei/vft3hpnx5c3lc'),
      { id: 'vft3hpnx5c3lc', pageUrl: 'https://www.qobuz.com/us-en/album/walatu-walasa-wulomei/vft3hpnx5c3lc' });
  assert.deepEqual(parseQobuzAlbumUrl('https://open.qobuz.com/album/vft3hpnx5c3lc'),
      { id: 'vft3hpnx5c3lc', pageUrl: 'https://www.qobuz.com/us-en/album/x/vft3hpnx5c3lc' });
  assert.equal(parseQobuzAlbumUrl('//open.qobuz.com/album/vft3hpnx5c3lc').id, 'vft3hpnx5c3lc');   // MB protocol-relative
  assert.equal(parseQobuzAlbumUrl('https://www.qobuz.com/us-en/interpreter/wulomei'), null);

  assert.deepEqual(parseTidalAlbumUrl('https://tidal.com/album/427731309'),
      { id: '427731309', creditsUrl: 'https://tidal.com/album/427731309/credits' });
  assert.equal(parseTidalAlbumUrl('https://listen.tidal.com/album/427731309/credits').id, '427731309');
  assert.equal(parseTidalAlbumUrl('https://tidal.com/browse/album/427731309').id, '427731309');
  // MB rel hrefs are protocol-relative — the live-test regression (#193)
  assert.equal(parseTidalAlbumUrl('//tidal.com/album/427731309').id, '427731309');
  assert.equal(parseTidalArtistUrl('//tidal.com/artist/6220117').key, 'tidal-artist/6220117');
  assert.equal(parseTidalAlbumUrl('https://tidal.com/artist/6220117'), null);

  // Role map sanity: every mapped Tidal role targets work or recording
  for (const [role, plan] of Object.entries(TIDAL_ROLE_MAP))
      assert.ok(['work', 'recording'].includes(plan.target), role);

  // ── Tidal artist URL → entity-cache key (registry seam) ─────────────────────
  assert.deepEqual(parseTidalArtistUrl('https://tidal.com/artist/33321484'),
      { id: '33321484', key: 'tidal-artist/33321484', cleanUrl: 'https://tidal.com/artist/33321484' });
  assert.equal(parseTidalArtistUrl('https://listen.tidal.com/artist/6220117').key, 'tidal-artist/6220117');
  assert.equal(parseTidalArtistUrl('https://tidal.com/album/427731309'), null);
  // registry: Discogs keys keep their legacy form, Tidal keys are prefixed
  assert.equal(parseSourceEntityUrl('https://api.discogs.com/artists/123').key, 'artist/123');
  assert.equal(parseSourceEntityUrl('https://tidal.com/artist/123').key, 'tidal-artist/123');
  assert.equal(parseSourceEntityUrl(''), null);

  // ── tidalToEngine: harvest → engine tracklist-rel shape ─────────────────────
  const harvest = [
      { num: '1', title: 'Takoradi', tidalTrackId: '427731312', credits: [
          { role: 'Producer',        names: [{ name: 'Kwadwo Donkoh', tidalId: '6220117' }] },
          { role: 'Composer',        names: [{ name: 'Nii Tei Ashitey', tidalId: '33321484' }] },
          { role: 'Lyricist',        names: [{ name: 'Nii Tei Ashitey', tidalId: '33321484' }] },
          { role: 'Music Publisher', names: [{ name: 'Copyright Control', tidalId: '15780' }] },
      ] },
      { num: '2', title: 'Puxa Odette', tidalTrackId: '427731313', credits: [
          { role: 'Music Publisher', names: [{ name: 'Mavuthela Music Co.', tidalId: null }] },
          { role: 'Producer',        names: [{ name: 'No Tidal Page', tidalId: null }] },
      ] },
  ];
  const eng = tidalToEngine(harvest);
  assert.equal(eng.multiVolume, false);
  assert.deepEqual(eng.tracklist, [
      { position: '1', title: 'Takoradi', type_: 'track' },
      { position: '2', title: 'Puxa Odette', type_: 'track' },
  ]);
  // Copyright Control publisher dropped entirely; real publisher → label→work
  // "publishing" rel (label-entity resolution), nothing skipped.
  assert.equal(eng.skipped.length, 0);
  assert.equal(eng.tracklistRels.length, 5); // producer+composer+lyricist (t1) + publishing+producer (t2)
  const prod = eng.tracklistRels[0];
  assert.equal(prod.linkType, 'producer');
  assert.equal(prod.entityType, 'artist');
  assert.deepEqual(prod.attributes, []);
  assert.equal(prod.artist.resource_url, 'https://tidal.com/artist/6220117');
  assert.equal(prod.track.position, '1');
  // Music publisher → label→work "publishing", resolved by name. #417: carries a SYNTHETIC
  // resource_url (like tidalCompany) so a publisher named like an artist can't share the
  // `_nourl_<name>` key with that artist and fuse with it in review/dispatch.
  const pub = eng.tracklistRels.find(r => r.linkType === 'publishing');
  assert.equal(pub.entityType, 'label');
  assert.equal(pub.artist.entityType, 'label');
  assert.equal(pub.artist.name, 'Mavuthela Music Co.');
  assert.equal(pub.artist.resource_url, 'https://tidal.com/_publisher/Mavuthela%20Music%20Co.');
  assert.equal(pub.track.position, '2');
  // unlinked credit → empty resource_url (name-search path), never undefined
  const unlinked = eng.tracklistRels.find(r => r.artist.name === 'No Tidal Page');
  assert.equal(unlinked.linkType, 'producer');
  assert.equal(unlinked.artist.resource_url, '');
  // multi-volume detection: repeated track numbers
  assert.equal(tidalToEngine([
      { num: '1', title: 'a', credits: [] },
      { num: '1', title: 'b', credits: [] },
  ]).multiVolume, true);

  // #266 per-track vocal roles → recording vocal rels with the MB vocal attribute
  const vEng = tidalToEngine([
      { num: '1', title: 'Children Of The Sun', tidalTrackId: '1', credits: [
          { role: 'Lead Vocalist',              names: [{ name: 'Jim LaMarche', tidalId: '1' }] },
          { role: 'Group Background Vocalists', names: [{ name: 'The Choir', tidalId: '2' }] },
      ] },
  ]);
  const vByRole = Object.fromEntries(vEng.tracklistRels.map(r => [r.artist.name, r]));
  assert.equal(vByRole['Jim LaMarche'].linkType, 'vocal');
  assert.deepEqual(vByRole['Jim LaMarche'].attributes, [{ _type: 'vocal', value: 'lead vocals' }]);
  assert.equal(vByRole['The Choir'].linkType, 'vocal');
  assert.equal(vByRole['The Choir'].entityType, 'artist');
  assert.deepEqual(vByRole['The Choir'].attributes, [{ _type: 'vocal', value: 'background vocals' }]);

  // ── tidalReleaseArtists: Info-tab release-level credits → engine shapes ──────
  const relRes = tidalReleaseArtists([
      { role: 'Producer',          names: [{ name: 'Ron Saint Germain', tidalId: '14254072' }] },
      { role: 'Assistant Engineer',names: [{ name: 'Jen Monnar', tidalId: null }] },
      { role: 'Vocals (Background)', names: [{ name: 'Keziah Jones', tidalId: '22' }] },
      { role: 'Music Publisher',   names: [{ name: 'Big Publishing House', tidalId: null }, { name: 'Copyright Control', tidalId: '15780' }] },
      { role: 'Current Distributor', names: [{ name: 'EMI Music Distribution' }] },
      { role: 'Primary Artist',    names: [{ name: 'Keziah Jones', tidalId: '22' }] },
      { role: 'Record Label',      names: [{ name: 'Because Music' }] },
  ]);
  // Publisher → pre-formed label→work rel (Copyright Control filtered out)
  assert.equal(relRes.publishers.length, 1);
  assert.equal(relRes.publishers[0].linkType, 'publishing');
  assert.equal(relRes.publishers[0].entityType, 'label');
  assert.equal(relRes.publishers[0].artist.name, 'Big Publishing House');
  assert.equal(relRes.publishers[0].track, undefined); // release-level → all works
  // Artist credits bridged to Discogs role strings (mapped by the caller)
  const byRole = Object.fromEntries(relRes.artists.map(a => [a.tidalRole, a]));
  assert.equal(byRole['Producer'].role, 'Producer');
  assert.equal(byRole['Assistant Engineer'].role, 'Engineer');
  assert.equal(byRole['Assistant Engineer'].assistant, true);
  assert.equal(byRole['Vocals (Background)'].role, 'Backing Vocals');
  // Distributor → company (release↔label "distributed"), name-only synthetic URL
  assert.equal(relRes.companies.length, 1);
  assert.equal(relRes.companies[0].entity_type_name, 'Distributed By');
  assert.equal(relRes.companies[0].name, 'EMI Music Distribution');
  assert.ok(relRes.companies[0].resource_url.startsWith('https://tidal.com/_company/'));
  // Non-artist roles dropped + reported
  assert.ok(relRes.skipped.some(s => /Primary Artist/.test(s)));
  assert.ok(relRes.skipped.some(s => /Record Label/.test(s)));

  // ── qobuzToEngine: parsed page credits → engine tracklist-rel shape ─────────
  const qEng = qobuzToEngine([
      { index: 1, credits: [
          { name: 'Copyright Control', roles: ['MusicPublisher'] },
          { name: 'Kwadwo Donkoh',     roles: ['Producer'] },
          { name: 'Wulomei',           roles: ['MainArtist'] },
          { name: 'Nii Tei Ashitey',   roles: ['Composer', 'Lyricist'] },
      ] },
      { index: 2, credits: [
          { name: 'Mavuthela Music Co.', roles: ['MusicPublisher'] },
          { name: 'Some Engineer',       roles: ['Engineer', 'Mixer'] },
      ] },
  ]);
  assert.deepEqual(qEng.tracklist, [
      { position: '1', title: '', type_: 'track' },
      { position: '2', title: '', type_: 'track' },
  ]);
  // Copyright Control dropped; real publisher → skipped; MainArtist silent
  assert.equal(qEng.skipped.length, 1);
  assert.match(qEng.skipped[0], /Mavuthela/);
  assert.deepEqual(qEng.tracklistRels.map(r => [r.track.position, r.linkType, r.artist.name]), [
      ['1', 'producer', 'Kwadwo Donkoh'],
      ['1', 'composer', 'Nii Tei Ashitey'],
      ['1', 'lyricist', 'Nii Tei Ashitey'],
      ['2', 'engineer', 'Some Engineer'],
      ['2', 'mix',      'Some Engineer'],
  ]);
  assert.ok(qEng.tracklistRels.every(r => r.artist.resource_url === '' && r.entityType === 'artist'));

  // #492: Mastering Engineer is release-level in MB (artist→recording "mastering" is
  // deprecated) — Qobuz has no separate release-level credits section, so per-track mastering
  // credits route to `artistRoles` (release-level), NOT `tracklistRels` (per-recording), where
  // they used to silently fail at dispatch (resolveLinkTypeId rejects the deprecated pair).
  // Real-world case from the report: two different mastering engineers on the same release,
  // split across tracks (Eblis Alvarez on most, Frank Merritt on track 2) — both camelCase and
  // spaced Qobuz spellings are exercised.
  const qMastering = qobuzToEngine([
      { index: 1, credits: [
          { name: 'Diego Manrique', roles: ['Composer'] },
          { name: 'Eblis Alvarez',  roles: ['MasteringEngineer'] },
      ] },
      { index: 2, credits: [
          { name: 'Diego Manrique', roles: ['Composer'] },
          { name: 'Frank Merritt',  roles: ['Mastering Engineer'] },
      ] },
      { index: 3, credits: [
          { name: 'Diego Manrique', roles: ['Composer'] },
          { name: 'Eblis Alvarez',  roles: ['MasteringEngineer'] },
      ] },
  ]);
  // mastering never lands in tracklistRels (would hit the deprecated artist→recording pair)
  assert.ok(qMastering.tracklistRels.every(r => r.linkType !== 'mastering'), 'mastering must not appear in tracklistRels');
  assert.deepEqual(qMastering.tracklistRels.map(r => [r.track.position, r.linkType, r.artist.name]), [
      ['1', 'composer', 'Diego Manrique'],
      ['2', 'composer', 'Diego Manrique'],
      ['3', 'composer', 'Diego Manrique'],
  ]);
  // mastering lands in artistRoles (release-level) instead, with no `track` field, one entry
  // per occurrence (session-level dedup across tracks is dispatch.js's job, not the parser's)
  assert.deepEqual(qMastering.artistRoles.map(r => [r.linkType, r.entityType, r.artist.name]), [
      ['mastering', 'artist', 'Eblis Alvarez'],
      ['mastering', 'artist', 'Frank Merritt'],
      ['mastering', 'artist', 'Eblis Alvarez'],
  ]);
  assert.ok(qMastering.artistRoles.every(r => !('track' in r)), 'artistRoles entries must not carry a track (release-level, not per-recording)');

  // #411: a comma-packed credit of multi-word personal names is split into one artist per name
  // (same role each), dropping any Qobuz combined-artist URL — even when linked (that URL 404s).
  // Names whose leading segment is a single token, and band-joiner names, are left whole.
  const qSplit = qobuzToEngine([
      { index: 1, credits: [
          { name: 'E. Themba, T.J. Masingi', roles: ['Composer', 'Lyricist'] },                                        // two writers, unlinked → split
          { name: 'Jeremy Mage, Dean Jones', roles: ['Composer'], resource_url: 'https://open.qobuz.com/artist/14949480' }, // combined-artist URL → split, URL dropped
          { name: 'Foo, Inc.', roles: ['Producer'], resource_url: 'https://open.qobuz.com/artist/7' },                 // leading single token → NOT split
          { name: 'Earth, Wind & Fire', roles: ['Producer'] },                                                          // band joiner "&" → NOT split
      ] },
  ]);
  assert.deepEqual(qSplit.tracklistRels.map(r => [r.linkType, r.artist.name, r.artist.resource_url]), [
      ['composer', 'E. Themba',        ''],
      ['composer', 'T.J. Masingi',     ''],
      ['lyricist', 'E. Themba',        ''],
      ['lyricist', 'T.J. Masingi',     ''],
      ['composer', 'Jeremy Mage',      ''],
      ['composer', 'Dean Jones',       ''],
      ['producer', 'Foo, Inc.',        'https://open.qobuz.com/artist/7'],
      ['producer', 'Earth, Wind & Fire', ''],
  ]);

  // #411: Tidal packs producers into one "&" credit with a combined artist id
  // ("Jason Jaknunas & Pierre Chrétien", id 12766381) → split into individuals, id dropped.
  // A genuine "&" band with a single-token part ("Earth, Wind & Fire") is left whole.
  const tSplit = tidalToEngine([
      { num: '1', title: 'Dog eat dog', tidalTrackId: 't1', credits: [
          { role: 'Producer', names: [{ name: 'Jason Jaknunas & Pierre Chrétien', tidalId: '12766381' }] },  // combined → split, id dropped
          { role: 'Composer', names: [{ name: 'Pierre Chrétien', tidalId: '14009392' }] },                    // single linked → kept with URL
      ] },
      { num: '2', title: 'Groove', tidalTrackId: 't2', credits: [
          { role: 'Producer', names: [{ name: 'Earth, Wind & Fire', tidalId: '999' }] },                      // band "&" w/ single-token part → NOT split
      ] },
  ]);
  assert.deepEqual(tSplit.tracklistRels.map(r => [r.linkType, r.artist.name, r.artist.resource_url]), [
      ['producer', 'Jason Jaknunas',   ''],
      ['producer', 'Pierre Chrétien',  ''],
      ['composer', 'Pierre Chrétien',  'https://tidal.com/artist/14009392'],
      ['producer', 'Earth, Wind & Fire', 'https://tidal.com/artist/999'],
  ]);

  // og:title → album info
  assert.equal(extractQobuzAlbumInfo('<meta property="og:title" content="Walatu Walasa, Wulomei - Qobuz"/>'),
      'Walatu Walasa, Wulomei');

  // ── Remix derivation from titles (#271) ─────────────────────────────────────
  const rmx = t => parseRemixTitle(t).remixers;

  // Named remixes → a remixer name (the clear win).
  assert.deepEqual(rmx('Around the World (Daft Punk Remix)'), ['Daft Punk']);
  assert.deepEqual(rmx('Song (KiNK Dub)'),                     ['KiNK']);
  assert.deepEqual(rmx('Track (Tom Moulton Mix)'),            ['Tom Moulton']);
  assert.deepEqual(rmx('Tune (Joey Negro Edit)'),            ['Joey Negro']);
  assert.deepEqual(rmx('Thing (Remixed by Larry Levan)'),    ['Larry Levan']);
  assert.deepEqual(rmx("Cut (Aphex Twin's Remix)"),          ['Aphex Twin']);
  // Possessive form "<Artist>'s <remix title> <keyword>" → just the artist (#271).
  assert.deepEqual(rmx("lla sera (Kettenkarussell's Triangle Player rework)"), ['Kettenkarussell']);
  assert.deepEqual(rmx("Horizon (Funk D'Void's Hope mix)"),  ["Funk D'Void"]);   // internal apostrophe kept, only the trailing 's is the possessive
  // "reprise" recognised as a remix keyword (#271 review).
  assert.deepEqual(rmx('In White Rooms (Jonas Rathsman reprise)'), ['Jonas Rathsman']);
  assert.deepEqual(rmx('Theme (Reprise)'), []);   // anonymous reprise → no credit

  // Trailing STRONG descriptors stripped; the keyword itself sits at the end.
  assert.deepEqual(rmx('Song (KiNK Extended Remix)'),        ['KiNK']);
  assert.deepEqual(rmx('Song (KiNK 12" Mix)'),               ['KiNK']);   // vinyl size stripped
  assert.deepEqual(rmx('Sound of the Samba (Masters at Work main mix)'), ['Masters at Work']);  // "main" stripped

  // WEAK genre words that are part of a real band name are KEPT — the two cases
  // that pull opposite ways, from the same release (#271 review):
  assert.deepEqual(rmx('Better Place (Cotton Club remix)'), ['Cotton Club']);   // "Club" kept
  assert.deepEqual(rmx('Song (Deep Dish Remix)'),           ['Deep Dish']);     // "Deep" kept
  assert.deepEqual(rmx('Song (The Orb Remix)'),             ['The Orb']);       // article kept mid-name

  // "X vs. Y" is a single MB collaboration artist — NOT split (#271 review).
  assert.deepEqual(rmx('X (Fetisch Park vs. Bob Humid Remix)'), ['Fetisch Park vs. Bob Humid']);
  // Nested parenthetical (alias disambig) → keep the primary name, drop the nest.
  assert.deepEqual(rmx('Training (remix by Carlsbop (Fetisch Park vs. Bob Humid))'), ['Carlsbop']);

  // Multiple remixers in one parenthetical.
  assert.deepEqual(rmx('Song (Masters at Work & Louie Vega Remix)'), ['Masters at Work', 'Louie Vega']);
  assert.deepEqual(rmx('Song (Danny Tenaglia, Peter Rauhofer Remix)'), ['Danny Tenaglia', 'Peter Rauhofer']);

  // Anonymous descriptors → NO credit (edits/versions of the original, out of scope).
  assert.deepEqual(rmx('Song (Extended Mix)'),      []);
  assert.deepEqual(rmx('Song (Radio Edit)'),        []);
  assert.deepEqual(rmx('Song (Original Mix)'),      []);
  assert.deepEqual(rmx('Song (Club Mix)'),          []);   // WEAK alone → anonymous
  assert.deepEqual(rmx('Song (Extended Club Mix)'), []);   // all-decorator → anonymous
  assert.deepEqual(rmx('Song (The Remix)'),         []);   // article alone → anonymous
  assert.deepEqual(rmx('Song (Album Version)'),     []);   // "version" is not a remix keyword
  assert.deepEqual(rmx('Song (Remix)'),             []);   // no name
  // #1215: bootleg, flip, VIP, refix; a flip named after a genre is anonymous
  assert.deepEqual(rmx('Rock Phase (Madoka Mapper bootleg)'), ['Madoka Mapper']);
  assert.deepEqual(rmx('Song (Kanine Flip)'),        ['Kanine']);
  assert.deepEqual(rmx('Song (Hyperpop Flip)'),      []);
  assert.deepEqual(rmx('Song (Drum and Bass Flip)'), []);
  assert.deepEqual(rmx('Song (Culture Shock VIP)'),  ['Culture Shock']);
  assert.deepEqual(rmx('Song (VIP)'),                []);
  assert.deepEqual(rmx('Song (Mr. Bill Refix)'),     ['Mr. Bill']);
  assert.deepEqual(rmx('Song (Radio Edit)'),         []);
  assert.deepEqual(rmx('Song (Dub)'),               []);   // no name
  assert.deepEqual(rmx('Song (Instrumental)'),      []);
  assert.deepEqual(rmx('Song (feat. Guest)'),       []);   // featuring is not a remix
  assert.deepEqual(rmx('Song (Live)'),              []);
  assert.deepEqual(rmx('Song (Remastered)'),        []);
  assert.deepEqual(rmx('Plain Title'),              []);

  // "Mixed by"/"Edited by" name an engineer, not a remixer — must not fire.
  assert.deepEqual(rmx('Song (Mixed by Bob)'),  []);
  assert.deepEqual(rmx('Song (Edited by Bob)'), []);

  // base strips the matched group.
  assert.equal(parseRemixTitle('Around the World (Daft Punk Remix)').base, 'Around the World');

  // deriveRemixRoles → tracklist roles shaped like a name-only provider credit.
  const dr = deriveRemixRoles([
      { position: '1', title: 'Intro (Original Mix)', type_: 'track' },
      { position: '2', title: 'Banger (KiNK Remix)',  type_: 'track' },
      { position: 'X', title: 'Heading', type_: 'heading' },   // non-track → skipped
  ]);
  assert.deepEqual(dr.map(r => [r.track.position, r.linkType, r.artist.name, r.creditedAs]), [
      ['2', 'remixer', 'KiNK', 'KiNK'],
  ]);
  assert.ok(dr.every(r => r.artist.resource_url === '' && r.entityType === 'artist'));
  // No release MBID → no cache key (load-time count-only probe).
  assert.ok(dr.every(r => r.artist._cacheKey === undefined));

  // With a release MBID → release-scoped, name-normalised cache key (#271 caching).
  const drk = deriveRemixRoles([{ position: '1', title: 'Boom (KiNK Remix)', type_: 'track' }], 'REL-MBID');
  assert.equal(drk[0].artist._cacheKey, 'titles-remix/REL-MBID/kink');
  // Same name on two tracks → identical key, so one resolution is reused for both.
  const drk2 = deriveRemixRoles([
      { position: '1', title: 'A (Cartier Saucier Remix)', type_: 'track' },
      { position: '2', title: 'B (Cartier Saucier Remix)', type_: 'track' },
  ], 'REL-MBID');
  assert.equal(drk2[0].artist._cacheKey, drk2[1].artist._cacheKey);

});
