// One list of everything a reader can reach. It produces econ101.catalog.json and the search index.
// IDs are permanent: rename a title or move a file, never the ID.
const topics = require('./topics.cjs');
const extras = require('./extras.cjs');
const { plain } = require('./md.cjs');

// [file, id, level, summary, aliases, literals, requires]
const lessons = [
  ['01-what-is-github', 'what-is-github', 'beginner', 'The three places your work lives and six words to know.', ['why use github', 'introduction'], [], []],
  ['02-get-set-up', 'setup', 'beginner', 'Create an account, install GitHub Desktop and sign in.', ['install', 'sign in', 'download github desktop'], ['Sign in to GitHub.com'], []],
  ['03-your-first-project', 'first-project', 'beginner', 'Create a project, change a file, commit and optionally publish.', ['new repository', 'getting started'], ['New repository', 'Publish repository'], ['setup']],
  ['04-save-and-sync', 'save-sync', 'beginner', 'Send your commits and bring other people’s changes down.', ['daily routine', 'sync'], ['Push origin', 'Pull origin'], ['first-project']],
  ['05-branches-and-pull-requests', 'branches', 'intermediate', 'Try a change on a branch and accept it after review.', ['new branch', 'open pull request'], ['New branch', 'Preview Pull Request', 'Merge pull request'], ['save-sync']],
  ['06-work-with-other-people', 'collaborate', 'intermediate', 'Join a project, use Issues, get a review, or work from a fork.', ['coauthor', 'collaborator', 'issue'], ['Clone repository'], ['branches']],
  ['07-work-with-ai', 'review', 'advanced', 'Limit what an AI assistant changes and check it against the source.', ['ai assistant', 'agent', 'ai changed extra files'], [], ['branches']],
  ['08-fix-mistakes', 'fix-mistakes', 'all', 'Choose a recovery by where the mistake has reached.', ['something went wrong', 'recover'], ['Discard changes', 'Revert changes in commit'], []],
  ['09-resolve-a-conflict', 'resolve-conflict', 'advanced', 'Practise a conflict, choose the text and finish the merge.', ['merge conflict', 'conflicted files'], ['<<<<<<<', '=======', '>>>>>>>', 'Continue merge', 'Abort merge'], ['branches']],
  ['10-keep-things-out', 'keep-out', 'advanced', 'Ignore files and respond when a secret was committed.', ['gitignore', 'leaked password', 'large files'], ['.gitignore'], ['first-project']],
  ['11-trace-and-share', 'trace-share', 'advanced', 'Find a submitted version, tag it and share a clean copy.', ['old version', 'tag a version', 'replication package'], ['Create tag', 'Create branch from commit'], ['save-sync']],
  ['ai-prompts', 'ai-prompts', 'all', 'Instructions to copy for an AI assistant.', ['prompt'], [], []],
  ['practice', 'labs', 'all', 'Hands-on labs with a clear finish line.', ['exercises', 'practise'], [], []],
];

const examples = [
  { dir: 'own-paper', title: 'Start your own paper project', level: 'beginner', goal: 'Record a first version of your own research note.', change: 'Add one dated sentence under Findings, then commit.', check: 'History shows your commit. The diff has one added line.', files: ['notes.md'], lesson: ['lessons/03-your-first-project.html', 'Lesson 3'] },
  { dir: 'one-file-edit', title: 'A coauthor changes exactly one file', level: 'intermediate', goal: 'Propose a one-file correction on a branch.', change: 'In results.md, say “percentage points” for the unemployment change. Leave data.csv alone.', check: 'Files changed lists only results.md.', files: ['results.md', 'data.csv'], lesson: ['lessons/05-branches-and-pull-requests.html', 'Lesson 5'] },
  { dir: 'ai-overreach', title: 'An AI changes more than you asked', level: 'advanced', goal: 'Catch a changed number inside a helpful-looking proposal.', change: 'The request was: add dictionary.md only. Copy the files from the simulated proposal over the start files and read Changes.', check: 'Keep dictionary.md. Restore 4.5% in notes.md before committing.', files: ['notes.md'], proposed: ['notes.md', 'dictionary.md'], expected: ['notes.md', 'dictionary.md'], lesson: ['lessons/07-work-with-ai.html', 'Lesson 7'] },
  { dir: 'undo-shared-wording', title: 'Take back wording you already shared', level: 'intermediate', goal: 'Undo a shared text error and keep the record.', change: 'Commit and push the start file. Replace it with the mistake file, commit and push. Then revert that commit.', check: 'The file matches the finished version and History shows both the mistake and the revert.', files: ['summary.md'], proposed: ['summary.md'], lesson: ['lessons/08-fix-mistakes.html', 'Lesson 8'] },
];

function build(sections) {
  const items = [];
  const add = (id, path, title, kind, level, summary, more = {}) => items.push({
    id: 'github.' + id, path, title, kind, level, summary,
    topics: more.topics || [], aliases: more.aliases || [], literals: more.literals || [],
    requires: (more.requires || []).map(r => 'github.' + r), related: [], legacy: [],
  });

  add('overview', 'index.html', 'GitHub for Research', 'overview', 'all', 'Where is my change, and who can see it?');
  add('learn', 'learn.html', 'Learning paths', 'overview', 'all', 'Quick start, beginner, intermediate and advanced routes.', { aliases: ['where do i start', 'curriculum'] });
  add('story', 'index.html#start', 'Follow one file from start to finish', 'lesson', 'beginner', 'A 16-step illustrated story in three places.', { aliases: ['quick start', 'guide'] });
  add('compare', 'index.html#compare', 'What can my coauthor read?', 'example', 'beginner', 'Switch between the local and online copy of one note.', { aliases: ['local vs online'] });
  add('simulator', 'course.html', 'Practice simulator', 'example', 'beginner', 'Try the buttons without touching your files.', { aliases: ['try without installing'] });
  add('topics', 'topics.html', 'Topics', 'overview', 'all', 'Short explanations grouped by idea.');
  add('reference', 'help.html', 'Quick answers', 'reference', 'all', 'Search problems, tasks and words.', { aliases: ['help'] });
  add('examples', 'examples.html', 'Examples and starting files', 'overview', 'all', 'Four small projects with start and finished files.');
  add('old-version', 'help.html#old-version', 'My coauthor sees the old version', 'error', 'beginner', 'Find where the new sentence stopped.', { aliases: ['coauthor sees old version', 'coauthor cannot see my change', 'my change is missing online'], topics: ['sharing'] });
  add('changes-missing', 'help.html#changes-missing', 'I can’t see my changes', 'error', 'beginner', 'The file may be unsaved, elsewhere or named differently.', { aliases: ['cant see changes', 'changes not showing'], topics: ['recording'] });
  add('undo-shared', 'help.html#pushed-mistake', 'Undo a commit I already pushed', 'error', 'intermediate', 'Revert adds a commit that cancels the shared one.', { aliases: ['undo pushed commit', 'revert pushed commit', 'undo merge'], literals: ['Revert changes in commit'], topics: ['recovering'] });
  add('recover', 'help.html#recovery', 'Which recovery do I need?', 'reference', 'all', 'Choose by how far the mistake has travelled.', { aliases: ['recovery', 'fix a mistake'], topics: ['recovering'] });
  add('cheat-sheet', 'help.html#want', 'Cheat sheet: I want to…', 'reference', 'all', 'The button for each common task, printable.', { aliases: ['cheat sheet', 'buttons'] });
  add('dictionary', 'help.html#words', 'Dictionary', 'glossary', 'all', 'Every GitHub word in plain English.', { aliases: ['glossary', 'words'] });
  const used = new Set(['pushed-mistake', 'changes-missing']);
  for (const s of extras.symptoms) if (!used.has(s.id)) add('problem-' + s.id, 'help.html#' + s.id, s.see, 'error', 'all', s.means, { aliases: s.aliases.split('; ') });
  for (const [file, id, level, summary, aliases, literals, requires] of lessons) {
    add(id, `lessons/${file}.html`, sections[file].title.replace(/^Lesson \d+: /, ''), 'lesson', level, summary, { aliases, literals, requires });
  }
  add('switch-with-changes', 'lessons/05-branches-and-pull-requests.html#choose-where-the-edits-go', 'Switch branches with unfinished edits', 'topic', 'intermediate', 'Leave the edits on this branch or bring them along.', { aliases: ['bring my changes', 'leave my changes', 'switch branch'], literals: ['Bring my changes', 'Leave my changes'] });
  add('secret-pushed', 'lessons/10-keep-things-out.html#act-on-the-secret-first', 'A password or private data was committed', 'error', 'advanced', 'Cancel the secret first. A revert is not enough.', { aliases: ['pushed a password', 'leaked key', 'committed private data'] });
  for (const g of topics) for (const t of g.items) {
    add(t.ref || t.id, 'topics.html#' + t.id, t.title, 'topic', 'all', plain(t.quick), { aliases: t.aliases, literals: t.literals, topics: [g.group.toLowerCase()] });
  }
  for (const e of examples) add('example-' + e.dir, 'examples.html#' + e.dir, e.title, 'example', e.level, e.goal);

  const ids = l => l.map(x => 'github.' + x);
  return {
    schema: 1, tool: 'github', items,
    paths: {
      quick: ids(['story', 'compare', 'simulator', 'cheat-sheet']),
      beginner: ids(['what-is-github', 'setup', 'first-project', 'save-sync', 'fix-mistakes']),
      intermediate: ids(['branches', 'switch-with-changes', 'collaborate', 'example-one-file-edit']),
      advanced: ids(['review', 'resolve-conflict', 'keep-out', 'trace-share']),
    },
  };
}

module.exports = { build, lessons, examples };
