/* Liked page (liked.html): lists the posts liked with the star buttons as cards.
   Stars live in localStorage ('liked-posts', see site.js); newest star first.
   Paginated like the archive: PER_PAGE (data-per-page) cards at a time, ?page=N, same pager markup. */
(function () {
  var grid = document.getElementById('liked-list');
  var empty = document.getElementById('liked-empty');
  var off = document.getElementById('liked-off');
  var pager = document.getElementById('liked-pager');
  if (!grid || !window.rweeklyLikes) return;

  var PER_PAGE = parseInt(grid.getAttribute('data-per-page'), 10) || 12;
  var urls = [];
  var page = 1;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function niceDate(iso) {
    var d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function card(url, item) {
    var art = el('article', 'issue-card');
    var meta = el('div', 'issue-meta');
    var time = el('time', '', niceDate(item.date));
    time.setAttribute('datetime', item.date || '');
    meta.appendChild(time);

    var btn = el('button', 'icon-btn like-btn');
    btn.type = 'button';
    btn.setAttribute('data-url', url);
    btn.setAttribute('data-title', item.title || '');
    btn.setAttribute('data-date', item.date || '');
    btn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-star"/></svg>';
    meta.appendChild(btn);
    art.appendChild(meta);

    var h = el('h2', 'issue-title');
    var a = el('a', '', item.title || url);
    a.href = url;
    h.appendChild(a);
    art.appendChild(h);

    var actions = el('footer', 'issue-actions');
    var read = el('a', 'btn btn--sm');
    var readText = el('span', '', 'Read post');
    read.appendChild(readText);
    read.href = url;
    actions.appendChild(read);
    art.appendChild(actions);
    return art;
  }

  function pageFromUrl() {
    var m = /[?&]page=(\d+)/.exec(location.search);
    return m ? parseInt(m[1], 10) : 1;
  }

  function pageCount() { return Math.max(1, Math.ceil(urls.length / PER_PAGE)); }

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
    var liked = window.rweeklyLikes.read();
    urls = Object.keys(liked).sort(function (a, b) { return (liked[b].time || 0) - (liked[a].time || 0); });
    page = Math.min(Math.max(1, page), pageCount());   // unstarring the last card of a page steps back
    var start = (page - 1) * PER_PAGE;
    grid.innerHTML = '';
    urls.slice(start, start + PER_PAGE).forEach(function (u) { grid.appendChild(card(u, liked[u])); });
    empty.hidden = urls.length > 0;
    off.hidden = !document.body.classList.contains('no-likes');
    pager.hidden = pageCount() < 2;
    pager.innerHTML = pagerHtml();
    window.rweeklyLikes.sync();
    if (scroll) window.scrollTo(0, 0);
  }

  function go(n) {
    page = n;
    render(true);
    history.pushState({ page: page }, '', page === 1 ? location.pathname : '?page=' + page);
  }

  pager.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-page]') : null;
    if (!a) return;
    e.preventDefault();
    go(parseInt(a.getAttribute('data-page'), 10));
  });
  window.addEventListener('popstate', function () { page = pageFromUrl(); render(true); });

  function init() { page = pageFromUrl(); render(false); }

  // After site.js's own DOMContentLoaded handler, which applies body.no-likes.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  document.addEventListener('likes-changed', function () { render(false); });
})();
