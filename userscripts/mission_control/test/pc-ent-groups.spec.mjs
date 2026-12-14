// Platform Check's Artists section groups its links under one heading per artist, as the confirmation
// window does: the heading names the artist, its rows only the platform; a click on the heading takes
// that artist's links in or leaves them out. A stand-in PC answers the probe.
import { test, check } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Mission Control' } });

const RELEASE = 'e91b84a9-6b98-4d64-b4fc-753a9c674c4c';   // any sandbox release: the findings are the stand-in's

test('artist links grouped by artist', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#content table.medium');
  await inject('mission_control', { waitFor: '__mcTest' });
  await page.evaluate(() => {
    const send = (t, d) => document.dispatchEvent(new CustomEvent(t, { detail: JSON.stringify(d) }));
    const a = n => ({ type: 'artist', mbid: 'a' + n, name: 'Artist ' + n });
    const findings = [1, 2].flatMap(n => [['spotify', 'Spotify'], ['deezer', 'Deezer']].map(([k, p]) =>
      ({ key: 'ent:artist:a' + n + ':' + k, icon: k, name: 'Artist ' + n + ' · ' + p, url: 'https://example.com/' + k + '/' + n, state: 'new', entity: a(n) })));
    document.addEventListener('mc:probe', e => {
      const d = JSON.parse(e.detail);
      setTimeout(() => send('mc:findings', { id: 'pc', run: d.run, findings }), 50);
    });
    send('mc:provider', { id: 'pc', name: 'Platform Check', version: 1, capabilities: ['probe', 'apply'] });
  });
  await page.click('#mc-launch');
  await page.waitForSelector('#mc-root');
  await page.click('#mc-root [data-act="probe"]');
  await page.waitForSelector('#mc-root [data-card="pc"] .mc-egrp');

  const card = page.locator('#mc-root [data-card="pc"]');
  const heads = await card.locator('.mc-egrp .t').allTextContents();
  check(heads.join('|') === 'Artist 1|Artist 2', `one heading per artist (${heads.join('|')})`);
  const t = await card.locator('.mc-line[data-key="ent:artist:a1:deezer"] .t').textContent();
  check(t === 'Deezer', `a row names only the platform (${t})`);
  const order = await card.locator('.mc-egrp, .mc-line[data-key^="ent:"]').evaluateAll(els => els.map(e => e.dataset.ent || e.dataset.key).join(','));
  check(order === 'a1,ent:artist:a1:spotify,ent:artist:a1:deezer,a2,ent:artist:a2:spotify,ent:artist:a2:deezer', `rows under their artist (${order})`);

  const on = () => card.locator('.mc-line.on[data-key^="ent:artist:"]').evaluateAll(els => els.map(e => e.dataset.key).sort().join(','));
  check((await on()).split(',').length === 4, 'all start taken in');
  await card.locator('.mc-egrp[data-ent="a1"]').click();
  await page.waitForFunction(() => document.querySelectorAll('#mc-root [data-card="pc"] .mc-line.on[data-key^="ent:artist:"]').length === 2);
  check((await on()) === 'ent:artist:a2:deezer,ent:artist:a2:spotify', `the heading left only its artist's links out (${await on()})`);
  await card.locator('.mc-egrp[data-ent="a1"]').click();
  await page.waitForFunction(() => document.querySelectorAll('#mc-root [data-card="pc"] .mc-line.on[data-key^="ent:artist:"]').length === 4);
  await card.locator('.mc-sub[data-sub="artist"]').screenshot({ path: 'test-results/pc-ent-groups.png', scale: 'css' }).catch(() => {});
});
