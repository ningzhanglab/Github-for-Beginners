# Lesson 9: Resolve a conflict

GitHub for Research · [Go Deeper](README.md) / 9 of 11 · [Help](cheat-sheet.md)

> **You'll learn:** to make a conflict on purpose in a practice project, choose the right text and finish the merge.
> **Time:** 15 minutes. **You need:** GitHub Desktop and [Lesson 5](05-branches-and-pull-requests.md). No account or internet connection.

A **conflict** happens when two branches changed the same line and Desktop cannot know which one you mean. Nothing is broken. It is asking you to decide.

## Make the conflict

### <img src="../assets/icons/new-repo.svg" width="36" height="36" alt=""> Step 1: Start a fresh practice project

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** **File → New repository…**, name it `conflict-practice`, tick **Initialize this repository with a README**. In its folder, save a file `notes.md` with the one line below, then commit it to `main`.

```text
Unemployment fell from 5.0% to 4.5%.
```

**You'll see:** **History** lists your commit.

### <img src="../assets/icons/branch.svg" width="36" height="36" alt=""> Step 2: Change the line on a branch

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** **Current Branch → New branch**, name it `clearer-units`. Change the line to the one below, save and commit.

```text
Unemployment fell 0.5 percentage points (5.0% to 4.5%).
```

**You'll see:** the commit button named `clearer-units`.

### <img src="../assets/icons/edit.svg" width="36" height="36" alt=""> Step 3: Change the same line on main

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** switch to `main`. The file shows the first sentence again. Change it to the line below, save and commit.

```text
Unemployment fell from 5.0% to 4.5% in 2025.
```

**You'll see:** two branches, each with its own version of line 1.

### <img src="../assets/icons/merge.svg" width="36" height="36" alt=""> Step 4: Merge the branch into main

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** with `main` selected, open **Current Branch** and click **Choose a branch to merge into main** at the bottom. Pick `clearer-units`, then **Create a merge commit**.

**You'll see:** **Resolve conflicts before merging**, listing `notes.md`.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Not ready to decide? Click **Abort merge**. Both branches stay as they were.

## Resolve it

### <img src="../assets/icons/conflict.svg" width="36" height="36" alt=""> Step 5: Read the two versions

<img src="../assets/icons/place-folder.svg" width="20" height="20" alt=""> **In your project folder**

**Do this:** open `notes.md` in your editor.

```text
<<<<<<< HEAD
Unemployment fell from 5.0% to 4.5% in 2025.
=======
Unemployment fell 0.5 percentage points (5.0% to 4.5%).
>>>>>>> clearer-units
```

**You'll see:** the top part is the branch you are on; the bottom part is the branch coming in.

### <img src="../assets/icons/check.svg" width="36" height="36" alt=""> Step 6: Keep the right text

<img src="../assets/icons/place-folder.svg" width="20" height="20" alt=""> **In your project folder**

**Do this:** replace all five lines with one sentence that keeps both improvements, then save.

```text
In 2025, unemployment fell 0.5 percentage points (5.0% to 4.5%).
```

**You'll see:** no `<<<<<<<`, `=======` or `>>>>>>>` left in the file.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** On a shared project, ask the author of the other version before you drop their words.

### <img src="../assets/icons/commit.svg" width="36" height="36" alt=""> Step 7: Finish the merge

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** return to Desktop and click **Continue merge**.

**You'll see:** a merge commit in **History**, and your sentence in the file.

## Conflicts in shared work

A conflict can also appear when you **Pull**. The steps are the same: read both versions, decide, save, continue. A pull request may say it has conflicts on GitHub.com; bring `main` into your branch in Desktop, resolve there, and push. Files such as Word documents, PDFs and images have no line markers: Desktop asks you to choose one whole version, so open both first.

## Check yourself

<details><summary>You clicked Continue merge with a marker line still in the file. Is the merge fine?</summary>

No. Markers are ordinary text and would be committed. Remove them and commit the correction.
</details>

---

**Next:** [Lesson 10: Keep things out of a project](10-keep-things-out.md) · [Previous: Lesson 8](08-fix-mistakes.md) · [All lessons](README.md)
