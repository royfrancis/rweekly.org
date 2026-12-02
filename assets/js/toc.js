/* Floating table of contents for issues and pages with `toc: true` (markup: _includes/toc.html). */
(function () {
  var article = document.getElementById('posts-content');
  var toc = document.getElementById('page-toc');
  var fab = document.getElementById('toc-fab');
  var list = document.getElementById('toc-list');
  if (!article || !toc || !list) return;

  var heads = Array.prototype.slice.call(article.querySelectorAll('h2, h3')).filter(function (h) {
    return h.textContent.trim() && !h.closest('blockquote, .pagination');
  });
  if (heads.length < 2) { toc.remove(); fab.remove(); return; }

  // Ensure each heading has a unique id (the layout keeps h2/h3 ids; slugify any that lack one).
  var used = {};
  function slug(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section'; }
  heads.forEach(function (h) {
    var base = h.id || slug(h.textContent), id = base, n = 1;
    while (used[id]) id = base + '-' + (++n);
    used[id] = true;
    h.id = id;
    h.setAttribute('data-toc-id', id);
  });

  // The shallowest heading level present is the top level; the other is nested under it.
  var top = Math.min.apply(null, heads.map(function (h) { return parseInt(h.tagName.charAt(1), 10); }));
  var links = heads.map(function (h) {
    var li = document.createElement('li');
    li.className = parseInt(h.tagName.charAt(1), 10) === top ? 'toc-top' : 'toc-sub';
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent.trim();
    a.setAttribute('data-toc-target', h.id);
    li.appendChild(a);
    list.appendChild(li);
    return a;
  });
  document.getElementById('toc-count').textContent = heads.length + ' sections';
  toc.hidden = false;
  fab.hidden = false;

  function setOpen(open, returnFocus) {
    toc.classList.toggle('open', open);
    fab.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var first = list.querySelector('a'); if (first) first.focus(); }
    else if (returnFocus) { fab.focus(); }
  }

  list.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-toc-target]') : null;
    if (!a) return;
    e.preventDefault();
    var el = document.getElementById(a.getAttribute('data-toc-target'));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  });
  fab.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!toc.classList.contains('open')); });
  document.addEventListener('click', function (e) {
    if (toc.classList.contains('open') && !toc.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toc.classList.contains('open')) setOpen(false, true);
  });

  // Scroll spy.
  var current = -1, ticking = false;
  function update() {
    ticking = false;
    var idx = 0;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= 120) idx = i; else break;
    }
    if (idx !== current) {
      if (current >= 0) { links[current].classList.remove('active'); links[current].removeAttribute('aria-current'); }
      links[idx].classList.add('active');
      links[idx].setAttribute('aria-current', 'true');
      current = idx;
      // keep the active entry visible inside the (scrollable) list
      var li = links[idx].parentNode, box = list.parentNode;
      if (li.offsetTop < box.scrollTop || li.offsetTop + li.offsetHeight > box.scrollTop + box.clientHeight) {
        box.scrollTop = li.offsetTop - box.clientHeight / 3;
      }
    }
  }
  function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
