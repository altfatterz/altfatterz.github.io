---
layout: page
title: Tags
permalink: /tags/
---

{% capture tag_names %}{% for tag in site.tags %}{{ tag[0] }}|{% endfor %}{% endcapture %}
{% assign tag_names = tag_names | split: "|" | sort_natural %}
<div class="tag-list">
{% for name in tag_names %}<a class="tag-pill" href="#{{ name | strip | slugify }}">#{{ name | strip }}<span class="count">{{ site.tags[name].size }}</span></a>{% endfor %}
</div>

{% for name in tag_names %}
<section class="tag-group" id="{{ name | strip | slugify }}">
  <h2>#{{ name | strip }}</h2>
  <ul class="archive-list">
    {% for post in site.tags[name] %}
    <li><a href="{{ site.baseurl }}{{ post.url }}"><span class="date">{{ post.date | date: "%-d %b %Y" }}</span>{{ post.title }}</a></li>
    {% endfor %}
  </ul>
</section>
{% endfor %}
