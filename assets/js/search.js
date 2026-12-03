// Site search: navbar dropdown + the /search.html results page.
//
// The index (search.json, built by Liquid) and MiniSearch are fetched lazily, on first focus
// of the navbar box, the "/" shortcut or load of the results page, so ordinary page views
// never pay for them.
(function () {
  'use strict';

  var script = document.currentScript;
  var src = script && script.src || '';
  var base = src.replace(/assets\/js\/search\.js.*$/, '');
  var ver = (src.match(/\?(.*)$/) || [])[1];
  var bust = ver ? '?' + ver : '';
  var LIB_URL = base + 'assets/js/minisearch.min.js' + bust;
  var INDEX_URL = base + 'search.json' + bust;

  var DROPDOWN_MAX = 8;
  var PAGE_SIZE = 20;
  var KIND_LABEL = { i: 'Post', l: 'Link', p: 'Page' };
  var BADGE_CLASS = { i: 'badge--filled', l: '', p: 'badge--muted' };
  var STOP = { a: 1, an: 1, the: 1, of: 1, and: 1, or: 1, in: 1, on: 1, to: 1, for: 1, with: 1, is: 1, are: 1 };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var docs = [];
  var mini = null;
  var loading = null;
  var failed = false;
  var textarea = document.createElement('textarea');

  // ---- helpers

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function decode(s) {
    if (!s || s.indexOf('&') < 0) return s || '';
    textarea.innerHTML = s;
    return textarea.value;
  }

  function cleanDesc(s) {
    return decode(s).replace(/^\s*[-–—:|]+\s*/, '');
  }

  function niceDate(iso) {
    if (!iso) return '';
    return parseInt(iso.slice(8, 10), 10) + ' ' + MONTHS[parseInt(iso.slice(5, 7), 10) - 1] + ' ' + iso.slice(0, 4);
  }

  function host(u) {
    var m = /^https?:\/\/([^\/?#]+)/i.exec(u);
    return m ? m[1].replace(/^www\./, '') : '';
  }

  function issueLabel(url) {
    return url.replace(/^.*\//, '').replace(/\.html$/, '');
  }

  function processTerm(term) {
    term = term.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    return STOP[term] ? null : term;
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      var args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(null, args); }, ms);
    };
  }

  // Case-insensitive regex matching the start of any of the given words (null if none).
  function highlighter(words) {
    var list = words.filter(Boolean)
      .sort(function (a, b) { return b.length - a.length; })
      .map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    return list.length ? new RegExp('\\b(' + list.join('|') + ')', 'gi') : null;
  }

  function mark(text, re) {
    if (!re) return esc(text);
    var out = '', last = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(text))) {
      if (!m[0]) { re.lastIndex++; continue; }
      out += esc(text.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>';
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }

  // ---- index

  function loadScript(url) {
    return new Promise(function (resolve, reject) {
      if (window.MiniSearch) return resolve();
      var s = document.createElement('script');
      s.src = url;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function build(data) {
    var issues = data.issues;
    var minDate = issues[issues.length - 1][2];
    var span = (Date.parse(issues[0][2]) - Date.parse(minDate)) || 1;

    function recency(iso) { return (Date.parse(iso) - Date.parse(minDate)) / span; }

    issues.forEach(function (it) {
      docs.push({ id: docs.length, k: 'i', t: decode(it[0]), u: it[1], d: '', s: '', date: it[2], rec: recency(it[2]) });
    });
    var issueDate = issues.map(function (it) { return it[2]; });
    data.items.forEach(function (it) {
      docs.push({
        id: docs.length, k: 'l', p: it[0], s: decode(it[1]).trim(), t: decode(it[2]), u: it[3], d: cleanDesc(it[4]),
        date: issueDate[it[0]], rec: recency(issueDate[it[0]])
      });
    });
    data.pages.forEach(function (it) {
      docs.push({ id: docs.length, k: 'p', t: decode(it[0]), u: it[1], d: decode(it[2] || ''), s: '', date: '', rec: 0 });
    });
    docs.issues = issues;

    mini = new MiniSearch({
      fields: ['t', 'd', 's'],
      processTerm: processTerm,
      searchOptions: {
        boost: { t: 3, s: 0.5 },
        prefix: true,
        fuzzy: function (term) { return term.length > 4 ? 0.2 : false; },
        processTerm: processTerm,
        boostDocument: function (id) {
          var doc = docs[id];
          // Issue and page hits are the better landing spots; newer issues win ties.
          return (doc.k === 'l' ? 1 : 1.3) * (1 + 0.25 * doc.rec);
        }
      }
    });
    return mini.addAllAsync(docs, { chunkSize: 4000 });
  }

  function load() {
    if (loading) return loading;
    loading = loadScript(LIB_URL)
      .then(function () { return fetch(INDEX_URL); })
      .then(function (r) {
        if (!r.ok) throw new Error('search.json ' + r.status);
        return r.json();
      })
      .then(build)
      .catch(function (e) {
        failed = true;
        console.error('Search index failed to load', e);
      });
    return loading;
  }

  // Ranked, de-duplicated results (the same link can be featured in several issues).
  function search(query) {
    if (!mini) return [];
    var res = mini.search(query, { combineWith: 'AND' });
    if (!res.length && /\s/.test(query.trim())) res = mini.search(query, { combineWith: 'OR' });
    var seen = {};
    var out = [];
    res.forEach(function (r) {
      var doc = docs[r.id];
      if (seen[doc.u]) return;
      seen[doc.u] = 1;
      out.push({ doc: doc, score: r.score });
    });
    // Highlight what was typed (as word prefixes); fuzzy matches are ranked but not marked.
    var words = {};
    res.slice(0, 50).forEach(function (r) { (r.queryTerms || []).forEach(function (w) { words[w] = 1; }); });
    out.re = highlighter(Object.keys(words));
    return out;
  }

  function issueOf(doc) {
    return doc.k === 'l' ? docs.issues[doc.p] : null;
  }

  function metaLine(doc, withLinks) {
    var bits = [];
    if (doc.k === 'l') {
      var iss = issueOf(doc);
      bits.push(esc(doc.s));
      bits.push(host(doc.u));
      bits.push(withLinks
        ? 'from <a class="sr-issue" href="' + esc(iss[1]) + '">' + esc(issueLabel(iss[1])) + '</a>, ' + niceDate(iss[2])
        : esc(issueLabel(iss[1])) + ', ' + niceDate(iss[2]));
    } else if (doc.k === 'i') {
      bits.push(niceDate(doc.date));
    }
    return bits.filter(Boolean).join(' · ');
  }

  function track(query, count) {
    if (window._paq) _paq.push(['trackSiteSearch', query, false, count]);
  }

  // ---- navbar dropdown

  function initDropdown() {
    var form = document.getElementById('search-form');
    var input = document.getElementById('search-box');
    var list = document.getElementById('search-results');
    if (!form || !input || !list) return;

    var active = -1;
    var current = '';

    function items() { return list.querySelectorAll('[role=option]'); }

    function open(html) {
      list.innerHTML = html;
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      setActive(-1);
    }

    function close() {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      active = -1;
    }

    function setActive(i) {
      var opts = items();
      if (active >= 0 && opts[active]) opts[active].classList.remove('is-active');
      active = i;
      if (i >= 0 && opts[i]) {
        opts[i].classList.add('is-active');
        opts[i].scrollIntoView({ block: 'nearest' });
        input.setAttribute('aria-activedescendant', opts[i].id);
      } else {
        input.removeAttribute('aria-activedescendant');
      }
    }

    function allLink(query, total) {
      return '<a class="sr-all" href="' + base + 'search.html?q=' + encodeURIComponent(query) + '">See all ' +
        total.toLocaleString() + ' results</a>';
    }

    function render() {
      var query = input.value.trim();
      current = query;
      if (query.length < 2) return close();
      if (failed) {
        return open('<p class="sr-status">Search is unavailable right now. ' +
          '<a href="https://github.com/rweekly/rweekly.org/search?type=Code&amp;q=' + encodeURIComponent(query) +
          '" target="_blank" rel="noopener">Search on GitHub</a> instead.</p>');
      }
      if (!mini) return open('<p class="sr-status">Loading search…</p>');
      var res = search(query);
      if (!res.length) return open('<p class="sr-status">No results for “' + esc(query) + '”.</p>');
      var html = '';
      res.slice(0, DROPDOWN_MAX).forEach(function (r, i) {
        var doc = r.doc;
        var external = doc.k === 'l';
        html += '<a class="sr-item" role="option" id="sr-opt-' + i + '" href="' + esc(doc.u) + '"' +
          (external ? ' target="_blank" rel="noopener"' : '') + '>' +
          '<span class="badge ' + BADGE_CLASS[doc.k] + ' sr-badge">' + KIND_LABEL[doc.k] + '</span>' +
          '<span class="sr-main"><span class="sr-title">' + mark(doc.t, res.re) + '</span>' +
          '<span class="sr-meta">' + (metaLine(doc, false) || esc(doc.d.slice(0, 80))) + '</span></span></a>';
      });
      open(html + allLink(query, res.length));
    }

    var renderSoon = debounce(render, 120);

    function ensureLoaded() {
      if (mini || failed) return;
      load().then(function () { if (input.value.trim() === current && current.length > 1) render(); });
    }

    input.addEventListener('focus', function () {
      ensureLoaded();
      if (input.value.trim().length > 1) render();
    });
    input.addEventListener('input', function () {
      ensureLoaded();
      renderSoon();
    });
    input.addEventListener('keydown', function (e) {
      var opts = items();
      if (e.key === 'Escape') {
        if (!list.hidden) { close(); e.preventDefault(); }
      } else if (e.key === 'ArrowDown' && opts.length) {
        e.preventDefault();
        if (list.hidden) render(); else setActive((active + 1) % opts.length);
      } else if (e.key === 'ArrowUp' && opts.length) {
        e.preventDefault();
        setActive(active <= 0 ? opts.length - 1 : active - 1);
      } else if (e.key === 'Enter' && active >= 0 && opts[active]) {
        e.preventDefault();
        opts[active].click();
        close();
      }
    });
    document.addEventListener('click', function (e) {
      if (!form.contains(e.target)) close();
    });
    // Keep focus in the input while clicking a result, so the blur handler below doesn't close it early.
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });
    form.addEventListener('focusout', function (e) {
      if (!e.relatedTarget || !form.contains(e.relatedTarget)) setTimeout(close, 100);
    });

    // "/" focuses the search box, unless the user is typing in a field.
    document.addEventListener('keydown', function (e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target;
      if (t && (/^(input|textarea|select)$/i.test(t.tagName) || t.isContentEditable)) return;
      e.preventDefault();
      if (window.rweeklyNav) window.rweeklyNav.reveal();
      input.focus();
      input.select();
    });
  }

  // ---- results page

  function initPage() {
    var root = document.getElementById('search-page');
    if (!root) return;

    var form = document.getElementById('search-page-form');
    var input = document.getElementById('search-page-input');
    var status = document.getElementById('search-page-status');
    var facets = document.getElementById('search-page-facets');
    var listEl = document.getElementById('search-page-list');
    var more = document.getElementById('search-page-more');
    var empty = document.getElementById('search-page-empty');
    var selSection = document.getElementById('search-filter-section');
    var selYear = document.getElementById('search-filter-year');
    var selSort = document.getElementById('search-sort');

    var state = { q: '', type: 'all', section: '', year: '', sort: 'relevance' };
    var results = [];
    var filtered = [];
    var shown = 0;
    var re = null;
    var tracked = '';

    function readUrl() {
      var p = new URLSearchParams(location.search);
      state.q = (p.get('q') || '').trim();
      state.type = p.get('type') || 'all';
      state.section = p.get('section') || '';
      state.year = p.get('year') || '';
      state.sort = p.get('sort') || 'relevance';
      input.value = state.q;
      selSort.value = state.sort;
    }

    function writeUrl(push) {
      var p = new URLSearchParams();
      if (state.q) p.set('q', state.q);
      if (state.type !== 'all') p.set('type', state.type);
      if (state.section) p.set('section', state.section);
      if (state.year) p.set('year', state.year);
      if (state.sort !== 'relevance') p.set('sort', state.sort);
      var url = location.pathname + (p.toString() ? '?' + p.toString() : '');
      history[push ? 'pushState' : 'replaceState'](null, '', url);
      document.title = (state.q ? state.q + ' – ' : '') + 'Search – R Weekly';
    }

    function year(doc) { return doc.date ? doc.date.slice(0, 4) : ''; }

    function counts(list, fn) {
      var c = {};
      list.forEach(function (r) { var k = fn(r); if (k) c[k] = (c[k] || 0) + 1; });
      return c;
    }

    function fillSelect(sel, c, label, current, numericDesc) {
      var keys = Object.keys(c).sort(function (a, b) {
        return numericDesc ? b - a : c[b] - c[a] || a.localeCompare(b);
      });
      var html = '<option value="">' + label + '</option>';
      keys.forEach(function (k) { html += '<option value="' + esc(k) + '">' + esc(k) + ' (' + c[k].toLocaleString() + ')</option>'; });
      sel.innerHTML = html;
      sel.value = c[current] ? current : '';
      if (sel.value !== current) current = '';
      return current;
    }

    function renderFacets() {
      var byKind = counts(results, function (r) { return r.doc.k; });
      var defs = [['all', 'All', results.length], ['i', 'Posts', byKind.i || 0], ['l', 'Links', byKind.l || 0], ['p', 'Pages', byKind.p || 0]];
      facets.innerHTML = defs.map(function (d) {
        var on = state.type === d[0];
        return '<button type="button" class="sr-chip' + (on ? ' is-on' : '') + '" data-type="' + d[0] + '" aria-pressed="' + on + '"' +
          (d[2] ? '' : ' disabled') + '>' + d[1] + ' <span>' + d[2].toLocaleString() + '</span></button>';
      }).join('');

      var typed = results.filter(function (r) { return state.type === 'all' || r.doc.k === state.type; });
      state.section = fillSelect(selSection, counts(typed, function (r) { return r.doc.k === 'l' ? r.doc.s : ''; }), 'All sections', state.section);
      state.year = fillSelect(selYear, counts(typed, function (r) { return year(r.doc); }), 'All years', state.year, true);
    }

    function applyFilters() {
      filtered = results.filter(function (r) {
        var d = r.doc;
        return (state.type === 'all' || d.k === state.type) &&
          (!state.section || d.s === state.section) &&
          (!state.year || year(d) === state.year);
      });
      if (state.sort === 'newest') {
        filtered = filtered.slice().sort(function (a, b) {
          return (b.doc.date || '').localeCompare(a.doc.date || '') || b.score - a.score;
        });
      }
    }

    function resultHtml(r) {
      var doc = r.doc;
      var external = doc.k === 'l';
      var desc = doc.d ? '<p class="sr-desc">' + mark(doc.d, re) + '</p>' : '';
      return '<li class="sr-result"><div class="sr-head"><span class="badge ' + BADGE_CLASS[doc.k] + ' sr-badge">' + KIND_LABEL[doc.k] + '</span>' +
        '<a class="sr-link" href="' + esc(doc.u) + '"' + (external ? ' target="_blank" rel="noopener"' : '') + '>' + mark(doc.t, re) + '</a></div>' +
        desc + '<div class="sr-meta">' + metaLine(doc, true) + '</div></li>';
    }

    function renderList(reset) {
      if (reset) { listEl.innerHTML = ''; shown = 0; }
      var next = filtered.slice(shown, shown + PAGE_SIZE);
      listEl.insertAdjacentHTML('beforeend', next.map(resultHtml).join(''));
      shown += next.length;
      more.hidden = shown >= filtered.length;
      more.textContent = 'Show more (' + (filtered.length - shown).toLocaleString() + ' left)';
    }

    function renderAll() {
      applyFilters();
      var n = filtered.length;
      status.textContent = state.q
        ? n.toLocaleString() + (n === 1 ? ' result for “' : ' results for “') + state.q + '”'
        : '';
      empty.hidden = !(state.q && !n);
      renderList(true);
    }

    function run(push) {
      if (state.q.length < 2) {
        results = [];
        status.textContent = state.q ? 'Type at least two characters.' : '';
        facets.innerHTML = '';
        listEl.innerHTML = '';
        more.hidden = true;
        empty.hidden = true;
        writeUrl(push);
        return;
      }
      if (failed) {
        status.innerHTML = 'Search is unavailable right now. <a href="https://github.com/rweekly/rweekly.org/search?type=Code&amp;q=' +
          encodeURIComponent(state.q) + '" target="_blank" rel="noopener">Search on GitHub</a> instead.';
        return;
      }
      if (!mini) {
        status.textContent = 'Loading search…';
        load().then(function () { run(false); });
        return;
      }
      var res = search(state.q);
      re = res.re;
      results = res;
      if (tracked !== state.q) { tracked = state.q; track(state.q, results.length); }
      renderFacets();
      writeUrl(push);
      renderAll();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      state.q = input.value.trim();
      state.type = 'all'; state.section = ''; state.year = '';
      run(true);
    });
    facets.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-type]');
      if (!b) return;
      state.type = b.getAttribute('data-type');
      state.section = ''; state.year = '';
      renderFacets(); writeUrl(true); renderAll();
    });
    selSection.addEventListener('change', function () { state.section = selSection.value; writeUrl(true); renderAll(); });
    selYear.addEventListener('change', function () { state.year = selYear.value; writeUrl(true); renderAll(); });
    selSort.addEventListener('change', function () { state.sort = selSort.value; writeUrl(true); renderAll(); });
    more.addEventListener('click', function () { renderList(false); });
    window.addEventListener('popstate', function () { readUrl(); run(false); });

    readUrl();
    if (state.q) run(false);
    else { input.focus(); load(); }
  }

  function init() {
    initDropdown();
    initPage();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
