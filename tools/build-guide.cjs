// Builds every web page from pages/. Run from the repository root, nothing to install:
//   node tools/build-guide.cjs
// Edit pages/ (words), tools/catalog.cjs (order, search words, old addresses) or tools/simulator.html
// (the pretend GitHub Desktop). Never edit a generated page. econ101.py then puts the pages in the Econ101 template.
const fs = require('node:fs');
const path = require('node:path');
const catalog = require('./catalog.cjs');
const root = path.join(__dirname, '..');
const SITE = 'https://ningzhanglab.github.io/Github-for-Beginners/';
const write = (file, text) => fs.writeFileSync(path.join(root, file), text);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const head = title => `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${esc(title)} · GitHub for Research</title>\n`;

function page(file) {
  const source = fs.readFileSync(path.join(root, 'pages', file), 'utf8');
  const parts = /^<!-- title: (.+?) -->\n<p class="lede">([\s\S]+?)<\/p>\n([\s\S]+)$/.exec(source);
  if (!parts) throw new Error(`${file}: start with the title comment and the lede`);
  const [, title, lede, body] = parts;
  // data-econ-kit tells the template to keep the kit components in a section as they are.
  const sections = [...body.matchAll(/<section id="([^"]+)">\n<h2>(.*?)<\/h2>\n([\s\S]*?)<\/section>/g)]
    .map(([, id, name, inner]) => `<section id="${id}">\n<h2>${name}</h2>\n<div data-econ-kit>\n${inner}</div>\n</section>`);
  if (sections.length !== body.split('<section').length - 1) throw new Error(`${file}: every section needs an id and a heading`);
  return { title, html: `${head(title)}</head>\n<body>\n<main>\n<h1>${esc(title)}</h1>\n<p data-lede>${lede}</p>\n${sections.join('\n')}\n</main>\n</body>\n</html>\n` };
}

function build() {
  const files = Object.values(catalog.chapters).flat().map(p => p[0]);
  const sources = fs.readdirSync(path.join(root, 'pages'), { recursive: true }).map(f => f.split(path.sep).join('/')).filter(f => f.endsWith('.html'));
  for (const f of sources) if (!files.includes(f)) throw new Error(`pages/${f} is not in tools/catalog.cjs`);
  const titles = { 'course.html': 'Practice simulator' };
  for (const file of files) {
    if (file === 'course.html') continue;
    const { title, html } = page(file);
    titles[file] = title;
    write(file, html);
  }
  write('course.html', fs.readFileSync(path.join(root, 'tools', 'simulator.html'), 'utf8'));
  for (const [from, to] of Object.entries(catalog.moved)) {
    const link = path.posix.relative(path.posix.dirname(from), to);
    write(from, `${head('Moved')}<meta http-equiv="refresh" content="0; url=${link}">\n</head>\n<body>\n<p>This page has moved. <a href="${link}">${esc(titles[to])}</a></p>\n</body>\n</html>\n`);
  }
  write('econ101.catalog.json', JSON.stringify(catalog.build(titles), null, 1) + '\n');
  const names = { quick: 'Quick Start', beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', 'work-with-ai': 'Work with AI', examples: 'Examples', reference: 'Reference' };
  write('lessons/README.md', '# All pages\n\nRead these on the [course website](' + SITE + ').\n' + Object.entries(names).map(([key, name]) =>
    `\n## ${name}\n\n` + catalog.chapters[key].map(p => `- [${titles[p[0]]}](${SITE}${p[0]})`).join('\n') + '\n').join(''));
  // The old Markdown lessons keep their addresses and point to the page that replaced them.
  for (const f of fs.readdirSync(path.join(root, 'lessons')).filter(f => f.endsWith('.md') && f !== 'README.md')) {
    const old = 'lessons/' + f.replace(/\.md$/, '.html');
    const to = f === 'dictionary.md' ? 'topics.html' : catalog.moved[old] || old;
    if (!titles[to]) throw new Error(`lessons/${f} points nowhere`);
    write('lessons/' + f, `# This page has moved\n\nRead [${titles[to]}](${SITE}${to}) on the course website.\n\n[All pages](README.md)\n`);
  }
  console.log(`Built ${files.length} pages and ${Object.keys(catalog.moved).length} forwarding pages`);
}

module.exports = { build };
if (require.main === module) build();
