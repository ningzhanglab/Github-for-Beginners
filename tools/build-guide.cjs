// Builds the guide page, index.html: one story followed from start to finish,
// with every step showing Mia's folder, GitHub Desktop and GitHub.com side by side.
//
// Run from the repository root after changing the story, the look, or an icon:
//   node tools/build-guide.cjs
// No installation needed. Edit tools/story.cjs (words) or tools/guide.css (look), never index.html.
// It also builds help.html (tools/build-help.cjs), course.html, learn/topics/examples.html, lessons/*.html,
// econ101.catalog.json (tools/build-pages.cjs), and rebuilds the icons and route pictures used by the Markdown lessons.
const fs = require('node:fs');
const path = require('node:path');
const { G, ICONS } = require('./icons.cjs');
// Website-only symbols. Keep the lesson downloads and route diagrams independent.
const drawings = {
  folder: '<path d="M2 18V6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4M6 8l2 2-2 2m5 0h5"/>',
  browser: '<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M2 9h20M5 6h.1M8 6h.1M11 6h.1"/>',
  branch: '<path d="M6 5v11m0-2c0-5 12 0 12-7"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="4.5" r="2.5"/>',
  file: '<path d="M14 2H5v20h14V7zM14 2v5h5M9 12h6m-6 4h5"/>',
  chart: '<path d="M3 3v18h18M8 17v-4m5 4V6m5 11V9"/>',
};
const glyphPath = glyph => drawings[glyph] || G[glyph];

const assets = require('./build-assets.cjs');
const story = require('./story.cjs');
const extras = require('./extras.cjs');

const root = path.join(__dirname, '..');
const REPO = 'https://github.com/ningzhanglab/Github-for-Beginners';
const PLACE = {
  folder: { name: 'Your folder', icon: 'place-folder' },
  desktop: { name: 'GitHub Desktop', icon: 'place-desktop' },
  web: { name: 'GitHub.com', icon: 'place-web' },
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b class="ui">$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*(.+?)\*/g, '<em>$1</em>');
const icon = (name, size, cls = 'ic') => `<svg class="${cls}" width="${size}" height="${size}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const cls = (...c) => c.filter(Boolean).join(' ');

function sprite() {
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS).map(([name, [glyph]]) =>
    `<symbol id="i-${name}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${glyphPath(glyph)}</g></symbol>`).join('')}</svg>`;
}

const layout = require('./shell.cjs');
const { widgets, RUN } = require('./widgets.js');

function codeLines(ls) {
  return `<pre class="code">${ls.map(l => `<span class="${cls('ln', l.k)}">${l.k === 'add' ? '+' : l.k === 'del' ? '−' : l.k === 'warn' ? '!' : ' '} ${esc(l.t) || ' '}</span>`).join('')}</pre>`;
}

// ---- The three mini screens --------------------------------------------------
function folderPane(f) {
  return `<div class="files">${f.files.map(x => `<span class="${cls('file', x.open && 'open', x.new && 'new')}">${esc(x.n)}</span>`).join('')}</div>` +
    (f.doc ? `<div class="${cls('doc', f.stale && 'stale')}"><div class="doc-name">${esc(f.doc.name)}</div>${codeLines(f.doc.lines)}</div>` : '<p class="empty">Only a README so far.</p>');
}

function desktopPane(d) {
  const bar = `<div class="app-bar"><div class="seg"><small>Current repository</small><b>wage-study</b></div><div class="${cls('seg', d.branchNew && 'new')}"><small>Current branch</small><b>${esc(d.branch)}</b></div><div class="${cls('seg btn', d.btn.new && 'new')}"><small>&nbsp;</small><b>${esc(d.btn.label)}</b></div></div>`;
  const nChanges = (d.changes || []).length;
  const tabs = `<div class="tabs"><span class="${d.tab === 'changes' ? 'on' : ''}">Changes${nChanges ? ' ' + nChanges : ''}</span><span class="${d.tab === 'history' ? 'on' : ''}">History</span></div>`;
  let body;
  if (d.tab === 'changes') {
    body = nChanges ? d.changes.map(c => `<div class="chg"><span class="tick" aria-hidden="true">✓</span>${esc(c.file)}</div>${codeLines(c.lines)}`).join('') +
      (d.commitBox ? `<div class="commit-box"><span class="field">${esc(d.commitBox)}</span><span class="cbtn">Commit to ${esc(d.branch)}</span></div>` : '')
      : '<p class="empty">No local changes</p>';
  } else {
    body = `<ol class="history">${d.history.slice(0, 5).map(h => `<li class="${cls(h.new && 'new', h.bad && 'bad')}">${esc(h.t)}${h.by ? `<small>${esc(h.by)}</small>` : ''}</li>`).join('')}${d.history.length > 5 ? `<li class="earlier">and ${d.history.length - 5} earlier</li>` : ''}</ol>`;
  }
  return `<div class="app">${bar}${tabs}<div class="app-body">${body}</div></div>`;
}

function webPane(w) {
  if (w.view === 'none') {
    return `<div class="browser"><div class="url">github.com</div><div class="page empty-page"><p><b>Not online yet.</b></p><p>${esc(w.note || 'This project only exists on Mia’s computer.')}</p></div></div>`;
  }
  if (w.view === 'repo') {
    return `<div class="${cls('browser', w.new && 'new')}"><div class="url">github.com/mia/wage-study</div><div class="page">` +
      `<div class="repo-head"><b>mia / wage-study</b><span class="pill">Private</span></div>` +
      `<div class="repo-meta"><span class="branch-chip">${esc(w.branch)}</span><span>${w.commits} commits</span></div>` +
      `<div class="latest">Latest: ${esc(w.latest)}</div>` +
      `<div class="files">${w.files.map(x => `<span class="file">${esc(x.n)}</span>`).join('')}</div>` +
      (w.preview ? `<div class="doc"><div class="doc-name">${esc(w.preview.name)}</div>${codeLines(w.preview.lines)}</div>` : '') +
      (w.note ? `<p class="web-note">${esc(w.note)}</p>` : '') + `</div></div>`;
  }
  const p = w.pr;
  const statusCls = { Open: 'open', Merged: 'merged', 'Changes requested': 'changes' }[p.status];
  return `<div class="${cls('browser', w.new && 'new')}"><div class="url">github.com/mia/wage-study/pull/${p.n}</div><div class="page">` +
    `<div class="pr-title"><b>${esc(p.title)}</b> <span class="muted">#${p.n}</span></div>` +
    `<div class="pr-meta"><span class="${cls('status', statusCls, p.statusNew && 'flash')}">${esc(p.status)}</span><span>${esc(p.by)} wants to merge <code>${esc(p.head)}</code> into <code>${esc(p.base)}</code></span></div>` +
    (p.ref ? `<div class="latest">${esc(p.ref)}</div>` : '') +
    `<div class="tabs"><span>Conversation</span><span class="on">Files changed ${p.files.length}</span></div>` +
    p.files.map(f => `<div class="${cls('pr-file', f.warn && 'warn')}"><div class="doc-name">${esc(f.name)}</div>${codeLines(f.lines.map(l => (f.warn && l.k ? { ...l, k: l.k } : l)))}</div>`).join('') +
    (p.comments || []).map(c => `<div class="${cls('comment', c.kind)}"><b>${esc(c.by)}:</b> ${esc(c.t)}</div>`).join('') + `</div></div>`;
}

function pane(kind, data, active) {
  const p = PLACE[kind];
  const inner = kind === 'folder' ? folderPane(data) : kind === 'desktop' ? desktopPane(data) : webPane(data);
  const tag = kind === 'folder' && data.branch ? `<span class="branch-chip">${esc(data.branch)}</span>` : '';
  const note = kind === 'folder' && data.note ? `<span class="flag">${esc(data.note)}</span>` : '';
  return `<figure class="${cls('pane', 'pane-' + kind, active && 'active')}" aria-label="${p.name}${active ? ' (this step happens here)' : ''}">` +
    `<figcaption class="pane-head">${icon(p.icon, 22)}<span>${p.name}</span>${tag}${note}${active ? '<span class="here">This step</span>' : ''}</figcaption>${inner}</figure>`;
}

// ---- Page ----------------------------------------------------------------
function stepSection(s, i, n) {
  const stages = (s.stages || []).map(([action, ...states], index) =>
    `<div class="stage"><h4>${index + 1}. ${action}</h4><p>${fmt(s.do[index])}</p><div class="state-row">${states.map((state, j) =>
      `<div class="place-${['folder','desktop','web'][j]}"><strong>${PLACE[['folder','desktop','web'][j]].name}</strong>${esc(state)}</div>`).join('')}</div></div>`).join('');
  const who = s.who === 'Mia' ? '' : `<span class="who">${icon(s.who === 'Sam' ? 'people' : 'ai', 20)}${esc(s.who)} does this</span>`;
  return `<section class="step" id="step-${i + 1}" data-step="${i + 1}" aria-labelledby="step-${i + 1}-title">
<div class="step-text">
  <header class="step-head"><div><p class="kicker">${icon(s.icon, 19)} Step ${String(i + 1).padStart(2,'0')} / ${n}</p><h3 id="step-${i + 1}-title">${esc(s.title)}</h3></div></header>
  ${who}
  <p class="story">${fmt(s.story)}</p>
  ${stages || `<div class="do"><p class="do-label">${icon(PLACE[s.active].icon, 20)} ${s.who === 'Mia' ? 'Do this' : 'Watch Sam'} · ${s.locations || PLACE[s.active].name}</p><ol>${s.do.map(d => `<li>${fmt(d)}</li>`).join('')}</ol></div>`}
  <p class="why"><b>What changed:</b> ${fmt(s.why)}</p>
  ${s.watch ? `<p class="watch">${icon('warning', 20)} <span><b>Watch out:</b> ${fmt(s.watch)}</span></p>` : ''}
  ${i === 4 ? '<p class="bridge">You can stop here. <a href="#step-14">Preview Mia’s AI review</a> or continue with Sam below.</p>' : ''}
</div>
<div class="board" data-order="folder desktop web">${['folder', 'desktop', 'web'].map(k => pane(k, s[k], k === s.active)).join('')}</div>
${i === 13 ? '<p><a href="#step-5">Return to step 5</a> · <a href="lessons/07-work-with-ai.html#review-a-research-claim">Review a paper sentence in Lesson 7</a></p>' : ''}
<p class="done-row"><button type="button" class="done-btn" data-done="${i + 1}" aria-pressed="false">Mark step ${i + 1} done</button>${i + 1 < n ? `<a class="next-link" href="#step-${i + 2}">Next: ${esc(story.steps[i + 1].title)} →</a>` : '<a class="next-link" href="#recap">See the whole story on one table →</a>'}</p>
</section>`;
}

// [one-line recap, question, options, index of the answer, why]
const ACT_CHECKS = [
  ['A commit records on your computer; a push shares it.', 'Mia committed but did not push. What can Sam read?', ['The new line', 'The older online version', 'Nothing at all'], 1, 'GitHub.com changes only after a push.'],
  ['Pull before you start; propose on a branch; merge after review.', 'Sam edited the online copy. What updates Mia’s folder?', ['Opening GitHub Desktop', 'Fetch, then Pull', 'Push'], 1, 'Fetch checks, Pull brings the change into the folder.'],
  ['Read every change an assistant makes before you accept it.', 'The AI added the file you asked for and also edited a number. What now?', ['Merge, the file is there', 'Ask for the number to be restored before merging', 'Delete the repository'], 1, 'A correct file does not excuse an unrequested change.'],
  ['Revert shared mistakes so the record stays honest.', 'A shared commit is wrong. Which is safest?', ['Revert it and push', 'Force push', 'Discard changes'], 0, 'Revert adds a new commit and keeps the history.'],
];

function page(favicon) {
  const css = pageStyles();
  const js = fs.readFileSync(path.join(__dirname, 'guide.js'), 'utf8');
  const n = story.steps.length;
  let body = '';
  for (const act of story.acts) {
    const steps = story.steps.map((s, i) => [s, i]).filter(([s]) => s.act === act.id);
    body += `<section class="act" id="${act.id}"><h2>${esc(act.title)}</h2><p>${esc(act.blurb)}</p></section>\n`;
    body += steps.map(([s, i]) => stepSection(s, i, n)).join('\n');
    const c = ACT_CHECKS[story.acts.indexOf(act)];
    body += `<p class="oneline"><b>In one line</b>${esc(c[0])}</p>\n<div class="box check" data-answer="${c[3]}"><div class="lbl">Quick check</div><fieldset><legend>${esc(c[1])}</legend>${c[2].map((o, i) => `<label><input type="radio" name="check-${act.id}" value="${i}"> ${esc(o)}</label>`).join('')}</fieldset><p class="say" role="status"></p><details><summary>Show answer</summary><p>${esc(c[4])}</p></details></div>\n`;
  }
  const navSteps = story.acts.map((act, a) => `<details class="unit" open><summary><span class="n">${String(a + 1).padStart(2, '0')}</span>${esc(act.title.replace(/^Part \d: /, ''))}</summary><ul class="lessons">${story.steps.map((s, i) => [s, i]).filter(([s]) => s.act === act.id).map(([s, i]) => `<li><a href="#step-${i + 1}" data-nav="step-${i + 1}"><span class="n">${i + 1}</span>${esc(s.title)}</a></li>`).join('')}</ul></details>`).join('');

  const recap = story.steps.map((s, i) => `<tr><td>${icon(s.icon, 26)}</td><td><a href="#step-${i + 1}">${i + 1}. ${esc(s.title)}</a></td><td>${icon(PLACE[s.active].icon, 18)} ${PLACE[s.active].name}</td><td>${fmt(s.do[s.do.length - 1])}</td></tr>`).join('');

  const goals = ['Say what is in your folder, in Desktop and on GitHub.com', 'Save, commit and push a change', 'Catch an unwanted edit and undo a shared one'];
  const header = layout.header({ up: '', crumbs: [['Overview']], kicker: 'Illustrated guide · Beginner', title: 'GitHub for Research',
    lede: 'Your coauthor sees a different draft. How do you find out which changes were saved and shared?', facts: `<span><b>${n}</b> steps</span><span>Level: <b>Introductory</b></span><span>Stop after any step</span>` });
  const content = `<div class="frame"><div>
${header}
<section class="intro">
  <div class="opening"><div><h2>Where did the wage result go?</h2>
  <p>Mia added a line to her research notes. Switch to GitHub.com to see what her coauthor Sam can read.</p>
  <p class="start"><a class="button" id="startBtn" href="#step-1">Follow a file through three places</a><a class="button continue" id="continueBtn" href="#step-1" hidden></a></p>
  <p class="entries"><a href="learn.html">Start learning</a><a href="learn.html#quick">Quick start</a><a href="topics.html">Browse topics</a><a href="help.html#want">Cheat sheet</a></p>
  <p class="muted">A fictional study. No account or installation needed.</p></div>
  <div class="sample"><section class="versions" id="compare" aria-label="Compare two versions of the research note">
    <header>${icon('place-folder',18)} wage-study / <strong>notes.md</strong></header>
    <fieldset><legend>Which copy are you reading?</legend>
      <input type="radio" id="mia" name="copy" checked><label for="mia">Mia’s computer</label>
      <input type="radio" id="sam" name="copy"><label for="sam">GitHub.com</label>
      <section class="draft local">${codeLines(story.steps[4].folder.doc.lines)}<footer>Mia saved the wage result on her computer.</footer></section>
      <section class="draft shared">${codeLines(story.steps[4].folder.doc.lines.slice(0,2))}<footer>Sam sees two lines. Mia still needs to push her change.</footer></section>
    </fieldset>
  </section></div></div>
  <p class="quick-fixes"><b>Stuck?</b> <a href="help.html#old-version">My coauthor sees the old version</a> · <a href="help.html#changes-missing">I can’t see my changes</a> · <a href="help.html#pushed-mistake">Undo something I shared</a> · <a href="lessons/07-work-with-ai.html">Check an AI edit</a></p>
  ${layout.objectives(goals, [['Practise →', 'course.html', 'Practice simulator'], ['Go deeper →', 'learn.html', 'Learning paths']])}
  <details class="before jumpto"><summary id="goals">Jump to what you need</summary><div class="goals">${extras.goals.map(g => `<a class="goal" href="${g.href || '#step-' + g.step}">${icon(g.icon, 36)}<span><b>${esc(g.title)}</b>${esc(g.hint)}</span></a>`).join('')}</div></details>
  <h2 id="start">One file, three places</h2>
  <p>Follow <code>notes.md</code> through steps 1–5. You can then <a href="#step-14">review an AI edit</a> or continue with Sam. The <a href="course.html">practice simulator</a> lets you try the buttons without changing your files.</p>
  <div class="places">
    ${['folder', 'desktop', 'web'].map(k => `<div class="place place-${k}">${icon(PLACE[k].icon, 40)}<div><b>${PLACE[k].name}</b><span>${{ folder: 'The files on Mia’s computer. She edits them with her usual editor.', desktop: 'The app reads that same folder and shows edits and saved versions.', web: 'The online copy, where people review and accept changes.' }[k]}</span></div></div>`).join('')}
  </div>
  <p class="how">In every step, the place where you act is <b>highlighted</b>, and anything that just changed is <mark>marked like this</mark>. Lines that were added show <span class="ln add inline">+ in green</span>, removed lines <span class="ln del inline">− in red</span>.</p>
  <div class="cast">${story.cast.map(c => `<div>${icon(c.icon, 32)}<p><b>${esc(c.name)}</b> ${esc(c.role)}</p></div>`).join('')}</div>
  <details class="before"><summary>${icon('install', 24)} Try it yourself (optional) · Desktop and online sharing</summary>
    <p>Use a fresh practice folder and fictional text. Desktop reads that folder directly. Online actions require internet access and an account. To practise without either, open the <a href="course.html#lesson-3">simulator</a>.</p><ol><li>Create a free account at <a href="https://github.com/signup">github.com/signup</a>.</li>
    <li>Download <a href="https://desktop.github.com/">GitHub Desktop</a> for Mac or Windows, install it, and open it.</li>
    <li>Click <b class="ui">Sign in to GitHub.com</b> on the welcome screen. (Later: <b class="ui">GitHub Desktop → Settings… → Accounts</b> on Mac, <b class="ui">File → Options… → Accounts</b> on Windows.)</li></ol>
    <p>You never need to type commands. Everything is buttons.</p></details>
</section>

<div id="story">
${body}
</div>

<section class="recap" id="recap">
  <h2>The whole story on one table</h2>
  <p>Come back to this whenever you forget which button to press.</p>
  <div class="table-wrap"><table><thead><tr><th></th><th>Step</th><th>Where</th><th>Key click</th></tr></thead><tbody>${recap}</tbody></table></div>
</section>

<section class="rules" id="rules">
  <h2>Four things people mix up</h2>
  <div class="rule-grid">
    <div>${icon('commit', 32)}<p><b>Commit is not push.</b> Commit saves on your computer (step 3). Push puts it online (step 5).</p></div>
    <div>${icon('fetch', 32)}<p><b>Fetch is not pull.</b> Fetch only checks for news. Pull brings it into your folder (step 7).</p></div>
    <div>${icon('pull-request', 32)}<p><b>A pull request is not a merge.</b> It’s a proposal (step 10). Merging accepts it (step 11).</p></div>
    <div>${icon('ai', 32)}<p><b>"Done" is not proof.</b> Read the AI’s changes yourself (step 14).</p></div>
  </div>
</section>

<section class="help" id="help">
  <h2>If something looks wrong</h2>
  <div class="table-wrap"><table><thead><tr><th>What you see</th><th>Usually means</th><th>Do this</th></tr></thead><tbody>
    ${['changes-missing', 'online-old', 'folder-old'].map(id => extras.symptoms.find(r => r.id === id)).map(r => `<tr><td>${esc(r.see)}</td><td>${esc(r.means)}</td><td>${fmt(r.do)}</td></tr>`).join('')}
  </tbody></table></div>
  <p><a href="help.html#wrong">All problems and fixes</a>. Never click <b class="ui">Discard changes</b>, delete branches, or "force push" just to make a message go away.</p>
</section>

<section class="further" id="research-review">
  <h2>From a paper to a safer edit</h2>
  <p>A clearer sentence can still overstate the evidence, for example when “associated with” becomes “causes”. <a href="lessons/07-work-with-ai.html#review-a-research-claim">Compare an original and a revised sentence</a> · <a href="#step-14">Return to Mia’s review</a></p>
</section>

<section class="further" id="more">
  <h2>Go Deeper</h2>
  <p>Lessons 1–4 cover personal work, 5–6 branches and coauthors, 7–11 AI review, recovery and advanced tasks.</p>
  <div class="further-grid">
    <a href="learn.html">${icon('book', 36)}<span><b>Detailed lessons</b>Eleven lessons in four paths</span></a>
    <a href="course.html">${icon('practice', 36)}<span><b>Practice simulator</b>Click through a safe, pretend GitHub Desktop</span></a>
    <a href="lessons/ai-prompts.html">${icon('ai-chat', 36)}<span><b>AI instructions to copy</b>Safe ways to ask an AI assistant for help</span></a>
    <a href="help.html#words">${icon('list', 36)}<span><b>Dictionary</b>Every GitHub word in plain English</span></a>
  </div>
</section>

<footer class="foot">
  <p>Mia, Sam and the wage numbers are made up. For exact button names, see the <a href="https://docs.github.com/en/desktop">official GitHub Desktop documentation</a>. The screens on this page are simplified drawings, not screenshots.</p>
  <p>This page doesn’t connect to your GitHub account. <a href="${REPO}">Source on GitHub</a>.</p>
</footer>
</div></div>`;
  return layout.page({
    current: 'overview', favicon, mainClass: 'guide-main', bodyAttrs: ' id="top"', styles: css, before: `${sprite()}\n<a class="skip" href="#story">Skip to the story</a>`,
    title: 'GitHub for Research: follow one project from start to finish',
    meta: `<meta name="description" content="Learn GitHub by following one small project from start to finish. Every step shows your folder, GitHub Desktop and GitHub.com side by side. No coding, no terminal.">
<meta property="og:title" content="GitHub for Research">
<meta property="og:description" content="No coding, no terminal: learn GitHub Desktop by following one small project. Pick what you need, or start at step 1.">`,
    barTools: '<button class="tbtn" type="button" id="jumpLabel" data-open-outline aria-controls="outline" aria-expanded="false">All steps</button>',
    outline: `<div class="prog" id="progress" hidden><span id="progressText"></span><div class="track"><i id="progressFill"></i></div></div>${navSteps}<p class="prog"><a href="course.html">Practice simulator</a> · <a href="learn.html">All lessons</a></p>`,
    main: content,
    scripts: `<script type="application/json" id="glossary">${JSON.stringify(extras.glossary).replace(/</g, '\\u003c')}</script>\n<script>${js}</script>`,
  });
}

// Old page styles first, then the template components, so the template wins.
function pageStyles() {
  const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
  const components = read('pages.css').split('\n').filter(l => /^\s*(\.(box|check|outlined|steps|answer|m-slider|m |m\b|card|stops|cases|range|widget|say|acts)|@media \(max-width: 1099px\) \{ \.content)/.test(l)).join('\n');
  return [read('guide.css'), read('research.css'), components, read('guide-template.css')].join('\n');
}

function build() {
  const a = assets.build();
  // Every page is self-contained and uses the same layout.
  const favicon = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#205d9e" stroke-width="2" stroke-linecap="round">${drawings.branch}</svg>`).toString('base64');
  const pages = require('./build-pages.cjs').build({ icon, sprite, fmt, favicon });
  const source = fs.readFileSync(path.join(__dirname, 'simulator.html'), 'utf8')
    .replace('[[TERMS]]', () => JSON.stringify(extras.words).replace(/</g, '\\u003c'))
    .replace(/\[icon:([a-z-]+)\]/g, (_, key) => {
      if (!glyphPath(key)) throw new Error('Unknown symbol ' + key);
      return `<svg aria-hidden="true" class="pen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">${glyphPath(key)}</svg>`;
    });
  fs.writeFileSync(path.join(root, 'course.html'), require('./build-sim.cjs').page({ source, styles: pageStyles(), favicon }));
  fs.writeFileSync(path.join(root, 'index.html'), page(favicon).replace(/^ +$/gm, ''));
  fs.writeFileSync(path.join(root, 'help.html'), require('./build-help.cjs').page({ esc, fmt, icon, sprite, extras, index: pages.index, favicon, styles: pageStyles(), layout, widgets, RUN }));
  const kb = Math.round(fs.statSync(path.join(root, 'index.html')).size / 1024);
  console.log(`Built index.html (${kb} KB) and help.html: ${story.steps.length} story steps; ${pages.lessons} lesson pages, ${pages.items} catalog entries; ${a.icons} icons and ${a.routes} route pictures for the lessons.`);
}

module.exports = { story, extras };
if (require.main === module) build();
