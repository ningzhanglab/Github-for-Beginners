# Lesson 10: Keep things out of a project

GitHub for Research · [Go Deeper](README.md) / 10 of 11 · [Help](cheat-sheet.md)

> **You'll learn:** to keep generated, large and sensitive files out of history, and what to do when a secret got in anyway.
> **Time:** 15 minutes. **You need:** [Lesson 3](03-your-first-project.md).

History keeps what you commit. Deciding before you commit is far easier than removing it later.

## Before you commit

### <img src="../assets/icons/list.svg" width="36" height="36" alt=""> Decide what belongs

<img src="../assets/icons/place-folder.svg" width="20" height="20" alt=""> **In your project folder**

**Do this:** sort your files with this table.

| Usually commit | Usually keep out |
|---|---|
| Text you write: notes, paper source, code | Files a program can recreate: compiled PDFs, temporary files |
| A data dictionary and a description of where data came from | Restricted, licensed or identifiable data |
| Small files you may share | Large files. GitHub refuses files over 100 MB |
| Settings others need to repeat your work | Passwords, access keys, tokens |

**You'll see:** a short list of names to ignore.

### <img src="../assets/icons/lock.svg" width="36" height="36" alt=""> Ignore a file

<img src="../assets/icons/place-desktop.svg" width="20" height="20" alt=""> **In GitHub Desktop**

**Do this:** in **Changes**, right-click the file and choose **Ignore file (add to .gitignore)**. To edit the whole list, open **Repository → Repository settings → Ignored files**. Commit the change to `.gitignore`.

**You'll see:** the ignored file stays in your folder and leaves the Changes list.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** Ignoring only works for files you have not committed yet. It does not remove anything from history, and it is not a lock: anyone with your folder can still read the file.

## If a secret or private data got in

### <img src="../assets/icons/warning.svg" width="36" height="36" alt=""> Act on the secret first

<img src="../assets/icons/place-web.svg" width="20" height="20" alt=""> **On GitHub.com and the service that issued it**

**Do this:**

1. **Password, key or token:** cancel it and make a new one at the service it belongs to. Treat it as read, even if it was online for a minute.
2. **Personal or restricted data:** stop sharing, and tell the project owner and your institution's data contact now. They may have legal duties and deadlines.
3. Do not push again until you have a plan. If it has not been pushed, use **Undo** and ignore the file.
4. If it has been pushed, follow GitHub's guide to [removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) with someone who can rewrite history. This is not a beginner task.

**You'll see:** the old password or key no longer works.

> <img src="../assets/icons/warning.svg" width="20" height="20" alt=""> **Watch out:** **Revert** adds a new commit and leaves the old one readable. Deleting the file, or making the project private, does not take back copies other people already have.

## Check yourself

<details><summary>You ignored a data file that you committed last week. Is it safe now?</summary>

No. The committed version is still in history. Ignoring affects only files that were never committed.
</details>

---

**Next:** [Lesson 11: Trace a result and share a package](11-trace-and-share.md) · [Previous: Lesson 9](09-resolve-a-conflict.md) · [All lessons](README.md)
