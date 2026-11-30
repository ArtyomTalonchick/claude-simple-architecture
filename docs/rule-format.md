# Rule format

Every text of the rules has a fixed shape, so the agent reads each one the same way and a review can check each
one the same way.

The rules are being rewritten as a model: one page, [model.md](../skills/simple-architecture/references/model.md),
with a short **card** per kind of code and per place, and **additions** for the rare cases. A core file written as
a list of cases — a **rule** — stays as it is until its card replaces it.

## Where the texts live

Under `skills/simple-architecture/references/`:

- The model: `model.md`. Every card comes from it.
- Cards: `core/<kind or place>.md`, named as the kind or the place in the singular — `view.md`,
  `plain-function.md`. Read on every run.
- Additions: `additions/<condition>/<card>.md` — the folder named as the condition, the file as the card it adds
  to. Read only when the condition holds.
- Stack files: `stack/<tech>/<card>.md`, named as the card they add to, next to the stack's `README.md` with
  its list of files. One that adds to an addition lies as the addition does:
  `stack/<tech>/<condition>/<card>.md`. Read only when the project declares the stack — one in a folder named as
  a condition, only when that addition is read too.
- Core rules not yet replaced by a card: `core/<rule>.md`.

A core text names no technology — no library, framework or tool. A text that needs such a name to make sense is a
stack file: the kind is "stateful logic" in the core and a "hook" only in a stack.

## Card template

A card says what one kind of code or one place is. It states nothing the model states, but for the two lines it
copies: the question and the row. Copy this block; **Cases.** is the only section that may be left out.

````markdown
## <Kind or place>

**Kind.** The question of the kind, copied from the table of kinds of the model. Up to two more sentences: what
the question leaves open.

**Imports.** The row of the kind or of the place, copied from an import table of the model, with a link to
[the model](../model.md).

**Cases.**

| Case | Answer |
|---|---|
| <a case the definition does not settle by itself> | <the answer, in one line> |

**Good.**

```
<short generic example>
```

**Bad.**

```
<the same example, broken>
```
````

A card of a place starts with **Place.** instead of **Kind.**: what the place holds, in one to three sentences.

A card has one Good and one Bad, and no paragraph outside these sections. Another card is linked to, never
repeated.

## Addition template

An addition is a text read by condition: it holds the cases that most changes do not have — an app with no UI,
several apps, a schema. Its condition is something the reviewer can check before it reads the rules: a value of
the project's config, or a kind of file in the change. An addition adds to one card and never overrides the model.

````markdown
## <Card>: <the case>

**When.** The condition, in one or two sentences.

**Adds.** What the case adds to [the card](../../core/<card>.md): a paragraph or a list.

**Good.**

```
<short generic example>
```

**Bad.**

```
<the same example, broken>
```
````

An addition may have a **Cases.** table after **Adds.**, as a card has. A condition that adds to two cards has two
files in its folder.

## Stack file

A stack file says what a technology adds to one card: the names the card's cases have in that technology's code,
and the cases only that technology has. It is written by the addition template, and:

- its name is the card's — `stack/react/view.md` adds to `core/view.md`, and
  `stack/zustand/closed-store-access/store.md` to `additions/closed-store-access/store.md`;
- its heading is `## <Card>: <the technology>`;
- its **When.** names the stack, in backticks as the config does — and the condition of the addition, when it
  adds to one;
- its **Adds.** links to the card or the addition it adds to;
- it states nothing the card states. A case of the card is named again only to say what it is in that
  technology's code.

The stack's `README.md` lists every file of the stack, and says so when the stack is a UI stack.

## Rule template

For a core rule until its card replaces it. Fill in every section; a section with nothing to say gets "None." —
it is not removed.

````markdown
## <Rule name>

**Rule.** One or two sentences in the imperative: what the code must do or must not do.

**Why.** The problem the rule prevents, in one short paragraph.

**How to check.** Concrete steps the agent can follow on a diff or a file:

- what to look for (imports, file locations, names);
- what counts as a violation.

**Good.**

```
<short generic example that follows the rule>
```

**Bad.**

```
<the same example, broken in the way the rule forbids>
```

**Stack notes.** Links to the stack files that add to it, or "None."
````

## Writing a text

- Plain, short English. One rule, one idea; split a rule that needs "and also".
- Examples are generic: names like `orders`, `user-profile`, `PriceLabel` — never a real project.
- Good and Bad show the same case, so the difference is the rule itself.
- "How to check" must be something the agent can actually do from code, not a matter of taste.

## Adding a case

A new case never adds a paragraph to a card. It goes to the first of these that fits:

1. **A decision in [questions.md](questions.md)** — the model and the card already answer the case, and the answer
   only had to be worked out. No rule text changes.
2. **A line of a table** — the case is met in any project and the card does not settle it: one line in the
   **Cases.** table of the card. A case that changes what a kind is or what a place imports changes the table of
   the model, and the card copies it.
3. **An addition** — the case is met only under a condition: a new addition, or a line in an existing one.

## Keeping rules short

Every fix adds text, so the text is held short by two totals, a budget per file and a review.

- **The totals.** The whole rule text — the skill, everything under its `references/` and the reviewer agent — is
  at most 17,000 words. What is read on every run — the model and the cards — is at most 7,000. The repository's
  `README.md` has a budget and is outside the totals.
- **The budgets** are in [test/word-budgets.json](../test/word-budgets.json), the one place for them. `groups`
  splits the totals:

  | Group | Words |
  |---|---|
  | `model` — `model.md` | 1,250 |
  | `kinds` — the seven cards of kinds, 400 each | 2,800 |
  | `places` — the cards of places | 2,800 |
  | `additions` | 3,400 |
  | `stacks` — the stack files and their READMEs | 3,500 |
  | `reviewer` — the reviewer agent | 1,500 |
  | `skill` — `SKILL.md` | 800 |
  | `config` — `references/config.md` | 750 |
  | `coreReadme` — `core/README.md` | 200 |

  `files` gives each file of the new layout its budget; the budgets of a group's files fit the group. `old` holds
  the files not yet rewritten, each with the budget it had: they are outside the totals, and a core file listed
  there is checked as a rule, not as a card. The change that rewrites a file moves it to `files`, and the change
  that removes one removes its line.
- **The test.** `node --test` fails when a file is over its budget or has none, when the groups are over a total,
  when the files of a group are over the group, when a card, an addition, a stack file or a rule breaks its
  template, when a stack file is not named as what it adds to, and when a core text says "hook". Words are counted
  as `LC_ALL=C wc -w` counts them.
- **Raising a budget.** A change that takes a file over its budget shortens the file in the same change. A budget
  is raised only inside the two totals: within its group, or with words taken from another group in the same
  change. A total is never raised. The reason of a raised budget is written in
  [CHANGELOG.md](../CHANGELOG.md), in the line of the change.
- A statement stands in one place; another text that needs it links to it and does not repeat it. An example case
  is shown once, and a README only lists the files.
- Before each release, the texts added since the last one are read again, and what repeats or no longer applies
  is removed.

## How a rule is added

1. **Ideas.** The ideas are discussed until each one is either a part of the rules (the model, a card, an addition
   or a stack file), a principle, or dropped.
2. **Issue.** The agreed ideas go into a GitHub issue: what each text is about and where it goes. One issue may
   cover a set of related texts; the details are settled while they are written.
3. **Text.** Each text is written by its template above, in the right file. Questions that come up while writing
   it go to [questions.md](questions.md). The change gets a line under `## [Unreleased]` in
   [CHANGELOG.md](../CHANGELOG.md).
4. **Release.** The text ships with the next version: the changelog entries move under the new version and the
   plugin version is bumped.
