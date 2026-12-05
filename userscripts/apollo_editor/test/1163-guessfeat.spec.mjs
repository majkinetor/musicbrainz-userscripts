import { test, check, requireLogin, idle, until } from '../../../dev/test/harness.mjs';

test.use({ gm: { name: 'Apollo Editor' } });

// #1163: MusicBrainz's Guess feat. changes its own artist credit; Apollo's artist cell takes it over
const URL = 'https://test.musicbrainz.org/recording/create?edit-recording.name=Break+The+Chains+%28feat.+Re.may%29&edit-recording.artist_credit.names.0.name=DJMAX+ARCHIVE&edit-recording.length=150000';

test('Guess feat. on a new recording updates Apollo\'s artist cell', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await page.goto(URL);
  await requireLogin(page); await idle(page);
  await inject('apollo_editor');
  const before = await until(() => page.evaluate(() => document.querySelectorAll('#information .tc-ri-art .tc-aslot').length), n => n > 0);
  check(before === 1, `one artist line before Guess feat. (${before})`);
  await page.locator('button.guessfeat').first().click();
  const after = await until(() => page.evaluate(() => {
    const ri = window.__apolloEditor.riArt;
    return { n: document.querySelectorAll('#information .tc-ri-art .tc-aslot').length, names: ri.map(p => p.creditedAs + p.joinPhrase).join('') };
  }), v => v.n === 2);
  check(after.n === 2, `two artist lines after Guess feat. (${after.n})`);
  check(after.names === 'DJMAX ARCHIVE feat. Re.may', `the cell reads the new credit (${after.names})`);
});
