// #1236: ✦ Translate on a release page opens an AI chat with a prompt made of the release and
// its group's other releases, and Ctrl+V reads the answer back as aliases. The chats, the
// clipboard and MusicBrainz's answers are stand-ins; nothing leaves the page. The last test is
// a real run on the sandbox: an answer pasted, submitted, and read back.
import { test, check, until, pristine, requireLogin, idle } from '../../../dev/test/harness.mjs';

const id = n => `${String(n).padStart(8, '0')}-0000-4000-8000-000000000000`;
const REL = id(1), RG = id(2), EN = id(3), COPY = id(4), R1 = id(11), R2 = id(12), R3 = id(13), OTHER = id(21);
const track = (position, title, rec, length = 200000) => ({ position, number: String(position), title, length, recording: { id: rec, title, length, aliases: [] } });
const jp = [track(1, '夜の歌', R1, 245000), track(2, '海', R2), track(3, '夜の歌', R1), track(4, '朝', R3)];
jp[3].recording.aliases = [{ name: 'Morning', locale: 'en', type: 'Recording name' }];
const release = {
  id: REL, title: '夜', status: 'Official', country: 'JP', date: '1999-01-02', barcode: '4988000000000', aliases: [],
  'artist-credit': [{ name: '歌手', joinphrase: '' }], 'label-info': [{ 'catalog-number': 'ABC-1', label: { name: 'Some Label' } }],
  'text-representation': { language: 'jpn', script: 'Jpan' }, 'release-group': { id: RG, title: '夜', aliases: [] },
  relations: [{ url: { resource: 'https://label.example/abc-1' } }], media: [{ position: 1, tracks: jp }],
};
const group = { 'release-count': 3, releases: [
  { id: REL, title: '夜', media: release.media },
  { id: COPY, title: '夜', 'text-representation': { language: 'jpn', script: 'Jpan' }, media: release.media },
  { id: EN, title: 'Night', status: 'Official', country: 'US', date: '2001', 'text-representation': { language: 'eng', script: 'Latn' }, relations: [],
    media: [{ position: 1, tracks: [track(1, 'Sea', OTHER), track(2, 'Song of the Night', R1)] }] },
] };

const paste = (page, text) => page.evaluate(text => {
  const dt = new DataTransfer(); dt.setData('text/plain', text);
  document.getElementById('falcon-panel').dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
}, text);
const queued = page => page.evaluate(() => window.__falconTest.getQueue().map(i => ({ type: i.entityType, mbid: i.mbid, note: i.note, aliases: i.aliases.map(a => [a.name, a.locale, a.type, a.primary].join('|')) })));

async function open(context, page, inject) {
  await context.route(new RegExp(`^https://test\\.musicbrainz\\.org/release/${REL}$`), r => r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8',
    body: '<!doctype html><html><head><meta charset="utf-8"><title>Fixture</title></head><body><div id="page"></div></body></html>' }));
  await context.route(/\/ws\/2\/release\/.*url-rels/, r => r.fulfill({ json: release }));
  await context.route(/\/ws\/2\/release\?release-group=/, r => r.fulfill({ json: group }));
  await context.route(/google\.com\/s2\/favicons/, r => r.abort());
  await page.goto(`https://test.musicbrainz.org/release/${REL}`);
  await inject('falcon');
  await page.evaluate(() => {
    window.__clip = []; window.__opened = [];
    navigator.clipboard.writeText = async t => { window.__clip.push(t); };
    window.open = u => { window.__opened.push(u); return null; };
  });
  await page.keyboard.press('Control+Alt+F');
  await page.waitForSelector('#falcon-translate', { state: 'visible' });
}

test.describe('with stand-ins', () => {
  test.use({ gm: { name: 'Falcon' }, profile: 'fresh' });

  test('the prompt, and the answer read back', { tag: '@sandbox' }, async ({ context, page, inject }) => {
    await open(context, page, inject);
    await page.click('#falcon-translate');
    await page.click('.falcon-ai-row:not([disabled]):has-text("ChatGPT")');
    const [url] = await until(() => page.evaluate(() => window.__opened), o => o.length === 1);
    check(url.startsWith('https://chatgpt.com/?q='), 'the chat opens with the prompt in its link');
    const q = decodeURIComponent(url.split('?q=')[1]);
    console.log(q);
    check(q.includes(`recording | ${R1} | 1.1 | 4:05 | 夜の歌`), 'a title has its MBID, position and length');
    check(q.split('\n').filter(l => l.startsWith(`recording | ${R1}`)).length === 1, 'a recording used twice is asked once');
    check(!q.includes(`recording | ${R3}`), 'a title with an English alias is left out');
    check(q.includes(`release | ${REL}`) && q.includes(`release_group | ${RG}`), 'the release and its group are asked too');
    check(/"Night", English\/Latn, Official, US 2001/.test(q) && q.includes('1.2 | 3:20 | Song of the Night | same recording as 1.1'), 'the other release is there, its shared recording marked');
    check(!q.includes(COPY), 'a release with the same titles is not');

    // a row already queued takes the alias; what was not asked for is left out
    await page.evaluate(([R1, R2]) => window.__falconTest.importQueueJson(JSON.stringify({ items: [
      { entityType: 'recording', mbid: R1, note: 'mine', urls: [{ url: 'https://www.youtube.com/watch?v=7SmS7NvhQ9c' }] },
      { entityType: 'recording', mbid: R2, note: 'done', status: 'done', urls: [{ url: 'https://www.youtube.com/watch?v=xbWFBribYDQ' }] } ] }), 'test'), [R1, R2]);
    const answer = { translate: REL, note: 'I could not browse the web.', items: [
      { entityType: 'recording', mbid: R1, note: 'English title: from https://musicbrainz.org/release/x', rename: 'Hacked', aliases: [{ name: 'Song of the Night', locale: 'en', type: 'Recording name', primary: true }] },
      { entityType: 'recording', mbid: R2, note: 'English title: AI translation, no official title found', aliases: [{ name: 'Sea', locale: 'en_US', type: 'Name', primary: true }] },
      { entityType: 'recording', mbid: id(99), aliases: [{ name: 'Invented', locale: 'en' }] },
      { entityType: 'release', mbid: REL, aliases: [{ name: '夜', locale: 'en' }] },
    ] };
    await paste(page, 'Here are the titles:\n\n```json\n' + JSON.stringify(answer, null, 2) + '\n```\nAnything else?');
    const rows = await until(() => queued(page), r => r.length === 3);
    check(rows.length === 3, `the queued row is reused, the done one is not — ${JSON.stringify(rows)}`);
    check(rows[0].aliases.join() === 'Song of the Night|en|Recording name|true' && /^mine\nEnglish title: from/.test(rows[0].note), 'the queued row has the alias and both notes');
    check(rows[2].mbid === R2 && rows[2].aliases.join() === 'Sea|en|Recording name|false', "the chat's own translation is not primary, in the language and type asked");
    check(await page.evaluate(() => !window.__falconTest.getQueue().some(i => i.rename) && !document.getElementById('falcon-note-text').value), 'nothing but aliases, and no batch note');
    const log = (await page.evaluate(() => window.__falconTest.getLog())).join('\n');
    check(log.includes(`left out ${id(99)}`) && /it is the current title/.test(log), 'what was left out is in the log');
  });

  test('language, clipboard and the last chat', { tag: '@sandbox' }, async ({ context, page, inject }) => {
    await open(context, page, inject);
    await page.click('#falcon-translate');
    await page.waitForSelector('.falcon-ai-row:not([disabled])');
    await page.fill('.falcon-ai-lang input', 'zz');
    check(await page.locator('.falcon-ai-row:not([disabled])').count() === 0, 'an unknown language opens no chat');
    await page.fill('.falcon-ai-lang input', 'de');
    await page.click('.falcon-ai-row:has-text("Gemini")');
    const [clip] = await until(() => page.evaluate(() => window.__clip), c => c.length === 1);
    check(/^Find the German titles/.test(clip) && clip.includes(`recording | ${R3}`), 'the prompt is on the clipboard, in German, where the English alias does not count');
    await page.click('#falcon-translate', { button: 'right' });
    const opened = await until(() => page.evaluate(() => window.__opened), o => o.length === 2);
    check(opened.every(u => u === 'https://gemini.google.com/app'), `right-click opens the last chat — ${opened}`);
  });
});

test.describe('for real', () => {
  test.use({ gm: { name: 'Falcon' } });

  test('a pasted answer becomes aliases', { tag: ['@sandbox', '@login', '@env'] }, async ({ page, inject }) => {
    const { mbid, releaseGroup, recordings } = await pristine(page, 'release', { tracks: 2 });
    await page.goto(`https://test.musicbrainz.org/release/${mbid}`, { waitUntil: 'domcontentloaded' });
    await requireLogin(page);
    await idle(page);
    await inject('falcon');
    await page.evaluate(() => { window.__opened = []; window.open = u => { window.__opened.push(u); return null; }; });
    await page.click('#falcon-launcher');
    await page.click('#falcon-translate');
    await page.click('.falcon-ai-row:not([disabled]):has-text("ChatGPT")', { timeout: 90000 });
    const [url] = await until(() => page.evaluate(() => window.__opened), o => o.length === 1);
    const q = decodeURIComponent(url.split('?q=')[1]);
    check([mbid, releaseGroup, ...recordings].every(m => q.includes(m)), 'the prompt asks for the release, its group and both recordings');
    const al = (name, type, primary) => [{ name, locale: 'en', type, primary }];
    await paste(page, '```json\n' + JSON.stringify({ translate: mbid, note: '', items: [
      { entityType: 'recording', mbid: recordings[0], note: 'English title: official, https://example.com', aliases: al('First', 'Recording name', true) },
      { entityType: 'recording', mbid: recordings[1], note: 'English title: AI translation, no official title found', aliases: al('Second', 'Recording name', false) },
      { entityType: 'release', mbid, note: 'English title: AI translation, no official title found', aliases: al('The release', 'Release name', false) },
      { entityType: 'release_group', mbid: releaseGroup, note: 'English title: AI translation, no official title found', aliases: al('The group', 'Release group name', false) },
    ] }) + '\n```');
    await page.evaluate(() => window.__falconTest.start());
    await page.waitForFunction(() => window.__falconTest.getQueue().every(i => i.status !== 'queued' && i.status !== 'active'), null, { timeout: 240000 });
    console.log(JSON.stringify(await page.evaluate(() => window.__falconTest.getQueue().map(i => [i.entityType, i.status, i.error, i.aliasResults]))));
    const read = path => until(() => page.evaluate(p => fetch(`/ws/2/${p}?inc=aliases&fmt=json`, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null), path), j => !!j, 60000);
    for (const [path, name, type, primary] of [[`recording/${recordings[0]}`, 'First', 'Recording name', true], [`recording/${recordings[1]}`, 'Second', 'Recording name', false],
      [`release/${mbid}`, 'The release', 'Release name', false], [`release-group/${releaseGroup}`, 'The group', 'Release group name', false]]) {
      const a = ((await read(path)).aliases || [])[0] || {};
      check(a.name === name && a.locale === 'en' && a.type === type && !!a.primary === primary, `${path}: ${JSON.stringify(a)}`);
    }
  });
});
