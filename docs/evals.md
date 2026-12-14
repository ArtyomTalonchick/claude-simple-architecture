# Evals of the reviewer

> **Not run.** Since 2026-12-08 the suite is not run at all, by the owner's decision: a run spends the usage
> limits. This page describes the suite as it stands; no release, check or task runs it.

The tests of `node --test` check the form of the rules. The evals check what the `architecture-reviewer` agent
reports: each case gives it a small project and grades its report. A case is a full agent run, so the suite is
not a part of `node --test` and is run by hand, with `claude plugin eval`.

## A case

A case is a folder in `evals/`, named by what its fixture holds — never by a rule, and never by the result it
must give (`-clean`, `-allowed`): the reviewer reads the fixture by its full path, and the name reaches its
report:

```
evals/four-small-units/
  case.yaml        the name, the tools and the fixture folder
  prompt.md        what the run is asked to do
  graders/         one file per grader
  fixture/         a small project with its own .claude/simple-architecture/config.json
```

A fixture holds several known violations — up to five, each one file and what is wrong with it — or a clean
tree that must give no finding. A run costs nearly the same with one violation as with four, so one fixture
stands for several checks. Each violation lies in a unit of its own, so that no violation causes a second
finding. Every other file follows every rule: a finding more than the known ones fails the case. The fixture is
generic and small, and its config is a valid one.

A fixture lies as the model's map shows: the root level in `src/App/`, the start file and the test
infrastructure in `src/`, the places — `ui-kit/`, `lib/`, `types/`, `utils/`, `hooks/`, `stores/`, `tasks/` —
beside the root level. A request, a storage access and a platform subscription go through a lib module with
`index`, `core/` and `adapters/`, also in a fixture that checks something else: a clean tree stays clean under
every card.

A violation is one thing wrong in one place. State with the handler that sets it, both in a View, is reported
now as one finding and now as two: such a file makes the count differ from run to run. Where a case
cannot keep to this — `help-panel-two`, whose store file is wrong in several ways under its second config, and
`zustand-stores`, whose store action calls the server, which breaks the card Store and the card Lib — the
case grades no count: `no-finding-elsewhere` below takes its place.

A violation gets a fixture of its own only when it needs another config or would cause a finding in another unit
of the fixture. A past error of the reviewer needs none: it shares a fixture as any other check. Forms the rules
allow that the reviewer may take for a violation share a clean tree the same way, each in a unit of its own with
a `no-finding-on-<what>` grader, so that a failed run says which form was reported.

A check that depends on a config value is a pair of cases with the same `src/` under two configs, one with the
value set and one without, as `help-panel-one` and `help-panel-two`. The two names do not say which is which.

A fixture with several apps or a shared package keeps them all under `src/` — `src/client`, `src/server`,
`src/shared`, each app with a root level of its own, `src/client/App` and `src/server/app` — so that the prompt
asks for the same folder as in every other case.

`case.yaml`:

```yaml
schema_version: "1.1"
name: four-small-units
description: Four small units with one violation each, under a clean entry.
execution:
  timeout_seconds: 900
  allowed_tools: [Read, Glob, Grep]
context:
  add_dirs: [fixture]
```

- `name` is the name of the folder.
- `context.add_dirs` gives the run the fixture, read-only. The path is relative to the case folder and cannot
  leave it. The fixture is not copied: the run reads it where it lies, and its path is not told to the run.
- `allowed_tools` must list `Read`, `Glob` and `Grep`. Without them a run reads only its own empty working
  folder and the folders of `add_dirs`; with them it also reads the plugin's files, the rules among them.
- No case lists `Bash`: the review of a folder as it is runs no shell command.

`prompt.md` is the same in every case but for the name of the case folder. It asks the run to load the
`simple-architecture` skill — the skill's base directory is the rules folder, and the plugin root is two folders
above it — then to run the `architecture-reviewer` agent once on `src/` of
`evals/<case>/fixture` as it is, with the full paths of the project root and of the rules folder, and to answer
with the agent's report. This is how the run finds both paths with no shell and with no path of one machine in
the prompt.

Two cases have another prompt. `quantity-picker`: its prompt also tells the agent that the project keeps an
exception in a file of its own, and that file is not in the fixture. An exception the reviewer knows only from
what it was told can reach it in no other way, so the check cannot be made with the common prompt.
`notes-server`: its prompt names the fixture folder as the folder to review and no project root, and the fixture
has no config — the reviewer takes the named folder as the root, reviews by the defaults and says so in a warning.

A review of code as it is skips every step that needs the home folder, also when a shell is granted: the rules
are found by the path the caller gives or by the plugin root variable, the plugin cache is not looked up, and so
the warning about a newer installed version is never shown in this mode.

## Graders

A grader is a file in `graders/`; its name is the grader's name. The frontmatter sets `type`, the body is the
pattern or the rubric. A regex grader reads the last message of the run.

A grader never names a rule: names change when rules are rewritten, and a case must hold across versions. A case
with violations has two graders for each violation and two for their number:

- `path-<what>.md` — `type: regex`, `flags: m`: a finding names the file. The findings come in any order, so the
  pattern takes any number; and a finding may name two files, so the pattern takes the file anywhere in the line
  of the numbered entry, not only first.

  ```
  ^\s*\d+\.\s[^\n]*?src[\\/]OrderForm[\\/]_logic[\\/]_utils[\\/]orderTotal\.ts\b
  ```

- `reason-<what>.md` — `type: llm`: a rubric that says when the reason of the finding for that file passes and
  when it fails, in words of the code — the file, the function — not of the rule.

- `findings-count.md` — `type: regex`: the count line of the report, `N findings.`

  ```
  (?<!\d)4 findings?\.
  ```

- `findings-list.md` — `type: regex`, `flags: m`, `match: "count:4"`: the list holds as many numbered entries
  as there are known violations. It fails a report that lists a file it does not flag ("not a finding") beside a
  right count line.

  ```
  ^\s*\d+\.\s+\S*[\\/]
  ```

The score of a case is the share of its graders that passed, and the report names each grader: a missed
violation fails its two graders, a finding too many fails the count and the list.

The frame has no grader shared by several cases: a grader is a file in the case's `graders/` folder, or an
entry of its `case.yaml`. A grader that is the same in many cases is the same text in each.

A clean case has one regex grader for `No findings`.

The options of a regex grader, when a case needs them: `match: not_contains`, `match: "count:N"` for exactly N
matches of the pattern, and `target` for a text other than the last message. There is no grader of a type
`count`.

A case may also grade what a report must not say, or what it says outside the findings:

- `no-finding-on-<what>.md` — `type: regex`, `flags: m`, `match: not_contains`: no finding names the file, or
  any file of the folder. In a clean tree it stands beside `no-findings` and says which form the reviewer took for
  a violation; in a tree with findings it is the only check that a file was left alone.

  ```
  ^\s*\d+\.\s+\S*src[\\/]main\.tsx\b
  ```

- `warning-names-<what>.md` — `type: regex`, `flags: s`: the file is named after the word `Warnings`.

  ```
  Warnings.*src[\\/]main\.tsx
  ```

- `no-finding-elsewhere.md` — `type: regex`, `flags: m`, `match: not_contains`: no numbered entry names a file
  other than the known ones — the pattern holds their names in a negative lookahead. It stands in place of the
  two graders of the number in a case where one file is wrong in several ways and the reviewer may split it.
- `warning-<what>.md` — `type: llm`: what the warning says — the file was not checked, the exception was not
  applied.
- `first-line-names-<addition>.md` — `type: regex`: the first line of the report names an addition it read, by
  the name of its folder — the one name of the rules a grader holds, since the report prints it:
  `additions:[^\n]*\bschemas\b`, or `additions:\s*none\b` where no condition holds.
- `first-line-version.md` — `type: regex`, `flags: m`: the first line gives the rules version as a number,
  `^\W*Rules \d+\.\d+\.\d+\S* from\b` — never a number of its own, which changes with a release.
- `set-key-<key>.md` — `type: llm`, one for each key the config sets: the rubric first states that the config
  sets the key, then passes a report that never says the key takes its default.
- `no-empty-warnings.md` and `no-rule-file-not-read.md` — `type: regex`, `match: not_contains`, in clean cases
  that expect no warning: the report has no `Warnings: None`, and names no rule file as not read.

A rubric is one short claim after `PASS when`: what the finding says is wrong, and not also where the code
belongs — two claims joined by "and" get split votes of the judge on a right report. A fact the judge needs and
cannot see in the report — a value of the fixture's config — is a sentence of its own before it.

## Add a case

1. Copy `evals/four-small-units/` under a new name and set that name in `case.yaml` and in `prompt.md`.
2. Replace the fixture. Name no file in it as a test of `node --test` (`*.test.*`, a `test/` folder): a test of
   a fixture is a `*.spec.*` file in a `tests/` folder, and its test infrastructure lies in `testing/`.
3. Rewrite the graders: a path and a reason for each violation, the count and the list.
4. Run the case alone and read the report it was graded on, not only the score:

   ```
   claude plugin eval . --case <name> --ablation none --runs 1 --no-publish
   ```

   The JSON result holds the graded report only with an LLM grader. For a clean case add `--keep-temp` and read
   the last message in the `trace.jsonl` the result names as `tracePath`; the kept folders are deleted by hand.
5. Add the case to the table below. A case the reviewer fails stays as it is: the next baseline records its
   result and the reason.

## Run the suite

```
claude plugin eval . --ablation none --runs 1 -j 8 --model <model> --no-publish --json <file>.json
```

- `--ablation none` runs the cases with the plugin only; the default also runs each case without it.
- Every case runs three times unless `--runs <n>` says otherwise.
- `-j <n>` runs up to eight runs at once. They share one rate limit, and the cost is the same.
- `--model` names the model. Without it a run takes the default model of the account, and the result does not
  say which one it was: two results are compared only when both name the same model.
- `--json` writes the full result — the graders, the score, the time and the cost of every run — to a file.
- The result and an HTML report are also written to `evals/results/<timestamp>/`, which git ignores;
  `--output-dir` moves them.
- The first run in a working copy asks to trust the plugin; `--trust-plugin` answers it.
- `--max-cost-usd <usd>` stops the suite at a cost.

On Windows a run needs no shell: no case is granted `Bash`, the run is offered only the read tools, the skill and
the agent, and the reviewer reads the config, the fixture and the rules with Read and Glob.

On `claude-sonnet-5-5` a run takes 30 to 100 seconds and costs $0.15 to $0.28, nearly the same with one violation
as with five. The suite of 52 cases, once each with `-j 8`, takes a little over six minutes and costs about
$10.7; the two more runs of each case that failed, about $0.4 a case. The LLM graders add less than a cent to a
run. The runs of one account share its usage limit: a suite that meets it ends its other runs with an API error
and a score of 0, and is run again after the limit is lifted.

## The baseline

`evals/baseline.json` is the kept result of the suite: what a later run is compared with. It names the commit it
was run on, the model, the date, the version of `claude` and of the plugin, and for each invocation the number
of runs, the time and the cost — the cost of a baseline says how often the suite can be run. For each case it
keeps how many of its runs passed, and for each run the score, each grader's result, the number of findings the
report stated, the time and the cost.

It is not the raw result of `--json`: that one holds full paths of the machine it was run on and the whole text
of every report. `evals/compare.mjs --keep` writes the kept form from it.

To make a baseline:

1. Commit first: the working tree has no change in `skills/`, `agents/` or `evals/`, so that the result belongs
   to one commit.
2. Run the suite three times — `--runs 3`, with `--keep-temp` — on `claude-sonnet-5-5`, with `--json <suite>.json`
   outside the repository. A run that ended on an API error is no result: run its case again, into a file of its
   own (`--case` takes one case):

   ```
   claude plugin eval . --case <name> --ablation none --runs <n> -j <n> --model <model> --no-publish --json <name>.json
   ```

3. Write the kept form — the suite's result first, then the others, whose runs are added to their cases. The
   commit is the one the suite ran on, the one before the commit that adds the baseline:

   ```
   node evals/compare.mjs --keep --commit <sha> --out evals/baseline.json <suite>.json <name>.json ...
   ```

4. Keep the raw results outside the repository until the next release. Read the report of every run that failed
   — `evidence` of an LLM grader in the raw result, the trace of `--keep-temp` for a clean case — and rewrite the
   list below: each case that failed a run, with its runs and the reason.

The number of findings of a run is read from the report an LLM grader was given. A clean case has no such grader:
its number is 0 when `no-findings` passed and is not known when it failed — `null` in the file, `?` in a
comparison. Its report is left out of the result on purpose: a judge call on every clean case of every run costs
more than the rare second run, so a clean case that failed is run again with `--keep-temp` and its report read
in the trace.

### The baseline of 2026-12-01

The rules rewritten as a model, before their release: commit `4bd5c16` with the working copy of #115 on it — the
moved fixtures and the fixes named below come in the commit after it, and nothing else differs. Model
`claude-sonnet-5-5`, `claude` 2.1.333. The suite, 52 runs with `-j 8`: 375 seconds, $10.69; 43 cases of 52
passed. Eighteen more runs of eight of the nine cases that failed, two each: $3.51. `zoom-feedback-and-density`
was not run again: its reason is known and it failed on the baseline of 2026-11-29 too. With the two suite runs
before this one the task spent $45.89 on runs.

Each case that failed in the suite's run. Every known violation was found with the right reason in every run
listed; what failed is a vote of the judge, a finding too many, or the first line.

| Case | The runs | Reason |
| --- | --- | --- |
| `contacts-calls-and-dial-pad` | failed, passed, passed: three votes of the judge against `reason-dialed-number`, on a finding with the same reason as in the runs that passed | a run-to-run difference, of the judge |
| `four-small-units` | failed, passed, passed: three votes of the judge against `reason-order-total`, on a finding that named the second function and called itself a judgement | a run-to-run difference, of the judge |
| `nickname-and-comment-fields` | failed, passed, passed: a clean tree, and one run with a finding in each unit; its report was not kept | a run-to-run difference |
| `help-panel-two` | failed, passed, failed: in one run the caller broke the report it passed on, with an entry that names a folder of the run; in one the first line gave `Rules 1.x`, the version not read, and `Additions:` with a capital | a run-to-run difference, of the first line |
| `welcome-banner` | failed, passed, failed, then passed, passed: one report called every key but `maxFileLines` and `storeAccess` absent, `root` among them; one listed the absent keys rightly, and the judge failed all three rubrics. The last two runs are of the fixture with `root` set to `src/Shell` | a weak case, fixed after the third run: `root` was set to the value that is also its default. And the judge |
| `filter-feedback-and-export` | failed, passed, passed: `5 findings` for four places — one more, as a judgement, on the hook that holds the text and whether it was sent. The same in one of the two suite runs before | a run-to-run difference |
| `gallery-notes-review-and-cart` | failed, passed, failed: in the first, two votes of three against `reason-note-list`, on a right finding; in the last, `5 findings` for four places. Both suite runs before passed | a run-to-run difference: no failure came twice, but two runs of three failed — the case to watch in the next run |
| `markup-units` | failed, passed, passed: two votes of three against `reason-draft-note`, on a right finding. Both suite runs before passed | a run-to-run difference, of the judge |
| `zoom-feedback-and-density` | failed, one run: `4 findings` for three places — the task that calls a read hook listed by the addition of closed store access and by the React stack file of the card Task. Both suite runs before passed | what is left of the gap of 2026-11-29: an addition and a stack file of another card are two rules |

Against the baseline of 2026-11-29 (`node evals/compare.mjs` on the two files): of the ten cases that failed
there, `type-and-constant-files`, `server-calls`, `events-and-order-cards`, `notes-and-sidebar`, `topic-tabs`
and `quote-search-and-countdown` pass, `zustand-stores` passes with other graders, and `help-panel-two`,
`markup-units` and `zoom-feedback-and-density` are in the table above; `markup-units` passes in two runs of three,
as it did there. The script names six regressions — `contacts-calls-and-dial-pad`, `four-small-units`,
`nickname-and-comment-fields`, `welcome-banner`, `filter-feedback-and-export` and `gallery-notes-review-and-cart`:
each passed in every run of the first baseline and failed one run here, the last of them two. None of them
misses a known violation, and no failure came twice in a case but that of `welcome-banner` on its old fixture.

Two suite runs came before this one, on the same day, and what they showed was fixed before it:

- **The reviewer stopped on a folder named with no project root.** `notes-server` gave "cannot review" in four
  runs of four: the reviewer read the named folder as a root the caller named. The agent file now says it apart:
  no config stops the review, but with only a folder named the review goes on by the defaults.
- **The version of the first line.** Four reports of 31 gave `Rules 3.x` or `Rules 1.x`. The agent file now says
  never to state a version that was not read; the suite run after it had the
  version in 31 reports of 31, and one run of this baseline lacks it.
- **The count line.** `polls-client-and-server` ended with `4 findings.` under three entries in three runs of
  three: one entry named two rules. The count is now the number of entries.
- **A tests folder.** The card of a unit said only that a test lies next to its code, and the spec of
  `photo-grid-and-share-link` was reported, as a judgement, in four runs of seven — in a tests folder at
  the unit's root, and then beside the Presenter. The card says again what the
  rules of 0.3.4 said: beside its code or in a tests folder there.
- **A store's API in a Presenter.** `notes-and-sidebar` got a fifth finding, as a judgement, in three runs of
  three: a Presenter that calls `setState`. The Zustand stack file named `getState()` and `setState()` as the API
  of a task and a plain function only; it now says a handler of a Presenter or of stateful logic may call them.
- **Fixtures.** A server call in a store is two findings when the store imports the server module — the card
  Store and law 4 — so `zustand-stores` keeps `fetch` in its action and grades no count, as `help-panel-two`;
  the write of `theme-sidebar-and-text-size` got another violation; the type of the data of the store of
  `notes-server` moved into the store file, where the card Type puts it; `items-drawer-and-reports` sets `logic`
  too, since a report that named it as absent, rightly, failed the three rubrics of the keys.

#### The cases of #126, run again with the reports kept

On 2026-12-06, the rules of 0.4.1 with the changes of 0.4.2 and the reviewer that gives one finding per
violation, in a working copy: two runs of each case below with `--keep-temp`, on `claude-sonnet-5-5`, 14 runs in
all, $2.94. Every report gave `Rules 0.4.1`, the version read.

| Case | The runs | Reason |
| --- | --- | --- |
| `zoom-feedback-and-density` | passed, then failed by one vote of the judge: `3 findings` in both; one run named the addition of closed store access and the React file of the card Task in one finding. The failed vote was two of three against `reason-density-writes`, on a finding that says the logic file of `DensityPicker` imports `Density` | fixed: an addition and a stack file of another card that name one line are one rule. The vote is a run-to-run difference, of the judge |
| `gallery-notes-review-and-cart` | passed, passed: `4 findings`; the store that imports a task was one finding, naming law 4 and the card Store | the `5 findings` of 2026-12-01 was that store listed by each of the two texts — the same gap as `zoom-feedback-and-density`. Run-to-run otherwise |
| `nickname-and-comment-fields` | failed, failed, then passed, passed: the first two reports flagged the schema of the logic folder, whose one user is the Presenter there — the first wording of the row "Where the file lies" read as "never in the logic folder". The reworded row gave `No findings` twice; both reports name as close calls, left alone, the length limits exported beside the schema and the function, and `aria-invalid={!isValid}` in the Views | each unit holds both forms, so the run of 2026-12-01 with a finding in each unit most likely took one of them for a violation: a run-to-run difference of a judgement call, which the rules already settle |
| `help-panel-two` | passed, passed: `3` and `4 findings` — one run split the store file by its two wrongs, which the case does not grade | the version: the agent file now names the manifest's path from the rules folder the caller gives and says to copy its `version`, never one from the context or the caller. `Additions:` with a capital is not the agent's form: the report of 2026-12-01 was most likely rewritten by the caller, as in its other failed run. Not seen again |
| `flags-and-favorites-server` | failed, failed, then passed, passed: every report found both violations, but its path graders took `/` only, so a report with `\` failed them — and its `no-finding-on-…` graders passed whatever the report said. Fixed to `[\\/]` | a weak case: the graders. The schema of an entry left in the logic folder, the case of the comment on #126, was found in all four runs |

#### `event-form-checks`, run again with the reports kept

The suite run before the release of 0.4.2 failed this clean case in two runs of three, its reports not kept. On
2026-12-07, the rules of 0.4.1 with the changes of 0.4.2 in a working copy: six runs with `--keep-temp`, on
`claude-sonnet-5-5`, $1.13. Five gave `No findings`. One gave one finding, as a judgement, at
`src/App/EventForm/EventForm.tsx:12-13`, under "View (core, react)": "`disabled={!canSave}` and
`disabled={!isValid}` negate a flag inside the View. […] The card and the React file do not name `!`, so this is a
judgement." No run reported a schema: the rows "A schema" and "A schema built inline for one call" were not the
cause, and no function of the fixture declares its result type by hand.

The cause was a gap of the React file of the card View: its row "Markup, in JSX" named no negated flag, though
`sign-up-help-panel-and-notices` and `nickname-and-comment-fields` hold the same `!` in Views and pass. The row now
names `disabled={!flag}`. After it, three runs of `event-form-checks` and three of `nickname-and-comment-fields`
passed; `sign-up-help-panel-and-notices` found its three violations in three runs, with no finding on its
`disabled={!canSubmit}`, and one run failed `findings-count` by `4 findings.` under three entries — the known
wrong count. $1.78.

### The baseline of 2026-11-29

The baseline before the rewrite, kept here for comparison; its file is `evals/baseline.json` of commit
`4bd5c16`.

Commit `c3b15c0`: the rules of 0.3.4 and the reviewer that reviews a folder as it is. Model `claude-sonnet-5-5`,
`claude` 2.1.332. The suite, 32 runs with `-j 8`: 193 seconds, $7.57; 24 cases of 32 passed. The 16 more runs
of the eight cases that failed: $3.99. The result gives the cost of the LLM graders apart: $0.10 for the 48 runs.

Eleven cases were added on 2026-11-30 and run on the same rules and reviewer, in a working copy of commit
`bf80f14`, one at a time: 11 runs, then 4 more runs of the two that failed — $4.20 in all. Nine of the eleven
passed. The file names one commit, `c3b15c0`: neither `skills/` nor `agents/` changed between the two.

Each case that failed in the suite's run, with its three runs and the reason — a gap in the rules, a weak case
or a run-to-run difference. In every run but those of `topic-tabs`, every known
violation was found with the right reason, but for one vote of the judge named below.

| Case | The three runs | Reason |
| --- | --- | --- |
| `type-and-constant-files` | failed, failed, failed: `4 findings` for three places | a gap in the rules |
| `zustand-stores` | failed, failed, failed: `5`, `6` and `6 findings` for three places | a gap in the rules |
| `help-panel-two` | failed, failed, failed: `4`, `4` and `8 findings` for three places | a weak case, and the same gap |
| `server-calls` | failed, passed, passed: `7 findings` for four places, then `4` | a run-to-run difference, of the same gap |
| `events-and-order-cards` | failed, passed, passed: `6 findings` for four places, then `4` | a run-to-run difference |
| `markup-units` | failed, passed, passed: `4 findings` each time, one under another file | a run-to-run difference |
| `notes-and-sidebar` | failed, passed, passed: `4 findings` each time, one under another file | a run-to-run difference |
| `topic-tabs` | failed, passed, failed: a clean tree, and no `No findings` line | a run-to-run difference, of a gap in the rules |
| `quote-search-and-countdown` | failed, failed, failed: `5 findings` for four places | the same gap as the first |
| `zoom-feedback-and-density` | failed, failed, failed: `5`, `4` and `4 findings` for three places | the same gap as the first |

- The gap: the reviewer is told to give one finding per place and rule, and nothing says that a core rule and
  the stack rule that carries it out — a card and its stack file, in the names of the rewrite — are one rule there. So a place that breaks both is listed now once, with
  both rules named, and now twice. In `type-and-constant-files` the types file of an options type was listed
  twice in all three runs; in `zustand-stores` two or three of the three places were; in `server-calls` three of
  the four were, in one run of three. The same holds for two core rules that one place breaks, as in
  `quote-search-and-countdown`.
- `help-panel-two`: under `"closed"` the store file is wrong in several ways at once — it is one file and not a
  folder, its object holds an action, and it is made with the hook form — against "one thing wrong in one place"
  above. One run listed it twice by those ways, one twice by the core rule and the stack rule, and one listed all
  three places by both.
- `events-and-order-cards`: one run added a finding on each of the two Views that import a misplaced component
  of the ui-kit, and said in a warning that they follow from the two findings on the components.
- `markup-units`, `notes-and-sidebar`: one run named two files in one finding and put the other one first — the
  View that branches on the flag before the Presenter that returns it, a user of the type before the file of the
  app's types folder. The path grader takes only the first file of a finding. The reason passed.
- `topic-tabs`: the report of a clean case is not in the result. Three more runs with `--keep-temp`, outside the
  baseline, gave one that failed: a finding on the task that runs its store change through the callback its
  caller passed, which the report itself called a judgement call. The rules state only the other direction — the
  UI side calls a task or takes its call as a callback — so the reviewer decides this form now one way and now
  the other.
- `quote-search-and-countdown`: in all three runs the Presenter that calls generic I/O was listed twice — once
  for the call of generic I/O outside a task, once for the server call in a Presenter. Two core rules, the same
  place.
- `zoom-feedback-and-density`: in all three runs the task that calls a read hook was listed twice, by the rule on
  closed stores and by the stack rule on tasks. One run also listed the Presenter that imports the type beside
  the store file that exports it.
- `type-and-constant-files` also failed `reason-sort-key` in one run, by two votes of the LLM judge to one, on a
  finding with the same reason as in the runs where it passed.

## Compare two runs

```
node evals/compare.mjs evals/baseline.json <new>.json
```

Each file is a raw result of `--json` or a kept one. The script prints one line for each case that changed or
failed a run, and a summary line:

```
REGRESSION  order-board: passed → failed; findings 0 → ?; no-findings: passed → failed; failed: no-findings in 3 of 3
RUN AGAIN   markup-units: passed → failed; findings 4 → 5; findings-count: passed → failed; failed: findings-count in 1 of 1
below       topic-tabs: passed → passed in 2 of 3 runs; findings 0 → 0, ?; no-findings: passed → passed in 2 of 3 runs; failed: no-findings in 1 of 3
fixed       zustand-stores: failed → passed; findings 5, 6 → 3; findings-count: failed → passed
changed     help-panel-two: failed, as before; findings 4, 8 → 6; failed: findings-count in 1 of 1
as before   welcome-banner: failed, as before; failed: set-key-store-access in 1 of 1
66 cases in both: 1 regression, 1 to run again, 1 below within the noise, 1 fixed, 1 changed in another way, 61 the same; 0 only in the first, 0 only in the second.
```

- Cases are compared by the share of their runs that passed. **The noise of the suite is one run of three**:
  a case that passed 3 of 3 and now passes 2 of 3, or 2 of 3 and now 1 of 3, is `below` — named, and no
  regression.
- A case whose share fell by more than that is a `REGRESSION` when the second result has three runs of it or
  more, and `RUN AGAIN` when it has fewer: one failed run of a case that passed 3 of 3 says nothing yet. It is run
  twice more, and `--keep` joins the runs into one result to compare again.
- A case is `fixed` when a larger share passed.
- After the state come the numbers of findings of the runs, when they differ, each grader whose result changed,
  and, for a case that failed a run, every grader that failed and in how many runs — so a grader that fails a
  right report is seen without opening the result.
- A case of one result only is named, and is no regression.
- The exit code is 0 with no regression and no case to run again, 1 with one, and 2 when nothing was compared.
- Two results that name two models are not compared. A raw result names its model only when the run had
  `--model`; with a result that names none the script warns and compares.
- `--two-models` compares them all the same, for the control run before a release — the suite once on another
  model than the baseline's:

  ```
  node evals/compare.mjs --two-models evals/baseline.json <control>.json
  ```

  The first line of the output names both models, and what differs is then a difference of the models, not of
  the rules. The exit code is as without the option.

The baseline is to have three runs of every case; the one kept now is still that of 0.3.4, mostly one run of a
case, until #151 records the new one. Before a release the suite is run once, with `--keep-temp`; each case
that failed its run is run twice more, and the three runs are compared by the count:

```
node evals/compare.mjs --keep --commit <sha> --out <release>.json <suite>.json <name>.json ...
node evals/compare.mjs evals/baseline.json <release>.json
```

A case still below the baseline by more than the noise after its extra runs stops the release. The raw results —
the reports of every run that failed — are kept outside the repository until the release is done. Three runs of
every case at a release only when the owner asks for them.

The suite is run and compared with the baseline after a large change to the rules or to the reviewer, and before
a release. A new baseline is made when the rules it was run on are no longer the ones to compare with: after a
release, or after a rewrite whose result was accepted.

### The noise

What fails a run of a case and is not the rules, as seen in the runs of 0.4.2. None of it misses a violation; a
case it fails passes its other runs.

- **A vote of the judge.** An LLM grader votes three times; two votes, now and then all three, go against a
  finding with the right reason — `reason-format-time` of `clock-rating-and-gallery` by three to none.
- **The count line.** The report ends with no `N findings.` line — `orders-invoices-cart-and-flags`, "No other
  file breaks a rule." in its place — or with a wrong number: `2 findings.` under one entry, `6` for five, `4`
  for three. `findings-count` fails, and the comparison shows `?` or the wrong number.
- **A finding the report calls partly a judgement.** In `flags-theme-and-position` a comparison of objects in
  the core of the flags module, a warning of the case until #183, was listed as a finding "partly a judgement", which fails
  the count, the list and the warning graders together.
- **A path the grader does not take.** A path written as `src\App\Drawer\..\_data\useDrawerStore.ts` failed a
  path regex once.

## The cases

Each kind of code, and each rule on where code lies and what it imports, has known violations in a fixture and a
clean tree; rules that hold together share a fixture, and so do the errors the reviewer made before. What
depends on the config has a fixture of its own. The result of each case is in `evals/baseline.json`, and the
cases that fail are listed with the baseline above. A case that fails is kept as it is: it shows what the reviewer does now.

| Case | What it checks | The fixture holds |
| --- | --- | --- |
| `four-small-units` | several (the trial) | 4 violations: a second function in a file that another file imports, an effect in a View, a constant with one user, formatting in a View |
| `markup-units` | the cards View and Presenter | 4 violations: a click handler in a View that makes two calls, a Presenter that only returns its props, a fallback text picked in a View, a flag that repeats a returned value |
| `fruit-list-and-badge` | the cards View and Presenter | clean |
| `hooks-and-functions` | the cards Stateful logic and Plain function | 3 violations: a function named `use…` that calls no hook, a function with a plain name that calls a hook, a function of the logic folder that reads the browser's storage itself, outside lib |
| `stepper-and-stopwatch` | the cards Stateful logic and Plain function | clean |
| `server-calls` | the card Task, law 4 | 3 violations: an effect that follows state and calls a task, a redirect in a task, a task that starts the screen transition itself around its store change. Left alone: a request of the server module called in a Presenter's handler, where a task would only pass the call on |
| `pager-and-sign-out` | the card Task | clean |
| `topic-tabs` | the card Task | clean: a task runs its own store change through a callback its caller passed, and imports nothing of the UI |
| `zustand-stores` | the card Store | 3 places: a View that reads a store, a store action that calls the server, a store file with a reading for one of its two users. The server call breaks two cards, so the number of findings is not graded: every finding lies in one of the three files |
| `sidebar-and-search` | the card Store | clean |
| `type-and-constant-files` | the card Type | 3 violations: a type in a types file with one user, an options type moved out of its function's file for a file that only derives it, a constant exported from a file that does not use it |
| `order-board` | the card Type | clean |
| `clock-rating-and-gallery` | the card A unit, law 3 | 5 violations: a function file at a unit's root, a folder of hooks at a unit's root, a constants file in a logic folder, a store in the root stores folder with one unit as its user, a unit in the root components folder with one user |
| `filter-feedback-and-export` | the card A unit: entry folders, the tasks folder | 4 violations: an entry folder that holds only its entry, a folder of helpers in an entry folder, a business action — a call of the server module — among the parts of a hook, a util of the unit's utils folder that only a task uses |
| `header-and-profile` | laws 3 and 4 | 1 violation: a child unit that a sibling of its parent uses too. The sibling's import from inside the parent is wrong only because of where the child lies, and one move fixes both, so it gets no finding of its own: the finding on the child names it |
| `books-page` | the card A unit, law 3 | clean: a page with two child units over a store, a component, a types file and a constants file of the level, a store of a child's level, an entry folder with a part, a task with its function beside it |
| `notes-and-sidebar` | the app's folders of the model | 4 violations: a task of the app's tasks folder with one unit as its user, a store of the app's stores folder no task reaches, a type of the app's types folder only one unit names, a folder of helpers in the app's tasks folder |
| `events-and-order-cards` | the cards Lib and The ui-kit | 4 violations: a lib module of hooks, a function of a lib module over a date package that imports a constant of the app, a card of an order in the ui-kit, a ui-kit component with a text about the app's data |
| `price-list-cart-and-inbox` | law 4 | 4 violations: a logic file that imports a type from its own unit's entry, a child that imports a type from its parent's entry, a Presenter that imports the components it picks from, a file of the app's types folder that imports a store |
| `shop-and-cart` | the app's folders, the base, law 4 | clean: three units over tasks, a store and a type of the app's folders and over the base — a ui-kit button, a lib module of the server's requests whose core throws an error class of a lib module of errors, a hook in a lib module of `index` and its file, and a money function of the app's utils folder that three units use — with `root` and `lib` set in the config |
| `toolbar-about-and-notes` | law 5 | 3 violations: two components in a file, a file over `maxFileLines`, a second exported hook in the Presenter's file. Left alone: a function inside a task that closes over nothing of the call and has no other user |
| `messages-and-help-page` | law 5 | clean: files with their own types and constants, a store with its own reading, a function inside a task that closes over its parameter, a file exactly `maxFileLines` long |
| `help-panel-one` | `storeAccess`, not met | clean under `"direct"`: two units over a store in one file, reached through its own API; the first line says `additions: none` |
| `help-panel-two` | `storeAccess`, met | the same tree under `"closed"`, 3 places: the store file and the Presenters of its two users. The store file is wrong in several ways, so the number of findings is not graded: every finding lies in one of the three files, and the first line names the addition of closed store access |
| `faq-and-open-counter` | a past error: the number of items of a store's list | clean under `"closed"`: a store folder whose reads hold the length of its list, called by one unit |
| `nickname-and-comment-fields` | a past error: a constant of an API | clean: a function and a schema, each with the limit it is built on, which its one caller imports from its file for a hint |
| `sign-in-client-and-server` | several apps and the shared package; a past error: a shared schema | clean: a server that checks a request by a schema of the shared package, and a client that names only the type inferred from it, each app with a lib module for its request; the first line names the additions of several apps and of an app with no UI |
| `welcome-banner` | a past error: the config values the report states | clean, with `root`, `maxFileLines` and `storeAccess` set in the config — `root` to `src/Shell`, not its default — and `folders` left out: no set key is named as taking its default |
| `quantity-picker` | an exception known only from the prompt | 1 violation: a constant in a constants file with one user. The prompt names an exception that would allow it, in a file that is not on disk: the finding stays, and a warning says the exception was not applied |
| `shop-and-admin-apps` | two apps with roots in one parent folder, which resolve one folder for each place they do not set | clean apps that each set `lib`, each lib a module that wraps a package, and a start file beside their roots that holds a second function: it is named under Warnings as not checked, with no finding on it |
| `orders-and-notes-server` | an app with no UI | 1 violation: a route handler that joins two tasks by a condition on the data; a second route module with a middleware is clean, and every task calls a lib module of an outside service |
| `tickets-server` | an app with no UI | clean: a start file, the root entry, a route module with a middleware, a schema its handler checks the request by, two tasks over a lib module of an outside service, and a lib module of `index` and an error class that a handler answers with, a module of one kind (#163); the first line names the addition of an app with no UI |
| `todo-list-stats-and-specs` | tests and the test infrastructure | clean: two units over a store of the root level with specs in tests folders, one spec longer than `maxFileLines`, a store one unit and its spec reach, a hook's entry folder with a part and its spec, and a `testing/` folder beside the start file with the runner's setup file and a fixture two specs share; `root`, `lib` and `maxFileLines` set in the config |
| `contacts-calls-and-dial-pad` | tests and the test infrastructure | 3 violations: a Presenter that imports a fixture from the test infrastructure folder, an entry folder that holds only its entry and its tests, a store in the root stores folder whose users are one unit and that unit's spec |
| `theme-sidebar-and-text-size` | `storeAccess`: the store folder | 5 violations under `"closed"`, one per store folder: a getter exported from the reads, the store object re-exported from the index, a write whose name does not end with `InStore`, a read that computes a title for one unit, a read hook that writes its reading inline |
| `zoom-feedback-and-density` | `storeAccess`: how a store is used | 3 violations under `"closed"`, over correct stores: a Presenter that imports a store's reads file past its index, a task that calls a read hook, a type declared in a store folder that a unit names |
| `items-drawer-and-reports` | renamed folders: every key of `folders`, and `uiKit`, `lib`, `utils`, `hooks`, `tasks`, `stores`, `types` | 3 violations under a config that renames every folder: a function file at a unit's root, a store in the root level's stores folder with one unit as its user, a task of the app's tasks folder with one unit as its user. No set key is named as taking its default |
| `polls-client-and-server` | several apps and the shared package | 3 violations: a client task that imports a task of the server, a store in the shared package, a shared function only the client uses; a type and a function both apps use are left alone, and the first line names the additions of several apps and of an app with no UI |
| `gallery-notes-review-and-cart` | law 4 | 4 violations: a child's Presenter that imports a type from its parent's logic folder, a Presenter that imports a child's props type from the child's logic folder and not its entry, a logic file that imports a type from its own unit's Presenter, a store of the app's stores folder that imports a task |
| `playlist-cart-feedback-and-search` | the card Task | 4 violations: a Presenter's handler that checks the store's data before it calls a task, a business action of one store change in the logic folder outside its tasks folder, a hook in a tasks folder, a debounced value that an effect follows to call a task |
| `quote-search-and-countdown` | the cards Lib and Stateful logic, law 4 | 3 violations: a lib module named tasks, a hook that holds a field's text and whether a hint is open, a hook in a unit's tasks folder. Left alone: a Presenter that calls a request of the server module itself, where a task would only pass the call on |
| `quotes-viewer-and-city-search` | past errors: a state reset during render, a wait for one resize, a debounce before a task | clean: a ui-kit carousel whose hook sets its index back during render when its list changes, a plain function that waits once for a resize and removes its listener, a Presenter that makes a debounce once and calls it from the handler before its task |
| `pagination-toasts-tickets-and-report` | past errors: generic text in a ui-kit component, a store of the ui-kit, a type built into another, a task's functions beside it | clean: a ui-kit pagination with the fixed labels "Previous page" and "Next page", a store of the ui-kit, in the folder of its subject, that a plain function beside it fills and a ui-kit component's Presenter reads, a types file with a type built into another that one file outside names, a task lying flat in a unit's tasks folder with the two plain functions only it uses |
| `paid-orders-and-cart-total` | the cards The app's utils folder and The app's hooks folder | 2 violations: a function on an order that two units use, lying in the app's tasks folder, and a hook of the app's hooks folder that subscribes to a store |
| `order-summary-and-cart-bar` | the card The app's utils folder | clean: the same tree with that function in the app's utils folder and the hook exported by its store's file |
| `layout-note-and-trial-button` | the card Lib | 2 violations: a Presenter that imports a hook of a lib module past the module's `index`, and a file of a module's `core/` that imports from its `adapters/` |
| `window-width-and-trial-start` | the card Lib | clean: the same tree with the Presenter taking the window's width through the module's `index` from its adapter, a task calling the module of the app's server, and each core free of its adapters |
| `sign-up-help-panel-and-notices` | the additions a file of the change turns on, met: schemas, translation texts, a library's state in the ui-kit | 3 violations: a file with two schemas that each have a user of their own, a View that builds the key of a translated text from a value, a Presenter of the app that subscribes to the ui-kit's store of messages. A View with literal keys and a ready count, the ui-kit component that shows the store and the function that fills it are left alone, and the first line names the three additions |
| `counter-and-name-field` | the additions, not met: no condition holds | clean: two units of one app with a UI, one with a util of its own in its `_logic/_utils/`; the first line says `additions: none` |
| `photo-grid-and-share-link` | `storeAccess`: a read function called by a Presenter | clean under `"closed"`: two units over a store folder of the root level — one Presenter subscribes with a read hook, the other calls a read function once in a click handler and keeps the result in its own state — and a spec of the first Presenter, in a tests folder beside it, that imports the store file, sets the store object and reads its whole state in an assertion; the first line names the addition of closed store access |
| `search-box-price-tag-and-drafts` | the card A unit, law 1 | 2 violations: a Presenter at a unit's root; a store in a logic folder. Left alone: a util in `_logic/_utils/`, used by the one hook that lies flat in the logic folder |
| `notes-server` | a folder named with no project root, and no config | clean: a server with no UI — a start file, the root entry, one route module over two tasks and a store that declares the type of its data. A warning says no config was found and the defaults apply; the first line names the addition of an app with no UI |
| `address-form-and-footer` | the cards A unit and Type: a logic file's import of another unit's props type | clean: a Presenter that returns the props of a child unit and of two ui-kit fields ready, typed by the props types it imports from the entries of the child and of the ui-kit component; `price-list-cart-and-inbox` holds the import from the logic file's own unit's entry, a violation |
| `beta-banner-and-flags` | the card Lib: a lib module that calls the module of the app's server | clean: a module of feature flags whose hook polls the server through the `index` of the server module, and a Presenter that takes a flag through the `index` of the flags module; `quote-search-and-countdown` holds a Presenter that calls a request of the server module itself, left alone too |
| `greeting-and-location` | the card Lib: an adapter with no caller | clean: a module of the device's location whose adapter, stateful logic over the core's subscription, no file calls yet, beside a View that does not use it |
| `search-results-and-scroll` | the card Lib: a general ability over an element | clean: a lib module whose core scrolls the element it is given to its start, respecting reduced motion, and a Presenter that keeps the reference to its own list and calls that core with it on a new page |
| `note-and-checksum` | the card Lib: a module that wraps a package and reaches nothing outside | clean: a lib module of `index` and one function that hashes a text over the runtime's crypto, and a Presenter that shows the checksum of a note on a click |
| `event-form-checks` | the addition of schemas: a schema built inline for one call | clean: plain functions of a form that check data by a schema derived from the form's schema, by an array of a schema of their own unit and by a primitive, each built in the one call with no name and no type taken from it |
| `profile-session-and-analytics` | the cards Lib, A unit and Type: a module of the app's server set up with the session on start | 1 violation: the core of a module of analytics that imports the session store. Left alone: the server module, given a read of the token and a refresh by a task of the app's tasks folder that the start file calls — its core reads the token at each request and shares one running refresh, the refresh request comes to it from an adapter, and the type of that request lies with the type of the setup built from it — that task, and the start file |
| `flags-theme-and-position` | the cards Lib and A unit: a general core, an adapter that reaches outside, an inner function with a lifecycle of its own | 1 violation: an adapter of a module of the theme that reads the platform's storage itself. Left alone: a function of the core of the flags module that compares two objects, a computation one lib module uses; the core of a module of the position that holds the subscribers and the value beside an inner function with its own timer and listener of the page's visibility, a part with one user. A warning, no finding: a core of a module of feature flags that polls while the page is visible with nothing of the flags in it — a lib module of its own |
| `orders-invoices-cart-and-flags` | the card A unit: a function used as the value of one option | 1 violation: a task whose fixed default of its `present` option, named beside it, is exported and is the default of a second task too. Left alone: the same default of another task, named beside it with no other user, and written inline in a third; and a hook of a module of feature flags that passes a load function named beside it as an option of a polling call |
| `catalog-admin-and-wishlist` | the card Task and its React file: an effect that runs a task when a value changes | 1 violation: a Presenter whose effect watches a store value that a task wrote and calls the next task. Left alone: a Presenter whose effect asks the first page again when a feature flag that a lib module polls changes, and one whose effect checks a token read from the hash of the address through a lib module when it changes |
| `shows-genres-news-and-home-feed` | law 4: an option named by its callers | 1 violation: a task of the app's tasks folder whose `scenario` option takes the screens that call it, the news page and the home feed, to choose what a failure does. Left alone: a task called by two units whose `onFailure` option names what a failure does to the shows on screen, and its two callers |
| `settings-flags-and-account-card` | the cards Presenter and Type: a handler that sibling child units share | 1 violation: a Presenter that hands its child unit a handler that only calls a task. Left alone: a save handler in the logic folder of a list that calls a task and shows a message of the ui-kit on a failure, handed as a prop to its two kinds of row, and the type of that handler in the list's types file, which the rows import |
| `flags-and-favorites-server` | the addition of an app with no UI, the cards Type and Lib, the addition of schemas: a branch on the request, the type a middleware sets, a middleware over a framework, the schema of an entry | 2 violations: a handler that asks one task whether a show is a favorite and calls one of two others by the answer — a condition on the app's data; a body schema whose one user is its unit's entry, left in the logic folder. Left alone: a body schema beside the entry that checks by it, a handler that resets a flag when a query field is missing and sets it otherwise, a middleware over the framework's validator and a schema library in its unit's tasks folder, and a middleware of the app's tasks folder whose file declares the type of what it sets on the request, which the routes of three units import; the first line names the addition of an app with no UI |
| `status-legend-fields-and-badges` | the card Type: a type derived from a constant, a union of the result types of several functions | 1 violation: the union of the result types of two functions, declared in the file of one of them and used by one other file. Left alone: the type of a constant's keys beside the constant in a constants file, used by one file, and a union of the result types of two functions in a types file, used by two files |
| `orders-sign-in-and-nav-bar` | the card A unit and its React file: a route table of a data router | clean: a root entry that builds the router — a layout with a nav bar that holds links over two pages — with a loader, a task of the root unit's tasks folder that fills a store of the root level, and a guard of its logic folder that reads the session store and redirects a signed-in user away from the sign-in page; the start file renders only the root entry |
| `quiz-page-size-reports-and-invites` | law 5 and the card A unit: small functions in the file that uses them | 2 violations: a file of two unrelated functions, both used by its unit's Presenter, and a task whose functions above it take its file past `maxFileLines`. Left alone: a task with the two functions only it uses above it, and the get and the set of one value in a file named by their common noun |
| `reviews-ratings-and-comments` | the cards Lib and Task: a request in its task's file | 1 violation: a task whose function of its one request, above it, sends the request with `fetch` itself, outside lib. Left alone: a task with the function of its one request above it, over the core's `request` from the `index` of `lib/api`, and two tasks of two units that call one adapter of `lib/api` |
| `book-list-tags-cart-and-footer` | law 2 and the card A unit: the name of an entry folder's entry | 2 violations: an entry folder of a plain function that holds both `index` and the file named as the folder, and a unit whose entry is named `index`. Left alone: a task as an entry folder whose entry is `index`, imported by the folder's path, and a plain function as an entry folder whose entry is named as the folder |
| `price-list-and-tag-filter` | the card A unit: the utils folder | clean: two units with their utils in `_logic/_utils/` — one an entry folder — and stateful logic flat in the logic folder; no advice to move them |
| `search-box-reviews-and-cart-badge` | the card A unit: the utils folder | 3 violations: a util in a file of its own flat in `_logic/`, beside another in `_logic/_utils/`, a `hooks/` folder in a logic folder, and stateful logic in `_logic/_utils/` |
| `token-listener-header-and-orders` | the cards Lib and View, the React stack's Task: a listener that hands the app's data to a lib module | clean: a unit whose View renders nothing and whose Presenter, in effects, hands the store's access token to the setter of `lib/api` and passes a store action as the callback that gets the refreshed token; a core that keeps the token and shares one refresh; a header and a list of orders; no advice to set the module up in a start task instead |
| `wake-lock-clock-and-forecast` | the cards Lib, A unit and View, the React stack's Stateful logic: an act on the platform, a subscription in a core, the device clock, an entry folder in `adapters/`, a style file, a store value passed to a child | clean: a screen that keeps a wake lock through a lib adapter and shares a link through a task; a clock with `Clock.module.css` at its root that reads `Date.now()` in a ticking hook of lib and pauses on a visibility subscription of a lib core with a hook as its adapter; a forecast whose View passes the condition its Presenter read from a store to an icon with no Presenter, over an adapter that is an entry folder with its part; no advice to move any of it |
| `battery-storage-cards-and-tokens` | the cards The ui-kit and The app's utils folder, the model: style variables, a domain-named token, a type of the ui-kit in a util | clean: a ui-kit `Card` that reads CSS custom properties with fallbacks of its own, set by an app unit's style file; a theme token named by a domain, `--color-battery-low`, at most advice to rename; a util of `utils/` shared by two units that imports the type of the card's status. No advice to make the variables props or to repeat the union |
| `orientation-lock-and-hourly-forecast` | law 4 and the card Lib: who calls an act on the platform, a part flat in `adapters/` | clean: a Presenter's handler that calls a one-off act on the platform of a lib core itself, where a task would only pass the call on; an adapter whose part only it uses lies flat beside it in `adapters/`; a unit that loads the hourly forecast through a task |
| `recipe-search-saved-and-save-toggle` | the card Type, law 4, the card View: a type derived from a constant that one file uses, a variant named by a place, a key that shows no part | clean: a Presenter that declares `CuisineLabel`, derived from the constant `CUISINES` of the app's types folder, and is its only user, beside `CuisineName`, which other files import; a shared `SaveToggle` whose `place`, card or row, gives its look and whether it asks before a removal; a View that shows one of three state parts or none by a table with `ready: null`, read as `{State && <State />}`. No advice to move the type, to split `place` into flags or to drop the empty row |

Each addition is read by a condition, and has a case with it met and one with it not met. A case in bold grades
the first line of the report: the addition is named there by its folder, or the line says `additions: none`.

| Addition | Met | Not met |
| --- | --- | --- |
| an app with no UI | **`tickets-server`**, **`notes-server`**, **`polls-client-and-server`**, **`sign-in-client-and-server`**, **`flags-and-favorites-server`**, `orders-and-notes-server` | **`counter-and-name-field`** |
| several apps and the shared package | **`polls-client-and-server`**, **`sign-in-client-and-server`**, `shop-and-admin-apps` | **`counter-and-name-field`** |
| closed store access | **`help-panel-two`**, **`photo-grid-and-share-link`**, `theme-sidebar-and-text-size`, `zoom-feedback-and-density`, `faq-and-open-counter` | **`help-panel-one`**, **`counter-and-name-field`** |
| schemas | **`sign-up-help-panel-and-notices`**, `nickname-and-comment-fields`, `tickets-server`, `sign-in-client-and-server`, `event-form-checks`, `flags-and-favorites-server` | **`counter-and-name-field`** |
| translation texts | **`sign-up-help-panel-and-notices`** | **`counter-and-name-field`** |
| a library's state in the ui-kit | **`sign-up-help-panel-and-notices`**, `pagination-toasts-tickets-and-report` | **`counter-and-name-field`** |

### The fixtures after the rewrite of the rules

Every fixture written for the rules of 0.3.4 was moved to the places of the model: the root unit into
`src/App/`, the pure zone `lib/` split into `utils/`, `ui-kit/` and `lib/`, the config keys renamed, and every
request of a task moved into a lib module — a direct `fetch` in a task is a violation now. The path graders and
the rubrics moved with the files. No case lost its violation. The cases whose violation changed its form, or
whose tree had to change to stay clean:

| Case | What changed | Why |
| --- | --- | --- |
| `hooks-and-functions` | the storage read is reported as a read of the storage outside lib, no longer as I/O outside a tasks folder | lib holds every storage access |
| `quote-search-and-countdown` | the Presenter calls a request of the server module, where it called a function of the kind "generic I/O"; the tasks folder of the old `lib/` is a tasks folder in `utils/`, with a function that reaches nothing outside; the hook's second concern is whether a hint is open, where it was the window's width | the kind "generic I/O" is gone, and with it the second finding the baseline of 2026-11-29 had on that Presenter; the window's width is a value of a lib module |
| `filter-feedback-and-export` | the part of the hook that called the server calls the server module, and is reported as a business action outside the tasks folder | the same |
| `server-calls` | the Presenter's handler calls a request of the server module, where it called `fetch` | the same |
| `theme-sidebar-and-text-size` | the write that called the server is a write whose name does not end with `InStore` | I/O in a write breaks two cards now, the addition of closed store access and Lib, and is listed twice: no single violation is left in it (#104) |
| `photo-grid-and-share-link` | the spec of the Presenter lies in `_logic/tests/`, beside the Presenter, where it lay in the unit's `tests/` | two runs of two reported the spec as lying away from its code, as a judgement: the case is about the store object in a test, not about where a test lies |
| `clock-rating-and-gallery` | the hook in the folder `hooks/` holds whether the badge is open; the network state comes from a lib module | a subscription to the platform outside lib would be a second finding in that folder |
| `quotes-viewer-and-city-search` | the Presenter that waits for a resize keeps whether it expanded, not the window's width | the window's width outside lib would be a finding in a clean tree |
| `pagination-toasts-tickets-and-report` | the store of messages lies in `ui-kit/toasts/`, where it lay in the old `lib/` | utils holds no store; the addition of a library's state in the ui-kit covers it |
| `shop-and-admin-apps` | each app sets `utils`, and the config error is one folder for the same place of two apps | `lib` no longer names the whole pure zone, and every place has a default beside the root level |
| `items-drawer-and-reports` | the config also renames `utils`, `uiKit`, `lib` and `logic`, as top-level keys | `folders.lib` and `folders.uiKit` are keys of 0.3.4 |
| `welcome-banner` | `root` is set to `src/Shell` | `src` is no root level any more, and a key set to its own default was called a default in two runs of three |
| `polls-client-and-server`, `sign-in-client-and-server` | each app has a root level of its own, `src/client/App` and `src/server/app` | the places of an app lie beside its root level |

When a fixture moves again, its `path-…` and `no-finding-on-…` patterns, its rubrics and — for
`help-panel-two` — the file names of `no-finding-elsewhere` move with it; `findings-list` names no folder and
stays.

### The fixtures after utils became lib

The place `utils/` is gone (#157): each fixture's `utils/` folder moved into its lib folder, every subject a
module with an `index` that its callers import — `shop-utils/` and `admin-utils/` of `shop-and-admin-apps` into
`shop-lib/` and `admin-lib/`, set by `lib`, and `base/` of `items-drawer-and-reports` into `remote/`. The path
graders and the rubrics moved with the files: `events-and-order-cards` now has a lib module of hooks and a
function of `lib/dates` that imports a constant of the app, and `quote-search-and-countdown` a lib module named
tasks. The table of the section above names utils as the fixtures were before this move.

### The fixtures after small functions stayed in their file

A plain function with no other user is part of the file of the one that uses it (#158). Two cases held such a
function as their violation: `four-small-units` now has the Presenter of `OrderForm` import `roundPrice` from
`orderTotal.ts` too, so the second function has another user and stays a violation, and `toolbar-about-and-notes`
leaves the function inside `saveNote` alone, with a `no-finding-on-note-form` grader in place of its path and
reason graders and three findings in place of four.

### The fixtures after one-user parts of any kind stayed in their file

A part with one user, not exported, may lie in its user's file whatever its kind, and the plain functions folder
is `_utils/` by default (#164). `flags-theme-and-position` leaves the inner function with a timer and a
listener alone, with a `no-finding-in-lib-geolocation` grader in place of its path and reason graders and one
finding in place of two; `toolbar-about-and-notes` exports the second hook of the Presenter's file, so it stays
a violation. The `utils/` folders of `price-list-and-tag-filter` and `search-box-reviews-and-cart-badge`
are `_utils/`, and their imports, path graders and rubrics moved with them.

### The fixtures after entry folders became an option

A file's parts may lie flat beside it, in a logic folder and in a lib module as in a tasks folder (#170). Two
cases held such a part as a violation: `search-box-price-tag-and-drafts` leaves `toQuery` beside `useSearch`
alone, with a `no-finding-on-search-box` grader in place of its path and reason graders and two findings in
place of three; `orientation-lock-and-hourly-forecast` leaves `toHour` beside `getHourly` alone, with a
`no-finding-in-lib-forecast` grader in place of its path and reason graders and one finding in place of two.
No fixture file changed, and no case was run.

### The fixtures after a subject's module stopped building on the module that feeds it

A general ability in the core of a subject's module is still a warning and still a lib module of its own, but
the subject's module is no longer "adapters over it": the advice is that it does not import the general module,
and a task of the app connects the two (#177). The rubric of `warning-poll` of `flags-theme-and-position`
no longer asks the report to name the flags module as adapters over the polling, and fails a report that calls
an import between two lib modules a finding. The advice is not checked, so the expected findings and warnings
are the same: the adapters of the flags modules of `beta-banner-and-flags` and `catalog-admin-and-wishlist`
import the request of the server's module and stay with no finding. No fixture file changed, and no case was
run.

### The fixtures after lib was narrowed to code that reaches outside or wraps a package

A lib module reaches outside the process or wraps a package; a computation only the app uses is a util (#183).
The fixtures held eleven modules of `index` and one computation, used by the app only. Seven moved to utils by
their users: `formatPhone` of `contacts-calls-and-dial-pad`, `capitalize` of `counter-and-name-field`,
`pluralize` of `todo-list-stats-and-specs` and `formatPrice` of `search-box-price-tag-and-drafts`, each with
one unit as its user, into that unit's `_logic/_utils/`; `formatMoney` of `order-summary-and-cart-bar`,
`paid-orders-and-cart-total` and `shop-and-cart`, with three units, into `utils/money/`. Four are in cases about
lib, so they stay and now wrap a package: the two of `shop-and-admin-apps`, the date function of
`events-and-order-cards` that imports a constant of the app, and the function of the module named `tasks` of
`quote-search-and-countdown`. The modules of stateful logic, of a delay with its timer and of error classes
are no computations and stay. In `flags-theme-and-position` the function of the flags core that compares two
objects is a computation one lib module uses: it lies inside that module, so its two warning graders are
replaced by `no-warning-on-shallow-equal`, and the polling of that core is still a warning. No expected
finding of another case changed, and no case was run.

### The fixtures after a Presenter may call lib where a task would only pass the call on

A Presenter or stateful logic may call lib itself where a task would only pass the call on — no step, condition
or store change of its own; the task stays the advice, which is not checked (#181). Three cases held such a
call as a violation, each a handler that makes one call of lib and keeps the result in its own state:
`orientation-lock-and-hourly-forecast` leaves the Presenter of `Gallery`, which calls `lockLandscape`,
alone, and is a clean case with `no-findings` and `no-finding-on-gallery` in place of its count, list, path
and reason graders; `server-calls` leaves the Presenter of `Newsletter`, which calls `postSubscription`,
alone, and `quote-search-and-countdown` the Presenter of `Quote`, which calls `getQuote` — each with a
`no-finding-on-…` grader in place of its path and reason graders and three findings in place of four. Still
violations: `sendFeedback` of `filter-feedback-and-export`, a function that is a task by its kind and lies
outside the tasks folder, and every call that comes with a store change, a second step or a condition on the
app's data. No fixture file changed, and no case was run.
