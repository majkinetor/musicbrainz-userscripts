import { test, expect, requireLogin, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon' } });

// the user's ListenBrainz Loves collection gets the loves cover and a Sync with ListenBrainz link; another collection neither
test('the loves collection shows its cover and the Sync link', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  const mb = 'https://test.musicbrainz.org';
  await page.goto(mb);
  await requireLogin(page);
  const made = [];
  const make = async name => {
    const r = await page.request.post(mb + '/collection/create', { form: { 'edit-list.name': name, 'edit-list.type_id': '12', 'edit-list.description': 'Automated sandbox test: the loves collection' } });
    const gid = r.url().match(/\/collection\/([0-9a-f-]{36})/)?.[1];
    expect(gid, await r.text()).toBeTruthy();
    made.push(gid);
    return gid;
  };
  try {
    const loves = await make('ListenBrainz Loves');
    await page.goto(`${mb}/collection/${loves}`);
    await inject('event_horizon');
    const cover = page.locator('#app .colh .eh-lbcov svg');
    await expect(cover).toBeVisible();
    expect(await cover.locator('path').count()).toBe(5);
    await expect(page.locator('#app .colh .col-nav [data-lbsync]')).toContainText('Sync with ListenBrainz');
    await attachShot(testInfo, page, 'loves');
    const other = await make('EH not loves ' + Date.now());
    await page.goto(`${mb}/collection/${other}`);
    await inject('event_horizon');
    await expect(page.locator('#app .colh')).toBeVisible();
    await expect(page.locator('#app .eh-lbcov, #app [data-lbsync]')).toHaveCount(0);
  } finally {
    for (const gid of made) await page.request.post(`${mb}/collection/${gid}/own_collection/delete`, { form: {} });
  }
});
