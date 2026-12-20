/*
 * Homepage layout switch: posts as a grid (default) or a list.
 * The choice is saved through rweeklyPrefs (site.js), so the About page's "Remember user preferences"
 * switch controls it. index.html loads this before the cards so the saved layout is set before first paint.
 */
(function () {
  var KEY = 'home-view';
  var root = document.documentElement;

  root.classList.toggle('view-list', rweeklyPrefs.get(KEY) === 'list');

  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.view-toggle [data-view]');

    function sync() {
      var view = root.classList.contains('view-list') ? 'list' : 'grid';
      Array.prototype.forEach.call(buttons, function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-view') === view ? 'true' : 'false');
      });
    }

    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener('click', function () {
        var view = b.getAttribute('data-view');
        root.classList.toggle('view-list', view === 'list');
        rweeklyPrefs.set(KEY, view);
        sync();
      });
    });
    sync();
  });
})();
