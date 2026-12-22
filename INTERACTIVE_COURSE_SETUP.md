# Publish and Update the Guide

*This page is for the repository's maintainer. Learners don't need any of it.*

The course has five entries: the guide ([`index.html`](index.html)), [learning paths](learn.html), [topics](topics.html), [reference](help.html) and [examples](examples.html). The guide is a single story (Mia's wage-study notes) followed through 16 steps, each showing her folder, GitHub Desktop and GitHub.com side by side. It is one self-contained file, so it also works when downloaded and opened offline. The optional practice simulator is [`course.html`](course.html).

## Turn on GitHub Pages (once)

1. Open this repository's [**Settings → Pages**](https://github.com/ningzhanglab/Github-for-Beginners/settings/pages).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select **Branch: `main`** and **Folder: `/ (root)`**, then click **Save**.
4. After a minute or two, use **Visit site** to check. The guide's address is https://ningzhanglab.github.io/Github-for-Beginners/

The address only works once Pages is on and publishing has succeeded. Old links to `workflows.html` forward to the matching step.

## Change the guide

The build generates every `.html` page except `workflows.html` and the old forwarding folders, plus `econ101.catalog.json`, `lessons/dictionary.md` and `lessons/cheat-sheet.md`. **Don't edit them by hand.** Edit the sources below, then rebuild.

| To change… | Edit |
|---|---|
| A step's words, or what a place shows in a step | [`tools/story.cjs`](tools/story.cjs) |
| The layout of every page (from the Econ101 lesson template) | [`tools/shell.cjs`](tools/shell.cjs), [`tools/shell.css`](tools/shell.css) |
| Content styles of the guide, reference and simulator | [`tools/research.css`](tools/research.css), [`tools/guide-template.css`](tools/guide-template.css) |
| Simulator content and behavior | [`tools/simulator.html`](tools/simulator.html) |
| Base guide styles | [`tools/guide.css`](tools/guide.css) |
| Lesson text | `lessons/*.md` |
| Topic entries | [`tools/topics.cjs`](tools/topics.cjs) |
| Page list, permanent IDs, learning paths, example descriptions | [`tools/catalog.cjs`](tools/catalog.cjs) |
| Lesson, topic, path and example page layout | [`tools/build-pages.cjs`](tools/build-pages.cjs), [`tools/pages.css`](tools/pages.css) |
| Search ranking | [`tools/search.js`](tools/search.js) |
| Objectives, margin notes and which section gets an interactive block | [`tools/asides.cjs`](tools/asides.cjs) |
| The interactive blocks | [`tools/widgets.js`](tools/widgets.js) |
| Contents highlighting and the phone step menu | [`tools/guide.js`](tools/guide.js) |
| The guide's intro, parts, checks and closing sections | [`tools/build-guide.cjs`](tools/build-guide.cjs) |
| Web icon overrides and favicon | [`tools/build-guide.cjs`](tools/build-guide.cjs) |
| Base glyphs and Markdown icons | [`tools/icons.cjs`](tools/icons.cjs) |
| The route pictures in the Markdown lessons | [`tools/routes.cjs`](tools/routes.cjs) |

Rebuilding needs [Node.js](https://nodejs.org/) and runs in a terminal, so it's a maintainer task (an AI coding assistant can also do it). Nothing needs installing:

```text
node tools/build-guide.cjs
```

Edit `tools/extras.cjs` for reference content and `tools/build-help.cjs` for the help layout. Keep the original four parts, 16 step IDs, local progress keys and fixed folder → Desktop → website order. Keep catalog IDs and published anchors.

The pages use a light design on every system; a dark-mode preference does not change them, so it matches the shared Econ101 reader. Check offline reading and the separate help and practice downloads.

Commit all rebuilt files with your change. The automatic checks on every pull request rebuild the page and fail if it doesn't match the sources, so a forgotten rebuild is caught before merging.

## Automatic checks

Pull requests that touch the guide run browser tests in `tests/`: the guide (`site.spec.cjs`), the simulator (`course.spec.cjs`) and the lessons, search, links, examples, layouts and printing (`v4.spec.cjs`). Use Ubuntu 24.04, Node 22, Playwright 1.56.1 and Chromium as pinned in the workflow. Run the three files with `node tests/<name>`. Screenshots are saved under `artifacts/` when the browser runs.

Official reference: [GitHub Pages: configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

*GitHub Pages sites are public. Don't put personal or confidential information in the repository.*

`tools/textbook.js` is the Econ101 site's reader. The standalone pages no longer embed it; the file is kept for the site.
