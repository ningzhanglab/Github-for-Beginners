// What sits beside each lesson: objectives for the header, margin items and interactive blocks,
// keyed by section anchor. The build fails if an anchor no longer exists.
//   term: a word from tools/extras.cjs (the definition is not repeated here)
//   note, myth [claim, truth], question [ask, answer], views {a, b}, branch [title, body, deeper title, deeper body]
//   widget: a name from tools/widgets.js, placed at the end of the section
//   definition [term, text], example {q, steps, answer}, quiz {q, options, answer, why}, recap: text-column blocks
//   number [figure, text, source], link [label, href], pin [label, rows]: margin items
//   gloss (per lesson): words from earlier lessons that get a hover card
const lessons = {
  '01-what-is-github': {
    goals: ['Name the three places your work lives', 'Tell a commit from a push'],
    at: {
      'the-three-places-your-work-lives': { term: 'Repository (repo)', myth: ['Saving a file puts it online.', 'Saving only writes the file on your computer. It goes online after you commit and push.'], widget: 'places' },
      'six-words-youll-see-everywhere': { question: ['You committed. Can your coauthor read it?', 'Not yet. A commit stays on your computer until you push.'] },
      'when-is-github-a-good-idea': { note: 'Word documents and PDFs can be stored too, but GitHub cannot show their changes line by line.' },
    },
  },
  '02-get-set-up': {
    goals: ['Create an account', 'Install GitHub Desktop and sign in'],
    at: { 'step-2-install-github-desktop': { views: { a: ['Mac', 'Menus sit at the top of the screen. The folder command is Show in Finder.'], b: ['Windows', 'Menus sit at the top of the window. The folder command is Show in Explorer.'] } } },
  },
  '03-your-first-project': {
    goals: ['Create a project and change one file', 'Commit, then publish privately'],
    at: {
      'step-3-review-your-change': { term: 'Diff', note: 'Green lines were added. Red lines were removed. A changed line appears as one of each.' },
      'step-4-commit-save-a-checkpoint': { term: 'Commit', question: ['What makes a useful summary?', 'It says what changed, such as “Add the 2025 wage”, not “update”.'] },
    },
  },
  '04-save-and-sync': {
    goals: ['Send your commits with Push', 'Check with Fetch and bring changes down with Pull'],
    at: {
      'part-a-send-your-changes-up': { term: 'Push', widget: 'places' },
      'step-3-fetch-origin': { term: 'Fetch', myth: ['Fetch updates my files.', 'Fetch only looks. Pull changes your folder.'] },
      'use-history-to-see-older-versions': { term: 'History' },
    },
  },
  '05-branches-and-pull-requests': {
    goals: ['Try a change on a branch', 'Review and merge a pull request'],
    at: {
      'why-bother': { term: 'Branch', myth: ['A branch is a second copy of my folder.', 'It is one folder. Switching branches changes which version of the files it shows.'] },
      'step-6-open-a-pull-request': { term: 'Pull request (PR)' },
      'step-8-merge': { term: 'Merge', question: ['After merging online, what does your folder show?', 'The old version, until you switch to main and pull.'] },
    },
  },
  '06-work-with-other-people': {
    goals: ['Clone a shared project', 'Ask for a review and respond to it'],
    at: {
      'step-2-clone-the-project': { term: 'Clone' },
      'propose-a-change-from-your-own-copy-a-fork': { term: 'Fork' },
      'an-issue-is-a-written-to-do-on-githubcom': { term: 'Issue' },
    },
  },
  '07-work-with-ai': {
    goals: ['Give an assistant a small, bounded task', 'Find changes you did not ask for'],
    at: {
      'the-one-idea': { term: 'Agent / AI assistant', myth: ['The assistant said it is done, so it is done.', 'Read the changes yourself. A report is not the result.'] },
      'review-against-the-source-not-against-the-explanation': { widget: 'spot' },
      'compare-the-evidence-with-the-edit': { branch: ['Why is “causes” a bigger claim?', 'An association can arise because something else moves both numbers, or because the effect runs the other way.', 'What would support it?', 'A design that compares otherwise similar cases, such as a randomised experiment, with its assumptions stated.'] },
    },
  },
  '08-fix-mistakes': {
    goals: ['Work out how far a mistake has travelled', 'Choose the recovery that fits'],
    at: {
      'which-situation-is-yours': { widget: 'recover' },
      'step-4-the-mistake-is-already-pushed-or-merged': { term: 'Revert', myth: ['Revert deletes the mistake.', 'It adds a new commit that cancels it. Both stay in History.'] },
    },
  },
  '09-resolve-a-conflict': {
    goals: ['Read the conflict markers', 'Choose the text and finish the merge'],
    at: {
      'step-4-merge-the-branch-into-main': { term: 'Conflict' },
      'step-6-keep-the-right-text': { widget: 'conflict', note: 'The computer cannot tell which sentence is right. That is your judgment.' },
    },
  },
  '10-keep-things-out': {
    goals: ['Ignore files before the first commit', 'Respond when a secret was committed'],
    at: {
      'ignore-a-file': { term: 'Ignore (.gitignore)' },
      'act-on-the-secret-first': { term: 'Secret', myth: ['Deleting the file removes the password.', 'Older commits still hold it. Cancel the password itself.'] },
    },
  },
  '11-trace-and-share': {
    goals: ['Mark the version you submitted', 'Share a clean copy'],
    at: { 'step-2-name-the-version-with-a-tag': { term: 'Tag', question: ['Is a tag the same as a backup?', 'No. It is a label on one commit. It goes online only when you push it.'] } },
  },
};

// Template blocks, added to the sections above.
function add(file, id, items) {
  const at = lessons[file].at;
  at[id] = Object.assign(at[id] || {}, items);
}
const quiz = (q, options, answer, why) => ({ q, options, answer, why });
const check = (file, q) => add(file, 'check-yourself', { quiz: q });

add('01-what-is-github', 'the-problem-github-solves', { definition: ['Repository', 'A project folder that keeps the history of its files, so you can see what changed, when, and why.'], recap: 'GitHub keeps one project with its history, instead of many renamed copies.' });
add('01-what-is-github', 'the-three-places-your-work-lives', { recap: 'Folder, Desktop, GitHub.com: you edit, record, then share.' });
check('01-what-is-github', quiz('You saved a file in your editor. Who can see the change?', ['Only you, on your computer', 'Anyone with access on GitHub.com', 'Your coauthor, after a minute'], 0, 'Saving writes your own file. Sharing needs a commit and a push.'));

add('02-get-set-up', 'step-3-sign-in-to-github-desktop', { link: ['Try the simulator first', '../course.html#lesson-3'] });
check('02-get-set-up', quiz('What do you need before you can publish a project?', ['A terminal', 'A GitHub account signed in to Desktop', 'A paid plan'], 1, 'Desktop publishes to your account. No terminal is needed.'));

add('03-your-first-project', 'step-4-commit-save-a-checkpoint', { definition: ['Commit', 'A named record of the selected changes. It stays on your computer until you push.'], example: { q: 'Mia changes one line and wants a record of it.', steps: ['Save the file in the editor.', 'Read the diff under Changes: one line removed, one added.', 'Type a summary that says what changed, then Commit to main.'], answer: 'History has one new entry. GitHub.com is unchanged.' } });
add('03-your-first-project', 'you-did-it', { recap: 'Save, read the change, commit, then publish.', link: ['Start your own paper project', '../examples.html#own-paper'] });
check('03-your-first-project', quiz('A file you edited is not listed in Changes. What is the likeliest reason?', ['You have not saved it, or saved another copy', 'GitHub is offline', 'You need to push first'], 0, 'Changes reads the saved files in the project folder.'));

add('04-save-and-sync', 'step-1-check-where-you-are', { pin: ['The two routines', [['Send', 'Changes → Commit → Push origin'], ['Get', 'Fetch origin → Pull origin']]] });
add('04-save-and-sync', 'the-two-line-summary', { recap: 'Your changes go up with Push; other people’s come down with Pull.' });
add('04-save-and-sync', 'before-you-send-anything', { example: { q: 'Your coauthor still sees last week’s number. Where did the new one stop?', steps: ['Changes lists nothing for that file.', 'History shows a commit with the new number.', 'The top bar shows Push origin with a 1.'], answer: 'The commit is still only on your computer. Push it.' } });
check('04-save-and-sync', quiz('Which button changes the files in your folder?', ['Fetch origin', 'Pull origin', 'Push origin'], 1, 'Fetch only looks and Push only sends.'));

add('05-branches-and-pull-requests', 'why-bother', { definition: ['Branch', 'A named line of commits where you can change files without changing main.'] });
add('05-branches-and-pull-requests', 'step-9-bring-main-home', { recap: 'Branch, commit, publish, open a pull request, review, merge, pull.' });
check('05-branches-and-pull-requests', quiz('A pull request is open. Has main changed?', ['Yes, as soon as it was opened', 'No, not until it is merged', 'Only on your computer'], 1, 'A pull request is a proposal. Merging accepts it.'));

add('06-work-with-other-people', 'step-6-open-a-pull-request-and-ask-for-a-review', { note: 'Say what you changed, why, and what you want the reviewer to check.' });
add('06-work-with-other-people', 'good-habits-for-shared-projects', { recap: 'One task, one branch, one pull request, one reviewer.' });
check('06-work-with-other-people', quiz('Your reviewer asks for a fix. What do you do?', ['Open a second pull request', 'Commit on the same branch and push', 'Edit main directly'], 1, 'The open pull request picks up new commits from its branch.'));

add('07-work-with-ai', 'the-one-idea', { definition: ['Review', 'Reading the proposed changes and deciding to accept them, ask for changes, or reject them.'] });
add('07-work-with-ai', 'before-you-merge-an-ais-work', { recap: 'The AI proposes, you check against the source, you decide.' });
check('07-work-with-ai', quiz('The diff changes a number you did not mention. What is the safest next step?', ['Accept it, the table looks tidier', 'Compare it with the data file and restore it if unsupported', 'Ask the assistant whether it is sure'], 1, 'The source settles it. The assistant’s confidence does not.'));

add('08-fix-mistakes', 'which-situation-is-yours', { recap: 'First find how far the mistake went; that chooses the fix.' });
add('08-fix-mistakes', 'step-3-you-just-committed-but-havent-pushed', { example: { q: 'You committed a typo and have not pushed.', steps: ['Open the Changes tab.', 'Click Undo at the bottom.', 'Fix the typo and commit again.'], answer: 'History shows only the corrected commit.' } });
check('08-fix-mistakes', quiz('A wrong sentence is already pushed. Which action keeps the shared record intact?', ['Discard changes', 'Revert changes in commit, then push', 'Delete the branch'], 1, 'Revert adds a commit that cancels the earlier one.'));

add('09-resolve-a-conflict', 'step-5-read-the-two-versions', { pin: ['Conflict markers', [['<<<<<<<', 'Your current branch starts'], ['=======', 'The line between the two'], ['>>>>>>>', 'The incoming branch ends']]] });
add('09-resolve-a-conflict', 'conflicts-in-shared-work', { recap: 'Read both, decide, remove the markers, continue.' });
check('09-resolve-a-conflict', quiz('You are not ready to decide. What can you click?', ['Continue merge', 'Abort merge', 'Discard changes'], 1, 'Abort merge leaves both branches as they were.'));

add('10-keep-things-out', 'decide-what-belongs', { number: ['100 MB', 'GitHub.com rejects a push that contains a larger file.', 'GitHub’s documented file limit'] });
add('10-keep-things-out', 'act-on-the-secret-first', { definition: ['Secret', 'A password, access key or token. Anyone who reads it can use it until it is cancelled.'], recap: 'Cancel the secret first; cleaning history comes second.' });
check('10-keep-things-out', quiz('You added a data file to .gitignore after committing it. Is it gone?', ['Yes, from all history', 'No, earlier commits still hold it', 'Only on GitHub.com'], 1, 'Ignoring only affects files that are not yet recorded.'));

add('11-trace-and-share', 'step-1-find-the-commit', { note: 'A clear commit summary written months ago is what makes this quick.' });
add('11-trace-and-share', 'check-the-package-before-sharing', { recap: 'Tag what you submitted; share a copy a stranger can follow.' });
check('11-trace-and-share', quiz('You created a tag in Desktop. Can your coauthor see it yet?', ['Yes, immediately', 'Only after you push it', 'Tags are never shared'], 1, 'Like a commit, a new tag is local until pushed.'));

const gloss = {
  '02-get-set-up': ['Repository (repo)'],
  '04-save-and-sync': ['Commit', 'Branch'],
  '05-branches-and-pull-requests': ['Commit', 'Push'],
  '06-work-with-other-people': ['Branch', 'Merge'],
  '07-work-with-ai': ['Branch', 'Diff'],
  '08-fix-mistakes': ['Commit', 'Push'],
  '09-resolve-a-conflict': ['Branch', 'Merge'],
  '10-keep-things-out': ['Commit', 'History'],
  '11-trace-and-share': ['Commit', 'Push'],
};
for (const file of Object.keys(gloss)) lessons[file].gloss = gloss[file];

module.exports = lessons;
