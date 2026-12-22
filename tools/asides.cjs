// What sits beside each lesson: objectives for the header, margin items and interactive blocks,
// keyed by section anchor. The build fails if an anchor no longer exists.
//   term: a word from tools/extras.cjs (the definition is not repeated here)
//   note, myth [claim, truth], question [ask, answer], views {a, b}, branch [title, body, deeper title, deeper body]
//   widget: a name from tools/widgets.js, placed at the end of the section
module.exports = {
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
