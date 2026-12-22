# Lesson 11: Trace a result and share a package

GitHub for Research · [Go Deeper](README.md) / 11 of 11 · [Help](cheat-sheet.md)

> **You'll learn:** to mark the version you submitted, look at it again without disturbing current work, and share a clean copy.
> **Time:** 15 minutes. **You need:** [Lesson 4](04-save-and-sync.md).

## Find and mark a version

### <img src="../assets/icons/history.svg" width="36" height="36" alt=""> Step 1: Find the commit

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** open **History** and click commits until the diff shows the number or sentence you are tracing.

**You'll see:** who committed it, when, and which lines changed with it.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** The commit shows when a line changed in the project, not whether the number is correct or how it was calculated.

### <img src="../assets/icons/check.svg" width="36" height="36" alt=""> Step 2: Name the version with a tag

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** right-click the commit and choose **Create tag…**. Use a name without spaces, such as `submitted-2026-05`. Then **Push origin**.

**You'll see:** the tag beside that commit in History, and in the branch menu under **Tags** on GitHub.com.

### <img src="../assets/icons/branch.svg" width="36" height="36" alt=""> Step 3: Look at the old version safely

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** commit or set aside current edits. Right-click the commit and choose **Create branch from commit**, for example `check-submitted`. Open the files.

**You'll see:** your folder as it was then. Switch back to `main` to return.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Files that were never committed, such as ignored data, do not travel back in time.

## Share a package

### <img src="../assets/icons/publish.svg" width="36" height="36" alt=""> Check the package before sharing

<img src="../assets/icons/place-web.svg" width="20" height="20" alt=""> **On GitHub.com**

**Do this:** choose the tag, then **Code → Download ZIP**. Open the ZIP in a new folder and read it as a stranger would.

| The package should have | Question it answers |
|---|---|
| `README.md` | What is this and where do I start? |
| Data dictionary | What does each column mean, in which unit? |
| Source statement | Where did the data come from, and may it be shared? |
| Steps to repeat the result | What do I run or check, in what order? |
| Licence, if you choose one | What may others do with it? |

**You'll see:** only files you intend to share. History is not inside a ZIP, but it is visible to anyone who can see the project online.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Making a project public also publishes its history. Read [Lesson 10](10-keep-things-out.md) first.

## Command-line names, for reference only

You never need these. They help when a coauthor uses them.

| In GitHub Desktop | Command-line Git |
|---|---|
| Changes | `git status`, `git diff` |
| Commit | `git commit` |
| Push origin / Pull origin | `git push` / `git pull` |
| Current Branch | `git switch` |
| Revert changes in commit | `git revert` |

## Check yourself

<details><summary>Does a tag stop anyone from changing the project later?</summary>

No. Later commits are allowed. The tag keeps pointing at the version you marked.
</details>

---

**Next:** [Practise everything](practice.md) · [Previous: Lesson 10](10-keep-things-out.md) · [All lessons](README.md)
