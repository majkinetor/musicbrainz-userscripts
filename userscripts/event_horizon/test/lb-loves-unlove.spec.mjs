import { test, expect, requireLogin, mbJson, answerGm, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon', persist: true, values: { lbLovesColl: null, lbToken: 'test-token', lbUser: { tok: 'test-token', name: 'eh-tester' } } } });

// a row of the ListenBrainz Loves collection has Remove love on hover: it takes the love back on ListenBrainz
// (answered here, nothing reaches it) and removes the row from the collection
test('Remove love on a loves collection row', { tag: ['@sandbox', '@login'] }, async ({ page, context, inject }, testInfo) => {
  const mb = 'https://test.musicbrainz.org';
  const writes = [];
  answerGm(context, ({ url, method, data }) => {
    if (!/api\.listenbrainz\.org/.test(url)) return null;
    if (/recording-feedback/.test(url) && method === 'POST') { writes.push(JSON.parse(data)); return { status: 200, body: '{"status":"ok"}' }; }
    return { status: 200, body: '{}' };
  });
  await page.goto(mb); await requireLogin(page);
  const created = await page.request.post(`${mb}/collection/create`, { form: { 'edit-list.name': 'ListenBrainz Loves', 'edit-list.type_id': '12', 'edit-list.description': 'Automated sandbox test: Remove love' } });
  const gid = created.url().match(/\/collection\/([0-9a-f-]{36})/)?.[1];
  expect(gid).toBeTruthy();
  try {
    const found = await mbJson(`${mb}/ws/2/recording?artist=89ad4ac3-39f7-470e-963a-56509c546377&limit=2&fmt=json`);
    const rids = found.recordings.map(r => r.id);
    expect(rids).toHaveLength(2);
    for (const rid of rids) {
      await page.goto(`${mb}/recording/${rid}`);
      const href = await page.locator(`a[href*="/collection/${gid}/collection_collaborator/add"]`).first().getAttribute('href');
      const status = await page.evaluate(async href => { const u = new URL(href, location.origin); return (await fetch(u.pathname, { method: 'POST', body: u.searchParams, credentials: 'include' })).status; }, href);
      expect(status).toBe(200);
    }
    await page.goto(`${mb}/collection/${gid}`);
    await inject('event_horizon');
    const rows = page.locator('#app tr[data-colrm]');
    await expect(rows).toHaveCount(2);
    await expect(page.locator('#app [data-lbunlove]')).toHaveCount(2);
    const row = rows.first(), ul = row.locator('[data-lbunlove]'), rid = await ul.getAttribute('data-lbunlove');
    expect(rids).toContain(rid);
    await row.hover();
    await expect(row.locator('td.crm-x')).toHaveCSS('opacity', '1');
    await attachShot(testInfo, page.locator('#app .ed-t'), 'remove love on hover');
    const name = (await row.locator('a[href*="/recording/"]').allTextContents()).map(t => t.trim()).find(Boolean);
    // the theme follows the page's background, which a dark userstyle sets; here it is set directly
    await page.evaluate(() => document.documentElement.setAttribute('data-eh-theme', 'dark'));
    await ul.click();
    // the toast names the track, not its MBID, dark on the dark theme
    const toast = page.locator('#toast');
    await expect(toast).toContainText(name);
    await expect(toast).toHaveCSS('background-color', 'rgb(44, 36, 52)');
    await attachShot(testInfo, toast, 'toast');
    await expect(rows).toHaveCount(1);
    expect(writes).toEqual([{ recording_mbid: rid, score: 0 }]);
    await expect(page.locator(`#app [data-lbunlove="${rid}"]`)).toHaveCount(0);
  } finally { await page.request.post(`${mb}/collection/${gid}/own_collection/delete`, { form: {} }); }
});
