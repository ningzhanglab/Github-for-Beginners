// Puts tools/simulator.html (its own styles, lessons and script) inside the shared Econ 101 layout.
const layout = require('./shell.cjs');

function page({ source, styles, favicon }) {
  const css = source.slice(source.indexOf('<style>') + 7, source.indexOf('</style>'));
  const body = source.slice(source.indexOf('<body>') + 6, source.indexOf('<script>'));
  const script = source.slice(source.indexOf('<script>'), source.lastIndexOf('</script>') + 9);
  const noscript = /<noscript>[\s\S]*?<\/noscript>/.exec(body)[0];
  const nav = /<nav id="lessonNav"[^>]*>([\s\S]*?)<\/nav>/.exec(body)[1];
  const bottom = /<div class="side-bottom">([\s\S]*?)<\/div>\s*<\/aside>/.exec(body)[1];
  const label = /<strong id="progressLabel">([^<]*)<\/strong>/.exec(bottom)[1];
  const main = body.slice(body.indexOf('<main'), body.lastIndexOf('</main>')).replace(/^<main[^>]*>/, '');
  const rest = body.slice(body.lastIndexOf('</main>') + 7).replace(/^\s*<\/div>/, '');
  const outline = `<div class="prog"><span id="progressLabel">${label}</span><div class="track"><i id="progressBar" style="display:block"></i></div></div>
<details class="unit" open><summary><span class="n">01</span>Practice</summary><nav id="lessonNav" class="lessons" aria-label="Lessons">${nav}</nav></details>
<p class="prog"><a href="index.html">The full guide</a> · <a href="https://docs.github.com/en/desktop" target="_blank" rel="noopener">Official Desktop help ↗</a></p>`;
  return layout.page({
    current: 'practice', favicon, styles: css + '\n' + styles, before: `${noscript}\n<a class="skip" href="#main">Skip to lesson</a>`,
    title: 'GitHub for Research — Interactive Beginner Course',
    meta: '<meta name="description" content="An interactive, no-terminal GitHub Desktop course for absolute beginners. Practice creating a repository, editing, committing, publishing, and reviewing AI changes.">',
    outline, main: `<div class="shell"><div class="content" id="main">${main}</div></div>${rest}`, scripts: script,
  });
}

module.exports = { page };
