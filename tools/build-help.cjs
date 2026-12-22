// Builds help.html: a searchable, printable page for people who already know what they need.
//   1. "Something looks different"  (I see X, what do I do?)
//   2. "I want to…"                 (the one-page cheat sheet)
//   3. Words                        (the plain-English dictionary)
// Called by tools/build-guide.cjs. Edit the content in tools/extras.cjs and the look in tools/guide.css, never help.html.
const fs = require('node:fs');
const path = require('node:path');

const SCRIPT = `(function () {
  "use strict";
  var q = document.getElementById("q");
  var index = JSON.parse(document.getElementById("search-index").textContent);
  var rows = Array.prototype.slice.call(document.querySelectorAll("tr[data-s]"));
  var sections = Array.prototype.slice.call(document.querySelectorAll("section.hsec"));
  var none = document.getElementById("none");
  var count = document.getElementById("count");
  var best = document.getElementById("best");
  var list = best.querySelector("ol");
  var names = { error: "Problem", topic: "Topic", reference: "Reference", lesson: "Lesson", section: "Lesson section", example: "Example", overview: "Page", glossary: "Words" };
  function run() {
    var terms = econSearch.terms(q.value);
    var shown = 0;
    rows.forEach(function (r) {
      var hay = econSearch.norm(r.getAttribute("data-s"));
      var ok = terms.every(function (t) { return econSearch.has(hay, t); });
      r.hidden = !ok;
      if (ok) shown++;
    });
    var found = econSearch.find(index, q.value).slice(0, 8);
    list.textContent = "";
    found.forEach(function (item) {
      var li = document.createElement("li"), a = document.createElement("a"), small = document.createElement("small");
      a.href = item.u; a.textContent = item.t;
      small.textContent = (names[item.k] || item.k) + ". " + item.s;
      li.appendChild(a); li.appendChild(small); list.appendChild(li);
    });
    best.hidden = !found.length;
    sections.forEach(function (s) { s.hidden = terms.length ? !s.querySelector("tr[data-s]:not([hidden])") : false; });
    none.hidden = !terms.length || shown !== 0 || found.length !== 0;
    count.textContent = terms.length ? found.length + (found.length === 1 ? " best match, " : " best matches, ") + shown + (shown === 1 ? " answer" : " answers") + " found" : "";
  }
  q.addEventListener("input", run);
  document.getElementById("clear").addEventListener("click", function () { q.value = ""; run(); q.focus(); });
  document.getElementById("print").addEventListener("click", function () { window.print(); });
  // The cheat sheet is printed from its own copy, so nothing else on the page can get onto the paper.
  var sheet = null;
  function makeSheet() {
    dropSheet();
    sheet = document.createElement("div"); sheet.id = "sheet";
    var h = document.createElement("h1"); h.textContent = "GitHub Desktop cheat sheet: I want to…"; sheet.appendChild(h);
    var table = document.querySelector("#want table").cloneNode(true);
    Array.prototype.forEach.call(table.querySelectorAll("tr"), function (r) { r.hidden = false; r.removeChild(r.cells[0]); });
    sheet.appendChild(table);
    var pairs = document.querySelector("#mixups");
    if (pairs) { var copy = pairs.cloneNode(true); copy.removeAttribute("id"); copy.hidden = false; sheet.appendChild(copy); }
    document.body.appendChild(sheet);
    document.body.classList.add("sheet");
  }
  function dropSheet() { if (sheet) { sheet.remove(); sheet = null; } document.body.classList.remove("sheet"); }
  document.getElementById("print-sheet").addEventListener("click", function () { makeSheet(); window.print(); });
  addEventListener("afterprint", dropSheet);
  function fromHash() {
    var pre = (location.hash.match(/[#?&]q=([^&]*)/) || [])[1];
    if (pre) { q.value = pre; try { q.value = decodeURIComponent(pre); } catch (_) {} run(); q.scrollIntoView({ block: "center" }); }
  }
  addEventListener("hashchange", fromHash); fromHash();
})();`;

const OLD_VERSION = `<section class="guide-block" id="old-version">
  <h2>My coauthor sees the old version</h2>
  <p>You changed a note, but the person you work with still sees yesterday’s text. Find where the new sentence stopped. Looking changes nothing.</p>
  <ol class="checks">
    <li><b>Open the file from the project folder.</b> In GitHub Desktop choose <b class="ui">Repository → Show in Finder</b> (Mac) or <b class="ui">Show in Explorer</b> (Windows). Is the new sentence there? <em>No:</em> your editor has not saved it here. Look for an unsaved marker or a second copy in Downloads. <em>Yes:</em> go on.</li>
    <li><b>Look at Changes.</b> <em>Listed:</em> it is saved but not recorded. Read the diff, keep only the files you mean to share, write a Summary and click <b class="ui">Commit to</b> your branch. <em>Not listed:</em> open <b class="ui">History</b> and find the commit that contains it.</li>
    <li><b>Look at the top bar.</b> <em>Push origin or Publish branch is showing:</em> your commit is still only on your computer. Click it if you are allowed to share it. <em>Neither:</em> go on.</li>
    <li><b>Compare branches.</b> On GitHub.com check the branch menu. If you pushed to <code>add-table</code> and your coauthor reads <code>main</code>, the sentence is online but not accepted yet. Open or merge a pull request.</li>
    <li><b>Ask where your coauthor is reading.</b> A clone needs <b class="ui">Fetch origin</b>, then <b class="ui">Pull origin</b>. A ZIP download or an emailed file never updates.</li>
  </ol>
  <p><b>You are done when</b> your coauthor sees the sentence in the same project and branch.</p>
  <p><a href="#push-rejected">Push was rejected</a> · <a href="#push-denied">No permission</a> · <a href="topics.html#commit-vs-push">Why commit is not push</a></p>
</section>`;

const RECOVERY = `<section class="guide-block" id="recovery">
  <h2>Which recovery do I need?</h2>
  <p>Choose by how far the mistake has travelled.</p>
  [[SLIDER]]
  <p class="meta">Full steps: <a href="lessons/08-fix-mistakes.html#step-2-an-unwanted-edit-you-havent-committed">not committed</a> · <a href="#unpushed-mistake">not pushed</a> · <a href="#pushed-mistake">pushed or merged</a> · <a href="lessons/10-keep-things-out.html#act-on-the-secret-first">a secret</a> · <a href="lessons/09-resolve-a-conflict.html">Desktop shows a conflict</a></p>
</section>`;

function page({ esc, fmt, icon, sprite, extras, index, favicon, styles, layout, widgets, RUN }) {
  const REPO = "https://github.com/ningzhanglab/Github-for-Beginners";
  const search = fs.readFileSync(path.join(__dirname, 'search.js'), 'utf8').replace(/\nif \(typeof module[^\n]*\n/, '\n');
  const hay = (...parts) => esc(parts.join(' ').replace(/[*`]/g, '').toLowerCase());

  const symptoms = extras.symptoms.map(r => `<tr id="${r.id}" data-s="${hay(r.see, r.means, r.do, r.aliases)}"><td class="ic-cell">${icon(r.icon, 26)}</td><td data-label="What you see"><b>${esc(r.see)}</b></td><td data-label="Usually means">${esc(r.means)}</td><td data-label="Do this">${fmt(r.do)}${r.step ? ` <a class="seelink" href="index.html#step-${r.step}">See step ${r.step}</a>` : ''}</td></tr>`).join('');
  const wants = extras.wants.map(r => `<tr data-s="${hay(r.want, r.click)}"><td class="ic-cell">${icon(r.icon, 26)}</td><td data-label="I want to…"><b>${esc(r.want)}</b></td><td data-label="Click">${fmt(r.click)}</td></tr>`).join('');
  const words = extras.words.map(([w, d]) => `<tr data-s="${hay(w, d)}"><td data-label="Word"><b>${esc(w)}</b></td><td data-label="Meaning">${esc(d)}</td></tr>`).join('');
  const pairs = extras.pairs.map(p => `<div>${icon(p.icon, 32)}<p><b>${esc(p.a)} ≠ ${esc(p.b)}.</b> ${esc(p.text)}</p></div>`).join('');

  const sections = [['old-version', 'My coauthor sees the old version'], ['recovery', 'Which recovery do I need?'], ['wrong', 'Something looks different'], ['want', 'I want to…'], ['words', 'Words']];
  const main = `<div class="frame help-main">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Overview</a><span aria-hidden="true">/</span><span>Reference</span></nav><div class="kicker">Reference · Any level</div>
<h1>Find a quick answer</h1>
  <p class="lede">Type a word, a button name or what you see, or scroll. New to GitHub? <a href="learn.html">Choose a learning path</a>.</p>

  <div class="search" role="search">
    <label for="q">Search all answers</label>
    <div class="search-row"><input id="q" type="search" placeholder="Try: can’t see changes, merge conflict, fetch vs pull" autocomplete="off"><button type="button" id="clear" class="ghost">Clear</button><button type="button" id="print-sheet" class="ghost">Print cheat sheet</button><button type="button" id="print" class="ghost">Print this page</button></div>
    <p class="muted" id="count" role="status" aria-live="polite"></p>
    <div id="best" hidden><h2>Best matches</h2><ol></ol></div>
    <noscript><p>Search needs scripts. Browse the <a href="topics.html">topics</a> or scroll this page.</p></noscript>
  </div>

  <p class="rule-first">${icon('warning', 22)} <span><b>First rule:</b> don’t panic-click <b class="ui">Discard</b>, delete branches, or follow advice to “force push”. Find out where you are first: check <b class="ui">Current Repository</b>, <b class="ui">Current Branch</b>, then the <b class="ui">Changes</b> and <b class="ui">History</b> tabs.</span></p>

  <nav class="hnav" aria-label="On this page"><a href="#old-version">Coauthor sees old version</a><a href="#recovery">Recovery</a><a href="#wrong">Something looks different</a><a href="#want">I want to…</a><a href="#words">Words</a></nav>

  <div id="answers">
  ${OLD_VERSION}
  ${RECOVERY.replace('[[SLIDER]]', () => widgets.recover())}
  <section class="hsec" id="wrong">
    <h2>Something looks different</h2>
    <div class="table-wrap"><table><thead><tr><th></th><th>What you see</th><th>Usually means</th><th>Do this</th></tr></thead><tbody>${symptoms}</tbody></table></div>
  </section>

  <section class="hsec" id="want">
    <h2>I want to…</h2>
    <div class="table-wrap"><table><thead><tr><th></th><th>I want to…</th><th>Click</th></tr></thead><tbody>${wants}</tbody></table></div>
  </section>

  <section class="hsec" id="words">
    <h2>Words</h2>
    <div class="table-wrap"><table><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody>${words}</tbody></table></div>
  </section>
  </div>

  <p id="none" class="none" hidden>No answers match. Check the spelling, try one short word such as <b>push</b> or <b>branch</b>, or browse the <a href="topics.html">topics</a>.</p>

  <section class="rules" id="mixups">
    <h2>Three things people mix up</h2>
    <div class="rule-grid three">${pairs}</div>
  </section>

  <footer class="foot">
    <p>Button names follow current GitHub Desktop. If yours look different, see the <a href="https://docs.github.com/en/desktop">official GitHub Desktop documentation</a>. This page doesn’t connect to your GitHub account. <a href="${REPO}">Source on GitHub</a>.</p>
  </footer>
</div>`;
  return layout.page({
    current: 'reference', favicon, styles, bodyAttrs: ' class="help-page" id="top"', before: `${sprite()}\n<a class="skip" href="#answers">Skip to the answers</a>`,
    title: 'Quick answers · GitHub for Research',
    meta: '<meta name="description" content="Quick answers for GitHub Desktop beginners: what to do when something looks different, where to click for each task, and every GitHub word in plain English. Searchable and printable.">',
    outline: `<ul class="onpage" aria-label="On this page">${sections.map(x => `<li><a href="#${x[0]}">${x[1]}</a></li>`).join('')}</ul><p class="prog"><a href="index.html">The illustrated guide</a> · <a href="topics.html">Topics</a></p>`,
    main,
    scripts: `<script type="application/json" id="search-index">${JSON.stringify(index).replace(/</g, '\\u003c')}</script>
<script>${search}${SCRIPT}</script>\n<script>${RUN}</script>`,
  });
}

module.exports = { page };
