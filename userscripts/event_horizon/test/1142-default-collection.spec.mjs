import { test, expect, pristine, requireLogin, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon', persist: true } });

// #1142: a right-click on a row of the header's collections menu makes it the default; a right-click on its button collects into that default
test('header default collection per entity type, toggled by right-click', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  const mb = 'https://test.musicbrainz.org';
  await page.goto(mb);
  await requireLogin(page);
  const { mbid: id } = await pristine(page, 'artist');
  const name = 'EH default ' + Date.now();
  const r = await page.request.post(mb + '/collection/create', { form: { 'edit-list.name': name, 'edit-list.type_id': '8', 'edit-list.description': 'Automated sandbox test for #1142' } });
  const col = (r.url().match(/\/collection\/([0-9a-f-]{36})/) || [])[1];
  expect(col, await r.text()).toBeTruthy();
  try {
    await page.goto(`${mb}/artist/${id}`);
    await inject('event_horizon');
    const trigger = page.locator('#app [data-pop="collections"]'), pop = page.locator('#pop-collections');
    await expect(trigger).toBeVisible();
    await expect(trigger).toHaveAttribute('data-tip', /Right-click: choose a default collection/);
    // no default yet: a right-click opens the menu to choose one
    await trigger.click({ button: 'right' });
    await expect(pop).toBeVisible();
    const row = pop.locator(`[data-collchange="${col}"]`);
    await expect(row).not.toHaveClass(/(^| )def( |$)/);
    await expect(pop.locator('.coll-hint')).toBeVisible();
    await row.click({ button: 'right' });
    await expect(row).toHaveClass(/(^| )def( |$)/); await expect(row.locator('.dtag')).toHaveText(/default/i); await expect(row).toHaveAttribute('aria-pressed', 'false');
    await expect(pop.locator('.coll-hint')).toHaveCount(0);
    await attachShot(testInfo, page, 'default-set');
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('data-tip', new RegExp('Right-click: add to "' + name + '"'));
    await trigger.click({ button: 'right' });
    await expect(trigger).toHaveClass(/indft/);
    let html = await (await page.request.get(`${mb}/collection/${col}`)).text();
    expect(html).toContain(`/artist/${id}`);
    await expect(trigger).toHaveAttribute('data-tip', new RegExp('Right-click: remove from "' + name + '"'));
    // its tooltip is a card: the count and the names apart from the mouse rows
    if (await pop.isVisible()) await page.keyboard.press('Escape');
    await page.mouse.move(0, 0); await trigger.hover();
    const tip = page.locator('#mbu-tip.mbu-tip-card');
    await expect(tip.locator('.eh-ctin')).toHaveText(/^In \d+ collections?$/);
    await expect(tip.locator('.eh-ctnm')).toContainText(name);
    await expect(tip.locator('.eh-ctk.eh-ctsep .mbu-tip-rows')).toContainText('remove from "' + name + '"');
    await attachShot(testInfo, page, 'collected');
    await trigger.click({ button: 'right' });
    await expect(trigger).not.toHaveClass(/indft/);
    html = await (await page.request.get(`${mb}/collection/${col}`)).text();
    expect(html).not.toContain(`/artist/${id}`);
    // the default lasts a reload
    await page.reload();
    await inject('event_horizon');
    await expect(trigger).toHaveAttribute('data-tip', new RegExp('Right-click: add to "' + name + '"'));
    await trigger.click();
    await expect(row).toBeVisible();
    await row.click({ button: 'right' });
    await expect(row).not.toHaveClass(/(^| )def( |$)/);
  } finally {
    await page.request.post(`${mb}/collection/${col}/own_collection/delete`, { form: {} });
  }
});
