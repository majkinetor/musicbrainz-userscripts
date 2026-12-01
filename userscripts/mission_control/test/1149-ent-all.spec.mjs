// #1149: the Artists and Labels sub-headings of Platform Check's card carry a barcode lane's "take all in":
// all taken in, a click leaves them all out; else a click takes them all in. Never an unsure or withheld
// link. A stand-in PC answers the probe.
import { test, check } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Mission Control' } });

const RELEASE = 'e91b84a9-6b98-4d64-b4fc-753a9c674c4c';   // any sandbox release: the findings are the stand-in's

test('#1149: take all artist links in and out', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#content table.medium');
  await inject('mission_control', { waitFor: '__mcTest' });
  await page.evaluate(() => {
    const send = (t, d) => document.dispatchEvent(new CustomEvent(t, { detail: JSON.stringify(d) }));
    const a = n => ({ type: 'artist', mbid: 'a' + n, name: 'Artist ' + n });
    const findings = [
      { key: 'deezer', name: 'Deezer', url: 'https://www.deezer.com/album/1', state: 'new', barcode: '0123' },
      ...[1, 2, 3].map(n => ({ key: 'ent:artist:a' + n + ':sp', icon: 'spotify', name: 'Artist ' + n + ' · Spotify', url: 'https://open.spotify.com/artist/' + n, state: 'new', entity: a(n) })),
      { key: 'ent:artist:a4:am', icon: 'audiomack', name: 'Artist 4 · Audiomack', url: 'https://audiomack.com/a4', state: 'unsure', why: 'an account that may be the artist or the label', entity: a(4) },
      { key: 'ent:label:l1:bp', icon: 'beatport', name: 'Blue Note · Beatport', url: 'https://www.beatport.com/label/x/1', state: 'unsure', entity: { type: 'label', mbid: 'l1', name: 'Blue Note' } }];
    document.addEventListener('mc:probe', e => {
      const d = JSON.parse(e.detail);
      setTimeout(() => send('mc:findings', { id: 'pc', run: d.run, findings }), 50);
    });
    send('mc:provider', { id: 'pc', name: 'Platform Check', version: 1, capabilities: ['probe', 'apply'] });
  });
  await page.click('#mc-launch');
  await page.waitForSelector('#mc-root');
  await page.click('#mc-root [data-act="probe"]');
  await page.waitForSelector('#mc-root [data-card="pc"] .mc-sub[data-sub="artist"]');

  const card = page.locator('#mc-root [data-card="pc"]');
  const btn = card.locator('.mc-sub[data-sub="artist"] [data-act="ent-all"]');
  const sure = '.mc-line.on[data-key^="ent:artist:"]:not([data-key$=":am"])';
  const onCount = () => card.locator(sure).count();
  const unsureOn = () => card.locator('.mc-line.on[data-key="ent:artist:a4:am"]').count();
  const waitOn = n => page.waitForFunction(([s, n]) => document.querySelectorAll('#mc-root [data-card="pc"] ' + s).length === n, [sure, n]);
  check(await card.locator('.mc-sub[data-sub="label"] [data-act="ent-all"]').count() === 0, 'only an unsure label link: no button on Labels');
  check(await onCount() === 3 && (await btn.textContent()) === '✓ all taken in', `the sure artists start taken in (${await onCount()}, ${await btn.textContent()})`);
  check(await unsureOn() === 0, 'the unsure artist starts left out');
  // the same look as a lane's button
  const font = l => l.evaluate(b => getComputedStyle(b).fontSize + ' ' + getComputedStyle(b).textTransform);
  const lane = page.locator('#mc-root [data-act="lane-all"]').first();
  const box = async l => { const r = await l.boundingBox(); return [await font(l), Math.round(r.height)].join(' '); };
  check((await box(btn)) === (await box(lane)), `the same size as a lane's button (${await box(btn)} vs ${await box(lane)})`);
  const inRow = await btn.evaluate(b => { const r = b.getBoundingClientRect(), p = b.closest('.mc-sub').getBoundingClientRect(); return r.top >= p.top && r.bottom <= p.bottom; });
  check(inRow, 'inside its heading row');

  await btn.click();
  await waitOn(0);
  check((await btn.textContent()) === 'take all in', 'all left out, the button says take all in');

  await card.locator('.mc-line[data-key="ent:artist:a2:sp"]').click();
  await waitOn(1);
  check((await btn.textContent()) === '1 of 3 · take all', `one taken in by hand (${await btn.textContent()})`);
  await btn.click();
  await waitOn(3);
  check((await btn.textContent()) === '✓ all taken in', 'take all takes the rest in');
  check(await unsureOn() === 0, 'but never the unsure one');
  await card.locator('.mc-sub[data-sub="artist"]').screenshot({ path: 'test-results/1149-ent-all.png', scale: 'css' }).catch(() => {});
});
