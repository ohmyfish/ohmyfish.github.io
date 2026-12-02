---
title: tags
layout: page
---

<div id='tag_cloud'>
{% for tag in site.tags %}
<a href="#{{ tag[0] | escape }}" data-tag="{{ tag[0] | escape }}" title="{{ tag[0] | escape }}" rel="{{ tag[1].size }}">{{ tag[0] }}</a>
{% endfor %}
</div>

<div id="tag_listings">
{% for tag in site.tags %}
<ul class="listing tag-group" data-tag="{{ tag[0] | escape }}">
  <li class="listing-seperator">{{ tag[0] }}</li>
{% for post in tag[1] %}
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
