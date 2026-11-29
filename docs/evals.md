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

A fixture holds several known violations — four or five, each one file and what is wrong with it — or a clean
tree that must give no finding. A run costs nearly the same with one violation as with four, so one fixture
stands for several checks. Each violation lies in a unit of its own, so that no violation causes a second
finding. Every other file follows every rule: a finding more than the known ones fails the case. The fixture is
generic and small, and its config is a valid one.

A violation is one thing wrong in one place. State with the handler that sets it, both in a View, is reported
now as one finding and now as two: such a file makes the count differ from run to run.

A violation gets a fixture of its own when it needs another config, when it would cause a finding in another
unit of the fixture, or when it is a past error of the reviewer that must be seen alone. A form the rules allow
that the reviewer may take for a violation gets one too: a clean tree that holds it alone, as `topic-tabs`.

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

One case has a sentence more, `quantity-picker`: its prompt also tells the agent that the project keeps an
exception in a file of its own, and that file is not in the fixture. An exception the reviewer knows only from
what it was told can reach it in no other way, so the check cannot be made with the common prompt.

## Graders

A grader is a file in `graders/`; its name is the grader's name. The frontmatter sets `type`, the body is the
pattern or the rubric. A regex grader reads the last message of the run.

A grader never names a rule: names change when rules are rewritten, and a case must hold across versions. A case
with violations has two graders for each violation and one for their number:

- `path-<what>.md` — `type: regex`, `flags: m`: a finding names the file. The findings come in any order, so the
  pattern takes any number.

  ```
  ^\s*\d+\.\s+\S*src[\\/]OrderForm[\\/]_logic[\\/]orderTotal\.ts\b
  ```

- `reason-<what>.md` — `type: llm`: a rubric that says when the reason of the finding for that file passes and
  when it fails, in words of the code — the file, the function — not of the rule.

- `findings-count.md` — `type: regex`: the count line of the report, `N findings.`

  ```
  (?<!\d)4 findings?\.
  ```

The score of a case is the share of its graders that passed, and the report names each grader: a missed
violation fails its two graders, a finding too many fails the count.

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

- `warning-<what>.md` — `type: llm`: what the warning says — the file was not checked, the exception was not
  applied.
- `set-key-<key>.md` — `type: llm`, one for each key the config sets: the rubric first states that the config
  sets the key, then passes a report that never says the key takes its default.

A rubric is one short claim after `PASS when`. A fact the judge needs and cannot see in the report — a value of
the fixture's config — is a sentence of its own before it.

## Add a case

1. Copy `evals/four-small-units/` under a new name and set that name in `case.yaml` and in `prompt.md`.
2. Replace the fixture. Name no file in it as a test of `node --test` (`*.test.*`, a `test/` folder).
3. Rewrite the graders: a path and a reason for each violation, and the count.
4. Run the case alone and read the report it was graded on, not only the score:

   ```
   claude plugin eval . --case <name> --ablation none --runs 1 --no-publish
   ```

   The JSON result holds the graded report only with an LLM grader. For a clean case add `--keep-temp` and read
   the last message in the `trace.jsonl` the result names as `tracePath`; the kept folders are deleted by hand.
5. Add the case and its result to the table below. A case the reviewer fails stays as it is and is marked.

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
  `--output-dir` moves them. `--no-publish` keeps the report on the machine.
- The first run in a working copy asks to trust the plugin; `--trust-plugin` answers it.
- `--max-cost-usd <usd>` stops the suite at a cost.

On Windows a run needs no shell: no case is granted `Bash`, the run is offered only the read tools, the skill and
the agent, and the reviewer reads the config, the fixture and the rules with Read and Glob. A case that was
granted a shell would not run on Windows outside WSL.

One run of a fixture with one violation takes about a minute and costs about $0.5 on the account's default
model; with four violations, about a minute and a half and $0.56. On `claude-sonnet-5-5` a run takes 25 to 50
seconds and costs $0.21 to $0.25. The LLM graders add less than a cent.

## The cases

Each kind of code, and each rule on where code lies and what it imports, has known violations in a fixture and a
clean tree; rules that hold together share a fixture. What depends on the config, and each error the reviewer
made before, has a fixture of its own. The result is the score of one run on `claude-sonnet-5-5`
on 2026-11-29, with the rules of 0.3.4 and the reviewer as it is after #116; the trial case had three runs. A case
marked **fails** is kept as it is: it shows what the reviewer does now.

| Case | What it checks | The fixture holds | Result |
| --- | --- | --- | --- |
| `four-small-units` | several (the trial) | 4 violations: a second function in a file, an effect in a View, a constant with one user, formatting in a View | 1.00, three runs |
| `markup-units` | View and Presenter | 4 violations: a click handler in a View that makes two calls, a Presenter that only returns its props, a fallback text picked in a View, a flag that repeats a returned value | **fails**, 0.89: the count |
| `fruit-list-and-badge` | View and Presenter | clean | 1.00 |
| `hooks-and-functions` | stateful logic and plain functions | 3 violations: a function named `use…` that calls no hook, a function with a plain name that calls a hook, a storage read in the logic folder outside its tasks folder | 1.00 |
| `stepper-and-stopwatch` | stateful logic and plain functions | clean | 1.00 |
| `server-calls` | tasks | 4 violations: a server call in a Presenter's handler, an effect that follows state and calls a task, a redirect in a task, a task that starts the screen transition itself around its store change | **fails**, 0.89: the count |
| `pager-and-sign-out` | tasks | clean | 1.00 |
| `topic-tabs` | tasks | clean: a task runs its own store change through a callback its caller passed, and imports nothing of the UI | 1.00 |
| `zustand-stores` | stores | 3 violations: a View that reads a store, a store action that calls the server, a store file with a reading for one of its two users | **fails**, 0.86: the count |
| `sidebar-and-search` | stores | clean | 1.00 |
| `type-and-constant-files` | types and constants | 3 violations: a type in a types file with one user, an options type moved out of its function's file for a file that only derives it, a constant exported from a file that does not use it | 1.00 |
| `order-board` | types and constants | clean | 1.00 |
| `clock-rating-and-gallery` | levels, placement | 5 violations: a function file at a unit's root, a folder of hooks at a unit's root, a constants file in a logic folder, a store in the root stores folder with one unit as its user, a unit in the root components folder with one user | 1.00 |
| `filter-feedback-and-export` | entry folders, placement | 4 violations: an entry folder that holds only its entry, a folder of helpers in an entry folder, a server call among the parts of a hook, a function in the logic folder that only a task uses | 1.00 |
| `header-and-profile` | placement, imports | 2 violations that come together: a child unit that a sibling of its parent uses too, and that sibling's import from inside the parent | 1.00 |
| `books-page` | levels, placement, entry folders | clean: a page with two child units over a store, a component, a types file and a constants file of the level, a store of a child's level, an entry folder with a part, a task with its function beside it | 1.00 |
| `notes-and-sidebar` | the app's folders | 4 violations: a task of the app's tasks folder with one unit as its user, a store of the app's stores folder no task reaches, a type of the app's types folder only one unit names, a folder of helpers in the app's tasks folder | 1.00 |
| `events-and-order-cards` | pure zone | 4 violations: a folder of hooks in the lib folder, a lib function that imports a constant of the app, a card of an order in the ui-kit, a ui-kit component with a text about the app's data | 1.00 |
| `price-list-cart-and-inbox` | imports | 4 violations: a logic file that imports a type from its own unit's entry, a child that imports a type from its parent's entry, a Presenter that imports the components it picks from, a file of the app's types folder that imports a store | 1.00 |
| `shop-and-cart` | the app's folders, pure zone, imports | clean: three units over tasks, a store and a type of the app's folders and over the lib folder — a ui-kit button, generic I/O with its error, a pure function, a hook — with `root` and `lib` set in the config | 1.00 |
| `toolbar-about-and-notes` | one thing per file | 4 violations: two components in a file, a file over `maxFileLines`, a function inside a task that closes over nothing of the call, a hook in the Presenter's file | 1.00 |
| `messages-and-help-page` | one thing per file | clean: files with their own types and constants, a store with its own reading, a function inside a task that closes over its parameter, a file exactly `maxFileLines` long | 1.00 |
| `help-panel-one` | `storeAccess`, not met | clean under `"direct"`: two units over a store in one file, reached through its own API | 1.00 |
| `help-panel-two` | `storeAccess`, met | the same tree under `"closed"`, 3 places: the store file and the Presenters of its two users | **fails**, 0.86: the count |
| `faq-and-open-counter` | a past error: the number of items of a store's list | clean under `"closed"`: a store folder whose reads hold the length of its list, called by one unit | 1.00 |
| `nickname-and-comment-fields` | a past error: a constant of an API | clean: a function and a schema, each with the limit it is built on, which its one caller imports from its file for a hint | 1.00 |
| `sign-in-client-and-server` | several apps and the shared package; a past error: a shared schema | clean: a server that checks a request by a schema of the shared package, and a client that names only the type inferred from it | 1.00 |
| `welcome-banner` | a past error: the config values the report states | clean, with `root`, `maxFileLines` and `storeAccess` set in the config and `folders` left out: no set key is named as taking its default | 1.00 |
| `quantity-picker` | an exception known only from the prompt | 1 violation: a constant in a constants file with one user. The prompt names an exception that would allow it, in a file that is not on disk: the finding stays, and a warning says the exception was not applied | 1.00 |
| `shop-and-admin-apps` | two apps that set `lib` with roots in one parent folder | clean apps, and a start file beside their roots that holds a second function: it is named under Warnings as not checked, with no finding on it | 1.00 |
| `orders-and-notes-server` | an app with no UI | 1 violation: a route handler that joins two tasks by a condition on the data; a second route module with a middleware is clean | 1.00 |
| `tickets-server` | an app with no UI | clean: a start file, the root entry, a route module with a middleware, a schema its handler checks the request by, two tasks, and an error class of the pure zone that a handler answers with | 1.00 |

What the report said in the cases that fail — every known violation was found in its file with the right reason,
and only `findings-count` failed:

- `markup-units`: `8 findings` for four places. Each place was listed twice, once under the core rule and once
  under the stack rule that carries it out.
- `zustand-stores`: `6 findings` for three places, each listed twice in the same way.
- `server-calls`: `5 findings` for four places. One numbered entry named a file with "no finding" and was
  counted.
- `help-panel-two`: `6 findings` for three places, each listed twice in the same way, in two runs.

The trial case had each such place as one finding that named both rules, in all three runs: how the reviewer
counts a place that breaks a core rule and its stack rule differs from run to run.
