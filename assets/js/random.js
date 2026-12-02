/*
 * Random page and 404: shows five random links from the /json archive as cards (needs markdown.min.js).
 * The archive is split into files (/json/N.r, an array of {title, href, des?, img?}). Files are fetched at random
 * into a pool; "Shuffle" shows five links from the pool and tops it up in the background.
 */
(function () {
  var grid = document.getElementById('random-content');
  var button = document.getElementById('random-button');
  if (!grid || !button) return;

  var SIZE = 5;
  var base = grid.getAttribute('data-base') || '';
  var postMax = parseInt(grid.getAttribute('data-post-max'), 10) || 1;
  var label = button.querySelector('span');
  var pool = [];      // links fetched but not shown yet
  var seen = {};      // every href already pooled, so a link never repeats

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function fetchFile(done) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', base + '/json/' + Math.floor(Math.random() * postMax) + '.r');
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4) return;
      var data = null;
      try { data = JSON.parse(xhr.responseText); } catch (e) { /* not found / offline */ }
      done(Array.isArray(data) ? data : null);
    };
    xhr.send();
  }

  // Make sure the pool holds at least SIZE links (a few attempts, in case a request fails).
  function fill(tries, done) {
    if (pool.length >= SIZE) return done(true);
    if (tries === 0) return done(false);
    fetchFile(function (data) {
      (data || []).forEach(function (item) {
        if (item && item.href && item.title && !seen[item.href]) { seen[item.href] = true; pool.push(item); }
      });
      fill(tries - 1, done);
    });
  }

  function take() {
    var out = [];
    while (out.length < SIZE && pool.length) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    return out;
  }

  function hostOf(href) {
    try { return new URL(href).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }

  function card(item) {
    var art = el('article', 'issue-card');
    var host = hostOf(item.href);
    if (host) art.appendChild(el('span', 'random-host', host));

    var title = el('h2', 'issue-title');
    var link = el('a');
    link.href = /^https?:\/\//i.test(item.href) ? item.href : '#';
    link.target = '_blank';
    link.rel = 'noopener';
    link.innerHTML = item.title;               // archive titles carry HTML entities
    title.appendChild(link);
    art.appendChild(title);

    if (item.des && window.markdown) {
      var desc = el('div', 'random-desc');
      desc.innerHTML = window.markdown.toHTML(String(item.des).replace(/^ *- */, ''));
      Array.prototype.forEach.call(desc.querySelectorAll('a'), function (a) { a.target = '_blank'; a.rel = 'noopener'; });
      art.appendChild(desc);
    }
    if (item.img) {
      var img = el('img', 'random-img');
      img.alt = '';                            // decorative: the title above says it all
      img.loading = 'lazy';
      img.src = item.img;
      img.addEventListener('error', function () { img.remove(); });
      art.appendChild(img);
    }
    return art;
  }

  function setLoading(on) {
    button.disabled = on;
    label.textContent = on ? 'Loading…' : 'Shuffle';
    grid.setAttribute('aria-busy', on ? 'true' : 'false');
  }

  function show(items) {
    grid.innerHTML = '';
    items.forEach(function (item) { grid.appendChild(card(item)); });
  }

  function showError() {
    grid.innerHTML = '';
    var box = el('div', 'random-error', "Couldn't load links from the archive. Check your connection and press Shuffle to try again.");
    box.setAttribute('role', 'alert');
    grid.appendChild(box);
  }

  function shuffle(first) {
    setLoading(true);
    fill(6, function (ok) {
      setLoading(false);
      if (!ok && !pool.length) return showError();
      var items = take();
      show(items);
      if (!first && window.announce) window.announce(items.length + ' new links shown');
      if (pool.length < SIZE) fill(6, function () {});     // top the pool up so the next shuffle is instant
    });
  }

  button.addEventListener('click', function () { shuffle(false); });
  shuffle(true);
})();
