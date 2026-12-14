// A right-click on an artist's line in Platform Check's card opens every artist's line, or folds them all
// when it was open, as its own click would; its tooltip says so. A stand-in PC answers the probe.
import { test, check } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Mission Control' } });

const RELEASE = 'e91b84a9-6b98-4d64-b4fc-753a9c674c4c';   // any sandbox release: the findings are the stand-in's

test('right-click opens or folds every artist', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  await page.goto(`https://test.musicbrainz.org/release/${RELEASE}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#content table.medium');
  await inject('mission_control', { waitFor: '__mcTest' });
  await page.evaluate(() => {
    const send = (t, d) => document.dispatchEvent(new CustomEvent(t, { detail: JSON.stringify(d) }));
    const findings = [1, 2, 3].map(n => ({ key: 'ent:artist:a' + n + ':sp', icon: 'spotify', name: 'Artist ' + n + ' · Spotify', url: 'https://open.spotify.com/artist/' + n, state: 'new', entity: { type: 'artist', mbid: 'a' + n, name: 'Artist ' + n } }))
      .concat({ key: 'ent:label:l1:sp', icon: 'spotify', name: 'Label · Spotify', url: 'https://open.spotify.com/artist/9', state: 'new', entity: { type: 'label', mbid: 'l1', name: 'Label' } });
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
  const tip = await card.locator('.mc-egrp[data-ent="a2"]').getAttribute('data-tip');
  check(/Right-click: open them all/.test(tip), `the tooltip names the right-click (${tip})`);
  const rows = sel => page.evaluate(s => document.querySelectorAll('#mc-root [data-card="pc"] ' + s).length, sel);
  await card.locator('.mc-egrp[data-ent="a2"] .mc-tri').click({ button: 'right' });
  await page.waitForFunction(() => document.querySelectorAll('#mc-root [data-card="pc"] .mc-line[data-key^="ent:artist:"]').length === 3);
  check(await rows('.mc-line[data-key^="ent:label:"]') === 0, 'the labels stay folded');
  check(/Right-click: fold them all/.test(await card.locator('.mc-egrp[data-ent="a1"]').getAttribute('data-tip')), 'open, the tooltip says fold them all');
  await card.locator('.mc-egrp[data-ent="a3"]').click({ button: 'right', position: { x: 4, y: 4 } });
  await page.waitForFunction(() => document.querySelectorAll('#mc-root [data-card="pc"] .mc-line[data-key^="ent:"]').length === 0);
});
