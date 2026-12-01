import { test, check, until, answerGm, requireLogin, SANDBOX } from '../../../dev/test/harness.mjs';

// The loved playlist keeps the MusicBrainz collection "ListenBrainz Loves" in step with ListenBrainz: it adds the loves the
// collection lacks and removes the ones taken back, then takes every track's links from the collection.
// ListenBrainz is answered here; the collection is a real one on the sandbox.
test.describe('the ListenBrainz Loves collection', () => {
  test.use({
    gm: { name: 'Event Horizon', persist: true, values: { playerStallOff: true, view: { on: true, player: true }, lbToken: 'test-token', lbUser: { tok: 'test-token', name: 'eh-tester' } } },
    pageErrors: ['No valid solution has been found to play this item'],
  });

  test('loves are added to the collection, and a love taken back is removed', { tag: '@login' }, async ({ page, context, inject }) => {
    test.setTimeout(240_000);
    let loves = [];
    answerGm(context, ({ url, data }) => {
      if (!/api\.listenbrainz\.org/.test(url)) return null;
      if (/get-feedback/.test(url)) return { status: 200, body: JSON.stringify({ count: loves.length, total_count: loves.length, offset: 0, feedback: loves.map((r, k) => ({ created: 1700000000 - k, recording_mbid: r, score: 1 })) }) };
      if (/metadata\/recording/.test(url)) {
        const ids = JSON.parse(data).recording_mbids || [];
        return { status: 200, body: JSON.stringify(Object.fromEntries(ids.map((id, k) => [id, { recording: { name: 'Loved ' + k, length: 200000 }, artist: { name: 'Someone' }, release: {} }]))) };
      }
      return { status: 200, body: '{"status":"ok"}' };
    });
    await page.goto(SANDBOX + '/recording/b1a9c0e9-d987-4042-ae91-78d6a3267d69');
    await requireLogin(page);
    await inject('event_horizon');
    const rids = await until(() => page.evaluate(async () => {
      const r = await fetch('/ws/2/release/54b7bca2-7ed6-4484-bdd3-fe35a3f33dda?inc=recordings&fmt=json');
      return r.ok ? [...new Set((await r.json()).media.flatMap(m => m.tracks.map(t => t.recording.id)))] : [];
    }), v => v.length >= 4, { timeout: 60_000 });
    // the collection's recordings, read past every cache
    const held = () => page.evaluate(async () => {
      const me = decodeURIComponent(document.querySelector('a[href*="/user/"]').getAttribute('href').split('/user/')[1].split('/')[0]);
      const j = await (await fetch(`/ws/2/collection?editor=${encodeURIComponent(me)}&inc=user-collections&limit=100&fmt=json`, { cache: 'no-store' })).json();
      const c = (j.collections || []).find(x => x.name === 'ListenBrainz Loves' && x['entity-type'] === 'recording');
      if (!c) return 'none';
      const r = await (await fetch(`/ws/2/recording?collection=${c.id}&limit=100&fmt=json`, { cache: 'no-store' })).json();
      return (r.recordings || []).map(x => x.id).sort().join(',');
    });
    const state = () => page.evaluate(() => window.__ehPlayerTest.state());

    loves = rids.slice(0, 4);
    await page.evaluate(() => window.__ehPlayerTest.loved());
    check(await until(async () => (await state()).q.length, n => n === 4, { timeout: 120_000 }) === 4, 'four loved tracks play');
    check((await state()).q.every(t => !t.lazy), 'every track has its links from the collection');
    check(await until(held, v => v === loves.slice().sort().join(','), { timeout: 60_000 }) === loves.slice().sort().join(','), 'the collection holds the four loves');

    // one love taken back on ListenBrainz
    loves = rids.slice(0, 3);
    await page.evaluate(() => window.__ehPlayerTest.loved());
    check(await until(async () => (await state()).q.length, n => n === 3, { timeout: 120_000 }) === 3, 'three loved tracks play');
    check(await until(held, v => v === loves.slice().sort().join(','), { timeout: 60_000 }) === loves.slice().sort().join(','), 'the love taken back left the collection');
  });
});
