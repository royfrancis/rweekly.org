/*
 * Random page: shows six random links from the issues as cards, drawn only from the years chosen with the
 * range slider (assets/js/year-range.js; the choice is saved unless "Remember user preferences" is off on the About page).
 * The links come from /search.json (the same index the site search uses): { issues: [title, url, date],
 * items: [issue index, section, title, url, description] }. It is fetched once when the page opens.
 * "Shuffle" (or moving a slider handle) deals six links from a shuffled deck of the links in range, so a link
 * does not repeat until the deck runs out.
 */
(function () {
  var grid = document.getElementById('random-content');
  var button = document.getElementById('random-button');
  if (!grid || !button) return;

  var SIZE = 6;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var base = grid.getAttribute('data-base') || '';
  var label = button.querySelector('span');
  var textarea = document.createElement('textarea');

  var slider = null;  // yearRange.init() result, or null when the slider is missing

  var data = null;    // search.json
  var deck = [];      // links in range, shuffled, not dealt yet
  var deckKey = '';   // the range the deck was built for

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function decode(s) {
    if (!s || s.indexOf('&') < 0) return s || '';
    textarea.innerHTML = s;
    return textarea.value;
  }

  function hostOf(href) {
    try { return new URL(href).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }

  function niceDate(iso) {
    return parseInt(iso.slice(8, 10), 10) + ' ' + MONTHS[parseInt(iso.slice(5, 7), 10) - 1] + ' ' + iso.slice(0, 4);
  }

  // ---- year range

  // The years links may come from: the slider's range, or everything without a slider.
  function activeYears() {
    return slider ? slider.years() : { start: -Infinity, end: Infinity };
  }

  // ---- links

  function inRange(iso, y) {
    var year = parseInt(iso.slice(0, 4), 10);
    return year >= y.start && year <= y.end;
  }

  function buildDeck() {
    var y = activeYears();
    var seen = {};
    var links = [];
    data.items.forEach(function (it) {
      var issue = data.issues[it[0]];
      if (!issue || !inRange(issue[2], y) || seen[it[3]]) return;
      seen[it[3]] = true;
      links.push(it);
    });
    for (var i = links.length - 1; i > 0; i--) {         // Fisher-Yates
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = links[i]; links[i] = links[j]; links[j] = tmp;
    }
    deck = links;
    deckKey = y.start + '-' + y.end;
  }

  function take() {
    var y = activeYears();
    if (deckKey !== y.start + '-' + y.end || deck.length < SIZE) buildDeck();
    return deck.splice(0, SIZE);
  }

  function card(it) {
    var issue = data.issues[it[0]];
    var href = it[3];
    var art = el('article', 'issue-card');
    var host = hostOf(href);
    if (host) art.appendChild(el('span', 'random-host', host));

    var title = el('h2', 'issue-title');
    var link = el('a', null, decode(it[2]));
    link.href = /^https?:\/\//i.test(href) ? href : '#';
    link.target = '_blank';
    link.rel = 'noopener';
    title.appendChild(link);
    art.appendChild(title);

    var desc = decode(it[4]).replace(/^\s*[-–—:|]+\s*/, '');
    if (desc) art.appendChild(el('p', 'random-desc', desc));

    var from = el('p', 'random-from');
    from.appendChild(document.createTextNode('From '));
    // issue[1] comes from search.json already prefixed with the baseurl
    var issuePath = base && issue[1].indexOf(base) === 0 ? issue[1].slice(base.length) : issue[1];
    var issueLink = el('a', null, issuePath.replace(/^\//, '').replace(/\.html$/, ''));
    issueLink.href = issue[1];
    from.appendChild(issueLink);
    from.appendChild(document.createTextNode(', ' + niceDate(issue[2])));
    art.appendChild(from);
    return art;
  }

  function setLoading(on) {
    button.disabled = on;
    label.textContent = on ? 'Loading…' : 'Shuffle';
    grid.setAttribute('aria-busy', on ? 'true' : 'false');
  }

  function show(items) {
    grid.innerHTML = '';
    items.forEach(function (it) { grid.appendChild(card(it)); });
  }

  function showError() {
    grid.innerHTML = '';
    var box = el('div', 'random-error', "Couldn't load links from the archive. Check your connection and press Shuffle to try again.");
    box.setAttribute('role', 'alert');
    grid.appendChild(box);
  }

  function load() {
    if (data) return Promise.resolve(true);
    return fetch(base + '/search.json')
      .then(function (r) {
        if (!r.ok) throw new Error('search.json ' + r.status);
        return r.json();
      })
      .then(function (d) { data = d; return true; })
      .catch(function (e) { console.error('Random: archive failed to load', e); return false; });
  }

  // A slider change that arrives while links are loading is replayed afterwards, with the newest range.
  var busy = false;
  var queued = false;

  function shuffle(first) {
    if (busy) { queued = true; return; }
    busy = true;
    setLoading(true);
    load().then(function (ok) {
      busy = false;
      setLoading(false);
      if (!ok) return showError();
      var items = take();
      show(items);
      if (!first && window.announce) window.announce(items.length + ' new links shown');
      if (queued) { queued = false; shuffle(false); }
    });
  }

  if (window.yearRange) slider = window.yearRange.init(document.querySelector('.year-range'), function () { shuffle(false); });
  button.addEventListener('click', function () { shuffle(false); });
  shuffle(true);
})();
