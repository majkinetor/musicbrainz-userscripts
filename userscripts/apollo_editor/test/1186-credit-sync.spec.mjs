import { test, check, requireLogin, idle, until } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Apollo Editor' } });

// #1186: an artist picked in Apollo's cell on a new recording goes into MusicBrainz's own credit, so its editor and its Guess feat. build on it
const URL = 'https://test.musicbrainz.org/recording/create?edit-recording.name=Test+Song+%28feat.+Guest%29&edit-recording.artist_credit.names.0.name=Nightmare%26Virus&edit-recording.length=150000';
const BEATLES = 'b10bbbfc-cf9e-42e0-be17-e2c3e1d2600d';

test('an artist picked in Apollo reaches MusicBrainz\'s credit, and Guess feat. keeps it', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await page.goto(URL);
  await requireLogin(page); await idle(page);
  await inject('apollo_editor');
  await until(() => page.evaluate(() => document.querySelectorAll('#information .tc-ri-art .tc-aslot').length), n => n > 0);
  const picked = await page.evaluate(gid => window.__apolloEditor.riPick(0, { gid }, 'test'), BEATLES);
  check(picked, 'the cell took the artist');
  const mb = await until(() => page.evaluate(() => MB.getSourceEntityInstance().artistCredit().names.map(n => n.artist && n.artist.gid).join(' ')), v => v.includes(BEATLES));
  check(mb === BEATLES, `MusicBrainz's credit is linked to the picked artist (${mb})`);
  // the pick keeps the credited-as name; MusicBrainz's editor holds the artist in its hidden fields
  const native = await until(() => page.evaluate(() => (document.querySelector('#artist-credit-editor input[name="edit-recording.artist_credit.names.0.artist.name"]') || {}).value || ''), v => v === 'The Beatles');
  check(native === 'The Beatles', `MusicBrainz's editor has it (${native})`);
  await page.locator('button.guessfeat').first().click();
  const after = await until(() => page.evaluate(() => {
    const ri = window.__apolloEditor.riArt, ac = MB.getSourceEntityInstance().artistCredit();
    return { gid: ri[0] && ri[0].gid, names: ri.map(p => p.creditedAs + p.joinPhrase).join(''), mb: ac.names[0] && ac.names[0].artist && ac.names[0].artist.gid };
  }), v => v.names.includes('feat.'));
  check(after.gid === BEATLES && after.mb === BEATLES, `Guess feat. keeps the picked artist linked (${after.gid}, MusicBrainz's ${after.mb})`);
  check(after.names === 'Nightmare&Virus feat. Guest', `the cell reads the credit feat. the guest (${after.names})`);
});
