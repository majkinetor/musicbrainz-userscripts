// #1149: the Artists and Labels sub-headings of Platform Check's card take every link of the section
// out in one click (they start taken in), and all in again. A section with one link has no button.
// A stand-in PC answers the probe.
import { test, check } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Mission Control' } });

const RELEASE = 'e91b84a9-6b98-4d64-b4fc-753a9c674c4c';   // any sandbox release: the findings are the stand-in's

test('#1149: take all artist links out and in', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#content table.medium');
  await inject('mission_control', { waitFor: '__mcTest' });
  await page.evaluate(() => {
    const send = (t, d) => document.dispatchEvent(new CustomEvent(t, { detail: JSON.stringify(d) }));
    const a = n => ({ type: 'artist', mbid: 'a' + n, name: 'Artist ' + n });
    const findings = [
      { key: 'deezer', name: 'Deezer', url: 'https://www.deezer.com/album/1', state: 'new' },
      ...[1, 2, 3].map(n => ({ key: 'ent:artist:a' + n + ':sp', icon: 'spotify', name: 'Artist ' + n + ' · Spotify', url: 'https://open.spotify.com/artist/' + n, state: 'new', entity: a(n) })),
      { key: 'ent:label:l1:bp', icon: 'beatport', name: 'Blue Note · Beatport', url: 'https://www.beatport.com/label/x/1', state: 'new', entity: { type: 'label', mbid: 'l1', name: 'Blue Note' } }];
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
  const artistsOn = () => card.locator('.mc-line.on[data-key^="ent:artist:"]').count();
  const otherOn = () => card.locator('.mc-line.on:not([data-key^="ent:artist:"])').count();
  check(await card.locator('.mc-sub[data-sub="label"] [data-act="ent-all"]').count() === 0, 'one label link: no button on Labels');
  check(await artistsOn() === 3 && (await btn.textContent()) === 'take all out', `the artists start taken in, the button says take all out (${await artistsOn()}, ${await btn.textContent()})`);
  const others = await otherOn();

  await btn.click();
  await page.waitForFunction(() => !document.querySelector('#mc-root [data-card="pc"] .mc-line.on[data-key^="ent:artist:"]'));
  check((await btn.textContent()) === 'take all in', 'all artist links left out, the button says take all in');
  check(await otherOn() === others, 'the release and label links keep their state');

  // one taken in by hand: the button takes the rest out again, not in
  await card.locator('.mc-line[data-key="ent:artist:a2:sp"]').click();
  await page.waitForFunction(() => document.querySelectorAll('#mc-root [data-card="pc"] .mc-line.on[data-key^="ent:artist:"]').length === 1);
  check((await btn.textContent()) === 'take all out', 'one taken in: the button still takes all out');
  await btn.click();
  await page.waitForFunction(() => !document.querySelector('#mc-root [data-card="pc"] .mc-line.on[data-key^="ent:artist:"]'));

  await btn.click();
  await page.waitForFunction(() => document.querySelectorAll('#mc-root [data-card="pc"] .mc-line.on[data-key^="ent:artist:"]').length === 3);
  check((await btn.textContent()) === 'take all out', 'all taken in again');
});
