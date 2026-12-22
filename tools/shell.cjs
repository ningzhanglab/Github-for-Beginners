// The one page layout for the whole course: the Econ 101 lesson template.
// Used by the guide, the reference page, the simulator, and the lesson, topic, path and example pages.
const fs = require('node:fs');
const path = require('node:path');
const { esc } = require('./md.cjs');

const UI = {
  focus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3"/></svg>',
  print: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 6V2h8v4M4 12H2V7h12v5h-2M4 10h8v4H4z"/></svg>',
  menu: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h9"/></svg>',
  close: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>',
};
const css = () => fs.readFileSync(path.join(__dirname, 'shell.css'), 'utf8');

// The five course entries, the same on every page. `up` is '../' for pages in a folder.
function courseNav(up, current) {
  return [['index.html', 'Overview', 'overview'], ['learn.html', 'Learn', 'learn'], ['topics.html', 'Topics', 'topics'], ['help.html', 'Reference', 'reference'], ['examples.html', 'Examples', 'examples']]
    .map(([href, label, key]) => `<a href="${up}${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a>`).join('');
}

// Behaviour shared by every page: reading progress, contents highlight, drawer, linked notes, tabs, focus, print, search.
const SCRIPT = `(function () {
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  var one = function (s) { return document.querySelector(s); };
  var opened = [];
  addEventListener("beforeprint", function () { opened = all("main details:not([open])"); opened.forEach(function (d) { d.open = true; }); });
  addEventListener("afterprint", function () { opened.forEach(function (d) { d.open = false; }); });
  one("#printBtn").addEventListener("click", function () { print(); });
  var fb = one("#focusBtn");
  fb.addEventListener("click", function () { fb.setAttribute("aria-pressed", document.documentElement.classList.toggle("focus")); });
  var q = one("#site-search");
  q.addEventListener("keydown", function (e) { if (e.key === "Enter" && q.value.trim()) location.href = q.getAttribute("data-help") + "#q=" + encodeURIComponent(q.value.trim()); });

  var bar = one(".readbar"), links = all(".onpage a");
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    var cur = -1;
    links.forEach(function (a, i) { var h = document.getElementById(a.getAttribute("href").slice(1)); if (h && h.getBoundingClientRect().top <= 140) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle("active", i === cur); });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var outline = one("#outline"), backdrop = one(".backdrop"), opener = null;
  function setOutline(open) {
    outline.classList.toggle("open", open); backdrop.classList.toggle("show", open);
    all("[data-open-outline]").forEach(function (b) { b.setAttribute("aria-expanded", open); });
    if (open) one("[data-close-outline]").focus(); else if (opener) opener.focus({ preventScroll: true });
  }
  all("[data-open-outline]").forEach(function (b) { b.addEventListener("click", function () { opener = b; setOutline(true); }); });
  all("[data-close-outline]").forEach(function (b) { b.addEventListener("click", function () { setOutline(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && outline.classList.contains("open")) setOutline(false); });
  outline.addEventListener("click", function (e) { if (e.target.closest("a, .lessons button") && outline.classList.contains("open")) { opener = null; setOutline(false); } });

  all("[data-link]").forEach(function (el) {
    var key = el.getAttribute("data-link");
    function set(on) { all('[data-link="' + key + '"]').forEach(function (g) { g.classList.toggle("hl", on); }); }
    el.addEventListener("mouseenter", function () { set(true); }); el.addEventListener("mouseleave", function () { set(false); });
  });
  all(".m-views").forEach(function (box) {
    var tabs = all("[role=tab]", box);
    function select(i) { tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; document.getElementById(t.getAttribute("aria-controls")).hidden = k !== i; }); }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i); });
      t.addEventListener("keydown", function (e) { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { var j = (i + 1) % tabs.length; select(j); tabs[j].focus(); } });
    });
  });
  all(".check[data-answer]").forEach(function (box) {
    var say = box.querySelector(".say");
    box.addEventListener("change", function (e) { say.textContent = e.target.value === box.getAttribute("data-answer") ? "Correct. " + box.querySelector("details p").textContent : "Not quite. Try another, or open the answer."; });
  });
})();`;

function header({ up, crumbs, kicker, title, lede, facts }) {
  return `<header class="span">
<nav class="crumbs" aria-label="Breadcrumb">${crumbs.map(([label, href]) => href ? `<a href="${up}${href}">${esc(label)}</a>` : `<span>${esc(label)}</span>`).join('<span aria-hidden="true">/</span>')}</nav>
<div class="kicker">${esc(kicker)}</div>
<h1>${esc(title)}</h1>
<p class="lede">${lede}</p>
${facts ? `<div class="facts">${facts}</div>` : ''}
</header>`;
}

function connections(items) {
  return `<nav class="m m-connect card" aria-label="Related pages"><span class="m-lbl">Connections</span>${items.map(([label, href, title]) => `<a href="${href}"><small>${label}</small><b>${esc(title)}</b></a>`).join('')}</nav>`;
}
function objectives(goals, connect) {
  return `<div class="split head-split"><div class="box outlined"><div class="lbl">By the end you can</div><ol>${goals.map(g => `<li>${esc(g)}</li>`).join('')}</ol></div>${connections(connect)}</div>`;
}

function page({ up = '', current, outline, outlineClass = '', main, styles = '', scripts = '', meta = '', title, favicon, bodyAttrs = '', before = '', barTools = '', mainClass = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#fbfbfa">
${meta}
<title>${esc(title)}</title>
<link rel="icon" href="data:image/svg+xml;base64,${favicon}">
<style>${styles}
${css()}</style>
</head>
<body${bodyAttrs}>
${before}
<div class="readbar" aria-hidden="true"></div>
<header class="topbar"><div class="in">
<a class="brand" href="${up}index.html">econ<span>101</span></a>
<nav class="topnav top-links" aria-label="Course">${courseNav(up, current)}</nav>
<div class="tools">
${barTools}
<label class="sr-only" for="site-search">Search</label>
<input class="site-search" id="site-search" type="search" placeholder="Search, then press Enter" data-help="${up}help.html">
<button class="tbtn" id="focusBtn" type="button" aria-pressed="false" aria-label="Focus mode">${UI.focus}<span class="tl">Focus</span></button>
<button class="tbtn" id="printBtn" type="button" aria-label="Print">${UI.print}<span class="tl">Print</span></button>
</div>
</div></header>
<div class="layout">
<div class="rail"><button class="outline-btn" type="button" data-open-outline aria-controls="outline" aria-expanded="false" aria-label="Open course outline">${UI.menu}</button></div>
<aside class="outline ${outlineClass}" id="outline" aria-label="Course outline">
<div class="outline-head">Course outline<button class="outline-btn" type="button" data-close-outline aria-label="Close course outline">${UI.close}</button></div>
${outline}
</aside>
<div class="backdrop" data-close-outline></div>
<main id="content"${mainClass ? ` class="${mainClass}"` : ''}>
${main}
</main>
</div>
<script>${SCRIPT}</script>
${scripts}
</body>
</html>
`;
}

module.exports = { page, header, objectives, connections, courseNav, UI };
