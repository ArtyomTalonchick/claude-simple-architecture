# Evals of the reviewer

The tests of `node --test` check the form of the rules. The evals check what the `architecture-reviewer` agent
reports: each case gives it a small project and grades its report. A case is a full agent run, so the suite is
not a part of `node --test` and is run by hand, with `claude plugin eval`.

## A case

A case is a folder in `evals/`, named by what its fixture holds — never by a rule:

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
unit of the fixture, or when it is a past error of the reviewer that must be seen alone.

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

## Add a case

1. Copy `evals/four-small-units/` under a new name and set that name in `case.yaml` and in `prompt.md`.
2. Replace the fixture. Name no file in it as a test of `node --test` (`*.test.*`, a `test/` folder).
3. Rewrite the graders: a path and a reason for each violation, and the count.
4. Run the case alone and read the report it was graded on, not only the score:

   ```
   claude plugin eval . --case <name> --ablation none --runs 1 --no-publish
   ```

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
model; with four violations, about a minute and a half and $0.56. The LLM graders add less than a cent.
