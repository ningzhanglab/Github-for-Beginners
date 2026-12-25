# Change and Publish the Course

*This page is for the repository's maintainer. Learners don't need any of it.*

## Change a page

| To change… | Edit |
|---|---|
| The words on a page | The file with the same name in `pages/` |
| The order, search words, permanent IDs or old addresses | [`tools/catalog.cjs`](tools/catalog.cjs) |
| The practice simulator | [`tools/simulator.html`](tools/simulator.html) |
| The printed cheat sheet | [`tools/cheat-sheet.html`](tools/cheat-sheet.html), then `python3 tools/make-cheat-sheet.py <design-system folder>` |

A page starts with a title comment, then one opening paragraph, then sections. Each section has an `id` and a heading, and uses only components from the Econ101 library. Then rebuild. This needs [Node.js](https://nodejs.org/) and nothing else:

```text
node tools/build-guide.cjs
```

Commit the rebuilt files with your change. The checks on a pull request rebuild the pages and fail if they don't match.

## Check

- `node tests/pages.spec.cjs`: links, old addresses and the page list. Nothing to install.
- `node tests/course.spec.cjs`: the practice simulator. Needs Playwright.
- `python econ101.py --latest`: puts the pages in the Econ101 template and checks them. See [ECON101.md](ECON101.md).

## Publish

The published site is the template edition, built by the `Standalone Econ101` workflow after a merge to `main`. The generated `.html` files in this repository are its input and have no styles of their own.

*The website is public. Don't put personal or confidential information in the repository.*
