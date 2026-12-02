/* Client-side pagination for /archive: search, year jump, ?page=N. Page size comes from data-per-page. */
// Client-side pagination for the archive. All issues are in the HTML (SEO / no-JS
// fallback); this shows PER_PAGE at a time, with search, year jump and ?page=N.
(function () {
  var PER_PAGE = 20;
  var list = document.getElementById('archive-list');
  if (!list) return;
  PER_PAGE = parseInt(list.getAttribute('data-per-page'), 10) || PER_PAGE;
  var items = Array.prototype.slice.call(list.children);
  var tools = document.getElementById('archive-tools');
  var pager = document.getElementById('archive-pager');
  var empty = document.getElementById('archive-empty');
  var search = document.getElementById('archive-search');
  var yearSel = document.getElementById('archive-year');
  var matches = items;
  var page = 1;

  function pageFromUrl() {
    var m = /[?&]page=(\d+)/.exec(location.search);
    return m ? parseInt(m[1], 10) : 1;
  }

  function pageCount() { return Math.max(1, Math.ceil(matches.length / PER_PAGE)); }

  function pagerHtml() {
    var total = pageCount(), out = [];
    function link(n, label, cls) {
      return '<a class="' + cls + '" href="?page=' + n + '" data-page="' + n + '">' + label + '</a>';
    }
    out.push(page > 1 ? link(page - 1, '&lsaquo; Newer', 'pagination-item newer')
                      : '<span class="pagination-item newer">&lsaquo; Newer</span>');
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
    out.push(page < total ? link(page + 1, 'Older &rsaquo;', 'pagination-item older')
                          : '<span class="pagination-item older">Older &rsaquo;</span>');
    return out.join('');
  }

  function render(scroll) {
    page = Math.min(Math.max(1, page), pageCount());
    var start = (page - 1) * PER_PAGE, end = start + PER_PAGE;
    items.forEach(function (li) { li.hidden = true; });
    matches.forEach(function (li, i) { li.hidden = !(i >= start && i < end); });
    empty.hidden = matches.length > 0;
    pager.hidden = pageCount() < 2;
    pager.innerHTML = pagerHtml();
    if (scroll) window.scrollTo(0, 0);
  }

  function go(n, push) {
    page = n;
    render(true);
    if (push) history.pushState({ page: page }, '', page === 1 ? location.pathname : '?page=' + page);
  }

  function applyFilter() {
    var q = search.value.trim().toLowerCase();
    matches = q ? items.filter(function (li) { return li.getAttribute('data-text').indexOf(q) !== -1; }) : items;
    page = 1;
    render(false);
    if (location.search) history.replaceState({}, '', location.pathname);
  }

  // Year jump: options come from the data-year attribute (list is newest first).
  var years = [];
  items.forEach(function (li) {
    var y = li.getAttribute('data-year');
    if (years.indexOf(y) === -1) years.push(y);
  });
  yearSel.innerHTML = '<option value="">Jump to year</option>' +
    years.map(function (y) { return '<option value="' + y + '">' + y + '</option>'; }).join('');
  yearSel.addEventListener('change', function () {
    if (!yearSel.value) return;
    search.value = '';
    matches = items;
    var idx = items.findIndex(function (li) { return li.getAttribute('data-year') === yearSel.value; });
    go(Math.floor(idx / PER_PAGE) + 1, true);
    yearSel.value = '';
  });

  search.addEventListener('input', applyFilter);
  pager.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-page]') : null;
    if (!a) return;
    e.preventDefault();
    go(parseInt(a.getAttribute('data-page'), 10), true);
  });
  window.addEventListener('popstate', function () { page = pageFromUrl(); render(true); });

  tools.hidden = false;
  page = pageFromUrl();
  render(false);
})();
