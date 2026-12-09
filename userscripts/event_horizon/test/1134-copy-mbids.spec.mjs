import { test, expect, SANDBOX } from '../../../dev/test/harness.mjs';

// #1134: the header's copy menu copies the MBIDs a page has loaded, one per line: a release's recordings, the releases of the rest
test.use({ gm: { name: 'Event Horizon' } });

const REL = '54b7bca2-7ed6-4484-bdd3-fe35a3f33dda';
// ws/2 sheds bursts with 503: ask again, a second apart
async function ws(page, q) {
  for (let i = 0; i < 6; i++) {
    const r = await page.request.get(`${SANDBOX}/ws/2/${q}${q.includes('?') ? '&' : '?'}fmt=json`);
    if (r.ok()) return r.json();
    await new Promise(res => setTimeout(res, 1100));
  }
  throw new Error('ws/2 did not answer ' + q);
}
const MBID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

async function menu(page, inject, path, prep) {
  await page.goto(SANDBOX + path);
  await inject('event_horizon');
  const kmk = page.locator('#app section.hero .kmk').first();
  await expect(kmk).toBeVisible({ timeout: 60000 });
  if (prep) await prep();
  return kmk;
}
// opens the menu until the option shows (what it counts can still be loading), then reads what it would copy
async function ids(page, kmk, type, own) {
  const opt = page.locator(`#app section.hero [data-kmkids="${type}"]`).first();
  await expect.poll(async () => { if (await kmk.getAttribute('aria-expanded') === 'true') await kmk.click(); await kmk.click(); return opt.isVisible(); }, { timeout: 30000 }).toBe(true);
  const list = (await opt.getAttribute('data-copy')).split('\n');
  expect(list.length).toBeGreaterThan(0);
  expect(list.every(x => MBID.test(x))).toBe(true);
  expect(new Set(list).size).toBe(list.length);
  expect(list).not.toContain(own);
  await expect(opt).toContainText(`Copy the ${list.length} ${type} MBID${list.length === 1 ? '' : 's'}`);
  return list;
}

test('a release copies the MBIDs of its recordings', { tag: ['@sandbox', '@critical'] }, async ({ page, inject }) => {
  const kmk = await menu(page, inject, '/release/' + REL);
  const j = await ws(page, `release/${REL}?inc=recordings`);
  const want = [...new Set(j.media.flatMap(m => m.tracks.map(t => t.recording.id)))];
  expect((await ids(page, kmk, 'recording', REL)).sort()).toEqual(want.sort());
  await expect(page.locator('#app section.hero [data-kmkids="release"]')).toHaveCount(0);
  // the option copies the list and closes the menu
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  // the header can render again once its lookups land, closed: open it again until the option shows
  const opt = page.locator('#app section.hero [data-kmkids="recording"]').first();
  await expect.poll(async () => { if (!(await opt.isVisible())) { if (await kmk.getAttribute('aria-expanded') === 'true') await kmk.click(); await kmk.click(); } return opt.isVisible(); }, { timeout: 30000 }).toBe(true);
  await opt.click();
  await expect.poll(async () => (await page.evaluate(() => navigator.clipboard.readText())).split(/\s+/).filter(Boolean).sort()).toEqual(want.sort());
});

test('a release group copies the MBIDs of its loaded releases', { tag: '@sandbox' }, async ({ page, inject }) => {
  const j = await ws(page, `release/${REL}?inc=release-groups`), rg = j['release-group'].id;
  const kmk = await menu(page, inject, '/release-group/' + rg);
  const r = await ws(page, `release?release-group=${rg}&limit=100`);
  expect((await ids(page, kmk, 'release', rg)).sort()).toEqual(r.releases.map(x => x.id).sort());
});

test('a release group series copies the releases of the groups opened', { tag: '@sandbox' }, async ({ page, inject }) => {
  const sr = 'bcef3f59-7559-4736-9228-dfeba507b5c0';
  const kmk = await menu(page, inject, '/series/' + sr, async () => {
    const b = page.locator('#app [data-srx]').first();
    await expect(b).toBeVisible({ timeout: 30000 });
    await b.click();
  });
  const rg = await page.locator('#app [data-srx]').first().getAttribute('data-srx');
  const r = await ws(page, `release?release-group=${rg}&limit=100`);
  const got = await ids(page, kmk, 'release', sr);
  for (const x of r.releases) expect(got).toContain(x.id);
});

test('a release group copies only the releases its filter shows', { tag: '@sandbox' }, async ({ page, inject }) => {
  const rg = 'b1392450-e666-3926-a536-22c65f834433'; // OK Computer: CDs, vinyl, cassettes and more
  const kmk = await menu(page, inject, '/release-group/' + rg);
  const all = await ids(page, kmk, 'release', rg);
  await page.keyboard.press('Escape');
  const kinds = page.locator('#app [data-edkind]:not([data-edkind=""])');
  test.skip(await kinds.count() < 2, 'the group has one format');
  const k = kinds.last(), n = Number(await k.locator('.n').textContent());
  await k.click();
  const got = await ids(page, kmk, 'release', rg);
  expect(got.length).toBe(n);
  expect(got.length).toBeLessThan(all.length);
  for (const x of got) expect(all).toContain(x);
  await expect(page.locator('#app section.hero [data-kmkids="release"] small')).toHaveText('Only what the filter shows, one per line');
});
