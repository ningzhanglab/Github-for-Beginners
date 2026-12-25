const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

(async () => {
  const root = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'course.html'), 'utf8');
  const inline = html.match(/<script>([\s\S]*?)<\/script>/);
  assert(inline, 'Expected a standalone inline script');
  new vm.Script(inline[1]); // JavaScript syntax check.
  assert(!/<script[^>]+src=/.test(html), 'No external scripts allowed');
  for (const id of ['chapter-2', 'chapter-4']) assert(html.includes('id="' + id + '"'), 'Missing ' + id);
  const ids = [...html.split('<script>')[0].matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate static HTML id');
  const outDir = path.join(root, 'artifacts');
  fs.mkdirSync(outDir, { recursive: true });

  assert(html.includes('GitHub for Research'));
  console.log('Static simulator checks passed');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
  page.setDefaultTimeout(5000);
  await page.context().setOffline(true);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('file://' + path.join(root, 'course.html'));
  await page.locator('#chapter-2').waitFor({ state: 'visible' });
  await page.screenshot({ path: path.join(outDir, 'practice-desktop.png'), fullPage: true });

  // The simulator is safe, offers platform-specific guidance, and allows easy editing.
  await page.locator('#showSimHint').click();
  assert(await page.locator('#simHintText').isVisible());
  await page.locator('[data-platform="windows"]').click();
  assert.equal(await page.locator('[data-platform="windows"]').getAttribute('aria-pressed'), 'true');
  assert((await page.locator('#simHelp').innerText()).includes('File → New repository'));
  await page.locator('#repoName').fill('a');
  await page.locator('#createRepo').click();
  assert((await page.locator('#simError').innerText()).includes('Choose a name'));
  await page.locator('#repoName').fill('my-econ-notes');
  await page.locator('#createRepo').click();
  assert((await page.locator('#simHelp').innerText()).includes('Show in Explorer'));
  await page.locator('#fillExample').click();
  assert((await page.locator('#editorText').inputValue()).includes('I use GitHub'));
  await page.locator('#backToCreate').click();
  assert(await page.locator('#createRepo').isVisible());
  await page.locator('#createRepo').click();
  assert((await page.locator('#editorText').inputValue()).includes('I use GitHub'));
  await page.locator('#saveEdit').click();
  assert(await page.locator('.diff-line.plus').count() > 0);
  await page.locator('#reviewDone').click();
  await page.locator('#commitSummary').fill('Explain my research note');
  await page.locator('#commitNow').click();
  await page.locator('#makePrivate').check();
  await page.locator('#publishNow').click();
  assert(await page.getByText('You completed the practice!').isVisible());
  assert((await page.locator('#simBody').innerText()).includes('Push origin'));

  // Second round: a commit stays on this computer until the push.
  await page.locator('#roundTwo').click();
  await page.locator('#commitAgain').click();
  assert(!(await page.locator('#onlineCopy').innerText()).includes('Second note'));
  await page.locator('#pushNow').click();
  assert((await page.locator('#onlineCopy').innerText()).includes('Second note'));
  await page.locator('#afterSim').click();
  assert(page.url().endsWith('#chapter-4'));

  // A wrong answer gets an explanation, a right one moves on.
  await page.locator('#acceptNow').click();
  assert((await page.locator('#reviewError').innerText()).includes('Why did a number change'));
  await page.locator('#requestFix').click();
  await page.locator('#approveFix').click();
  assert((await page.locator('#agentReview').innerText()).includes('Accepted'));

  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 3);
  assert.equal(overflow, false, 'The page is too wide for a phone');
  await page.screenshot({ path: path.join(outDir, 'practice-mobile.png'), fullPage: true });
  await page.goto('file://' + path.join(root, 'course.html#lesson-3'));
  await page.locator('#chapter-2').waitFor({ state: 'visible' });
  assert.deepEqual(errors, [], 'Unexpected browser errors: ' + errors.join(', '));

  console.log('PASS: both exercises, platform hints, second round, right and wrong answers, and the phone layout');
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
