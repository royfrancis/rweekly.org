/* Feed list page: loads rss_feeds.csv and shows it as a searchable, sortable, paginated table. */
(function () {
  var root = document.getElementById('feed-root');
  if (!root) return;

  var PER_PAGE = parseInt(root.getAttribute('data-per-page'), 10) || 25;
  var tools = document.getElementById('feed-tools');
  var search = document.getElementById('feed-search');
  var stateSel = document.getElementById('feed-state');
  var count = document.getElementById('feed-count');
  var wrap = document.getElementById('feed-table-wrap');
  var body = document.getElementById('feed-body');
  var empty = document.getElementById('feed-empty');
  var pager = document.getElementById('feed-pager');
  var sortBtns = root.querySelectorAll('.feed-sort');

  var feeds = [];
  var matches = [];
  var page = 1;
  var sort = { key: '', dir: 1 };

  // ---- CSV (quoted fields, "" escapes, CRLF; one row in the file has an unquoted field)
  function parseCsv(text) {
    var rows = [], row = [], field = '', quoted = false, c;
    if (text.charAt(0) === '﻿') text = text.slice(1);
    for (var i = 0; i < text.length; i++) {
      c = text.charAt(i);
      if (quoted) {
        if (c === '"') {
          if (text.charAt(i + 1) === '"') { field += '"'; i++; } else { quoted = false; }
        } else { field += c; }
      } else if (c === '"') { quoted = true; }
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text.charAt(i + 1) === '\n') i++;
        row.push(field); field = '';
        if (row.length > 1 || row[0] !== '') rows.push(row);
        row = [];
      } else { field += c; }
    }
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    return rows;
  }

  function isHttp(u) { return /^https?:\/\//i.test(u); }

  // TWITTER column holds @handles, x.com / twitter.com / bsky.app URLs and a few bare names.
  function social(v) {
    v = (v || '').trim();
    var m;
    if (!v) return null;
    if (v.charAt(0) === '@') return { text: v, href: 'https://x.com/' + v.slice(1), net: 'X' };
    if ((m = /^https?:\/\/(?:www\.)?(?:twitter|x)\.com\/([^\/?#]+)/i.exec(v))) return { text: '@' + m[1], href: v, net: 'X' };
    if ((m = /^https?:\/\/bsky\.app\/profile\/([^\/?#]+)/i.exec(v))) return { text: m[1], href: v, net: 'Bluesky' };
    if (isHttp(v)) return { text: v.replace(/^https?:\/\/(www\.)?/i, ''), href: v, net: '' };
    return { text: v, href: '', net: '' };
  }

  function toFeeds(rows) {
    var head = rows[0].map(function (h) { return h.trim().toUpperCase(); });
    var iUrl = head.indexOf('URL'), iOn = head.indexOf('ENABLE'), iSoc = head.indexOf('TWITTER');
    return rows.slice(1).map(function (r) {
      var url = (r[iUrl] || '').trim();
      var active = (r[iOn] || '').trim() === '1';
      var soc = social(iSoc > -1 ? r[iSoc] : '');
      var shown = url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
      var slash = shown.indexOf('/');
      return {
        url: url,
        host: slash === -1 ? shown : shown.slice(0, slash),
        path: slash === -1 ? '' : shown.slice(slash),
        active: active,
        soc: soc,
        text: (shown + ' ' + (soc ? soc.text + ' ' + soc.net : '') + ' ' + (active ? 'active' : 'paused')).toLowerCase()
      };
    }).filter(function (f) { return f.url; });
  }

  // ---- rendering
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function row(f) {
    var tr = el('tr');
    var td = el('td', 'feed-url');
    var a = isHttp(f.url) ? el('a') : el('span');
    if (a.tagName === 'A') { a.href = f.url; a.target = '_blank'; a.rel = 'noopener'; }
    a.appendChild(el('span', 'feed-host', f.host));
    if (f.path) a.appendChild(el('span', 'feed-path', f.path));
    td.appendChild(a);
    tr.appendChild(td);

    td = el('td');
    td.appendChild(el('span', 'feed-state ' + (f.active ? 'is-active' : 'is-paused'), f.active ? 'Active' : 'Paused'));
    tr.appendChild(td);

    td = el('td', 'feed-social');
    if (f.soc) {
      var s = f.soc.href ? el('a') : el('span');
      if (f.soc.href) { s.href = f.soc.href; s.target = '_blank'; s.rel = 'noopener'; }
      s.textContent = f.soc.text;
      td.appendChild(s);
      if (f.soc.net) td.appendChild(el('span', 'feed-net', f.soc.net));
    } else {
      td.appendChild(el('span', 'feed-none', '—'));
    }
    tr.appendChild(td);
    return tr;
  }

  function pageCount() { return Math.max(1, Math.ceil(matches.length / PER_PAGE)); }

  // Same pill pager as /archive.
  function pagerHtml() {
    var total = pageCount(), out = [];
    function link(n, label, cls) {
      return '<a class="' + cls + '" href="?page=' + n + '" data-page="' + n + '">' + label + '</a>';
    }
    out.push(page > 1 ? link(page - 1, '&lsaquo; Previous', 'pagination-item newer')
                      : '<span class="pagination-item newer">&lsaquo; Previous</span>');
    out.push('<span class="pagination-pages">');
    for (var n = 1; n <= total; n++) {
      var d = n - page;
      var near = n === 1 || n === total || (d >= -2 && d <= 2) ||
                 (d === -3 && n === 2) || (d === 3 && n === total - 1);
      if (near) {
        out.push(n === page ? '<span class="page-num current" aria-current="page">' + n + '</span>'
                            : link(n, n, 'page-num'));
      } else if (d === -3 || d === 3) {
        out.push('<span class="page-gap" aria-hidden="true">&hellip;</span>');
      }
    }
    out.push('</span>');
    out.push(page < total ? link(page + 1, 'Next &rsaquo;', 'pagination-item older')
                          : '<span class="pagination-item older">Next &rsaquo;</span>');
    return out.join('');
  }

  function render(scroll) {
    page = Math.min(Math.max(1, page), pageCount());
    var start = (page - 1) * PER_PAGE;
    var shown = matches.slice(start, start + PER_PAGE);
    body.textContent = '';
    shown.forEach(function (f) { body.appendChild(row(f)); });

    wrap.hidden = !matches.length;
    empty.hidden = matches.length > 0;
    pager.hidden = pageCount() < 2;
    pager.innerHTML = pagerHtml();

    var active = feeds.filter(function (f) { return f.active; }).length;
    count.textContent = matches.length
      ? 'Showing ' + (start + 1) + '–' + (start + shown.length) + ' of ' + matches.length +
        (matches.length === feeds.length ? ' feeds (' + active + ' active)' : ' matching feeds')
      : '';
    if (scroll) root.scrollIntoView();
  }

  function applyFilter(keepPage) {
    var q = search.value.trim().toLowerCase();
    var st = stateSel.value;
    matches = feeds.filter(function (f) {
      if (st === 'active' && !f.active) return false;
      if (st === 'paused' && f.active) return false;
      return !q || f.text.indexOf(q) !== -1;
    });
    if (sort.key) {
      var key = sort.key, dir = sort.dir;
      matches = matches.slice().sort(function (a, b) {
        var x = key === 'status' ? (a.active ? 0 : 1) : a.url.toLowerCase().replace(/^https?:\/\/(www\.)?/, '');
        var y = key === 'status' ? (b.active ? 0 : 1) : b.url.toLowerCase().replace(/^https?:\/\/(www\.)?/, '');
        return (x < y ? -1 : x > y ? 1 : 0) * dir;
      });
    }
    if (!keepPage) page = 1;
    render(false);
  }

  function pageFromUrl() {
    var m = /[?&]page=(\d+)/.exec(location.search);
    return m ? parseInt(m[1], 10) : 1;
  }

  function go(n, push) {
    page = n;
    render(true);
    if (push) history.pushState({ page: page }, '', page === 1 ? location.pathname : '?page=' + page);
  }

  function setSort(key) {
    sort = sort.key === key ? { key: key, dir: -sort.dir } : { key: key, dir: 1 };
    Array.prototype.forEach.call(sortBtns, function (b) {
      b.parentNode.setAttribute('aria-sort', b.getAttribute('data-key') === sort.key
        ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none');
    });
    applyFilter();
    if (location.search) history.replaceState({}, '', location.pathname);
  }

  function fail() {
    count.textContent = 'Could not load the feed list. You can read the raw file instead: ';
    var a = el('a', '', 'rss_feeds.csv');
    a.href = root.getAttribute('data-src');
    count.appendChild(a);
  }

  var xhr = new XMLHttpRequest();
  xhr.open('GET', root.getAttribute('data-src'));
  xhr.onreadystatechange = function () {
    if (xhr.readyState !== 4) return;
    if (xhr.status !== 200) { fail(); return; }
    var rows = parseCsv(xhr.responseText);
    if (rows.length < 2) { fail(); return; }
    feeds = toFeeds(rows);
    matches = feeds;
    tools.hidden = false;
    page = pageFromUrl();
    render(false);
  };
  xhr.send();

  search.addEventListener('input', function () { applyFilter(false); if (location.search) history.replaceState({}, '', location.pathname); });
  stateSel.addEventListener('change', function () { applyFilter(false); if (location.search) history.replaceState({}, '', location.pathname); });
  Array.prototype.forEach.call(sortBtns, function (b) {
    b.addEventListener('click', function () { setSort(b.getAttribute('data-key')); });
  });
  pager.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-page]') : null;
    if (!a) return;
    e.preventDefault();
    go(parseInt(a.getAttribute('data-page'), 10), true);
  });
  window.addEventListener('popstate', function () { page = pageFromUrl(); render(true); });
})();
