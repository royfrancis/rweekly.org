---
layout: page
title: Archive
subtitle: Every R Weekly issue since 2016, newest first.
description: "Every R Weekly issue since 2016, newest first. Search by title or jump to a year."
wide: true
---

<div class="archive-tools" id="archive-tools" hidden>
  <input type="search" id="archive-search" class="title-filter" placeholder="Search posts…" aria-label="Search posts">
  <select id="archive-year" class="archive-year" aria-label="Jump to year"></select>
</div>

<ol class="archive-list" id="archive-list" data-per-page="{{ site.paginate_archive | default: 24 }}">
{% for post in site.posts %}
  <li data-year="{{ post.date | date: '%Y' }}" data-text="{{ post.title | downcase | escape }} {{ post.date | date: '%Y-%m-%d' }}">
    <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date_to_string }}</time>
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
  </li>
{% endfor %}
</ol>

<p class="archive-empty" id="archive-empty" hidden>No posts match your search.</p>
<nav class="pagination" id="archive-pager" aria-label="Archive pagination" hidden></nav>

<script src="{{ site.baseurl }}/assets/js/archive.js"></script>
