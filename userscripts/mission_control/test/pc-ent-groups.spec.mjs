// Platform Check's Artists section groups its links by artist, as a barcode's lanes do: one folded line per
// artist (its name, its platforms' icons, its own take all), a click opens it into rows that name only the
// platform, as the confirmation window does. A stand-in PC answers the probe.
import { test, check } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Mission Control' } });

const RELEASE = 'e91b84a9-6b98-4d64-b4fc-753a9c674c4c';   // any sandbox release: the findings are the stand-in's

test('artist links grouped by artist, folded like a barcode lane', { tag: ['@sandbox'] }, async ({ page, inject }) => {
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
  const heads = await card.locator('.mc-egrp .mc-ename').allTextContents();
  check(heads.join('|') === 'Artist 1|Artist 2', `one line per artist (${heads.join('|')})`);
  check(await card.locator('.mc-line[data-key^="ent:"]').count() === 0, 'folded at first: no rows');
  check(await card.locator('.mc-egrp[data-ent="a1"] .mc-ti.on').count() === 2, "the folded line shows the artist's platforms, taken in");

  const on = () => card.locator('.mc-ti.on[data-key^="ent:artist:"]').evaluateAll(els => els.map(e => e.dataset.key).sort().join(','));
  await card.locator('.mc-egrp[data-ent="a1"] [data-act="ent-all"]').click();
  await page.waitForFunction(() => document.querySelectorAll('#mc-root [data-card="pc"] .mc-ti.on').length === 2);
  check((await on()) === 'ent:artist:a2:deezer,ent:artist:a2:spotify', `its take all leaves only its links out (${await on()})`);
  await card.locator('.mc-egrp[data-ent="a1"] [data-act="ent-all"]').click();
  await page.waitForFunction(() => document.querySelectorAll('#mc-root [data-card="pc"] .mc-ti.on').length === 4);

  // an icon: a click takes it in or leaves it out, a right-click opens its link in a new tab
  const ti = card.locator('.mc-egrp[data-ent="a1"] .mc-ti').first();
  const url = await ti.getAttribute('data-url');
  check(!!url && /Right-click: open in a new tab/.test(await ti.getAttribute('data-tip')), `an icon carries its link and says right-click opens it (${url})`);
  const [pop] = await Promise.all([page.waitForEvent('popup'), ti.click({ button: 'right' })]);
  await pop.waitForLoadState('commit').catch(() => {});
  check(pop.url() === url || pop.url().startsWith(url.split('?')[0]), `right-click opens it (${pop.url()})`);
  await pop.close();
  check(await card.locator('.mc-ti.on').count() === 4, 'and leaves the picks as they were');

  await card.locator('.mc-egrp[data-ent="a1"] .mc-tri').click();
  await page.waitForSelector('#mc-root [data-card="pc"] .mc-line[data-key="ent:artist:a1:deezer"]');
  const t = await card.locator('.mc-line[data-key="ent:artist:a1:deezer"] .t').textContent();
  check(t === 'Deezer', `an open row names only the platform (${t})`);
  check(await card.locator('.mc-line[data-key^="ent:artist:a2"]').count() === 0, 'the other artist stays folded');
  await card.screenshot({ path: 'test-results/pc-ent-groups.png', scale: 'css' }).catch(() => {});
});
