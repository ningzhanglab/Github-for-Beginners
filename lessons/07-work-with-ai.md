# Lesson 7: Work with an AI assistant

GitHub for Research · [Go Deeper](README.md) / 7 of 11 · [Illustrated guide](https://ningzhanglab.github.io/Github-for-Beginners/#step-14) (offline guide step 14) · [Help](cheat-sheet.md)

> **You'll learn:** how to let an AI assistant help with your project while you stay in control of what's accepted.
> **Time:** 20 minutes. **You need:** [Lesson 5](05-branches-and-pull-requests.md) (branches and pull requests).

## The one idea

**The AI proposes; you review; you decide.** Treat an AI assistant like a new coauthor: give it a small, clear task, keep its work on a separate branch, and read every change before you accept it.

Mia’s story calls the file `dictionary.md`. This separate practice project uses `data_dictionary.md`. Check the exact path named in each task. Use only approved practice files. To check a reworded finding instead of a file list, [read the claim example](#review-a-research-claim).

## Which kind of assistant do you have?

![Where local and cloud AI assistants make their edits](../assets/illustrations/agent-local-cloud-econ.svg)

| | Your assistant… | Where its work appears | Follow |
|---|---|---|---|
| <img src="../assets/icons/ai-chat.svg" width="20" height="20" alt=""> | Can **only chat** | Nowhere, until you paste its text into a file yourself | Part C |
| <img src="../assets/icons/open-folder.svg" width="20" height="20" alt=""> | Edits files **on your computer** (for example, an AI-enabled editor) | GitHub Desktop **Changes** | Part A |
| <img src="../assets/icons/publish.svg" width="20" height="20" alt=""> | Works **on GitHub.com** and opens pull requests | A **pull request** on GitHub.com | Part B |

Not sure? Ask it: "Can you edit files in my project, and where?" If it can't show you a changed file or a pull request link, treat it as chat-only.

## Part A: An assistant that edits your folder

![Route picture: each numbered circle is one step, placed in the lane where it happens](../assets/routes/localai.svg)

*Local AI route. The dashed station is the step the AI does; every other step is you checking and accepting.*

### <img src="../assets/icons/branch.svg" width="36" height="36" alt=""> Step 1: Make a branch for the AI

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** pull the latest `main`, then **Current Branch → New branch**, for example `agent/data-dictionary`.

**You'll see:** the new name under Current Branch. This separates commits but does not restrict what a tool can access. Verify the folder and branch before allowing edits.

### <img src="../assets/icons/open-folder.svg" width="36" height="36" alt=""> Step 2: Point the AI at the exact folder and give a small task

<img src="../assets/icons/place-folder.svg" width="20" height="20" alt=""> **In your project folder**

**Do this:** use **Repository → Show in Finder / Show in Explorer** to find the folder, and open that same folder in your AI tool. Then give it a task with clear limits (see the instruction to copy, below).

**You'll see:** The folder name and selected branch match your request.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Ask the AI to tell you its folder and branch before it edits. If it names a different folder, stop: it's working on another copy.

### <img src="../assets/icons/ai.svg" width="36" height="36" alt=""> Step 3: The AI edits

<img src="../assets/icons/ai.svg" width="20" height="20" alt=""> **Done by the AI assistant**

**Do this:** let it work. Ask it **not** to commit or push, so you can review first.

**You'll see:** For an uncommitted local edit, Changes lists the affected paths.

### <img src="../assets/icons/changes.svg" width="36" height="36" alt=""> Step 4: Review every change

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** open **Changes** and click through every file.

**You'll see:** the actual file list. Stop if even one path falls outside your request.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Look for deleted files, renamed files, changed data, or numbers it invented. If the AI already committed, look in **History** instead.

### <img src="../assets/icons/check.svg" width="36" height="36" alt=""> Step 5: Check the result yourself

<img src="../assets/icons/place-folder.svg" width="20" height="20" alt=""> **In your project folder**

**Do this:** open the edited file and read it. Recheck any numbers and click any links.

**You'll see:** The saved document opens and its definitions match the original units.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** "Done" from an AI is a claim, not proof.

### <img src="../assets/icons/publish.svg" width="36" height="36" alt=""> Step 6: Commit, publish, and accept through a pull request

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** **Commit to agent/data-dictionary**, **Publish branch**, then **Preview Pull Request → Create pull request**. Read **Files changed** once more, merge, and pull `main` (as in [Lesson 5](05-branches-and-pull-requests.md)).

**You'll see:** After merging and pulling, the reviewed dictionary is on local main.

## Part B: An assistant that works on GitHub.com

![Route picture: each numbered circle is one step, placed in the lane where it happens](../assets/routes/cloudai.svg)

*Cloud AI route. Almost everything happens on GitHub.com; your folder only changes when you pull at the end.*

Some assistants connect to GitHub and open pull requests by themselves. What's available depends on the product, your plan and the project's permissions.

### <img src="../assets/icons/issue.svg" width="36" height="36" alt=""> Step 1: Write a clear Issue

<img src="../assets/icons/place-web.svg" width="20" height="20" alt=""> **On GitHub.com**

**Do this:** **Issues → New issue**. Describe one goal, which files it may change, what it must not change (for example the data file and `main`), and how you'll check the result.

**You'll see:** The Issue has a number and states the permitted files.

### <img src="../assets/icons/ai.svg" width="36" height="36" alt=""> Step 2: The AI opens a pull request

<img src="../assets/icons/ai.svg" width="20" height="20" alt=""> **Done by the AI assistant**

**Do this:** assign the Issue to the AI if your service supports that, or ask your connected assistant to work on a new branch and open a **draft pull request**.

**You'll see:** If successful, the assistant gives a link to a proposal on the intended project.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Never ask an AI to merge its own work or to change `main` directly.

### <img src="../assets/icons/review.svg" width="36" height="36" alt=""> Step 3: Check the pull request really exists

<img src="../assets/icons/place-web.svg" width="20" height="20" alt=""> **On GitHub.com**

**Do this:** open **Pull requests**, find it, and read **Files changed** for every file.

**You'll see:** The base branch, proposed branch and every affected file are visible.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** If there is no link, check the project’s Pull requests list and branch before assuming a proposal exists.

### <img src="../assets/icons/branch.svg" width="36" height="36" alt=""> Step 4: Look at it on your computer (optional)

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** in Desktop, **Current Branch → Pull Requests**, pick the AI's pull request, and open the files in your editor.

**You'll see:** Desktop shows the proposal branch. Opening it locally does not merge it.

### <img src="../assets/icons/merge.svg" width="36" height="36" alt=""> Step 5: Ask for fixes, or merge

<img src="../assets/icons/place-web.svg" width="20" height="20" alt=""> **On GitHub.com**

**Do this:** comment with exact file names and what to change. When it's right, **Merge pull request**.

**You'll see:** A requested revision stays open. A successful merge is marked Merged.

### <img src="../assets/icons/pull.svg" width="36" height="36" alt=""> Step 6: Update your folder

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** **Current Branch → main**, **Fetch origin**, **Pull origin**. Check that local main now includes the accepted work.

**You'll see:** The accepted version appears in History on main.

## Part C: A chat-only assistant

### <img src="../assets/icons/ai-chat.svg" width="36" height="36" alt=""> Paste, review, commit

<img src="../assets/icons/place-folder.svg" width="20" height="20" alt=""> **In your project folder**

**Do this:** ask for the text, paste it into your file, save, then review it in Desktop's **Changes** and commit it yourself, exactly as in [Lesson 4](04-save-and-sync.md).

**You'll see:** The pasted edit appears in Changes after saving and in History after committing.

## An instruction you can copy

> Please add a short data dictionary explaining my variables and their units. **Only edit `data_dictionary.md`. Do not change the CSV or `main`.** Work on the branch `agent/data-dictionary` if you can edit files. Tell me exactly which files you changed and what you checked. **Do not merge anything.** If you can't edit files, give me the text to paste myself.

More ready-made instructions: [AI prompt library](ai-prompts.md).

## Before you merge an AI's work

| | Check | Look at |
|---|---|---|
| <img src="../assets/icons/changes.svg" width="20" height="20" alt=""> | Only the files you allowed changed | Desktop **Changes**, or **Files changed** on the PR |
| <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> | Nothing important was deleted or renamed | The file list in the diff |
| <img src="../assets/icons/check.svg" width="20" height="20" alt=""> | The numbers and facts are right | Open the files and recheck them yourself |
| <img src="../assets/icons/lock.svg" width="20" height="20" alt=""> | No passwords or private data were added | The diff |
| <img src="../assets/icons/merge.svg" width="20" height="20" alt=""> | You, not the AI, click Merge | The pull request page |

## A real example

In this repository, [Issue #3](https://github.com/ningzhanglab/Github-for-Beginners/issues/3) asked for variable definitions and a check of two calculations in a made-up economics dataset. An AI assistant (ChatGPT, using authorized GitHub tools) opened [Pull Request #4](https://github.com/ningzhanglab/Github-for-Beginners/pull/4/files), which a human reviewed and merged. Notice in **Files changed** that four documentation files changed and the data file did not, and that the results describe 5.0% → 4.5% as **0.5 percentage points**, not 0.5%.

## Check an AI edit that looks right

### <img src="../assets/icons/review.svg" width="36" height="36" alt=""> Review against the source, not against the explanation

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** before reading the assistant's summary, write down which files and lines you expected to change. Then read the diff. For every changed number, open the source file it came from and recompute it.

| In the diff | Why it can pass unnoticed | Check |
|---|---|---|
| 4.5% became 4.6% inside a "tidied" table | The table looks cleaner | Compare with the data file |
| "not" disappeared from a sentence | The sentence reads better | Read old and new aloud |
| "associated with" became "causes" | It sounds more confident | What design would justify it? |

**You'll see:** each changed line is either expected, or something you can explain and accept, or something to send back.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Asking a second assistant is a useful extra read. It is not a check of the source.

The [AI overreach exercise](../examples.html#ai-overreach) has files to practise on.

## Review a research claim

### <img src="../assets/icons/review.svg" width="36" height="36" alt=""> Compare the evidence with the edit

<img src="../assets/icons/place-folder.svg" width="20" height="20" alt=""> **In your project folder**

**Do this:** read your original `.tex` sentence beside the proposed wording. Without a file or a real proposal, use this separate teaching example: a fictional one-paragraph report comparing income and life expectancy across countries.

| Version | Sentence |
|---|---|
| Original | Higher GDP per person is associated with longer life expectancy in this sample. |
| Suggested by AI (simulation) | Higher income causes people to live longer. |
| Reviewed | In this 2007 sample, countries with higher GDP per person tended to have longer life expectancy. |

**You'll see:** “causes” replaces an association, “people” switches from countries to individuals, and the sample limit disappears. The comparison treats each of 142 countries in 2007 equally. It cannot establish individual effects or causality.

### <img src="../assets/icons/check.svg" width="36" height="36" alt=""> Verify the accepted wording

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** for local edits read Changes, or select the commit in History. For a real remote proposal use Files changed on GitHub.com. Ask for the sample and association to be restored. Check the revised source, rebuild the document with whatever tool you write in and reopen the result beside the original figure.

**You'll see:** the sentence, caption and figure agree on the year and country comparison. Inspect PDFs visually. Complex notebooks and PDFs may not show a useful line comparison.

You can stop with this decision.

## Check yourself

<details><summary>The AI says "All done!" but Desktop shows no changes. What now?</summary>

Ask for evidence: which folder, which branch, which pull request link. A cloud assistant's work appears as a pull request on GitHub.com, not in your folder.
</details>

---

**Next:** [Lesson 8: Fix mistakes](08-fix-mistakes.md) · [Previous: Lesson 6](06-work-with-other-people.md) · [All lessons](README.md)
