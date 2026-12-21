// The Topics page: one short answer per idea, then a link to the page that owns the full explanation.
// Text: **bold** marks a button or menu label; `code` marks a file or branch name. Links are relative to the site root.
const L = 'lessons/';
module.exports = [
  { group: 'Places', items: [
    { id: 'repository', title: 'Repository', quick: 'A project folder that remembers its history.', more: [L + '01-what-is-github.html', 'Lesson 1'] },
    { id: 'working-folder', title: 'Working folder', quick: 'The ordinary folder on your computer. You edit files there with your usual editor; Desktop reads the same folder.', more: [L + '03-your-first-project.html', 'Lesson 3'], aliases: ['project folder', 'where are my files', 'local path'] },
    { id: 'clone', title: 'Clone', quick: 'A connected copy of an online project. A ZIP download looks similar but cannot sync.', more: [L + '06-work-with-other-people.html', 'Lesson 6'], aliases: ['download a project', 'zip'] },
    { id: 'fork', title: 'Fork', quick: 'Your own online copy of someone else’s project, used to propose a change when you cannot write to theirs.', more: [L + '06-work-with-other-people.html#propose-a-change-from-your-own-copy-a-fork', 'Lesson 6'], aliases: ['no write access'] },
  ] },
  { group: 'Recording', items: [
    { id: 'changes-diff', title: 'Changes and diff', quick: '**Changes** lists saved edits that are not committed. The diff shows added lines with + and removed lines with −.', more: [L + '03-your-first-project.html', 'Lesson 3'] },
    { id: 'commit-vs-push', title: 'Commit vs. push', ref: 'commit-push', quick: '**Commit** records the changes you selected. **Push** sends your recorded commits to GitHub.com. After a commit in Desktop, your coauthor cannot see it until you push.',
      table: [['After you…', 'Your folder', 'History in Desktop', 'GitHub.com'], ['Save in your editor', 'new text', 'nothing new', 'old text'], ['Commit', 'new text', 'new entry', 'old text'], ['Push', 'new text', 'same entry', 'new text on that branch']],
      try: 'In a practice project that is already published, add one line and commit. Before you push, choose **Repository → View on GitHub**. Which version do you see?', answer: 'The old one. The commit exists only on your computer.',
      edge: 'An edit made on GitHub.com is committed online straight away. Your folder gets it when you pull.',
      more: [L + '04-save-and-sync.html', 'Lesson 4'], see: ['index.html#step-5', 'Story step 5'], aliases: ['difference between commit and push'], literals: ['Push origin', 'Commit to main'] },
    { id: 'history', title: 'History and tags', quick: '**History** lists commits. A tag gives one of them a lasting name, such as the version you submitted.', more: [L + '11-trace-and-share.html', 'Lesson 11'], aliases: ['old version', 'submitted version', 'create tag'] },
  ] },
  { group: 'Sharing', items: [
    { id: 'publish', title: 'Publish', quick: '**Publish repository** puts a new project online. **Publish branch** does the same for a new branch. After that you push.', more: [L + '03-your-first-project.html', 'Lesson 3'] },
    { id: 'fetch-vs-pull', title: 'Fetch vs. pull', ref: 'fetch-pull', quick: '**Fetch origin** checks GitHub.com for news and leaves your files alone. **Pull origin** brings the new commits into your folder.', more: [L + '04-save-and-sync.html#part-b-bring-other-peoples-changes-down', 'Lesson 4'], see: ['index.html#step-7', 'Story step 7'], aliases: ['difference between fetch and pull'], literals: ['Fetch origin', 'Pull origin'] },
  ] },
  { group: 'Proposing', items: [
    { id: 'branch', title: 'Branch', quick: 'A separate line of commits in the same folder. Switching branches changes what the folder shows. A branch is not private.', more: [L + '05-branches-and-pull-requests.html', 'Lesson 5'] },
    { id: 'stash', title: 'Stashed changes', quick: 'When you switch branches with unfinished edits, Desktop can set them aside. Restore them from **Stashed Changes** on the branch where you left them.', more: [L + '05-branches-and-pull-requests.html#choose-where-the-edits-go', 'Lesson 5'], aliases: ['bring my changes', 'leave my changes', 'switch branch with changes'], literals: ['Bring my changes', 'Leave my changes'] },
    { id: 'pull-request', title: 'Pull request and review', quick: 'A page on GitHub.com that proposes one branch’s changes to another. **Files changed** shows exactly what would change.', more: [L + '05-branches-and-pull-requests.html', 'Lesson 5'], aliases: ['pr', 'ask for review'] },
    { id: 'merge', title: 'Merge', quick: 'Accepting the proposed commits into the other branch. Your folder gets them when you pull that branch.', more: [L + '05-branches-and-pull-requests.html', 'Lesson 5'] },
    { id: 'conflict', title: 'Merge conflict', quick: 'Two branches changed the same lines, so you choose the text. Or click **Abort merge** and decide later.', more: [L + '09-resolve-a-conflict.html', 'Lesson 9'], literals: ['<<<<<<<', '>>>>>>>', 'Continue merge', 'Abort merge'] },
  ] },
  { group: 'Recovering', items: [
    { id: 'undo-revert', title: 'Undo, discard and revert', quick: '**Discard** drops uncommitted edits. **Undo** reopens your last unpushed commit. **Revert** adds a new commit that cancels a shared one.', more: [L + '08-fix-mistakes.html', 'Lesson 8'], aliases: ['difference between undo and revert'], literals: ['Revert changes in commit', 'Discard changes', 'Undo'] },
  ] },
  { group: 'Protecting', items: [
    { id: 'ignore', title: 'Ignored files', quick: '`.gitignore` lists files to leave out of future commits. It does not remove anything already committed.', more: [L + '10-keep-things-out.html', 'Lesson 10'], aliases: ['generated files', 'gitignore'], literals: ['.gitignore'] },
    { id: 'private-public', title: 'Private and public', quick: 'A public project and its history can be read by anyone. Private limits who can see it; it is not approval to upload restricted data.', more: [L + '03-your-first-project.html', 'Lesson 3'] },
    { id: 'secrets', title: 'Secrets in history', quick: 'Cancel the password or key first. A revert or a deleted file leaves the old version readable.', more: [L + '10-keep-things-out.html#act-on-the-secret-first', 'Lesson 10'], aliases: ['pushed a password', 'leaked key', 'committed private data'] },
  ] },
];
