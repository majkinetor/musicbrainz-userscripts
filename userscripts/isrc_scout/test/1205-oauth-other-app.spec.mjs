// #1205 (majkinetor): approving foo_brainzlink never showed its code. Every installed app's code lands on
// /oauth2/oob, and ISRC Scout took any of them for its own and closed the tab. It takes only the answer to
// its own request now. Real authorizations on test.musicbrainz.org.
import { test, check, requireLogin, until } from '../../../dev/test/harness.mjs';
import { openScout } from './is.mjs';

const MB = 'https://test.musicbrainz.org', CODE = 'ii:oauth_oob_code@test.musicbrainz.org';
const captured = page => page.evaluate(k => window.GM_getValue(k, null), CODE);
async function allow(page, url) {
  await page.goto(url);
  await page.locator('button[name="confirm.submit"]').click();
  await page.waitForURL(/\/oauth2\/oob\?/);
  return new URL(page.url()).searchParams.get('code');
}

test.use({ gm: { name: 'ISRC Scout', persist: true } });

test("#1205: another application's code page is left alone", { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  const name = 'IS other app ' + Date.now();
  await page.goto(MB + '/account/applications/register');
  await requireLogin(page);
  await page.locator('[name="application.name"]').fill(name);
  await page.locator('[name="application.oauth_type"]').selectOption('installed');
  await page.locator('form[method="post"] button[type="submit"]').click();
  const row = page.locator('tr').filter({ hasText: name });
  await row.waitFor();
  const client = (await row.locator('td').nth(2).textContent()).trim();
  const remove = await row.locator('a[href*="/remove"]').getAttribute('href');
  try {
    const code = await allow(page, MB + '/oauth2/authorize?' + new URLSearchParams({ response_type: 'code', client_id: client, redirect_uri: 'urn:ietf:wg:oauth:2.0:oob', scope: 'profile' }));
    await inject('isrc_scout');
    await page.evaluate(() => new Promise(r => setTimeout(r, 700)));   // the old build replaced the page 500 ms in
    check(await captured(page) === null, 'the code is not taken');
    check((await page.locator('body').innerText()).includes(code), 'the page still shows the code');
  } finally {
    await page.goto(new URL(remove, MB).href);
    await page.locator('form[method="post"] button[type="submit"]').first().click();
  }
});

test("#1205: ISRC Scout's own code is still taken", { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await openScout(page, inject);
  await page.evaluate(() => { window.open = u => { window.__authUrl = u; return null; }; });
  await page.evaluate(() => document.getElementById('ii-authorize').click());
  const url = await until(() => page.evaluate(() => window.__authUrl || ''), Boolean);
  const code = await allow(page, url);   // the script is in from the start on every page, as a manager runs it
  const got = await until(() => captured(page), Boolean);
  check(got && got.code === code, 'the code is handed to the editor tab');
});
