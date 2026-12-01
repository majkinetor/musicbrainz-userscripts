import { test, check, until, attachShot, answerGm, PROD } from '../../../dev/test/harness.mjs';

// Lagos Disco Inferno: every recording has a Spotify link
const ID = '20d82991-89d9-4143-9f7e-5989e73759e7';
const REL = PROD + '/release/' + ID;

// the playlist's ListenBrainz hearts and the skip of hated tracks; ListenBrainz is answered here, nothing reaches it
test.describe('ListenBrainz loves and hates in the player', () => {
  test.use({
    profile: 'fresh',
    gm: { name: 'Event Horizon', persist: true, values: { playerStallOff: true, view: { on: true, player: true, playerHated: true }, lbToken: 'test-token', lbUser: { tok: 'test-token', name: 'eh-tester' } } },
    pageErrors: ['No valid solution has been found to play this item'],
  });

  test('hearts mark loves and hates, a click changes them, and next skips a hated track', { tag: '@prod' }, async ({ page, context, inject }, testInfo) => {
    let rids = [];
    const reads = [], writes = [];
    // what ListenBrainz holds, newest first, as the writes change it
    let fb = [];
    answerGm(context, ({ url, method, data }) => {
      if (!/api\.listenbrainz\.org/.test(url)) return null;
      if (/get-feedback/.test(url)) {
        reads.push(url);
        return { status: 200, body: JSON.stringify({ count: fb.length, total_count: fb.length, offset: 0, feedback: fb }) };
      }
      if (/recording-feedback/.test(url) && method === 'POST') {
        const w = JSON.parse(data); writes.push(w);
        fb = fb.filter(x => x.recording_mbid !== w.recording_mbid);
        if (w.score) fb.unshift({ created: 1700000100 + writes.length, recording_mbid: w.recording_mbid, score: w.score });
        return { status: 200, body: '{"status":"ok"}' };
      }
      // the loved tracks' details: a name is all the queue needs
      if (/metadata\/recording/.test(url) && method === 'POST') {
        const ids = JSON.parse(data).recording_mbids || [];
        return { status: 200, body: JSON.stringify(Object.fromEntries(ids.map((id, k) => [id, { recording: { name: 'Loved ' + k, length: 200000 }, artist: { name: 'Someone' }, release: {} }]))) };
      }
      return { status: 200, body: '{}' };
    });
    await page.goto(REL);
    await inject('event_horizon');
    // the recordings in track order, from the queue the release would play
    rids = await until(() => page.evaluate(() => [...new Set([...document.querySelectorAll('.tr a[href*="/recording/"]')].map(a => (a.getAttribute('href').match(/recording\/([0-9a-f-]{36})/) || [])[1]).filter(Boolean))]), v => v.length >= 5);
    check(rids.length >= 5, 'the release has five tracks or more: ' + rids.length);
    fb = [{ created: 1700000002, recording_mbid: rids[2], score: 1 }, { created: 1700000001, recording_mbid: rids[1], score: -1 }];
    await page.locator('button[data-playall]').click();
    const state = () => page.evaluate(() => window.__ehPlayerTest.state());
    check(await until(async () => (await state()).i, i => i === 0) === 0, 'the first track plays');
    await until(() => reads.length, n => n >= 1);
    check(reads.length === 1, 'one request reads the feedback: ' + reads.length);

    await page.locator('#eh-ply [data-ply="list"]').click();
    const menu = page.locator('#eh-ply-menu');
    check(await until(() => menu.locator('.qv').count(), n => n === rids.length) === rids.length, 'every row has a heart');
    check(await until(() => menu.locator('.qv.hate').count(), n => n === 1) === 1, 'one hated');
    check(await menu.locator('.qv.on').count() === 1, 'one loved');
    check(await menu.locator(`.qv.hate[data-qv="${rids[1]}"]`).count() === 1, 'the hated one is the second track');
    await attachShot(testInfo, menu, 'playlist hearts');

    // a click on a heart loves the track and doesn't play its row
    await menu.locator(`.qv[data-qv="${rids[3]}"]`).click({ force: true });
    check(await until(() => writes.length, n => n === 1) === 1, 'a click sends one feedback');
    check(writes[0] && writes[0].recording_mbid === rids[3] && writes[0].score === 1, 'a click loves: ' + JSON.stringify(writes[0]));
    check(await menu.locator(`.qv.on[data-qv="${rids[3]}"]`).count() === 1, 'the heart shows the love');
    check((await state()).i === 0, 'the row did not play');
    // a right-click hates; the same click on a hated track takes it back
    await menu.locator(`.qv[data-qv="${rids[4]}"]`).click({ button: 'right', force: true });
    check(await until(() => writes.length, n => n === 2) === 2 && writes[1].score === -1, 'a right-click hates');
    check(await menu.locator('.qi').count() === rids.length, 'the right-click removed no track');
    await menu.locator(`.qv[data-qv="${rids[4]}"]`).click({ button: 'right', force: true });
    check(await until(() => writes.length, n => n === 3) === 3 && writes[2].score === 0, 'a second right-click takes the hate back');
    await page.keyboard.press('Escape');

    // next passes over the hated second track
    await page.locator('#eh-ply [data-ply="next"]').click();
    check(await until(async () => (await state()).i, i => i !== 0) === 2, 'next skips the hated track');

    // the loved tracks as a new playlist, newest love first
    await page.locator('#eh-ply [data-ply="lb"]').click();
    await page.locator('#eh-ply-menu [data-m="lb"]').click();
    await page.locator('#eh-ply-menu [data-m="loved"]').click();
    const lovedQ = await until(async () => (await state()).q.map(t => t.rid).join(','), v => v.split(',').length === 2, { timeout: 30_000 });
    check(lovedQ === [rids[3], rids[2]].join(','), 'the loved tracks play, newest first: ' + lovedQ);
  });
});
