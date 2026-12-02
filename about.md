---
layout: page
title: About R Weekly
subtitle: Weekly Updates from the Entire R Community
wide: true
---

<div class="about">

  <div class="about-intro">
    <p class="about-lead">R Weekly was founded on May 20, 2016. R is growing very quickly, and there are lots of great blogs, tutorials and other formats of resources coming out every day. R Weekly wants to keep track of these great things in the R community and make it more accessible to everyone.</p>
    <p>This is a warm and welcoming place. The team welcomes everyone who wants to contribute to the R community.</p>
    <div class="about-stats">
      <span class="stat"><strong>2016</strong> founded</span>
      <span class="stat"><strong>{{ site.posts | size }}</strong> posts</span>
      <span class="stat"><strong>Weekly</strong> every Monday</span>
    </div>
  </div>

  <div class="about-grid">

    <section class="about-card about-team">
      <h2>Team</h2>
      <p>Team members, in alphabetical order.</p>
      <div class="chips">
      <a class="chip" href="https://github.com/BatoolMM">Batool Almarzouq</a>
      <a class="chip" href="https://github.com/ColinFay">Colin Fay</a>
      <a class="chip" href="https://github.com/thercast">Eric Nantz</a>
      <a class="chip" href="https://github.com/jonmcalder">Jon Calder</a>
      <a class="chip" href="https://github.com/jonocarroll">Jonathan Carroll</a>
      <a class="chip" href="https://github.com/kbodwin">Kelly N. Bodwin</a>
      <a class="chip" href="https://github.com/MilesMcBain">Miles McBain</a>
      <a class="chip" href="https://github.com/RobWHickman">Robert Hickman</a>
      <a class="chip" href="https://github.com/Ryo-N7">Ryo Nakagawara</a>
      <a class="chip" href="https://github.com/parmsam">Sam Parmar</a>
      <a class="chip" href="https://github.com/tonyelhabr">Tony ElHabr</a>
      <a class="chip" href="https://github.com/qinwf">Wolfram Qin</a>
      </div>
    </section>

    <section class="about-card">
      <h2>Name</h2>
      <p><strong>R</strong> <strong>W</strong>eekly for the name, and <strong>RW</strong>eekly.org for the URL.</p>
      <p class="about-note">Tip: use the <a href="https://validator.w3.org/feed/">W3C Feed Validation Service</a> to check the syntax of our Atom or RSS feeds.</p>
    </section>

    <section class="about-card">
      <h2>Get involved</h2>
      <ul class="about-links">
        <li><a href="https://rweekly.org/submit">Submit</a><span>Submit your links and scripts for R Weekly posts and podcasts.</span></li>
        <li><a href="https://github.com/rweekly/rweekly.org/blob/gh-pages/draft.md">Pull requests</a><span>Update the draft post, and create a pull request.</span></li>
        <li><a href="/draft">Current draft</a><span>See what is lined up for the next post.</span></li>
      </ul>
      <p class="about-note">Contact: mail at rweekly.org</p>
    </section>

    <section class="about-card">
      <h2>More on R Weekly</h2>
      <ul class="about-links">
        <li><a href="/archive">Archive</a><span>Explore our archive for interesting posts.</span></li>
        <li><a href="./random.html">Random</a><span>Read random R posts.</span></li>
        <li><a href="./liked.html">Liked</a><span>See posts you have liked.</span></li>
        <li><a href="./search.html">Search</a><span>Search for posts.</span></li>
      </ul>
    </section>

  <section class="about-card about-options">
    <h2>Options</h2>
    <p>These preferences are stored in your browser.</p>
    <div class="setting-row">
      <div><strong>Show origin</strong><span>Show hostnames of URLs.</span></div>
      <a id="origin-status" class="status-pill" href="#">On</a>
    </div>
<script>
if (localStorage.getItem("origin") === 'false'){
    document.getElementById('origin-status').innerText = " Off ";
} else {
    document.getElementById('origin-status').innerText = " On ";
}

function originMode(e) {
    e.preventDefault();
    if (localStorage.getItem('origin') === 'true') {
        localStorage.setItem('origin', 'false');
        document.body.classList.remove('show-origin');
        document.body.classList.add('hide-origin');
        _paq.push(['trackEvent', 'set-origin', 'false']);
        document.getElementById('origin-status').innerText = " Off ";
    } else if (localStorage.getItem('origin') === 'false') {
        localStorage.setItem('origin', 'true');
        document.body.classList.add('show-origin');
        document.body.classList.remove('hide-origin');
        _paq.push(['trackEvent', 'set-origin', 'true']);
        document.getElementById('origin-status').innerText = " On ";
    } else {
        localStorage.setItem('origin', 'false');
        document.body.classList.add('hide-origin');
        document.body.classList.remove('show-origin');
        _paq.push(['trackEvent', 'set-origin', 'false']);
        document.getElementById('origin-status').innerText = " Off ";
    }
}

document.getElementById('origin-status').addEventListener("click",originMode);

</script>
    <div class="setting-row">
      <div><strong>Likes</strong><span>Save your favourite posts to your Liked page.</span></div>
      <a id="likes-status" class="status-pill" href="#">On</a>
    </div>
<script>
(function () {
    var pill = document.getElementById('likes-status');
    function show() {
        pill.innerText = localStorage.getItem('feature-likes') === 'false' ? " Off " : " On ";
    }
    show();
    pill.addEventListener("click", function (e) {
        e.preventDefault();
        var off = localStorage.getItem('feature-likes') !== 'false';
        localStorage.setItem('feature-likes', off ? 'false' : 'true');
        document.body.classList.toggle('no-likes', off);
        show();
    });
})();
</script>
  </section>

  </div>

</div>
