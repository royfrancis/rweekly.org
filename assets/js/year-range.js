/*
 * Year range slider (_includes/year-range.html): two range inputs on one track, used by the Random page.
 * The range is saved in localStorage under `random-years` as { start, end } unless the About page's
 * "Remember random years" option (`feature-random-years` = 'false') is off.
 *   yearRange.init(root, onChange) -> { years() }   onChange(years) runs when a handle is let go.
 *   yearRange.stored() -> { start, end } or null    the saved range (null when not remembering).
 */
(function () {
  var STORE_KEY = 'random-years';

  // The About page's "Remember random years" option (on by default); when off nothing is saved or restored.
  function remembering() {
    try { return localStorage.getItem('feature-random-years') !== 'false'; } catch (e) { return false; }
  }

  function stored() {
    if (!remembering()) return null;
    try {
      var saved = JSON.parse(localStorage.getItem(STORE_KEY));
      if (saved && isFinite(saved.start) && isFinite(saved.end)) return { start: +saved.start, end: +saved.end };
    } catch (e) { /* storage blocked or corrupt */ }
    return null;
  }

  function save(start, end) {
    if (!remembering()) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ start: start, end: end })); } catch (e) { /* ignore */ }
  }

  function init(root, onChange) {
    if (!root) return null;
    var startInput = root.querySelector('.year-start');
    var endInput = root.querySelector('.year-end');
    var label = root.querySelector('.year-range-label');
    var minYear = parseInt(root.getAttribute('data-min'), 10);
    var maxYear = parseInt(root.getAttribute('data-max'), 10);
    if (!startInput || !endInput || !(maxYear > minYear)) return null;

    function clamp(n) { return Math.min(maxYear, Math.max(minYear, n)); }

    function years() {
      return { start: parseInt(startInput.value, 10), end: parseInt(endInput.value, 10) };
    }

    // Paint the label and the filled part of the track; keep the handle that is on top reachable when they meet.
    function paint() {
      var y = years();
      var span = (maxYear - minYear) || 1;
      label.textContent = y.start === y.end ? String(y.start) : y.start + ' – ' + y.end;
      root.style.setProperty('--from', (y.start - minYear) / span);
      root.style.setProperty('--to', (y.end - minYear) / span);
      startInput.classList.toggle('on-top', y.start > minYear + span / 2);
    }

    // The handles may touch but not cross: the one being moved stops at the other.
    function onSlide(moved) {
      var y = years();
      if (y.start > y.end) {
        if (moved === startInput) startInput.value = y.end; else endInput.value = y.start;
      }
      paint();
      y = years();
      save(y.start, y.end);
    }

    var saved = stored();
    var a = saved ? clamp(Math.round(saved.start)) : minYear;
    var b = saved ? clamp(Math.round(saved.end)) : maxYear;
    startInput.value = Math.min(a, b);
    endInput.value = Math.max(a, b);
    paint();
    root.hidden = false;

    startInput.addEventListener('input', function () { onSlide(startInput); });
    endInput.addEventListener('input', function () { onSlide(endInput); });
    // `change` fires when a handle is let go (and for each keyboard step).
    function changed() { if (onChange) onChange(years()); }
    startInput.addEventListener('change', changed);
    endInput.addEventListener('change', changed);

    return { years: years };
  }

  window.yearRange = { init: init, stored: stored };
})();
