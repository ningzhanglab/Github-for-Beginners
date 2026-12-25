// The order of the pages, and one list of everything a reader can search for.
// It becomes econ101.catalog.json. IDs are permanent: rename a title or move a page, never the ID.

// [file in pages/, id, kind, level, summary, aliases, literals]
const chapters = {
  overview: [
    ['index.html', 'overview', 'overview', 'all', 'What you can do with GitHub, and where to start.', ['github for research'], []],
  ],
  quick: [
    ['lessons/01-what-is-github.html', 'what-is-github', 'lesson', 'beginner', 'What GitHub keeps for you, and why that matters when AI writes with you.', ['why use github', 'introduction'], []],
    ['lessons/read-a-project.html', 'read-a-project', 'lesson', 'beginner', 'Find your way around a project page, and download files without an account.', ['download a project without an account', 'what is a readme'], []],
    ['lessons/02-get-set-up.html', 'setup', 'lesson', 'beginner', 'Sign up, hide your email address and keep your recovery codes.', ['sign up', 'create account', 'two-factor authentication', 'recovery codes'], []],
    ['lessons/install-github-desktop.html', 'install', 'lesson', 'beginner', 'Install the program, sign in and choose a folder.', ['install', 'sign in', 'download github desktop'], ['Sign in to GitHub.com']],
    ['lessons/03-your-first-project.html', 'first-project', 'lesson', 'beginner', 'Make a project, commit a sentence and put it online.', ['new repository', 'getting started'], ['New Repository', 'Publish repository']],
    ['course.html', 'simulator', 'example', 'beginner', 'Try the buttons without touching your files.', ['try without installing'], []],
  ],
  beginner: [
    ['lessons/04-save-and-sync.html', 'save-sync', 'lesson', 'beginner', 'Read the lines, write a note, commit and push.', ['daily routine', 'sync', 'commit message'], ['Commit to main', 'Push origin']],
    ['lessons/bring-in-your-paper.html', 'existing-folder', 'lesson', 'beginner', 'Leave private files out first, then copy your paper in.', ['add existing folder', 'existing paper', 'gitignore'], ['Ignored Files', '.gitignore']],
    ['lessons/two-computers.html', 'two-computers', 'lesson', 'beginner', 'Set up the second computer, and keep both the same.', ['new computer', 'work from home'], ['Clone Repository', 'Pull origin', 'Fetch origin']],
    ['lessons/where-is-my-change.html', 'where-is-my-change', 'lesson', 'beginner', 'Four short checks, in the right order.', ['change is missing', 'github shows old version'], []],
    ['lessons/old-version.html', 'old-version-back', 'lesson', 'beginner', 'Look at an old version, or bring back only one file.', ['restore a file', 'previous version'], ['View code at this point']],
    ['lessons/08-fix-mistakes.html', 'fix-mistakes', 'lesson', 'beginner', 'Choose the way back by how far the mistake has gone.', ['something went wrong', 'recover', 'undo'], ['Discard Changes', 'Revert Changes in Commit', 'Undo']],
    ['lessons/break-and-rescue.html', 'labs', 'lesson', 'beginner', 'Delete and break things in a practice project, and get them back.', ['exercises', 'practise'], [], ['lessons/practice.html']],
  ],
  intermediate: [
    ['lessons/invite-a-coauthor.html', 'invite', 'lesson', 'intermediate', 'Invite someone, or join a project you were invited to.', ['add collaborator', 'accept invitation', 'coauthor'], ['Add people']],
    ['lessons/06-work-with-other-people.html', 'collaborate', 'lesson', 'intermediate', 'Pull before you write, push when you stop.', ['collaborator', 'work together'], []],
    ['lessons/09-resolve-a-conflict.html', 'resolve-conflict', 'lesson', 'intermediate', 'Step back, or write one sentence out of two.', ['merge conflict', 'conflicted files'], ['<<<<<<<', '=======', '>>>>>>>', 'Continue Merge', 'Abort Merge']],
    ['lessons/05-branches-and-pull-requests.html', 'branches', 'lesson', 'intermediate', 'Try a change on a branch, then keep it or drop it.', ['new branch', 'try a change safely'], ['New Branch', 'Current Branch']],
    ['lessons/open-a-pull-request.html', 'open-pull-request', 'lesson', 'intermediate', 'Show your change and ask for a look before it becomes final.', ['open pull request', 'pr', 'ask for review'], ['Preview Pull Request', 'Create Pull Request']],
    ['lessons/check-a-pull-request.html', 'check-pull-request', 'lesson', 'intermediate', 'Read every line, ask, and merge.', ['review a pull request', 'merge pull request'], ['Files changed', 'Merge pull request']],
  ],
  advanced: [
    ['lessons/11-trace-and-share.html', 'trace-share', 'lesson', 'advanced', 'Name the version you submitted, and open it again later.', ['old version', 'tag a version', 'submitted version'], ['Create Tag', 'Blame']],
    ['lessons/share-replication-files.html', 'replication', 'lesson', 'advanced', 'Make a clean public project, test it and get a DOI.', ['replication package', 'zenodo', 'doi', 'readme template'], ['Change visibility']],
    ['lessons/10-keep-things-out.html', 'keep-out', 'lesson', 'advanced', 'Keep the code on GitHub, and the data where they belong.', ['large files', 'restricted data', 'confidential data'], ['.gitignore', 'Files Too Large']],
    ['lessons/academic-home-page.html', 'home-page', 'lesson', 'advanced', 'Make a free home page in the browser, with your papers and CV.', ['academic website', 'personal website', 'cv online'], ['GitHub Pages', 'github.io']],
    ['lessons/more-uses.html', 'more-uses', 'lesson', 'advanced', 'A short map of what else exists, and when it helps.', ['codespaces', 'actions', 'student benefits', 'profile'], []],
  ],
  'work-with-ai': [
    ['lessons/ai-in-your-folder.html', 'ai-folder', 'lesson', 'intermediate', 'Commit first, open one project, and give one small task.', ['claude code', 'codex', 'ai assistant', 'agent'], []],
    ['lessons/07-work-with-ai.html', 'review', 'lesson', 'intermediate', 'Read every line, and decide what stays.', ['ai changes', 'ai changed extra files'], []],
    ['lessons/ai-on-github.html', 'ai-on-github', 'lesson', 'advanced', 'Give it a task on the website, and check its pull request.', ['copilot', 'coding agent', 'ai pull request'], ['Agents', '@copilot']],
    ['lessons/ai-in-github-desktop.html', 'ai-desktop', 'lesson', 'intermediate', 'What they do, when they help, and how to turn them off.', ['copilot in github desktop', 'ai commit message', 'turn off copilot'], ['Commit with Copilot', 'Resolve with Copilot', 'Generate commit message with Copilot']],
    ['lessons/ai-prompts.html', 'ai-prompts', 'lesson', 'intermediate', 'Five parts, requests to copy, and a file with your rules.', ['prompt', 'prompts', 'instructions for ai'], ['AGENTS.md', 'CLAUDE.md']],
  ],
  examples: [
    ['examples.html', 'examples', 'example', 'all', 'Take a tiny paper from the first commit to a public package.', ['practice files', 'exercise'], []],
  ],
  reference: [
    ['lessons/cheat-sheet.html', 'cheat-sheet', 'reference', 'all', 'The daily steps on one sheet of paper, as a PDF to print.', ['cheat sheet', 'print'], []],
    ['lessons/i-want-to.html', 'i-want-to', 'reference', 'all', 'One task, and where to click.', ['how do i', 'buttons'], []],
    ['help.html', 'reference', 'reference', 'all', 'Find the message, see whether your work is safe, and what to do.', ['help', 'error message'], []],
    ['topics.html', 'topics', 'glossary', 'all', 'The words and signs on the screen, in plain language.', ['glossary', 'dictionary', 'words'], []],
    ['lessons/private-upload.html', 'private-upload', 'error', 'all', 'What to do first, before you delete anything.', ['uploaded private data', 'uploaded a password'], []],
    ['lessons/overleaf.html', 'overleaf', 'reference', 'all', 'Keep versions of a paper you write on Overleaf.', ['latex online'], []],
  ],
};

// Places inside a page. [path, id, title, kind, level, summary, aliases, literals, old addresses]
const places = [
  ['index.html#start', 'story', 'Where do you want to start?', 'overview', 'all', 'Choose by your situation.', ['quick start', 'guide'], []],
  ['index.html#look-up', 'learn', 'Something came up?', 'overview', 'all', 'The pages to look things up.', ['where do i start', 'curriculum'], [], ['learn.html']],
  ['lessons/03-your-first-project.html#where', 'compare', 'Who can see my change?', 'lesson', 'beginner', 'Compare your folder, the history and GitHub.', ['local vs online'], []],
  ['lessons/05-branches-and-pull-requests.html#choose-where-the-edits-go', 'switch-with-changes', 'Switch branches with unfinished edits', 'topic', 'intermediate', 'Leave the edits on this branch or bring them along.', ['bring my changes', 'leave my changes', 'switch branch'], ['Bring my changes', 'Leave my changes']],
  ['lessons/private-upload.html#password', 'secret-pushed', 'A password or a key is on GitHub', 'error', 'all', 'Change it first. Deleting the file isn’t enough.', ['pushed a password', 'leaked key', 'leaked password'], []],
  ['help.html#old-version', 'old-version', 'My coauthor sees the old version', 'error', 'beginner', 'Commit, then push.', ['coauthor sees old version', 'coauthor cannot see my change', 'my change is missing online'], []],
  ['help.html#changes-missing', 'changes-missing', 'My change isn’t under Changes', 'error', 'beginner', 'Save the file, and check the folder.', ['cant see changes', 'changes not showing'], []],
  ['help.html#pushed-mistake', 'undo-shared', 'Undo a commit I already pushed', 'error', 'intermediate', 'Revert adds a version that cancels the old one.', ['undo pushed commit', 'revert pushed commit', 'undo merge'], ['Revert Changes in Commit']],
  ['help.html#recovery', 'recover', 'I made a mistake', 'error', 'all', 'Choose by how far the mistake has gone.', ['recovery', 'fix a mistake'], []],
  ['help.html#words', 'dictionary', 'Look for a word', 'glossary', 'all', 'Where the words are explained.', [], []],
  ['help.html#online-old', 'problem-online-old', 'GitHub shows the old version', 'error', 'all', 'Your version is still on your computer.', ['website not updated', 'not online'], []],
  ['help.html#folder-old', 'problem-folder-old', 'I don’t have my coauthor’s changes', 'error', 'all', 'Fetch, then pull.', ['did not get coauthor changes', 'folder not updated'], []],
  ['help.html#files-gone', 'problem-files-gone', 'A file disappeared after I switched branches', 'error', 'all', 'It is on the other branch.', ['files missing after switching branch', 'lost my work'], []],
  ['help.html#ai-nothing', 'problem-ai-nothing', 'An AI says it is done, but nothing changed', 'error', 'all', 'It may only have written in the chat.', ['agent done but no changes'], []],
  ['help.html#zip', 'problem-zip', 'GitHub Desktop doesn’t know the folder I downloaded', 'error', 'all', 'A ZIP has no connection to GitHub.', ['downloaded zip', 'not a git repository'], []],
  ['help.html#conflicted', 'problem-conflicted', 'A window about conflicts', 'error', 'all', 'Two people changed the same place.', ['merge conflict', 'resolve conflict', '<<<<<<<', '>>>>>>>'], []],
  ['help.html#push-denied', 'problem-push-denied', 'I can’t push, and I don’t have write access', 'error', 'all', 'Ask for an invitation, or check your account.', ['permission denied', 'no write access', '403'], []],
  ['help.html#push-rejected', 'problem-push-rejected', 'Newer Commits on Remote', 'error', 'all', 'Someone pushed before you.', ['push rejected', 'fetch first', 'newer commits on remote'], []],
  ['help.html#too-large', 'problem-too-large', 'The file is too large', 'error', 'all', 'GitHub refuses files above 100 MB.', ['large file', '100 MB'], []],
  ['help.html#unpushed-mistake', 'problem-unpushed-mistake', 'Undo a commit I haven’t pushed', 'error', 'all', 'Undo keeps your text.', ['undo last commit', 'undo commit not pushed'], []],
  ['help.html#discard', 'problem-discard', 'Throw away a change I haven’t committed', 'error', 'all', 'Look twice: it isn’t in the history.', ['discard changes', 'throw away edit', 'restore file'], []],
  ...[
    ['repository', 'repository', 'Repository', [], []],
    ['working-folder', 'working-folder', 'Local and remote', ['project folder', 'where are my files', 'local path'], []],
    ['clone', 'clone', 'Clone', ['download a project'], []],
    ['fork', 'fork', 'Fork', [], []],
    ['changes-diff', 'changes-diff', 'Changes', [], []],
    ['commit-vs-push', 'commit-push', 'Commit and push', ['difference between commit and push'], ['Push origin', 'Commit to main']],
    ['history', 'history', 'History', [], []],
    ['publish', 'publish', 'Push', [], []],
    ['fetch-vs-pull', 'fetch-pull', 'Fetch and pull', ['difference between fetch and pull'], ['Fetch origin', 'Pull origin']],
    ['branch', 'branch', 'Branch', [], []],
    ['stash', 'stash', 'Stashed Changes', ['switch branch with changes'], ['Stashed Changes']],
    ['pull-request', 'pull-request', 'Pull request', ['pr'], []],
    ['merge', 'merge', 'Merge', [], []],
    ['conflict', 'conflict', 'Conflict', [], ['<<<<<<<', '>>>>>>>']],
    ['undo-revert', 'undo-revert', 'Undo and revert', ['difference between undo and revert'], ['Revert Changes in Commit', 'Undo']],
    ['ignore', 'ignore', '.gitignore', ['generated files'], ['.gitignore']],
    ['private-public', 'private-public', 'Private and public', [], []],
    ['secrets', 'secrets', 'Secret', [], []],
  ].map(([anchor, id, title, aliases, literals]) => ['topics.html#' + anchor, id, title, 'glossary', 'all', 'What it means, in one line.', aliases, literals]),
  ['examples.html#own-paper', 'example-own-paper', 'Start your own note', 'example', 'beginner', 'Add one sentence, and commit it.', [], []],
  ['examples.html#one-file-edit', 'example-one-file-edit', 'Change exactly one file', 'example', 'intermediate', 'Do it on a branch, and leave the data alone.', [], []],
  ['examples.html#ai-overreach', 'example-ai-overreach', 'Catch a changed number', 'example', 'advanced', 'An AI was asked for a new file, and changed a second one.', [], []],
  ['examples.html#undo-shared-wording', 'example-undo-shared-wording', 'Take back a sentence you pushed', 'example', 'intermediate', 'Revert it, and compare with the finished version.', [], []],
];

// Pages that only send readers on. Old addresses never stop working.
const moved = {
  'learn.html': 'index.html',
  'lessons/practice.html': 'lessons/break-and-rescue.html',
};

function build(titles) {
  const item = ([path, id, kind, level, summary, aliases, literals, legacy = []]) => ({
    id: 'github.' + id, path, title: titles[path], kind, level, summary, topics: [], aliases, literals, requires: [], related: [], legacy,
  });
  const items = Object.values(chapters).flat().map(item);
  for (const [path, id, title, kind, level, summary, aliases, literals, legacy = []] of places) {
    items.push({ ...item([path, id, kind, level, summary, aliases, literals, legacy]), title });
  }
  const paths = {};
  for (const name of ['quick', 'beginner', 'intermediate', 'advanced', 'work-with-ai', 'examples', 'reference']) paths[name] = chapters[name].map(p => 'github.' + p[1]);
  return { schema: 1, tool: 'github', items, paths };
}

module.exports = { build, chapters, moved };
