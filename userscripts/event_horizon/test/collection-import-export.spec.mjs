import { test, expect, pristine, requireLogin, attachShot } from '../../../dev/test/harness.mjs';
import { readFileSync } from 'node:fs';

test.use({ gm: { name: 'Event Horizon', persist: true } });

// #1145: Import/Export in a collection's header menu adds a file's entities, then exports them all
test('a collection imports a CSV and exports CSV and JSON', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  const mb = 'https://test.musicbrainz.org';
  await page.goto(mb);
  await requireLogin(page);
  const { mbid: a1 } = await pristine(page, 'artist');
  const { mbid: a2 } = await pristine(page, 'artist');
  const name = 'EH import export ' + Date.now();
  // an artist collection made through MusicBrainz's form
  const r = await page.request.post(mb + '/collection/create', { form: { 'edit-list.name': name, 'edit-list.type_id': '8', 'edit-list.description': 'Automated sandbox test for #1145' } });
  const gid = r.url().match(/\/collection\/([0-9a-f-]{36})/)?.[1];
  expect(gid, await r.text()).toBeTruthy();
  try {
    // the first artist goes in by hand: the import finds it there and adds only the second
    let put;
    for (let k = 0; k < 4; k++) { put = await page.request.put(`${mb}/ws/2/collection/${gid}/artists/${a1}?client=eh-test`); if (put.status() !== 503) break; await page.waitForTimeout(3000); }
    expect(put.ok(), await put.text()).toBeTruthy();
    await page.goto(`${mb}/collection/${gid}`);
    await inject('event_horizon');
    await page.locator('#app .kicker .acts .eh-more>summary').click();
    const item = page.locator('#app [data-colio]');
    await expect(item).toBeVisible();
    await item.click();
    const dlg = page.locator('#eh-colio');
    await expect(dlg).toBeVisible();
    const csv = `name,mbid\r\n"First, artist",${a1}\r\nSecond,https://musicbrainz.org/artist/${a2}\r\nRelease,https://musicbrainz.org/release/${a1}\r\n`;
    await dlg.locator('input[type=file]').setInputFiles({ name: 'artists.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
    await expect(dlg.locator('.eh-cio-st')).toContainText('2 MBIDs, 1 already in the collection');
    await attachShot(testInfo, page, 'import-ready');
    await dlg.locator('[data-cio-add]').click();
    await expect(dlg.locator('.eh-cio-st')).toContainText('Added 1 to the collection');
    const html = await (await page.request.get(`${mb}/collection/${gid}`)).text();
    expect(html).toContain(`/artist/${a1}`);
    expect(html).toContain(`/artist/${a2}`);
    await expect(page.locator(`#app a[href$="/artist/${a2}"]`).first()).toBeVisible();
    const exp = async f => {
      const [dl] = await Promise.all([page.waitForEvent('download'), dlg.locator(`[data-cio-exp="${f}"]`).click()]);
      expect(dl.suggestedFilename()).toBe(`${name}.${f}`);
      return readFileSync(await dl.path(), 'utf8');
    };
    const j = JSON.parse(await exp('json'));
    expect(j.collection).toMatchObject({ mbid: gid, name, entity: 'artist' });
    expect(j.items.map(x => x.mbid).sort()).toEqual([a1, a2].sort());
    expect(j.items.every(x => x.name)).toBe(true);
    const lines = (await exp('csv')).replace(/^﻿/, '').trim().split(/\r\n/);
    expect(lines[0]).toMatch(/^mbid,name(,|$)/);
    expect(lines.slice(1).map(l => l.split(',')[0]).sort()).toEqual([a1, a2].sort());
    await attachShot(testInfo, page, 'exported');
  } finally {
    await page.request.post(`${mb}/collection/${gid}/own_collection/delete`, { form: {} });
  }
});
