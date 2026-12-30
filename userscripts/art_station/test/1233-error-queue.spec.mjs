// #1233: what a run couldn't enter is kept in the browser and staged again, on the release's own page or with the
// others in the error queue. For real on test.musicbrainz.org, on releases made for the run: only the Archive's
// failure is made up (the upload POST answers 503).
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, check, until, pristine, pristineCover, attachShot, SANDBOX } from '../../../dev/test/harness.mjs';
import { openArtStation, blockPosts, RELEASE } from './as.mjs';

const PNG = readFileSync(fileURLToPath(new URL('../icon.png', import.meta.url)));
const sha = b => createHash('sha1').update(b).digest('hex');
test.use({ gm: { name: 'Art Station', values: {} } });

const rows = page => page.evaluate(() => [...document.querySelectorAll('#as-commit .as-cm-op')].map(r => ({
  label: r.querySelector('.as-cm-lb').textContent, st: r.querySelector('.as-cm-st').textContent, msg: r.querySelector('.as-cm-payload').textContent })));
const ended = page => until(() => rows(page), rs => rs.length && rs.every(r => '✅❌⛔⏸'.includes(r.st)), { timeout: 180000 });
const queue = page => page.evaluate(() => window.__asTest.eq.list());
const hooks = page => page.addInitScript(() => { window.__mbuTest = true; });
const wipe = page => page.evaluate(() => new Promise(res => { localStorage.removeItem('artstation:queue'); const q = indexedDB.deleteDatabase('mbu-art-queue'); q.onsuccess = q.onerror = q.onblocked = () => res(); }));
async function archive(page) {   // the Archive's uploads, down until told otherwise
  const st = { down: true, tried: 0 };
  await page.route(() => true, r => {
    if (r.request().method() !== 'POST' || !/^multipart\/form-data/.test(r.request().headers()['content-type'] || '')) return r.fallback();
    st.tried++;
    return st.down ? r.fulfill({ status: 503, headers: { 'access-control-allow-origin': '*' }, body: '' }) : r.fallback();
  });
  return st;
}
const drop = (page, files) => page.evaluate(async fs => {
  const dt = new DataTransfer();
  for (const f of fs) dt.items.add(new File([Uint8Array.from(atob(f.b64), c => c.charCodeAt(0))], f.name, { type: 'image/png' }));
  for (const t of ['dragenter', 'dragover', 'drop']) document.querySelector('#as-root').dispatchEvent(new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: dt }));
}, files.map(f => ({ name: f, b64: PNG.toString('base64') })));
async function submit(page) {
  await until(() => page.evaluate(() => { const b = document.querySelector('.as-commit'); return !!b && !b.disabled; }), Boolean);
  await page.click('.as-commit');
  await page.click('#as-commit .as-cm-go');
  return ended(page);
}
async function release(page) {   // with one applied Front
  let mbid = '';
  for (let i = 1; !mbid; i++) { try { ({ mbid } = await pristine(page, 'release')); } catch (e) { if (i >= 4 || !/currently busy/.test(String(e))) throw e; } }   // the sandbox sheds load
  await pristineCover(page, mbid);
  await page.goto(`${SANDBOX}/release/${mbid}/open_edits`, { waitUntil: 'load' });
  for (const href of await page.$$eval('a[href*="/test/accept-edit/"]', as => as.map(a => a.href))) await page.goto(href, { waitUntil: 'load' });
  return mbid;
}
const covers = async (page, mbid) => { await page.goto(`${SANDBOX}/release/${mbid}/cover-art`, { waitUntil: 'domcontentloaded', timeout: 60000 }); return page.evaluate(() => document.querySelectorAll('.artwork-cont').length); };

test('#1233: a failed upload is kept over a reload, restored on the release and entered', { tag: ['@sandbox', '@login', '@web'] }, async ({ page, inject }, testInfo) => {
  test.setTimeout(400000);
  await hooks(page);
  const mbid = await release(page); await wipe(page);
  const ia = await archive(page);
  await openArtStation(page, inject, { release: mbid });
  await drop(page, ['back kept words.png']);
  await until(() => page.evaluate(() => document.querySelectorAll('.as-card.new').length), n => n === 1);
  const first = await submit(page);
  check(first[0].st === '❌', `the upload failed (${JSON.stringify(first)})`);
  const later = await until(() => page.evaluate(() => document.querySelector('#as-commit .as-cm-cancel').textContent), t => t === 'Later');
  check(later === 'Later', `the window's button says Later (${later})`);
  await page.click('#as-commit .as-cm-cancel');
  const es = await until(() => queue(page), x => x.length === 1);
  check(es.length === 1 && es[0].id === mbid && es[0].adds.length === 1 && es[0].adds[0].err === 'IA upload 503', `the queue has it (${JSON.stringify(es)})`);

  await openArtStation(page, inject, { release: mbid });
  await page.waitForSelector('.as-eqbar', { timeout: 20000 });
  await attachShot(testInfo, page, 'restore bar');
  await page.click('.as-eqbar [data-eq="restore"]');
  await until(() => page.evaluate(() => document.querySelectorAll('.as-card.new').length), n => n === 1);
  const got = await page.evaluate(async () => {
    const it = document.querySelector('.as-card.new'), db = await new Promise(ok => { const q = indexedDB.open('mbu-art-queue', 1); q.onsuccess = () => ok(q.result); });
    const f = await new Promise(ok => { const q = db.transaction('files').objectStore('files').getAll(); q.onsuccess = () => ok(q.result); }); db.close();
    const h = await crypto.subtle.digest('SHA-1', f[0].buf);
    return { files: f.length, sha: [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join(''), type: it.querySelector('.as-type').textContent, cmt: (it.querySelector('.as-cmt-text') || {}).textContent, err: (it.querySelector('.as-eqerr') || {}).textContent };
  });
  check(got.files === 1 && got.sha === sha(PNG), 'the image is kept byte for byte');
  check(got.type === 'Back' && got.cmt === 'kept words', `with its type and comment (${JSON.stringify(got)})`);
  check(/IA upload 503/.test(got.err || ''), 'and its error on the card');

  ia.down = false;
  const again = await submit(page);
  check(again.every(r => r.st === '✅'), `all of it went in (${JSON.stringify(again)})`);
  const left = await until(() => queue(page).catch(() => null), x => x && !x.length);
  check(left && !left.length, 'the queue is empty');
  const n = await covers(page, mbid); check(n === 2, `the release has both covers (${n})`);
});

test('#1233: the error queue commits what is kept, and asks when someone else changed the release', { tag: ['@sandbox', '@login', '@web'] }, async ({ page, inject }, testInfo) => {
  test.setTimeout(500000);
  await hooks(page);
  const a = await release(page), b = await release(page); await wipe(page);
  const ia = await archive(page);
  for (const [mbid, f] of [[a, 'back.png'], [b, 'medium.png']]) {
    await openArtStation(page, inject, { release: mbid });
    await drop(page, [f]);
    await until(() => page.evaluate(() => document.querySelectorAll('.as-card.new').length), n => n === 1);
    await submit(page);
    await page.click('#as-commit .as-cm-cancel');
    await until(() => queue(page), x => x.some(e => e.id === mbid));
  }
  // someone adds a Medium to b meanwhile: its entry's base has every cover there now but one of that type
  await page.evaluate(async id => { const e = (await window.__asTest.eq.list()).find(x => x.id === id); e.adds[0].types = ['Front']; e.base = []; await window.__asTest.eq.put(e); }, b);

  await openArtStation(page, inject, { release: RELEASE });
  await page.click('[data-eq="menu"]');
  await page.click('.as-eqm [data-eq="open"]');
  await until(() => page.evaluate(() => document.querySelectorAll('#as-set .as-rr').length), n => n === 2, { timeout: 60000 });
  await until(() => page.evaluate(() => document.querySelectorAll('#as-set .as-card.new').length), n => n === 2, { timeout: 30000 });
  await attachShot(testInfo, page, 'error queue');
  const seen = await page.evaluate(() => ({ clash: [...document.querySelectorAll('#as-set .as-eqc span')].map(x => x.textContent), ops: document.querySelector('.as-commit').textContent, subs: [...document.querySelectorAll('.as-rr-t span')].map(x => x.textContent), filters: [...document.querySelectorAll('[data-grprf]')].map(x => x.textContent) }));
  console.log(JSON.stringify(seen));
  check(seen.clash.length === 1 && /^Front added by someone/.test(seen.clash[0]), `the clash is asked about (${seen.clash})`);

  // changed in the queue: saved there
  await page.evaluate(() => { const c = [...document.querySelectorAll('#as-set .as-card.new')].find(x => x.querySelector('.as-type').textContent === 'Back'); c.querySelector('.as-pencil').click(); });
  await page.fill('#as-set .as-cmt', 'from the queue'); await page.keyboard.press('Escape');
  const saved = await until(() => queue(page), x => x.find(e => e.id === a).adds[0].comment === 'from the queue');
  check(saved.find(e => e.id === a).adds[0].comment === 'from the queue', 'a change made in the queue is saved');

  ia.down = false;
  const first = await submit(page);
  check(first.every(r => r.st === '✅') && first.filter(r => /^Add/.test(r.label)).length === 1, `only the release without a clash went in (${JSON.stringify(first)})`);
  await until(() => page.evaluate(() => !document.querySelector('#as-commit')), Boolean);
  const mid = await until(() => queue(page), x => x.length === 1);
  check(mid.length === 1 && mid[0].id === b, 'the other one waits');

  await page.click('#as-set [data-eq="go"]');
  await until(() => page.evaluate(() => document.querySelectorAll('#as-set .as-eqc').length), n => n === 0);
  const second = await submit(page);
  check(second.every(r => r.st === '✅'), `after Continue it went in (${JSON.stringify(second)})`);
  const end = await until(() => queue(page), x => !x.length); check(!end.length, 'the queue is empty');
  const na = await covers(page, a), nb = await covers(page, b);
  check(na === 2 && nb === 2, `each release has its two covers, once (${na}, ${nb})`);
});

test('#1233: the uploads stop after 5 failures in a row, all of them kept', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await hooks(page);
  await blockPosts(page);
  const ia = await archive(page);
  await openArtStation(page, inject);
  await wipe(page);
  await drop(page, Array.from({ length: 14 }, (_, i) => `booklet ${i + 1}.png`));
  await until(() => page.evaluate(() => document.querySelectorAll('.as-card.new').length), n => n === 14);
  const rs = await submit(page);
  const not = rs.filter(r => /^not tried/.test(r.msg)).length;
  check(ia.tried >= 5 && ia.tried <= 8 && not === 14 - ia.tried, `${ia.tried} tried, ${not} not`);
  await page.click('#as-commit .as-cm-cancel');
  const es = await until(() => queue(page), x => x.length === 1 && x[0].adds.length === 14);
  check(es.length === 1 && es[0].adds.length === 14, 'all 14 are in the queue');
  await wipe(page);
});

test('#1233: a release whose commit window is open in another tab is in the queue, and staged once that closes', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  test.setTimeout(200000);
  await hooks(page);
  await blockPosts(page);
  await archive(page);
  await openArtStation(page, inject);
  await wipe(page);
  await drop(page, ['back.png']);
  await until(() => page.evaluate(() => document.querySelectorAll('.as-card.new').length), n => n === 1);
  await submit(page);
  // the other tab, held open: the lock its commit window has
  const other = await page.context().newPage();
  await other.goto(`${SANDBOX}/robots.txt`);
  await page.click('#as-commit .as-cm-cancel');
  await until(() => page.evaluate(() => navigator.locks.query().then(q => q.held.filter(l => /^mbu-art-queue:/.test(l.name)).length)), n => n === 0);
  await other.evaluate(id => new Promise(ok => { navigator.locks.request('mbu-art-queue:' + id, () => new Promise(done => { window.__done = done; ok(); })); }), RELEASE);
  await openArtStation(page, inject);
  check(await until(() => page.evaluate(() => (document.querySelector('.as-eqm') || {}).textContent), t => t === 'Error queue (1)') === 'Error queue (1)', 'the menu counts it');
  await page.click('[data-eq="menu"]');
  await page.click('.as-eqm [data-eq="open"]');
  const sub = () => page.evaluate(() => [...document.querySelectorAll('#as-set .as-rr')].map(x => x.textContent));
  const held = await until(sub, x => x.length === 1 && /another tab/.test(x[0]));
  check(held.length === 1 && /another tab/.test(held[0]), `the queue lists it and says why it isn't staged (${JSON.stringify(held)})`);
  check(await page.evaluate(() => document.querySelectorAll('#as-set .as-card.new').length) === 0, 'nothing of it is staged');
  await other.evaluate(() => window.__done());
  const n = await until(() => page.evaluate(() => document.querySelectorAll('#as-set .as-card.new').length), x => x === 1, { timeout: 60000 });
  check(n === 1, `its image is staged once the other tab is done (${n})`);
  check(!/another tab/.test((await sub()).join()), 'and the row no longer says so');
  await other.close();
  await wipe(page);
});

test('#1233: the queue opens over a release with changes staged in Event Horizon\'s page, and they are there after', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await hooks(page); await blockPosts(page);
  await page.goto(`${SANDBOX}/release/${RELEASE}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await inject('art_station');
  await until(() => page.evaluate(() => !!(window.__asTest && window.__asTest.eq)), Boolean);
  await wipe(page);
  await page.evaluate(async id => {
    await window.__asTest.eq.put({ id, title: 'kept', at: Date.now(), tries: 1, base: [], failed: true, note: '', set: '', votable: false, removes: [], edits: [], moved: false, order: ['+k'],
      adds: [{ k: 'k', fid: 'f', types: ['Tray'], comment: '', p: { bytes: 1000, w: 9, h: 9 }, replaces: '', sent: '', err: 'x' }] }, [['f', new File(['x'], 'x.png', { type: 'image/png' })]]);
    // what Event Horizon does to show the art in its page
    const slot = document.createElement('div'); slot.id = 'as-slot'; document.querySelector('#content').prepend(slot);
    window.__mount = () => document.dispatchEvent(new CustomEvent('mbu-art-mount', { cancelable: true, detail: JSON.stringify({ release: id }) }));
    window.__mount();
  }, RELEASE);
  const cards = sel => page.evaluate(s => document.querySelectorAll(s).length, sel);
  await until(() => cards('#as-slot .as-card'), n => n > 0, { timeout: 60000 });
  await drop(page, ['back.png', 'medium.png']);
  check(await until(() => cards('#as-slot .as-card.new'), n => n === 2) === 2, 'two covers are staged on the release');
  await page.click('[data-eq="menu"]');
  await page.click('.as-eqm [data-eq="open"]');
  check(await until(() => cards('#as-set .as-card.new'), n => n === 1, { timeout: 60000 }) === 1, 'the queue shows what it keeps');
  check(await page.evaluate(() => window.__mount()) === false && await cards('#as-set .as-card.new') === 1, 'asked for the release again meanwhile, it stays');
  await page.click('#as-set .as-set-back');
  check(await until(() => cards('#as-slot .as-card.new'), n => n === 2) === 2, 'back on the release, its own two are still staged');
  check((await queue(page)).length === 1, 'and the queue still has its entry');
  await wipe(page);
});

test('#1233: a release whose covers went in after all is taken off the queue', { tag: ['@sandbox', '@login'] }, async ({ page, inject }) => {
  await hooks(page); await blockPosts(page);
  await openArtStation(page, inject); await wipe(page);
  await page.evaluate(async id => {
    const doc = new DOMParser().parseFromString(await (await fetch(`/release/${id}/cover-art`)).text(), 'text/html');
    const ids = [...new Set([...doc.querySelectorAll('.artwork-cont a[href]')].map(a => (/\/(\d{6,})[^/]*$/.exec(a.getAttribute('href')) || [])[1]).filter(Boolean))];
    if (!ids.length) throw new Error('no covers on the release');
    await window.__asTest.eq.put({ id, title: 'went in', at: Date.now(), tries: 1, base: [], failed: true, note: '', set: '', votable: false, removes: [], edits: [], moved: false, order: [...ids.slice(0, -1), '+k'],
      adds: [{ k: 'k', fid: 'f', types: ['Front'], comment: '', p: { bytes: 1000 }, replaces: '', sent: ids[ids.length - 1], err: 'add 503' }] }, [['f', new File(['x'], 'x.png')]]);
    window.__asTest.eq.open();
  }, RELEASE);
  const none = await until(() => page.evaluate(() => (document.querySelector('#as-set .as-rr-none') || {}).textContent), t => /Nothing waits/.test(t), { timeout: 60000 });
  check(/Nothing waits/.test(none || ''), `the queue doesn't list it (${none})`);
  const left = await until(() => queue(page), x => !x.length); check(!left.length, 'nor keeps it');
  await wipe(page);
});

test('#1233: Clear in the settings empties the queue, all but what another tab is committing', { tag: ['@sandbox', '@login'] }, async ({ page, inject }, testInfo) => {
  await hooks(page); await blockPosts(page);
  await openArtStation(page, inject); await wipe(page);
  await page.evaluate(async here => {
    for (const id of [here, 'aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-0000-4000-8000-000000000002']) await window.__asTest.eq.put({ id, title: id, at: Date.now(), tries: 1, base: [], failed: true, note: '', set: '', votable: false, removes: [], edits: [], moved: false, order: ['+k'],
      adds: [{ k: 'k' + id, fid: 'f' + id, types: ['Front'], comment: '', p: { bytes: 1000 }, replaces: '', sent: '', err: 'x' }] }, [['f' + id, new File(['x'], 'x.png')]]);
  }, RELEASE);
  await openArtStation(page, inject);
  await page.waitForSelector('.as-eqbar');
  const other = await page.context().newPage(); await other.goto(`${SANDBOX}/robots.txt`);
  await other.evaluate(() => new Promise(ok => { navigator.locks.request('mbu-art-queue:aaaaaaaa-0000-4000-8000-000000000002', () => new Promise(done => { window.__done = done; ok(); })); }));
  const settings = () => page.evaluate(() => document.dispatchEvent(new CustomEvent('mbu-open-settings', { detail: 'art_station', cancelable: true })));
  const row = () => page.evaluate(() => document.querySelector('#as-setup .as-setup-eq').textContent);
  const files = () => page.evaluate(() => new Promise(res => { const q = indexedDB.open('mbu-art-queue'); q.onsuccess = () => { const r = q.result.transaction('files').objectStore('files').getAllKeys(); r.onsuccess = () => { q.result.close(); res(r.result.length); }; }; }));
  let asked = [], yes = false; page.on('dialog', d => { asked.push(d.message()); return yes ? d.accept() : d.dismiss(); });
  await settings();
  await attachShot(testInfo, page, 'settings');
  check(/3 releases/.test(await row()), `the settings count it (${await row()})`);
  await page.click('#as-setup [data-eq="clear"]');
  await until(() => asked.length, n => n === 1);
  check((await queue(page)).length === 3, 'cancelled, nothing goes');
  yes = true; await page.click('#as-setup [data-eq="clear"]');
  const left = await until(() => queue(page), x => x.length === 1);
  check(left.length === 1 && /2$/.test(left[0].id) && /1 release being committed in another tab stays/.test(asked[1]), `only the one another tab commits stays, as it says (${asked[1]})`);
  check(/1 release,/.test(await until(row, t => /1 release,/.test(t))) && await files() === 1, 'the line says so, and the images are gone');
  check(await page.locator('.as-eqbar').count() === 0, 'the page no longer offers its changes');
  await other.evaluate(() => window.__done()); await other.close();
  await page.click('#as-setup [data-eq="clear"]');
  check(/empty/.test(await until(row, t => /empty/.test(t))) && await files() === 0, 'and then all is gone');
  // empty, it is still in the palette
  const cmd = await page.evaluate(() => { const c = window.__mbuPalette['Art Station']().find(x => x.id === 'queue'); document.getElementById('as-setup').remove(); if (c) c.run(); return c && c.label; });
  check(cmd === 'Error queue (empty)', `the palette has it, empty (${cmd})`);
  check(await until(() => page.evaluate(() => (document.querySelector('#as-set .as-rr-none') || {}).textContent), t => /Nothing waits/.test(t)) === 'Nothing waits in the error queue', 'and it opens, saying so');
  await attachShot(testInfo, page, 'empty queue');
});

test('#1233: the settings open where Art Station is started for them only', { tag: '@sandbox' }, async ({ page, inject }) => {
  await page.goto(`${SANDBOX}/doc/About`, { waitUntil: 'domcontentloaded' });
  await inject('art_station', { transform: s => 'var MBU_SETTINGS_ONLY = true;\n' + s });
  check(await until(() => page.locator('#as-setup .as-setup-uptimeout').count(), n => n === 1) === 1, 'they open');
});

test('#1233: what someone changed since is told from what doesn\'t matter', { tag: ['@sandbox'] }, async ({ page, inject }) => {
  await hooks(page);
  await openArtStation(page, inject);
  const r = await page.evaluate(() => {
    const { compare, order } = window.__asTest.eq, c = (id, types, comment = '') => ({ id, types, comment });
    const E = o => Object.assign({ id: 'r', base: [c('1', ['Front']), c('2', ['Back']), c('3', ['Medium'])], adds: [], removes: [], edits: [], moved: false, order: ['1', '2', '3'] }, o);
    const run = (e, now) => { const x = compare(e, now); return { kinds: x.clash.map(y => y.kind), done: x.done, gone: x.gone, moved: e.moved, left: [e.adds.length, e.removes.length, e.edits.length], order: order(e, now.map(y => y.id)) }; };
    const now = [c('1', ['Front']), c('2', ['Back']), c('3', ['Medium'])], add = (k, types, sent = '') => ({ k, types, comment: '', sent, replaces: '' });
    const edit = (id, f, t) => ({ id, from: f, to: t }), X = (types, comment = '') => ({ types, comment });
    return {
      same: run(E({ adds: [add('a', ['Front'])], order: ['+a', '1', '2', '3'] }), now),
      other: run(E({ adds: [add('a', ['Front'])], order: ['1', '+a', '2', '3'] }), [...now, c('9', ['Sticker'])]),
      added: run(E({ adds: [add('a', ['Front'])], order: ['1', '2', '3', '+a'] }), [...now, c('9', ['Front'])]),
      sent: run(E({ adds: [add('a', ['Front'], '9')], order: ['+a', '1', '2', '3'] }), [...now, c('9', ['Front'])]),
      sentAlone: run({ ...E({}), base: [], adds: [add('a', ['Front'], '9')], order: ['+a'] }, [c('9', ['Front'])]),
      removed: run(E({ removes: [{ id: '2', types: ['Back'] }] }), [now[0], now[2]]),
      editGone: run(E({ edits: [edit('2', X(['Back']), X(['Back'], 'x'))] }), [now[0], now[2]]),
      editSame: run(E({ edits: [edit('2', X(['Back']), X(['Back'], 'x'))] }), [now[0], c('2', ['Back'], 'x'), now[2]]),
      editOther: run(E({ edits: [edit('2', X(['Back']), X(['Back'], 'x'))] }), [now[0], c('2', ['Tray']), now[2]]),
      editClash: run(E({ edits: [edit('2', X(['Back']), X(['Back'], 'x'))] }), [now[0], c('2', ['Back'], 'y'), now[2]]),
      moved: run(E({ moved: true, order: ['3', '1', '2'] }), [...now, c('9', ['Sticker'])]),
      movedToo: run(E({ moved: true, order: ['3', '1', '2'] }), [now[1], now[0], now[2]]),
    };
  });
  const is = (k, kinds, more = {}) => check(JSON.stringify(r[k].kinds) === JSON.stringify(kinds) && Object.entries(more).every(([p, v]) => JSON.stringify(r[k][p]) === JSON.stringify(v)), `${k}: ${JSON.stringify(r[k])}`);
  is('same', [], { order: ['+a', '1', '2', '3'] });
  is('other', [], { order: ['1', '+a', '2', '3', '9'] });
  is('added', ['added']);
  is('sent', [], { done: 1, left: [0, 0, 0], order: ['9', '1', '2', '3'] });
  is('sentAlone', [], { done: 1, left: [0, 0, 0] }); check(r.sentAlone.moved === false && r.sent.moved === true, 'its place is left to enter only when it isn\'t there already');
  is('removed', [], { done: 1, left: [0, 0, 0] });
  is('editGone', [], { gone: 1, left: [0, 0, 0] });
  is('editSame', [], { done: 1, left: [0, 0, 0] });
  is('editOther', [], { left: [0, 0, 1] });
  is('editClash', ['changed'], { left: [0, 0, 1] });
  is('moved', [], { order: ['3', '1', '2', '9'] });
  is('movedToo', ['order']);
});
