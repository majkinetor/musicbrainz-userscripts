import { test, check, until, requireLogin, attachShot } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon' } });

const mb = 'https://test.musicbrainz.org';
// a label the sandbox account is not subscribed to; the test leaves it that way
const LABEL = '46f0f4cd-8aab-4b33-b698-f459faf64190';

test('an artist, label or series has a bell that subscribes in place', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  await page.goto(mb);
  await requireLogin(page);
  // start unsubscribed, whatever an earlier failed run left
  const id = await page.evaluate(async u => (await (await fetch(u)).text()).match(/subscriptions\/label\/(?:add|remove)\?id=(\d+)/)[1], `${mb}/label/${LABEL}`);
  await page.request.get(`${mb}/account/subscriptions/label/remove?id=${id}`);
  await page.goto(`${mb}/label/${LABEL}`);
  await inject('event_horizon');
  const bell = page.locator('#app .kicker .acts [data-subbell]');
  check(await until(() => bell.evaluate(b => !b.hidden).catch(() => false), Boolean), 'the bell shows once the page is read');
  check(await bell.getAttribute('aria-pressed') === 'false', 'it starts unsubscribed');
  await attachShot(testInfo, page, 'unsubscribed');
  await page.evaluate(() => { window.__noReload = 1; });
  await bell.click();
  check(await until(() => bell.getAttribute('aria-pressed'), v => v === 'true') === 'true', 'after a click it is subscribed');
  await attachShot(testInfo, page, 'subscribed');
  const side = await page.evaluate(async u => (await (await fetch(u)).text()).match(/subscriptions\/label\/(add|remove)/)[1], `${mb}/label/${LABEL}`);
  check(side === 'remove', 'MusicBrainz shows the subscription: ' + side);
  await bell.click();
  check(await until(() => bell.getAttribute('aria-pressed'), v => v === 'false') === 'false', 'a second click unsubscribes');
  check(await page.evaluate(() => window.__noReload) === 1, 'the page did not reload');
});


// an editor the sandbox account is not subscribed to; the test leaves it that way
const EDITOR = 'Bitmap';

test('an editor has the bell too, and the profile link changes it in place', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await page.goto(`${mb}/user/${EDITOR}`);
  await requireLogin(page);
  const un = await page.locator('table.profileinfo a[href*="/account/subscriptions/editor/remove"]').getAttribute('href').catch(() => null);
  if (un) await page.goto(mb + un);
  await page.goto(`${mb}/user/${EDITOR}`);
  await inject('event_horizon');
  const bell = () => page.locator('#app [data-subbell="user"]');
  check(await until(() => bell().count(), n => n > 0) > 0, 'the profile header has the bell');
  check(await bell().getAttribute('aria-pressed') === 'false', 'it starts unsubscribed');
  await page.evaluate(() => { window.__noReload = 1; });
  await bell().click();
  check(await until(() => bell().getAttribute('aria-pressed'), v => v === 'true') === 'true', 'after a click it is subscribed');
  await page.locator('#app a[href*="/account/subscriptions/editor/remove"]').click();
  check(await until(() => bell().getAttribute('aria-pressed'), v => v === 'false') === 'false', 'the profile\'s own (unsubscribe) link unsubscribes in place');
  check(await page.evaluate(() => window.__noReload) === 1, 'the page did not reload');
});

test('a right-click on a bell or a collection Subscribe lists the subscribers in a menu', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  await page.goto(`${mb}/user/${EDITOR}`);
  await requireLogin(page);
  await inject('event_horizon');
  const pop = page.locator('#pop-subs');
  const opened = async (el, what) => {
    const url = page.url();
    await el.click({ button: 'right' });
    check(await until(() => pop.evaluate(p => !/Loading/.test(p.textContent)).catch(() => false), Boolean), what + ': the menu shows the subscribers');
    check(page.url() === url, what + ': the page stays');
    await attachShot(testInfo, page, what);
    await page.keyboard.press('Escape');
    check(await pop.count() === 0, what + ': Escape closes it');
  };
  const bell = page.locator('#app [data-subbell="user"]');
  check(await until(() => bell.count(), n => n > 0) > 0, 'the profile header has the bell');
  await page.evaluate(() => { window.__noReload = 1; });
  await opened(bell, 'editor');
  check(await page.evaluate(() => window.__noReload) === 1, 'no reload');
  await page.goto(`${mb}/label/${LABEL}`);
  await inject('event_horizon');
  const lb = page.locator('#app .kicker .acts [data-subbell]');
  check(await until(() => lb.evaluate(b => !b.hidden).catch(() => false), Boolean), 'the label bell shows');
  await opened(lb, 'label');
  // a public collection of the sandbox account
  const col = await page.evaluate(async u => ((await (await fetch(u)).text()).match(/href="\/collection\/([0-9a-f-]{36})"/) || [])[1], `${mb}/user/majkinetor/collections`);
  check(!!col, 'the sandbox account has a collection');
  await page.goto(`${mb}/collection/${col}`);
  await inject('event_horizon');
  const cs = page.locator('#app .col-nav a[href*="/account/subscriptions/collection/"]');
  check(await until(() => cs.count(), n => n > 0) > 0, 'the collection has its Subscribe link');
  await opened(cs, 'collection');
});
