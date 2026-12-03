# saitalbaraa.github.io

Personal portfolio of **Albaraa Sait**, live at <https://saitalbaraa.github.io>.

A static site in plain HTML, CSS and JavaScript, with no build step and no framework.

- `js/data.js` holds **all content**: profile, projects, skills, education, experience and certificates. To update the site, edit this file.
- `index.html` + `js/main.js` render the home page. `project.html` + `js/project.js` render a case study (`project.html?id=<project-id>`).
- `css/style.css` holds the styles, including light and dark themes.

Run locally: `python3 -m http.server` in this folder, then open <http://localhost:8000>.
