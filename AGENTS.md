# Instructions for AI Agents Working on This Teaching Repository

This repository teaches **GitHub Desktop graphical workflows** to complete beginners, including safe collaboration with AI agents.

## Scope and style

- Focus on **GitHub Desktop on macOS/Windows** and the GitHub website only where needed for Issues, PR reviews, comments, and merging.
- Do **not** introduce command-line Git, terminal commands, installation scripts, raw Git internals, or developer-only workflows as a beginner requirement.
- Define technical terms using plain language; make every tutorial usable without programming experience.
- Keep examples small, non-sensitive, and useful for documentation/research projects.
- Prefer accurate GUI menu labels and link to official GitHub Desktop documentation for up-to-date UI behavior.
- Do not fabricate screenshots, build/test results, live feature access, or supported agent capabilities.

## Edits and branch safety

- First inspect the existing structure and requested files.
- Work only within explicitly authorized files; do not reorganize the repository unasked.
- Never delete unrelated teaching material or overwrite existing content merely to "simplify."
- For normal agent tasks, use a dedicated feature branch and a PR; do not directly modify `main` unless the human explicitly instructs and the tooling permits.
- Do not force push, rewrite published history, change access rules, or merge a PR automatically.
- Preserve relative links. After edits, check internal links in any changed Markdown files.
- Lessons live in `lessons/*.md` and follow one pattern: each step is a `###` heading with an icon, a "where" line (folder, GitHub Desktop or GitHub.com), **Do this**, **You'll see**, and an optional **Watch out**. Keep new steps in that pattern.
- Generated files: `index.html`, `help.html`, `course.html`, `learn.html`, `topics.html`, `examples.html`, `lessons/*.html`, `econ101.catalog.json`, `lessons/dictionary.md`, `lessons/cheat-sheet.md`, `assets/icons/` and `assets/routes/`. Edit the sources in `tools/` (and the lesson Markdown), run `node tools/build-guide.cjs`, and never hand-edit generated files.
- The guide story stays one page (`index.html`) with one running example. Lessons, topics, reference and examples may be separate pages; they explain or look things up and don't start a second story.
- Catalog IDs in `tools/catalog.cjs` and published page anchors are permanent. Add new ones; don't rename or remove old ones without a forwarding link.
- Write each definition and button path once, in `tools/extras.cjs` or `tools/topics.cjs`.
- Progress ticks are saved only in the reader's own browser (`localStorage`). Never add accounts, tracking, analytics or network requests.
- The folders `01_Start_Here/` to `05_Help/` only forward old links. Don't add content there.
- Clearly report changed files, actual checks performed, limitations, and unresolved items.

## Content and privacy

- Never commit credentials, tokens, private research records, student/client data, or unauthorized copyrighted content.
- Distinguish local folder agent work from remote/cloud PR work.
- Cloud agent capabilities vary by product, plan, configuration, and repository permissions; avoid guarantees.
- A PR merge requires human review; "agent finished" alone is not approval.

## Recommended agent completion note

1. Files changed
2. What changed and why
3. Branch/PR/commit link if one exists
4. Checks performed: passed / failed / not run / not applicable
5. Remaining issues and assumptions

Read [Lesson 7: Work with an AI assistant](lessons/07-work-with-ai.md) before proposing workflows.

## Published design: template only (required)

These rules come from the owner and apply to every page this repository publishes.

1. **Use only the Econ101 template.** Do not publish a page design or layout that the template does not have. That covers layout, colors, type, spacing, navigation, sidebar, buttons, icons and footers. Add no page-level CSS, theme or style overrides.
2. **Small components may be used freely.** Choose and combine any component from the template's library, such as Think first, Common mistake, Definition, Warning, Data table, Quiz, Two versions or Three places. Change only what is inside a component, and keep to the limits in the template's `SPEC.md`.
3. **Use the template's logo.** The header logo and the browser tab icon come from the template. Do not add another logo or redraw it.
4. **Fit the content to the template.** If something does not fit, rewrite or split the content. If it still does not fit, stop and ask the owner.
5. **Keep teaching activities**, and present them with the template's components.
6. **Page order and sidebar groups come from `paths` in `econ101.catalog.json`.** Update it when you add or move a page.

`python econ101.py` checks every page against the template and stops when it finds an element, class or style that the template does not have. Do not weaken that check or edit the archive in `design-system/`. The template, its library and `SPEC.md` are in that archive; design changes are made only in [econ101.net](https://github.com/ningzhanglab/econ101.net). See [the standalone build](ECON101.md).
