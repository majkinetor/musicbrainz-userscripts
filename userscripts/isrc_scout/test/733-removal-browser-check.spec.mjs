// A removal reads the recording's edit form, a MusicBrainz page behind the browser check (#733).
// Once the check's 24 h pass lapses, that read gets "Verifying your browser" instead of the form:
// ISRC Scout passes the check in a hidden frame and reads the form again, so the removal still goes.
//
// test.musicbrainz.org: the first form read is answered here with the check page; the removal's
// POST is answered here and never sent, so the ISRC stays.
import { test, check, requireLogin, answerGm, until } from '../../../dev/test/harness.mjs';
import { openScout } from './is.mjs';

test.use({ gm: { name: 'ISRC Scout' } });

const CHECK = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Verifying your browser</title></head>'
  + '<body><noscript>JavaScript is required to access this page.</noscript></body></html>';

test('a removal whose form read meets the browser check passes it and still goes', { tag: ['@sandbox', '@login'] }, async ({ page, context, inject }) => {
  let checked = 0; const forms = [], posts = [];
  answerGm(context, ({ url, method }) => {
    if (method === 'POST') { posts.push(url); return { status: 200, body: '<html></html>', url: url.replace(/\/edit$/, ''), headers: 'content-type: text/html' }; }
    if (!/\/recording\/[0-9a-f-]{36}\/edit$/.test(url)) return null;
    forms.push(url);
    if (checked++) return null;   // the read after the check: the real form
    return { status: 200, body: CHECK, url, headers: 'content-type: text/html; charset=utf-8' };
  });
  page.on('dialog', d => d.accept());
  await openScout(page, inject);
  await requireLogin(page);
  await page.waitForSelector('.ii-ex-del', { state: 'attached', timeout: 60000 });
  await page.evaluate(() => { const cb = document.querySelector('.ii-ex-del'); cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.evaluate(() => document.querySelector('#ii-delete').click());
  await page.waitForFunction(() => !document.querySelector('#ii-delete.ii-busy'), null, { timeout: 60000 });
  check(await until(() => page.evaluate(() => document.querySelectorAll('.ii-ex-pending').length), n => n === 1) === 1, 'the removal is ⏳: it went');
  check(forms.length === 2, `the form was read twice: the check, then the form (${forms.length})`);
  check(posts.length === 1, `one removal was submitted (${posts.length})`);
  const log = await page.evaluate(() => window.__isrcScoutLog());
  check(/Browser check passed/.test(log) && !/no ISRC fields/.test(log), 'the log says the check was passed, and no removal failed');
});
