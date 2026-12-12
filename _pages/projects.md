---
layout: page
title: projects & media
permalink: /projects/
description: Robotics research, media features, and side projects
nav: true
nav_order: 3
display_categories: [work, media, fun]
horizontal: false
---

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <h2 class="category">{{ category }}</h2>
  {% assign categorized_projects = site.projects | where: "category", category | where_exp: "project", "project.display != false" %}
  {% assign project_years = categorized_projects | group_by: "year" | sort: "name" | reverse %}
  {% assign sorted_projects = "" | split: "," %}
  {% for project_year in project_years %}
    {% assign year_projects = project_year.items | sort: "importance" %}
    {% assign sorted_projects = sorted_projects | concat: year_projects %}
  {% endfor %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="grid">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign visible_projects = site.projects | where_exp: "project", "project.display != false" %}
{% assign project_years = visible_projects | group_by: "year" | sort: "name" | reverse %}
{% assign sorted_projects = "" | split: "," %}
{% for project_year in project_years %}
  {% assign year_projects = project_year.items | sort: "importance" %}
  {% assign sorted_projects = sorted_projects | concat: year_projects %}
{% endfor %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="grid">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
