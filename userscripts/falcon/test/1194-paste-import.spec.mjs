// #1194: Ctrl+V in Falcon's window imports the queue JSON on the clipboard, the same as
// Import; a paste into a text field stays that field's, and text that isn't a queue is
// left alone. The page is a fixture routed on test.musicbrainz.org; nothing is submitted.
import { test, check, until } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Falcon' }, profile: 'fresh' });

test('#1194: paste a queue JSON to import it', { tag: '@sandbox' }, async ({ context, page, inject }) => {
  await context.route(/^https:\/\/test\.musicbrainz\.org\/falcon-paste-fixture$/, r => r.fulfill({
    status: 200, contentType: 'text/html; charset=utf-8',
    body: '<!doctype html><html><head><meta charset="utf-8"><title>Fixture</title></head><body><div id="page"><input id="outside"></div></body></html>',
  }));
  await page.goto('https://test.musicbrainz.org/falcon-paste-fixture');
  await inject('falcon');
  await page.keyboard.press('Control+Alt+F');
  await until(() => page.evaluate(() => getComputedStyle(document.getElementById('falcon-panel') || document.body).display), v => v === 'flex');

  const tip = await page.getAttribute('#falcon-import', 'data-tip');
  check(/Ctrl\+V/.test(tip || ''), `the Import tooltip mentions Ctrl+V: ${JSON.stringify(tip)}`);

  const json = JSON.stringify({ items: [
    { entityType: 'recording', mbid: '0f1c4870-8fc9-49b7-b3db-54029564f072', urls: [{ url: 'https://www.youtube.com/watch?v=7SmS7NvhQ9c', linkTypeId: null }] },
    { entityType: 'recording', mbid: '9717620c-ea3d-4bcd-91df-d69a848e8145', urls: [{ url: 'https://www.youtube.com/watch?v=xbWFBribYDQ', linkTypeId: null }] },
  ] });
  const paste = (sel, text) => page.evaluate(([sel, text]) => {
    const dt = new DataTransfer(); dt.setData('text/plain', text);
    const t = sel ? document.querySelector(sel) : document.getElementById('falcon-panel');
    t.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, [sel, text]);
  const rows = () => page.evaluate(() => document.querySelectorAll('#falcon-queue-list [data-idx], #falcon-queue-list .falcon-row, #falcon-queue-list tr[data-i]').length);
  const listText = () => page.evaluate(() => document.getElementById('falcon-queue-list').textContent);

  await paste('#outside', json);
  await paste(null, 'just some text');
  check(/Queue is empty/.test(await listText()), 'a paste into a text field, and text that is not a queue, import nothing');

  await paste(null, json);
  const txt = await until(listText, t => /7SmS7NvhQ9c/.test(t) && /xbWFBribYDQ/.test(t), 10000);
  check(/7SmS7NvhQ9c/.test(txt) && /xbWFBribYDQ/.test(txt), `both pasted items are queued: ${txt.slice(0, 300)} (rows ${await rows()})`);
});
