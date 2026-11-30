// Keeps the rules short and in the formats of docs/rule-format.md. Every budgeted file stays within its word
// budget from test/word-budgets.json, and the budgets of the new layout stay within its two totals. Every file of
// references/core/ but the README is a card, or a rule while the budgets list it under "old"; every file of
// references/additions/<condition>/ is an addition; every file of references/stack/<tech>/ but the README is a
// stack file, written as an addition and named as the card it adds to — in a folder named as a condition, as the
// addition it adds to.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const pluginRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const references = 'skills/simple-architecture/references';
const { totals, groups, files: newBudgets, old: oldBudgets } = JSON.parse(
  readFileSync(join(pluginRoot, 'test', 'word-budgets.json'), 'utf8'),
);
const budgets = { ...newBudgets, ...oldBudgets };

// The sections of each template, in order: "A|B" is one of the two, "A?" may be left out.
const ruleSections = ['Rule', 'Why', 'How to check', 'Good', 'Bad', 'Stack notes'];
const cardSections = ['Kind|Place', 'Imports', 'Cases?', 'Good', 'Bad'];
const additionSections = ['When', 'Adds', 'Cases?', 'Good', 'Bad'];

// The groups read on every run: the model and the cards.
const everyRunGroups = ['model', 'kinds', 'places'];

// Words as `LC_ALL=C wc -w` counts them: runs of non-whitespace with at least one printable ASCII character, so a
// dash or an arrow standing alone (—, →) is not a word.
function countWords(text) {
  return text.split(/[ \t\n\v\f\r]+/).filter((word) => /[\x21-\x7e]/.test(word)).length;
}

// The lines of a Markdown text, each marked as code — a fence or a line inside one — or not.
function markLines(text) {
  const lines = [];
  let fence = null;
  for (const line of text.replace(/\r\n/g, '\n').split('\n')) {
    const open = line.match(/^\s*(`{3,}|~{3,})/);
    lines.push({ line, code: Boolean(fence || open) });
    if (fence) {
      if (open && open[1][0] === fence[0] && open[1].length >= fence.length && line.trim() === open[1]) fence = null;
    } else if (open) {
      fence = open[1];
    }
  }
  return lines;
}

// The lines of a Markdown text outside fenced code blocks.
function proseLines(text) {
  return markLines(text).filter((l) => !l.code).map((l) => l.line);
}

// The name of the section a line starts, as in **<Name>.**; null for any other line.
function labelOf(line) {
  return line.match(/^\*\*([A-Za-z ]+)\.\*\*/)?.[1] ?? null;
}

// The slots of a template: the names a slot takes, and whether it may be left out.
function slotsOf(template) {
  return template.map((s) => ({ names: s.replace('?', '').split('|'), optional: s.endsWith('?') }));
}

const namesOf = (template) => slotsOf(template).flatMap((slot) => slot.names);

// The template sections a text has, in the order it has them; a section starts a line with **<Name>.**
function findSections(text, template) {
  const names = namesOf(template);
  return proseLines(text).map(labelOf).filter((name) => names.includes(name));
}

// What the text lacks of the template: the heading and the sections, each once and in order.
function formatProblems(text, template = ruleSections) {
  const problems = [];
  if (!/^## \S/.test(text)) problems.push('does not start with a "## <Rule name>" heading');
  const slots = slotsOf(template);
  const found = findSections(text, template);
  for (const slot of slots) {
    const count = found.filter((f) => slot.names.includes(f)).length;
    const label = slot.names.map((name) => `**${name}.**`).join(' or ');
    if (count === 0 && !slot.optional) problems.push(`lacks the ${label} section`);
    if (count > 1) problems.push(`has the ${label} section ${count} times`);
  }
  const places = found.map((f) => slots.findIndex((slot) => slot.names.includes(f)));
  if (problems.length === 0 && places.some((place, i) => i > 0 && place < places[i - 1])) {
    problems.push(`has the sections out of order: ${found.join(', ')}`);
  }
  return problems;
}

// The text of a section's first paragraph, without its label; null when there is no such section.
function sectionBlock(text, name) {
  const lines = proseLines(text);
  const start = lines.findIndex((line) => labelOf(line) === name);
  if (start === -1) return null;
  const block = [lines[start].slice(`**${name}.**`.length)];
  for (const line of lines.slice(start + 1)) {
    if (line.trim() === '' || labelOf(line)) break;
    block.push(line);
  }
  return block.join(' ').trim();
}

const ruleBlock = (text) => sectionBlock(text, 'Rule');

// A text as one lower-case line, to find a phrase whatever its line breaks and its first letter.
const flat = (text) => text.replace(/\s+/g, ' ').trim().toLowerCase();

// The tables of the model: the question of each kind, and the Imports cell of each row of the two import tables.
function modelTables(text) {
  const tables = { questions: [], imports: [] };
  let rows = null;
  for (const line of proseLines(text)) {
    const cells = line.match(/^\|(.+)\|\s*$/)?.[1].split('|').map((cell) => cell.trim());
    if (!cells) {
      rows = null;
    } else if (rows === null) {
      rows = cells[1] === 'Imports' ? tables.imports : cells[1].startsWith('The question') ? tables.questions : [];
    } else if (!/^-+$/.test(cells[0])) {
      rows.push(cells[1]);
    }
  }
  return tables;
}

// The sections among the names that have no fenced code block before the next section.
function sectionsWithoutCode(text, template, names) {
  const all = namesOf(template);
  const withCode = new Set();
  let current = null;
  for (const { line, code } of markLines(text)) {
    if (code) withCode.add(current);
    else if (all.includes(labelOf(line))) current = labelOf(line);
  }
  return names.filter((name) => !withCode.has(name));
}

// The paragraphs outside the template: a block of prose that starts with no heading, no section of the template
// and no table row — and, where lists are allowed, no list item.
function strayParagraphs(text, template, { lists }) {
  const names = namesOf(template);
  const stray = [];
  let start = true;
  for (const line of proseLines(text)) {
    if (line.trim() === '') {
      start = true;
      continue;
    }
    const known =
      /^## \S/.test(line) || names.includes(labelOf(line)) || /^\|/.test(line) || (lists && /^\s*(-|\d+\.) /.test(line));
    if (start && !known) stray.push(line);
    start = false;
  }
  return stray;
}

// What a card or an addition has wrong beside its sections: an example without code, a paragraph outside the
// sections, a table without **Cases.** or **Cases.** without a table.
function bodyProblems(text, template, { lists }) {
  const problems = sectionsWithoutCode(text, template, ['Good', 'Bad']).map(
    (name) => `has no code block under **${name}.**`,
  );
  for (const line of strayParagraphs(text, template, { lists })) {
    problems.push(`has a paragraph outside its sections: "${line.slice(0, 40)}"`);
  }
  const hasTable = proseLines(text).some((line) => /^\|/.test(line));
  const hasCases = findSections(text, template).includes('Cases');
  if (hasTable !== hasCases) problems.push('has a table without **Cases.**, or **Cases.** without a table');
  return problems;
}

// What a card lacks of its template; the model gives the questions of the kinds and the rows of the imports.
function cardProblems(text, model) {
  const problems = formatProblems(text, cardSections);
  if (problems.length > 0) return problems;
  const label = findSections(text, cardSections)[0];
  const definition = sectionBlock(text, label);
  const sentences = countSentences(definition);
  if (sentences < 1 || sentences > 3) problems.push(`has a **${label}.** of ${sentences} sentences, not one to three`);
  if (label === 'Kind' && !model.questions.some((question) => flat(definition).includes(flat(question)))) {
    problems.push('has no question of the table of kinds of model.md in its **Kind.**');
  }
  const imports = sectionBlock(text, 'Imports');
  if (!model.imports.some((row) => flat(imports).includes(flat(row)))) {
    problems.push('has no row of an import table of model.md in its **Imports.**');
  }
  if (!/\]\([^)]*model\.md[^)]*\)/.test(imports)) problems.push('has no link to model.md in its **Imports.**');
  if (countSentences(imports) > 2) problems.push('has an **Imports.** of more than two sentences');
  return [...problems, ...bodyProblems(text, cardSections, { lists: false })];
}

// What an addition lacks of its template.
function additionProblems(text) {
  const problems = formatProblems(text, additionSections);
  if (problems.length > 0) return problems;
  const sentences = countSentences(sectionBlock(text, 'When'));
  if (sentences < 1 || sentences > 2) problems.push(`has a **When.** of ${sentences} sentences, not one or two`);
  return [...problems, ...bodyProblems(text, additionSections, { lists: true })];
}

// Sentences in a prose text: ends are ., ! or ? before whitespace or the end, outside code spans; "e.g.", "i.e."
// and "vs." are not ends.
function countSentences(text) {
  const prose = text
    .replace(/`[^`]*`/g, 'code')
    .replace(/\b(e\.g|i\.e|vs)\./gi, '$1');
  const ends = prose.match(/[.!?]+(?=\s|$)/g) ?? [];
  return ends.length;
}

// Files on disk that must have a budget: the skill, its references, the READMEs, the agents.
function filesOnDisk() {
  const md = (dir) =>
    existsSync(join(pluginRoot, dir))
      ? readdirSync(join(pluginRoot, dir)).filter((f) => f.endsWith('.md')).map((f) => `${dir}/${f}`)
      : [];
  const folders = (dir) =>
    existsSync(join(pluginRoot, dir))
      ? readdirSync(join(pluginRoot, dir), { withFileTypes: true })
          .filter((d) => d.isDirectory())
          .flatMap((d) => md(`${dir}/${d.name}`))
      : [];
  const subfolders = (dir) =>
    existsSync(join(pluginRoot, dir))
      ? readdirSync(join(pluginRoot, dir), { withFileTypes: true })
          .filter((d) => d.isDirectory())
          .map((d) => `${dir}/${d.name}`)
      : [];
  return [
    'README.md',
    ...md('agents'),
    'skills/simple-architecture/SKILL.md',
    ...md(references),
    ...md(`${references}/core`),
    ...folders(`${references}/stack`),
    ...subfolders(`${references}/stack`).flatMap(folders),
    ...folders(`${references}/additions`),
  ];
}

const read = (file) => readFileSync(join(pluginRoot, file), 'utf8');

// The format a file is held to: 'rule', 'card', 'addition' or 'stack'; null for a file with no template.
function formatOf(file) {
  if (file.endsWith('/README.md')) return null;
  if (/\/references\/stack\/[^/]+\/([^/]+\/)?[^/]+\.md$/.test(file)) return 'stack';
  if (/\/references\/additions\/[^/]+\/[^/]+\.md$/.test(file)) return 'addition';
  if (/\/references\/core\/[^/]+\.md$/.test(file)) return file in oldBudgets ? 'rule' : 'card';
  return null;
}

// The group of the budgets a file of the new layout counts in; null for the repository's README, which is not
// rule text; undefined for a file no group takes.
function groupOf(file) {
  if (file === 'README.md') return null;
  if (file.startsWith('agents/')) return 'reviewer';
  if (file === 'skills/simple-architecture/SKILL.md') return 'skill';
  if (file === `${references}/model.md`) return 'model';
  if (file === `${references}/config.md`) return 'config';
  if (file === `${references}/core/README.md`) return 'coreReadme';
  if (file.startsWith(`${references}/stack/`)) return 'stacks';
  if (file.startsWith(`${references}/additions/`)) return 'additions';
  if (formatOf(file) === 'card') return findSections(read(file), cardSections).includes('Kind') ? 'kinds' : 'places';
  return undefined;
}

const sum = (numbers) => numbers.reduce((total, n) => total + n, 0);

// --- The checks themselves, on small texts ---

test('countWords counts as LC_ALL=C wc -w does', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('  one two\n\tthree  `four.md` — five → six\r\n'), 6);
  assert.equal(countWords('levels→placement —here'), 2);
});

test('countSentences counts sentence ends outside code spans', () => {
  assert.equal(countSentences('Put it here. Move it when its users change.'), 2);
  assert.equal(countSentences('Keep `unit.md` and `a. b` apart, e.g. in `lib/`, i.e. the pure zone.'), 1);
  assert.equal(countSentences('A limit of 1.5 lines ([Tasks](tasks.md)). Really? Yes!'), 3);
  assert.equal(countSentences('No end mark'), 0);
});

const rule = (ruleText) => `## Orders

**Rule.** ${ruleText}

**Why.** Because.

**How to check.**

- look.

**Good.**

\`\`\`
**Bad.** inside a code block does not count
\`\`\`

**Bad.**

\`\`\`
bad
\`\`\`

**Stack notes.** None.
`;

test('ruleBlock takes the Rule paragraph up to the blank line', () => {
  assert.equal(ruleBlock(rule('One line.\nAnd a second line.')), 'One line. And a second line.');
  assert.equal(ruleBlock('## Orders\n\n**Why.** No rule.'), null);
});

test('a Rule of three sentences is too long', () => {
  assert.equal(countSentences(ruleBlock(rule('Do this. Do that.'))), 2);
  assert.equal(countSentences(ruleBlock(rule('Do this. Do that. And this.'))), 3);
});

const sampleModel = {
  questions: ['Is it markup and styles only, every value and handler taken ready?'],
  imports: ['its own Presenter, child units and components, types', 'utils'],
};

const card = `## View

**Kind.** Is it markup and styles only, every value
and handler taken ready? It has no logic.

**Imports.** Its own Presenter, child units and components,
types — the row of a View in [the table of kinds](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| A list built from a constant | a constant of the file |

**Good.**

\`\`\`
good
\`\`\`

**Bad.** The View computes.

\`\`\`
bad
\`\`\`
`;

const addition = `## Type: schemas

**When.** The change holds a schema file.

**Adds.** To [Type](../../core/type.md):

- a schema lies in a file of its own.

**Good.**

\`\`\`
good
\`\`\`

**Bad.**

\`\`\`
bad
\`\`\`
`;

test('modelTables reads the questions of the kinds and the rows of both import tables', () => {
  const questions = '| Kind | The question that decides it |\n|---|---|\n| View | Is it markup? |\n';
  const places = '| Place | Imports |\n|---|---|\n| the ui-kit | utils |\n';
  const kinds = '| Kind | Imports |\n|---|---|\n| type | types |\n';
  assert.deepEqual(modelTables(`${questions}\ntext\n\n${places}\n${kinds}`), {
    questions: ['Is it markup?'],
    imports: ['utils', 'types'],
  });
});

test('cardProblems accepts a card, with or without its table of cases', () => {
  assert.deepEqual(cardProblems(card, sampleModel), []);
  assert.deepEqual(cardProblems(card.replace(/\*\*Cases\.\*\*[^]*?\n\n\*\*Good/, '**Good'), sampleModel), []);
  const place = card
    .replace(/\*\*Kind\.\*\*[^]*?\n\n/, '**Place.** Generic components.\n\n')
    .replace(/Its own[^]*?types —/, 'Utils —');
  assert.deepEqual(cardProblems(place, sampleModel), []);
});

test('cardProblems finds what a card lacks of its template', () => {
  const problems = (from, to) => cardProblems(card.replace(from, to), sampleModel);
  assert.deepEqual(problems('**Kind.**', '**Rule.**'), ['lacks the **Kind.** or **Place.** section']);
  assert.deepEqual(problems('**Imports.**', '**Place.** A place.\n\n**Imports.**'), [
    'has the **Kind.** or **Place.** section 2 times',
  ]);
  assert.deepEqual(problems('It has no logic.', 'It has no logic. None. At all.'), [
    'has a **Kind.** of 4 sentences, not one to three',
  ]);
  assert.deepEqual(problems('every value', 'each value'), [
    'has no question of the table of kinds of model.md in its **Kind.**',
  ]);
  assert.deepEqual(problems('child units', 'units'), ['has no row of an import table of model.md in its **Imports.**']);
  assert.deepEqual(problems('(../model.md)', '(view.md)'), ['has no link to model.md in its **Imports.**']);
  assert.deepEqual(problems('**Bad.** The View computes.\n\n\`\`\`\nbad\n\`\`\`', '**Bad.** The View computes.'), [
    'has no code block under **Bad.**',
  ]);
  assert.deepEqual(problems('**Good.**', 'One more case, as a paragraph.\n\n**Good.**'), [
    'has a paragraph outside its sections: "One more case, as a paragraph."',
  ]);
  assert.deepEqual(problems('**Good.**', '- one more case\n\n**Good.**'), [
    'has a paragraph outside its sections: "- one more case"',
  ]);
  assert.deepEqual(problems('**Cases.**\n\n', ''), ['has a table without **Cases.**, or **Cases.** without a table']);
});

test('additionProblems finds what an addition lacks of its template', () => {
  assert.deepEqual(additionProblems(addition), []);
  assert.deepEqual(additionProblems(addition.replace('**When.**', '**Rule.**')), ['lacks the **When.** section']);
  assert.deepEqual(additionProblems(addition.replace('schema file.', 'schema file. Or two. Or three.')), [
    'has a **When.** of 3 sentences, not one or two',
  ]);
  assert.deepEqual(additionProblems(addition.replace('**Good.**', 'A paragraph.\n\n**Good.**')), [
    'has a paragraph outside its sections: "A paragraph."',
  ]);
});

test('formatProblems finds a missing, repeated or misplaced section', () => {
  assert.deepEqual(formatProblems(rule('Do this.')), []);
  assert.deepEqual(formatProblems(rule('Do this.').replace('**Why.** Because.', '')), ['lacks the **Why.** section']);
  assert.deepEqual(formatProblems(rule('Do this.').replace('## Orders', '# Orders')), [
    'does not start with a "## <Rule name>" heading',
  ]);
  assert.deepEqual(formatProblems(rule('Do this.') + '\n**Why.** Again.\n'), ['has the **Why.** section 2 times']);
  const swapped = rule('Do this.').replace('**Why.** Because.', 'x').replace('**Stack notes.** None.', '**Why.** B.\n\n**Stack notes.** None.');
  assert.deepEqual(formatProblems(swapped), ['has the sections out of order: Rule, How to check, Good, Bad, Why, Stack notes']);
});

// --- The plugin's files ---

test('every budgeted file exists, and every file on disk has a budget', () => {
  const onDisk = filesOnDisk();
  const missing = Object.keys(budgets).filter((f) => !existsSync(join(pluginRoot, f)));
  assert.deepEqual(missing, [], 'budgets for files that do not exist: remove them from test/word-budgets.json');
  const unbudgeted = onDisk.filter((f) => !(f in budgets));
  assert.deepEqual(unbudgeted, [], 'files with no word budget: add each to test/word-budgets.json');
  const twice = Object.keys(newBudgets).filter((f) => f in oldBudgets);
  assert.deepEqual(twice, [], 'files under both "files" and "old" of test/word-budgets.json');
});

test('the groups of the new layout are within the two totals', () => {
  const all = sum(Object.values(groups));
  assert.ok(all <= totals.all, `the groups give ${all} words, over the total of ${totals.all} for the whole rule text`);
  const everyRun = sum(everyRunGroups.map((group) => groups[group]));
  assert.ok(
    everyRun <= totals.everyRun,
    `the model and the cards get ${everyRun} words, over the total of ${totals.everyRun} for what is read on every run`,
  );
});

test('the budgets of the files of the new layout are within their groups', () => {
  const used = {};
  for (const [file, budget] of Object.entries(newBudgets)) {
    if (!existsSync(join(pluginRoot, file))) continue; // reported by the test above
    const group = groupOf(file);
    if (group === null) continue;
    assert.ok(group in groups, `${file} counts in no group of test/word-budgets.json`);
    used[group] = (used[group] ?? 0) + budget;
  }
  for (const [group, words] of Object.entries(used)) {
    assert.ok(
      words <= groups[group],
      `the budgets of the group "${group}" give ${words} words, over its ${groups[group]}: shorten a file, or move words ` +
        `from another group (docs/rule-format.md, "Keeping rules short")`,
    );
  }
});

test('the model has the questions of seven kinds and the rows of two import tables', () => {
  const model = modelTables(read(`${references}/model.md`));
  assert.equal(model.questions.length, 7);
  assert.equal(model.imports.length, 14);
});

for (const [file, budget] of Object.entries(budgets)) {
  test(`${file} is within its word budget of ${budget}`, () => {
    if (!existsSync(join(pluginRoot, file))) return; // reported by the test above
    const words = countWords(read(file));
    assert.ok(
      words <= budget,
      `${file} has ${words} words, over its budget of ${budget}: shorten it (docs/rule-format.md, "Keeping rules short")`,
    );
  });
}

for (const file of filesOnDisk().filter((f) => formatOf(f) === 'rule')) {
  test(`${file} follows the rule format`, () => {
    const text = read(file);
    assert.deepEqual(formatProblems(text), [], `${file} breaks the rule template of docs/rule-format.md`);
    const sentences = countSentences(ruleBlock(text));
    assert.ok(sentences >= 1 && sentences <= 2, `${file}: its **Rule.** has ${sentences} sentences, not one or two`);
  });
}

for (const file of filesOnDisk().filter((f) => formatOf(f) === 'card')) {
  test(`${file} follows the card format`, () => {
    const model = modelTables(read(`${references}/model.md`));
    assert.deepEqual(cardProblems(read(file), model), [], `${file} breaks the card template of docs/rule-format.md`);
  });
}

for (const file of filesOnDisk().filter((f) => formatOf(f) === 'addition')) {
  test(`${file} follows the addition format`, () => {
    assert.deepEqual(additionProblems(read(file)), [], `${file} breaks the addition template of docs/rule-format.md`);
    const card = `${references}/core/${file.split('/').pop()}`;
    assert.ok(existsSync(join(pluginRoot, card)), `${file} is not named as a card: there is no ${card}`);
    assert.equal(formatOf(card), 'card', `${file} is not named as a card: ${card} is an old rule`);
  });
}

// What a stack file adds to: the card of its name, or — in a folder named as a condition — the addition.
function stackTarget(file) {
  const [, tech, condition, name] = file.match(/\/references\/stack\/([^/]+)\/(?:([^/]+)\/)?([^/]+\.md)$/);
  return { tech, target: `${references}/${condition ? `additions/${condition}` : 'core'}/${name}` };
}

for (const file of filesOnDisk().filter((f) => formatOf(f) === 'stack')) {
  test(`${file} follows the addition format and is named as what it adds to`, () => {
    const text = read(file);
    assert.deepEqual(additionProblems(text), [], `${file} breaks the addition template of docs/rule-format.md`);
    const { tech, target } = stackTarget(file);
    assert.ok(existsSync(join(pluginRoot, target)), `${file} is not named as what it adds to: there is no ${target}`);
    assert.notEqual(formatOf(target), 'rule', `${file} is not named as a card: ${target} is an old rule`);
    const stack = '`' + tech + '`';
    assert.ok(sectionBlock(text, 'When').includes(stack), `${file}: its **When.** does not name the stack ${stack}`);
    const link = target.slice(references.length + 1);
    assert.ok(sectionBlock(text, 'Adds').includes(`/${link})`), `${file}: its **Adds.** has no link to ${link}`);
    const listed = file.slice(`${references}/stack/${tech}/`.length);
    assert.ok(
      read(`${references}/stack/${tech}/README.md`).includes(`(${listed})`),
      `${file} is not listed in the README of its stack`,
    );
  });
}

test('the model, the cards and the additions say "stateful logic", never "hook"', () => {
  const texts = filesOnDisk().filter(
    (f) => f === `${references}/model.md` || f.startsWith(`${references}/core/`) || formatOf(f) === 'addition',
  );
  assert.deepEqual(
    texts.filter((file) => /hook/i.test(read(file))),
    [],
    'core texts that say "hook": the word belongs to a stack',
  );
});
