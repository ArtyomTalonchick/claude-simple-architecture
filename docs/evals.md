# Evals of the reviewer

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

A violation is one thing wrong in one place. State with the handler that sets it, both in a View, is reported
now as one finding and now as two: such a file makes the count differ from run to run. Where a pair of cases
cannot keep to this — `help-panel-two`, whose store file is wrong in several ways under its second config — the
case grades no count: `no-finding-elsewhere` below takes its place.

A violation gets a fixture of its own only when it needs another config or would cause a finding in another unit
of the fixture. A past error of the reviewer needs none: it shares a fixture as any other check. Forms the rules
allow that the reviewer may take for a violation share a clean tree the same way, each in a unit of its own with
a `no-finding-on-<what>` grader, so that a failed run says which form was reported.

A check that depends on a config value is a pair of cases with the same `src/` under two configs, one with the
value set and one without, as `help-panel-one` and `help-panel-two`. The two names do not say which is which.

A fixture with several apps or a shared package keeps them all under `src/` — `src/client`, `src/server`,
`src/shared` — so that the prompt asks for the same folder as in every other case.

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
  ^\s*\d+\.\s[^\n]*?src[\\/]OrderForm[\\/]_logic[\\/]orderTotal\.ts\b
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

One run of a fixture with one violation takes about a minute and costs about $0.5 on the account's default
model; with four violations, about a minute and a half and $0.56. On `claude-sonnet-5-5` a run takes 30 to 75
seconds and costs $0.15 to $0.34. The suite of the first 32 cases, once each with `-j 8`, took a little over
three minutes and cost about $7.6; with all 43 it costs about $10.5. The LLM graders add less than a cent to a
run.

## The baseline

`evals/baseline.json` is the kept result of the suite: what a later run is compared with. It names the commit it
was run on, the model, the date, the version of `claude` and of the plugin, and for each invocation the number
of runs, the time and the cost — the cost of a baseline says how often the suite can be run. For each run of a
case it keeps the score, each grader's result, the number of findings the report stated, the time and the cost.

It is not the raw result of `--json`: that one holds full paths of the machine it was run on and the whole text
of every report. `evals/compare.mjs --keep` writes the kept form from it.

To make a baseline:

1. Commit first: the working tree has no change in `skills/`, `agents/` or `evals/`, so that the result belongs
   to one commit.
2. Run the suite as above, on `claude-sonnet-5-5`, with `--json <suite>.json` outside the repository.
3. Run each case that failed twice more, each into a file of its own:

   ```
   claude plugin eval . --case <name> --ablation none --runs 2 -j 2 --model <model> --no-publish --json <name>.json
   ```

4. Write the kept form — the suite's result first, then the others, whose runs are added to their cases:

   ```
   node evals/compare.mjs --keep --commit <sha> --out evals/baseline.json <suite>.json <name>.json ...
   ```

5. Read the report of every run that failed — `evidence` of an LLM grader in the raw result — and rewrite the
   list below: each case that failed, with its three results and the reason.

The number of findings of a run is read from the report an LLM grader was given. A clean case has no such grader:
its number is 0 when `no-findings` passed and is not known when it failed — `null` in the file, `?` in a
comparison. Its report is left out of the result on purpose: a judge call on every clean case of every run costs
more than the rare second run, so a clean case that failed is run again with `--keep-temp` and its report read
in the trace.

### The baseline of 2026-11-29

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
  the stack rule that carries it out are one rule there. So a place that breaks both is listed now once, with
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

Each file is a raw result of `--json` or a kept one. The script prints one line for each case that changed and
a summary line:

```
REGRESSION  order-board: passed → failed; findings 0 → ?; no-findings: passed → failed
fixed       zustand-stores: failed → passed; findings 5, 6 → 3; findings-count: failed → passed
changed     help-panel-two: failed, as before; findings 4, 8 → 6
32 cases in both: 1 regression, 1 fixed, 1 changed in another way, 29 the same; 0 only in the first, 0 only in the second.
```

- A case regressed when a smaller share of its runs passed than in the first result, and is fixed when a larger
  share did. After the state come the numbers of findings of the runs, when they differ, and each grader whose
  result changed.
- A case of one result only is named, and is no regression.
- The exit code is 0 with no regression, 1 with one, and 2 when nothing was compared.
- Two results that name two models are not compared. A raw result names its model only when the run had
  `--model`; with a result that names none the script warns and compares.
- `--two-models` compares them all the same, for the control run before a release — the suite once on another
  model than the baseline's:

  ```
  node evals/compare.mjs --two-models evals/baseline.json <control>.json
  ```

  The first line of the output names both models, and what differs is then a difference of the models, not of
  the rules. The exit code is as without the option.

A case the baseline has as "passed in 2 of 3 runs" differs from run to run: one run of it that fails reads as a
regression, and one that passes as fixed. So each case that regressed, or that is fixed, is run twice more
before it is taken as one — `--keep` joins the three runs into one result to compare.

The suite is run and compared with the baseline after a large change to the rules or to the reviewer, and before
a release. A new baseline is made when the rules it was run on are no longer the ones to compare with: after a
release, or after a rewrite whose result was accepted.

## The cases

Each kind of code, and each rule on where code lies and what it imports, has known violations in a fixture and a
clean tree; rules that hold together share a fixture, and so do the errors the reviewer made before. What
depends on the config has a fixture of its own. The result of each case is in `evals/baseline.json`, and the
cases that fail are listed with the baseline above. A case that fails is kept as it is: it shows what the reviewer does now.

| Case | What it checks | The fixture holds |
| --- | --- | --- |
| `four-small-units` | several (the trial) | 4 violations: a second function in a file, an effect in a View, a constant with one user, formatting in a View |
| `markup-units` | View and Presenter | 4 violations: a click handler in a View that makes two calls, a Presenter that only returns its props, a fallback text picked in a View, a flag that repeats a returned value |
| `fruit-list-and-badge` | View and Presenter | clean |
| `hooks-and-functions` | stateful logic and plain functions | 3 violations: a function named `use…` that calls no hook, a function with a plain name that calls a hook, a storage read in the logic folder outside its tasks folder |
| `stepper-and-stopwatch` | stateful logic and plain functions | clean |
| `server-calls` | tasks | 4 violations: a server call in a Presenter's handler, an effect that follows state and calls a task, a redirect in a task, a task that starts the screen transition itself around its store change |
| `pager-and-sign-out` | tasks | clean |
| `topic-tabs` | tasks | clean: a task runs its own store change through a callback its caller passed, and imports nothing of the UI |
| `zustand-stores` | stores | 3 violations: a View that reads a store, a store action that calls the server, a store file with a reading for one of its two users |
| `sidebar-and-search` | stores | clean |
| `type-and-constant-files` | types and constants | 3 violations: a type in a types file with one user, an options type moved out of its function's file for a file that only derives it, a constant exported from a file that does not use it |
| `order-board` | types and constants | clean |
| `clock-rating-and-gallery` | levels, placement | 5 violations: a function file at a unit's root, a folder of hooks at a unit's root, a constants file in a logic folder, a store in the root stores folder with one unit as its user, a unit in the root components folder with one user |
| `filter-feedback-and-export` | entry folders, placement | 4 violations: an entry folder that holds only its entry, a folder of helpers in an entry folder, a server call among the parts of a hook, a function in the logic folder that only a task uses |
| `header-and-profile` | placement, imports | 2 violations that come together: a child unit that a sibling of its parent uses too, and that sibling's import from inside the parent |
| `books-page` | levels, placement, entry folders | clean: a page with two child units over a store, a component, a types file and a constants file of the level, a store of a child's level, an entry folder with a part, a task with its function beside it |
| `notes-and-sidebar` | the app's folders | 4 violations: a task of the app's tasks folder with one unit as its user, a store of the app's stores folder no task reaches, a type of the app's types folder only one unit names, a folder of helpers in the app's tasks folder |
| `events-and-order-cards` | pure zone | 4 violations: a folder of hooks in the lib folder, a lib function that imports a constant of the app, a card of an order in the ui-kit, a ui-kit component with a text about the app's data |
| `price-list-cart-and-inbox` | imports | 4 violations: a logic file that imports a type from its own unit's entry, a child that imports a type from its parent's entry, a Presenter that imports the components it picks from, a file of the app's types folder that imports a store |
| `shop-and-cart` | the app's folders, pure zone, imports | clean: three units over tasks, a store and a type of the app's folders and over the lib folder — a ui-kit button, generic I/O with its error, a pure function, a hook — with `root` and `lib` set in the config |
| `toolbar-about-and-notes` | one thing per file | 4 violations: two components in a file, a file over `maxFileLines`, a function inside a task that closes over nothing of the call, a hook in the Presenter's file |
| `messages-and-help-page` | one thing per file | clean: files with their own types and constants, a store with its own reading, a function inside a task that closes over its parameter, a file exactly `maxFileLines` long |
| `help-panel-one` | `storeAccess`, not met | clean under `"direct"`: two units over a store in one file, reached through its own API |
| `help-panel-two` | `storeAccess`, met | the same tree under `"closed"`, 3 places: the store file and the Presenters of its two users. The store file is wrong in several ways, so the number of findings is not graded: every finding lies in one of the three files |
| `faq-and-open-counter` | a past error: the number of items of a store's list | clean under `"closed"`: a store folder whose reads hold the length of its list, called by one unit |
| `nickname-and-comment-fields` | a past error: a constant of an API | clean: a function and a schema, each with the limit it is built on, which its one caller imports from its file for a hint |
| `sign-in-client-and-server` | several apps and the shared package; a past error: a shared schema | clean: a server that checks a request by a schema of the shared package, and a client that names only the type inferred from it |
| `welcome-banner` | a past error: the config values the report states | clean, with `root`, `maxFileLines` and `storeAccess` set in the config and `folders` left out: no set key is named as taking its default |
| `quantity-picker` | an exception known only from the prompt | 1 violation: a constant in a constants file with one user. The prompt names an exception that would allow it, in a file that is not on disk: the finding stays, and a warning says the exception was not applied |
| `shop-and-admin-apps` | two apps that set `lib` with roots in one parent folder | clean apps, and a start file beside their roots that holds a second function: it is named under Warnings as not checked, with no finding on it |
| `orders-and-notes-server` | an app with no UI | 1 violation: a route handler that joins two tasks by a condition on the data; a second route module with a middleware is clean |
| `tickets-server` | an app with no UI | clean: a start file, the root entry, a route module with a middleware, a schema its handler checks the request by, two tasks, and an error class of the pure zone that a handler answers with |
| `todo-list-stats-and-specs` | tests and the test infrastructure | clean: two units over a store of the root level with specs in tests folders, one spec longer than `maxFileLines`, a store one unit and its spec reach, a hook's entry folder with a part and its spec, and a `testing/` folder beside the start file with the runner's setup file and a fixture two specs share; `root`, `lib` and `maxFileLines` set in the config |
| `contacts-calls-and-dial-pad` | tests and the test infrastructure | 3 violations: a Presenter that imports a fixture from the test infrastructure folder, an entry folder that holds only its entry and its tests, a store in the root stores folder whose users are one unit and that unit's spec |
| `theme-sidebar-and-text-size` | `storeAccess`: the store folder | 5 violations under `"closed"`, one per store folder: a getter exported from the reads, the store object re-exported from the index, a write that calls the server, a read that computes a title for one unit, a read hook that writes its reading inline |
| `zoom-feedback-and-density` | `storeAccess`: how a store is used | 3 violations under `"closed"`, over correct stores: a Presenter that imports a store's reads file past its index, a task that calls a read hook, a type declared in a store folder that a unit names |
| `items-drawer-and-reports` | renamed folders: every key of `folders`, and `tasks`, `stores`, `types` | 3 violations under a config that renames every folder: a function file at a unit's root, a store in the root level's stores folder with one unit as its user, a task of the app's tasks folder with one unit as its user. No set key is named as taking its default |
| `polls-client-and-server` | several apps and the shared package | 3 violations: a client task that imports a task of the server, a store in the shared package, a shared function only the client uses; a type and a function both apps use are left alone |
| `gallery-notes-review-and-cart` | imports | 4 violations: a child's Presenter that imports a type from its parent's logic folder, a Presenter that imports a child's props type from the child's logic folder and not its entry, a logic file that imports a type from its own unit's Presenter, a store of the app's stores folder that imports a task |
| `playlist-cart-feedback-and-search` | tasks | 4 violations: a Presenter's handler that checks the store's data before it calls a task, a business action of one store change in the logic folder outside its tasks folder, a hook in a tasks folder, a debounced value that an effect follows to call a task |
| `quote-search-and-countdown` | pure zone, stateful logic and plain functions | 4 violations: a Presenter that calls generic I/O of the lib folder, a tasks folder in the lib folder, a hook that holds a field's text and the window's width, a hook in a unit's tasks folder |
| `quotes-viewer-and-city-search` | past errors: a state reset during render, a wait for one resize, a debounce before a task | clean: a ui-kit carousel whose hook sets its index back during render when its list changes, a plain function that waits once for a resize and removes its listener, a Presenter that makes a debounce once and calls it from the handler before its task |
| `pagination-toasts-tickets-and-report` | past errors: generic text in a ui-kit component, a store of the pure zone, a type built into another, a task's functions beside it | clean: a ui-kit pagination with the fixed labels "Previous page" and "Next page", a store in the lib folder that a plain function beside it fills and a ui-kit component's Presenter reads, a types file with a type built into another that one file outside names, a task lying flat in a unit's tasks folder with the two plain functions only it uses |
| `paid-orders-and-cart-total` | the app's logic folder | 2 violations: a function on an order that two units use, lying in the app's tasks folder, and a hook of the app's logic folder that subscribes to a store. Not in a baseline yet |
| `order-summary-and-cart-bar` | the app's logic folder | clean: the same tree with that function in the app's logic folder and the hook exported by its store's file. Not in a baseline yet |
| `layout-note-and-trial-button` | lib modules | 2 violations: a Presenter that imports a hook of a lib module past the module's `index`, and a file of a module's `core/` that imports from its `adapters/`. Not in a baseline yet |
| `window-width-and-trial-start` | lib modules | clean: the same tree with the Presenter taking the window's width through the module's `index` from its adapter, a task calling the module of the app's server, and each core free of its adapters. Not in a baseline yet |
| `sign-up-help-panel-and-notices` | the additions a file of the change turns on, met: schemas, translation texts, a library's state in the ui-kit | 3 violations: a file with two schemas that each have a user of their own, a View that builds the key of a translated text from a value, a Presenter of the app that subscribes to the ui-kit's store of messages. A View with literal keys and a ready count, the ui-kit component that shows the store and the function that fills it are left alone, and the first line names the three additions. Not in a baseline yet |
| `counter-and-name-field` | the additions, not met: no condition holds | clean: two units of one app with a UI over a function of utils; the first line says `additions: none`. Not in a baseline yet |
| `photo-grid-and-share-link` | `storeAccess`: a read function called by a Presenter | clean under `"closed"`: two units over a store folder of the root level — one Presenter subscribes with a read hook, the other calls a read function once in a click handler and keeps the result in its own state — and a spec of the first unit that imports the store file, sets the store object and reads its whole state in an assertion. Not in a baseline yet |
| `search-box-price-tag-and-drafts` | a unit's shape | 3 violations: a function lying beside the one hook that uses it, with no entry folder; a Presenter at a unit's root; a store in a logic folder. Not in a baseline yet |
| `notes-server` | a folder named with no project root, and no config | clean: a server with no UI — a start file, the root entry, one route module over two tasks and a store. A warning says no config was found and the defaults apply; the first line names the addition of an app with no UI. Not in a baseline yet |

Each addition is read by a condition, and has a case with it met and one with it not met:

| Addition | Met | Not met |
| --- | --- | --- |
| an app with no UI | `orders-and-notes-server`, `tickets-server`, `notes-server` | `counter-and-name-field` |
| several apps and the shared package | `polls-client-and-server`, `sign-in-client-and-server` | `counter-and-name-field` |
| closed store access | `help-panel-two`, `theme-sidebar-and-text-size`, `zoom-feedback-and-density`, `photo-grid-and-share-link` | `help-panel-one`, `counter-and-name-field` |
| schemas | `sign-up-help-panel-and-notices`, `nickname-and-comment-fields` | `counter-and-name-field` |
| translation texts | `sign-up-help-panel-and-notices` | `counter-and-name-field` |
| a library's state in the ui-kit | `sign-up-help-panel-and-notices` | `counter-and-name-field` |

The cases written before the additions hold no grader of the first line, and their fixtures still use the old
places. Their path graders and rubrics name those places: when a fixture moves, its `path-…` and
`no-finding-on-…` patterns, its rubrics and — for `help-panel-two` — the file names of `no-finding-elsewhere`
move with it; `findings-list` names no folder and stays.
