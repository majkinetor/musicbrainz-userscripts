import { test, expect, check, until, pristine, requireLogin, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon', persist: true } });

// #1182: a link to something in your collections gets the collection marker; leaving the collection out under Markers on your collections page removes it.
test('collection markers mark collected entities and follow the exclusion toggle', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  const mb = 'https://test.musicbrainz.org';
  await page.goto(mb);
  await requireLogin(page);
  const { mbid: id } = await pristine(page, 'artist');
  const name = 'EH markers ' + Date.now();
  const r = await page.request.post(mb + '/collection/create', { form: { 'edit-list.name': name, 'edit-list.type_id': '8', 'edit-list.description': 'Automated sandbox test for #1182' } });
  const col = (r.url().match(/\/collection\/([0-9a-f-]{36})/) || [])[1];
  expect(col, await r.text()).toBeTruthy();
  try {
    // add the artist through MusicBrainz's own sidebar link, before Event Horizon has an index
    await page.goto(`${mb}/artist/${id}`);
    const add = await page.locator(`#sidebar a[href*="/collection/${col}/collection_collaborator/add"]`).getAttribute('href');
    expect((await page.request.get(new URL(add, mb).href)).ok()).toBeTruthy();
    // the collection's page links the artist: Event Horizon builds its index and marks that link
    await page.goto(`${mb}/collection/${col}`);
    await inject('event_horizon');
    const mark = page.locator(`a[href$="/artist/${id}"] + .eh-cmw .eh-cm`).first();
    await expect(mark).toBeVisible({ timeout: 60e3 });
    await expect(mark).toHaveAttribute('data-tip', new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    await attachShot(testInfo, page, 'marked');
    // leave the collection out under Markers on your collections page
    const open = async () => {
      await page.goto(`${mb}/user/majkinetor/collections`);
      await inject('event_horizon');
      await page.locator('[data-pop="cxm"]').click({ timeout: 60e3 });
      return page.locator(`#pop-cxm input[data-cxoff="${col}"]`);
    };
    let box = await open();
    await expect(box).toBeChecked();
    await expect(page.locator('#pop-cxm .cx-st')).toContainText(/items · |Reading/);
    await expect(page.locator(`[data-cxg="${col}"]`).first()).toBeVisible();
    await attachShot(testInfo, page, 'popup');
    await box.click();
    await expect(box).not.toBeChecked();
    await expect(page.locator('#pop-cxm')).toBeVisible();
    await expect(page.locator(`[data-cxg="${col}"]`).first()).toBeHidden();
    await page.goto(`${mb}/collection/${col}`);
    await inject('event_horizon');
    await expect(page.locator(`a[href$="/artist/${id}"]`).first()).toBeVisible();
    const n = await until(() => page.locator(`a[href$="/artist/${id}"] + .eh-cmw .eh-cm`).count(), c => c === 0, 10e3);
    check(n === 0, 'an excluded collection marks nothing');
    // and back on
    box = await open();
    await box.click();
    await expect(box).toBeChecked();
  } finally {
    await page.request.post(`${mb}/collection/${col}/own_collection/delete`, { form: {} });
  }
});

// #1182: on a release whose group has another release in a collection, the header's collections button rings its count, and the ring's click opens that release.
test('collection markers ring the header button for the group', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  const mb = 'https://test.musicbrainz.org';
  await page.goto(mb);
  await requireLogin(page);
  // two new releases in one new group
  const one = await pristine(page, 'release');
  const two = await pristine(page, 'release', { release_group: one.releaseGroup });
  expect(two.releaseGroup).toBe(one.releaseGroup);
  const rels = [one.mbid, two.mbid];
  const name = 'EH ring ' + Date.now();
  const r = await page.request.post(mb + '/collection/create', { form: { 'edit-list.name': name, 'edit-list.type_id': '1', 'edit-list.description': 'Automated sandbox test for #1182' } });
  const col = (r.url().match(/\/collection\/([0-9a-f-]{36})/) || [])[1];
  expect(col, await r.text()).toBeTruthy();
  try {
    await page.goto(`${mb}/release/${rels[0]}`);
    const add = await page.locator(`#sidebar a[href*="/collection/${col}/collection_collaborator/add"]`).getAttribute('href');
    expect((await page.request.get(new URL(add, mb).href)).ok()).toBeTruthy();
    await page.goto(`${mb}/release/${rels[1]}`);
    await inject('event_horizon');
    const ring = page.locator('#app .kicker .eh-collections > button .coll-i .cx-ring[data-cxrel]');
    await expect(ring).toBeVisible({ timeout: 90e3 });
    await expect(ring).toHaveAttribute('data-cxrel', rels[0]);
    await attachShot(testInfo, page.locator('#app .kicker'), 'ring');
    await ring.click();
    await page.waitForURL(new RegExp(`/release/${rels[0]}`));
  } finally {
    await page.request.post(`${mb}/collection/${col}/own_collection/delete`, { form: {} });
  }
});
