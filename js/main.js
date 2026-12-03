// Renders the home page from data.js.
(function () {
  var D = window.PORTFOLIO, P = D.person;
  var $ = function (id) { return document.getElementById(id); };
  var caseUrl = function (p) { return "project.html?id=" + encodeURIComponent(p.id); };

  // Hero & about
  $("hero-headline").textContent = P.headline;
  $("hero-intro").textContent = P.intro;
  $("hero-meta").textContent = "📍 " + P.location;
  $("about-text").innerHTML = P.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");

  // Featured
  $("featured-grid").innerHTML = D.projects.filter(function (p) { return p.featured; }).map(function (p) {
    var contain = "";
    return '<article class="card">' +
      '<a class="card-media' + contain + '" href="' + caseUrl(p) + '" tabindex="-1" aria-hidden="true">' +
        '<img src="' + esc(p.cover) + '" alt="" loading="lazy"></a>' +
      '<div class="card-body">' +
        '<h3><a href="' + caseUrl(p) + '">' + esc(p.title) + "</a></h3>" +
        '<p class="card-meta">' + esc(p.course) + " · " + esc(p.term) + "</p>" +
        '<p class="desc">' + esc(p.tagline) + "</p>" +
        '<div class="chips">' + p.tech.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
        '<div class="card-actions">' +
          '<a class="btn btn-primary" href="' + caseUrl(p) + '">Case study<span class="sr-only">: ' + esc(p.title) + "</span></a>" +
          (p.repo ? '<a class="btn btn-ghost" href="' + esc(p.repo) + '" rel="noopener">Code on GitHub<span class="sr-only">: ' + esc(p.title) + "</span></a>" : "") +
        "</div></div></article>";
  }).join("");

  // All projects: filter + search
  var cats = ["All"].concat(D.projects.map(function (p) { return p.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var active = "All", query = "";
  $("filters").innerHTML = cats.map(function (c) {
    return '<button type="button" class="filter-btn" data-cat="' + esc(c) + '" aria-pressed="' + (c === "All") + '">' + esc(c) + "</button>";
  }).join("");
  $("filters").addEventListener("click", function (e) {
    var b = e.target.closest(".filter-btn"); if (!b) return;
    active = b.dataset.cat;
    Array.prototype.forEach.call(this.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    renderList();
  });
  $("project-search").addEventListener("input", function () { query = this.value.trim().toLowerCase(); renderList(); });

  function renderList() {
    var list = D.projects.filter(function (p) {
      if (active !== "All" && p.category !== active) return false;
      if (!query) return true;
      var hay = [p.title, p.tagline, p.course, p.term, p.category].concat(p.tech, p.team).join(" ").toLowerCase();
      return hay.indexOf(query) !== -1;
    });
    $("result-count").textContent = list.length + (list.length === 1 ? " project" : " projects");
    $("project-list").innerHTML = list.length ? list.map(function (p) {
      return '<article class="row-card"><div>' +
        '<h3><a href="' + caseUrl(p) + '">' + esc(p.title) + "</a></h3>" +
        "<p>" + esc(p.tagline) + "</p>" +
        '<div class="chips">' + p.tech.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div>" +
        '</div><div class="row-side">' + statusBadge(p) +
        '<span class="card-meta">' + esc(p.course) + " · " + esc(p.term) + "</span>" +
        (p.repo ? '<a href="' + esc(p.repo) + '" rel="noopener">GitHub repo<span class="sr-only"> for ' + esc(p.title) + "</span></a>" : "") +
        "</div></article>";
    }).join("") : '<p class="empty">No projects match that search.</p>';
  }
  renderList();

  // Experience
  $("experience-list").innerHTML = D.experience.map(function (x) {
    return '<div class="timeline-item"><div class="item-head"><h3>' + esc(x.title) + '</h3><span class="item-period">' + esc(x.period) + "</span></div>" +
      '<p class="item-org">' + esc(x.type) + " · " + esc(x.org) + "</p>" +
      "<ul>" + x.points.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
  }).join("");

  // Skills
  $("skills-grid").innerHTML = D.skills.map(function (g) {
    return '<div class="skill-group"><h3>' + esc(g.group) + "</h3><ul>" + g.items.map(function (s) {
      var links = s.used.map(function (id) {
        var p = projectById(id); return p ? '<a href="' + caseUrl(p) + '">' + esc(p.title) + "</a>" : "";
      });
      if (s.link) links.push('<a href="' + esc(s.link.url) + '" rel="noopener">' + esc(s.link.label) + "</a>");
      return '<li><span class="skill-name">' + esc(s.name) + '</span><span class="skill-links">Used in: ' + links.join("") + "</span></li>";
    }).join("") + "</ul></div>";
  }).join("");

  // Education
  $("education-list").innerHTML = D.education.map(function (e) {
    return '<div class="edu-item"><div class="item-head"><h3>' + esc(e.degree) + '</h3><span class="item-period">' + esc(e.period) + "</span></div>" +
      '<p class="item-org">' + esc(e.school) + " · " + esc(e.place) + "</p>" +
      "<ul>" + e.details.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      '<div class="course-list"><p class="note">Relevant courses</p><div class="chips">' + e.courses.map(function (c) { return '<span class="chip">' + esc(c) + "</span>"; }).join("") + "</div></div></div>";
  }).join("");

  // Certificates
  $("cert-grid").innerHTML = D.certificates.map(function (c) {
    var media = c.image
      ? '<img src="' + esc(c.image) + '" alt="Certificate: ' + esc(c.title) + '" loading="lazy">'
      : '<div class="no-preview">' + esc(c.title) + '<br><span class="note">Preview hidden for privacy</span></div>';
    return '<article class="cert">' + media + '<div class="cert-body"><h3>' + esc(c.title) + "</h3><p>" + esc(c.issuer) + "</p><p>" + esc(c.date) + "</p>" +
      (c.verify ? '<a href="' + esc(c.verify) + '" rel="noopener">Verify<span class="sr-only"> ' + esc(c.title) + "</span> ↗</a>" : "") + "</div></article>";
  }).join("");
})();
