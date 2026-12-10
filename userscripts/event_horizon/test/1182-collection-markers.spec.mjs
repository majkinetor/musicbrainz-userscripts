import { test, expect, check, until, pristine, requireLogin, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon', persist: true } });

// #1182: a link to something in your collections gets the collection marker; leaving the collection out on your collections page removes it.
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
    // leave the collection out on your collections page
    await page.goto(`${mb}/user/majkinetor/collections`);
    await inject('event_horizon');
    const tog = page.locator(`[data-cxoff="${col}"]`);
    await expect(tog).toBeVisible({ timeout: 60e3 });
    await expect(tog).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.cx-st')).toContainText(/items in/);
    await tog.click();
    await expect(tog).toHaveAttribute('aria-pressed', 'false');
    await attachShot(testInfo, page, 'excluded');
    await page.goto(`${mb}/collection/${col}`);
    await inject('event_horizon');
    await expect(page.locator(`a[href$="/artist/${id}"]`).first()).toBeVisible();
    const n = await until(() => page.locator(`a[href$="/artist/${id}"] + .eh-cmw .eh-cm`).count(), c => c === 0, 10e3);
    check(n === 0, 'an excluded collection marks nothing');
    // and back on
    await page.goto(`${mb}/user/majkinetor/collections`);
    await inject('event_horizon');
    await page.locator(`[data-cxoff="${col}"]`).click();
    await expect(page.locator(`[data-cxoff="${col}"]`)).toHaveAttribute('aria-pressed', 'true');
  } finally {
    await page.request.post(`${mb}/collection/${col}/own_collection/delete`, { form: {} });
  }
});
