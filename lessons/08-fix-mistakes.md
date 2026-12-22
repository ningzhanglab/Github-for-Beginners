# Lesson 8: Fix mistakes

GitHub for Research · [Go Deeper](README.md) / 8 of 11 · [Illustrated guide](https://ningzhanglab.github.io/Github-for-Beginners/#step-16) (offline guide step 16) · [Help](cheat-sheet.md)

> **You'll learn:** how to undo safely at each stage, and what to check when something looks missing.
> **Time:** 15 minutes. **Use it:** whenever something goes wrong.

**First rule:** don't panic-click **Discard**, delete branches, or follow advice to "force push". Find out where you are first.

![Route picture: each numbered circle is one step, placed in the lane where it happens](../assets/routes/fix.svg)

*The recovery route. Work down it and stop at the first step that matches your situation.*

## Which situation is yours?

| What happened | Go to | Is anything lost? |
|---|---|---|
| I don't know where my edit is | [Step 1](#-step-1-find-out-where-you-are) | No. Looking changes nothing |
| An edit I haven't committed is wrong | [Step 2](#-step-2-an-unwanted-edit-you-havent-committed) | The edit leaves your folder |
| I committed but haven't pushed | [Step 3](#-step-3-you-just-committed-but-havent-pushed) | No |
| It is already pushed or merged | [Step 4](#-step-4-the-mistake-is-already-pushed-or-merged) | No. History keeps both |
| Two edits clash | [Step 5](#-step-5-two-edits-clash-merge-conflict) | Depends on what you keep |
| A password or private data was committed | [Lesson 10](10-keep-things-out.md) | Act now; reverting is not enough |

## Steps

### <img src="../assets/icons/history.svg" width="36" height="36" alt=""> Step 1: Find out where you are

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** check **Current Repository**, **Current Branch**, the **Changes** tab and the **History** tab.

**You'll see:** saved but uncommitted edits in Changes and recorded versions in History. Check the same branch online to confirm upload and the proposal page to confirm a merge. An unsaved editor change may be invisible to Desktop.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Many "lost" files are just on another branch. Switch back before assuming anything was deleted.

### <img src="../assets/icons/warning.svg" width="36" height="36" alt=""> Step 2: An unwanted edit you haven't committed

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** in **Changes**, click the file and read what would be lost. Copy anything you want to keep. Then right-click the file and choose **Discard changes…**

**You'll see:** the file returns to its last checkpoint.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** The confirmation box says the changes can be restored from the Trash (Mac) or Recycle Bin (Windows). Don't rely on it: if you're unsure, copy the file somewhere safe first.

### <img src="../assets/icons/undo.svg" width="36" height="36" alt=""> Step 3: You just committed, but haven't pushed

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** right after committing, GitHub Desktop shows an **Undo** button at the bottom of the Changes tab. Click it.

**You'll see:** your edits are back in **Changes**, uncommitted, ready to fix.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Only undo checkpoints you haven't pushed.

### <img src="../assets/icons/revert.svg" width="36" height="36" alt=""> Step 4: The mistake is already pushed or merged

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** in **History**, right-click the commit and choose **Revert changes in commit** (**Revert Changes in Commit** on a Mac). This also works on a merge commit, where it takes back everything that merge brought in. Then click **Push origin**.

**You'll see:** a new checkpoint that cancels the old one. The history stays honest: everyone can see what happened and why.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Never force-push or delete shared branches to hide a mistake. A revert does not erase anything: for a leaked password or private data, follow [Lesson 10](10-keep-things-out.md).

### <img src="../assets/icons/conflict.svg" width="36" height="36" alt=""> Step 5: Two edits clash (merge conflict)

<img src="../assets/icons/place-folder.svg" width="20" height="20" alt=""> **In your project folder**

**Do this:** if Desktop lists conflicted files, click **Open in** *your editor*. You'll see both versions between marker lines like `<<<<<<<`, `=======` and `>>>>>>>`. Keep the right text, delete the marker lines, and save. Back in Desktop, click **Continue merge**. [Lesson 9](09-resolve-a-conflict.md) lets you practise this safely.

**You'll see:** the conflict list empties and the merge finishes.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Don't assume your version (or the AI's) should win. Ask the person who wrote the other version.

## "I can't see my changes"

| | What you see | Most likely reason | Do this |
|---|---|---|---|
| <img src="../assets/icons/push.svg" width="20" height="20" alt=""> | GitHub.com shows the old file | You committed but didn't push, or you're viewing another branch | **Push origin**; check the branch selector on the website |
| <img src="../assets/icons/pull.svg" width="20" height="20" alt=""> | Your folder shows the old file | Someone changed it online | **Fetch origin → Pull origin** on the right branch |
| <img src="../assets/icons/ai.svg" width="20" height="20" alt=""> | An AI says it finished, but nothing changed | It worked on GitHub.com, or on a different folder | Ask for the pull request link or the folder path |
| <img src="../assets/icons/branch.svg" width="20" height="20" alt=""> | Files "disappeared" after switching branches | That branch has a different version | Switch back with **Current Branch** |
| <img src="../assets/icons/clone.svg" width="20" height="20" alt=""> | Desktop doesn't know about your folder | It's a ZIP download, not a clone | **File → Clone repository…** once, then work there |

## "Push was rejected" or "permission denied"

- Check you're signed into the right account (Desktop settings → **Accounts**).
- You may not have write access. Ask the owner, or open a pull request instead.
- The online branch may have newer commits. Click **Fetch origin**, then **Pull origin**, then push again.
- A very large file can be refused. Keep big datasets outside the repository.

## Before you share anything

| | Check |
|---|---|
| <img src="../assets/icons/lock.svg" width="20" height="20" alt=""> | No passwords, keys, private data or student records |
| <img src="../assets/icons/changes.svg" width="20" height="20" alt=""> | No unexpected deletions or unrelated edits |
| <img src="../assets/icons/branch.svg" width="20" height="20" alt=""> | Right project, right branch |
| <img src="../assets/icons/review.svg" width="20" height="20" alt=""> | The full diff has been read |

## Check yourself

<details><summary>You pushed a wrong number to main yesterday. Undo or Revert?</summary>

**Revert.** Undo is only for the commit you just made and haven't pushed.
</details>

---

**Next:** [Lesson 9: Resolve a conflict](09-resolve-a-conflict.md) · [Previous: Lesson 7](07-work-with-ai.md) · [All lessons](README.md)

*More detail: GitHub's guide to [managing commits in Desktop](https://docs.github.com/en/desktop/managing-commits/options-for-managing-commits-in-github-desktop).*
