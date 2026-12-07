/*
 * Feedback widget (_includes/feedback.html): star rating plus an optional written-feedback form.
 * Every .feedback on the page is initialised on its own, so the include can be used more than once.
 *
 * A star click sends the rating straight away (GET data-rating-url); the form, shown after a rating,
 * is optional (POST data-form-url). Both URLs come from `feedback:` in _config.yml.
 * `data-demo` skips the network calls.
 */
(function () {
  'use strict';

  function track(event) {
    if (window._paq) window._paq.push(event);
  }

  function withQuery(url, params) {
    return url + (url.indexOf('?') < 0 ? '?' : '&') + params;
  }

  // Resolves with the parsed JSON body; rejects on a network error, a non-2xx status or a body that is not JSON.
  function request(url, options) {
    return fetch(url, options).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  function init(root) {
    if (root.hasAttribute('data-ready')) return;
    root.setAttribute('data-ready', '');

    var ratingUrl = root.getAttribute('data-rating-url');
    var formUrl = root.getAttribute('data-form-url');
    var demo = root.hasAttribute('data-demo');
    var group = root.querySelector('.rating');
    var stars = group.querySelectorAll('.stars-item');
    var status = root.querySelector('.form-status');
    var form = root.querySelector('.feedback-form');
    var submit = form && form.querySelector('[type="submit"]');
    var value = 0;

    function say(message) {
      status.firstElementChild.textContent = message;
      status.hidden = !message;
    }

    // Stars up to `n` are filled; the chosen one is the pressed button. n = 0 clears them.
    function fill(n) {
      Array.prototype.forEach.call(stars, function (star) {
        var v = parseInt(star.getAttribute('data-value'), 10);
        star.classList.toggle('is-filled', v <= n);
        star.setAttribute('aria-pressed', v === n ? 'true' : 'false');
      });
    }

    function lock(on) {
      group.classList.toggle('is-locked', on);
      Array.prototype.forEach.call(stars, function (star) { star.disabled = on; });
    }

    function rate(n) {
      value = n;
      fill(n);
      lock(true);
      say('');
      var started = Date.now();
      track(['trackEvent', 'submit-rating', 'begin', n]);

      var sent = demo ? Promise.resolve({}) :
        request(withQuery(ratingUrl, 'value=' + n + '&path=' + encodeURIComponent(window.location.href)));
      sent.then(function (res) {
        if (res.error) {
          say('Thanks! You already voted today!');
          track(['trackEvent', 'submit-rating', 'error', res.error, Date.now() - started]);
        } else {
          say(form ? 'Thanks for your rating! Add a comment below if you like.' : 'Thanks for your rating!');
          track(['trackEvent', 'submit-rating', 'done', n, Date.now() - started]);
        }
        if (form) form.hidden = false;
      }).catch(function (err) {
        console.warn('Feedback: rating request failed', err);
        // Not counted: give the stars back so the visitor can try again.
        value = 0;
        fill(0);
        lock(false);
        say('Could not send your rating. Please try again later.');
        track(['trackEvent', 'submit-rating', 'error', 'request failed', Date.now() - started]);
      });
    }

    Array.prototype.forEach.call(stars, function (star) {
      star.addEventListener('click', function () {
        if (!group.classList.contains('is-locked')) rate(parseInt(star.getAttribute('data-value'), 10));
      });
    });

    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submit.disabled) return;
      submit.disabled = true;
      var started = Date.now();
      track(['trackEvent', 'submit-feedback', 'begin']);

      var sent = demo ? Promise.resolve({}) : request(formUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        body: JSON.stringify({
          value: String(value),
          desc: form.elements.message.value,
          email: form.elements.contact.value,
          path: window.location.href
        })
      });
      sent.then(function (res) {
        if (res.error) {
          say('Sorry, there are too many requests. You can also talk to us with Twitter or Google Group!');
          track(['trackEvent', 'submit-feedback', 'error', Date.now() - started]);
        } else {
          form.reset();
          form.hidden = true;
          say('Thanks for your feedback!');
          track(['trackEvent', 'submit-feedback', 'done', Date.now() - started]);
        }
      }).catch(function (err) {
        console.warn('Feedback: form request failed', err);
        say('Could not send your feedback. Please try again later.');
        track(['trackEvent', 'submit-feedback', 'error', Date.now() - started]);
      }).then(function () {
        submit.disabled = false;
      });
    });
  }

  function initAll() {
    Array.prototype.forEach.call(document.querySelectorAll('.feedback'), init);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
  else initAll();
})();
