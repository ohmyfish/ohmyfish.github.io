---
title: Categories
layout: page
---

<div id='tag_cloud'>
{% for cat in site.categories %}
<a href="#{{ cat[0] | escape }}" data-tag="{{ cat[0] | escape }}" title="{{ cat[0] | escape }}" rel="{{ cat[1].size }}">{{ cat[0] }} ({{ cat[1].size }})</a>
{% endfor %}
</div>

<div id="tag_listings">
{% for cat in site.categories %}
<ul class="listing tag-group" data-tag="{{ cat[0] | escape }}">
  <li class="listing-seperator">{{ cat[0] }}</li>
{% for post in cat[1] %}
  <li class="listing-item">
  <time datetime="{{ post.date | date:"%Y-%m-%d" }}">{{ post.date | date:"%Y-%m-%d" }}</time>
  <a href="{{ site.url }}{{ post.url }}" title="{{ post.title | escape }}">{{ post.title }}</a>
  </li>
{% endfor %}
</ul>
{% endfor %}
</div>

<script src="/media/js/jquery.tagcloud.js" type="text/javascript" charset="utf-8"></script>
<script src="/media/js/tag-filter.js" type="text/javascript" charset="utf-8"></script>
