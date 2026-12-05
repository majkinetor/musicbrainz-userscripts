// Storage tab: what fills MusicBrainz's localStorage, by script, and a way to clear it.
// A browser gives a site about 5 million characters (10 MB as UTF-16); when that is full, every
// script's writes fail, and Platform Check can no longer cache a scan or queue an add.
var ST_STORE_LIMIT = 10 * 1048576;
var ST_STORE_OWNERS = [
  [/^mbu:mb-gate/, 'Network gate'],
  [/^mbu-st-/, 'String Theory'],
  [/^(?:mbu[.:-]|mbtools:|mbLastWrite$)/, 'Shared'],
  [/^(?:apollo(?:Editor[.:]|[.:])|ae-)/, 'Apollo Editor'],
  [/^artstation:/, 'Art Station'],
  [/^bcp_/, 'Bandcamp Player Enhanced'],
  // discogs-preflight-: the cache of Discogs Credits, Credit Hoarder's old name, which nothing reads now
  [/^(?:ch[.:-]|discogs-(?:importer|urlcheck|release|preflight)-)/, 'Credit Hoarder'],
  [/^(?:eh[.:-]|event_horizon\.)/, 'Event Horizon'],
  [/^falcon:/, 'Falcon'],
  [/^fc[.:]/, 'First Contact'],
  [/^fusion[.:]/, 'Fusion'],
  [/^(?:fl:|fuzzy_logic:)/, 'Fuzzy Logic'],
  [/^gt[.:-]/, 'Group Therapy'],
  [/^(?:ii:|isrc:|isrcScout\.)/, 'ISRC Scout'],
  [/^mc[.:]/, 'Mission Control'],
  [/^pc:/, 'Platform Check'],
  [/^mammoth[.:-]/, 'Mammoth'],
  [/^(?:string_theory[.:]|st[:-])/, 'String Theory'],
  // not the suite's, but known
  [/^(?:recentAutocompleteEntities|copiedArtistCredit)$/, 'MusicBrainz'],
  [/^ROpdebee_/, 'ROpdebee\'s scripts'],
  [/^(?:jesus2099|MMR2099)/, 'jesus2099\'s scripts']
];
var ST_STORE_OTHER = 'Other scripts';
var ST_STORE_FOREIGN = { 'MusicBrainz': 1, 'ROpdebee\'s scripts': 1, 'jesus2099\'s scripts': 1 };
// a script of the suite (or its shared keys), not MusicBrainz's or another author's
function stStoreSuite(o) { return o !== ST_STORE_OTHER && !ST_STORE_FOREIGN[o]; }
function stStoreOwner(k) {
  for (var i = 0; i < ST_STORE_OWNERS.length; i++) if (ST_STORE_OWNERS[i][0].test(k)) return ST_STORE_OWNERS[i][1];
  return ST_STORE_OTHER;
}
// a cache: data a script reads again when it is gone (the same keys Sync leaves out as caches)
function stStoreIsCache(k) {
  var o = stStoreOwner(k);
  return stStoreSuite(o)
    && /(?:cache(?:$|[.:-])|^discogs-(?:urlcheck|release|preflight)-|^mbu[.:]artimg|^eh\.(?:kept|ratings|relhd)|^pc:(?:mbdata:|apple-storefronts)|:bg-log$|^mbu\.logHistory$|^mbu-st-icon-fit$)/i.test(k);
}
function stStoreMb(b) { return b >= 1048576 ? (b / 1048576).toFixed(2) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
function stStoreScan() {
  var all = [];
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i); if (k == null) continue;
      all.push({ k: k, size: (k.length + (localStorage.getItem(k) || '').length) * 2, owner: stStoreOwner(k), cache: stStoreIsCache(k) });
    }
  } catch (e) { return null; }
  return all;
}
// the storage view takes About's place in the settings window; Back, or any tab, returns
function stStoreView(root, on) {
  var a = root.querySelector('#st-p-a'), d = root.querySelector('#st-p-d');
  if (!a || !d) return;
  a.hidden = on; d.hidden = !on;
  if (on) stStoragePaint(d);
}
function stStorageMarkup() {
  return '<div class="st-store-head"><h3 class="st-about-h">MusicBrainz storage</h3><button type="button" class="st-b" id="st-store-refresh">Refresh</button><button type="button" class="st-b" id="st-store-copy">Copy as Markdown</button><button type="button" class="st-b" data-st-all="1">Delete all</button><button type="button" class="st-b" id="st-store-back">Back</button></div>'
    + '<div class="st-store-bar" role="meter" aria-label="Storage used" aria-valuemin="0" aria-valuemax="100"><span></span></div>'
    + '<div class="st-cap" id="st-store-sum"></div>'
    + '<h3 class="st-about-h">By script</h3><div class="st-store-list" id="st-store-owners"></div>'
    + '<h3 class="st-about-h">Largest entries</h3><div class="st-store-list st-store-keys" id="st-store-keys"></div>'
    + '<div class="st-cap">A cache fills again when a script needs it. Other entries hold your settings, or belong to MusicBrainz and other extensions.</div>';
}
function stStoragePaint(root) {
  var all = stStoreScan(), q = function (s) { return root.querySelector(s); };
  if (!all) { q('#st-store-sum').textContent = 'The browser does not let scripts read this site\'s storage.'; return; }
  var total = 0; all.forEach(function (e) { total += e.size; });
  var pct = Math.min(100, Math.round(total / ST_STORE_LIMIT * 100)), bar = q('.st-store-bar');
  bar.setAttribute('aria-valuenow', String(pct)); bar.classList.toggle('st-full', pct >= 90);
  bar.firstChild.style.width = pct + '%';
  q('#st-store-sum').textContent = stStoreMb(total) + ' of about 10 MB used (' + pct + ' %), in ' + all.length + ' entries.'
    + (pct >= 90 ? ' The storage is almost full: scripts cannot save their caches.' : '');
  var by = {};
  all.forEach(function (e) {
    var o = by[e.owner] || (by[e.owner] = { name: e.owner, size: 0, n: 0, cache: 0, cn: 0 });
    o.size += e.size; o.n++; if (e.cache) { o.cache += e.size; o.cn++; }
  });
  var owners = Object.keys(by).map(function (n) { return by[n]; }).sort(function (a, b) { return b.size - a.size; });
  q('#st-store-owners').innerHTML = owners.map(function (o) {
    return '<div class="st-store-row"><span class="st-store-name">' + stEsc(o.name) + '</span>'
      + '<span class="st-store-n">' + o.n + (o.n === 1 ? ' entry' : ' entries') + '<span class="st-store-nsize"> · ' + stStoreMb(o.size) + '</span></span>'
      + '<span class="st-store-size">' + stStoreMb(o.size) + '</span>'
      + '<span class="st-store-act">' + (stStoreSuite(o.name) ? (o.cn ? '<button type="button" class="st-b" data-st-clear="' + stEsc(o.name) + '">Clear cache (' + stStoreMb(o.cache) + ')</button>' : '')
        // other scripts' entries: often left by a script that is gone, since uninstalling one leaves them
        : '<button type="button" class="st-b" data-st-group="' + stEsc(o.name) + '">Delete</button>') + '</span></div>';
  }).join('');
  var top = all.slice().sort(function (a, b) { return b.size - a.size; }).slice(0, 15);
  q('#st-store-keys').innerHTML = top.map(function (e) {
    return '<div class="st-store-row"><code class="st-store-name" title="' + stEsc(e.k) + '">' + stEsc(e.k) + '</code>'
      + '<span class="st-store-n">' + stEsc(e.owner) + (e.cache ? ', cache' : '') + '<span class="st-store-nsize"> · ' + stStoreMb(e.size) + '</span></span>'
      + '<span class="st-store-size">' + stStoreMb(e.size) + '</span>'
      + '<span class="st-store-act"><button type="button" class="st-b" data-st-del="' + stEsc(e.k) + '">Delete</button></span></div>';
  }).join('');
}
// every entry, largest first, as Markdown for an issue; values are left out (they can hold tokens)
function stStorageText() {
  var all = stStoreScan();
  if (!all) return 'MusicBrainz storage: not readable';
  var total = 0, by = {};
  all.forEach(function (e) {
    total += e.size;
    var o = by[e.owner] || (by[e.owner] = { name: e.owner, size: 0, n: 0, cache: 0 });
    o.size += e.size; o.n++; if (e.cache) o.cache += e.size;
  });
  var cell = function (s) { return String(s).replace(/\|/g, '\\|').replace(/`/g, "'"); };
  var lines = ['## MusicBrainz storage', '',
    stStoreMb(total) + ' of about 10 MB used (' + Math.round(total / ST_STORE_LIMIT * 100) + ' %), in ' + all.length + ' entries · String Theory v' + ST_VERSION + ' · ' + navigator.userAgent, '',
    '| Script | Entries | Size | Cache |', '| --- | ---: | ---: | ---: |'];
  Object.keys(by).map(function (n) { return by[n]; }).sort(function (a, b) { return b.size - a.size; }).forEach(function (o) {
    lines.push('| ' + cell(o.name) + ' | ' + o.n + ' | ' + stStoreMb(o.size) + ' | ' + (o.cache ? stStoreMb(o.cache) : '') + ' |');
  });
  lines.push('', '<details><summary>All ' + all.length + ' entries</summary>', '', '| Key | Owner | Size |', '| --- | --- | ---: |');
  all.sort(function (a, b) { return b.size - a.size; }).forEach(function (e) {
    lines.push('| `' + cell(e.k) + '` | ' + cell(e.owner) + (e.cache ? ', cache' : '') + ' | ' + stStoreMb(e.size) + ' |');
  });
  lines.push('', '</details>');
  return lines.join('\n');
}
function stStorageBind(root) {
  var paint = function () { stStoragePaint(root); };
  root.querySelector('#st-store-refresh').onclick = paint;
  root.querySelector('#st-store-copy').onclick = function () {
    stCopy(stStorageText(), function (ok) { try { stUI().mbuToast(ok ? '✓ Storage copied as Markdown' : '⚠ Couldn’t copy the storage'); } catch (e) { /* no toast */ } });
  };
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-st-clear],button[data-st-del],button[data-st-group],button[data-st-all]');
    if (!b) return;
    // a second click within 4 s does it: a delete cannot be undone
    if (!b.dataset.armed) {
      b.dataset.armed = b.textContent; b.textContent = b.dataset.stDel != null ? 'Delete it?' : b.dataset.stClear != null ? 'Clear it?' : b.dataset.stAll != null ? 'Delete all?' : 'Delete them?';
      setTimeout(function () { if (b.isConnected && b.dataset.armed) { b.textContent = b.dataset.armed; delete b.dataset.armed; } }, 4000);
      return;
    }
    var gone = 0, freed = 0;
    try {
      if (b.dataset.stDel != null) {
        var v = localStorage.getItem(b.dataset.stDel);
        if (v != null) { freed = (b.dataset.stDel.length + v.length) * 2; localStorage.removeItem(b.dataset.stDel); gone = 1; }
      } else {
        var d = b.dataset, hit = d.stAll != null ? function () { return true; }
          : d.stGroup != null ? function (x) { return x.owner === d.stGroup; }
          : function (x) { return x.cache && x.owner === d.stClear; };
        (stStoreScan() || []).forEach(function (x) {
          if (hit(x)) { localStorage.removeItem(x.k); gone++; freed += x.size; }
        });
      }
    } catch (err) { /* storage blocked */ }
    try { stUI().mbuToast('Removed ' + gone + (gone === 1 ? ' entry' : ' entries') + ', ' + stStoreMb(freed) + ' freed'); } catch (err) { /* no toast */ }
    paint();
  });
}
ST_CSS += '#st-cfg .st-store-head{display:flex;align-items:center;gap:12px;margin-bottom:8px}#st-cfg .st-store-head h3{margin:0}#st-cfg #st-store-back{margin-left:auto}'
  + '#st-cfg .st-store-bar{height:6px;background:var(--mbu-border);border-radius:3px;overflow:hidden;margin:4px 0}#st-cfg .st-store-bar>span{display:block;height:100%;background:var(--mbu-accent)}#st-cfg .st-store-bar.st-full>span{background:#c0392b}'
  + '#st-cfg #st-store-sum{margin-bottom:14px}#st-cfg #st-p-d h3.st-about-h{margin:12px 0 4px}'
  + '#st-cfg .st-store-list{max-height:220px;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--mbu-border) transparent}'
  + '#st-cfg .st-store-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,max-content) 64px 150px;align-items:center;gap:12px;min-height:30px;border-bottom:1px solid var(--mbu-border)}'
  + '#st-cfg .st-store-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#st-cfg code.st-store-name{font-size:11px}'
  + '#st-cfg .st-store-n{color:var(--mbu-text-weak);white-space:nowrap}#st-cfg .st-store-size{text-align:right;font-variant-numeric:tabular-nums}#st-cfg .st-store-act{text-align:right}#st-cfg .st-store-nsize{display:none}'
  + '@container(max-width:520px){#st-cfg .st-store-row{grid-template-columns:minmax(0,1fr) auto;row-gap:2px;padding:4px 0}#st-cfg .st-store-n{grid-column:1}#st-cfg .st-store-act{grid-column:2;grid-row:1/3}#st-cfg .st-store-size{display:none}#st-cfg .st-store-nsize{display:inline}}';
