# GitHub for Research

Keep a version of your research notes, compare revisions and decide which edits to share.

## [Follow a file through three places](https://ningzhanglab.github.io/Github-for-Beginners/)

Read the illustrated story without an account or installation. For an offline copy, open [index.html](index.html), choose **Download raw file** and open the downloaded file in a browser.

**Three drafts of your paper. Which one did your coauthor get?** Mia’s fictional wage study gives a clue.

| On her computer · `notes.md` | On GitHub.com |
|---|---|
| Unemployment fell from 5.0% to 4.5%. | Unemployment fell from 5.0% to 4.5%. |
| Wages rose from $25 to $26 (+4%). | This line is missing. |

Mia recorded the second line in **History** on her computer. She still has to send that version online with **Push origin**.

## Getting Started

Read steps 1–5. Stop after step 3 for a local version, or watch how publishing works. Jump to step 14 to catch an AI edit. The drawings never change your files.

## Go Deeper

[Choose a learning path](https://ningzhanglab.github.io/Github-for-Beginners/learn.html): quick start, beginner, intermediate or advanced, across [eleven lessons](lessons/README.md). Look up one idea in [Topics](https://ningzhanglab.github.io/Github-for-Beginners/topics.html), or start from [small example files](https://ningzhanglab.github.io/Github-for-Beginners/examples.html). [Practise in the simulator](https://ningzhanglab.github.io/Github-for-Beginners/course.html) first if you like. Download [course.html](course.html) separately and open lesson 3. Real uploads and collaboration need internet access, an account and permission to share. Use fictional material.

| Part | What happens | Steps |
|---|---|---|
| <img src="assets/icons/commit.svg" width="28" height="28" alt=""> **1. On your own** | Mia creates a project, writes a note, saves checkpoints, and puts it online | 1–5 |
| <img src="assets/icons/people.svg" width="28" height="28" alt=""> **2. With a coauthor** | Sam fixes a line online; Mia pulls it, tries a table on a branch, and Sam reviews and merges it | 6–12 |
| <img src="assets/icons/ai.svg" width="28" height="28" alt=""> **3. With an AI assistant** | An AI adds a data dictionary but also changes a number; Mia catches it before accepting | 13–15 |
| <img src="assets/icons/revert.svg" width="28" height="28" alt=""> **4. When something goes wrong** | Mia safely undoes a mistake she already shared | 16 |

**Every step shows all three places side by side**, so you can see what changed where:

| <img src="assets/icons/place-folder.svg" width="28" height="28" alt=""> Your folder | <img src="assets/icons/place-desktop.svg" width="28" height="28" alt=""> GitHub Desktop | <img src="assets/icons/place-web.svg" width="28" height="28" alt=""> GitHub.com |
|---|---|---|
| The files on your computer, which you edit as usual | The app that shows changes, saves checkpoints and syncs | The online copy, where people review and accept changes |

## Resources

[Search quick answers](https://ningzhanglab.github.io/Github-for-Beginners/help.html) or download [help.html](help.html) separately for searchable, printable answers. On GitHub you can also read the [cheat sheet](lessons/cheat-sheet.md), [dictionary](lessons/dictionary.md), [AI instructions](lessons/ai-prompts.md) and [optional labs](lessons/practice.md).

- **A real example**: this repository's [Issue #3](https://github.com/ningzhanglab/Github-for-Beginners/issues/3) and [Pull Request #4](https://github.com/ningzhanglab/Github-for-Beginners/pull/4/files) show a reviewed change to a fictional [economics project](examples/economics/README.md).

## License

Copyright (c) 2026 Ning Zhang. Everything in this repository is licensed under the [MIT License](LICENSE). You may use, copy, modify, and share it for any purpose, including commercially, as long as you keep the copyright notice and license text with the files.

## For maintainers

| File or folder | What it is |
|---|---|
| [`index.html`](index.html) | **The guide page.** Generated; don't edit it by hand |
| [`tools/story.cjs`](tools/story.cjs) | **The story**: every step's words and what each place shows. Edit this to change the guide |
| [`tools/extras.cjs`](tools/extras.cjs) | The “jump to what you need” cards, pop-up word definitions, and everything on the help page |
| [`help.html`](help.html) | **The help page.** Generated; searchable quick answers, “I want to…” lookup and a dictionary |
| [`learn.html`](learn.html), [`topics.html`](topics.html), [`examples.html`](examples.html), `lessons/*.html` | Generated pages for learning paths, topics, example files and lessons |
| [`tools/topics.cjs`](tools/topics.cjs), [`tools/catalog.cjs`](tools/catalog.cjs) | Topic text; page list, permanent IDs and learning paths |
| [`econ101.catalog.json`](econ101.catalog.json) | Generated list of pages for search and for the Econ101 site |
| [`tools/guide.css`](tools/guide.css), [`tools/guide.js`](tools/guide.js) | The page's look and its small script |
| [`lessons/`](lessons/README.md) | The detailed lessons, written in Markdown and built into HTML |
| [`course.html`](course.html) | The practice simulator |
| [`assets/`](assets/) | Icons, route pictures and illustrations |
| [`examples/`](examples/README.md) | The fictional example projects |
| `01_Start_Here/` … `05_Help/` | Old pages, kept only so old links still work |
| [`AGENTS.md`](AGENTS.md) | Rules for AI assistants that edit this repository |
| [`LICENSE`](LICENSE) | The MIT License |

How to publish and update the guide: [INTERACTIVE_COURSE_SETUP.md](INTERACTIVE_COURSE_SETUP.md).

*This guide teaches GitHub Desktop, not Git commands. Mia, Sam and the numbers are made up, and the screens are simplified drawings; see the [official GitHub Desktop documentation](https://docs.github.com/en/desktop) for exact labels.*
