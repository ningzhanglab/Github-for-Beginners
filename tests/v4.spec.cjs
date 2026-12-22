// Course structure, search, links and layouts for the lesson, topic, reference and example pages.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');

(async () => {
  const root = path.join(__dirname, '..');
  const read = p => fs.readFileSync(path.join(root, p), 'utf8');
  const catalog = JSON.parse(read('econ101.catalog.json'));
  const pages = ['index.html', 'help.html', 'course.html', 'learn.html', 'topics.html', 'examples.html',
    ...fs.readdirSync(path.join(root, 'lessons')).filter(f => f.endsWith('.html')).map(f => 'lessons/' + f)];

  // ---- Catalog --------------------------------------------------------------
  const ids = new Set(), routes = new Set();
  const idsIn = file => [...read(file).replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  for (const item of catalog.items) {
    assert(/^github\.[a-z0-9]+(-[a-z0-9]+)*$/.test(item.id), 'Bad ID ' + item.id);
    assert(!ids.has(item.id), 'Duplicate ID ' + item.id); ids.add(item.id);
    assert(!routes.has(item.path), 'Duplicate route ' + item.path); routes.add(item.path);
    assert(item.title && item.summary, item.id + ' needs a title and summary');
    const [file, anchor] = item.path.split('#');
    assert(fs.existsSync(path.join(root, file)), item.id + ' points at missing ' + file);
    if (anchor) assert.equal(idsIn(file).filter(x => x === anchor).length, 1, item.id + ' needs one anchor ' + item.path);
  }
  for (const item of catalog.items) for (const r of item.requires) assert(ids.has(r), item.id + ' requires unknown ' + r);
  for (const name of ['quick', 'beginner', 'intermediate', 'advanced']) {
    const list = catalog.paths[name];
    assert(list.length && new Set(list).size === list.length && list.every(x => ids.has(x)), 'Bad path ' + name);
  }

  // ---- Every internal link and anchor in every page ---------------------------
  const broken = [];
  for (const page of pages) {
    const html = read(page).replace(/<script[\s\S]*?<\/script>/g, '');
    assert.equal(new Set(idsIn(page)).size, idsIn(page).length, 'Duplicate HTML id in ' + page);
    for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const url = m[1];
      if (/^(https?:|mailto:|data:)/.test(url)) continue;
      const [file, anchor] = url.split('#');
      const target = file ? path.join(path.dirname(page), file) : page;
      if (!fs.existsSync(path.join(root, target))) broken.push(page + ' -> ' + url);
      else if (anchor && target.endsWith('.html') && !/^q=/.test(anchor) && !(target.endsWith('course.html') && /^lesson-[1-6]$/.test(anchor)) /* handled by script */ && !idsIn(target).includes(decodeURIComponent(anchor))) broken.push(page + ' -> ' + url);
    }
  }
  assert.deepEqual(broken, [], 'Broken links:\n' + broken.join('\n'));
  // Anchors that older bookmarks and the hub rely on.
  for (let i = 1; i <= 16; i++) assert(idsIn('index.html').includes('step-' + i));
  for (const id of ['more', 'goals', 'recap', 'rules', 'help', 'research-review', 'start']) assert(idsIn('index.html').includes(id), 'Lost index.html#' + id);
  for (const id of ['wrong', 'want', 'words', 'mixups', 'answers']) assert(idsIn('help.html').includes(id), 'Lost help.html#' + id);
  assert(idsIn('lessons/07-work-with-ai.html').includes('review-a-research-claim'));

  // ---- Example packs -----------------------------------------------------------
  const lines = p => read(p).split('\n');
  const changed = (a, b) => lines(a).filter((l, i) => l !== lines(b)[i]).length;
  assert.equal(changed('examples/one-file-edit/start/results.md', 'examples/one-file-edit/expected/results.md'), 1);
  assert.equal(read('examples/one-file-edit/start/data.csv'), read('examples/one-file-edit/expected/data.csv'));
  assert.equal(changed('examples/ai-overreach/start/notes.md', 'examples/ai-overreach/proposed/notes.md'), 1);
  assert.equal(read('examples/ai-overreach/start/notes.md'), read('examples/ai-overreach/expected/notes.md'));
  assert.equal(read('examples/undo-shared-wording/start/summary.md'), read('examples/undo-shared-wording/expected/summary.md'));
  assert.notEqual(read('examples/undo-shared-wording/start/summary.md'), read('examples/undo-shared-wording/mistake/summary.md'));

  // ---- Browser ---------------------------------------------------------------
  const out = path.join(root, 'artifacts');
  fs.mkdirSync(out, { recursive: true });
  // Serve under a sub-folder, as the hub and GitHub Pages do.
  const types = { '.html': 'text/html', '.svg': 'image/svg+xml', '.md': 'text/plain', '.csv': 'text/csv', '.json': 'application/json' };
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(req.url.split('?')[0]).replace(/^\/some\/prefix\//, '') || 'index.html';
    const file = path.join(root, rel);
    if (!req.url.startsWith('/some/prefix/') || !file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': (types[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${server.address().port}/some/prefix/`;
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const errors = [], external = [], missing = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { if (!/^(http:\/\/127\.0\.0\.1|file:|data:)/.test(r.url())) external.push(r.url()); });
    page.on('response', r => { if (r.status() >= 400 && !r.url().endsWith('favicon.ico')) missing.push(r.url()); });

    for (const width of [320, 390, 768, 1024, 1150, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const p of pages) {
        await page.goto(base + p);
        const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        assert(extra <= 1, `${p} scrolls sideways by ${extra}px at ${width}`);
        if (width === 390 || width === 1440) await page.screenshot({ path: path.join(out, 'v4-' + p.replace(/[\/.]/g, '-') + '-' + width + '.png') });
      }
    }

    // Search: real questions reach the right page first, and nothing leaves the browser.
    await page.setViewportSize({ width: 1024, height: 900 });
    await page.goto(base + 'help.html');
    const expected = {
      'can’t see changes': 'help.html#changes-missing',
      "can't see my changes": 'help.html#changes-missing',
      'coauthor sees old version': 'help.html#old-version',
      'undo pushed commit': 'help.html#pushed-mistake',
      'merge conflict': /resolve-a-conflict|#conflict|#conflicted/,
      '<<<<<<<': /resolve-a-conflict|#conflict|#conflicted/,
      'fetch vs pull': 'topics.html#fetch-vs-pull',
      'commit vs push': 'topics.html#commit-vs-push',
      'bring my changes': /switch|#stash|choose-where/,
      '.gitignore': /#ignore|keep-things-out/,
      'pushed a password': /act-on-the-secret-first|#secrets/,
      'Revert changes in commit': /#pushed-mistake|#undo-revert|fix-mistakes/,
    };
    for (const [query, want] of Object.entries(expected)) {
      await page.fill('#q', query);
      const top = await page.locator('#best li a').evaluateAll(a => a.slice(0, 3).map(x => x.getAttribute('href')));
      const ok = u => (typeof want === 'string' ? u === want : want.test(u));
      assert(top.length && ok(top[0]), `Search "${query}" gave ${top.join(', ')}`);
    }
    await page.fill('#q', '<img src=x onerror=alert(1)>');
    assert.equal(await page.locator('#best img').count(), 0, 'Query text is never turned into markup');
    await page.fill('#q', 'qqqq-nothing');
    assert(await page.locator('#none').isVisible());
    await page.click('#clear');
    assert.equal(await page.inputValue('#q'), '');
    assert(await page.locator('#old-version').isVisible());
    await page.goto(base + 'help.html#q=fetch%20vs%20pull');
    await page.reload();
    assert.equal(await page.inputValue('#q'), 'fetch vs pull');

    // Keyboard: the skip link is first; a topic answer opens without a mouse.
    await page.goto(base + 'topics.html');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.className), 'skip');
    await page.locator('#commit-vs-push summary').focus();
    await page.keyboard.press('Enter');
    assert(await page.locator('#commit-vs-push details p').isVisible());

    // Copy buttons work, or say how to copy by hand.
    await page.goto(base + 'lessons/ai-prompts.html');
    await page.locator('.copy').first().click();
    await page.waitForFunction(() => /Copied|Selected/.test(document.querySelector('.copy').textContent));

    // Lesson layout: interactive blocks tell the truth, the outline opens, ticks stay in the browser.
    await page.goto(base + 'lessons/04-save-and-sync.html');
    const places = page.locator('[data-widget=places]');
    const press = a => places.locator(`[data-a=${a}]`).click();
    const has = async (k, text) => (await places.locator(`[data-p=${k}]`).innerText()).includes(text);
    await press('save'); await press('commit');
    assert(await has('history', 'Your line 1') && !(await has('online', 'Your line 1')), 'A commit must not appear online');
    await press('coauthor'); await press('push');
    assert(!(await has('online', 'Your line 1')), 'Push must be rejected while the online copy is ahead');
    await press('fetch');
    assert(!(await has('folder', 'Coauthor')), 'Fetch must not change the folder');
    await press('pull'); await press('push');
    for (const k of ['folder', 'history', 'online']) assert(await has(k, 'Your line 1') && await has(k, 'Coauthor line 1'), k + ' is out of step');
    await page.click('#done');
    await page.reload();
    assert.equal(await page.getAttribute('#done', 'aria-pressed'), 'true');
    assert((await page.locator('#count-done').textContent()).startsWith('1 of 11'));
    await page.click('#done');

    await page.goto(base + 'lessons/07-work-with-ai.html');
    await page.click('[data-widget=spot] [data-ok=no]');
    assert((await page.locator('[data-widget=spot] .say').innerText()).startsWith('Found it'));
    await page.goto(base + 'lessons/09-resolve-a-conflict.html');
    await page.click('[data-widget=conflict] [data-a=both]');
    assert(!/<<<<<<<|=======|>>>>>>>/.test(await page.locator('[data-widget=conflict] code').innerText()));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + 'lessons/08-fix-mistakes.html');
    await page.locator('[data-widget=recover] input').fill('2');
    assert((await page.locator('[data-widget=recover] li:visible').innerText()).includes('Revert'));
    await page.click('[data-open-outline]');
    await page.locator('#outline').waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    await page.locator('#outline').waitFor({ state: 'hidden' });
    await page.setViewportSize({ width: 1024, height: 900 });

    // Simulator: after publishing, a second commit stays local until it is pushed.
    await page.goto(base + 'course.html#lesson-3');
    await page.click('#createRepo'); await page.click('#fillExample'); await page.click('#saveEdit'); await page.click('#reviewDone');
    await page.click('#commitNow'); await page.click('#publishNow'); await page.click('#roundTwo');
    await page.click('#commitAgain');
    assert((await page.locator('#localCopy').innerText()).includes('Second note'));
    assert(!(await page.locator('#onlineCopy').innerText()).includes('Second note'), 'Online copy must be old before push');
    await page.screenshot({ path: path.join(out, 'v4-simulator-before-push.png') });
    await page.click('#pushNow');
    assert((await page.locator('#onlineCopy').innerText()).includes('Second note'));

    // Printing: the cheat sheet fits on two A4 pages.
    await page.goto(base + 'help.html');
    await page.evaluate(() => { window.print = () => {}; });
    await page.click('#print-sheet');
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.evaluate(() => [...document.body.children].filter(e => getComputedStyle(e).display !== 'none').map(e => e.id).join()), 'sheet', 'Only the cheat sheet is printed');
    assert.equal(await page.locator('#sheet tbody tr').count(), require('../tools/extras.cjs').wants.length);
    const pdf = await page.pdf({ format: 'A4', margin: { top: '12mm', bottom: '12mm', left: '12mm', right: '12mm' } });
    fs.writeFileSync(path.join(out, 'cheat-sheet.pdf'), pdf);
    const sheets = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    assert(sheets >= 1 && sheets <= 2, 'Cheat sheet prints on ' + sheets + ' pages');

    await page.emulateMedia({ media: 'screen' });

    // A dark system preference must leave text readable.
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(base + 'learn.html');
    assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(251, 251, 250)');
    await page.emulateMedia({ colorScheme: 'light' });

    // Without scripts, and as downloaded files.
    const plain = await browser.newPage({ javaScriptEnabled: false });
    for (const p of pages) {
      await plain.goto('file://' + path.join(root, p));
      assert((await plain.locator('body').innerText()).length > 200, p + ' is blank without scripts');
    }
    await plain.goto('file://' + path.join(root, 'help.html'));
    assert(await plain.locator('#old-version').isVisible());
    await plain.close();

    assert.deepEqual(errors, [], 'Browser errors: ' + errors.join(', '));
    assert.deepEqual(missing, [], 'Missing files: ' + missing.join(', '));
    assert.deepEqual(external, [], 'External requests: ' + external.join(', '));
    console.log(`PASS: ${catalog.items.length} catalog entries; ${pages.length} pages at 6 widths under a sub-folder, without scripts and from files; search queries, links, examples, simulator, keyboard and print`);
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
