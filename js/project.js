// Renders one case study from data.js, selected by ?id=
(function () {
  var D = window.PORTFOLIO;
  var id = new URLSearchParams(location.search).get("id");
  var p = projectById(id);
  var box = document.getElementById("case");

  if (!p) {
    document.title = "Project not found · Albaraa Sait";
    box.innerHTML = '<p class="crumbs"><a href="index.html#projects">← All projects</a></p><h1>Project not found</h1><p>That project doesn\'t exist. <a href="index.html#projects">See all projects</a>.</p>';
    return;
  }

  document.title = p.title + " · Albaraa Sait";
  var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", p.tagline);
  var ogt = document.querySelector('meta[property="og:title"]'); if (ogt) ogt.setAttribute("content", p.title + " · Albaraa Sait");
  var ogd = document.querySelector('meta[property="og:description"]'); if (ogd) ogd.setAttribute("content", p.tagline);

  var li = function (arr) { return "<ul>" + arr.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>"; };
  var idx = D.projects.indexOf(p);
  var prev = D.projects[(idx - 1 + D.projects.length) % D.projects.length];
  var next = D.projects[(idx + 1) % D.projects.length];

  box.innerHTML =
    '<p class="crumbs"><a href="index.html#projects">← All projects</a></p>' +
    '<header class="case-head"><p class="eyebrow">' + esc(p.category) + " · " + statusBadge(p) + "</p>" +
      "<h1>" + esc(p.title) + '</h1><p class="lead">' + esc(p.tagline) + "</p>" +
      (p.repo ? '<div class="hero-actions"><a class="btn btn-primary" href="' + esc(p.repo) + '" rel="noopener">View code on GitHub</a></div>' : "") +
    "</header>" +
    '<dl class="case-meta">' +
      "<div><dt>Course</dt><dd>" + esc(p.course) + "</dd></div>" +
      "<div><dt>Term</dt><dd>" + esc(p.term) + "</dd></div>" +
      "<div><dt>Team</dt><dd>" + p.team.map(esc).join(", ") + "</dd></div>" +
      "<div><dt>My role</dt><dd>" + esc(p.role) + "</dd></div>" +
    "</dl>" +
    (p.images.length ? '<div class="gallery single"><figure><img src="' + esc(p.images[0].src) + '" alt="' + esc(p.images[0].alt) + '"><figcaption>' + esc(p.images[0].caption) + "</figcaption></figure></div>" : "") +
    '<section class="case-section"><h2>The problem</h2><p>' + esc(p.problem) + "</p></section>" +
    '<section class="case-section"><h2>The solution</h2><p>' + esc(p.solution) + "</p></section>" +
    '<section class="case-section"><h2>' + (p.category === "Research" ? "What it covers" : (p.repo ? "Key features" : "What we've produced so far")) + "</h2>" + li(p.features) + "</section>" +
    '<section class="case-section"><h2>Tech</h2><div class="chips">' + p.tech.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div></section>" +
    (p.results && p.results.length ? '<section class="case-section"><h2>Results</h2>' + li(p.results) + "</section>" : "") +
    (p.images.length > 1 ? '<section class="case-section"><h2>Screenshots</h2><div class="gallery">' + p.images.slice(1).map(function (im) {
      return '<figure><img src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" loading="lazy"><figcaption>' + esc(im.caption) + "</figcaption></figure>";
    }).join("") + "</div></section>" : "") +
    (p.notes ? '<section class="case-section"><h2>Notes</h2><p class="callout">' + esc(p.notes) + "</p></section>" : "") +
    '<nav class="case-nav" aria-label="More projects">' +
      '<a href="project.html?id=' + encodeURIComponent(prev.id) + '">← ' + esc(prev.title) + "</a>" +
      '<a href="project.html?id=' + encodeURIComponent(next.id) + '">' + esc(next.title) + " →</a></nav>";
})();
