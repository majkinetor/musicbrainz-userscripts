import { test, check, until } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Event Horizon' } });

// #1166: a release subpage's header release is kept in IndexedDB, not in MusicBrainz's localStorage
test('the release header is kept in IndexedDB', { tag: '@sandbox' }, async ({ page, inject }) => {
  const id = '54b7bca2-7ed6-4484-bdd3-fe35a3f33dda';
  await page.goto(`https://test.musicbrainz.org/release/${id}/discids`);
  await page.evaluate(() => localStorage.setItem('eh.relhd', '{"old":{"at":1,"r":{}}}'));
  await inject('event_horizon');
  check(/Music Will Explain/.test(await until(() => page.locator('#app h1').first().innerText().catch(() => ''), t => /Music Will Explain/.test(t))), 'the header names the release');
  check(await page.evaluate(() => localStorage.getItem('eh.relhd')) === null, 'the old localStorage cache is gone');
  const kept = () => page.evaluate(k => new Promise(ok => {
    const q = indexedDB.open('eh-kept', 1);
    q.onsuccess = () => { const g = q.result.transaction('a').objectStore('a').get(k); g.onsuccess = () => { ok(!!(g.result && g.result.r && g.result.r.id)); q.result.close(); }; g.onerror = () => ok(false); };
    q.onerror = () => ok(false);
  }), 'hd:' + id);
  check(await until(kept, v => v) === true, 'the header release is in IndexedDB');
  // a second visit draws the kept copy
  await page.goto(`https://test.musicbrainz.org/release/${id}/discids`);
  await inject('event_horizon');
  check(/Music Will Explain/.test(await until(() => page.locator('#app h1').first().innerText().catch(() => ''), t => /Music Will Explain/.test(t))), 'the header names the release again');
});
