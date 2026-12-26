// #467 (majkinetor) — review UX: per-item + bulk remove, expandable row detail,
// collapsed paste box (covered separately in verify-467-names.mjs's toggle usage),
// and the GM-storage-token ?falcon= transport that lets Harmony batches include
// recordings again without hitting a URL-length ceiling. Also covers "open in a
// real tab" — the same fillAndSubmit procedure, stopped short of clicking submit,
// so a human can review/complete/commit an item by hand (mirrors what Harmony
// itself does per-entity).
import { readFile } from 'node:fs/promises';
import { test, check, requireLogin, sourceOf, idle, mbNoise } from '../../../dev/test/harness.mjs';

// the script brings its own GM stand-ins, as it did before the harness
test.use({ gm: false });

test("#467: review ux", { tag: ['@sandbox', '@login'] }, async ({ context, page }) => {
  const code = await readFile(sourceOf('falcon'), 'utf8');

  await context.addInitScript(() => {
    const store = new Map();
    window.GM_getValue = (k, d) => store.has(k) ? store.get(k) : d;
    window.GM_setValue = (k, v) => store.set(k, v);
    window.GM_deleteValue = k => store.delete(k);
    window.GM_info = { script: { name: 'Falcon', version: 't' } };
  });
  const ck = check;

  async function freshPage() {
    const page = await context.newPage();
    const errs = []; page.on('pageerror', e => { if (!mbNoise(e.message)) errs.push(e.message); });
    await page.goto('https://test.musicbrainz.org/', { waitUntil: 'load' });
    await requireLogin(page);
    await idle(page);
    await page.addScriptTag({ content: code });
    await page.waitForFunction(() => !!window.__falconTest, { timeout: 5000 });
    await page.waitForSelector('#falcon-launcher', { timeout: 5000 });
    await page.click('#falcon-launcher');
    await page.waitForSelector('#falcon-panel', { timeout: 5000 });
    return { page, errs };
  }

  // 1. parseUrlParam token scheme: a payload stashed in GM storage under a short
  // token is found via ?falcon=<token>, parsed identically to the base64 scheme, and
  // the stored entry is cleaned up afterward.
  {
    const { page, errs } = await freshPage();
    const result = await page.evaluate(() => {
      const tuples = [
        { entityType: 'artist', mbid: 'd31f76d2-1d8e-4271-8027-148f375979d7', url: 'https://myspace.com/tokentest', linkTypeId: null },
        { entityType: 'recording', mbid: 'e42f8e08-3150-4c6c-be5b-4030c29b1bf7', url: 'https://tidal.com/track/1', linkTypeId: '979' },
      ];
      const token = window.__falconTest.makePendingToken();
      window.GM_setValue('falcon:pending:' + token, JSON.stringify(tuples));
      history.replaceState(null, '', '/?falcon=' + token);
      const parsed = window.__falconTest.parseUrlParam();
      const stillThere = window.GM_getValue('falcon:pending:' + token, null);
      return { token, parsed, stillThere };
    });
    console.log('token round-trip:', JSON.stringify(result));
    ck(result.parsed?.length === 2, `token-based payload parses back to both tuples (got ${result.parsed?.length})`);
    ck(result.parsed?.some(t => t.entityType === 'recording'), 'a recording tuple survives the token round-trip');
    ck(result.stillThere === null, 'the stored payload is deleted from GM storage once consumed (no orphaned entries)');

    // base64 scheme (the general "any external script" contract) still works alongside it:
    // its JSON goes to Import (#671)
    const base64Result = await page.evaluate(() => {
      const tuples = [{ entityType: 'label', mbid: '04201e6d-c430-4a53-a9a0-56170825fbde', url: 'https://example.com/x', linkTypeId: null }];
      const payload = window.__falconTest.encodeFalconPayload(tuples);
      history.replaceState(null, '', '/?falcon=' + encodeURIComponent(payload));
      return window.__falconTest.parseUrlParam();
    });
    const imported = base64Result && base64Result.importText ? JSON.parse(base64Result.importText) : null;
    ck(imported?.length === 1 && imported[0].entityType === 'label', `base64 scheme still parses correctly alongside the new token scheme (${JSON.stringify(base64Result)})`);
    ck(errs.length === 0, 'no page errors: ' + JSON.stringify(errs.slice(0, 3)));
    await page.close();
  }

  // 2. Per-item remove: clicking a row's remove button deletes just that item.
  {
    const { page, errs } = await freshPage();
    await page.evaluate(() => window.__falconTest.setQueue([
      { id: 'a', entityType: 'artist', mbid: 'd31f76d2-1d8e-4271-8027-148f375979d7', urls: [{ url: 'https://myspace.com/rm1', linkTypeId: null }], name: null, urlResults: null, status: 'queued', error: '' },
      { id: 'b', entityType: 'artist', mbid: '5441c29d-3602-4898-b1a1-b77fa23b8e50', urls: [{ url: 'https://myspace.com/rm2', linkTypeId: null }], name: null, urlResults: null, status: 'queued', error: '' },
    ]));
    await page.click('.falcon-row-remove[data-id="a"]');
    const remaining = await page.evaluate(() => window.__falconTest.getQueue().map(i => i.id));
    console.log('after removing "a":', remaining);
    ck(remaining.length === 1 && remaining[0] === 'b', `removing one row's ✕ leaves only the other item (got ${JSON.stringify(remaining)})`);
    ck(errs.length === 0, 'no page errors: ' + JSON.stringify(errs.slice(0, 3)));
    await page.close();
  }

  // 3. Bulk select + remove: checking two rows and clicking "Remove selected" removes
  // both, leaves the untouched third item, and an 'active' item can't be selected.
  {
    const { page, errs } = await freshPage();
    await page.evaluate(() => window.__falconTest.setQueue([
      { id: 'x', entityType: 'artist', mbid: 'd31f76d2-1d8e-4271-8027-148f375979d7', urls: [{ url: 'https://myspace.com/bulk1', linkTypeId: null }], name: null, urlResults: null, status: 'queued', error: '' },
      { id: 'y', entityType: 'artist', mbid: '5441c29d-3602-4898-b1a1-b77fa23b8e50', urls: [{ url: 'https://myspace.com/bulk2', linkTypeId: null }], name: null, urlResults: null, status: 'failed', error: 'nope' },
      { id: 'z', entityType: 'artist', mbid: 'b31113ab-205d-461b-b431-5d5c52635117', urls: [{ url: 'https://myspace.com/bulk3', linkTypeId: null }], name: null, urlResults: null, status: 'active', error: '' },
    ]));
    const activeDisabled = await page.evaluate(() => document.querySelector('.falcon-row-check[data-id="z"]').disabled);
    ck(activeDisabled, 'an in-progress ("active") item cannot be selected for bulk removal');
    await page.check('.falcon-row-check[data-id="x"]');
    await page.check('.falcon-row-check[data-id="y"]');
    const selCountText = await page.textContent('#falcon-select-count');
    ck((selCountText || '').trim() === '2', `select-count reflects the 2 checked rows ("${selCountText}")`);
    await page.click('#falcon-remove-selected');
    const remaining = await page.evaluate(() => window.__falconTest.getQueue().map(i => i.id));
    console.log('after bulk-remove:', remaining);
    ck(remaining.length === 1 && remaining[0] === 'z', `bulk remove deletes both checked items, leaves the active one untouched (got ${JSON.stringify(remaining)})`);
    // nothing selected: a click does nothing, a right-click clears all but the active item
    await page.evaluate(() => window.__falconTest.setQueue(['p', 'q', 'z'].map(id => (
      { id, entityType: 'artist', mbid: 'd31f76d2-1d8e-4271-8027-148f375979d7', urls: [], name: id, urlResults: null, status: id === 'z' ? 'active' : 'queued', error: '' }))));
    const ids = () => page.evaluate(() => window.__falconTest.getQueue().map(i => i.id).join());
    await page.click('#falcon-remove-selected', { force: true });
    ck(await ids() === 'p,q,z', `a click with nothing selected removes nothing (got ${await ids()})`);
    await page.click('#falcon-remove-selected', { button: 'right', force: true });
    ck(await ids() === 'z', `a right-click clears the queue, the active item stays (got ${await ids()})`);
    ck(errs.length === 0, 'no page errors: ' + JSON.stringify(errs.slice(0, 3)));
    await page.close();
  }

  // 4. Expandable row detail: clicking the ▸ toggle reveals each url (with per-url
  // status once the item has urlResults), collapses again on a second click.
  {
    const { page, errs } = await freshPage();
    await page.evaluate(() => window.__falconTest.setQueue([
      {
        id: 'd1', entityType: 'recording', mbid: 'e42f8e08-3150-4c6c-be5b-4030c29b1bf7',
        urls: [{ url: 'https://www.deezer.com/track/1', linkTypeId: '268' }, { url: 'https://tidal.com/track/1', linkTypeId: '979' }],
        name: null, urlResults: [{ url: 'https://www.deezer.com/track/1', ok: true }, { url: 'https://tidal.com/track/1', ok: false, error: 'This URL is not allowed for recordings.' }],
        status: 'partial', error: 'tidal failed',
      },
    ]));
    const beforeExpand = await page.evaluate(() => document.querySelectorAll('#falcon-queue-list .falcon-row > div').length);
    await page.click('.falcon-row-expand[data-id="d1"]');
    const duringExpand = await page.evaluate(() => document.querySelectorAll('#falcon-queue-list .falcon-row > div').length);
    const urlLines = await page.evaluate(() => document.querySelectorAll("#falcon-queue-list .falcon-row .falcon-ln a[href]").length);   // #663: one .falcon-ln per URL in the form
    ck(duringExpand > beforeExpand && urlLines === 2, `expanding shows one line per url — 2 urls (${urlLines} of ${duringExpand - beforeExpand} new lines)`);
    // #663: each url sits in its own edit box
    const detailText = await page.evaluate(() => document.getElementById('falcon-queue-list').textContent + ' ' + [...document.querySelectorAll('#falcon-queue-list .falcon-link-url')].map(i => i.value).join(' '));
    console.log('detail text after expand:', detailText.replace(/\s+/g, ' ').trim());
    ck(detailText.includes('deezer.com/track/1') && detailText.includes('tidal.com/track/1'), 'expanding the row shows BOTH urls');
    const typeNames = await page.evaluate(() => [...document.querySelectorAll('#falcon-queue-list .falcon-link-type-chg')].map(s => s.selectedOptions[0]?.textContent));   // #663: type badges are combos
    ck(typeNames.includes('free streaming') && typeNames.includes('streaming'), 'each url shows its link type, by name (#663)');
    const errorTitle = await page.evaluate(() => [...document.querySelectorAll('#falcon-queue-list [data-tip]')].map(el => el.dataset.tip).find(t => /not allowed for recordings/.test(t)));
    ck(!!errorTitle, `the failed url's real MB error is shown on hover ("${errorTitle}")`);
    await page.click('.falcon-row-expand[data-id="d1"]');
    const afterCollapse = await page.evaluate(() => document.querySelectorAll('#falcon-queue-list .falcon-row > div').length);
    ck(afterCollapse === beforeExpand, `collapsing again removes the detail rows (before=${beforeExpand}, after=${afterCollapse})`);
    ck(errs.length === 0, 'no page errors: ' + JSON.stringify(errs.slice(0, 3)));
    await page.close();
  }

  // 5. Open in a real tab: clicking ⇗ navigates straight to MB's own seed-url
  // format (the same one Harmony uses) — MB pre-fills the field NATIVELY as the
  // page renders, no JS typing simulation needed, and never clicks submit — the
  // human is expected to review and commit themselves. majkinetor, #467: the old
  // typing-simulation approach took 10+ seconds; this should be near-instant
  // (just the page's own load time).
  {
    const { page, errs } = await freshPage();
    await page.evaluate(() => window.__falconTest.setQueue([
      { id: 'tab1', entityType: 'artist', mbid: 'd31f76d2-1d8e-4271-8027-148f375979d7', urls: [{ url: 'https://myspace.com/opentabtest', linkTypeId: null }], name: null, urlResults: null, status: 'failed', error: 'previously failed' },
    ]));
    const t0 = Date.now();
    const [popup] = await Promise.all([
      context.waitForEvent('page', { timeout: 8000 }),
      page.click('.falcon-row-opentab[data-id="tab1"]'),
    ]);
    ck(/edit-artist\.url\.0\.text=/.test(popup.url()), `opens MB's own seed-url format directly, not a blank edit page (${popup.url()})`);
    await popup.waitForLoadState('domcontentloaded');
    console.log('opened tab url:', popup.url());
    ck(/\/artist\/d31f76d2-1d8e-4271-8027-148f375979d7\/edit/.test(popup.url()), `the new tab opens the entity's real edit page (${popup.url()})`);
    const statusAfterOpen = await page.evaluate(() => window.__falconTest.getQueue()[0].status);
    ck(statusAfterOpen === 'manual', `the queue item is marked 'manual' once opened for hand review (status=${statusAfterOpen})`);
    await popup.waitForFunction(() => {
      const rows = [...document.querySelectorAll('tr.external-link-item')];
      return rows.some(tr => (tr.querySelector('a[href]')?.getAttribute('href') || '') === 'https://myspace.com/opentabtest');
    }, null, { timeout: 12000 }).catch(() => {});
    const elapsed = Date.now() - t0;
    const filled = await popup.evaluate(() => [...document.querySelectorAll('tr.external-link-item a[href]')].some(a => a.getAttribute('href') === 'https://myspace.com/opentabtest'));
    console.log('elapsed ms until filled:', elapsed);
    ck(filled, 'the url is pre-filled by MB itself from the seed url, no JS simulation needed');
    ck(elapsed < 6000, `filling is near-instant — just page load, not 10+s of typing simulation (took ${elapsed}ms)`);
    const stillOnEditPage = /\/edit(?:[?#]|$)/.test(new URL(popup.url()).pathname);
    ck(stillOnEditPage, 'the tab is left on the edit page — nothing was auto-submitted, ready for the human to review and click Enter edit');
    ck(errs.length === 0, 'no page errors: ' + JSON.stringify(errs.slice(0, 3)));
    await popup.close();
    await page.close();
  }

  // 6. buildSeedEditUrl dedupes on url + LINK TYPE, not on url text alone.
  //
  // This assertion used to be the exact opposite, resting on the belief that MB
  // collapses a repeated url text into a single row. Measured on production, that
  // is false: seeding the same url twice under two different link_type_ids
  // renders BOTH relationships natively (selects read ["254","979"], 6/6 items).
  //
  // The wrong belief had a real cost. Collapsing the pair here forced Falcon to
  // bolt the second type on afterwards, by clicking MB's "Add another
  // relationship" and poking the new <select> — and that is what froze Firefox on
  // #467. A same-origin iframe shares its parent's main thread, so MB's re-render
  // storm over an already-rendered row blocked the whole tab in 30-46s chunks.
  // The identical batch of 6 dual-type items went from 297s (frozen, 1 of 6
  // submitted) to 12s with all 6 committed and zero main-thread stalls.
  //
  // Duplicates of the SAME (url, type) pair still collapse — those are genuinely
  // redundant.
  {
    const { page, errs } = await freshPage();
    const seedUrl = await page.evaluate(() => window.__falconTest.buildSeedEditUrl({
      entityType: 'recording', mbid: 'e42f8e08-3150-4c6c-be5b-4030c29b1bf7', note: 'a note',
      urls: [
        { url: 'https://sagason.bandcamp.com/track/dual', linkTypeId: '268' },
        { url: 'https://sagason.bandcamp.com/track/dual', linkTypeId: '254' },
        { url: 'https://sagason.bandcamp.com/track/dual', linkTypeId: '268' },
      ],
    }));
    console.log('dedup seed url:', seedUrl);
    const params = new URL(seedUrl).searchParams;
    ck(params.get('edit-recording.url.0.text') === 'https://sagason.bandcamp.com/track/dual' && params.get('edit-recording.url.0.link_type_id') === '268', 'the first occurrence of a duplicate url keeps its type');
    ck(params.get('edit-recording.url.1.text') === 'https://sagason.bandcamp.com/track/dual' && params.get('edit-recording.url.1.link_type_id') === '254', `the same url under a DIFFERENT type gets its own seed slot, so MB renders both natively (got "${params.get('edit-recording.url.1.text')}" / type ${params.get('edit-recording.url.1.link_type_id')})`);
    ck(params.get('edit-recording.url.2.text') === null, `but an exact repeat of the same (url, type) pair is still collapsed (got "${params.get('edit-recording.url.2.text')}")`);
    ck(params.get('edit-recording.edit_note') === 'a note', 'the edit note is seeded too');
    ck(errs.length === 0, 'no page errors: ' + JSON.stringify(errs.slice(0, 3)));
    await page.close();
  }
});
