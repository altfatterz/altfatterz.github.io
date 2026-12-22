---
layout: page
title: Search
permalink: /search/
---

<div id="search-container">
    <input type="search" id="search-input" aria-label="Search posts" placeholder="Search through the blog posts...">
    <ul id="results-container" class="archive-list"></ul>
</div>

<script src="{{ site.baseurl }}/js/simple-jekyll-search.min.js" type="text/javascript"></script>

<script>
    SimpleJekyllSearch({
    searchInput: document.getElementById('search-input'),
    resultsContainer: document.getElementById('results-container'),
    searchResultTemplate: '<li><a href="{url}"><span class="date">{date}</span>{title}</a></li>',
    json: '{{ site.baseurl }}/search.json'
    });
</script>