// Checks the generated pages without a browser: links, anchors, old addresses, private details and the page list.
//   node tests/pages.spec.cjs
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chapters, moved } = require('../tools/catalog.cjs');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const files = [...Object.values(chapters).flat().map(p => p[0]), ...Object.keys(moved)];
const ids = Object.fromEntries(files.map(f => [f, [...read(f).split('<script>')[0].matchAll(/\bid="([^"]+)"/g)].map(m => m[1])]));

const problems = [];
const reach = (from, link) => {
  const [file, anchor] = link.split('#');
  const to = file ? path.posix.normalize(path.posix.join(path.posix.dirname(from), file)) : from;
  if (!fs.existsSync(path.join(root, to))) problems.push(`${from}: no file ${link}`);
  else if (anchor && to !== 'course.html' && !(ids[to] || []).includes(anchor)) problems.push(`${from}: no place ${link}`);
};
for (const f of files) {
  if (new Set(ids[f]).size !== ids[f].length) problems.push(`${f}: an id is used twice`);
  for (const [, link] of read(f).matchAll(/href="([^"]+)"/g)) if (!/^(https?:|mailto:)/.test(link)) reach(f, link);
  if (f !== 'course.html' && /[㐀-鿿]| style="|<style/.test(read(f))) problems.push(`${f}: foreign text or its own style`);
  if (/\/Users\/(?!mia\/)/.test(read(f))) problems.push(`${f}: a private path`);
}
// Every address that was published before still leads somewhere.
for (const old of JSON.parse(read('tests/old-addresses.json'))) reach('index.html', old);
for (const item of JSON.parse(read('econ101.catalog.json')).items) reach('index.html', item.path);
assert.deepEqual(problems, []);
console.log(`PASS: ${files.length} pages, their links, and every old address`);
