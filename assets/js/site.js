/*
 * R Weekly shared site script (was inlined into every page).
 * Loaded synchronously from <head> so the helpers below exist before inline page scripts run.
 */

// ---- helpers: screen-reader announcements, read-more, Patreon blurb, external links, Like
var _paq = _paq || [];

// Say a short status message to screen readers (copy confirmations); the region is created on first use.
function announce(msg) {
  var el = document.getElementById('sr-status');
  if (!el) {
    el = document.createElement('div');
    el.id = 'sr-status';
    el.className = 'sr-only';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  setTimeout(function () { el.textContent = ''; }, 1500);
}

// ---- saved preferences: one "Remember user preferences" switch (About page, on by default).
// Choices kept only for convenience go through rweeklyPrefs, so the switch controls all of them.
// Turning it off forgets them. Liked posts are written by the like buttons below and need it on.
var rweeklyPrefs = (function () {
  var SWITCH = 'remember-prefs';
  var KEYS = ['night', 'random-years', 'home-view', 'origin'];
  function enabled() {
    try { return localStorage.getItem(SWITCH) !== 'false'; } catch (e) { return false; }
  }
  function get(key) {
    if (!enabled()) return null;
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function set(key, value) {
    if (!enabled()) return;
    try { localStorage.setItem(key, value); } catch (e) {}
  }
  function setEnabled(on) {
    try {
      localStorage.setItem(SWITCH, on ? 'true' : 'false');
      if (!on) KEYS.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) {}
  }
  return { enabled: enabled, get: get, set: set, setEnabled: setEnabled };
})();

function show_btn_more(a){
    console.log("over");
    console.log(a);
    a.parentElement.previousElementSibling.classList.add("show-post-more");
    a.classList.add('btn-hovered');
    // _paq.push(['trackEvent', 'read-more', 1]);
}

function pas(a){
  console.log(a.parentNode.innerText);
  // _paq.push(['trackEvent', 'goto-patreon', a.parentNode.innerText]);
}
var allptext = [
  '<a class="non-visited externalLink" href="https://www.patreon.com/rweekly" onclick="pas(this)">Enjoy R Weekly! Support us with Patreon! 💞</a>',
  '<a class="non-visited externalLink" href="https://www.patreon.com/rweekly" onclick="pas(this)">Your support will keep R Weekly team moving! 💡</a>',
  '<a class="non-visited externalLink" href="https://www.patreon.com/rweekly" onclick="pas(this)">Your support will keep R Weekly team moving! 💖</a>',
]

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min)) + min;
}

function random_patreon(){
  return allptext[getRandomInt(0,allptext.length)];
}

function rweekly_patreon_support(){
  var all_support = document.querySelectorAll('.support-rweekly');
  for(var ii=0;ii!=all_support.length; ii++){
    if(!all_support[ii].classList.contains('added-rweekly-patreon')){
      all_support[ii].innerHTML = random_patreon();
      all_support[ii].classList.add('added-rweekly-patreon');
      all_support[ii].classList.remove('hide-support');
    }
  }
}

function gen_read_more_btn(){
  all_post = document.querySelectorAll('.post');
  for(var ii =0;ii!=all_post.length;ii++){
      var cpost = all_post[ii];
      try{
          if(!cpost.classList.contains('added-more-btn') && cpost.querySelector(".post-more-end") !== null && cpost.querySelector(".post-more-begin") !== null){
              var all_end = cpost.querySelectorAll('.post-more-end');
              var all_start = cpost.querySelectorAll('.post-more-begin');
              var max_all = all_end.length > all_start.length?all_start.length : all_end.length;
              for(var jj=0; jj!=max_all;jj++){
                // create button
                var pelt = document.createElement('p');
                pelt.innerHTML = '<button class="post-more-btn" onmouseover="show_btn_more(this)">More</button>';
                var more_end = all_end[jj];
                more_end.parentNode.insertBefore(pelt, more_end.nextSibling);
                // _paq.push(['trackEvent', 'setup-more', 1]);
                // create range
                var range = document.createRange();
                range.setStartBefore(all_start[jj]);
                range.setEndAfter(all_end[jj]);
                pdiv = document.createElement('div');
                pdiv.classList.add('post-more');
                range.surroundContents(pdiv);
                cpost.classList.add('added-more-btn');
              }
          }
      }catch(err){
          console.log(err);
      }
  }
}
    // external
    var shortregex = /^((www)|(blog))\./

    function add_external_links() {
      gen_read_more_btn();
      rweekly_patreon_support()
      var links = document.querySelectorAll(".post a");

      for (var i = 0, linksLength = links.length; i < linksLength; i++) {
        if (links[i].hostname != window.location.hostname && !links[i].classList.contains("externalLink")) {
          var targetlink = links[i];
          targetlink.target = '_blank';
          targetlink.classList.add('externalLink');
          // Social embeds (Bluesky, Mastodon, X) have their own look: no "( host )" label or hover tooltip.
          if (targetlink.closest('.bluesky-embed, .mastodon-embed, .twitter-tweet')) continue;
          var newNode = document.createElement('text');
          newNode.className += "tooltiptext";
          shorturl = targetlink.hostname.replace(shortregex,"")
          newNode.innerHTML = ' (&nbsp;' + shorturl +'&nbsp;)&nbsp;';
          var parentelt = targetlink.parentElement;
          // Only list items get the "( host )" label; a link inside a paragraph (author credit, intro text) reads as prose.
          if (parentelt.tagName === 'LI' && !parentelt.classList.contains("added-hostname")){
              parentelt.classList.add("added-hostname");
              links[i].parentElement.appendChild(newNode);
          }

          var newspan = document.createElement('span');
          newspan.className += "spantext";
          newspan.innerHTML = targetlink.hostname;
          targetlink.appendChild(newspan);
        }
      }

    } // function add_external_links()

    setInterval(add_external_links, 1000);
  

// ---- night mode + saved preferences
    function nightMode() {
      var isNight = document.documentElement.classList.contains('night');
      rweeklyPrefs.set('night', isNight ? 'false' : 'true');
      document.documentElement.classList.toggle('night', !isNight);
      syncNightToggle();
    }
    function syncNightToggle() {
      var night = document.documentElement.classList.contains('night');
      var t = document.querySelector('.night-toggle');
      if (t) t.setAttribute('aria-pressed', night ? 'true' : 'false');
      // Browser chrome colour: the navbar's left edge in each theme (head.html has the light one).
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', night ? '#240a35' : '#f3e8fb');
    }
    document.addEventListener("DOMContentLoaded",function(){
      syncNightToggle();
      if (!rweeklyPrefs.enabled()) {
          document.body.classList.add('no-likes');
      }
      var originOn = rweeklyPrefs.get('origin') !== 'false';
      var originPill = document.getElementById('origin-status');
      var showOrigin = function () {
          document.body.classList.toggle('show-origin', originOn);
          document.body.classList.toggle('hide-origin', !originOn);
          if (originPill) originPill.textContent = originOn ? 'On' : 'Off';
      };
      if (!originOn) showOrigin();
      if (originPill) {
          showOrigin();
          originPill.addEventListener('click', function (e) {
              e.preventDefault();
              originOn = !originOn;
              rweeklyPrefs.set('origin', originOn ? 'true' : 'false');
              showOrigin();
              _paq.push(['trackEvent', 'set-origin', String(originOn)]);
          });
      }
      var prefsPill = document.getElementById('prefs-status');
      if (prefsPill) {
          var showPrefs = function () { prefsPill.textContent = rweeklyPrefs.enabled() ? 'On' : 'Off'; };
          showPrefs();
          prefsPill.addEventListener('click', function (e) {
              e.preventDefault();
              var on = !rweeklyPrefs.enabled();
              rweeklyPrefs.setEnabled(on);
              document.body.classList.toggle('no-likes', !on);
              showPrefs();
          });
      }
      try{
          var xlanguage = window.navigator.userLanguage || window.navigator.language;
          var zhpat = /(zh)|(cn)/i;
          if(zhpat.test(xlanguage)){
              document.body.classList.add("weibo-show");
          }
      }catch(err){
          console.log(err);
      }

    });

  

// ---- footer / navbar / anchors
// (the navbar search lives in assets/js/search.js)

    var linkifyAnchors = function (level, containingElement) {
      var headers = containingElement.getElementsByTagName("h" + level);
      for (var h = 0; h < headers.length; h++) {
        var header = headers[h];

        if (typeof header.id !== "undefined" && header.id !== "") {
          // header.appendChild(anchorForId(header.id));
          header.removeAttribute("id");
        }
      }
    };

    document.onreadystatechange = function () {
      if (this.readyState === "complete") {
        var contentBlock = document.getElementsByClassName("post")[0]
        if (!contentBlock) {
          return;
        }
        for (var level = 1; level <= 5; level++) {
          if (level === 2 || level === 3) continue; // the table of contents links to these ids
          linkifyAnchors(level, contentBlock);
        }
      }
    };

document.addEventListener('DOMContentLoaded', function () { add_external_links(); });
console.log(`%c               ..     .
            .?????.+++++
        ?8.  .???   +++.  ~+.
       . .. ..... ... .. +.. .
      ?... .+.. . 88  ...?......
      .?. .+++=.      ..???. .++
       .   +~+,         ..?.  +,
         ...  ,              8. .
        ??II..,          .:88888
        .III  ,            .888.
        ?..I  ,         +  .....
        +. ...$     ... ...++ .
        +++..8$.,  ????. .++++.
       .++.  8O8O  .?,?.  ++=.
         .. .+.           I
        +...+++...:==~...I.
       .+. .+++. ,.===. .II.
       .+  .+.~    ..= ..I.7
          =+  ,        +,    .7.
       ..????.,       .+++..7777
         ???? ,        ..+  .777
        ..... ,          .  .. .
        +.. ..             :+....=
        .,...               .+...

Join us! ${new URL("../../about", document.currentScript ? document.currentScript.src : location.href).href} `, "font-family:monospace")

// ---- link filter
function run_filter(e){
    var reg_string = this.querySelector(".input-box").value;
    // replaceState: no history entry per keystroke, and an empty filter leaves no stray "#get-" behind.
    history.replaceState(null, '', reg_string ? '#' + encodeURIComponent('get-' + reg_string) : location.pathname + location.search);
    var regexp;
    try {
        regexp = new RegExp(reg_string, 'i');
    } catch (err) {
        // half-typed pattern such as "(": fall back to a literal match instead of throwing
        regexp = new RegExp(reg_string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    }
    var li_list = document.querySelectorAll('.post li');
    for(var i = 0; i < li_list.length; i++){
        var temp_li = li_list[i];
        var hide = !regexp.test(temp_li.innerText);
        temp_li.classList.toggle("li-hide", hide);
        // the media after the last item of a list follows that item
        var next_el = temp_li.parentElement.lastElementChild === temp_li ? temp_li.parentElement.nextElementSibling : null;
        if (next_el && (next_el.querySelector('img') || next_el.tagName === "VIDEO" || next_el.tagName === "IFRAME")){
            next_el.classList.toggle("li-hide", hide);
        }
    }
    var shown = 0;
    for(var k = 0; k < li_list.length; k++){
        if(!li_list[k].classList.contains("li-hide")) shown++;
    }
    var counters = document.querySelectorAll('.filter-count');
    for(var c = 0; c < counters.length; c++){
        counters[c].textContent = reg_string ? shown + (shown === 1 ? ' link matches' : ' links match') : '';
    }
    var input_list = document.querySelectorAll('.input-box');

    for(var i = 0; i < input_list.length; i++){
        input_list[i].value = reg_string;
    }
}

function add_filter_func(){
var sid = document.querySelectorAll(".filter-box");

for(var i = sid.length-1; i>=0; i--){

    if (!sid[i].classList.contains('added-events')){
        sid[i].classList.add('added-events');
        sid[i].addEventListener('submit', function(e){
            e.preventDefault();
        });

        sid[i].addEventListener('input', run_filter.bind(sid[i]));
    }
    if (!sid[i].querySelector('.filter-count')) {
        var live = document.createElement('span');
        live.className = 'filter-count';
        live.setAttribute('role', 'status');
        live.setAttribute('aria-live', 'polite');
        sid[i].appendChild(live);
    }
    var todo_box = sid[i].querySelector(".input-box");
    if (!todo_box.classList.contains('added-events')){
        todo_box.classList.add('added-events');
        todo_box.addEventListener('change', function(e){
            _paq.push(['trackEvent', 'filter-li', this.parentElement.querySelector('.title-block-title').innerText, this.querySelector(".input-box").value]);
            }.bind(sid[i])
        );
    }


}

}

document.addEventListener('DOMContentLoaded', function () {
add_filter_func();

var temp_url_hash = window.location.hash;
var hash_regex = new RegExp("#get-");
var temp_filter_box = document.querySelector(".filter-box");
if(hash_regex.test(temp_url_hash) && temp_filter_box){
    var temp_query = decodeURIComponent(temp_url_hash.replace('#get-', ''));
    temp_filter_box.querySelector(".input-box").value = temp_query;
    (run_filter.bind(temp_filter_box))(document.body);
    var temp_title = document.querySelector('.title-block-title');
    _paq.push(['trackEvent', 'filter-li', temp_title ? temp_title.innerText : '', temp_query]);
}
});

// ---------------------------------------------------------------- heading anchors, a11y, images
// Issue pages: a "#" button after each h2/h3 copies a link to that section.
document.addEventListener('DOMContentLoaded', function () {
  var article = document.getElementById('posts-content');
  if (!article) return;

  // Images come from remote hosts and sit far down the page: load them lazily.
  Array.prototype.forEach.call(article.querySelectorAll('img'), function (img) {
    if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
    if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
  });

  var heads = Array.prototype.filter.call(article.querySelectorAll('h2, h3'), function (h) {
    return h.id && !h.closest('blockquote, .pagination');
  });

  // Issues jump from h1 straight to h3: expose them as level 2 to assistive tech.
  if (!article.querySelector('h2')) {
    heads.forEach(function (h) { if (h.tagName === 'H3') h.setAttribute('aria-level', '2'); });
  }

  heads.forEach(function (h) {
    var title = h.textContent.trim();
    var a = document.createElement('a');
    a.className = 'heading-anchor';
    a.href = '#' + h.id;
    a.textContent = '#';
    a.setAttribute('aria-label', 'Copy link to section: ' + title);
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var url = location.origin + location.pathname + '#' + h.id;
      if (history.replaceState) history.replaceState(null, '', '#' + h.id);
      h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var done = function () {
        announce('Link copied');
        a.textContent = '\u2713';
        a.setAttribute('aria-label', 'Link copied');
        setTimeout(function () {
          a.textContent = '#';
          a.setAttribute('aria-label', 'Copy link to section: ' + title);
        }, 1500);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () {});
    });
    h.appendChild(a);
  });
});

// ---- share buttons (event delegation)
// Homepage cards: .share-btn opens a small menu (.share-menu-list) with Copy link and the social intents.
// .copy-link-btn (menu item and post banner) copies the link.
function closeShareMenus(except) {
  Array.prototype.forEach.call(document.querySelectorAll('.share-menu-list:not([hidden])'), function (list) {
    if (list === except) return;
    list.hidden = true;
    var toggle = list.parentNode.querySelector('.share-btn');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  });
}

document.addEventListener('click', function (e) {
  var t = e.target.closest ? e.target : e.target.parentNode;
  var toggle = t.closest('.share-btn');
  if (toggle) {
    var list = toggle.parentNode.querySelector('.share-menu-list');
    var open = list.hidden;
    closeShareMenus(list);
    list.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    return;
  }
  var btn = t.closest('.copy-link-btn');
  if (btn) {
    var url = btn.getAttribute('data-url');
    var done = function () {
      btn.classList.add('copied');
      announce('Link copied');
      setTimeout(function () { btn.classList.remove('copied'); closeShareMenus(); }, 1500);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { window.prompt('Copy link', url); });
    else window.prompt('Copy link', url);
    return;
  }
  // Social links in the menu open in a new tab; any other click closes the menu.
  closeShareMenus();
});

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  var open = document.querySelector('.share-menu-list:not([hidden])');
  if (!open) return;
  closeShareMenus();
  var toggle = open.parentNode.querySelector('.share-btn');
  if (toggle) toggle.focus();
});

// ---- liked posts: star buttons (.like-btn) on homepage cards, the post banner and the Liked page.
// Stored in localStorage as 'liked-posts' = { "<post path>": { title, date, time } }.
// With "Remember user preferences" off (About page) the buttons are hidden via body.no-likes.
(function () {
  var KEY = 'liked-posts';
  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function write(liked) {
    try { localStorage.setItem(KEY, JSON.stringify(liked)); } catch (e) {}
  }
  function sync() {
    var liked = read();
    Array.prototype.forEach.call(document.querySelectorAll('.like-btn'), function (b) {
      var on = !!liked[b.getAttribute('data-url')];
      b.classList.toggle('liked', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', on ? 'Remove like' : 'Like this post');
      b.title = on ? 'Liked' : 'Star';
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.like-btn');
    if (!btn) return;
    var url = btn.getAttribute('data-url');
    var liked = read();
    if (liked[url]) {
      delete liked[url];
      announce('Removed from Liked');
    } else {
      liked[url] = { title: btn.getAttribute('data-title'), date: btn.getAttribute('data-date'), time: Date.now() };
      announce('Added to Liked');
    }
    write(liked);
    sync();
    document.dispatchEvent(new CustomEvent('likes-changed'));
  });
  document.addEventListener('DOMContentLoaded', sync);
  window.rweeklyLikes = { read: read, sync: sync };
})();

// ---- navbar hamburger (below 992px, see _layout.scss): the toggle adds .nav-open to the masthead.
// Closes on outside click, Escape (focus returns to the toggle) and when the window grows past the breakpoint.
// Registered before the dropdown handlers so an open dropdown gets the first Escape.
// site.js loads in <head>, so the navbar is only looked up once the DOM is ready.
document.addEventListener('DOMContentLoaded', function () {
  var bar = document.querySelector('.masthead');
  var btn = document.getElementById('nav-toggle');
  if (!bar || !btn) return;
  function setOpen(on, returnFocus) {
    bar.classList.toggle('nav-open', on);
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (!on && returnFocus) btn.focus();
  }
  btn.addEventListener('click', function () { setOpen(!bar.classList.contains('nav-open')); });
  document.addEventListener('click', function (e) {
    if (bar.classList.contains('nav-open') && !bar.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !bar.classList.contains('nav-open')) return;
    if (document.querySelector('.nav-item.open')) return;
    setOpen(false, true);
  });
  var wide = window.matchMedia('(min-width: 992px)');
  function onChange() { if (wide.matches) setOpen(false); }
  if (wide.addEventListener) wide.addEventListener('change', onChange); else wide.addListener(onChange);
  // search.js uses this so the "/" shortcut can reveal the search box inside the collapsed panel.
  window.rweeklyNav = { reveal: function () { if (!wide.matches) setOpen(true); } };
});

// ---- navbar dropdowns: .nav-parent buttons toggle their .nav-item (hover also opens them on mouse devices, see _layout.scss).
// Closes on outside click, Escape (focus returns to the button) and when focus leaves the group.
// Runs on DOMContentLoaded: site.js loads in <head>, before the navbar exists.
document.addEventListener('DOMContentLoaded', function () {
  var items = document.querySelectorAll('.nav-item');
  if (!items.length) return;
  function setOpen(item, on) {
    item.classList.toggle('open', on);
    item.querySelector('.nav-parent').setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  function closeAll(except) {
    Array.prototype.forEach.call(items, function (i) { if (i !== except) setOpen(i, false); });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.nav-parent');
    if (!btn) { closeAll(); return; }
    var item = btn.parentNode;
    closeAll(item);
    setOpen(item, !item.classList.contains('open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelector('.nav-item.open');
    if (!open) return;
    closeAll();
    open.querySelector('.nav-parent').focus();
  });
  Array.prototype.forEach.call(items, function (item) {
    item.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !item.contains(e.relatedTarget)) setOpen(item, false);
    });
  });
});
