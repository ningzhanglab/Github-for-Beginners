// Small interactive blocks for lesson and topic pages. Each is drawn complete in HTML,
// so it reads without scripts; the script adds the buttons' behaviour. Nothing is uploaded.
const places = () => `<div class="box widget" data-widget="places">
<div class="lbl">Try it: where is the new line?</div>
<p>Press the buttons in any order and watch which copy changes. This is a simulation.</p>
<div class="places">
  <div><b>Your folder</b><ul data-p="folder"><li>Draft title</li></ul></div>
  <div><b>History in Desktop</b><ul data-p="history"><li>Draft title</li></ul></div>
  <div><b>GitHub.com</b><ul data-p="online"><li>Draft title</li></ul></div>
</div>
<p class="acts"><button type="button" data-a="save">Save a line</button><button type="button" data-a="commit">Commit</button><button type="button" data-a="push">Push</button><button type="button" data-a="coauthor">Coauthor edits online</button><button type="button" data-a="fetch">Fetch</button><button type="button" data-a="pull">Pull</button><button type="button" data-a="reset">Start again</button></p>
<p class="say" role="status">All three places match.</p>
</div>`;

const RECOVER = [
  ['Only in my file', 'Copy what you want to keep, then Changes → right-click → Discard changes.', 'The edit leaves your folder.'],
  ['Committed, not pushed', 'Click Undo at the bottom of the Changes tab.', 'Your edits come back so you can fix them.'],
  ['Pushed or merged', 'History → right-click → Revert changes in commit, then Push origin.', 'A new commit cancels the old one. Both stay visible.'],
  ['A secret is in it', 'Cancel the password or key first, then tell the project owner.', 'A revert leaves the old commit readable.'],
];
const recover = () => `<div class="box widget" data-widget="recover">
<div class="lbl">Try it: how far has the mistake travelled?</div>
<label class="range">Move the slider<input type="range" min="0" max="3" step="1" value="0" aria-valuetext="${RECOVER[0][0]}"></label>
<div class="stops" aria-hidden="true">${RECOVER.map(r => `<span>${r[0]}</span>`).join('')}</div>
<ol class="cases">${RECOVER.map((r, i) => `<li data-i="${i}"><b>${r[0]}.</b> ${r[1]} <em>${r[2]}</em></li>`).join('')}</ol>
</div>`;

const spot = () => `<div class="box widget" data-widget="spot">
<div class="lbl">Try it: find the change you did not ask for</div>
<p>You asked: “Add the units to the unemployment line.” Choose the changed line that goes further.</p>
<div class="diff">
  <button type="button" data-ok="yes"><span>− Unemployment: 5.0 to 4.5</span><span>+ Unemployment (%): 5.0 to 4.5</span></button>
  <button type="button" data-ok="no"><span>− Training is associated with higher wages.</span><span>+ Training raises wages.</span></button>
  <button type="button" data-ok="same"><span>&nbsp; Sample: two fictional counties.</span></button>
</div>
<p class="say" role="status"></p>
<details><summary>Show the answer</summary><p>The second line. It turns an association into a causal claim, which nobody asked for.</p></details>
</div>`;

const conflict = () => `<div class="box widget" data-widget="conflict">
<div class="lbl">Try it: choose what the file should say</div>
<pre data-p="file" tabindex="0"><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
Unemployment fell from 5.0% to 4.5% in 2025.
=======
Unemployment fell 0.5 percentage points (5.0% to 4.5%).
&gt;&gt;&gt;&gt;&gt;&gt;&gt; clearer-units</code></pre>
<p class="acts"><button type="button" data-a="main">Keep main</button><button type="button" data-a="branch">Keep clearer-units</button><button type="button" data-a="both">Combine both</button><button type="button" data-a="reset">Start again</button></p>
<p class="say" role="status">Five lines: two versions and three markers.</p>
</div>`;

const RUN = `(function () {
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  all("[data-widget=places]").forEach(function (box) {
    var s;
    function reset() { s = { folder: ["Draft title"], history: ["Draft title"], online: ["Draft title"], seen: false, n: 0, m: 0 }; }
    function has(list, x) { return list.indexOf(x) !== -1; }
    function missing(a, b) { return a.filter(function (x) { return !has(b, x); }); }
    function draw(say) {
      ["folder", "history", "online"].forEach(function (k) {
        var ul = box.querySelector("[data-p=" + k + "]"); ul.textContent = "";
        s[k].forEach(function (x) { var li = document.createElement("li"); li.textContent = x; ul.appendChild(li); });
      });
      box.querySelector(".say").textContent = say;
    }
    var act = {
      save: function () { s.n++; s.folder.push("Your line " + s.n); return "Saved. Only your folder changed. Desktop now lists it in Changes."; },
      commit: function () { var add = missing(s.folder, s.history); if (!add.length) return "Nothing to commit. Save a line first."; s.history = s.history.concat(add); return "Committed. History has it, GitHub.com does not."; },
      push: function () {
        if (missing(s.online, s.history).length) return "Push is rejected: the online copy has a commit you don't have. Fetch, then pull.";
        var add = missing(s.history, s.online); if (!add.length) return "Nothing to push. Commit first."; s.online = s.online.concat(add); return "Pushed. Your coauthor can read it now.";
      },
      coauthor: function () { s.m++; s.online.push("Coauthor line " + s.m); s.seen = false; return "Your coauthor changed the online copy. Your folder has not changed."; },
      fetch: function () { s.seen = true; return missing(s.online, s.history).length ? "Fetch found something new. Your files are still unchanged." : "Fetch found nothing new."; },
      pull: function () {
        var add = missing(s.online, s.history); if (!add.length) return "Nothing to pull.";
        if (!s.seen) return "Fetch first, so you know what is coming.";
        s.history = s.history.concat(add); s.folder = s.folder.concat(add); return "Pulled. The coauthor's line is now in your folder and History.";
      },
      reset: function () { reset(); return "All three places match."; }
    };
    reset();
    all("[data-a]", box).forEach(function (b) { b.addEventListener("click", function () { draw(act[b.getAttribute("data-a")]()); }); });
  });
  all("[data-widget=recover]").forEach(function (box) {
    var range = box.querySelector("input"), items = all("li[data-i]", box), stops = all(".stops span", box);
    function show() {
      items.forEach(function (li, i) { li.hidden = i !== +range.value; });
      stops.forEach(function (x, i) { x.classList.toggle("on", i === +range.value); });
      range.setAttribute("aria-valuetext", stops[+range.value].textContent);
    }
    range.addEventListener("input", show); show();
  });
  all("[data-widget=spot]").forEach(function (box) {
    var say = { yes: "That one only adds the unit, which you asked for. Look again.", no: "Found it. “Associated with” became “raises”: a causal claim nobody asked for.", same: "This line did not change." };
    all("[data-ok]", box).forEach(function (b) {
      b.addEventListener("click", function () {
        all("[data-ok]", box).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        box.querySelector(".say").textContent = say[b.getAttribute("data-ok")];
      });
    });
  });
  all("[data-widget=conflict]").forEach(function (box) {
    var code = box.querySelector("code"), start = code.textContent;
    var pick = {
      main: ["Unemployment fell from 5.0% to 4.5% in 2025.", "No markers left, but the percentage-point wording is gone."],
      branch: ["Unemployment fell 0.5 percentage points (5.0% to 4.5%).", "No markers left, but the year is gone."],
      both: ["In 2025, unemployment fell 0.5 percentage points (5.0% to 4.5%).", "One sentence keeps the year and the unit. Save, then click Continue merge."],
      reset: [start, "Five lines: two versions and three markers."]
    };
    all("[data-a]", box).forEach(function (b) { b.addEventListener("click", function () { var p = pick[b.getAttribute("data-a")]; code.textContent = p[0]; box.querySelector(".say").textContent = p[1]; }); });
  });
})();`;

module.exports = { widgets: { places, recover, spot, conflict }, RUN };
