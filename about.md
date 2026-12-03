---
layout: page
title: About R Weekly
subtitle: Weekly Updates from the Entire R Community
description: "About R Weekly, the community-curated weekly newsletter about the R programming language: who is behind it, how to get involved and how to contact the team."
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
      <div class="badge-row">
      {% include badge.html text="Batool Almarzouq" href="https://github.com/BatoolMM" style="outline" size="lg" %}
      {% include badge.html text="Colin Fay" href="https://github.com/ColinFay" style="outline" size="lg" %}
      {% include badge.html text="Eric Nantz" href="https://github.com/thercast" style="outline" size="lg" %}
      {% include badge.html text="Jon Calder" href="https://github.com/jonmcalder" style="outline" size="lg" %}
      {% include badge.html text="Jonathan Carroll" href="https://github.com/jonocarroll" style="outline" size="lg" %}
      {% include badge.html text="Kelly N. Bodwin" href="https://github.com/kbodwin" style="outline" size="lg" %}
      {% include badge.html text="Miles McBain" href="https://github.com/MilesMcBain" style="outline" size="lg" %}
      {% include badge.html text="Robert Hickman" href="https://github.com/RobWHickman" style="outline" size="lg" %}
      {% include badge.html text="Ryo Nakagawara" href="https://github.com/Ryo-N7" style="outline" size="lg" %}
      {% include badge.html text="Sam Parmar" href="https://github.com/parmsam" style="outline" size="lg" %}
      {% include badge.html text="Tony ElHabr" href="https://github.com/tonyelhabr" style="outline" size="lg" %}
      {% include badge.html text="Wolfram Qin" href="https://github.com/qinwf" style="outline" size="lg" %}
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
        <li><a href="{{ '/submit' | relative_url }}">Submit</a><span>Submit your links and scripts for R Weekly posts and podcasts.</span></li>
        <li><a href="https://github.com/rweekly/rweekly.org/blob/gh-pages/draft.md">Pull requests</a><span>Update the draft post, and create a pull request.</span></li>
        <li><a href="{{ '/draft' | relative_url }}">Current draft</a><span>See what is lined up for the next post.</span></li>
      </ul>
      <p class="about-note" id="communication">Contact: mail at rweekly.org</p>
    </section>

    <section class="about-card">
      <h2>More on R Weekly</h2>
      <ul class="about-links">
        <li><a href="{{ '/archive' | relative_url }}">Archive</a><span>Explore our archive for interesting posts.</span></li>
        <li><a href="{{ '/random' | relative_url }}">Random</a><span>Read random R posts.</span></li>
        <li><a href="{{ '/liked' | relative_url }}">Liked</a><span>See posts you have liked.</span></li>
        <li><a href="{{ '/search' | relative_url }}">Search</a><span>Search for posts.</span></li>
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
    <div class="setting-row">
      <div><strong>Remember random years</strong><span>Save the year limits of the Random page in your browser.</span></div>
      <a id="years-status" class="status-pill" href="#">On</a>
    </div>
<script>
(function () {
    var pill = document.getElementById('years-status');
    function show() {
        pill.innerText = localStorage.getItem('feature-random-years') === 'false' ? " Off " : " On ";
    }
    show();
    pill.addEventListener("click", function (e) {
        e.preventDefault();
        var off = localStorage.getItem('feature-random-years') !== 'false';
        localStorage.setItem('feature-random-years', off ? 'false' : 'true');
        if (off) localStorage.removeItem('random-years');   // switching off forgets the saved range
        show();
    });
})();
</script>
  </section>

  </div>

</div>
