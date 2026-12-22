// Builds learn.html, topics.html, examples.html, lessons/*.html, econ101.catalog.json,
// and the two generated Markdown pages (dictionary and cheat sheet). Called by build-guide.cjs.
const fs = require('node:fs');
const path = require('node:path');
const md = require('./md.cjs');
const catalog = require('./catalog.cjs');
const topics = require('./topics.cjs');
const extras = require('./extras.cjs');
const asides = require('./asides.cjs');
const { widgets, RUN } = require('./widgets.js');

const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const write = (p, s) => fs.writeFileSync(path.join(root, p), s);
const { esc } = md;

const PAGE_SCRIPT = `(function () {
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  var one = function (s) { return document.querySelector(s); };
  all("pre:not([data-p]), .prompts blockquote").forEach(function (el) {
    var b = document.createElement("button"); b.type = "button"; b.className = "copy"; b.textContent = "Copy";
    b.addEventListener("click", function () {
      function manual() { var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = "Selected: press Ctrl or Cmd + C"; }
      if (navigator.clipboard) navigator.clipboard.writeText(el.innerText.trim()).then(function () { b.textContent = "Copied"; }, manual); else manual();
    });
    el.after(b);
  });
  function openTarget() { var t = location.hash && document.getElementById(location.hash.slice(1)); if (t && t.tagName === "DETAILS") t.open = true; }
  addEventListener("hashchange", openTarget); openTarget();
  var opened = [];
  addEventListener("beforeprint", function () { opened = all("details:not([open])"); opened.forEach(function (d) { d.open = true; }); });
  addEventListener("afterprint", function () { opened.forEach(function (d) { d.open = false; }); });
  one("#printBtn").addEventListener("click", function () { print(); });
  var fb = one("#focusBtn");
  fb.addEventListener("click", function () { fb.setAttribute("aria-pressed", document.documentElement.classList.toggle("focus")); });
  var q = one("#site-search");
  q.addEventListener("keydown", function (e) { if (e.key === "Enter" && q.value.trim()) location.href = q.getAttribute("data-help") + "#q=" + encodeURIComponent(q.value.trim()); });

  var bar = one(".progress"), links = all(".onpage a");
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    var cur = -1;
    links.forEach(function (a, i) { var h = document.getElementById(a.getAttribute("href").slice(1)); if (h && h.getBoundingClientRect().top <= 140) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle("active", i === cur); });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var outline = one("#outline"), backdrop = one(".backdrop"), opener = one("[data-open-outline]");
  function setOutline(open) {
    outline.classList.toggle("open", open); backdrop.classList.toggle("show", open); opener.setAttribute("aria-expanded", open);
    if (open) one("[data-close-outline]").focus(); else opener.focus();
  }
  opener.addEventListener("click", function () { setOutline(true); });
  all("[data-close-outline]").forEach(function (b) { b.addEventListener("click", function () { setOutline(false); }); });
  outline.addEventListener("keydown", function (e) { if (e.key === "Escape" && outline.classList.contains("open")) setOutline(false); });
  all(".onpage a").forEach(function (a) { a.addEventListener("click", function () { if (outline.classList.contains("open")) setOutline(false); }); });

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

  // Ticks stay in this browser.
  var KEY = "gh-course-lessons-done", done = [];
  try { done = JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) {}
  var btn = one("#done");
  function paint() {
    var links = all("[data-lesson]"), count = 0;
    links.forEach(function (a) { var is = done.indexOf(a.getAttribute("data-lesson")) !== -1; a.classList.toggle("done", is); if (is) count++; });
    one("#count-done").textContent = count + " of " + links.length + " lessons marked done";
    one("#bar-done").style.width = (links.length ? count / links.length * 100 : 0) + "%";
    if (btn) { var on = done.indexOf(btn.getAttribute("data-id")) !== -1; btn.setAttribute("aria-pressed", on); btn.textContent = on ? "Marked done ✓ (undo)" : "Mark this lesson done"; }
  }
  if (btn) btn.addEventListener("click", function () {
    var id = btn.getAttribute("data-id"), i = done.indexOf(id);
    if (i === -1) done.push(id); else done.splice(i, 1);
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (_) {}
    paint();
  });
  paint();
})();`;

// Small line drawings for the top bar and the outline button.
const UI = {
  focus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3"/></svg>',
  print: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 6V2h8v4M4 12H2V7h12v5h-2M4 10h8v4H4z"/></svg>',
  menu: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h9"/></svg>',
  close: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>',
};
const LEVEL = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', all: 'Any level' };
const UNITS = [['Beginner', ['01', '02', '03', '04', '08']], ['Intermediate', ['05', '06']], ['Advanced', ['07', '09', '10', '11']]];

// The margin items for one section.
function margin(a, key) {
  let html = '', word = null;
  if (a.term) {
    const found = extras.words.find(w => w[0] === a.term);
    if (!found) throw new Error('asides.cjs: unknown word ' + a.term);
    word = a.term.replace(/ \(.*\)| \/.*/g, '');
    html += `<aside class="note term" data-link="${key}"><span class="lbl">Key term</span><b>${esc(word)}</b>: ${esc(found[1])}</aside>`;
  }
  if (a.note) html += `<aside class="note">${esc(a.note)}</aside>`;
  if (a.myth) html += `<details class="m m-myth card"><summary><span class="m-lbl">Common misconception</span><span class="claim"><s>${esc(a.myth[0])}</s></span><br><span class="act">Why not?</span></summary><div class="body">${esc(a.myth[1])}</div></details>`;
  if (a.question) html += `<aside class="m m-question"><span class="m-lbl">Think first</span><p>${esc(a.question[0])}</p><details class="m"><summary><span class="act">Reveal</span></summary><div>${esc(a.question[1])}</div></details></aside>`;
  if (a.views) {
    const v = [a.views.a, a.views.b];
    html += `<div class="m m-views card"><span class="m-lbl">Two views</span><div class="tabs" role="tablist" aria-label="Two views">${v.map((x, i) => `<button type="button" role="tab" id="${key}-t${i}" aria-controls="${key}-v${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${esc(x[0])}</button>`).join('')}</div>${v.map((x, i) => `<div role="tabpanel" id="${key}-v${i}" aria-labelledby="${key}-t${i}" data-name="${esc(x[0])}"${i ? ' hidden' : ''}>${esc(x[1])}</div>`).join('')}</div>`;
  }
  if (a.branch) html += `<details class="m m-branch card"><summary><span class="m-lbl">Side path</span><span class="t">${esc(a.branch[0])}</span><span class="act"></span></summary><div class="body">${esc(a.branch[1])}<details class="m-deeper"><summary><span class="t">${esc(a.branch[2])}</span><span class="act"></span></summary><div class="body">${esc(a.branch[3])}</div></details></div></details>`;
  return { html, word };
}

// Put margin items and widgets into the section they belong to.
function decorate(html, at = {}, file) {
  const parts = html.split(/(?=<h[23] id=")/);
  const used = new Set();
  let n = 0;
  const out = parts.map(part => {
    const head = /^<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>\n?/.exec(part);
    if (!head) return part;
    const [whole, level, id, label] = head;
    const heading = level === '2' ? `<h2 id="${id}"><span class="num">${String(++n).padStart(2, '0')}</span>${label}</h2>\n` : whole;
    let body = part.slice(whole.length);
    const a = at[id];
    if (!a) return heading + body;
    used.add(id);
    if (a.widget) body += widgets[a.widget]();
    const m = margin(a, 'x-' + id);
    if (!m.html) return heading + body;
    if (m.word) body = body.replace(new RegExp(`<b>(${m.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})</b>`, 'i'), `<b class="anchor" data-link="x-${id}">$1</b>`);
    return `${heading}<div class="row">\n<div class="margin">${m.html}</div>\n<div>\n${body}</div>\n</div>\n`;
  }).join('');
  for (const id of Object.keys(at)) if (!used.has(id)) throw new Error(`asides.cjs: ${file} has no section "${id}"`);
  return out;
}

function build({ icon, sprite, fmt, courseNav, favicon }) {
  const css = fs.readFileSync(path.join(__dirname, 'pages.css'), 'utf8');
  const titles = {};
  const outline = (up, activeFile, sections) => {
    const onpage = sections.length ? `<ul class="onpage" aria-label="On this page">${sections.map(x => `<li><a href="#${x.id}">${esc(x.title)}</a></li>`).join('')}</ul>` : '';
    const unit = (label, i, files) => `<details class="unit"${files.includes(activeFile) || (!activeFile && i === 0) ? ' open' : ''}><summary><span class="n">${String(i + 1).padStart(2, '0')}</span>${label}</summary><ul class="lessons">${files.map(f => `<li><a href="${up}lessons/${f}.html" data-lesson="${f}"${f === activeFile ? ' aria-current="page"' : ''}>${esc(titles[f])}</a>${f === activeFile ? onpage : ''}</li>`).join('')}</ul></details>`;
    const byNumber = num => catalog.lessons.find(l => l[0].startsWith(num + '-'))[0];
    return `${activeFile ? '' : onpage}<div class="prog"><span id="count-done">Lessons</span><div class="bar"><i id="bar-done" style="width:0"></i></div></div>${UNITS.map(([label, nums], i) => unit(label, i, nums.map(byNumber))).join('')}<p class="prog"><a href="${up}lessons/practice.html">Practice labs</a> · <a href="${up}lessons/ai-prompts.html">AI instructions</a> · <a href="${up}course.html">Simulator</a></p>`;
  };
  const shell = ({ file, title, description, current, body, bodyClass = '', sections = [], activeFile = '' }) => {
    const up = file.includes('/') ? '../' : '';
    const script = body.includes('data-widget=') ? RUN : '';
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(description)}">
<title>${esc(title)} · GitHub for Research</title>
<link rel="icon" href="data:image/svg+xml;base64,${favicon}">
<style>${css}</style>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${sprite()}
<a class="skip" href="#content">Skip to the content</a>
<div class="progress" aria-hidden="true"></div>
<header class="topbar"><div class="in">
<a class="brand" href="${up}index.html">GitHub <span>for Research</span></a>
<nav class="topnav" aria-label="Course">${courseNav(up, current)}</nav>
<div class="tools">
<label class="sr-only" for="site-search">Search</label>
<input class="search" id="site-search" type="search" placeholder="Search, then press Enter" data-help="${up}help.html">
<button class="tbtn" id="focusBtn" type="button" aria-pressed="false" aria-label="Focus mode">${UI.focus}<span class="tl">Focus</span></button>
<button class="tbtn" id="printBtn" type="button" aria-label="Print">${UI.print}<span class="tl">Print</span></button>
</div>
</div></header>
<div class="wrap">
<div class="rail"><button class="outline-btn" type="button" data-open-outline aria-controls="outline" aria-expanded="false" aria-label="Open course outline">${UI.menu}</button></div>
<aside class="outline" id="outline" aria-label="Course outline">
<div class="outline-head">Course outline<button class="outline-btn" type="button" data-close-outline aria-label="Close course outline">${UI.close}</button></div>
${outline(up, activeFile, sections)}
</aside>
<div class="backdrop" data-close-outline></div>
<main id="content"><div class="content">
${body}
<p class="foot">Fictional examples. Button names were checked against GitHub Desktop 4.0.1 on a Mac; Windows wording and capital letters differ slightly. See the <a href="https://docs.github.com/en/desktop">official documentation</a>.</p>
</div></main>
</div>
<script>${PAGE_SCRIPT}${script}</script>
</body>
</html>
`;
  };

  // ---- Generated Markdown, so words and buttons are written once ----------------
  const gen = '<!-- Generated by tools/build-guide.cjs from tools/extras.cjs. Do not edit here. -->';
  const mdText = s => s.replace(/\|/g, '\\|');
  write('lessons/dictionary.md', `# Plain-English dictionary

${gen}

GitHub for Research · Resources · [All lessons](README.md) · [Course home](../README.md)

**Save** writes your editor’s file. **Commit** records selected changes. **Push** sends recorded commits online. Desktop reads the same folder you edit.

| Word | Meaning |
|---|---|
${extras.words.map(([w, d]) => `| **${w}** | ${mdText(d)} |`).join('\n')}

## Official references

- [GitHub Desktop documentation](https://docs.github.com/en/desktop)
- [Creating your first repository](https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop)
- [Managing branches](https://docs.github.com/en/desktop/making-changes-in-a-branch/managing-branches-in-github-desktop)
- [Syncing your branch](https://docs.github.com/en/desktop/working-with-your-remote-repository-on-github-or-github-enterprise/syncing-your-branch-in-github-desktop)
- [Options for managing commits](https://docs.github.com/en/desktop/managing-commits/options-for-managing-commits-in-github-desktop)

---

[All lessons](README.md) · [Cheat sheet](cheat-sheet.md)
`);
  write('lessons/cheat-sheet.md', `# One-page cheat sheet

${gen}

GitHub for Research · Resources · [All lessons](README.md) · [Course home](../README.md)

**Missing an edit?** Check the folder and branch, Changes for saved work, History for a recorded version, then Files changed for a remote proposal. Copy anything you need before discarding edits.

## I want to…

| I want to… | Click |
|---|---|
${extras.wants.map(r => `| ${mdText(r.want)} | ${mdText(r.click)} |`).join('\n')}

## Three pairs people mix up

${extras.pairs.map(p => `- **${p.a} ≠ ${p.b}.** ${p.text}`).join('\n')}

---

[All lessons](README.md) · [Dictionary](dictionary.md)
`);
  // ---- Lessons --------------------------------------------------------------
  const link = url => {
    if (/^(https?:|mailto:)/.test(url)) return url;
    if (url.startsWith('#')) return url.replace(/^#-/, '#');
    const [file, hash] = url.split('#');
    const tail = hash ? '#' + hash.replace(/^-/, '') : '';
    if (file === 'README.md') return '../learn.html' + tail;
    if (file === '../README.md') return '../index.html' + tail;
    if (file === 'cheat-sheet.md') return '../help.html#want';
    if (file === 'dictionary.md') return '../help.html#words';
    if (/^(\d\d-[a-z-]+|ai-prompts|practice)\.md$/.test(file)) return file.replace(/\.md$/, '.html') + tail;
    if (file.startsWith('../examples/') && file.endsWith('.md')) return `https://github.com/ningzhanglab/Github-for-Beginners/blob/main/${file.slice(3)}${tail}`;
    return url;
  };
  const rendered = {};
  for (const [file] of catalog.lessons) {
    rendered[file] = md.render(read(`lessons/${file}.md`), { file: `lessons/${file}.md`, icon: (n, s) => icon(n, s), link });
  }
  for (const [f] of catalog.lessons) titles[f] = rendered[f].title.replace(/^Lesson (\d+): /, '$1. ');
  catalog.lessons.forEach(([file, , level, summary], i) => {
    const page = rendered[file];
    const extra = asides[file] || {};
    const prev = catalog.lessons[i - 1], next = catalog.lessons[i + 1];
    // The Markdown header and footer lines repeat what the page chrome shows.
    let html = page.html.replace(/<p>GitHub for Research · .*?<\/p>\n/, '').replace(/<hr>\n<p><(?:a|b)[\s\S]*$/, '').replace(/<h1[\s\S]*?<\/h1>\n/, '');
    // The opening "You'll learn" box becomes the header.
    let lede = summary, facts = '';
    html = html.replace(/<blockquote>\n<p><b>You'll learn:<\/b> ([\s\S]*?) <b>(Time|Use it):<\/b> ([\s\S]*?)<\/p>\n<\/blockquote>\n/, (_, learn, kind, rest) => {
      lede = learn[0].toUpperCase() + learn.slice(1);
      const [time, need] = rest.split(' <b>You need:</b> ');
      facts = `<span>${kind === 'Time' ? 'Time' : 'Use it'}: <b>${time.replace(/\.$/, '')}</b></span>${need ? `<span>You need: <b>${need.replace(/\.$/, '')}</b></span>` : ''}`;
      return '';
    });
    html = decorate(html, extra.at, file);
    const number = /^(\d\d)-/.exec(file);
    const connect = [prev && ['Builds on ←', prev[0]], next && ['Next →', next[0]]].filter(Boolean);
    const header = `<header class="span">
<nav class="crumbs" aria-label="Breadcrumb"><a href="../learn.html">Learn</a><span aria-hidden="true">/</span><span>${level === 'all' ? 'Resources' : LEVEL[level]}</span></nav>
<div class="kicker">${number ? 'Lesson ' + Number(number[1]) + ' of 11' : 'Resource'} · ${LEVEL[level]}</div>
<h1>${esc(page.title.replace(/^Lesson \d+: /, ''))}</h1>
<p class="lede">${lede}</p>
<div class="facts">${facts}<span><a href="../help.html#wrong">Something looks different?</a></span></div>
${extra.goals ? `<div class="split head-split"><div class="box outlined"><div class="lbl">By the end you can</div><ol>${extra.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ol></div><nav class="m m-connect card" aria-label="Related lessons"><span class="m-lbl">Connections</span>${connect.map(([label, f]) => `<a href="${f}.html"><small>${label}</small><b>${esc(titles[f])}</b></a>`).join('')}</nav></div>` : ''}
</header>`;
    write(`lessons/${file}.html`, shell({
      file: `lessons/${file}.html`, title: page.title, description: summary, current: 'learn', bodyClass: file === 'ai-prompts' ? 'prompts' : '',
      sections: page.sections.filter(x => html.includes(`<h2 id="${x.id}">`)), activeFile: number ? file : '',
      body: `${header}\n${html}\n${number ? `<p><button type="button" class="donebtn" id="done" data-id="${file}" aria-pressed="false">Mark this lesson done</button></p>` : ''}\n<nav class="pager" aria-label="Lessons">${prev ? `<a href="${prev[0]}.html"><small>← Previous</small>${esc(titles[prev[0]])}</a>` : '<a href="../learn.html"><small>← Back</small>All paths</a>'}${next ? `<a class="next" href="${next[0]}.html"><small>Next →</small>${esc(titles[next[0]])}</a>` : '<a class="next" href="../examples.html"><small>Next →</small>Examples</a>'}</nav>`,
    }));
  });

  // ---- Learning paths -------------------------------------------------------
  const L = (file, label) => `<a href="lessons/${file}.html">${label}</a>`;
  const paths = [
    ['quick', 'Quick start', 'You want to see it work before installing anything.', 'A web browser.', 'You can say what the folder, Desktop and GitHub.com each hold after a commit and after a push.',
      ['<a href="index.html#step-1">Story steps 1–3</a> and <a href="index.html#step-5">step 5</a>', '<a href="course.html#lesson-3">Practise in the simulator</a>: nothing is uploaded', '<a href="help.html#want">Keep the cheat sheet</a>'], 'Beginner, on your own files.'],
    ['beginner', 'Beginner', 'You have never used GitHub.', 'A Mac or Windows computer and a text editor. An account is needed only to share online.', 'With a new two-line note you can edit, check, commit, see whether it is online, and recover one mistake.',
      [L('01-what-is-github', '1. What is GitHub?'), L('02-get-set-up', '2. Get set up'), L('03-your-first-project', '3. Your first project'), L('04-save-and-sync', '4. Save and sync'), L('08-fix-mistakes', '8. Fix mistakes (read Steps 1–3 early)')], 'Intermediate, when someone else needs to check your work.'],
    ['intermediate', 'Intermediate', 'You can commit and push. Check: after a commit, can your coauthor see it? (Not yet.)', 'A practice project. A second person helps for review.', 'You can open a pull request that changes one file, review it, merge it and pull.',
      [L('05-branches-and-pull-requests', '5. Branches and pull requests'), L('06-work-with-other-people', '6. Work with other people'), '<a href="examples.html#one-file-edit">Example: one file only</a>'], 'Advanced, in any order.'],
    ['advanced', 'Advanced', 'You use branches and pull requests.', 'Practice files. No real restricted data.', 'You can check an AI proposal against its source, resolve a conflict, respond to a committed secret and trace a submitted version.',
      [L('07-work-with-ai', '7. Work with an AI assistant'), L('09-resolve-a-conflict', '9. Resolve a conflict'), L('10-keep-things-out', '10. Keep things out of a project'), L('11-trace-and-share', '11. Trace a result and share a package')], 'Use Topics and Reference when a question comes up.'],
  ];
  write('learn.html', shell({ file: 'learn.html', title: 'Learning paths', sections: paths.map(p => ({ id: p[0], title: p[1] })), description: 'Quick start, beginner, intermediate and advanced routes through GitHub Desktop.', current: 'learn',
    body: `<h1>Where do you want to start?</h1>\n<p>Start anywhere. Nothing is locked and nothing is graded. Times depend on you.</p>\n<p class="meta">${paths.map(p => `<a href="#${p[0]}">${p[1]}</a>`).join(' · ')}</p>\n` +
      paths.map(([id, name, start, need, end, steps, next]) => `<section class="path" id="${id}"><h2>${name}</h2><dl><dt>Start here if</dt><dd>${start}</dd><dt>You need</dt><dd>${need}</dd><dt>You finish when</dt><dd>${end}</dd><dt>Then</dt><dd>${next}</dd></dl><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol></section>`).join('\n') +
      `\n<section class="path"><h2>Also useful</h2><ul><li>${L('practice', 'Practice labs')}</li><li>${L('ai-prompts', 'AI instructions to copy')}</li></ul></section>` }));

  // ---- Topics ---------------------------------------------------------------
  const az = topics.flatMap(g => g.items).sort((a, b) => a.title.localeCompare(b.title));
  const topic = t => {
    const table = t.table ? `<div class="table-wrap" tabindex="0"><table><thead><tr>${t.table[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${t.table.slice(1).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const tried = t.try ? `<p><b>Try it.</b> ${fmt(t.try)}</p><details><summary>Compare your answer</summary><p>${fmt(t.answer)}</p></details>` : '';
    return `<section class="topic" id="${t.id}"><h3>${esc(t.title)}</h3><p>${fmt(t.quick)}</p>${t.id === 'commit-vs-push' ? widgets.places() : ''}${table}${tried}${t.edge ? `<p><b>Where this differs.</b> ${fmt(t.edge)}</p>` : ''}<p class="meta">Learn why: <a href="${t.more[0]}">${t.more[1]}</a>${t.see ? ` · See it: <a href="${t.see[0]}">${t.see[1]}</a>` : ''}</p></section>`;
  };
  write('topics.html', shell({ file: 'topics.html', title: 'Topics', sections: topics.map(g => ({ id: g.group.toLowerCase(), title: g.group })), description: 'Short explanations of GitHub Desktop ideas, grouped and A to Z.', current: 'topics',
    body: `<h1>Topics</h1>\n<p>Each entry gives the short answer first, then a link to the full explanation. Looking for a button or an error? Use <a href="help.html">Reference</a>.</p>\n<details class="toc"><summary>A to Z</summary><ul class="index">${az.map(t => `<li><a href="#${t.id}">${esc(t.title)}</a></li>`).join('')}</ul></details>\n` +
      topics.map(g => `<h2 id="${g.group.toLowerCase()}">${g.group}</h2>\n${g.items.map(topic).join('\n')}`).join('\n') }));

  // ---- Examples -------------------------------------------------------------
  const file = (dir, kind, name) => {
    const p = `examples/${dir}/${kind}/${name}`;
    return `<h4><code>${name}</code> · <a href="${p}" download="${name}">Download</a></h4><pre tabindex="0"><code>${esc(read(p).trimEnd())}</code></pre>`;
  };
  write('examples.html', shell({ file: 'examples.html', title: 'Examples and starting files', sections: catalog.examples.map(e => ({ id: e.dir, title: e.title })), description: 'Four small fictional projects with starting files and finished versions.', current: 'examples',
    body: `<h1>Start from a small example</h1>\n<p>Everything here is fictional. Use a <b>new practice folder</b> so a download never replaces your own file. You can also read the files below without downloading.</p>\n<ul>${catalog.examples.map(e => `<li><a href="#${e.dir}">${esc(e.title)}</a></li>`).join('')}</ul>\n` +
      catalog.examples.map(e => `<section class="path" id="${e.dir}"><h2>${esc(e.title)}</h2><dl><dt>Result</dt><dd>${esc(e.goal)}</dd><dt>You need</dt><dd>GitHub Desktop. An account only to share online.</dd><dt>Change</dt><dd>${esc(e.change)}</dd><dt>Check</dt><dd>${esc(e.check)}</dd><dt>Background</dt><dd><a href="${e.lesson[0]}">${e.lesson[1]}</a></dd></dl>
<h3>Start files</h3>${e.files.map(n => file(e.dir, 'start', n)).join('')}
${e.proposed ? `<details><summary>${e.dir === 'ai-overreach' ? 'Simulated AI proposal' : 'The mistake'}</summary>${e.proposed.map(n => file(e.dir, e.dir === 'ai-overreach' ? 'proposed' : 'mistake', n)).join('')}</details>` : ''}
<details><summary>Finished version</summary>${(e.expected || e.files).map(n => file(e.dir, 'expected', n)).join('')}</details></section>`).join('\n') +
      `\n<section class="path"><h2>A reviewed change you can inspect</h2><p>The <a href="https://github.com/ningzhanglab/Github-for-Beginners/tree/main/examples/economics">fictional economics project</a> has a real Issue and Pull Request on GitHub.com (internet needed).</p></section>` }));

  // ---- Catalog --------------------------------------------------------------
  const data = catalog.build(rendered);
  write('econ101.catalog.json', JSON.stringify(data, null, 1) + '\n');

  // ---- Search index ---------------------------------------------------------
  const weight = { error: 1, topic: 2, reference: 3, lesson: 4 };
  const index = data.items.map(i => {
    const file = /^lessons\/(.+)\.html$/.exec(i.path);
    return { u: i.path, t: i.title, k: i.kind, s: i.summary, a: i.aliases, l: i.literals, w: weight[i.kind] || 5,
      x: file ? rendered[file[1]].sections.map(s => s.title + s.text).join(' ') : '' };
  });
  for (const [f] of catalog.lessons) for (const s of rendered[f].sections) {
    const u = `lessons/${f}.html#${s.id}`;
    if (!data.items.some(i => i.path === u)) index.push({ u, t: s.title, k: 'section', s: rendered[f].title, a: [], l: [], w: 6, x: s.text });
  }
  return { index, lessons: catalog.lessons.length, items: data.items.length };
}

module.exports = { build };
