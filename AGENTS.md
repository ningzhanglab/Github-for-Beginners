# Instructions for AI Agents Working on This Teaching Repository

## Owner rule for every AI agent — preserve the approved template

**Fit content to the template. Only the project owner can authorize a change to the template, page design, structure or behavior.** This applies to every page, preview, standalone build and integrated build, including changes made indirectly through generators, importers, configuration, scripts or prompts. Pass this rule to any agent you delegate to.

- **What you can change.** Write, shorten, split or reorder teaching content within the existing content slots. Choose, repeat and combine components from the approved Econ101 library as the lesson needs. Use their documented options and limits in `SPEC.md`. Preserve existing teaching interactions, including simulations and charts, inside the lesson body.
- **What stays fixed.** Keep the approved page skeleton, element hierarchy, order and roles. Preserve the header, navigation, sidebar, progress bar, article and notes regions, section links, controls, Previous/Next and footer behavior. Do not add a new region, wrapper, menu, link row, widget or page layout. Keep typography, spacing, colors, icons, logo, favicon and responsive behavior unchanged. Do not introduce CSS, inline styles, script overrides or local template forks to work around these limits.
- **Content and structure are separate.** A request to change a directory, label, lesson order or destination authorizes only the requested content or data edits. For example, a plain group heading must stay plain text. Do not turn it into a link, button or accordion. Using approved tags and classes in a new arrangement can still violate the template.
- **Permission must be explicit and specific.** A request to improve usability, fix a problem, update content, merge or publish does not authorize a redesign. Neither a repeated issue nor a passing build grants permission. If the content still cannot fit, describe the limitation and the exact change needed. Leave that part unchanged until the owner explicitly approves it. Continue independent content work. Implement only the approved change in the central `ningzhanglab/econ101.net` template or renderer. Course repositories consume the official release.
- **Check the rendered result.** For page changes, compare affected pages with the approved template on desktop and mobile. Check structure, appearance and click behavior, including the mobile menu. Revert any unapproved design changes you introduced. Never weaken a check to accept a deviation. Report the checks run, anything unverified and the scope of any owner-approved exception.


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
- Pages live in `pages/`, written with components from the Econ101 library. Titles are short, so that they fit on one line in the contents list. Never type a number in front of a title or a section heading: the template numbers them. Each page answers one question: an opening paragraph with the answer, short parts with numbered steps and what the reader should see, then help if something looks different. Long explanations are folded.
- Generated files: every `.html` page outside `pages/` and `tools/` except `workflows.html`, `lessons/*.md` and `econ101.catalog.json`. Edit `pages/`, `tools/catalog.cjs` or `tools/simulator.html`, run `node tools/build-guide.cjs`, and never hand-edit generated files.
- One running example, Mia and Sam’s short paper on income and life expectancy, runs through all pages. Explain each idea on one page and link to it from the others.
- Catalog IDs in `tools/catalog.cjs` and published page anchors are permanent. Add new ones; don't rename or remove old ones without a forwarding link.
- Write each definition once, in `pages/topics.html`, and each look-up step in `pages/lessons/i-want-to.html` or `pages/help.html`.
- Never add accounts, tracking, analytics, progress ticks or network requests.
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

Read [Check what an AI changed](pages/lessons/07-work-with-ai.html) before proposing workflows.

## Course publishing

Use `econ101.catalog.json` for course paths, levels and page order. The shared renderer resolves sidebar placement. Keep the existing group structure unless the owner explicitly authorizes a change.

Run `python econ101.py` for the standalone template checks after a native build. Keep the archive in `design-system/` intact. Extract a temporary copy to read the library and `SPEC.md`. See [the standalone build](ECON101.md).
